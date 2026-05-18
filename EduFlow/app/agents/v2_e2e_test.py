"""
DSL v2 端到端测试
知识主题：梯度下降（Gradient Descent）
测试所有 17 个算子的 IR 生成 + HTML 编译

运行方式：
    cd d:\visualize-ml-book4
    python -m EduFlow.app.agents.v2_e2e_test

输出：
    EduFlow/teaching_outputs/v2_e2e/  目录下
    - {operator_subtype}_ir.json      填充好的 IR
    - {operator_subtype}.html         编译后的 HTML
    - summary.json                    汇总报告
"""

import json
import os
import sys
import time
from datetime import datetime
from typing import Dict, Any, List

_EDUFLOW_ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
sys.path.insert(0, os.path.abspath(_EDUFLOW_ROOT))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_operator_registry import OPERATOR_REGISTRY, OPERATOR_TO_PATTERN
from app.agents.v2_ir_generator import generate_ir
from app.agents.v2_html_compiler import compile_ir_to_html


# ── 测试主题配置 ──────────────────────────────────────────────

TOPIC = "梯度下降"
TOPIC_CONTEXT = """
梯度下降是机器学习中最核心的优化算法。
核心公式：θ_new = θ_old - α * ∇L(θ)
关键概念：
- 学习率 α：控制每步更新的步长（过大震荡，过小收敛慢）
- 损失函数 L(θ)：衡量模型预测误差
- 梯度 ∇L：损失函数对参数的偏导数，指向损失增大最快的方向
- 局部最小值 vs 全局最小值
- 批量梯度下降（BGD）、随机梯度下降（SGD）、小批量梯度下降（Mini-batch GD）
- 动量（Momentum）、Adam 等改进算法
学习者背景：已了解微积分基础，初次接触机器学习优化
"""

# 测试的算子列表（全部 17 个，按 O1→O5 顺序）
ALL_OPERATORS = list(OPERATOR_REGISTRY.keys())

OUTPUT_DIR = os.path.join(
    os.path.abspath(_EDUFLOW_ROOT), "teaching_outputs", "v2_e2e"
)


def ensure_output_dir():
    os.makedirs(OUTPUT_DIR, exist_ok=True)


def run_single_operator(
    operator_subtype: str,
    llm_client: LLMClient,
) -> Dict[str, Any]:
    """运行单个算子的完整流水线：IR生成 + HTML编译"""
    pattern = OPERATOR_TO_PATTERN[operator_subtype]
    result = {
        "operator_subtype": operator_subtype,
        "interaction_pattern": pattern,
        "operator_type": OPERATOR_REGISTRY[operator_subtype]["operator_type"],
        "ir_status": "pending",
        "html_status": "pending",
        "ir_path": None,
        "html_path": None,
        "ir_field_count": 0,
        "html_size_bytes": 0,
        "error": None,
        "duration_seconds": 0,
    }

    t0 = time.time()

    # Step 1: IR 生成
    print(f"\n  [IR] {operator_subtype} → {pattern}")
    try:
        ir_dict = generate_ir(
            operator_subtype=operator_subtype,
            topic=TOPIC,
            topic_context=TOPIC_CONTEXT,
            llm_client=llm_client,
        )
        ir_path = os.path.join(OUTPUT_DIR, f"{operator_subtype}_ir.json")
        with open(ir_path, "w", encoding="utf-8") as f:
            json.dump(ir_dict, f, ensure_ascii=False, indent=2)
        result["ir_status"] = "ok"
        result["ir_path"] = ir_path
        result["ir_field_count"] = len(ir_dict)
        print(f"       ✓ IR 生成成功，{len(ir_dict)} 个字段")
    except Exception as e:
        result["ir_status"] = "error"
        result["error"] = f"IR生成失败: {str(e)}"
        print(f"       ✗ IR 生成失败: {e}")
        result["duration_seconds"] = round(time.time() - t0, 1)
        return result

    # Step 2: HTML 编译
    print(f"  [HTML] 编译 {pattern}...")
    try:
        html = compile_ir_to_html(ir_dict=ir_dict, llm_client=llm_client)
        html_path = os.path.join(OUTPUT_DIR, f"{operator_subtype}.html")
        with open(html_path, "w", encoding="utf-8") as f:
            f.write(html)
        result["html_status"] = "ok"
        result["html_path"] = html_path
        result["html_size_bytes"] = len(html.encode("utf-8"))
        print(f"       ✓ HTML 编译成功，{result['html_size_bytes']:,} bytes")
    except Exception as e:
        result["html_status"] = "error"
        result["error"] = f"HTML编译失败: {str(e)}"
        print(f"       ✗ HTML 编译失败: {e}")

    result["duration_seconds"] = round(time.time() - t0, 1)
    return result


def run_e2e_test(operators: List[str] = None):
    """运行端到端测试"""
    if operators is None:
        operators = ALL_OPERATORS

    ensure_output_dir()
    settings = get_settings()
    llm_client = LLMClient(settings)

    print("=" * 60)
    print(f"DSL v2 端到端测试")
    print(f"知识主题：{TOPIC}")
    print(f"模型：{settings.html_model} ({llm_client._provider})")
    print(f"算子数量：{len(operators)}")
    print(f"输出目录：{OUTPUT_DIR}")
    print("=" * 60)

    if not llm_client.available:
        print("❌ LLM 客户端不可用，请检查 API Key 配置")
        return

    results = []
    total_t0 = time.time()

    for i, subtype in enumerate(operators, 1):
        print(f"\n[{i}/{len(operators)}] {subtype}")
        r = run_single_operator(subtype, llm_client)
        results.append(r)

    total_duration = round(time.time() - total_t0, 1)

    # 汇总报告
    ok_ir = sum(1 for r in results if r["ir_status"] == "ok")
    ok_html = sum(1 for r in results if r["html_status"] == "ok")
    total = len(results)

    summary = {
        "topic": TOPIC,
        "model": settings.html_model,
        "provider": llm_client._provider,
        "timestamp": datetime.now().isoformat(),
        "total_operators": total,
        "ir_success": ok_ir,
        "html_success": ok_html,
        "total_duration_seconds": total_duration,
        "results": results,
    }

    summary_path = os.path.join(OUTPUT_DIR, "summary.json")
    with open(summary_path, "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print("\n" + "=" * 60)
    print("测试完成")
    print(f"  IR 生成：{ok_ir}/{total} 成功")
    print(f"  HTML 编译：{ok_html}/{total} 成功")
    print(f"  总耗时：{total_duration}s")
    print(f"  汇总报告：{summary_path}")
    print("=" * 60)

    # 打印失败项
    failures = [r for r in results if r["ir_status"] != "ok" or r["html_status"] != "ok"]
    if failures:
        print("\n失败项：")
        for r in failures:
            print(f"  ✗ {r['operator_subtype']}: {r.get('error', '未知错误')}")

    return summary


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="DSL v2 端到端测试")
    parser.add_argument(
        "--operators", nargs="+", default=None,
        help="指定要测试的算子（默认全部17个）"
    )
    parser.add_argument(
        "--only", type=str, default=None,
        help="只测试单个算子"
    )
    args = parser.parse_args()

    if args.only:
        ops = [args.only]
    elif args.operators:
        ops = args.operators
    else:
        ops = ALL_OPERATORS

    run_e2e_test(ops)
