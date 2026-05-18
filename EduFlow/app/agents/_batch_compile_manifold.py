"""
批量用新分段编译器重新生成流形学习所有节点 HTML
"""
import sys, os, json, time
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_sectional_compiler import compile_ir_to_html_sectional

IR_DIR  = r"d:\visualize-ml-book4\EduFlow\teaching_outputs\lesson_library\manifold_learning"
OUT_DIR = IR_DIR  # 覆盖原有 HTML

settings = get_settings()
client   = LLMClient(settings)

# ── pattern → core_sections 映射 ──────────────────────────────
# 复杂 pattern 拆成多个 tab，每个 tab 专注一个子任务
PATTERN_SECTIONS = {
    "dual_representation_view": [
        {"label": "① 原始表征",   "focus": "生成左侧原始高维表征的 SVG 可视化（散点/矩阵/向量），含交互高亮"},
        {"label": "② 变换后表征", "focus": "生成右侧变换后低维表征的 SVG 可视化，与左侧数据点联动高亮"},
    ],
    "multi_view_panel": [
        {"label": "① 视角 A",  "focus": "生成第一种视角的 SVG 可视化（如欧氏距离视角）"},
        {"label": "② 视角 B",  "focus": "生成第二种视角的 SVG 可视化（如测地距离视角）"},
        {"label": "③ 对比说明", "focus": "生成两种视角的对比总结卡片，含公式和关键差异说明"},
    ],
    "embedding_visualizer": [
        {"label": "① 高维空间",  "focus": "生成高维原始数据的 SVG 可视化（3D投影或矩阵热力图）"},
        {"label": "② 低维嵌入",  "focus": "生成低维嵌入结果的 2D SVG 散点图，颜色编码类别"},
        {"label": "③ 邻域保持",  "focus": "生成邻域关系保持程度的对比可视化（连线/误差图）"},
    ],
    "analogy_mapping_board": [
        {"label": "① 源域",    "focus": "生成源域结构的 SVG 可视化（节点+关系图）"},
        {"label": "② 目标域",  "focus": "生成目标域结构的 SVG 可视化，与源域结构对应"},
        {"label": "③ 映射关系", "focus": "生成源域→目标域的映射连线动画，高亮对应关系"},
    ],
    "expandable_structure_graph": [
        {"label": "① 整体结构", "focus": "生成可展开/折叠的树形或图结构 SVG，点击节点展开子结构"},
        {"label": "② 分解步骤", "focus": "生成逐步分解动画，每步高亮当前分解的子部分"},
    ],
    "reorderable_pipeline": [
        {"label": "① 流程图",   "focus": "生成可拖拽重排的流程步骤 SVG，支持点击切换顺序"},
        {"label": "② 效果对比", "focus": "生成不同排列顺序下的输出效果对比图"},
    ],
    # 以下 pattern 用单 Core 即可
    # soft_hard_toggle, extreme_case_simulator, drag_and_combine_workspace,
    # transform_view_switch, rule_construction_prompt, invariant_detection_lab,
    # example_generation_task, feature_toggle_interface
}

# 收集所有 IR 文件
ir_files = sorted([
    f for f in os.listdir(IR_DIR) if f.endswith("_ir.json")
])

print(f"共 {len(ir_files)} 个 IR 文件")
print("=" * 60)

results = []
for idx, ir_file in enumerate(ir_files, 1):
    ir_path  = os.path.join(IR_DIR, ir_file)
    out_name = ir_file.replace("_ir.json", ".html")
    out_path = os.path.join(OUT_DIR, out_name)

    with open(ir_path, encoding="utf-8") as f:
        ir = json.load(f)

    pattern = ir.get("interaction_pattern", "unknown")
    sections = PATTERN_SECTIONS.get(pattern, None)  # None → 单 Core 默认模式
    mode = f"multi({len(sections)})" if sections else "single"
    print(f"\n[{idx}/{len(ir_files)}] {ir_file}  pattern={pattern}  mode={mode}")
    t0 = time.time()
    try:
        html = compile_ir_to_html_sectional(
            ir_dict=ir,
            output_path=out_path,
            llm_client=client,
            inject_chat_widget=False,
            core_sections=sections,
        )
        elapsed = round(time.time() - t0, 1)
        has_svg  = "<svg" in html
        has_init = "initCoreInteraction" in html or "core0_init" in html
        leftover = "<!-- SECTION_" in html
        print(f"  ✓ {len(html):,}b  svg={has_svg}  init={has_init}  残留={leftover}  {elapsed}s")
        results.append({"file": out_name, "status": "ok", "size": len(html),
                        "svg": has_svg, "init": has_init, "leftover": leftover})
    except Exception as e:
        elapsed = round(time.time() - t0, 1)
        print(f"  ✗ 失败: {e}  {elapsed}s")
        results.append({"file": out_name, "status": "error", "error": str(e)})

print(f"\n{'='*60}")
ok  = sum(1 for r in results if r["status"] == "ok")
err = sum(1 for r in results if r["status"] == "error")
print(f"成功: {ok}/{len(results)}  失败: {err}/{len(results)}")
if err:
    print("失败列表:")
    for r in results:
        if r["status"] == "error":
            print(f"  {r['file']}: {r['error']}")
