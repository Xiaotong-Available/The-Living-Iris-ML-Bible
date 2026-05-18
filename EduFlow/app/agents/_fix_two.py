import sys, os, json
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))
from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_sectional_compiler import compile_ir_to_html_sectional

IR_DIR = r"d:\visualize-ml-book4\EduFlow\teaching_outputs\lesson_library\manifold_learning"
settings = get_settings()
client = LLMClient(settings)

jobs = [
    ("encoding_shift", [
        {"label": "① 高维原始数据", "focus": "生成高维符号表征 SVG：展示数据点集 {(x1,y1,z1),...}，k邻域图，欧氏距离连线，可调节 k 值 slider"},
        {"label": "② 低维流形嵌入", "focus": "生成低维嵌入散点图 SVG，颜色编码对应高维点，展示测地距离 d_geo=min_path sum||xi-xi+1|| 保持效果"},
    ]),
    ("decomposition", None),
]

for name, sections in jobs:
    ir_path  = os.path.join(IR_DIR, name + "_ir.json")
    out_path = os.path.join(IR_DIR, name + ".html")
    with open(ir_path, encoding="utf-8") as f:
        ir = json.load(f)
    mode = f"multi({len(sections)})" if sections else "single"
    print(f"=== {name}  mode={mode} ===")
    html = compile_ir_to_html_sectional(
        ir_dict=ir, output_path=out_path,
        llm_client=client, inject_chat_widget=False,
        core_sections=sections,
    )
    has_svg  = "<svg" in html
    leftover = "<!-- SECTION_" in html
    print(f"  => {len(html):,}b  svg={has_svg}  残留={leftover}")
