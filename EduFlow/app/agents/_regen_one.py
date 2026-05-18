"""补全 constraint_relaxation 的 HTML"""
import sys, os, json
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))
from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_html_compiler import compile_ir_to_html

OUTPUT_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "manifold_e2e")
)

client = LLMClient(get_settings())
ir_path = os.path.join(OUTPUT_DIR, "constraint_relaxation_ir.json")
with open(ir_path, encoding="utf-8") as f:
    ir_dict = json.load(f)

html = compile_ir_to_html(ir_dict=ir_dict, llm_client=client, inject_chat_widget=True)
out = os.path.join(OUTPUT_DIR, "constraint_relaxation.html")
with open(out, "w", encoding="utf-8") as f:
    f.write(html)

has_svg = "<svg" in html
has_js = "oninput" in html or "addEventListener" in html
has_hook = "learner_hook" not in html  # hook 内容应已渲染进去，不是字段名
print(f"OK {len(html):,}b  svg={has_svg}  js={has_js}")
print(f"输出: {out}")
