"""
HTML 后处理验证层

在 LLM 生成 HTML 后，进行静态分析检查常见错误：
1. JS语法问题（未闭合的括号、缺失分号）
2. DOM引用错误（getElementById引用了不存在的id）
3. SVG结构问题（缺少viewBox、width）
4. 事件绑定问题（slider没有oninput、button没有onclick）
5. 初始化问题（没有调用init函数）

不做动态执行，只做静态模式匹配。
"""

import re
from typing import List, Dict, Tuple


class ValidationResult:
    """验证结果"""
    def __init__(self):
        self.errors: List[str] = []      # 严重错误（会导致功能失效）
        self.warnings: List[str] = []    # 警告（可能影响体验）
        self.fixes_applied: List[str] = []  # 自动修复的问题

    @property
    def is_valid(self) -> bool:
        return len(self.errors) == 0

    def summary(self) -> str:
        parts = []
        if self.errors:
            parts.append(f"❌ {len(self.errors)} 个错误: " + "; ".join(self.errors[:3]))
        if self.warnings:
            parts.append(f"⚠️  {len(self.warnings)} 个警告: " + "; ".join(self.warnings[:3]))
        if self.fixes_applied:
            parts.append(f"🔧 {len(self.fixes_applied)} 个自动修复: " + "; ".join(self.fixes_applied[:3]))
        return " | ".join(parts) if parts else "✅ 通过"


def validate_and_fix(html: str, tier: str = "animated") -> Tuple[str, ValidationResult]:
    """
    验证HTML并尝试自动修复常见问题

    Args:
        html: 生成的 HTML 片段
        tier: 交互层级（animated/interactive/static）

    Returns:
        (fixed_html, validation_result)
    """
    result = ValidationResult()
    fixed = html

    # ── 检查1：SVG width 缺失 ────────────────────────────────────
    fixed = _fix_svg_width(fixed, result)

    # ── 检查2：未闭合的script标签 ─────────────────────────────────
    _check_script_tags(fixed, result)

    # ── 检查3：getElementById引用检查 ─────────────────────────────
    _check_dom_references(fixed, result)

    # ── 检查4：事件绑定完整性 ─────────────────────────────────────
    if tier == "animated":
        _check_event_bindings(fixed, result)

    # ── 检查5：初始化函数调用 ─────────────────────────────────────
    if tier in ("animated", "interactive"):
        _check_initialization(fixed, result)

    # ── 检查6：除零风险 ──────────────────────────────────────────
    fixed = _fix_division_by_zero(fixed, result)

    # ── 检查7：空SVG检测 ──────────────────────────────────────────
    if tier == "animated":
        _check_empty_svg(fixed, result)

    # ── 检查8：禁止的模式 ─────────────────────────────────────────
    _check_forbidden_patterns(fixed, result)

    return fixed, result


def _fix_svg_width(html: str, result: ValidationResult) -> str:
    """修复缺少 width="100%" 的 SVG 标签"""
    # 找到只有 viewBox 但没有 width 的 SVG
    pattern = r'(<svg\b)(?![^>]*\bwidth\b)([^>]*viewBox=[^>]*>)'
    matches = re.findall(pattern, html)
    if matches:
        html = re.sub(pattern, r'\1 width="100%"\2', html)
        result.fixes_applied.append(f"修复了 {len(matches)} 个 SVG 缺少 width 属性")
    return html


def _check_script_tags(html: str, result: ValidationResult) -> None:
    """检查 script 标签是否正确闭合"""
    opens = len(re.findall(r'<script\b', html))
    closes = len(re.findall(r'</script>', html))
    if opens != closes:
        result.errors.append(f"<script> 标签未正确闭合（开: {opens}, 闭: {closes}）")


def _check_dom_references(html: str, result: ValidationResult) -> None:
    """检查 getElementById 引用的 id 是否存在于 HTML 中"""
    # 提取所有 getElementById 调用的 id
    refs = re.findall(r"getElementById\(['\"]([^'\"]+)['\"]\)", html)
    # 提取所有定义的 id
    ids = set(re.findall(r'\bid=["\']([^"\']+)["\']', html))

    missing = []
    for ref in refs:
        if ref not in ids:
            missing.append(ref)

    if missing:
        # 去重
        unique_missing = list(set(missing))[:5]
        result.warnings.append(
            f"getElementById 引用了未定义的 id: {', '.join(unique_missing)}"
        )


def _check_event_bindings(html: str, result: ValidationResult) -> None:
    """检查动画层级中 slider 和 button 是否有事件绑定"""
    # 检查 range slider 是否有 oninput
    sliders = re.findall(r'<input[^>]*type=["\']range["\'][^>]*>', html)
    for slider in sliders:
        if 'oninput' not in slider and 'onchange' not in slider:
            result.warnings.append("存在 slider 未绑定 oninput/onchange 事件")
            break

    # 检查 button 是否有 onclick
    buttons = re.findall(r'<button[^>]*>(?:(?!</button>).)*</button>', html, re.DOTALL)
    unbound = 0
    for btn in buttons:
        if 'onclick' not in btn and 'class="tab-btn' not in btn:
            unbound += 1
    if unbound > 0:
        result.warnings.append(f"{unbound} 个 button 未绑定 onclick 事件")


def _check_initialization(html: str, result: ValidationResult) -> None:
    """检查是否有初始化调用（IIFE 末尾调用或 DOMContentLoaded）"""
    scripts = re.findall(r'<script>(.*?)</script>', html, re.DOTALL)
    for script in scripts:
        # 检查是否有 IIFE 模式
        has_iife = '(function()' in script or '(() =>' in script
        # 检查是否有初始化调用模式
        has_init_call = bool(re.search(
            r'(init|render|update|draw)\w*\(\)', script
        ))
        # 检查是否有 DOMContentLoaded
        has_dom_ready = 'DOMContentLoaded' in script or 'window.onload' in script

        if not (has_iife or has_init_call or has_dom_ready):
            # 如果脚本很短（<50字符），可能只是简单赋值，不需要初始化
            if len(script.strip()) > 100:
                result.warnings.append("脚本可能缺少初始化调用（未检测到 init/render 调用或 IIFE）")
                break


def _fix_division_by_zero(html: str, result: ValidationResult) -> str:
    """修复明显的除零风险"""
    # 模式：/ (xMax - xMin) 没有防护
    risky_patterns = [
        # var / (max - min) 没有 || 1 保护
        (r'(/\s*\((\w+)\s*-\s*(\w+)\))', r'fix_div_by_zero'),
    ]

    # 检测除法操作中的风险
    divisions = re.findall(r'/\s*\(([^)]+)\)', html)
    risky_count = 0
    for div in divisions:
        # 如果除数表达式没有 || 保护
        if '||' not in div and 'Math.max' not in div:
            risky_count += 1

    if risky_count > 0:
        result.warnings.append(f"检测到 {risky_count} 处除法运算无零值保护（建议用 || 1）")

    return html


def _check_empty_svg(html: str, result: ValidationResult) -> None:
    """检查 animated 层级中 SVG 是否有可能为空"""
    svgs = re.findall(r'<svg[^>]*id=["\']([^"\']+)["\'][^>]*>(.*?)</svg>', html, re.DOTALL)
    for svg_id, content in svgs:
        # SVG 内部为空，且没有 JS 代码在init中填充它
        if content.strip() == '':
            # 检查是否有对该SVG的innerHTML赋值
            if f"'{svg_id}'" not in html and f'"{svg_id}"' not in html:
                result.errors.append(f"SVG #{svg_id} 为空且无JS填充代码")


def _check_forbidden_patterns(html: str, result: ValidationResult) -> None:
    """检查禁止的模式"""
    forbidden = [
        (r'\balert\s*\(', "使用了 alert() 弹窗"),
        (r'\bconfirm\s*\(', "使用了 confirm() 对话框"),
        (r'\bprompt\s*\(', "使用了 prompt() 输入框"),
        (r'console\.log\(', "残留 console.log 调试输出"),
    ]

    for pattern, msg in forbidden:
        if re.search(pattern, html):
            result.warnings.append(msg)


def validate_section_html(html: str, section_index: int, ir_dict: Dict) -> Tuple[str, str]:
    """
    验证单个 section 的 HTML 片段

    Args:
        html: section HTML 片段
        section_index: section 索引
        ir_dict: IR 字典

    Returns:
        (fixed_html, summary_string)
    """
    from app.agents.v2_animation_decision import decide_animation_tier
    tier = decide_animation_tier(ir_dict, section_index)

    fixed, result = validate_and_fix(html, tier)
    return fixed, result.summary()
