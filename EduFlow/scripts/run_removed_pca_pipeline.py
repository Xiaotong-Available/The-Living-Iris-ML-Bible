from __future__ import annotations

import os
import sys
from pathlib import Path

# 将项目根目录添加到 Python 路径，以便导入 app 模块
ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

# 禁用 GPU 并阻止 nougat 自动下载
os.environ["CUDA_VISIBLE_DEVICES"] = ""
os.environ["NOUGAT_OFFLINE"] = "1"  # 如果 nougat 支持此环境变量
os.environ["HF_HUB_OFFLINE"] = "1"  # 禁用 HuggingFace Hub 下载

import csv
import json
import time
from datetime import datetime
from typing import Dict, List

from app.agents import HTMLVisualAgent, LessonPlannerAgent, MarkdownScriptAgent
from app.models import EduFlowNode, PlanLessonRequest, PlanLessonResponse, LearningContext
CSV_PATH = ROOT / "课程教学内容详细安排.csv"
OUTPUT_DIR = ROOT / "teaching_outputs" / "lesson13"
TARGET_WEEK = "13"
TIME_PER_PERIOD_MIN = 45


def main() -> None:
    start_time = time.time()
    print("\n" + "="*60)
    print(f"[{datetime.now().strftime('%H:%M:%S')}] 开始执行教学设计流程")
    print("="*60 + "\n")
    
    # 步骤1: 提取课程信息
    print(f"[{datetime.now().strftime('%H:%M:%S')}] [1/5] 提取课程信息...")
    removed_row = remove_target_lesson(CSV_PATH, target_week=TARGET_WEEK)
    request = row_to_request(removed_row)
    step1_time = time.time()
    print(f"    完成 (耗时: {step1_time - start_time:.1f}秒)\n")

    # 步骤2: 生成教学计划
    print(f"[{datetime.now().strftime('%H:%M:%S')}] [2/5] 生成教学计划 (调用Planner Agent)...")
    planner = LessonPlannerAgent()
    plan = planner.plan_lesson(request)
    step2_time = time.time()
    print(f"    完成 - 生成了 {len(plan.nodes)} 个教学节点")
    print(f"    耗时: {step2_time - step1_time:.1f}秒\n")

    html_agent = HTMLVisualAgent()
    md_agent = MarkdownScriptAgent()

    html_fragments: Dict[str, str] = {}
    md_scripts: Dict[str, str] = {}

    # 步骤3: 生成HTML片段（带重试机制）
    print(f"[{datetime.now().strftime('%H:%M:%S')}] [3/5] 生成HTML可视化片段...")
    print(f"    总共 {len(plan.nodes)} 个节点，每个需调用1次LLM")
    failed_nodes = []
    for idx, node in enumerate(plan.nodes, 1):
        node_start = time.time()
        print(f"    [{idx}/{len(plan.nodes)}] 生成节点 '{node.node_id}' - {node.title[:30]}...", end='', flush=True)
        
        # 重试机制：最多3次
        success = False
        for attempt in range(3):
            try:
                html_fragments[node.node_id] = html_agent.render_node(node).html
                success = True
                print(f" 完成 ({time.time() - node_start:.1f}s)")
                break
            except Exception as e:
                if attempt < 2:  # 前2次失败继续重试
                    print(f" 重试{attempt+1}...", end='', flush=True)
                    time.sleep(5)  # 等待5秒后重试
                else:  # 第3次失败，记录并跳过
                    print(f" 失败 ({e.__class__.__name__})")
                    failed_nodes.append((node.node_id, str(e)))
                    html_fragments[node.node_id] = f"<p>生成失败: {e.__class__.__name__}</p>"
    
    step3_time = time.time()
    if failed_nodes:
        print(f"    ⚠️  {len(failed_nodes)} 个节点生成失败: {[n[0] for n in failed_nodes]}")
    print(f"    HTML片段生成耗时: {step3_time - step2_time:.1f}秒\n")
    
    # 步骤4: 生成Markdown脚本（带重试机制）
    print(f"[{datetime.now().strftime('%H:%M:%S')}] [4/5] 生成Markdown教学脚本...")
    print(f"    总共 {len(plan.nodes)} 个节点，每个需调用1次LLM")
    failed_md_nodes = []
    for idx, node in enumerate(plan.nodes, 1):
        node_start = time.time()
        print(f"    [{idx}/{len(plan.nodes)}] 生成节点 '{node.node_id}' - {node.title[:30]}...", end='', flush=True)
        
        # 重试机制：最多3次
        success = False
        for attempt in range(3):
            try:
                md_scripts[node.node_id] = md_agent.render_script(node).markdown
                success = True
                print(f" 完成 ({time.time() - node_start:.1f}s)")
                break
            except Exception as e:
                if attempt < 2:  # 前2次失败继续重试
                    print(f" 重试{attempt+1}...", end='', flush=True)
                    time.sleep(5)  # 等待5秒后重试
                else:  # 第3次失败，记录并跳过
                    print(f" 失败 ({e.__class__.__name__})")
                    failed_md_nodes.append((node.node_id, str(e)))
                    md_scripts[node.node_id] = f"# 生成失败\n\n错误: {e.__class__.__name__}"
    
    step4_time = time.time()
    if failed_md_nodes:
        print(f"    ⚠️  {len(failed_md_nodes)} 个节点生成失败: {[n[0] for n in failed_md_nodes]}")
    print(f"    Markdown脚本生成耗时: {step4_time - step3_time:.1f}秒\n")

    # 步骤5: 写入输出文件
    print(f"[{datetime.now().strftime('%H:%M:%S')}] [5/5] 写入输出文件...")
    write_outputs(
        removed_row=removed_row,
        plan=plan,
        html_fragments=html_fragments,
        md_scripts=md_scripts,
    )
    step5_time = time.time()
    print(f"    完成 (耗时: {step5_time - step4_time:.1f}秒)\n")

    total_time = time.time() - start_time
    print("\n" + "="*60)
    print(f"[{datetime.now().strftime('%H:%M:%S')}] 流程全部完成！")
    print(f"    输出目录: {OUTPUT_DIR}")
    print(f"    总耗时: {total_time:.1f}秒 ({total_time/60:.1f}分钟)")
    print(f"    平均每节点: {total_time/len(plan.nodes):.1f}秒")
    print("="*60 + "\n")


def remove_target_lesson(csv_path: Path, *, target_week: str) -> Dict[str, str]:
    rows = read_csv(csv_path)
    removed_row = None

    for row in rows:
        if row["教学周次"] == target_week:
            removed_row = row
            break

    if removed_row is None:
        cached_row_path = OUTPUT_DIR / "source_lesson_row.json"
        if cached_row_path.exists():
            print(
                f"未在 CSV 中找到教学周次「{target_week}」，将复用缓存的课程行。",
                flush=True,
            )
            return json.loads(cached_row_path.read_text(encoding="utf-8"))
        raise RuntimeError(f"未找到教学周次「{target_week}」的课程，无法示例。")

    return removed_row


def row_to_request(row: Dict[str, str]) -> PlanLessonRequest:
    knowledge_points = [
        item.strip()
        for item in row["具体教学内容"].splitlines()
        if item.strip()
    ]

    outline_parts = [
        f"课程思政点：{row['课程思政点']}",
        f"思政融入方式：{row['思政融入方式']}",
        f"教学方法：{row['教学方法']}",
        "具体教学内容：",
        row["具体教学内容"],
        "知识点详解：",
        row["知识点详解"],
        "实践环节：",
        row["实践环节"],
        f"重点难点：{row['重点难点']}",
        f"评估方式：{row['评估方式']}",
    ]
    lesson_outline = "\n".join(part.strip() for part in outline_parts if part.strip())

    time_budget = int(row["课时"]) * TIME_PER_PERIOD_MIN

    # 🎯 使用learning_report_ai_enhanced_new.md中的学情数据进行实验
    learning_context = create_demo_learning_context()
    
    if learning_context:
        print(f"    >> 学情数据: 平均{learning_context.average_score}分, {len(learning_context.weak_points)}个薄弱点, {len(learning_context.common_misconceptions)}个误解 -> ZPD模式")
    
    return PlanLessonRequest(
        lesson_id=f"Week{row['教学周次']}",
        lesson_title=row["教学单元"],
        lesson_outline=lesson_outline,
        knowledge_points=knowledge_points or None,
        target_students="大数据分析课程学生",
        time_budget_min=time_budget,
        learning_context=learning_context,  # ✨ 添加学情上下文
    )


def wrap_html_fragment(html_fragment: str, node_id: str) -> str:
    """将HTML片段包装为完整的HTML文档，包含CSS和JavaScript"""
    return f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{node_id}</title>
    <style>
        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }}

        body {{
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', 'PingFang SC', sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }}

        .edu-node {{
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            overflow: hidden;
            animation: slideIn 0.6s ease-out;
        }}

        @keyframes slideIn {{
            from {{
                opacity: 0;
                transform: translateY(30px);
            }}
            to {{
                opacity: 1;
                transform: translateY(0);
            }}
        }}

        .node-header {{
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            position: relative;
            overflow: hidden;
        }}

        .node-header::before {{
            content: '';
            position: absolute;
            top: -50%;
            right: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
            animation: pulse 3s ease-in-out infinite;
        }}

        @keyframes pulse {{
            0%, 100% {{ transform: scale(1); opacity: 0.5; }}
            50% {{ transform: scale(1.1); opacity: 0.8; }}
        }}

        .node-title {{
            font-size: 2em;
            margin-bottom: 15px;
            position: relative;
            z-index: 1;
            animation: fadeInDown 0.8s ease-out;
        }}

        @keyframes fadeInDown {{
            from {{
                opacity: 0;
                transform: translateY(-20px);
            }}
            to {{
                opacity: 1;
                transform: translateY(0);
            }}
        }}

        .node-meta {{
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            position: relative;
            z-index: 1;
        }}

        .node-meta span {{
            background: rgba(255, 255, 255, 0.2);
            padding: 8px 16px;
            border-radius: 20px;
            backdrop-filter: blur(10px);
            animation: fadeInUp 1s ease-out;
        }}

        @keyframes fadeInUp {{
            from {{
                opacity: 0;
                transform: translateY(20px);
            }}
            to {{
                opacity: 1;
                transform: translateY(0);
            }}
        }}

        .node-main-content {{
            padding: 40px;
        }}

        /* 概念图样式 */
        .concept-map-container {{
            position: relative;
            min-height: 400px;
            padding: 30px;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            border-radius: 15px;
            margin: 20px 0;
        }}

        .concept-node {{
            background: white;
            border-radius: 15px;
            padding: 20px;
            margin: 15px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            cursor: pointer;
            position: relative;
            animation: scaleIn 0.5s ease-out;
        }}

        @keyframes scaleIn {{
            from {{
                opacity: 0;
                transform: scale(0.8);
            }}
            to {{
                opacity: 1;
                transform: scale(1);
            }}
        }}

        .concept-node:hover {{
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }}

        .concept-node.central {{
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            font-size: 1.2em;
            text-align: center;
            margin: 20px auto;
            max-width: 400px;
        }}

        .concept-node h3, .concept-node h4 {{
            margin-bottom: 10px;
            color: inherit;
        }}

        .related-concepts, .sub-nodes {{
            list-style: none;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-top: 30px;
        }}

        .related-concepts .concept-node, .sub-nodes .concept-node {{
            animation-delay: calc(var(--index, 0) * 0.1s);
        }}

        .sub-nodes {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-top: 30px;
            position: relative;
            z-index: 2;
        }}

        /* 评估部分样式 */
        .assessment-section {{
            margin-top: 40px;
            padding: 30px;
            background: #f8f9fa;
            border-radius: 15px;
            border-left: 5px solid #667eea;
        }}

        .assessment-section h3 {{
            color: #667eea;
            margin-bottom: 20px;
            font-size: 1.5em;
        }}

        .inline-question {{
            background: white;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }}

        .question-options, .inline-options {{
            list-style: none;
            margin: 20px 0;
        }}

        .question-options li, .inline-options li {{
            margin: 12px 0;
            padding: 12px;
            background: #f8f9fa;
            border-radius: 8px;
            transition: all 0.3s ease;
        }}

        .question-options li:hover, .inline-options li:hover {{
            background: #e9ecef;
            transform: translateX(5px);
        }}

        .question-options label, .inline-options label {{
            display: flex;
            align-items: center;
            cursor: pointer;
            font-size: 1.1em;
        }}

        .question-options input[type="radio"], .inline-options input[type="radio"] {{
            margin-right: 10px;
            width: 20px;
            height: 20px;
            cursor: pointer;
        }}

        .inline-options li label {{
            width: 100%;
        }}

        .inline-options li label span {{
            flex: 1;
        }}

        .submit-check-btn {{
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 25px;
            font-size: 1em;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }}

        .submit-check-btn:hover {{
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
        }}

        .submit-check-btn:active {{
            transform: translateY(0);
        }}

        .feedback-placeholder {{
            margin-top: 20px;
            padding: 15px;
            border-radius: 8px;
            min-height: 50px;
            transition: all 0.3s ease;
        }}

        .feedback-placeholder.correct {{
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }}

        .feedback-placeholder.incorrect {{
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }}

        /* 导航样式 */
        .node-navigation {{
            padding: 30px;
            background: #f8f9fa;
            text-align: center;
            border-top: 1px solid #dee2e6;
        }}

        .next-node-btn {{
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            padding: 15px 40px;
            border-radius: 30px;
            font-size: 1.1em;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }}

        .next-node-btn:hover {{
            transform: translateY(-3px);
            box-shadow: 0 6px 25px rgba(102, 126, 234, 0.6);
        }}

        /* SVG连接线样式 */
        .connection-lines {{
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        }}

        .connection-lines line {{
            stroke: #667eea;
            stroke-width: 2;
            stroke-dasharray: 5,5;
            animation: dash 2s linear infinite;
            opacity: 0.6;
        }}

        @keyframes dash {{
            to {{
                stroke-dashoffset: -20;
            }}
        }}

        /* 响应式设计 */
        @media (max-width: 768px) {{
            .node-main-content {{
                padding: 20px;
            }}

            .concept-map-container {{
                padding: 15px;
            }}

            .related-concepts {{
                grid-template-columns: 1fr;
            }}

            .node-title {{
                font-size: 1.5em;
            }}
        }}

        /* 其他节点类型的样式 */
        section[data-node-id] {{
            animation: slideIn 0.6s ease-out;
        }}

        .scenario-intro {{
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            padding: 30px;
            border-radius: 15px;
            margin: 20px 0;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }}

        .scenario-intro h2 {{
            margin-bottom: 15px;
        }}

        .interactive-placeholder {{
            margin-top: 20px;
            min-height: 200px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 10px;
            backdrop-filter: blur(10px);
        }}

        .meta-info {{
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 15px;
        }}

        .meta-info p {{
            margin: 0;
        }}

        .duration {{
            display: inline-block;
            background: rgba(255, 255, 255, 0.2);
            padding: 5px 15px;
            border-radius: 15px;
            font-size: 0.9em;
        }}
    </style>
</head>
<body>
    {html_fragment}
    
    <script>
        // 概念节点交互
        document.addEventListener('DOMContentLoaded', function() {{
            // 为概念节点添加点击动画
            const conceptNodes = document.querySelectorAll('.concept-node');
            conceptNodes.forEach((node, index) => {{
                node.style.setProperty('--index', index);
                node.addEventListener('click', function() {{
                    this.style.animation = 'none';
                    setTimeout(() => {{
                        this.style.animation = 'scaleIn 0.3s ease-out';
                    }}, 10);
                }});
            }});

            // 绘制概念图连接线
            drawConceptConnections();

            // 处理内联评估
            setupInlineAssessment();
        }});

        function drawConceptConnections() {{
            const container = document.querySelector('.concept-map-container');
            if (!container) return;

            // 查找或创建SVG容器
            let svg = container.querySelector('.connection-lines, .connections-placeholder');
            if (!svg) {{
                svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                svg.setAttribute('class', 'connection-lines');
                svg.setAttribute('style', 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;');
                container.style.position = 'relative';
                container.insertBefore(svg, container.firstChild);
            }}

            // 清空现有连接线
            svg.innerHTML = '';

            const centralNode = container.querySelector('.concept-node.central');
            const subNodes = container.querySelectorAll('.concept-node:not(.central), .sub-nodes .concept-node, .related-concepts .concept-node');

            if (!centralNode || subNodes.length === 0) return;

            // 等待布局稳定后再绘制
            setTimeout(() => {{
                const containerRect = container.getBoundingClientRect();
                const centralRect = centralNode.getBoundingClientRect();
                const centralX = centralRect.left + centralRect.width / 2 - containerRect.left;
                const centralY = centralRect.top + centralRect.height / 2 - containerRect.top;

                subNodes.forEach(subNode => {{
                    const subRect = subNode.getBoundingClientRect();
                    const subX = subRect.left + subRect.width / 2 - containerRect.left;
                    const subY = subRect.top + subRect.height / 2 - containerRect.top;

                    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                    line.setAttribute('x1', centralX);
                    line.setAttribute('y1', centralY);
                    line.setAttribute('x2', subX);
                    line.setAttribute('y2', subY);
                    line.setAttribute('stroke', '#667eea');
                    line.setAttribute('stroke-width', '2');
                    line.setAttribute('stroke-dasharray', '5,5');
                    line.setAttribute('opacity', '0.6');
                    svg.appendChild(line);
                }});
            }}, 100);

            // 窗口大小改变时重新绘制
            let resizeTimer;
            window.addEventListener('resize', function() {{
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(drawConceptConnections, 250);
            }});
        }}

        function setupInlineAssessment() {{
            // 处理有提交按钮的评估
            const submitBtn = document.querySelector('.submit-check-btn');
            if (submitBtn) {{
                submitBtn.addEventListener('click', function() {{
                    const question = this.closest('.inline-question, .assessment-section');
                    if (!question) return;

                    const selected = question.querySelector('input[type="radio"]:checked');
                    const feedbackDiv = question.querySelector('.feedback-placeholder, .assessment-feedback-placeholder');

                    if (!selected) {{
                        if (feedbackDiv) {{
                            feedbackDiv.textContent = '请先选择一个答案';
                            feedbackDiv.className = 'feedback-placeholder incorrect';
                        }}
                        return;
                    }}

                    // 根据问题内容判断正确答案
                    const questionText = question.textContent || '';
                    let correctAnswers = [];
                    
                    // 根据问题内容推断正确答案
                    if (questionText.includes('顶点') || questionText.includes('人') || questionText.includes('城市')) {{
                        correctAnswers = ['b', 'vertex', '顶点'];
                    }} else if (questionText.includes('边') || questionText.includes('航线') || questionText.includes('连接')) {{
                        correctAnswers = ['a', 'edge', '边'];
                    }}

                    const isCorrect = correctAnswers.includes(selected.value);

                    if (feedbackDiv) {{
                        feedbackDiv.textContent = isCorrect 
                            ? '✓ 回答正确！很好，你理解了核心概念。' 
                            : '✗ 回答不正确。请再思考一下。';
                        feedbackDiv.className = `feedback-placeholder ${{isCorrect ? 'correct' : 'incorrect'}}`;
                        feedbackDiv.style.animation = 'fadeInUp 0.5s ease-out';
                    }}

                    // 禁用已选择的选项
                    question.querySelectorAll('input[type="radio"]').forEach(radio => {{
                        radio.disabled = true;
                    }});
                    this.disabled = true;
                    this.textContent = '已提交';
                }});
            }}

            // 处理点击选项即反馈的评估（无提交按钮）
            const assessmentSections = document.querySelectorAll('.assessment-section[data-assessment-mode="inline_check"]');
            assessmentSections.forEach(section => {{
                const radios = section.querySelectorAll('input[type="radio"]');
                const feedbackDiv = section.querySelector('.assessment-feedback-placeholder, .feedback-placeholder');
                
                if (radios.length > 0 && feedbackDiv && !section.querySelector('.submit-check-btn')) {{
                    radios.forEach(radio => {{
                        radio.addEventListener('change', function() {{
                            // 根据问题内容判断正确答案
                            const questionText = section.textContent || '';
                            let correctAnswers = [];
                            
                            if (questionText.includes('顶点') || questionText.includes('人')) {{
                                correctAnswers = ['vertex', '顶点'];
                            }} else if (questionText.includes('边') || questionText.includes('连接')) {{
                                correctAnswers = ['edge', '边'];
                            }}

                            const isCorrect = correctAnswers.includes(this.value);
                            
                            feedbackDiv.textContent = isCorrect 
                                ? '✓ 回答正确！很好，你理解了核心概念。' 
                                : '✗ 回答不正确。请再思考一下。';
                            feedbackDiv.className = `feedback-placeholder ${{isCorrect ? 'correct' : 'incorrect'}}`;
                            feedbackDiv.style.animation = 'fadeInUp 0.5s ease-out';
                            
                            // 禁用所有选项
                            radios.forEach(r => r.disabled = true);
                        }});
                    }});
                }}
            }});
        }}

        // 添加滚动时的视差效果
        window.addEventListener('scroll', function() {{
            const nodes = document.querySelectorAll('.concept-node');
            const scrollY = window.scrollY;
            
            nodes.forEach((node, index) => {{
                const rect = node.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                
                if (isVisible) {{
                    const offset = (rect.top - window.innerHeight / 2) * 0.1;
                    node.style.transform = `translateY(${{offset}}px)`;
                }}
            }});
        }});
    </script>
</body>
</html>"""


def write_outputs(
    *,
    removed_row: Dict[str, str],
    plan: PlanLessonResponse,
    html_fragments: Dict[str, str],
    md_scripts: Dict[str, str],
) -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUTPUT_DIR / "html").mkdir(exist_ok=True)
    (OUTPUT_DIR / "markdown").mkdir(exist_ok=True)

    (OUTPUT_DIR / "source_lesson_row.json").write_text(
        json.dumps(removed_row, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    plan_json = json.dumps(
        plan.model_dump(mode="json"),
        ensure_ascii=False,
        indent=2,
    )
    (OUTPUT_DIR / "lesson_plan.json").write_text(
        plan_json,
        encoding="utf-8",
    )
    (OUTPUT_DIR / "lesson_plan.md").write_text(
        summarize_plan(plan),
        encoding="utf-8",
    )

    for node_id, html in html_fragments.items():
        # 使用包装函数生成完整的HTML文档
        full_html = wrap_html_fragment(html, node_id)
        (OUTPUT_DIR / "html" / f"{node_id}.html").write_text(full_html, encoding="utf-8")

    for node_id, markdown in md_scripts.items():
        (OUTPUT_DIR / "markdown" / f"{node_id}.md").write_text(
            markdown,
            encoding="utf-8",
        )


def summarize_plan(plan: PlanLessonResponse) -> str:
    lines = [
        f"# {plan.lesson_title}",
        "",
        f"- Lesson ID: {plan.lesson_id}",
        f"- Node count: {len(plan.nodes)}",
        "",
        "## 节点概览",
    ]
    for node in plan.nodes:
        lines.append(
            f"- {node.node_id} · {node.title} ｜ {node.duration_min}min · "
            f"{node.presentation_mode.value} · Bloom: {node.bloom_level.value}"
        )
    return "\n".join(lines)


def create_demo_learning_context() -> LearningContext:
    """
    基于 learning_report_ai_enhanced_new.md 创建演示学情数据
    
    报告关键信息：
    - 章节：DSI_1.2_多元线性回归及模型评估Q
    - 平均分：85.05分
    - 参与率：52.56%
    - 代码质量：69.3分（薄弱）
    - 核心问题：将线性回归误用于分类问题
    """
    return LearningContext(
        # 整体统计
        participation_rate=52.56,
        average_score=85.05,
        score_std=18.5,  # 两极分化严重
        
        # 维度得分
        execution_score=81.79,
        knowledge_score=79.81,
        code_quality_score=69.3,  # 明显短板
        
        # 知识点掌握情况（从报告的表格数据提取）
        knowledge_mastery={
            "手动验证计算": 40.0,  # 最薄弱
            "模型训练": 50.0,
            "统计模型": 55.0,
            "分类问题处理": 57.5,
            "自定义函数编写": 62.5,
            "异常处理": 62.5,
            "线性回归": 72.0,
            "模型选择": 75.0,
            "数据预处理": 79.17,
            "模型评估指标": 84.02,
            "数据导入和处理": 87.5,
            "R²计算与验证": 91.67,  # 最优秀
        },
        
        # 薄弱点（得分<60的知识点）
        weak_points=[
            "手动验证计算",
            "模型训练",
            "统计模型",
            "分类问题处理",
        ],
        
        # 常见误解（从报告中提取）
        common_misconceptions=[
            "将线性回归应用于分类问题（19人将线性回归用于鸢尾花分类）",
            "线性回归适用于分类问题（鸢尾花数据集本质是分类问题）",
            "忽视模型适用边界，混淆回归与分类的本质区别",
        ],
        
        # 需要提升的方面
        improvement_areas=[
            "代码质量（69.3分）- 普遍缺乏异常处理机制",
            "模型选择原则 - 理解回归vs分类的适用边界",
            "手动验证计算 - 深化对模型底层原理的理解",
            "编程规范 - 代码健壮性和工程实践能力",
            "概念性知识与程序性知识的融合",
        ],
        
        # AI洞察（从报告摘录）
        ai_insights=(
            "本次学情分析显示，班级整体学习状态呈现显著的两极分化趋势。52.56%的参与率揭示了近半数学生可能存在学习脱节或畏难情绪。"
            "代码质量（69.3分）是明显短板，普遍缺乏异常处理机制；将线性回归误用于分类问题是核心教学风险，反映出学生对模型适用边界理解模糊；"
            "手动验证计算等基础知识点得分极低，说明学生可能停留在调用库函数的层面，缺乏深度理解。"
            "教学环节可能存在：过度侧重API调用而轻视模型原理辨析、缺乏对比性案例教学、编程教学中忽视工程规范训练。"
        ),
    )


def read_csv(csv_path: Path) -> List[Dict[str, str]]:
    with csv_path.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        return list(reader)


def write_csv(csv_path: Path, rows: List[Dict[str, str]], fieldnames) -> None:
    with csv_path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


if __name__ == "__main__":
    main()

