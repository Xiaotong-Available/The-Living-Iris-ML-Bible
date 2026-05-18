"""
将已生成的流形学习教案归档到教案库
"""
import sys, os, json, shutil
from datetime import datetime

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))
from app.agents.v2_ir_schema import LearnerProfile, LEARNER_PRESETS
from app.agents.v2_operator_registry import OPERATOR_REGISTRY

SRC = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "manifold_e2e"))
DST = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "lesson_library", "manifold_learning"))

os.makedirs(DST, exist_ok=True)

# 复制所有 html 和 ir.json
copied = []
for fname in os.listdir(SRC):
    if fname.endswith(".html") or fname.endswith("_ir.json"):
        shutil.copy2(os.path.join(SRC, fname), os.path.join(DST, fname))
        copied.append(fname)

print(f"复制 {len(copied)} 个文件到 {DST}")

# 读取 summary.json
summary_path = os.path.join(SRC, "summary.json")
summary = []
if os.path.exists(summary_path):
    with open(summary_path, encoding="utf-8") as f:
        summary = json.load(f)

# 构建 meta.json
from app.agents._manifold_e2e import TOPIC, TOPIC_CONTEXT, OPERATOR_CONTEXTS

learner_profile = LearnerProfile(
    difficulty="undergraduate",
    major="计算机科学",
    math_background="线性代数+概率论+微积分",
    prior_knowledge=["Python编程", "基础机器学习", "PCA基础"],
    learning_style="visual",
)

meta = {
    "topic": TOPIC,
    "topic_context": TOPIC_CONTEXT,
    "learner_profile": learner_profile.to_dict(),
    "operator_contexts": OPERATOR_CONTEXTS,
    "created_at": datetime.now().isoformat(),
    "summary": summary,
}

meta_path = os.path.join(DST, "meta.json")
with open(meta_path, "w", encoding="utf-8") as f:
    json.dump(meta, f, ensure_ascii=False, indent=2)

print(f"meta.json 写入: {meta_path}")
print(f"教案库路径: {DST}")
