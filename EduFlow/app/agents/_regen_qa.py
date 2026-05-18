"""Regenerate Q&A pattern pages with chat widget injected."""
import sys, os, json

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_html_compiler import compile_ir_to_html
from app.agents.v2_chat_widget import QA_PATTERNS

E2E_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "v2_e2e")
E2E_DIR = os.path.abspath(E2E_DIR)

settings = get_settings()
client = LLMClient(settings)

for fname in sorted(os.listdir(E2E_DIR)):
    if not fname.endswith("_ir.json"):
        continue
    subtype = fname.replace("_ir.json", "")
    ir_path = os.path.join(E2E_DIR, fname)
    with open(ir_path, encoding="utf-8") as f:
        ir = json.load(f)

    pattern = ir.get("interaction_pattern", "")
    if pattern not in QA_PATTERNS:
        continue

    print(f"Recompiling {subtype} ({pattern})...")
    try:
        html = compile_ir_to_html(ir, client, inject_chat_widget=True)
        out = os.path.join(E2E_DIR, f"{subtype}_v2.html")
        with open(out, "w", encoding="utf-8") as f:
            f.write(html)
        has_widget = "chat-widget" in html
        has_stream = "v2/chat" in html
        print(f"  OK {len(html):,}b  widget={has_widget}  stream={has_stream}")
    except Exception as e:
        print(f"  ERROR: {e}")

print("\nDone.")
