import json, os, sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

meta_path = r"d:\visualize-ml-book4\EduFlow\teaching_outputs\lesson_library\manifold_learning_v2\meta.json"
meta = json.load(open(meta_path, encoding="utf-8"))

print(f"课程标题: {meta.get('lesson_title')}")
print(f"设计思路: {meta.get('teaching_rationale')}")
print()

failed = []
for r in meta["summary"]:
    status = "OK  " if r["html_status"] == "ok" else "FAIL"
    title = r.get("step_title", r["operator_subtype"])[:45]
    size = f"{r['html_size']:,}b" if r["html_size"] else "—"
    print(f"{status}  {title:45s}  ir={r['ir_status']}  html={r['html_status']}  {size}")
    if r["html_status"] != "ok" or r["ir_status"] != "ok":
        failed.append(r)

print(f"\n成功: {sum(1 for r in meta['summary'] if r['html_status']=='ok')}/{len(meta['summary'])}")
if failed:
    print("\n失败步骤:")
    for r in failed:
        print(f"  step={r['step']}  {r.get('step_title', r['operator_subtype'])}  error={r.get('error','')[:80]}")
