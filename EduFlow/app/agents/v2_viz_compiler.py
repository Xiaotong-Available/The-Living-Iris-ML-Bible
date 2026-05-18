"""
DSL v2: Viz Compiler
Stage 2 of the two-stage HTML compilation pipeline.

职责：
  读取 Stage 1 生成的骨架 HTML，找到所有 <div class="viz-slot" data-viz="..." data-params='...'>
  占位符，针对每个 slot 调用 LLM 生成精确的 SVG + JS 代码，然后注入替换。

支持的 viz 类型：
  loss_curve      - 梯度下降损失曲线（单条或多条对比）
  scatter         - 散点图（支持分类着色）
  bar             - 柱状图
  heatmap         - 热力图（如混淆矩阵、参数敏感度）
  surface         - 参数曲面（等高线投影）
  convergence     - 收敛路径（参数空间轨迹）
  distribution    - 概率分布曲线
  decision_boundary - 决策边界
"""

import re
import json
import sys
import os
from typing import Dict, Any, List, Optional

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings


# ── 每种 viz 类型的专用 prompt ─────────────────────────────────

VIZ_TYPE_PROMPTS: Dict[str, str] = {

    "loss_curve": """生成一段独立的 SVG + JavaScript 代码，绘制梯度下降损失曲线。

要求：
- 用 JavaScript 真实迭代计算损失值（theta -= alpha * gradient），不能硬编码坐标
- 损失函数：L(θ) = (θ - target)²，梯度 = 2*(θ - target)
- SVG 尺寸：viewBox="0 0 400 200"，包含坐标轴、网格线、曲线、终点标注
- 若 params 中有多个 alpha 值（alphas 数组），绘制多条对比曲线，用不同颜色区分
- 坐标轴标签：x轴"迭代次数"，y轴"损失 L(θ)"
- 曲线末端标注最终损失值
- 输出格式：<div class="viz-container">...</div>，内含 <svg> 和 <script>
- script 中的函数名必须包含 slot_id 避免全局冲突，如 drawLossCurve_viz_I1()
- 页面加载后自动执行绘制函数""",

    "scatter": """生成一段独立的 SVG + JavaScript 代码，绘制散点图。

要求：
- 用 JavaScript 根据 params 中的数据点绘制散点
- 若有 labels/classes 字段，按类别着色（最多5种颜色）
- SVG 尺寸：viewBox="0 0 400 300"，包含坐标轴、图例
- 点的半径：5px，悬停时显示坐标 tooltip
- 输出格式：<div class="viz-container">...</div>""",

    "bar": """生成一段独立的 SVG + JavaScript 代码，绘制柱状图。

要求：
- 根据 params.data（[{label, value}] 数组）绘制柱子
- 柱子顶部标注数值
- SVG 尺寸：viewBox="0 0 400 250"，包含坐标轴、x轴标签
- 配色：主色 #4fc3f7，悬停高亮 #81d4fa
- 输出格式：<div class="viz-container">...</div>""",

    "heatmap": """生成一段独立的 SVG + JavaScript 代码，绘制热力图。

要求：
- 根据 params.matrix（二维数组）绘制色块
- 颜色映射：低值=#0d1117（深），高值=#4fc3f7（亮）
- 每个格子中央显示数值（小字）
- SVG 尺寸根据矩阵大小自适应
- 包含行列标签（params.row_labels / params.col_labels）
- 输出格式：<div class="viz-container">...</div>""",

    "convergence": """生成一段独立的 SVG + JavaScript 代码，绘制参数空间中的收敛轨迹。

要求：
- 背景：用等高线表示损失函数的等值面（L(θ1,θ2) = θ1² + θ2²）
- 轨迹：从初始点出发，按梯度下降方向逐步更新，绘制路径箭头
- 若 params 中有多个 alpha，绘制多条轨迹对比
- SVG 尺寸：viewBox="0 0 400 400"，包含坐标轴
- 起点用圆圈标注，终点用星形标注
- 输出格式：<div class="viz-container">...</div>""",

    "distribution": """生成一段独立的 SVG + JavaScript 代码，绘制概率分布曲线。

要求：
- 根据 params.type（normal/uniform/exponential）绘制对应分布
- 用 JavaScript 计算 PDF 值，绘制平滑曲线
- 曲线下方填充半透明色
- SVG 尺寸：viewBox="0 0 400 200"，包含坐标轴、均值/方差标注
- 输出格式：<div class="viz-container">...</div>""",

    "decision_boundary": """生成一段独立的 SVG + JavaScript 代码，绘制分类决策边界。

要求：
- 背景色块表示不同类别的区域（2-3类）
- 叠加训练数据散点
- 决策边界用白色实线标注
- SVG 尺寸：viewBox="0 0 400 400"
- 输出格式：<div class="viz-container">...</div>""",
}

VIZ_COMPILER_SYSTEM_PROMPT = """你是 DSL v2 的 Viz Compiler Agent，专门负责生成高质量的数据可视化代码。

## 核心职责
将可视化规格（viz type + params）转化为可直接嵌入 HTML 的 SVG + JavaScript 代码块。

## 技术要求
1. 所有数据必须用 JavaScript 真实计算，禁止硬编码坐标点
2. SVG 必须包含：坐标轴、网格线、数据内容、关键标注
3. 每个代码块必须完全独立（不依赖外部变量）
4. 函数名必须包含 slot_id 避免全局命名冲突
5. 代码块加载后自动执行（DOMContentLoaded 或直接调用）

## SVG 尺寸要求（重要）
- SVG 标签必须包含 width="100%"，例如：<svg width="100%" viewBox="0 0 400 200">
- 不要只写 viewBox 而省略 width，否则在弹性布局容器中 SVG 高度会变为 0

## 输出格式
只输出 HTML 代码块，不要任何解释文字：
<div class="viz-container" id="{slot_id}">
  <svg width="100%" viewBox="0 0 400 200">...</svg>
  <script>
    (function() {
      // 所有计算和绘制逻辑
    })();
  </script>
</div>

## 配色规范
- 背景：透明（由父容器决定）
- 坐标轴/网格：#30363d
- 主曲线颜色：#4fc3f7（蓝）、#3fb950（绿）、#f85149（红）、#d29922（黄）
- 文字标注：#8b949e（次要）、#e6edf3（主要）
"""


def compile_viz_slot(
    slot_id: str,
    viz_type: str,
    params: Dict[str, Any],
    label: str = "",
    llm_client: Optional[LLMClient] = None,
) -> str:
    """
    针对单个 viz-slot 生成 SVG+JS 代码块。
    返回可直接替换占位符的 HTML 字符串。
    """
    if llm_client is None:
        llm_client = LLMClient(get_settings())

    type_prompt = VIZ_TYPE_PROMPTS.get(viz_type, "生成一个数据可视化图表。")

    user_content = f"""## 可视化任务

slot_id: {slot_id}
viz_type: {viz_type}
label: {label}

## 参数（JSON）
{json.dumps(params, ensure_ascii=False, indent=2)}

## 类型规范
{type_prompt}

请生成完整的可视化代码块。
"""

    settings = get_settings()
    # Viz Compiler 用更强的模型，确保数学计算正确
    model = getattr(settings, "html_model", None) or "glm-4-flash"

    result = llm_client.chat_completion(
        system_prompt=VIZ_COMPILER_SYSTEM_PROMPT,
        user_content=user_content,
        model=model,
        temperature=0.1,  # 低温度，确保代码稳定
    )

    if not result:
        # fallback：返回一个占位 SVG
        return _fallback_svg(slot_id, viz_type, label)

    result = result.strip()
    if result.startswith("```"):
        result = re.sub(r"^```(?:html)?\s*", "", result)
        result = re.sub(r"\s*```$", "", result)

    return result


def inject_viz_slots(html: str, llm_client: Optional[LLMClient] = None) -> str:
    """
    Stage 2 主入口：扫描 HTML 中所有 viz-slot 占位符，逐个生成并注入可视化代码。

    占位符格式：
    <div class="viz-slot" data-viz="loss_curve" data-params='{"alpha":0.1}' data-label="收敛曲线" data-slot-id="viz_I1"></div>
    """
    if llm_client is None:
        llm_client = LLMClient(get_settings())

    # 匹配所有 viz-slot div
    pattern = re.compile(
        r'<div\s+class="viz-slot"([^>]*)></div>',
        re.IGNORECASE | re.DOTALL,
    )

    def replace_slot(match: re.Match) -> str:
        attrs_str = match.group(1)

        slot_id = _extract_attr(attrs_str, "data-slot-id") or "viz_unknown"
        viz_type = _extract_attr(attrs_str, "data-viz") or "loss_curve"
        label = _extract_attr(attrs_str, "data-label") or ""
        params_raw = _extract_attr(attrs_str, "data-params") or "{}"

        try:
            params = json.loads(params_raw)
        except json.JSONDecodeError:
            params = {}

        print(f"  [Viz] Compiling slot: {slot_id} ({viz_type}) ...", end=" ", flush=True)
        viz_html = compile_viz_slot(slot_id, viz_type, params, label, llm_client)
        print(f"OK {len(viz_html)}b")
        return viz_html

    html = pattern.sub(replace_slot, html)

    # ── 修复 1：给所有无 width 属性的 SVG 加 width="100%" ──────────
    html = re.sub(
        r'(<svg)\s+(viewBox=)',
        r'\1 width="100%" \2',
        html,
    )

    # ── 修复 2：消除双层 viz-container 嵌套 ──────────────────────
    # Content Compiler 有时会生成 <div class="viz-container"> 包裹 viz-slot
    # 注入后变成 <div class="viz-container"><div class="viz-container" id="...">
    # 用正则把外层多余的 viz-container 包装去掉
    html = re.sub(
        r'<div\s+class="viz-container"\s*>\s*(<div\s+class="viz-container"[^>]*>)',
        r'\1',
        html,
    )
    # 对应的多余闭合 </div> 也要去掉（紧跟在内层 </div> 之后的那个）
    html = re.sub(
        r'(</div>\s*</script>\s*</div>)\s*</div>',
        r'\1',
        html,
    )

    # ── 修复 3：强制覆盖 .viz-container CSS ──────────────────────
    # Content Compiler 可能生成 height/flex/center 等限制性样式
    # 统一用安全的 CSS 覆盖：不设固定高度，不用 flex center
    VIZ_CONTAINER_CSS = """
.viz-container {
  width: 100%;
  background: #0d1117;
  border-radius: 8px;
  margin-bottom: 16px;
  overflow: hidden;
}
.viz-container svg {
  display: block;
  width: 100%;
  height: auto;
}
"""
    # 替换所有 .viz-container { ... } 规则块（不管 Content Compiler 写了什么）
    html = re.sub(
        r'\.viz-container\s*\{[^}]*\}',
        VIZ_CONTAINER_CSS,
        html,
    )
    # 替换 .viz-slot 规则块（如果存在）
    html = re.sub(
        r'\.viz-slot\s*\{[^}]*\}',
        VIZ_CONTAINER_CSS,
        html,
    )
    # 如果两者都没有，在 </style> 前插入
    if 'viz-container' not in html.split('<style>')[0] and '</style>' in html:
        html = html.replace('</style>', VIZ_CONTAINER_CSS + '\n</style>', 1)

    return html


def _extract_attr(attrs_str: str, attr_name: str) -> Optional[str]:
    """从 HTML 属性字符串中提取指定属性值（支持单引号和双引号）"""
    # 双引号
    m = re.search(rf'{attr_name}="([^"]*)"', attrs_str)
    if m:
        return m.group(1)
    # 单引号
    m = re.search(rf"{attr_name}='([^']*)'", attrs_str)
    if m:
        return m.group(1)
    return None


def _fallback_svg(slot_id: str, viz_type: str, label: str) -> str:
    """LLM 失败时的 fallback：返回带说明的占位 SVG"""
    return f"""<div class="viz-container" id="{slot_id}" style="background:#161b22;border:1px dashed #30363d;border-radius:8px;padding:16px;text-align:center;">
  <svg viewBox="0 0 400 150" style="width:100%;max-width:400px;">
    <text x="200" y="70" text-anchor="middle" fill="#8b949e" font-size="14">[{viz_type}]</text>
    <text x="200" y="95" text-anchor="middle" fill="#8b949e" font-size="12">{label}</text>
  </svg>
</div>"""


# ── 辅助：从 IR dict 提取 viz_slots 并生成占位符 HTML ──────────

def build_viz_slot_placeholder(slot: Dict[str, Any]) -> str:
    """
    将 IR 中的 viz_slot 描述转换为 HTML 占位符字符串。
    供 Content Compiler 的 prompt 使用（告知 LLM 在哪里放占位符）。
    """
    slot_id = slot.get("slot_id", "viz_unknown")
    viz_type = slot.get("type", "loss_curve")
    params = json.dumps(slot.get("params", {}), ensure_ascii=False)
    label = slot.get("label", "")
    return (
        f'<div class="viz-slot" '
        f'data-slot-id="{slot_id}" '
        f'data-viz="{viz_type}" '
        f"data-params='{params}' "
        f'data-label="{label}"></div>'
    )
