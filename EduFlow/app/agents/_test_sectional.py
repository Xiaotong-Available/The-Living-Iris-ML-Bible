"""
快速测试 v2_sectional_compiler
用现有 IR 文件生成一个 HTML，验证分段流程
"""
import sys, os, json
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_sectional_compiler import compile_ir_to_html_sectional

IR_PATH = r"d:\visualize-ml-book4\EduFlow\teaching_outputs\lesson_library\svd_pca\07_parameter_variation_ir.json"
OUT_SINGLE = r"d:\visualize-ml-book4\EduFlow\teaching_outputs\lesson_library\svd_pca\07_sectional_single.html"
OUT_MULTI  = r"d:\visualize-ml-book4\EduFlow\teaching_outputs\lesson_library\svd_pca\07_sectional_multi.html"

with open(IR_PATH, encoding="utf-8") as f:
    ir = json.load(f)

settings = get_settings()
client = LLMClient(settings)

# ── 测试1：单 Core（默认模式，兼容旧接口）──────────────────────
print("=" * 60)
print(f"[TEST 1] 单 Core section（默认模式）")
print(f"IR pattern: {ir.get('interaction_pattern')}")
print("=" * 60)

html = compile_ir_to_html_sectional(
    ir_dict=ir,
    output_path=OUT_SINGLE,
    llm_client=client,
    inject_chat_widget=False,
)
print(f"大小: {len(html):,}b  SVG: {'<svg' in html}  init: {'initCoreInteraction' in html}  残留: {'<!-- SECTION_' in html}")

# ── 测试2：多 Core sections（3个 tab）──────────────────────────
print()
print("=" * 60)
print(f"[TEST 2] 多 Core sections（3个 tab）")
print("=" * 60)

html2 = compile_ir_to_html_sectional(
    ir_dict=ir,
    output_path=OUT_MULTI,
    llm_client=client,
    inject_chat_widget=False,
    core_sections=[
        {"label": "① 参数实验",  "focus": "k 值 slider + 折线图（重建误差 vs k）"},
        {"label": "② 能量分布",  "focus": "奇异值能量柱状图，展示各分量贡献"},
        {"label": "③ 矩阵对比",  "focus": "原始矩阵 vs 低秩近似矩阵的像素热力图对比"},
    ],
)
print(f"大小: {len(html2):,}b  SVG: {'<svg' in html2}  tabs: {html2.count('tab-panel')}  残留: {'<!-- SECTION_' in html2}")
print(f"\n打开: {OUT_MULTI}")
