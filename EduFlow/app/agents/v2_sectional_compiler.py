"""
DSL v2: Sectional HTML Compiler

占位符驱动的分段生成策略（与 svd_deep.html 手写方式完全一致）：

  Step 1: build_skeleton(ir, path)
    → 生成含占位符的骨架 HTML，立即写盘
    → 骨架包含：Shell CSS + <!-- SECTION_HEADER --> + <!-- SECTION_CORE --> + Footer

  Step 2: fill_section(path, placeholder, llm_fragment)
    → LLM 生成片段（只负责自己那一块）
    → str.replace(placeholder, fragment)，立即写盘
    → 文件始终是合法 HTML，随时可以打开预览

  每次 LLM 调用只生成 ~300-400 行，不会超 token 限制。
  任何一步失败都不影响已保存的内容。
"""

import json
import re
import sys
import os
import time
import concurrent.futures
from typing import Dict, Any, Optional, Callable

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_animation_decision import (
    decide_animation_tier, get_tier_prompt_prefix,
    get_animation_quality_guidelines, TIER_ANIMATED,
)
from app.agents.v2_animation_templates import get_template_hint_for_prompt

# 占位符常量
PH_HEADER = "<!-- SECTION_HEADER -->"
PH_CORE   = "<!-- SECTION_CORE -->"  # 单 Core 兼容旧接口

def ph_core(i: int) -> str:
    """生成第 i 个 Core 占位符，如 <!-- SECTION_CORE_0 -->"""
    return f"<!-- SECTION_CORE_{i} -->"


# ─────────────────────────────────────────────────────────────────
# LLM 调用超时保护（防止 API 挂起导致整个进程卡死）
# ─────────────────────────────────────────────────────────────────

_SECTION_TIMEOUT = 600   # 每个 section 最多等待 600 秒（10分钟）
_SECTION_RETRIES = 2     # 超时后最多重试 2 次
_API_COOLDOWN = 2        # LLM 调用间隔（秒），防止触发 API 限频

def _llm_call_with_timeout(fn: Callable[[], str], label: str = "LLM") -> str:
    """
    在独立线程中执行 fn()，最多等待 _SECTION_TIMEOUT 秒。
    超时则取消并重试，重试超限则抛出 TimeoutError。
    """
    for attempt in range(1, _SECTION_RETRIES + 2):
        executor = concurrent.futures.ThreadPoolExecutor(max_workers=1)
        future = executor.submit(fn)
        try:
            result = future.result(timeout=_SECTION_TIMEOUT)
            executor.shutdown(wait=False)
            return result
        except concurrent.futures.TimeoutError:
            executor.shutdown(wait=False)
            print(f"\n  ⚠️  [{label}] 超时（>{_SECTION_TIMEOUT}s），第{attempt}次", flush=True)
            if attempt > _SECTION_RETRIES:
                raise TimeoutError(f"{label} LLM调用超时（已重试{_SECTION_RETRIES}次）")
        except Exception:
            executor.shutdown(wait=False)
            raise
    raise TimeoutError(f"{label} 不可达")


# ─────────────────────────────────────────────────────────────────
# 骨架构建：生成含占位符的完整 HTML 文件（立即可打开）
# ─────────────────────────────────────────────────────────────────

def build_skeleton(
    ir_dict: Dict[str, Any],
    output_path: str,
    core_sections: Optional[list] = None,
) -> str:
    """
    生成骨架 HTML 并写盘。

    core_sections: 每个元素是一个 dict，描述一个 Core 区块：
      [{"label": "① 圆变椭圆", "desc": "..."},  ...]
    - 单个 section → 骨架含 <!-- SECTION_CORE_0 -->（无 tab）
    - 多个 sections → 骨架含 tab 导航 + 多个 <!-- SECTION_CORE_i --> 占位符

    骨架始终是合法 HTML，可直接打开预览（占位符显示为空白）。
    """
    sections = core_sections or [{"label": "交互区", "desc": ""}]
    n = len(sections)

    if n == 1:
        # 单 section：无 tab，直接放占位符
        core_html = (
            '<div id="core-interaction">\n'
            + ph_core(0) + "\n"
            + "</div>"
        )
    else:
        # 多 section：生成 tab 导航 + 各 tab 面板占位符
        tab_btns = "".join(
            f'<button class="tab-btn{" active" if i==0 else ""}" '
            f'onclick="switchTab(\'tab-{i}\', this)">{s["label"]}</button>'
            for i, s in enumerate(sections)
        )
        tab_panels = "".join(
            f'<div id="tab-{i}" class="tab-panel{" active" if i==0 else ""}">'  
            f'\n{ph_core(i)}\n</div>\n'
            for i, s in enumerate(sections)
        )
        # tab-0 默认可见，页面加载完立即初始化
        # 其余 tab 切换时动态查找 init 函数（不依赖硬编码函数名）
        # 查找顺序：coreN_init → initCoreN → 跳过
        switch_js = (
            "<script>\n"
            "var _tabInited={};\n"
            "function _callInit(i){\n"
            "  var fns=['core'+i+'_init','initCore'+i];\n"
            "  for(var j=0;j<fns.length;j++){\n"
            "    if(typeof window[fns[j]]==='function'){ window[fns[j]](); return; }\n"
            "  }\n"
            "}\n"
            "function switchTab(id, btn){\n"
            "  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));\n"
            "  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));\n"
            "  document.getElementById(id).classList.add('active');\n"
            "  if(btn) btn.classList.add('active');\n"
            "  var idx=parseInt(id.replace('tab-',''));\n"
            "  if(!_tabInited[idx]){ _tabInited[idx]=true; _callInit(idx); }\n"
            "}\n"
            # tab-0 页面加载后立即初始化
            "window.addEventListener('load',function(){\n"
            "  if(typeof initCoreInteraction==='function'){ initCoreInteraction(); _tabInited[0]=true; }\n"
            "  else { _callInit(0); _tabInited[0]=true; }\n"
            "});\n"
            "</script>"
        )
        core_html = (
            '<div id="core-interaction">\n'
            f'<div class="tabs">\n{tab_btns}\n</div>\n'
            + tab_panels
            + switch_js + "\n"
            + "</div>"
        )

    html = build_shell_open(ir_dict) + "\n" + PH_HEADER + "\n" + core_html + "\n" + build_footer(ir_dict)
    _write(output_path, html)
    return html


def fill_section(output_path: str, placeholder: str, fragment: str) -> None:
    """
    读取当前文件，替换占位符，立即写盘。
    fragment 是 LLM 生成的 HTML 片段（不含完整页面标签）。
    """
    with open(output_path, "r", encoding="utf-8") as f:
        html = f.read()
    if placeholder not in html:
        raise ValueError(f"占位符 {placeholder!r} 不在文件中，无法替换")
    html = html.replace(placeholder, fragment, 1)
    _write(output_path, html)


def _write(path: str, content: str) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


def _clean(text: str) -> str:
    """去掉 LLM 可能输出的 markdown 代码块标记"""
    text = text.strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:html)?\s*", "", text)
        text = re.sub(r"\s*```$", "", text)
    return text.strip()


# ─────────────────────────────────────────────────────────────────
# Section A: Shell Template
# ─────────────────────────────────────────────────────────────────

def build_shell_open(ir_dict: Dict[str, Any]) -> str:
    title = ir_dict.get("title", ir_dict.get("operator_subtype", "学习页面"))
    return f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<style>
:root {{
  --bg:#0d1117; --card:#161b22; --border:#30363d;
  --text:#e6edf3; --muted:#8b949e;
  --primary:#4fc3f7; --success:#3fb950;
  --warning:#d29922; --error:#f85149; --purple:#a371f7;
}}
*{{box-sizing:border-box;margin:0;padding:0;}}
body{{background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,sans-serif;line-height:1.6;}}
.page{{max-width:960px;margin:0 auto;padding:24px 20px 60px;}}
.card{{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:20px;margin-bottom:16px;}}
.card-hook{{border-left:4px solid var(--primary);background:#0d2137;}}
.card-pred{{border:1px dashed var(--primary);background:#1a1f2a;}}
.concept-grid{{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:16px;}}
@media(max-width:640px){{.concept-grid{{grid-template-columns:1fr;}}}}
.cb{{background:var(--card);border-radius:8px;padding:16px;}}
.cb.intuition{{border-left:3px solid var(--warning);}}
.cb.mechanism{{border-left:3px solid var(--primary);}}
.cb.formal{{border-left:3px solid var(--success);}}
.cb h4{{font-size:11px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;}}
.cb.intuition h4{{color:var(--warning);}} .cb.mechanism h4{{color:var(--primary);}} .cb.formal h4{{color:var(--success);}}
.cb p{{font-size:14px;color:var(--muted);}}
.pred-opts{{display:flex;flex-direction:column;gap:8px;margin:12px 0;}}
.pred-opt{{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#21262d;border-radius:6px;cursor:pointer;border:1px solid transparent;transition:border-color .2s;}}
.pred-opt:hover{{border-color:var(--primary);}}
.pred-opt input{{accent-color:var(--primary);}}
.btn{{display:inline-flex;align-items:center;gap:6px;padding:10px 20px;border-radius:6px;border:none;cursor:pointer;font-size:14px;font-weight:500;transition:opacity .2s,transform .1s;}}
.btn:hover{{opacity:.85;transform:translateY(-1px);}}
.btn-primary{{background:var(--primary);color:#0d1117;}}
.btn-secondary{{background:#21262d;color:var(--text);border:1px solid var(--border);}}
#core-interaction{{display:none;}}
#core-interaction.visible{{display:block;}}
.svg-wrap{{width:100%;overflow:hidden;}}
.svg-wrap svg{{width:100%;display:block;}}
.observe-hint{{background:#1a2a1a;border-left:3px solid var(--success);padding:12px 16px;border-radius:0 6px 6px 0;margin-top:12px;font-size:14px;color:var(--success);}}
.formula-block{{background:#0d1117;border:1px solid var(--border);border-radius:6px;padding:12px 16px;font-family:'Courier New',monospace;font-size:14px;color:var(--success);margin:8px 0;overflow-x:auto;}}
.pred-badge{{display:inline-block;background:#1a1f2a;border:1px solid var(--primary);border-radius:20px;padding:4px 14px;font-size:13px;color:var(--primary);margin-bottom:16px;}}
.tag{{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;margin:2px;}}
.tag-pre{{background:#21262d;color:var(--muted);}}
.tag-next{{background:#0d2137;color:var(--primary);}}
.nav-cards{{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;}}
.nav-card{{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:16px;cursor:pointer;transition:transform .2s,border-color .2s;}}
.nav-card:hover{{transform:translateX(5px);border-color:var(--primary);}}
/* 强制覆盖任何白底样式，确保暗色主题 */
.card,.card-body,.card-header,.alert,.form-control,.form-select,.form-check-label,.btn,.badge{{background:var(--card)!important;color:var(--text)!important;border-color:var(--border)!important;}}
.text-muted,.small{{color:var(--muted)!important;}}
.bg-warning{{background:#d29922!important;color:#0d1117!important;}}
.bg-danger{{background:#f85149!important;color:#fff!important;}}
.bg-success{{background:#3fb950!important;color:#fff!important;}}
.bg-primary{{background:#4fc3f7!important;color:#0d1117!important;}}
.bg-secondary{{background:#8b949e!important;color:#0d1117!important;}}
.badge{{padding:4px 10px;border-radius:12px;font-size:12px;}}
/* Tab 样式 */
.tabs{{display:flex;gap:8px;margin-bottom:16px;border-bottom:1px solid var(--border);padding-bottom:8px;}}
.tab-btn{{background:transparent;border:none;color:var(--muted);padding:8px 16px;border-radius:6px 6px 0 0;cursor:pointer;font-size:14px;font-weight:500;transition:all .2s;}}
.tab-btn:hover{{background:rgba(88,166,255,0.1);color:var(--text);}}
.tab-btn.active{{background:var(--card);color:var(--primary);border-bottom:2px solid var(--primary);}}
.tab-panel{{display:none;}}
.tab-panel.active{{display:block;}}
</style>
</head>
<body>
<div class="page">
"""


# ─────────────────────────────────────────────────────────────────
# Section D: Footer Template
# ─────────────────────────────────────────────────────────────────

def build_footer(ir_dict: Dict[str, Any]) -> str:
    # 不再生成后续主题标签（内容不准确）
    return """
<div id="chatAnchor"></div>
</div><!-- .page -->
</body>
</html>
"""


# ─────────────────────────────────────────────────────────────────
# Section B: Header LLM Prompt
# ─────────────────────────────────────────────────────────────────

HEADER_SYSTEM = """你是教学页面 Header 区域生成器。
只输出 HTML 片段（不含 <html><head><body> 等标签，不含 markdown 代码块标记）。

按顺序生成以下内容：
1. Hook 卡片 <div class="card card-hook">：大字显示 learner_hook，小字显示 learning_goal

2. 三层概念简介 <div class="concept-grid">（**重要：严格按照 prompt 中提供的字段生成**）：
   - .cb.intuition（橙色框）：填入「直觉类比」字段内容
     * 标题 <h4>直觉类比</h4>，内容 <p>…</p>
     * **只有 prompt 中提供了「直觉类比」字段才生成此框，否则完全跳过**
   - .cb.mechanism（蓝色框）：填入「工作原理」字段内容
     * 标题 <h4>工作原理</h4>，内容 <p>…</p>
     * **只有 prompt 中提供了「工作原理」字段才生成此框，否则完全跳过**
   - .cb.formal（绿色框）：填入「核心公式」字段内容
     * 标题 <h4>核心公式</h4>
     * **公式必须转换为 HTML 实体 + <sub><sup> 标签，禁止原样输出 LaTeX**
     * LaTeX → HTML 转换规则：
       - \\sum → ∑，\\prod → ∏，\\sqrt → √，\\partial → ∂，\\nabla → ∇
       - \\alpha → α，\\beta → β，\\lambda → λ，\\theta → θ
       - \\approx → ≈，\\leq → ≤，\\geq → ≥，\\in → ∈，\\neq → ≠
       - x_{ij} → x<sub>ij</sub>，x^{2} → x<sup>2</sup>
       - ||...|| → ‖…‖
     * **只有 prompt 中提供了「核心公式」字段才生成此框，否则完全跳过**
   - **如果三个框都没有内容，则完全不生成 concept-grid 区域**

3. 预测引导区 <div class="card card-pred" id="prediction-area">：
   - 与主题直接相关的预测问题（不要通用问题）
   - 3个 radio 选项（.pred-opt）
   - 「开始探索」按钮 onclick="startExplore()"

5. <script> 定义 startExplore()：
   - 读取选中 radio → 隐藏 #prediction-area → 显示 #core-interaction（加 class visible）
   - 在 #core-interaction 顶部插入 .pred-badge 显示预测
   - 调用 initCoreInteraction()（如存在）
"""

def _header_prompt(ir: Dict[str, Any]) -> str:
    hook        = ir.get("learner_hook", "")
    goal        = ir.get("learning_goal", "")
    intuition   = ir.get("intuition", "")      # 新字段：生活类比
    mechanism   = ir.get("mechanism", "")      # 新字段：工作原理
    formula     = ir.get("key_formula", "")
    prereq      = ir.get("prerequisite", [])
    subtype     = ir.get("operator_subtype", "")
    pattern     = ir.get("interaction_pattern", "")

    # 三个概念框：只传有内容的字段
    concept_parts = []
    if intuition:
        concept_parts.append(f"- 直觉类比（橙色框）: {intuition}")
    if mechanism:
        concept_parts.append(f"- 工作原理（蓝色框）: {mechanism}")
    if formula:
        concept_parts.append(f"- 核心公式（绿色框）: {formula}")
    concept_section = "\n".join(concept_parts) if concept_parts else "（无概念框内容，跳过 concept-grid）"

    # 提取 IR 中所有可能有助于生成预测问题的领域字段
    domain_hints = []
    for key in ["source_domain", "target_domain", "inner_structure", "outer_structure",
                "cases", "parameters", "representations", "views"]:
        val = ir.get(key)
        if val:
            domain_hints.append(f"{key}: {json.dumps(val, ensure_ascii=False)}")

    domain_block = "\n".join(domain_hints) if domain_hints else ""
    domain_section = ("\n## 领域结构（用于生成预测问题，问题必须与这些具体内容相关）\n" + domain_block) if domain_block else ""

    return f"""生成教学页面 Header 片段，主题：{subtype}（pattern={pattern}）

## 必须使用的内容（直接写入 HTML，不要改写或省略）
- learner_hook（大字）: {hook}
- learning_goal（小字）: {goal}

## 概念框内容（每个框只生成有内容的，空字段则跳过对应框）
{concept_section}
{domain_section}

按 HEADER_SYSTEM 指定的结构生成，所有文字内容必须来自上面的字段，不要编造。
"""


# ─────────────────────────────────────────────────────────────────
# Section C: Core Interaction LLM Prompts（按 pattern 分类）
# ─────────────────────────────────────────────────────────────────

CORE_SYSTEM = """你是教学页面「核心交互区」生成器。

## 输出规则
- 只输出 HTML 片段，不含 markdown 代码块标记
- 禁止 <html><head><body> 等页面标签
- 禁止 <div id="core-interaction">（骨架已提供）
- JS 函数名加前缀 coreN_（N=section编号）

## 初始化函数（必须）
- Section 0: 定义 core0_init() 和 initCoreInteraction(){ core0_init(); }
- Section N>0: 只定义 coreN_init()
- 函数必须幂等（可重复调用），末尾必须调用一次渲染

## 核心原则：动画揭示"过程"而非"装饰结果"
- 只在用户 prompt 指定交互层级为 ANIMATED 时才生成 slider 实时重绘
- 层级为 INTERACTIVE 时只用 display 切换和 hover 高亮
- 层级为 STATIC 时禁止生成 <script> 标签
- 不确定是否需要动画时，优先选择简洁的静态展示

## SVG 可靠性规则（所有含 SVG 的 section 必须遵守）
1. SVG 必须写 width="100%" viewBox="0 0 W H"
2. SVG 容器背景深色（#1a1f2a），禁止白色
3. 坐标由 JS 计算：sx(v) = padding + (v-min)/(max-min) * plotWidth
4. 除法前保护零值：var range = max - min || 1
5. 初始状态必须有内容，不能等用户操作才显示

## 样式规则
- 背景：var(--card) 或 #161b22，禁止白色
- 主文字：var(--text)/#e6edf3，次要：var(--muted)/#8b949e
- 主色：#4fc3f7(蓝)、#3fb950(绿)、#f85149(红)、#d29922(黄)

## 教学质量
- 使用具体领域术语，不要生成 "实例A"、"参数X" 等占位符
- 每个可视化必须服务于一个明确的教学目的
- 添加 .observe-hint 引导观察（如"调整 k 值，观察…"）

## 可用 CSS 类
.card .btn .btn-primary .btn-secondary .svg-wrap .observe-hint .formula-block .pred-badge
"""

# 每个 pattern 的具体交互要求（注入到 user prompt 中）
CORE_PATTERN_SPECS: Dict[str, str] = {
    "dynamic_parameter_lab": """
生成「动态参数实验室」。必须：
- **每个参数一个 slider**：
  * 使用 `<input type="range" min="X" max="Y" value="默认值" step="0.1" oninput="coreN_updateParam()">`
  * slider 旁边显示当前数值：`<span id="paramValue">5</span>`
  * **oninput 事件必须触发完整的更新流程**：读取所有 slider 值 → 计算新数据 → 清空 SVG → 重绘
- **SVG 可视化**：
  * 必须包含：坐标轴（带刻度标签）、网格线、数据曲线/散点
  * 坐标轴范围必须根据数据动态计算（不能硬编码为 0-100）
  * 示例绘制流程：
    ```javascript
    function coreN_render(data) {
      const svg = document.getElementById('svgId');
      svg.innerHTML = ''; // 清空
      // 1. 计算数据范围
      const xMin = Math.min(...data.map(d => d.x));
      const xMax = Math.max(...data.map(d => d.x));
      // 2. 绘制坐标轴
      // 3. 绘制数据点/曲线
    }
    ```
- **初始化必须渲染默认状态**：
  ```javascript
  function coreN_init() {
    // 读取 slider 默认值
    const k = document.getElementById('sliderK').value;
    // 立即渲染（关键！）
    coreN_updateVisualization(k);
  }
  ```
- 公式显示区实时更新（高亮变化的参数值）
- .observe-hint 引导：「调整 k 值，观察邻域范围如何变化」
""",
    "extreme_case_simulator": """
生成「极端情况模拟器」。必须：
- 按钮组：normal_case + 所有 extreme_cases，点击立即重绘 SVG
- SVG 散点图（坐标轴+网格+数据点），数据由 JS 根据情况参数真实生成
- 不同情况有明显视觉差异（颜色/分布/密度）
- 情况说明卡片显示 expected_behavior
- JS：core_generateData(cfg)→点数组，core_switchCase(name)→切换重绘，initCoreInteraction()→初始化
""",
    "dual_representation_view": """
生成「双表征联动视图」。必须：
- 左右并排两个 SVG（各自独立绘制，数据点带 data-id）
- mouseover 联动：两侧对应点同时变橙色+放大
- 若有 slider，调整参数后重新计算右侧坐标并重绘
- JS：core_computeTransform(pts,params)→变换坐标，core_linkHover(id,active)→联动，initCoreInteraction()→初始化
""",
    "invariant_detection_lab": """
生成「不变量检测实验室」。必须：
- **实例卡片网格**（3列，每行2-3个卡片）：
  * 每个卡片包含：
    - SVG 小图（150-200px 高）：**必须在 init 时立即渲染**，显示该实例的数据
    - 参数标签：显示该实例的具体参数值（如"k=5, λ=0.1"）
    - 状态徽章：显示计算状态（"已完成"、"处理中"、"异常"）
  * **关键**：所有 SVG 必须在页面加载时就有内容，不能是空白
- **「揭示不变量」按钮**：
  * 点击后显示规律答案面板（带动画效果）
  * 答案必须包含数学公式（用 HTML 实体渲染）和文字解释
- **初始化流程**（严格遵守）：
  ```javascript
  function coreN_init() {
    // 1. 定义实例参数数组
    const instances = [
      {k: 5, lambda: 0.1, n: 100},
      {k: 10, lambda: 0.2, n: 100},
      {k: 5, lambda: 0.3, n: 50}
    ];
    
    // 2. 为每个实例计算数据并渲染
    instances.forEach((params, index) => {
      const data = coreN_computeInstance(params);
      coreN_renderInstance(`svg${index}`, data);
    });
    
    // 3. 绑定揭示按钮事件
    document.getElementById('revealBtn').onclick = coreN_revealInvariant;
  }
  ```
- **数据计算必须真实**：
  * 如果是流形学习，计算真实的瑞士卷/S曲线坐标
  * 如果是 LLE，实现真实的邻域图构建和权重计算
  * 不能用随机数糊弄
""",
    "soft_hard_toggle": """
生成「软硬约束切换」。必须：
- 每个约束一个 toggle（hard=true 红色锁定，hard=false 黄色可切换）
- **每个 tab 必须包含完整的 SVG 可视化**：
  - Tab 1: 约束配置界面 + SVG 约束边界线图（必须立即显示，不能空白）
  - Tab 2: SVG 解空间图（坐标轴+约束边界线+可行域绿色填充）+ 约束切换控件
  - Tab 3: 约束强度滑块 + SVG 可行域面积变化图（必须有初始图表）
- **所有 SVG 必须在页面加载时立即渲染默认状态**，不能等用户操作
- toggle 切换后立即重绘 SVG
- 状态栏实时显示「可行解：存在/不存在」
- **暗色主题**：所有卡片背景 var(--card)，文字 var(--text)，SVG 背景深色
- JS：core_computeFeasible(activeConstraints)→多边形，core_renderConstraints()→重绘，coreN_init()→初始化并渲染默认图表
""",
    "hypothesis_swap_panel": """
生成「假设替换面板」。必须：
- 原始假设蓝色卡片 + 替代假设按钮组（紫色）
- 左右对比区：两侧各一个 SVG（JS 计算不同假设下的后果数据）
- JS：core_computeConsequence(assumption)→后果数据，core_swapHypothesis(name)→切换对比，initCoreInteraction()→显示原始假设
""",
    "drag_and_combine_workspace": """
生成「概念图构建工作台」（不是简单拖拽堆叠）。

## 布局要求（严格遵守）
必须使用 CSS Flexbox 实现左右两栏布局，右侧再分上下两部分：
```html
<div style="display: flex; gap: 16px; align-items: flex-start;">
  <!-- 左侧概念库 -->
  <div style="flex: 0 0 250px;">...</div>
  
  <!-- 右侧主区域 -->
  <div style="flex: 1;">
    <!-- 上：画布 -->
    <div style="margin-bottom: 16px;">
      <svg width="100%" height="600">...</svg>
    </div>
    <!-- 下：验证区 -->
    <div>...</div>
  </div>
</div>
```

## 内容要求
- 左侧（250px宽）：分层概念库（至少3层，每层3-5个概念卡片），每个概念卡片显示：图标、名称、类型、简短说明
- 右上（自适应宽度，600px高）：SVG 概念图画布，学生点击概念卡片→节点出现在画布，点击两个节点→建立连接（带箭头的边）
- 右下（自适应宽度，300px高）：实时可视化区（SVG）+ 验证按钮
- **节点圆球半径必须至少40px，文字在圆内居中显示，字号14px，确保文字完全可见**
- 概念节点必须分层着色（输入层蓝色、结构层紫色、算法层绿色、输出层橙色）
- 连接时检查兼容性：兼容→蓝色实线，不兼容→红色虚线 + 错误提示
- 点击"验证流程"→检查是否有从输入到输出的完整路径，有则显示对应公式，无则提示缺失步骤

## 必须实现的交互功能（违反即严重错误）
1. **节点初始位置**：
   - 点击概念卡片添加节点时，节点不能都堆在同一位置
   - 必须根据已有节点数量自动计算初始位置，形成网格或圆形分布
   - 例如：第1个节点在(150,100)，第2个在(300,100)，第3个在(450,100)，第4个在(150,250)...
   - 或者：随机分散在画布中央区域，但保证节点间距至少100px
2. **节点拖拽**：画布上的节点必须可以用鼠标拖拽移动位置，拖拽时连线跟随移动
3. **删除功能**（必须全部实现）：
   - 右键点击节点→显示"删除节点"菜单→删除节点及其所有连线
   - **右键点击连线（SVG line元素）→显示"删除连接"菜单→删除该连线**（这是关键，必须实现）
   - 连线必须添加 contextmenu 事件监听，不能遗漏
4. **操作引导**：
   - 画布上方显示当前操作提示（如"请点击概念卡片添加节点"、"已选中节点A，请点击另一个节点建立连接"）
   - 第一次使用时显示简短教程气泡（可关闭）
5. **错误反馈**：
   - 不兼容连接时：红色虚线 + 弹出提示框"❌ 不兼容：{from}输出{from_output}，但{to}需要{to_input}"
   - 重复连接时：提示"已存在该连接"
   - 验证失败时：高亮缺失的步骤，提示"缺少从{A}到{B}的路径"
6. **视觉反馈**：
   - 选中节点时：节点边框加粗+发光效果
   - hover节点时：显示完整描述tooltip
   - hover连线时：连线加粗，显示"from → to"tooltip
   - 建立连接时：连线从起点动画延伸到终点
7. **布局优化**：
   - 概念库、画布、验证区必须横向排列（左中右三栏）
   - 画布高度至少500px，宽度至少600px，背景浅色便于看清节点
   - 节点文字必须在圆圈内部居中，字号适中（12-14px）

## JS 函数要求
- core_calculateNodePosition()→根据已有节点数量计算新节点位置（网格布局：col=index%3, row=Math.floor(index/3), x=120+col*250, y=120+row*180）
- core_addNode(id,label,tier)→在画布添加可拖拽节点（**节点圆球半径=40px，文字在圆内居中，字号14px**，自动调用calculateNodePosition计算x,y）
- core_makeNodeDraggable(nodeElement)→为节点添加拖拽事件监听
- core_connectNodes(from,to)→建立连接并检查兼容性
- core_deleteNode(nodeId)→删除节点及其连线
- core_deleteConnection(connId)→删除连接（必须实现）
- core_validatePipeline()→验证完整性
- core_showHint(message)→显示操作提示
- core_showError(message)→显示错误提示
- core_updateConnections(nodeId)→节点拖拽时更新所有相关连线位置

## 关键实现细节
1. **连线右键删除（必须完整实现）**：
   ```javascript
   // 创建连线时添加事件
   line.addEventListener('contextmenu', function(e) {
     e.preventDefault();
     e.stopPropagation();
     const menu = document.createElement('div');
     menu.style.cssText = 'position:fixed;left:'+e.clientX+'px;top:'+e.clientY+'px;background:white;border:1px solid #ddd;padding:8px 12px;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,0.2);z-index:9999;cursor:pointer;';
     menu.textContent = '删除连接';
     menu.onclick = function() {
       line.remove();
       c_connections = c_connections.filter(c => c.element !== line);
       menu.remove();
       core_showHint('已删除连接');
     };
     document.body.appendChild(menu);
     setTimeout(() => {
       document.addEventListener('click', function closeMenu() {
         menu.remove();
         document.removeEventListener('click', closeMenu);
       }, {once: true});
     }, 100);
   });
   ```

2. **节点右键删除（必须完整实现）**：
   ```javascript
   nodeGroup.addEventListener('contextmenu', function(e) {
     e.preventDefault();
     e.stopPropagation();
     const menu = document.createElement('div');
     menu.style.cssText = 'position:fixed;left:'+e.clientX+'px;top:'+e.clientY+'px;background:white;border:1px solid #ddd;padding:8px 12px;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,0.2);z-index:9999;cursor:pointer;';
     menu.textContent = '删除节点';
     menu.onclick = function() {
       // 删除相关连线
       c_connections.filter(c => c.from === nodeData || c.to === nodeData).forEach(c => c.element.remove());
       c_connections = c_connections.filter(c => c.from !== nodeData && c.to !== nodeData);
       // 删除节点
       nodeGroup.remove();
       c_nodes = c_nodes.filter(n => n !== nodeData);
       menu.remove();
       core_showHint('已删除节点');
     };
     document.body.appendChild(menu);
     setTimeout(() => {
       document.addEventListener('click', function closeMenu() {
         menu.remove();
         document.removeEventListener('click', closeMenu);
       }, {once: true});
     }, 100);
   });
   ```

3. **连线CSS（必须设置）**：
   ```css
   .connection-line {
     pointer-events: stroke;
     stroke-width: 8;
     cursor: pointer;
   }
   .connection-line:hover {
     stroke-width: 12;
   }
   ```

4. 节点位置计算：
   ```javascript
   function core_calculateNodePosition() {
     const index = c_nodes.length;
     const col = index % 3;
     const row = Math.floor(index / 3);
     return { x: 120 + col * 250, y: 120 + row * 180 };
   }
   ```

禁止使用 HTML5 drag API，用 mousedown/mousemove/mouseup 实现拖拽。
每个概念必须有 input_type 和 output_type 属性，连接时检查 from.output_type 是否匹配 to.input_type。
""",
    "example_generation_task": """
生成「实例构造器」（instantiation 算子专用）。必须：

## 布局结构
- **参数控制区**（上方）：
  * 每个参数一个 slider，显示参数名、当前值、取值范围
  * 使用 `oninput` 事件实时触发更新
  * 示例：`<input type="range" min="1" max="20" value="5" step="1" oninput="coreN_updateVisualization()">`
- **可视化画布**（中间，占主要空间）：
  * 两个并排的 SVG（各占 45% 宽度）：
    - 左侧：高维空间（原始数据）
    - 右侧：低维嵌入（降维结果）
  * 每个 SVG 必须包含：坐标轴、网格线、数据点、标签
  * **关键**：SVG 高度至少 400px，背景深色（#1a1f2a）
- **验证反馈区**（下方）：
  * 显示当前参数是否满足约束条件
  * 用绿色/红色徽章标注"合法"/"非法"
  * 显示具体的验证信息（如"邻域数 k=5 满足 LLE 约束"）

## 初始化要求（严格遵守）
```javascript
function coreN_init() {
  // 1. 读取 slider 默认值
  const k = parseInt(document.getElementById('sliderK').value);
  const n = parseInt(document.getElementById('sliderN').value);
  const curvature = parseFloat(document.getElementById('sliderCurvature').value);
  
  // 2. 立即生成并渲染默认数据（关键！）
  coreN_generateAndRender(k, n, curvature);
  
  // 3. 绑定 slider 事件（已在 HTML 中通过 oninput 绑定）
}

function coreN_generateAndRender(k, n, curvature) {
  // 1. 生成高维数据（如瑞士卷）
  const highDimData = coreN_generateSwissRoll(n, curvature);
  
  // 2. 模拟降维算法（如 LLE）
  const lowDimData = coreN_simulateLLE(highDimData, k);
  
  // 3. 渲染两个 SVG
  coreN_renderHighDim('svgHighDim', highDimData);
  coreN_renderLowDim('svgLowDim', lowDimData);
  
  // 4. 更新验证状态
  coreN_updateValidation(k, n);
}
```

## 数据生成必须真实
- **瑞士卷生成**（示例）：
  ```javascript
  function coreN_generateSwissRoll(n, curvature) {
    const points = [];
    for (let i = 0; i < n; i++) {
      const t = (i / n) * 3 * Math.PI * curvature;
      const x = t * Math.cos(t);
      const y = (i / n - 0.5) * 10;
      const z = t * Math.sin(t);
      points.push({x, y, z, t});
    }
    return points;
  }
  ```
- **LLE 模拟**（简化版）：
  ```javascript
  function coreN_simulateLLE(data, k) {
    // 简化：直接用参数 t 作为一维嵌入
    return data.map(p => ({
      x: p.t * 50,
      y: Math.random() * 20 - 10, // 添加小噪声
      originalIndex: data.indexOf(p)
    }));
  }
  ```

## SVG 渲染要求
- **坐标轴必须动态计算**：
  ```javascript
  function coreN_renderHighDim(svgId, data) {
    const svg = document.getElementById(svgId);
    svg.innerHTML = ''; // 清空
    
    // 计算数据范围
    const xMin = Math.min(...data.map(d => d.x));
    const xMax = Math.max(...data.map(d => d.x));
    const zMin = Math.min(...data.map(d => d.z));
    const zMax = Math.max(...data.map(d => d.z));
    
    // 设置缩放比例
    const padding = 40;
    const width = svg.clientWidth - 2 * padding;
    const height = svg.clientHeight - 2 * padding;
    const scaleX = width / (xMax - xMin || 1);
    const scaleZ = height / (zMax - zMin || 1);
    
    // 绘制坐标轴
    // ... (添加 line 元素)
    
    // 绘制数据点
    data.forEach((p, i) => {
      const cx = padding + (p.x - xMin) * scaleX;
      const cy = padding + (p.z - zMin) * scaleZ;
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', cy);
      circle.setAttribute('r', 3);
      circle.setAttribute('fill', '#58a6ff');
      svg.appendChild(circle);
    });
  }
  ```

## 交互响应
- **Slider 拖动必须立即更新**：
  * HTML: `<input type="range" oninput="coreN_updateVisualization()">`
  * JS: `function coreN_updateVisualization() { const k = ...; coreN_generateAndRender(k, ...); }`
- **验证逻辑必须真实**：
  * 检查 k 是否在合理范围（如 1 < k < n/2）
  * 检查数据点数是否足够（n > k）
  * 显示具体的验证信息

## 观察引导
- 添加 `.observe-hint` 提示：
  * "调整参数 k，观察邻域范围如何影响降维结果"
  * "增加曲率，观察流形结构的复杂度变化"
  * "当 k 过大或过小时，算法会失效吗？"
""",
}
CORE_PATTERN_SPECS["__default__"] = """
生成通用教学交互区。必须：
- 主 SVG 可视化（坐标轴+数据，JS 真实计算）
- 至少一个 slider 实时更新图表
- .observe-hint 引导观察
- JS：core_compute(params)→数据，core_render()→重绘，initCoreInteraction()→初始化
"""

def _extract_domain_context(ir: Dict[str, Any]) -> str:
    """从 IR 中提取所有领域知识字段，结构化输出给 LLM 用于生成真实内容"""
    lines = []
    subtype = ir.get("operator_subtype", "")
    brief   = ir.get("concept_brief", "")
    formula = ir.get("key_formula", "")
    goal    = ir.get("learning_goal", "")

    if subtype: lines.append(f"主题: {subtype}")
    if brief:   lines.append(f"概念简介: {brief}")
    if formula: lines.append(f"核心公式: {formula}")
    if goal:    lines.append(f"学习目标: {goal}")

    # 领域特定字段
    domain_keys = [
        "source_domain", "target_domain",
        "inner_structure", "outer_structure", "embedding_map",
        "cases", "normal_case", "extreme_cases",
        "parameters", "representations", "views",
        "pipeline_steps", "components", "features",
        "invariant", "variant", "constraints",
    ]
    for key in domain_keys:
        val = ir.get(key)
        if val:
            lines.append(f"{key}: {json.dumps(val, ensure_ascii=False)}")

    return "\n".join(lines)


def _core_prompt(
    ir: Dict[str, Any],
    section_focus: str = "",
    section_index: int = 0,
    total_sections: int = 1,
) -> str:
    pattern = ir.get("interaction_pattern", "")
    spec = CORE_PATTERN_SPECS.get(pattern, CORE_PATTERN_SPECS["__default__"])
    domain_ctx = _extract_domain_context(ir)

    # ── 动画决策层：决定本 section 的交互层级 ──────────────────────
    tier = decide_animation_tier(ir, section_index)
    tier_prefix = get_tier_prompt_prefix(tier)
    template_hint = get_template_hint_for_prompt(tier, pattern)
    quality_guidelines = get_animation_quality_guidelines() if tier == TIER_ANIMATED else ""

    # 多 section 时的额外约束
    if total_sections > 1:
        scope_note = (
            f"\n## 本次任务范围（第 {section_index+1}/{total_sections} 个 section）\n"
            f"专注于：{section_focus}\n"
            f"只生成这一个 section 的内容，不要生成其他 section 的内容。\n"
            f"\n## 命名隔离（违反即严重错误）\n"
            f"- 所有 HTML element 的 id 属性必须加前缀 s{section_index}_ （例如 id=\"s{section_index}_slider\"）\n"
            f"- 所有 JS 函数名必须加前缀 core{section_index}_ （例如 function core{section_index}_render()）\n"
            f"- 所有 JS 变量（let/const/var 全局变量）必须加前缀 c{section_index}_ \n"
            f"- CSS class 名如需自定义也加前缀 s{section_index}-\n"
            f"- 禁止使用无前缀的通用 id（如 k-slider），否则多个 section 会互相干扰\n"
            f"\n{'定义 function initCoreInteraction() {{ core0_init(); }} 作为统一入口。' if section_index == 0 else f'定义 function core{section_index}_init() 初始化本 section（不要定义 initCoreInteraction）。'}\n"
        )
    else:
        scope_note = ""

    return (
        f"{tier_prefix}"
        f"{template_hint}\n"
        f"{quality_guidelines}\n"
        f"Pattern: {pattern}\n\n"
        f"## 领域知识（必须用这些具体内容生成，不要编造通用示例）\n"
        f"{domain_ctx}\n\n"
        f"## 交互要求\n{spec}"
        f"{scope_note}\n"
        f"生成内容片段（直接放入 tab 面板或 #core-interaction 内），"
        f"所有数据和标签必须来自上面的领域知识。"
        + ("包含 initCoreInteraction() 函数。" if section_index == 0 else "")
    )


# ─────────────────────────────────────────────────────────────────
# 自动 section 拆分：根据 pattern 生成 3 个有意义的 tab
# ─────────────────────────────────────────────────────────────────

_PATTERN_AUTO_SECTIONS: Dict[str, list] = {
    "dynamic_parameter_lab": [
        {"label": "① 参数探索", "focus": "生成所有 slider 控件 + SVG 坐标轴和初始曲线/散点，slider 实时触发重绘"},
        {"label": "② 对比实验", "focus": "生成「固定对比」功能：用户可锁定一组参数值，与当前值并排对比，两条曲线叠加显示"},
        {"label": "③ 规律总结", "focus": "生成观察引导卡片（.observe-hint）+ 公式联动区：参数变化时高亮公式中对应项"},
    ],
    "extreme_case_simulator": [
        {"label": "① 正常情况", "focus": "生成 normal_case 的 SVG 散点图 + 说明卡片，JS 真实生成数据"},
        {"label": "② 极端情况", "focus": "生成所有 extreme_cases 的切换按钮组 + SVG，每个极端情况有明显视觉差异和说明"},
        {"label": "③ 边界分析", "focus": "生成边界条件滑动探索：slider 从 normal 连续过渡到 extreme，SVG 实时演变，标注临界点"},
    ],
    "dual_representation_view": [
        {"label": "① 原始空间", "focus": "生成左侧 SVG：原始高维/原始表征的数据可视化，数据点带 data-id 属性"},
        {"label": "② 变换空间", "focus": "生成右侧 SVG：变换后表征的数据可视化，数据点带 data-id，与左侧 mouseover 联动高亮"},
        {"label": "③ 联动对比", "focus": "生成左右并排布局 + slider 控制变换参数 + mouseover 联动逻辑，两侧同步高亮对应点"},
    ],
    "invariant_detection_lab": [
        {"label": "① 实例观察", "focus": "生成 3×2 实例卡片网格，每个卡片含 SVG 小图（JS 真实计算迭代数据）+ 参数标注"},
        {"label": "② 规律探索", "focus": "生成「变化量 vs 不变量」对比表格 + 高亮不变属性的 SVG 标注层"},
        {"label": "③ 揭示答案", "focus": "生成「揭示不变量」交互：点击前显示问题，点击后动画展示规律 + 公式卡片"},
    ],
    "soft_hard_toggle": [
        {"label": "① 约束设置", "focus": "生成所有约束的 toggle 控件（hard=红色锁/soft=黄色可切换）+ 约束说明卡片"},
        {"label": "② 解空间", "focus": "生成 SVG 解空间图：坐标轴 + 约束边界线 + 可行域绿色填充，toggle 切换后实时重绘"},
        {"label": "③ 边界探索", "focus": "生成约束强度 slider（0=完全软→1=完全硬）+ 可行域面积实时变化曲线"},
    ],
    "hypothesis_swap_panel": [
        {"label": "① 原始假设", "focus": "生成原始假设蓝色卡片 + 对应 SVG 后果图（JS 真实计算）"},
        {"label": "② 替代假设", "focus": "生成所有替代假设按钮组（紫色）+ 切换后 SVG 实时更新，显示不同后果"},
        {"label": "③ 差异对比", "focus": "生成左右并排对比：原始假设 vs 当前选中假设，差异部分红色高亮标注"},
    ],
    "analogy_mapping_board": [
        {"label": "① 源领域", "focus": "生成源领域（source_domain）的结构图：SVG 展示概念节点和关系，带标注"},
        {"label": "② 目标领域", "focus": "生成目标领域（target_domain）的结构图：SVG 展示对应概念，结构与源领域对称"},
        {"label": "③ 映射连线", "focus": "生成两列并排 + 连线动画：点击源领域概念，高亮对应目标领域概念并画连线"},
    ],
    "embedding_visualizer": [
        {"label": "① 内层结构", "focus": "生成内层结构（inner_structure）的 SVG 可视化：展示其几何/代数特性"},
        {"label": "② 嵌入过程", "focus": "生成嵌入动画：内层结构逐步嵌入外层结构，slider 控制嵌入程度"},
        {"label": "③ 保留分析", "focus": "生成「保留 vs 丢失」对比卡片 + SVG 标注：哪些性质被保留（绿色），哪些丢失（红色）"},
    ],
    "reorderable_pipeline": [
        {"label": "① 流程步骤", "focus": "生成可点击的流程步骤卡片列表，点击每步高亮并显示详细说明"},
        {"label": "② 顺序实验", "focus": "生成拖拽/按钮重排步骤的交互，重排后 SVG 展示不同顺序的结果差异"},
        {"label": "③ 最优路径", "focus": "生成「为什么这个顺序最优」的分析卡片 + 各顺序效果对比表"},
    ],
    "transform_view_switch": [
        {"label": "① 视角 A", "focus": "生成第一种坐标系/视角的 SVG 可视化，展示数据在该视角下的形态"},
        {"label": "② 视角 B", "focus": "生成第二种坐标系/视角的 SVG 可视化，与视角 A 数据对应"},
        {"label": "③ 切换动画", "focus": "生成视角切换动画：slider 控制从视角 A 连续过渡到视角 B，数据点平滑移动"},
    ],
    "multi_view_panel": [
        {"label": "① 视角一", "focus": "生成第一个视角的完整 SVG 可视化 + 该视角的核心洞察说明"},
        {"label": "② 视角二", "focus": "生成第二个视角的完整 SVG 可视化 + 与视角一的关键差异标注"},
        {"label": "③ 综合对比", "focus": "生成三视角并排缩略图 + 「各视角揭示了什么」对比卡片"},
    ],
    "example_generation_task": [
        {"label": "① 约束说明", "focus": "生成约束条件卡片 + 合法/非法示例对比 SVG，JS 真实验证约束"},
        {"label": "② 构造工具", "focus": "生成交互式构造区：slider/input 调整参数，SVG 实时显示构造结果并判断是否满足约束"},
        {"label": "③ 验证反馈", "focus": "生成验证逻辑：提交后对比 validation_criteria，动画标注满足/违反的约束项"},
    ],
    "parallel_structure_view": [
        {"label": "① 结构 A", "focus": "生成第一个领域的结构 SVG：节点、关系、层次清晰标注"},
        {"label": "② 结构 B", "focus": "生成第二个领域的结构 SVG：与结构 A 布局对称，便于对比"},
        {"label": "③ 同构映射", "focus": "生成映射连线动画：高亮两个结构中对应的元素，展示同构关系"},
    ],
    "feature_toggle_interface": [
        {"label": "① 特征选择", "focus": "生成所有特征的 toggle 开关 + 特征重要性条形图（JS 计算）"},
        {"label": "② 效果对比", "focus": "生成 SVG：选中特征子集后实时更新分类边界/回归曲线，展示特征影响"},
        {"label": "③ 最优子集", "focus": "生成「特征消融实验」：逐个移除特征，折线图展示性能变化曲线"},
    ],
    "drag_and_combine_workspace": [
        {"label": "① 组件库", "focus": "生成可选组件卡片列表，每个组件有 SVG 预览图和功能说明"},
        {"label": "② 组合画布", "focus": "生成组合区：点击添加组件，SVG 展示组合后的整体结构和数据流"},
        {"label": "③ 结果分析", "focus": "生成组合结果的性能指标卡片 + 与标准方案的对比 SVG"},
    ],
    "rule_construction_prompt": [
        {"label": "① 实例归纳", "focus": "生成 4-6 个实例的 SVG 小图网格，每个实例标注关键参数，引导观察共性"},
        {"label": "② 规则构造", "focus": "生成规则填写区 + 实时验证：输入规则后，JS 检验是否覆盖所有实例"},
        {"label": "③ 规则检验", "focus": "生成反例测试区：生成新实例，验证用户归纳的规则是否仍然成立"},
    ],
}

# ============================================================================
# 注意：Pattern 通用策略已移除，现在完全由算子专属策略替代
# 所有 section 生成逻辑已迁移到 v2_operator_sections.py
# ============================================================================

def _auto_sections_deprecated(pattern: str, ir_dict: Dict[str, Any]) -> list:
    """
    根据 interaction_pattern 和 IR 具体内容生成 3 个有意义的 section。
    优先从 IR 字段提取真实名称，使 tab 标签和 focus 与领域内容直接对应。
    """
    # ── 从 IR 提取具体领域信息 ──────────────────────────────────────
    subtype  = ir_dict.get("operator_subtype", "")
    formula  = ir_dict.get("key_formula", "")
    goal     = ir_dict.get("learning_goal", "")

    # 双表征：读取两侧的具体名称
    rep_a = ir_dict.get("representation_a") or ir_dict.get("source_domain") or {}
    rep_b = ir_dict.get("representation_b") or ir_dict.get("target_domain") or {}
    name_a = (rep_a.get("name") or rep_a.get("label") or "原始空间") if isinstance(rep_a, dict) else str(rep_a)
    name_b = (rep_b.get("name") or rep_b.get("label") or "变换空间") if isinstance(rep_b, dict) else str(rep_b)

    # 参数列表
    params = ir_dict.get("parameters") or []
    param_names = [p.get("name", p) if isinstance(p, dict) else str(p) for p in params[:3]]
    param_str = "、".join(param_names) if param_names else "参数"

    # 极端情况
    normal = ir_dict.get("normal_case") or {}
    normal_name = (normal.get("name") or normal.get("label") or "正常情况") if isinstance(normal, dict) else str(normal)
    extremes = ir_dict.get("extreme_cases") or []
    extreme_names = [
        (e.get("name") or e.get("label") or f"极端{i+1}") if isinstance(e, dict) else str(e)
        for i, e in enumerate(extremes[:3])
    ]
    extreme_str = "、".join(extreme_names) if extreme_names else "极端情况"

    # 流程步骤
    steps = ir_dict.get("pipeline_steps") or ir_dict.get("components") or []
    step_names = [
        (s.get("name") or s.get("label") or f"步骤{i+1}") if isinstance(s, dict) else str(s)
        for i, s in enumerate(steps[:4])
    ]

    # 假设/约束
    alts = ir_dict.get("alternatives") or ir_dict.get("constraints") or []
    alt_names = [
        (a.get("name") or a.get("label") or f"替代{i+1}") if isinstance(a, dict) else str(a)
        for i, a in enumerate(alts[:3])
    ]

    # 视角
    views = ir_dict.get("views") or []
    view_names = [
        (v.get("name") or v.get("label") or f"视角{i+1}") if isinstance(v, dict) else str(v)
        for i, v in enumerate(views[:3])
    ]

    # 内外层结构
    inner = ir_dict.get("inner_structure") or {}
    outer = ir_dict.get("outer_structure") or {}
    inner_name = (inner.get("name") or inner.get("label") or "内层结构") if isinstance(inner, dict) else str(inner)
    outer_name = (outer.get("name") or outer.get("label") or "外层结构") if isinstance(outer, dict) else str(outer)

    # ── 按 pattern 生成 IR 感知的 sections ──────────────────────────
    if pattern == "dual_representation_view":
        return [
            {"label": f"① {name_a}", "focus": f"生成「{name_a}」的 SVG 可视化，数据点带 data-id，展示该表征下的数据形态和关键特征"},
            {"label": f"② {name_b}", "focus": f"生成「{name_b}」的 SVG 可视化，数据点带 data-id，与「{name_a}」数据一一对应"},
            {"label": "③ 联动探索", "focus": f"生成左右并排布局：「{name_a}」和「{name_b}」同屏显示，mouseover 联动高亮对应点，slider 控制变换参数实时更新"},
        ]

    elif pattern == "dynamic_parameter_lab":
        return [
            {"label": f"① {param_str} 探索", "focus": f"生成参数 {param_str} 的 slider 控件 + SVG 图表，slider 实时触发重绘，显示当前参数值"},
            {"label": "② 固定对比", "focus": f"生成「锁定当前值」按钮，锁定后可继续调整参数，SVG 叠加显示锁定曲线（灰色虚线）与当前曲线（彩色），直观对比差异"},
            {"label": "③ 边界发现", "focus": f"生成临界值探索：标注参数的有意义边界点（如 {formula} 中的特殊值），slider 到达边界时高亮标注并显示解释"},
        ]

    elif pattern == "extreme_case_simulator":
        return [
            {"label": f"① {normal_name}", "focus": f"生成「{normal_name}」的 SVG 散点图/曲线图，JS 真实生成数据，标注典型特征"},
            {"label": f"② {extreme_str}", "focus": f"生成极端情况切换按钮组（{extreme_str}），每种情况 SVG 有明显视觉差异，说明卡片解释为何极端"},
            {"label": "③ 连续过渡", "focus": f"生成 slider 从「{normal_name}」连续过渡到极端情况，SVG 实时演变，标注临界点和行为突变位置"},
        ]

    elif pattern == "invariant_detection_lab":
        return [
            {"label": "① 多实例观察", "focus": f"生成 6 个参数各异的实例卡片网格，每个卡片含 SVG 小图（JS 真实迭代计算）+ 参数标注，实例覆盖 {subtype} 的典型变化范围"},
            {"label": "② 变与不变", "focus": "生成「变化量 vs 不变量」对比面板：左列列出各实例中变化的属性，右列高亮在所有实例中保持不变的属性"},
            {"label": "③ 规律揭示", "focus": f"生成「揭示规律」按钮：点击后动画标注所有实例中的不变量，显示公式 {formula} 与不变量的对应关系"},
        ]

    elif pattern == "soft_hard_toggle":
        constraint_names = "、".join(alt_names) if alt_names else "各约束"
        return [
            {"label": "① 约束配置", "focus": f"生成约束 toggle 控件（{constraint_names}），hard=红色锁定，soft=黄色可调，每个约束附说明卡片"},
            {"label": "② 解空间", "focus": "生成 SVG 解空间图：坐标轴 + 各约束边界线 + 可行域绿色填充，toggle 切换后立即重绘，状态栏显示「可行解：存在/不存在」"},
            {"label": "③ 约束松弛", "focus": "生成约束强度连续 slider（0=完全软→1=完全硬），SVG 实时显示可行域面积变化，折线图记录面积随强度的变化曲线"},
        ]

    elif pattern == "hypothesis_swap_panel":
        orig = ir_dict.get("original_hypothesis") or ir_dict.get("base_case") or {}
        orig_name = (orig.get("name") or orig.get("label") or "原始假设") if isinstance(orig, dict) else "原始假设"
        alt_str = "、".join(alt_names) if alt_names else "替代假设"
        return [
            {"label": f"① {orig_name}", "focus": f"生成「{orig_name}」的蓝色卡片 + SVG 后果图（JS 真实计算），清晰展示该假设下的行为"},
            {"label": f"② 替代：{alt_str[:12]}", "focus": f"生成替代假设按钮组（{alt_str}），点击切换后 SVG 实时更新，每种假设有不同视觉特征"},
            {"label": "③ 差异对比", "focus": f"生成左右并排：「{orig_name}」vs 当前选中假设，差异部分红色高亮，卡片解释「假设改变导致了什么」"},
        ]

    elif pattern == "analogy_mapping_board":
        src_name = name_a if name_a != "原始空间" else (ir_dict.get("source_domain", {}) or {}).get("name", "源领域")
        tgt_name = name_b if name_b != "变换空间" else (ir_dict.get("target_domain", {}) or {}).get("name", "目标领域")
        return [
            {"label": f"① {src_name}", "focus": f"生成「{src_name}」的结构 SVG：节点代表核心概念，边代表关系，带文字标注，展示该领域的内在逻辑"},
            {"label": f"② {tgt_name}", "focus": f"生成「{tgt_name}」的结构 SVG：布局与「{src_name}」对称，节点对应同构概念，便于视觉对比"},
            {"label": "③ 映射连线", "focus": f"生成两列并排 + 连线动画：点击「{src_name}」的概念节点，动画连线到「{tgt_name}」对应节点，卡片解释映射关系"},
        ]

    elif pattern == "embedding_visualizer":
        return [
            {"label": f"① {inner_name}", "focus": f"生成「{inner_name}」的 SVG 可视化：展示其几何形状、代数结构或拓扑特性，标注关键属性"},
            {"label": f"② 嵌入到 {outer_name}", "focus": f"生成嵌入过程动画：「{inner_name}」逐步嵌入「{outer_name}」，slider 控制嵌入程度，SVG 实时演变"},
            {"label": "③ 保留与丢失", "focus": f"生成「{inner_name}」嵌入「{outer_name}」后的属性分析：绿色标注保留的性质，红色标注丢失的性质，卡片解释原因"},
        ]

    elif pattern == "reorderable_pipeline":
        step_str = "→".join(step_names[:4]) if step_names else "各步骤"
        return [
            {"label": "① 步骤详解", "focus": f"生成流程步骤卡片列表（{step_str}），点击每步展开详细说明 + SVG 示意图，展示该步骤的输入输出"},
            {"label": "② 顺序实验", "focus": f"生成步骤重排交互：按钮调换步骤顺序，SVG 展示不同顺序下的中间结果差异，标注哪些顺序会导致错误"},
            {"label": "③ 最优解析", "focus": f"生成「为什么是 {step_str} 这个顺序」的分析：各步骤依赖关系图 + 错误顺序的失败案例"},
        ]

    elif pattern in ("transform_view_switch", "multi_view_panel"):
        v1 = view_names[0] if len(view_names) > 0 else "视角一"
        v2 = view_names[1] if len(view_names) > 1 else "视角二"
        v3 = view_names[2] if len(view_names) > 2 else "综合"
        return [
            {"label": f"① {v1}", "focus": f"生成「{v1}」的完整 SVG 可视化，标注该视角下的核心特征和关键信息"},
            {"label": f"② {v2}", "focus": f"生成「{v2}」的完整 SVG 可视化，标注与「{v1}」的关键差异"},
            {"label": f"③ {v3}", "focus": f"生成视角切换动画：slider 从「{v1}」连续过渡到「{v2}」，数据点平滑移动，卡片总结各视角揭示的不同信息"},
        ]

    elif pattern == "example_generation_task":
        criteria = ir_dict.get("validation_criteria") or goal or "满足约束"
        return [
            {"label": "① 约束理解", "focus": f"生成约束条件卡片 + 合法/非法示例对比 SVG（各 2-3 个），JS 真实验证「{criteria}」"},
            {"label": "② 构造探索", "focus": f"生成交互式构造区：slider/input 调整参数，SVG 实时显示构造结果，绿色=满足约束，红色=违反约束"},
            {"label": "③ 边界挑战", "focus": f"生成「边界构造」挑战：生成刚好在约束边界上的例子，slider 微调时 SVG 动态显示从合法到非法的临界变化"},
        ]

    elif pattern == "parallel_structure_view":
        return [
            {"label": f"① {name_a} 结构", "focus": f"生成「{name_a}」的结构 SVG：节点、关系、层次清晰标注，展示其内在组织方式"},
            {"label": f"② {name_b} 结构", "focus": f"生成「{name_b}」的结构 SVG：与「{name_a}」布局对称，对应位置放置同构概念"},
            {"label": "③ 同构映射", "focus": f"生成映射连线动画：点击「{name_a}」的元素，高亮「{name_b}」中对应元素并画连线，卡片解释同构关系"},
        ]

    elif pattern == "drag_and_combine_workspace":
        components = ir_dict.get("components") or []
        comp_names = [
            (c.get("name") or c.get("label") or f"组件{i+1}") if isinstance(c, dict) else str(c)
            for i, c in enumerate(components[:4])
        ]
        comp_str = "、".join(comp_names) if comp_names else "核心组件"
        return [
            {"label": "概念图构建工作台", "focus": f"""生成完整的概念图构建工作台，必须在单个页面内使用 flexbox 横向布局（左中右三栏）：
- 左栏（250px）：分层概念库（输入/结构/算法/输出），包含{comp_str}等至少10个概念卡片，每个卡片显示图标、名称、类型、input/output类型
- 中栏（600px）：SVG 概念图画布（600×500），学生点击概念卡片添加节点，点击两个节点建立连接，实时检查兼容性（output_type匹配input_type），兼容→蓝色实线，不兼容→红色虚线+提示
- 右栏（320px）：验证按钮 + 实时可视化区（300×300 SVG），检查是否有完整路径（输入→输出），有则显示对应公式和实时可视化效果，无则提示缺失步骤
使用 <div style="display: flex; gap: 16px;"> 包裹三栏，禁止使用 Bootstrap row/col 或多个 tab"""},
        ]
    
    elif pattern in ("feature_toggle_interface",):
        features = ir_dict.get("features") or ir_dict.get("components") or []
        feat_names = [
            (f.get("name") or f.get("label") or f"特征{i+1}") if isinstance(f, dict) else str(f)
            for i, f in enumerate(features[:4])
        ]
        feat_str = "、".join(feat_names) if feat_names else "各特征"
        return [
            {"label": "① 特征选择", "focus": f"生成特征 toggle 开关（{feat_str}）+ 特征重要性条形图（JS 计算权重）"},
            {"label": "② 效果对比", "focus": f"生成 SVG：选中特征子集后实时更新分类边界/回归曲线，不同特征组合有明显视觉差异"},
            {"label": "③ 消融实验", "focus": f"生成逐个移除特征的折线图：x轴=移除的特征，y轴=性能指标，标注哪个特征最关键"},
        ]

    # ── 默认：用 IR 的 goal 和 formula 定制 focus ──────────────────
    goal_short = goal[:30] if goal else subtype
    formula_short = formula[:40] if formula else "核心公式"
    return [
        {"label": "① 直观建立", "focus": f"生成「{goal_short}」的 SVG 可视化：坐标轴、数据点、初始状态，JS 真实计算，不含控件"},
        {"label": "② 参数探索", "focus": f"生成 slider/button 控件，调整参数后 SVG 实时重绘，展示参数如何影响「{goal_short}」"},
        {"label": "③ 公式联动", "focus": f"生成公式 {formula_short} 的动态标注：参数变化时高亮公式中对应项，卡片解释每个符号的几何意义"},
    ]


# ─────────────────────────────────────────────────────────────────
# 主入口：占位符驱动的分段编译
# ─────────────────────────────────────────────────────────────────

def compile_ir_to_html_sectional(
    ir_dict: Dict[str, Any],
    output_path: str,
    llm_client: Optional[LLMClient] = None,
    api_base: Optional[str] = None,
    inject_chat_widget: bool = True,
    model: Optional[str] = None,
    core_sections: Optional[list] = None,
    progress_callback=None,
) -> str:
    """
    占位符驱动的分段 HTML 生成，支持 Core 多次调用。

    core_sections: Core 区块描述列表，每个元素：
      {"label": "① 圆变椭圆",  "focus": "只生成 SVD 圆变椭圆的 SVG+JS"}
      {"label": "② 三步分解",  "focus": "只生成三步分解动画"}
      ...
    不传则默认单个 Core（与旧行为兼容）。

    流程：
      1. 写骨架（含 tab 结构 + N 个 SECTION_CORE_i 占位符）→ 立即保存
      2. LLM 生成 Header → 替换 PH_HEADER → 立即保存
      3. 循环 N 次：LLM 生成 Core_i → 替换 SECTION_CORE_i → 立即保存
      4. 注入 chat widget → 立即保存

    任何步骤失败，已保存的内容不丢失。
    """
    from app.agents.v2_chat_widget import build_chat_widget, extract_widget_config

    if llm_client is None:
        llm_client = LLMClient(get_settings())
    settings = get_settings()
    _model = model or settings.html_model
    # 如果未传入api_base，则使用配置中的值
    _api_base = api_base if api_base is not None else settings.api_base_url
    pattern = ir_dict.get("interaction_pattern", "")

    # 当调用方未传入 core_sections 时，使用算子专属策略生成 section
    if core_sections is None:
        from app.agents.v2_operator_sections import get_operator_sections
        sections = get_operator_sections(ir_dict)
    else:
        sections = core_sections

    total_steps = 2 + len(sections) + 1  # header + N cores + widget

    # ── Step 1: 骨架 ──────────────────────────────────────────────
    print(f"  [Sectional] 1/{total_steps} 骨架 ({len(sections)} core sections)...", end=" ", flush=True)
    build_skeleton(ir_dict, output_path, core_sections=sections)
    print(f"OK")
    if progress_callback:
        progress_callback({"section": "skeleton", "step": 1, "total": total_steps, "label": f"骨架（{len(sections)}个区块）", "size": 0})

    # ── Step 2: Header ────────────────────────────────────────────
    print(f"  [Sectional] 2/{total_steps} Header (LLM)...", end=" ", flush=True)
    header_raw = _llm_call_with_timeout(
        lambda: llm_client.chat_completion(
            system_prompt=HEADER_SYSTEM,
            user_content=_header_prompt(ir_dict),
            model=_model,
            temperature=0.3,
            max_tokens=16384,
        ),
        label="Header",
    )
    if not header_raw:
        raise ValueError("Header LLM 返回空")
    fill_section(output_path, PH_HEADER, _clean(header_raw))
    print(f"OK {len(header_raw)}b")
    if progress_callback:
        progress_callback({"section": "header", "step": 2, "total": total_steps, "label": "标题区块", "size": len(header_raw)})
    time.sleep(_API_COOLDOWN)  # 限频延迟

    # ── Step 3..N+2: Core sections ────────────────────────────────
    from app.agents.v2_html_validator import validate_section_html

    for i, sec in enumerate(sections):
        label = sec.get("label", f"Core {i}")
        focus = sec.get("focus", "")
        step_num = i + 3
        tier = decide_animation_tier(ir_dict, i)
        print(f"  [Sectional] {step_num}/{total_steps} Core[{i}] '{label}' [{tier}] (LLM)...", end=" ", flush=True)

        # 在 user prompt 里注入本 section 的专项要求（含动画决策层级）
        user_prompt = _core_prompt(ir_dict, section_focus=focus, section_index=i, total_sections=len(sections))
        core_raw = _llm_call_with_timeout(
            lambda up=user_prompt: llm_client.chat_completion(
                system_prompt=CORE_SYSTEM,
                user_content=up,
                model=_model,
                temperature=0.3,
                max_tokens=16384,
            ),
            label=f"Core[{i}] {label}",
        )
        if not core_raw:
            raise ValueError(f"Core[{i}] LLM 返回空")

        # 后处理：验证并修复常见HTML/JS问题
        cleaned = _clean(core_raw)
        fixed_html, validation_summary = validate_section_html(cleaned, i, ir_dict)
        if validation_summary != "✅ 通过":
            print(f"\n    {validation_summary}")

        fill_section(output_path, ph_core(i), fixed_html)
        print(f"OK {len(core_raw)}b")
        if progress_callback:
            progress_callback({"section": f"core_{i}", "step": step_num, "total": total_steps, "label": label, "size": len(core_raw)})
        if i < len(sections) - 1:
            time.sleep(_API_COOLDOWN)  # 限频延迟（最后一个 section 后不需要）

    # ── Step N+3: Chat Widget ─────────────────────────────────────
    widget_config = extract_widget_config(ir_dict) if inject_chat_widget else None
    if widget_config:
        print(f"  [Sectional] {total_steps}/{total_steps} Chat widget...", end=" ", flush=True)
        widget_html = build_chat_widget(
            topic=widget_config["topic"],
            question=widget_config["question"],
            model_answer=widget_config["model_answer"],
            pattern=widget_config["pattern"],
            placeholder=widget_config["placeholder"],
            api_base=_api_base,
        )
        with open(output_path, "r", encoding="utf-8") as f:
            html = f.read()
        anchor = '<div id="chatAnchor"></div>'
        html = html.replace(anchor, f'{anchor}\n{widget_html}', 1)
        _write(output_path, html)
        print("OK")
        if progress_callback:
            progress_callback({"section": "widget", "step": total_steps, "total": total_steps, "label": "聊天组件", "size": 0})
    else:
        print(f"  [Sectional] {total_steps}/{total_steps} Chat widget: 跳过")

    with open(output_path, "r", encoding="utf-8") as f:
        return f.read()
