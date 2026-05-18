"""
EduFlow DSL v2 通用端到端生成器
支持：任意主题 × 任意学情 → 教案库

核心流程：
  1. [规划] LLM 根据主题规划算子调用序列（可重复、可跳过）
  2. [生成] 按序列逐步生成 IR + HTML

用法：
  python _e2e_generator.py --topic "流形学习" --learner undergrad_cs
  python _e2e_generator.py --config topics/svd_pca.json
  python _e2e_generator.py --config topics/svd_pca.json --no-plan  # 跳过规划，遍历全部算子
"""

import sys
import os
import json
import time
import argparse
import concurrent.futures
from datetime import datetime
from typing import Dict, Any, Optional, List

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_ir_generator import generate_ir
from app.agents.v2_html_compiler import compile_ir_to_html
from app.agents.v2_sectional_compiler import compile_ir_to_html_sectional
from app.agents.v2_operator_registry import OPERATOR_REGISTRY, select_pattern, explain_selection
from app.agents.v2_ir_schema import LearnerProfile, LEARNER_PRESETS


# ============================================================
# Phase 0: 课程规划 —— LLM 决定算子调用序列
# ============================================================

LESSON_PLANNER_PROMPT = """
你是一位资深教学设计专家，擅长将知识主题拆解为有序的认知操作序列。

你的任务：根据给定的知识主题和学情，规划一个教学算子调用序列。

【可用算子列表】（subtype → 教学功能）
{operator_list}

【规划原则】
1. 序列长度：**严格 8~10 步**。绝对不要超过 10 步！少于 8 步也不行。这是硬性约束。
2. 可重复：同一算子可以多次出现（如先用 instantiation 举一个简单例子，后面再用 instantiation 举复杂例子）
3. 可跳过：不需要的算子不要强行加入
4. 认知递进：从直觉/类比开始，逐步深入到形式化，最后迁移应用
5. 每步必须有明确的 teaching_intent（这一步要让学习者理解/掌握什么）
6. context 字段用于指导 pattern 选择，填写适合当前步骤的值

【输出格式】严格 JSON，不要有任何额外文字：
{{
  "lesson_title": "教案标题",
  "teaching_rationale": "整体教学设计思路（1-2句）",
  "steps": [
    {{
      "step": 1,
      "operator_subtype": "<subtype>",
      "teaching_intent": "这一步的教学意图（具体说明让学习者理解什么）",
      "step_title": "这一步的标题（显示在页面上）",
      "context": {{
        "data_type": "numerical|categorical|structural|textual",
        "learner_level": "beginner|intermediate|advanced",
        "agency_ratio": 0.7,
        "is_comparison": false,
        "has_formula": false,
        "n_instances": 3
      }}
    }}
  ]
}}
"""


def plan_lesson_operators(
    topic: str,
    topic_context: str,
    learner_profile: LearnerProfile,
    client: LLMClient,
) -> List[Dict[str, Any]]:
    """
    调用 LLM 规划算子序列。
    返回 steps 列表，每步包含 operator_subtype / teaching_intent / step_title / context。
    """
    # 构建算子描述列表
    op_lines = []
    for subtype, meta in OPERATOR_REGISTRY.items():
        op_lines.append(f"  {subtype} ({meta['operator_type']}): {meta['description']}")
    operator_list = "\n".join(op_lines)

    system_prompt = LESSON_PLANNER_PROMPT.format(operator_list=operator_list)

    user_content = f"""知识主题：{topic}

主题背景：
{topic_context}

目标学习者：{learner_profile.describe()}

请规划一个完整的教学算子序列，让学习者从零开始系统掌握这个主题。"""

    from app.config import get_settings as _get_settings
    _model = _get_settings().html_model
    raw = client.chat_completion(
        system_prompt=system_prompt,
        user_content=user_content,
        model=_model,
        temperature=0.4,
    )

    # 提取 JSON
    import re
    m = re.search(r'\{[\s\S]*\}', raw)
    if not m:
        raise ValueError(f"规划器未返回有效 JSON: {raw[:200]}")
    plan = json.loads(m.group())

    steps = plan.get("steps", [])
    lesson_title = plan.get("lesson_title", topic)
    rationale = plan.get("teaching_rationale", "")

    print(f"  课程标题：{lesson_title}")
    print(f"  设计思路：{rationale}")
    print(f"  规划步骤数：{len(steps)}")

    # 验证每步的 operator_subtype 合法
    valid_steps = []
    for step in steps:
        subtype = step.get("operator_subtype", "")
        if subtype not in OPERATOR_REGISTRY:
            print(f"  ⚠ 跳过未知算子: {subtype}")
            continue
        valid_steps.append(step)

    # 硬性上限：最多 10 个节点，防止 LLM 规划过多导致生成时间过长
    _MAX_STEPS = 10
    if len(valid_steps) > _MAX_STEPS:
        print(f"  ⚠ 规划了 {len(valid_steps)} 步，截断为 {_MAX_STEPS} 步")
        valid_steps = valid_steps[:_MAX_STEPS]

    return valid_steps, lesson_title, rationale

LIBRARY_BASE = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "lesson_library")
)


def _make_step_filename(step_idx: int, subtype: str, used_counts: Dict[str, int]) -> str:
    """生成不冲突的文件名，同一算子多次调用时加序号"""
    count = used_counts.get(subtype, 0)
    used_counts[subtype] = count + 1
    if count == 0:
        return f"{step_idx:02d}_{subtype}"
    else:
        return f"{step_idx:02d}_{subtype}_{count + 1}"


def run_e2e(
    topic: str,
    topic_context: str,
    learner_profile: LearnerProfile,
    operator_contexts: Dict[str, Dict],
    output_subdir: str,
    client: LLMClient,
    use_planner: bool = True,
    operators: Optional[list] = None,
    save_to_filesystem: bool = True,  # 控制是否保存到 library 文件系统
) -> list:
    # 根据 save_to_filesystem 决定输出目录
    if save_to_filesystem:
        output_dir = os.path.join(LIBRARY_BASE, output_subdir)
        os.makedirs(output_dir, exist_ok=True)
    else:
        # 不保存到文件系统，使用临时目录（用于返回 IR 和 HTML 内容）
        import tempfile
        output_dir = tempfile.mkdtemp(prefix=f"eduflow_{output_subdir}_")

    print(f"\n{'='*60}")
    print(f"  主题：{topic}")
    print(f"  学情：{learner_profile.describe()}")
    print(f"  输出：{output_dir}")

    # ── Phase 0: 规划算子序列 ──────────────────────────────────
    lesson_title = topic
    teaching_rationale = ""

    if use_planner and operators is None:
        print(f"\n[规划阶段] 正在规划教学算子序列...")
        try:
            steps, lesson_title, teaching_rationale = plan_lesson_operators(
                topic, topic_context, learner_profile, client
            )
        except Exception as e:
            print(f"  ⚠ 规划失败，回退到全量遍历: {e}")
            steps = [
                {"step": i+1, "operator_subtype": s, "teaching_intent": "",
                 "step_title": s, "context": operator_contexts.get(s, {})}
                for i, s in enumerate(OPERATOR_REGISTRY.keys())
            ]
    elif operators is not None:
        # 手动指定算子列表（--operators 参数）
        steps = [
            {"step": i+1, "operator_subtype": s, "teaching_intent": "",
             "step_title": s, "context": operator_contexts.get(s, {})}
            for i, s in enumerate(operators)
        ]
    else:
        # --no-plan：遍历全部算子
        steps = [
            {"step": i+1, "operator_subtype": s, "teaching_intent": "",
             "step_title": s, "context": operator_contexts.get(s, {})}
            for i, s in enumerate(OPERATOR_REGISTRY.keys())
        ]

    total = len(steps)
    print(f"  步骤数：{total}")
    print(f"{'='*60}\n")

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

        print(f"\n[{i:02d}/{total}] {step_title} ({subtype})")
        if teaching_intent:
            print(f"  意图: {teaching_intent}")
        print(f"  pattern: {pattern}  ({selection['reason'] or '默认'})")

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
            "ir_path": None,
            "html_path": None,
            "html_size": 0,
            "has_svg": False,
            "has_widget": False,
            "error": None,
            "duration": 0,
        }

        # 将 teaching_intent 注入 topic_context，让 IR 更聚焦
        enriched_context = topic_context
        if teaching_intent:
            enriched_context = f"{topic_context}\n\n本步骤教学意图：{teaching_intent}"

        # Step 1: 生成 IR（启用Web搜索增强）
        try:
            ir_dict = generate_ir(
                subtype, topic, enriched_context, client, ctx,
                learner_profile=learner_profile,
                enable_web_search=True,  # 启用Web搜索，获取最新资料
            )
            # 仅在 save_to_filesystem=True 时保存 IR 文件
            if save_to_filesystem:
                ir_path = os.path.join(output_dir, f"{filename_base}_ir.json")
                with open(ir_path, "w", encoding="utf-8") as f:
                    json.dump(ir_dict, f, ensure_ascii=False, indent=2)
            else:
                ir_path = None
            result["ir_status"] = "ok"
            result["ir_dict"] = ir_dict  # 保存 IR 字典以便 API 返回
            result["ir_path"] = ir_path
            has_hook = bool(ir_dict.get("learner_hook"))
            has_brief = bool(ir_dict.get("concept_brief"))
            print(f"  ✓ IR ({len(ir_dict)} 字段)  hook={has_hook}  brief={has_brief}")
        except Exception as e:
            result["ir_status"] = "error"
            result["error"] = f"IR: {e}"
            print(f"  ✗ IR 失败: {e}")
            result["duration"] = round(time.time() - t0, 1)
            results.append(result)
            continue

        # Step 2: HTML 编译（占位符驱动分段生成）
        if save_to_filesystem:
            html_path = os.path.join(output_dir, f"{filename_base}.html")
        else:
            # 不保存到文件，使用临时文件
            import tempfile
            fd, html_path = tempfile.mkstemp(suffix=".html", prefix=f"{filename_base}_")
            os.close(fd)
        
        try:
            html = compile_ir_to_html_sectional(
                ir_dict=ir_dict,
                output_path=html_path,
                llm_client=client,
                inject_chat_widget=True,
            )
            
            # 读取HTML内容用于前端显示和数据库保存
            with open(html_path, "r", encoding="utf-8") as f:
                html_content = f.read()
            result["html_content"] = html_content  # 保存 HTML 内容以便 API 返回和前端显示
            
            result["html_status"] = "ok"
            result["html_path"] = html_path
            result["html_size"] = len(html)
            result["has_svg"] = "<svg" in html
            result["has_widget"] = "chat-widget" in html
            print(f"  ✓ HTML {len(html):,}b  svg={result['has_svg']}  widget={result['has_widget']}")
        except Exception as e:
            result["html_status"] = "error"
            result["error"] = f"HTML: {e}"
            print(f"  ✗ HTML 失败: {e}")

        result["duration"] = round(time.time() - t0, 1)
        results.append(result)

    # 保存 meta.json
    meta = {
        "topic": topic,
        "lesson_title": lesson_title,
        "teaching_rationale": teaching_rationale,
        "topic_context": topic_context,
        "learner_profile": learner_profile.to_dict(),
        "planned_steps": steps,
        "created_at": datetime.now().isoformat(),
        "summary": results,
    }
    # 仅在 save_to_filesystem=True 时保存 meta.json
    if save_to_filesystem:
        meta_path = os.path.join(output_dir, "meta.json")
        with open(meta_path, "w", encoding="utf-8") as f:
            json.dump(meta, f, ensure_ascii=False, indent=2)
    else:
        meta_path = None

    # 汇总报告
    ir_ok = sum(1 for r in results if r["ir_status"] == "ok")
    html_ok = sum(1 for r in results if r["html_status"] == "ok")
    print(f"\n{'='*60}")
    print(f"  IR 成功: {ir_ok}/{total}  HTML 成功: {html_ok}/{total}")
    print(f"  meta: {meta_path}")
    print(f"{'='*60}")

    # 自动更新教案库索引
    print(f"\n🔄 自动更新教案库索引...")
    try:
        import subprocess
        build_index_script = os.path.join(
            os.path.dirname(__file__), "_build_library_index.py"
        )
        result = subprocess.run(
            ["python", build_index_script],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="ignore"  # 忽略无法解码的字符
        )
        if result.returncode == 0:
            print("✅ 教案库索引已自动更新")
        else:
            print(f"⚠️ 索引更新失败: {result.stderr}")
    except Exception as e:
        print(f"⚠️ 索引更新出错: {e}")
        print("💡 请手动运行: python app/agents/_build_library_index.py")

    return results


async def run_e2e_streaming(
    topic: str,
    topic_context: str,
    learner_profile: LearnerProfile,
    operator_contexts: Dict[str, Dict],
    output_subdir: str,
    client: LLMClient,
    use_planner: bool = True,
    operators: Optional[list] = None,
    save_to_filesystem: bool = True,
):
    """
    流式版本的 run_e2e，逐步 yield 事件：
    - planning: 规划阶段开始
    - dsl_ready: DSL骨架生成完成
    - node_generating: 某个节点开始生成
    - node_html_ready: 某个节点HTML生成完成
    - node_error: 某个节点生成失败
    - all_complete: 全部完成
    """
    import asyncio

    if save_to_filesystem:
        output_dir = os.path.join(LIBRARY_BASE, output_subdir)
        os.makedirs(output_dir, exist_ok=True)
    else:
        import tempfile
        output_dir = tempfile.mkdtemp(prefix=f"eduflow_{output_subdir}_")

    # 规划阶段
    yield {"event": "planning", "data": {"topic": topic}}
    yield {"event": "think_log", "data": {"type": "planning", "msg": f"🧠 开始规划课程：{topic}"}}
    await asyncio.sleep(0)

    lesson_title = topic
    teaching_rationale = ""

    if use_planner and operators is None:
        yield {"event": "think_log", "data": {"type": "planning", "msg": "📐 正在设计教学序列..."}}
        await asyncio.sleep(0)
        try:
            loop = asyncio.get_event_loop()
            steps, lesson_title, teaching_rationale = await asyncio.wait_for(
                loop.run_in_executor(
                    None, plan_lesson_operators, topic, topic_context, learner_profile, client
                ),
                timeout=600,  # 规划阶段最多 10 分钟（GLM-4限频严格+串行）
            )
        except asyncio.TimeoutError:
            print(f"  ⚠️ 规划超时（>600s），使用默认前10个算子", flush=True)
            yield {"event": "think_log", "data": {"type": "warning", "msg": "⚠️ 规划超时（>600s），使用默认算子序列"}}
            steps = [
                {"step": i+1, "operator_subtype": s, "teaching_intent": "",
                 "step_title": s, "context": operator_contexts.get(s, {})}
                for i, s in enumerate(list(OPERATOR_REGISTRY.keys())[:10])
            ]
        except Exception as e:
            import traceback
            err_detail = traceback.format_exc()
            print(f"  ❌ 规划失败: {type(e).__name__}: {str(e)}", flush=True)
            print(f"  详细堆栈:\n{err_detail}", flush=True)
            yield {"event": "think_log", "data": {"type": "error", "msg": f"❌ 规划失败: {type(e).__name__}: {str(e)[:100]}"}}
            steps = [
                {"step": i+1, "operator_subtype": s, "teaching_intent": "",
                 "step_title": s, "context": operator_contexts.get(s, {})}
                for i, s in enumerate(OPERATOR_REGISTRY.keys())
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
            for i, s in enumerate(OPERATOR_REGISTRY.keys())
        ]

    total = len(steps)

    # DSL骨架完成
    yield {"event": "think_log", "data": {"type": "dsl", "msg": f"✅ 教学骨架规划完成：{lesson_title}，共 {total} 个节点"}}
    await asyncio.sleep(0)

    yield {
        "event": "dsl_ready",
        "data": {
            "lesson_title": lesson_title,
            "teaching_rationale": teaching_rationale,
            "total_steps": total,
            "steps": [{"step": s["step"], "step_title": s.get("step_title", s["operator_subtype"]), "operator_subtype": s["operator_subtype"]} for s in steps]
        }
    }
    await asyncio.sleep(0)

    results = []
    used_counts: Dict[str, int] = {}
    loop = asyncio.get_event_loop()
    _HEARTBEAT_INTERVAL = 10  # 每 10 秒发一次心跳，防止 proxy body timeout（undici 默认 5 分钟）
    _NODE_COOLDOWN = 3  # 节点间冷却（秒），防止 API 限频

    for i, step in enumerate(steps, 1):
        # 节点间限频延迟（第一个节点不需要等）
        if i > 1:
            await asyncio.sleep(_NODE_COOLDOWN)
        subtype = step["operator_subtype"]
        teaching_intent = step.get("teaching_intent", "")
        step_title = step.get("step_title", subtype)
        ctx = step.get("context") or operator_contexts.get(subtype, {})

        selection = explain_selection(subtype, ctx if ctx else None)
        pattern = selection["selected_pattern"]
        pattern_reason = selection.get("reason", "")
        filename_base = _make_step_filename(i, subtype, used_counts)

        yield {"event": "think_log", "data": {"type": "node_start", "msg": f"\n--- 节点 {i}/{total}: {step_title} ---"}}
        yield {"event": "think_log", "data": {"type": "pattern", "msg": f"🎯 选择交互模式: {pattern}{' — ' + pattern_reason if pattern_reason else ''}"}}
        yield {"event": "node_generating", "data": {"step": i, "total": total, "step_title": step_title, "operator_subtype": subtype}}
        await asyncio.sleep(0)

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
            "ir_path": None,
            "html_path": None,
            "html_size": 0,
            "has_svg": False,
            "has_widget": False,
            "error": None,
            "duration": 0,
        }

        enriched_context = topic_context
        if teaching_intent:
            enriched_context = f"{topic_context}\n\n本步骤教学意图：{teaching_intent}"

        # 生成 IR（含 Web 搜索 + LLM 调用，加超时保护防止永久卡死）
        # 外层最多重试 _IR_MAX_RETRIES 次（generate_ir 内部还有 3 次 JSON 解析重试）
        _IR_TIMEOUT = 300  # 单次 IR 生成最多 5 分钟
        _IR_MAX_RETRIES = 2  # 外层最多重试 2 次（共 3 次机会）
        yield {"event": "think_log", "data": {"type": "ir", "msg": "🔍 正在检索资料并生成教学内容结构..."}}
        await asyncio.sleep(0)

        ir_dict = None
        ir_last_error = None
        for _ir_attempt in range(_IR_MAX_RETRIES + 1):
            if _ir_attempt > 0:
                print(f"  🔄 IR 生成重试 {_ir_attempt}/{_IR_MAX_RETRIES}...", flush=True)
                yield {"event": "think_log", "data": {"type": "ir", "msg": f"🔄 IR 生成重试({_ir_attempt}/{_IR_MAX_RETRIES})..."}}
                await asyncio.sleep(1)  # 重试前短暂等待
            _ir_t0 = loop.time()
            try:
                _ir_executor = concurrent.futures.ThreadPoolExecutor(max_workers=1)
                _ir_future = loop.run_in_executor(
                    _ir_executor, lambda: generate_ir(subtype, topic, enriched_context, client, ctx, learner_profile=learner_profile, enable_web_search=True)
                )
                _ir_last_hb = loop.time()
                while not _ir_future.done():
                    _ir_now = loop.time()
                    if _ir_now - _ir_t0 > _IR_TIMEOUT:
                        _ir_future.cancel()
                        _ir_executor.shutdown(wait=False)
                        raise asyncio.TimeoutError()
                    if _ir_now - _ir_last_hb > _HEARTBEAT_INTERVAL:
                        yield {"event": "heartbeat", "data": {"node_id": f"N{str(i).zfill(2)}", "step": i, "phase": "ir", "elapsed": round(time.time() - t0)}}
                        _ir_last_hb = _ir_now
                    await asyncio.sleep(0.5)
                ir_dict = _ir_future.result()
                _ir_executor.shutdown(wait=False)
                print(f"  ⏱ IR 生成耗时: {loop.time() - _ir_t0:.1f}s", flush=True)
                break  # 成功，跳出重试循环
            except asyncio.TimeoutError:
                ir_last_error = f"IR生成超时（>{_IR_TIMEOUT}s）"
                print(f"  ⚠️ {ir_last_error} (attempt {_ir_attempt+1}/{_IR_MAX_RETRIES+1})", flush=True)
            except Exception as e:
                ir_last_error = str(e)
                print(f"  ⚠️ IR生成失败: {e} (attempt {_ir_attempt+1}/{_IR_MAX_RETRIES+1})", flush=True)

        if ir_dict is None:
            # 所有重试都失败，跳过节点
            _err_msg = f"IR生成失败（已重试{_IR_MAX_RETRIES}次）: {ir_last_error}"
            print(f"  ❌ {_err_msg}", flush=True)
            result["ir_status"] = "error"
            result["error"] = _err_msg
            result["duration"] = round(time.time() - t0, 1)
            results.append(result)
            yield {"event": "think_log", "data": {"type": "warning", "msg": f"⚠️ {_err_msg}"}}
            yield {"event": "node_error", "data": {"step": i, "step_title": step_title, "error": _err_msg}}
            continue

        if save_to_filesystem:
            ir_path = os.path.join(output_dir, f"{filename_base}_ir.json")
            with open(ir_path, "w", encoding="utf-8") as f:
                json.dump(ir_dict, f, ensure_ascii=False, indent=2)
        else:
            ir_path = None
        result["ir_status"] = "ok"
        result["ir_dict"] = ir_dict
        result["ir_path"] = ir_path
        yield {"event": "think_log", "data": {"type": "ir_done", "msg": "✅ 教学内容结构生成完毕，开始编写HTML交互页面..."}}
        await asyncio.sleep(0)

        # 编译 HTML
        if save_to_filesystem:
            html_path = os.path.join(output_dir, f"{filename_base}.html")
        else:
            import tempfile
            fd, html_path = tempfile.mkstemp(suffix=".html", prefix=f"{filename_base}_")
            os.close(fd)

        # 使用 Queue 实现 section 进度实时 yield
        section_queue: asyncio.Queue = asyncio.Queue()
        section_events = []

        def on_section_progress(evt):
            section_events.append(evt)
            # 线程安全地向 asyncio 队列投递事件
            loop.call_soon_threadsafe(section_queue.put_nowait, evt)

        # 每个节点用独立的线程池，避免默认池被僵尸线程（卡死的LLM请求）耗尽
        node_executor = concurrent.futures.ThreadPoolExecutor(max_workers=1)
        compile_future = loop.run_in_executor(
            node_executor, lambda: compile_ir_to_html_sectional(
                ir_dict=ir_dict, output_path=html_path,
                llm_client=client, inject_chat_widget=True,
                progress_callback=on_section_progress
            )
        )

        # 整个节点编译的 asyncio 层超时（秒）：N个section × 每section最多180s + buffer
        _NODE_COMPILE_TIMEOUT = 1800  # 30分钟上限，防止死等

        # 实时消费 section 进度，直到编译完成
        html = None
        html_compile_error = None
        node_id_str = f"N{str(i).zfill(2)}"
        _node_deadline = loop.time() + _NODE_COMPILE_TIMEOUT
        _last_heartbeat = time.time()
        while True:
            # 检查队列里有没有新的 section 事件
            try:
                evt = section_queue.get_nowait()
                yield {
                    "event": "node_section_progress",
                    "data": {
                        "node_id": node_id_str,
                        "step": i,
                        "section": evt.get("section"),
                        "section_step": evt.get("step"),
                        "section_total": evt.get("total"),
                        "label": evt.get("label"),
                        "size": evt.get("size", 0),
                    }
                }
                _last_heartbeat = time.time()
                await asyncio.sleep(0)
                continue
            except asyncio.QueueEmpty:
                pass

            # 心跳：防止长时间无数据导致 proxy/undici body timeout
            _hb_now = time.time()
            if _hb_now - _last_heartbeat > _HEARTBEAT_INTERVAL:
                yield {
                    "event": "heartbeat",
                    "data": {
                        "node_id": node_id_str,
                        "step": i,
                        "elapsed": round(_hb_now - t0),
                    }
                }
                _last_heartbeat = _hb_now
                await asyncio.sleep(0)

            # asyncio 层面的节点超时保护
            if loop.time() > _node_deadline:
                compile_future.cancel()
                node_executor.shutdown(wait=False)
                html_compile_error = TimeoutError(f"节点 {i} 编译超时（>{_NODE_COMPILE_TIMEOUT}s），跳过")
                break

            # 检查编译是否完成
            if compile_future.done():
                # 排空队列里残留的事件
                while not section_queue.empty():
                    evt = section_queue.get_nowait()
                    yield {
                        "event": "node_section_progress",
                        "data": {
                            "node_id": node_id_str,
                            "step": i,
                            "section": evt.get("section"),
                            "section_step": evt.get("step"),
                            "section_total": evt.get("total"),
                            "label": evt.get("label"),
                            "size": evt.get("size", 0),
                        }
                    }
                try:
                    html = compile_future.result()
                except Exception as e:
                    html_compile_error = e
                node_executor.shutdown(wait=False)
                break

            await asyncio.sleep(0.1)

        try:
            if html_compile_error:
                raise html_compile_error
            with open(html_path, "r", encoding="utf-8") as f:
                html_content = f.read()
            result["html_content"] = html_content
            result["html_status"] = "ok"
            result["html_path"] = html_path
            result["html_size"] = len(html_content)
            result["has_svg"] = "<svg" in html_content
            result["has_widget"] = "chat-widget" in html_content
            # 构建可通过静态文件路由访问的 URL（不走 SSE，避免大 payload 阻塞流）
            result["html_url"] = f"/lessons/{output_subdir}/{os.path.basename(html_path)}"
            print(f"  📦 节点 {i} HTML 完成: {result['html_size']}B, url={result['html_url']}", flush=True)
        except Exception as e:
            result["html_status"] = "error"
            result["error"] = f"HTML: {e}"
            print(f"  ❌ 节点 {i} HTML 失败: {e}", flush=True)

        result["duration"] = round(time.time() - t0, 1)
        results.append(result)

        # 推送节点完成事件（不含 html_content，前端通过 html_url 获取）
        node_event_data = {
            "step": i,
            "total": total,
            "node_id": node_id_str,
            "step_title": step_title,
            "operator_subtype": subtype,
            "html_status": result["html_status"],
            "html_size": result.get("html_size", 0),
            "section_events": section_events,
        }
        if result.get("html_url"):
            node_event_data["html_url"] = result["html_url"]
        print(f"  🔔 yield node_html_ready for node {i} (payload ~{len(json.dumps(node_event_data, ensure_ascii=False))}B)", flush=True)
        yield {"event": "node_html_ready", "data": node_event_data}
        print(f"  ✅ node_html_ready yielded for node {i}", flush=True)
        await asyncio.sleep(0)

    # 保存 meta.json 和索引
    if save_to_filesystem:
        meta = {
            "topic": topic,
            "lesson_title": lesson_title,
            "teaching_rationale": teaching_rationale,
            "topic_context": topic_context,
            "learner_profile": learner_profile.to_dict(),
            "planned_steps": steps,
            "created_at": datetime.now().isoformat(),
            "summary": [{k: v for k, v in r.items() if k not in ("ir_dict", "html_content")} for r in results],
        }
        meta_path = os.path.join(output_dir, "meta.json")
        with open(meta_path, "w", encoding="utf-8") as f:
            json.dump(meta, f, ensure_ascii=False, indent=2)

        # 更新教案库索引
        try:
            import subprocess
            build_index_script = os.path.join(os.path.dirname(__file__), "_build_library_index.py")
            subprocess.run(["python", build_index_script], capture_output=True, text=True, encoding="utf-8", errors="ignore")
        except Exception:
            pass

    ir_ok = sum(1 for r in results if r["ir_status"] == "ok")
    html_ok = sum(1 for r in results if r["html_status"] == "ok")
    output_dir_safe = output_dir.replace("\\", "/")

    yield {
        "event": "all_complete",
        "data": {
            "success": True,
            "topic": topic,
            "lesson_title": lesson_title,
            "teaching_rationale": teaching_rationale,
            "output_dir": output_dir_safe,
            "total_steps": total,
            "ir_success": ir_ok,
            "html_success": html_ok,
            "results": [{k: v for k, v in r.items() if k not in ("ir_dict", "html_content")} for r in results],
            "composition_html_url": f"/lessons/{output_subdir}/composition.html" if save_to_filesystem else None,
        }
    }


def main():
    parser = argparse.ArgumentParser(description="EduFlow 端到端教案生成器")
    parser.add_argument("--config", help="JSON 配置文件路径")
    parser.add_argument("--topic", help="知识主题")
    parser.add_argument("--learner", default="undergrad_cs",
                        choices=list(LEARNER_PRESETS.keys()),
                        help="学情预设名称")
    parser.add_argument("--output", help="输出子目录名（相对于 lesson_library/）")
    parser.add_argument("--operators", nargs="*", help="手动指定算子列表（默认由 LLM 规划）")
    parser.add_argument("--no-plan", action="store_true", help="跳过 LLM 规划，遍历全部算子")
    args = parser.parse_args()

    if args.config:
        with open(args.config, encoding="utf-8") as f:
            cfg = json.load(f)
        topic = cfg["topic"]
        topic_context = cfg.get("topic_context", "")
        learner_profile = LearnerProfile.from_dict(cfg["learner_profile"])
        operator_contexts = cfg.get("operator_contexts", {})
        output_subdir = cfg.get("output_subdir", topic.replace(" ", "_"))
    else:
        if not args.topic:
            parser.error("需要 --topic 或 --config")
        topic = args.topic
        topic_context = ""
        learner_profile = LEARNER_PRESETS[args.learner]
        operator_contexts = {}
        output_subdir = args.output or topic.replace(" ", "_").replace("（", "_").replace("）", "")

    settings = get_settings()
    client = LLMClient(settings)

    run_e2e(
        topic=topic,
        topic_context=topic_context,
        learner_profile=learner_profile,
        operator_contexts=operator_contexts,
        output_subdir=output_subdir,
        client=client,
        use_planner=not args.no_plan,
        operators=args.operators,
    )


if __name__ == "__main__":
    main()
