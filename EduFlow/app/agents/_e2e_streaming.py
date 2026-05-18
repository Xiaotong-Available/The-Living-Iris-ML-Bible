"""
流式端到端生成器
支持SSE推送：DSL骨架 → HTML1 → HTML2 → ... → 完成
避免长时间等待导致超时
"""

import os
import json
import time
from typing import Dict, Any, Optional, List, AsyncGenerator
from datetime import datetime

from .v2_ir_generator import generate_ir
from .v2_sectional_compiler import compile_ir_to_html_sectional
from .v2_operator_registry import OPERATOR_REGISTRY, explain_selection
from .v2_ir_schema import LearnerProfile
from ._e2e_generator import plan_lesson_operators, _make_step_filename, LIBRARY_BASE


async def run_e2e_streaming(
    topic: str,
    topic_context: str,
    learner_profile: LearnerProfile,
    operator_contexts: Dict[str, Dict],
    output_subdir: str,
    client,
    use_planner: bool = True,
    operators: Optional[list] = None,
    save_to_filesystem: bool = True,
) -> AsyncGenerator[Dict[str, Any], None]:
    """
    流式生成教案，逐步推送进度
    
    推送事件：
    1. dsl_ready: DSL骨架生成完成（包含所有节点信息）
    2. node_html_ready: 单个节点HTML生成完成
    3. all_complete: 所有节点生成完成
    """
    
    # 准备输出目录
    if save_to_filesystem:
        output_dir = os.path.join(LIBRARY_BASE, output_subdir)
        os.makedirs(output_dir, exist_ok=True)
    else:
        import tempfile
        output_dir = tempfile.mkdtemp(prefix=f"eduflow_{output_subdir}_")
    
    # Phase 0: 规划算子序列
    lesson_title = topic
    teaching_rationale = ""
    
    yield {
        "event": "planning",
        "message": "正在规划教学序列...",
    }
    
    if use_planner and operators is None:
        try:
            steps, lesson_title, teaching_rationale = plan_lesson_operators(
                topic, topic_context, learner_profile, client
            )
        except Exception as e:
            print(f"规划失败，回退到默认: {e}")
            steps = [
                {"step": i+1, "operator_subtype": s, "teaching_intent": "",
                 "step_title": s, "context": operator_contexts.get(s, {})}
                for i, s in enumerate(list(OPERATOR_REGISTRY.keys())[:7])  # 默认取前7个
            ]
    elif operators is not None:
        steps = [
            {"step": i+1, "operator_subtype": s, "teaching_intent": "",
             "step_title": s, "context": operator_contexts.get(s, {})}
            for i, s in enumerate(operators)
        ]
    else:
        steps = [
            {"step": i+1, "operator_subtype": s, "teaching_intent": "",
             "step_title": s, "context": operator_contexts.get(s, {})}
            for i, s in enumerate(list(OPERATOR_REGISTRY.keys())[:7])
        ]
    
    total = len(steps)
    
    # 保存meta信息
    meta = {
        "lesson_id": output_subdir,
        "topic": topic,
        "lesson_title": lesson_title,
        "teaching_rationale": teaching_rationale,
        "learner_profile": learner_profile.to_dict(),
        "total_steps": total,
        "created_at": datetime.now().isoformat(),
    }
    
    if save_to_filesystem:
        meta_path = os.path.join(output_dir, "meta.json")
        with open(meta_path, "w", encoding="utf-8") as f:
            json.dump(meta, f, ensure_ascii=False, indent=2)
    
    # 推送DSL骨架（包含所有节点信息但无HTML）
    nodes_info = []
    for i, step in enumerate(steps, 1):
        subtype = step["operator_subtype"]
        ctx = step.get("context") or operator_contexts.get(subtype, {})
        selection = explain_selection(subtype, ctx if ctx else None)
        
        nodes_info.append({
            "step": i,
            "node_id": f"N{i:02d}",
            "step_title": step.get("step_title", subtype),
            "operator_subtype": subtype,
            "teaching_intent": step.get("teaching_intent", ""),
            "interaction_pattern": selection["selected_pattern"],
            "operator_type": OPERATOR_REGISTRY[subtype]["operator_type"],
            "html_status": "pending",
        })
    
    yield {
        "event": "dsl_ready",
        "data": {
            "lesson_id": output_subdir,
            "lesson_title": lesson_title,
            "teaching_rationale": teaching_rationale,
            "total_steps": total,
            "nodes": nodes_info,
            "output_dir": output_dir,
        }
    }
    
    # Phase 1: 逐个生成节点（IR + HTML）
    results = []
    used_counts: Dict[str, int] = {}
    
    for i, step in enumerate(steps, 1):
        subtype = step["operator_subtype"]
        teaching_intent = step.get("teaching_intent", "")
        step_title = step.get("step_title", subtype)
        ctx = step.get("context") or operator_contexts.get(subtype, {})
        
        selection = explain_selection(subtype, ctx if ctx else None)
        pattern = selection["selected_pattern"]
        filename_base = _make_step_filename(i, subtype, used_counts)
        
        yield {
            "event": "node_generating",
            "data": {
                "step": i,
                "total": total,
                "node_id": f"N{i:02d}",
                "step_title": step_title,
                "operator_subtype": subtype,
            }
        }
        
        t0 = time.time()
        result = {
            "step": i,
            "step_title": step_title,
            "operator_subtype": subtype,
            "teaching_intent": teaching_intent,
            "interaction_pattern": pattern,
            "operator_type": OPERATOR_REGISTRY[subtype]["operator_type"],
            "ir_status": "pending",
            "html_status": "pending",
            "html_content": None,
            "html_size": 0,
            "error": None,
        }
        
        # 生成IR
        enriched_context = topic_context
        if teaching_intent:
            enriched_context = f"{topic_context}\n\n本步骤教学意图：{teaching_intent}"
        
        try:
            ir_dict = generate_ir(
                subtype, topic, enriched_context, client, ctx,
                learner_profile=learner_profile,
                enable_web_search=True,
            )
            result["ir_status"] = "ok"
        except Exception as e:
            result["ir_status"] = "error"
            result["error"] = f"IR: {e}"
            results.append(result)
            
            yield {
                "event": "node_error",
                "data": {
                    "step": i,
                    "node_id": f"N{i:02d}",
                    "error": str(e),
                }
            }
            continue
        
        # 生成HTML
        if save_to_filesystem:
            html_path = os.path.join(output_dir, f"{filename_base}.html")
        else:
            import tempfile
            fd, html_path = tempfile.mkstemp(suffix=".html", prefix=f"{filename_base}_")
            os.close(fd)
        
        try:
            html = compile_ir_to_html_sectional(
                ir_dict=ir_dict,
                output_path=html_path,
                operator_subtype=subtype,
                step_title=step_title,
                client=client,
            )
            
            result["html_status"] = "ok"
            result["html_content"] = html
            result["html_size"] = len(html)
            result["has_svg"] = "<svg" in html.lower()
            result["has_widget"] = "widget" in html.lower()
            
            # 立即推送HTML内容
            yield {
                "event": "node_html_ready",
                "data": {
                    "step": i,
                    "node_id": f"N{i:02d}",
                    "step_title": step_title,
                    "operator_subtype": subtype,
                    "html_content": html,
                    "html_size": len(html),
                    "has_svg": result["has_svg"],
                    "has_widget": result["has_widget"],
                    "duration": round(time.time() - t0, 1),
                }
            }
            
        except Exception as e:
            result["html_status"] = "error"
            result["error"] = f"HTML: {e}"
            
            yield {
                "event": "node_error",
                "data": {
                    "step": i,
                    "node_id": f"N{i:02d}",
                    "error": str(e),
                }
            }
        
        results.append(result)
    
    # 统计结果
    ir_success = sum(1 for r in results if r["ir_status"] == "ok")
    html_success = sum(1 for r in results if r["html_status"] == "ok")
    
    # 推送完成消息
    yield {
        "event": "all_complete",
        "data": {
            "lesson_id": output_subdir,
            "output_dir": output_dir,
            "total_steps": total,
            "ir_success": ir_success,
            "html_success": html_success,
            "results": results,
        }
    }
