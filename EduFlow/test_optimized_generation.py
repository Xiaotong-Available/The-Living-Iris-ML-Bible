"""
测试优化后的教案生成流程
选取2个代表性算子：
  1. parameter_variation → 应为 ANIMATED 层级
  2. analogical_transfer → 应为 STATIC 层级
验证动画决策层、模板注入、后处理验证是否正常工作
"""
import sys, os, json, time, glob

sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_sectional_compiler import compile_ir_to_html_sectional
from app.agents.v2_animation_decision import decide_animation_tier
from app.agents.v2_operator_sections import get_operator_sections

# ── 查找可用的 IR 文件 ─────────────────────────────────────────
LIB_DIR = os.path.join(os.path.dirname(__file__), "teaching_outputs", "lesson_library")
OUT_DIR = os.path.join(os.path.dirname(__file__), "teaching_outputs", "optimized_test")
os.makedirs(OUT_DIR, exist_ok=True)

# 选择测试用例：一个 animated，一个 static
TEST_CASES = [
    {
        "name": "parameter_variation (ANIMATED)",
        "pattern": "contrastive_learning/09_parameter_variation_ir.json",
        "expect_tier": "animated",
    },
    {
        "name": "analogical_transfer (STATIC)",
        "pattern": "contrastive_learning/01_analogical_transfer_ir.json",
        "expect_tier": "static",
    },
]


def load_ir(rel_path):
    full = os.path.join(LIB_DIR, rel_path)
    if not os.path.exists(full):
        print(f"  ⚠️  IR 文件不存在: {full}")
        return None
    with open(full, encoding="utf-8") as f:
        return json.load(f)


def analyze_html(html, name):
    """分析生成的 HTML 质量"""
    stats = {
        "size_bytes": len(html.encode("utf-8")),
        "has_svg": "<svg" in html,
        "svg_count": html.count("<svg"),
        "has_script": "<script>" in html,
        "script_count": html.count("<script>"),
        "has_slider": 'type="range"' in html or "type='range'" in html,
        "has_oninput": "oninput" in html,
        "has_init": "initCoreInteraction" in html,
        "has_observe_hint": "observe-hint" in html,
        "residual_placeholders": "<!-- SECTION_" in html,
        "has_alert": "alert(" in html,
        "has_white_bg": "background: white" in html or "background:#fff" in html,
    }

    print(f"\n  📊 HTML 分析 [{name}]:")
    print(f"     大小: {stats['size_bytes']:,} bytes")
    print(f"     SVG: {stats['svg_count']} 个{'  ✅' if stats['has_svg'] else '  ❌ 无SVG'}")
    print(f"     Script: {stats['script_count']} 个")
    print(f"     Slider: {'✅ 有' if stats['has_slider'] else '⬜ 无'}")
    print(f"     oninput绑定: {'✅' if stats['has_oninput'] else '⚠️  缺失' if stats['has_slider'] else '⬜ N/A'}")
    print(f"     initCoreInteraction: {'✅' if stats['has_init'] else '❌'}")
    print(f"     observe-hint: {'✅' if stats['has_observe_hint'] else '⬜'}")
    print(f"     残留占位符: {'❌ 有!' if stats['residual_placeholders'] else '✅ 无'}")
    print(f"     alert(): {'❌ 有!' if stats['has_alert'] else '✅ 无'}")
    print(f"     白色背景: {'❌ 有!' if stats['has_white_bg'] else '✅ 无'}")

    return stats


def run_test():
    settings = get_settings()
    client = LLMClient(settings)

    print("=" * 60)
    print("EduFlow 优化后教案生成测试")
    print(f"模型: {settings.html_model} ({client._provider})")
    print(f"输出目录: {OUT_DIR}")
    print("=" * 60)

    if not client.available:
        print("❌ LLM 客户端不可用，请检查 API Key")
        return

    for tc in TEST_CASES:
        print(f"\n{'─' * 60}")
        print(f"📝 测试: {tc['name']}")
        print(f"{'─' * 60}")

        ir = load_ir(tc["pattern"])
        if ir is None:
            continue

        subtype = ir.get("operator_subtype", "unknown")
        pattern = ir.get("interaction_pattern", "unknown")
        print(f"  算子: {subtype}")
        print(f"  Pattern: {pattern}")

        # 显示每个 section 的动画决策
        sections = get_operator_sections(ir)
        print(f"\n  Section 决策:")
        for i, sec in enumerate(sections):
            tier = decide_animation_tier(ir, i)
            marker = {"animated": "🎬", "interactive": "🖱️", "static": "📄"}
            print(f"    {marker.get(tier, '?')} [{tier:12s}] {sec['label']}")

        # 生成 HTML
        safe_name = tc["pattern"].replace("/", "_").replace("_ir.json", "")
        out_path = os.path.join(OUT_DIR, f"{safe_name}_optimized.html")

        print(f"\n  ⏳ 开始生成 HTML (sectional compiler)...")
        t0 = time.time()

        try:
            html = compile_ir_to_html_sectional(
                ir_dict=ir,
                output_path=out_path,
                llm_client=client,
                inject_chat_widget=False,
            )
            elapsed = time.time() - t0
            print(f"  ✅ 生成完成! 耗时 {elapsed:.1f}s")

            # 分析 HTML
            stats = analyze_html(html, tc["name"])

            # 验证层级预期
            tier0 = decide_animation_tier(ir, 0)
            if tier0 == tc["expect_tier"]:
                print(f"\n  ✅ 层级验证通过: section 0 → {tier0} (期望: {tc['expect_tier']})")
            else:
                print(f"\n  ⚠️  层级不符: section 0 → {tier0} (期望: {tc['expect_tier']})")

            print(f"\n  📁 输出: {out_path}")

        except Exception as e:
            elapsed = time.time() - t0
            print(f"  ❌ 生成失败 ({elapsed:.1f}s): {e}")
            import traceback
            traceback.print_exc()

    print(f"\n{'=' * 60}")
    print("测试完成")
    print(f"输出目录: {OUT_DIR}")
    print("=" * 60)


if __name__ == "__main__":
    run_test()
