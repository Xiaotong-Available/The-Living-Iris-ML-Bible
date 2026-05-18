"""
动画决策层：根据算子类型和教学意图，决定使用何种交互层级

核心原则：动画揭示"过程"而非"装饰结果"
- 只有当概念涉及**变化过程**、**因果关系**、**参数敏感性**时才需要动画
- 逻辑对比、结构映射、文字归纳等认知操作用**静态交互**即可

三个交互层级：
  TIER_ANIMATED   : 完整SVG+JS动画（slider联动、实时重绘、过渡动画）
  TIER_INTERACTIVE: 轻量交互（点击切换、hover高亮、展开折叠）——不需要实时重绘
  TIER_STATIC     : 静态展示（卡片布局、对比表格、公式标注）——无JS交互
"""

from typing import Dict, Any, Tuple

# ─── 交互层级常量 ────────────────────────────────────────────────
TIER_ANIMATED = "animated"        # 完整动画：slider → 实时重绘SVG
TIER_INTERACTIVE = "interactive"  # 轻量交互：点击切换、hover联动
TIER_STATIC = "static"           # 静态展示：卡片、表格、公式

# ─── 算子 → 默认交互层级映射 ─────────────────────────────────────
# 基于认知科学：只有"参数变化→结果变化"的因果关系才值得动画化
OPERATOR_DEFAULT_TIER: Dict[str, str] = {
    # O1: Abstraction / Instantiation
    "pattern_extraction": TIER_INTERACTIVE,       # 核心是观察+归纳，不需要动画
    "level_elevation": TIER_STATIC,               # 核心是文字归纳和概念提升
    "selective_suppression": TIER_INTERACTIVE,     # 特征开关+观察变化
    "instantiation": TIER_ANIMATED,               # 参数→实例，slider有意义

    # O2: Representation Shift
    "encoding_shift": TIER_INTERACTIVE,           # 切换表征形式，联动高亮
    "coordinate_reframing": TIER_ANIMATED,        # 坐标变换=几何动画的最佳用例
    "perspective_shift": TIER_INTERACTIVE,        # 视角切换，非连续变化

    # O3: Structural Recomposition
    "decomposition": TIER_INTERACTIVE,            # 展开/折叠层级结构
    "composition": TIER_INTERACTIVE,              # 点击添加组件，连线
    "reordering": TIER_INTERACTIVE,              # 拖拽重排步骤

    # O4: Constraint Perturbation ← 动画的最佳场景
    "parameter_variation": TIER_ANIMATED,         # 参数slider→曲线变化
    "boundary_stressing": TIER_ANIMATED,          # 正常→极端的连续过渡
    "assumption_replacement": TIER_INTERACTIVE,   # 假设切换→对比，非连续
    "constraint_relaxation": TIER_ANIMATED,       # 约束强度slider→解空间变化

    # O5: Structural Mapping
    "isomorphic_mapping": TIER_INTERACTIVE,       # 点击连线建立映射
    "analogical_transfer": TIER_STATIC,           # 核心是逻辑推理和文字
    "structural_embedding": TIER_ANIMATED,        # 嵌入过程=动画
}

# ─── Section级别决策：某些section即使算子整体是animated，也可能是static ──
# 格式：(operator_subtype, section_index) → tier_override
SECTION_TIER_OVERRIDES: Dict[Tuple[str, int], str] = {
    # parameter_variation 的第4个section（敏感性分析）是静态柱状图
    ("parameter_variation", 3): TIER_STATIC,
    # boundary_stressing 的第1个section（正常情况）只是展示基准
    ("boundary_stressing", 0): TIER_STATIC,
    # instantiation 的第1个section（规则解析）是静态公式展示
    ("instantiation", 0): TIER_STATIC,
    # coordinate_reframing 的第4个section（不变量发现）是观察型
    ("coordinate_reframing", 3): TIER_INTERACTIVE,
}


def decide_animation_tier(
    ir_dict: Dict[str, Any],
    section_index: int = 0,
) -> str:
    """
    决定当前 section 应使用的交互层级

    Args:
        ir_dict: IR 字典
        section_index: 当前 section 索引

    Returns:
        TIER_ANIMATED / TIER_INTERACTIVE / TIER_STATIC
    """
    subtype = ir_dict.get("operator_subtype", "")

    # 1. 检查 section 级别 override
    key = (subtype, section_index)
    if key in SECTION_TIER_OVERRIDES:
        return SECTION_TIER_OVERRIDES[key]

    # 2. 使用算子默认层级
    tier = OPERATOR_DEFAULT_TIER.get(subtype, TIER_INTERACTIVE)

    # 3. 根据 IR 内容进一步调整
    # 如果有明确的 parameters 字段且 section 涉及参数探索，升级为 animated
    params = ir_dict.get("parameters", [])
    if params and tier == TIER_INTERACTIVE:
        # 检查是否有足够的参数信息支撑动画
        has_range = any(
            isinstance(p, dict) and ("range" in p or "min" in p)
            for p in params
        )
        if has_range:
            tier = TIER_ANIMATED

    return tier


def get_tier_prompt_prefix(tier: str) -> str:
    """
    根据交互层级返回 LLM 提示前缀，约束生成行为

    这是关键优化：告诉 LLM 不要生成不需要的动画代码
    """
    if tier == TIER_ANIMATED:
        return """## 交互层级：完整动画（ANIMATED）
本 section 需要 SVG + JavaScript 实时交互动画。
- 必须包含 slider 或 button 触发 SVG 实时重绘
- 数据必须用 JS 真实计算，禁止硬编码坐标
- 用户每次操作必须立即看到 SVG 图表变化
- 动画的目的是揭示"参数变化→结果变化"的因果关系

"""
    elif tier == TIER_INTERACTIVE:
        return """## 交互层级：轻量交互（INTERACTIVE）
本 section 不需要实时动画重绘，只需要点击/hover 交互。
- 使用 display:none/block 切换内容面板
- hover 时高亮对应元素（加 class 即可）
- 点击按钮切换显示不同的预渲染内容
- SVG 可以有初始内容，但**不需要 slider 实时重绘**
- 禁止生成复杂的坐标计算和 requestAnimationFrame

"""
    else:  # TIER_STATIC
        return """## 交互层级：静态展示（STATIC）
本 section 不需要任何 JavaScript 交互，纯 HTML+CSS 布局。
- 使用 card 布局展示信息（.card 类）
- 公式用 HTML 实体渲染（不需要 MathJax）
- 对比用网格/表格布局
- 可以包含 SVG 但必须是静态图（不含 <script>）
- **禁止生成任何 <script> 标签**

"""


def get_animation_quality_guidelines() -> str:
    """
    返回动画质量指南——注入到所有 animated tier 的 section 中
    基于 Ch15 PathWalkingDemo 的成功经验提炼
    """
    return """## 动画质量检查清单（违反任何一条视为生成失败）

### 必须满足：
1. **动画揭示过程**：展示"如何变化"而非"最终结果"
2. **初始状态有意义**：页面加载时 SVG 必须显示默认数据，不能是空白
3. **交互有即时反馈**：slider 拖动后 50ms 内 SVG 必须更新
4. **数学计算真实**：坐标通过公式算出，不是随机数或硬编码

### 禁止：
- ❌ 装饰性CSS动画（如元素淡入、弹跳、旋转）——这不是"教学动画"
- ❌ 纯视觉过渡（如 transition: all 0.3s）代替数据变化
- ❌ 空的 SVG 等待用户操作才显示内容
- ❌ console.log 调试输出残留
- ❌ 未绑定事件的 slider 或 button

### SVG 代码可靠性规则：
- 使用 `document.getElementById()` 前确认元素存在
- 所有除法运算前检查除数不为零：`const scale = range > 0 ? width / range : 1`
- SVG 坐标使用 `Math.round()` 避免亚像素模糊
- 颜色按数据映射：用 HSL 色相旋转 `hsl(${i * 360 / n}, 70%, 60%)`
"""
