"""
补跑 manifold_learning_v2 中失败的步骤
从 meta.json 读取规划，只重跑 ir_status!=ok 或 html_status!=ok 的步骤
"""
import sys, os, json, time
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_ir_generator import generate_ir
from app.agents.v2_sectional_compiler import compile_ir_to_html_sectional
from app.agents.v2_operator_registry import OPERATOR_REGISTRY, explain_selection
from app.agents.v2_ir_schema import LEARNER_PRESETS

OUTPUT_DIR = r"d:\visualize-ml-book4\EduFlow\teaching_outputs\lesson_library\manifold_learning_v2"
META_PATH  = os.path.join(OUTPUT_DIR, "meta.json")

settings = get_settings()
client   = LLMClient(settings)

meta = json.load(open(META_PATH, encoding="utf-8"))
topic         = meta["topic"]
topic_context = meta["topic_context"]
learner_profile = LEARNER_PRESETS[meta["learner_profile"].get("preset_name", "undergrad_cs")]

# 找出失败步骤
failed_steps = [
    r for r in meta["summary"]
    if r["ir_status"] != "ok" or r["html_status"] != "ok"
]
print(f"需要补跑: {len(failed_steps)} 个步骤")

# 从 planned_steps 中找对应的 context
planned_map = {s["step"]: s for s in meta.get("planned_steps", [])}

for r in failed_steps:
    step_num   = r["step"]
    subtype    = r["operator_subtype"]
    step_title = r.get("step_title", subtype)
    teaching_intent = r.get("teaching_intent", "")
    planned    = planned_map.get(step_num, {})
    ctx        = planned.get("context", {})

    selection = explain_selection(subtype, ctx if ctx else None)
    pattern   = selection["selected_pattern"]

    # 文件名：从已有路径推断，或重新构造
    existing_ir   = r.get("ir_path")
    existing_html = r.get("html_path")
    if not existing_html:
        existing_html = os.path.join(OUTPUT_DIR, f"{step_num:02d}_{subtype}.html")
    if not existing_ir:
        existing_ir = os.path.join(OUTPUT_DIR, f"{step_num:02d}_{subtype}_ir.json")

    print(f"\n[{step_num}/11] {step_title} ({subtype})  pattern={pattern}")
    t0 = time.time()

    # Step 1: 生成 IR（如果之前失败）
    if r["ir_status"] != "ok":
        enriched = topic_context
        if teaching_intent:
            enriched = f"{topic_context}\n\n本步骤教学意图：{teaching_intent}"
        try:
            ir_dict = generate_ir(subtype, topic, enriched, client, ctx,
                                  learner_profile=learner_profile)
            with open(existing_ir, "w", encoding="utf-8") as f:
                json.dump(ir_dict, f, ensure_ascii=False, indent=2)
            r["ir_status"] = "ok"
            r["ir_path"] = existing_ir
            print(f"  ✓ IR ({len(ir_dict)} 字段)")
        except Exception as e:
            print(f"  ✗ IR 失败: {e}")
            r["error"] = f"IR: {e}"
            r["duration"] = round(time.time() - t0, 1)
            continue
    else:
        ir_dict = json.load(open(existing_ir, encoding="utf-8"))
        print(f"  ✓ IR 已存在，跳过生成")

    # Step 2: 编译 HTML
    try:
        html = compile_ir_to_html_sectional(
            ir_dict=ir_dict,
            output_path=existing_html,
            llm_client=client,
            inject_chat_widget=True,
        )
        r["html_status"] = "ok"
        r["html_path"] = existing_html
        r["html_size"] = len(html)
        r["has_svg"] = "<svg" in html
        r["error"] = None
        print(f"  ✓ HTML {len(html):,}b  svg={r['has_svg']}")
    except Exception as e:
        print(f"  ✗ HTML 失败: {e}")
        r["html_status"] = "error"
        r["error"] = f"HTML: {e}"

    r["duration"] = round(time.time() - t0, 1)

# 更新 meta.json
with open(META_PATH, "w", encoding="utf-8") as f:
    json.dump(meta, f, ensure_ascii=False, indent=2)

ok  = sum(1 for r in meta["summary"] if r["html_status"] == "ok")
total = len(meta["summary"])
print(f"\n完成: {ok}/{total} 成功")
