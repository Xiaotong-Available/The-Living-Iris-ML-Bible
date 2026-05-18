"""
重新生成三个问题页面：
1. boundary_stressing  - SVG 图太小（双层嵌套 + flex center）
2. parameter_variation - SVG 图太大溢出（双层嵌套 + height:120px）
3. encoding_shift      - 拖拽无响应（无 JS 交互）
"""
import sys, os, json
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_ir_generator import generate_ir
from app.agents.v2_html_compiler import compile_ir_to_html
from app.agents.v2_operator_registry import explain_selection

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
"""

OUTPUT_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "manifold_e2e")
)

TARGETS = [
    {
        "subtype": "boundary_stressing",
        "context": {"data_type": "numerical"},
    },
    {
        "subtype": "parameter_variation",
        "context": {"data_type": "numerical", "is_comparison": True, "n_instances": 4},
    },
    {
        "subtype": "encoding_shift",
        "context": {"data_type": "numerical"},
    },
]

def main():
    settings = get_settings()
    client = LLMClient(settings)

    for t in TARGETS:
        subtype = t["subtype"]
        ctx = t["context"]
        sel = explain_selection(subtype, ctx)
        pattern = sel["selected_pattern"]
        print(f"\n{'='*50}")
        print(f"[{subtype}] → {pattern}")

        # 强制重新生成 IR（叙事字段是新增的）
        ir_path = os.path.join(OUTPUT_DIR, f"{subtype}_ir.json")
        print(f"  → 重新生成 IR（含叙事字段）...")
        ir_dict = generate_ir(subtype, TOPIC, TOPIC_CONTEXT, client, ctx)
        with open(ir_path, "w", encoding="utf-8") as f:
            json.dump(ir_dict, f, ensure_ascii=False, indent=2)
        has_hook = bool(ir_dict.get("learner_hook"))
        has_brief = bool(ir_dict.get("concept_brief"))
        print(f"  ✓ IR 生成 ({len(ir_dict)} 字段)  hook={has_hook}  brief={has_brief}")

        # 一次性编译（含 SVG+JS）
        print(f"  → 一次性编译...")
        html = compile_ir_to_html(
            ir_dict=ir_dict,
            llm_client=client,
            inject_chat_widget=True,
        )

        out_path = os.path.join(OUTPUT_DIR, f"{subtype}.html")
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(html)

        # 验证修复
        import re
        nested = len(re.findall(r'class="viz-container"\s*>\s*<div\s+class="viz-container"', html))
        flex_center = len(re.findall(r'viz-container[^}]*display\s*:\s*flex[^}]*align-items\s*:\s*center', html))
        has_svg = "<svg" in html
        has_oninput = "oninput" in html or "addEventListener" in html

        print(f"  ✓ HTML {len(html):,}b")
        print(f"     双层嵌套: {nested}  flex-center: {flex_center}  SVG: {has_svg}  JS交互: {has_oninput}")
        if nested > 0:
            print(f"  ⚠ 仍有双层嵌套，检查 inject_viz_slots 修复逻辑")

    print(f"\n完成。输出目录: {OUTPUT_DIR}")

if __name__ == "__main__":
    main()
