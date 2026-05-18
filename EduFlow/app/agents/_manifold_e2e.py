"""
流形学习（Manifold Learning）全算子端到端测试
主题：流形学习 - 高维数据的低维结构发现
枚举所有15个算子，生成 IR + 两阶段编译 HTML
"""

import sys
import os
import json
import time

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_ir_generator import generate_ir
from app.agents.v2_html_compiler import compile_ir_to_html
from app.agents.v2_operator_registry import OPERATOR_REGISTRY, select_pattern, explain_selection

# ── 主题配置 ────────────────────────────────────────────────

TOPIC = "流形学习（Manifold Learning）"
TOPIC_CONTEXT = """
流形学习是一类非线性降维方法，假设高维数据实际上分布在一个低维流形上。
核心算法包括：PCA（线性基线）、t-SNE、UMAP、Isomap、LLE（局部线性嵌入）。
关键概念：
- 流形假设：高维数据嵌入在低维非线性流形中
- 测地距离 vs 欧氏距离：沿流形表面的距离 vs 直线距离
- 邻域图：用 k-NN 图近似局部几何结构
- 保持局部结构 vs 全局结构的权衡
- 维度诅咒：高维空间中距离度量失效
典型应用：人脸识别、单细胞 RNA 测序、图像可视化
"""

# ── 每个算子的 context 配置（决定一对多映射选择）────────────

OPERATOR_CONTEXTS = {
    # O1: Abstraction / Instantiation
    "pattern_extraction": {
        "data_type": "numerical",
        "n_instances": 4,
        "is_comparison": True,
        # → invariant_detection_lab（默认，多算法对比找不变量）
    },
    "level_elevation": {
        "learner_level": "intermediate",
        "agency_ratio": 0.8,
        "has_formula": True,
        # → rule_construction_prompt（引导总结流形假设的通用原则）
    },
    "selective_suppression": {
        "data_type": "numerical",
        # → feature_toggle_interface（哪些维度/特征是关键的）
    },
    "instantiation": {
        "data_type": "numerical",
        # → example_generation_task（给出一个满足流形假设的具体数据集）
    },
    # O2: Representation Shift
    "encoding_shift": {
        "data_type": "numerical",
        # → dual_representation_view（高维原始空间 vs 低维嵌入空间）
    },
    "coordinate_reframing": {
        "data_type": "structural",
        # → transform_view_switch（欧氏坐标系 vs 测地距离坐标系）
    },
    "perspective_shift": {
        "data_type": "numerical",
        # → multi_view_panel（从数据分布/拓扑/算法三个视角看流形）
    },
    # O3: Structural Recomposition
    "decomposition": {
        "data_type": "structural",
        # → expandable_structure_graph（流形学习算法的组件分解）
    },
    "composition": {
        "data_type": "structural",
        # → drag_and_combine_workspace（组合邻域图+降维+可视化）
    },
    "reordering": {
        "data_type": "numerical",
        # → reorderable_pipeline（流形学习的步骤排序）
    },
    # O4: Constraint Perturbation
    "parameter_variation": {
        "data_type": "numerical",
        "is_comparison": True,
        "n_instances": 4,
        # → invariant_detection_lab（不同 perplexity/n_neighbors 对比）
    },
    "boundary_stressing": {
        "data_type": "numerical",
        # → extreme_case_simulator（极端情况：完全随机数据/完美流形）
    },
    "assumption_replacement": {
        "data_type": "structural",
        # → soft_hard_toggle（放松流形假设：如果数据不在流形上会怎样）
    },
    "constraint_relaxation": {
        "data_type": "numerical",
        # → soft_hard_toggle（放松局部线性假设）
    },
    # O5: Structural Transfer
    "isomorphic_mapping": {
        "data_type": "textual",
        # → analogy_mapping_board（地图投影 ↔ 流形降维的同构）
    },
    "analogical_transfer": {
        "data_type": "textual",
        "is_comparison": False,
        "learner_level": "intermediate",
        # → analogy_mapping_board（用"展开卷起的纸"类比流形展开）
    },
    "structural_embedding": {
        "data_type": "structural",
        # → embedding_visualizer（LLE 嵌入在 UMAP 框架中的结构关系）
    },
}

OUTPUT_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "manifold_e2e")
)
os.makedirs(OUTPUT_DIR, exist_ok=True)

# ── 主流程 ────────────────────────────────────────────────────

def main():
    settings = get_settings()
    client = LLMClient(settings)

    results = []
    total = len(OPERATOR_REGISTRY)

    print(f"\n{'='*60}")
    print(f"  流形学习 全算子端到端测试")
    print(f"  主题：{TOPIC}")
    print(f"  算子数：{total}")
    print(f"  输出目录：{OUTPUT_DIR}")
    print(f"{'='*60}\n")

    for i, subtype in enumerate(OPERATOR_REGISTRY.keys(), 1):
        ctx = OPERATOR_CONTEXTS.get(subtype, {})
        selection = explain_selection(subtype, ctx if ctx else None)
        pattern = selection["selected_pattern"]

        print(f"\n[{i:02d}/{total}] {subtype}")
        print(f"  pattern: {pattern}  ({selection['reason'] or '默认'})")

        t0 = time.time()
        result = {
            "operator_subtype": subtype,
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

        # Step 1: 生成 IR（强制重新生成，确保包含叙事字段）
        try:
            ir_dict = generate_ir(subtype, TOPIC, TOPIC_CONTEXT, client, ctx)
            ir_path = os.path.join(OUTPUT_DIR, f"{subtype}_ir.json")
            with open(ir_path, "w", encoding="utf-8") as f:
                json.dump(ir_dict, f, ensure_ascii=False, indent=2)
            result["ir_status"] = "ok"
            result["ir_path"] = ir_path
            has_hook = bool(ir_dict.get("learner_hook"))
            has_brief = bool(ir_dict.get("concept_brief"))
            print(f"  ✓ IR 生成 ({len(ir_dict)} 字段)  hook={has_hook}  brief={has_brief}")
        except Exception as e:
            result["ir_status"] = "error"
            result["error"] = f"IR: {e}"
            print(f"  ✗ IR 失败: {e}")
            result["duration"] = round(time.time() - t0, 1)
            results.append(result)
            continue

        # Step 2: 一次性 HTML 编译（含 SVG+JS）
        try:
            html = compile_ir_to_html(
                ir_dict=ir_dict,
                llm_client=client,
                inject_chat_widget=True,
            )
            html_path = os.path.join(OUTPUT_DIR, f"{subtype}.html")
            with open(html_path, "w", encoding="utf-8") as f:
                f.write(html)
            result["html_status"] = "ok"
            result["html_path"] = html_path
            result["html_size"] = len(html)
            result["has_svg"] = "<svg" in html
            result["has_widget"] = "chat-widget" in html
            print(f"  ✓ HTML 编译 {len(html):,}b  svg={result['has_svg']}  widget={result['has_widget']}")
        except Exception as e:
            result["html_status"] = "error"
            result["error"] = f"HTML: {e}"
            print(f"  ✗ HTML 失败: {e}")

        result["duration"] = round(time.time() - t0, 1)
        results.append(result)

    # ── 汇总报告 ────────────────────────────────────────────
    summary_path = os.path.join(OUTPUT_DIR, "summary.json")
    with open(summary_path, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"  汇总报告")
    print(f"{'='*60}")
    ir_ok = sum(1 for r in results if r["ir_status"] == "ok")
    html_ok = sum(1 for r in results if r["html_status"] == "ok")
    svg_ok = sum(1 for r in results if r["has_svg"])
    widget_ok = sum(1 for r in results if r["has_widget"])
    print(f"  IR 生成成功:   {ir_ok}/{total}")
    print(f"  HTML 编译成功: {html_ok}/{total}")
    print(f"  含 SVG:        {svg_ok}/{total}")
    print(f"  含 Chat Widget:{widget_ok}/{total}")
    print(f"\n  详细结果:")
    for r in results:
        status = "✓" if r["html_status"] == "ok" else "✗"
        size = f"{r['html_size']:,}b" if r["html_size"] else "—"
        print(f"  {status} [{r['operator_type']}] {r['operator_subtype']:25s} → {r['interaction_pattern']:30s} {size}")
    print(f"\n  输出目录: {OUTPUT_DIR}")
    print(f"  汇总: {summary_path}")


if __name__ == "__main__":
    main()
