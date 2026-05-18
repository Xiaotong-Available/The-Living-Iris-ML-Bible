"""
DSL v2: HTML Compiler Agent（两阶段流水线）

Stage 1 - Content Compiler：
  IR dict → LLM → 内容骨架 HTML（含 viz-slot 占位符）
  专注：页面结构、文字内容、概念卡片、引导问题
  不负责：SVG 图表、复杂 JS 计算

Stage 2 - Viz Compiler（v2_viz_compiler.py）：
  扫描骨架 HTML 中的 viz-slot 占位符
  针对每个 slot 单独调用 LLM 生成精确 SVG+JS
  注入替换占位符

Stage 3 - Chat Widget 注入（v2_chat_widget.py）：
  追加到 </body> 前（现有逻辑不变）
"""

import json
import re
import sys
import os
from typing import Dict, Any, Optional

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings


# ── 每个 pattern 的编译 prompt ────────────────────────────────

PATTERN_COMPILE_PROMPTS: Dict[str, str] = {

    "dynamic_parameter_lab": """生成一个「动态参数实验室」HTML页面。
要求：
- 为每个 parameters 中的参数创建一个 range slider，显示实时数值
- 右侧/下方显示可视化区域（根据 visualization_type 决定：折线图用 SVG 路径，散点图用 SVG 圆点）
- 参数变化时实时更新可视化（JavaScript 事件监听）
- 若 show_formula=true，顶部显示公式（用 MathJax 或直接 Unicode）
- 若 show_delta=true，显示参数变化量 Δ
- 配色：深色背景 #1a1a2e，主色 #4fc3f7，滑块轨道 #37474f""",

    "extreme_case_simulator": """生成一个「极端情况模拟器」HTML页面。
核心要求（违反即为严重错误）：
- 主可视化区用 SVG 绘制散点图（模拟降维结果），数据由 JS 真实计算生成（不硬编码坐标）
- 按钮区列出 normal_case + 所有 extreme_cases，每个按钮点击后：
  1. 用 JS 重新计算该情况下的数据（改变分布、聚集度、噪声等参数）
  2. 清空并重绘 SVG（不能只改文字说明，图必须变化）
  3. 在图表下方显示 expected_behavior 文字
- 不同情况的数据特征必须有明显视觉差异（正常=均匀分布，邻域过小=碎片化，邻域过大=压缩成一团）
- 若 warn_on_boundary=true，极端情况按钮用橙色边框
- SVG 必须有坐标轴、网格线、数据点（circle），数据点颜色按簇着色
- 配色：深色背景，正常情况绿色数据点，极端情况橙色/红色数据点""",

    "hypothesis_swap_panel": """生成一个「假设替换面板」HTML页面。
要求：
- 顶部显示 original_assumption（原始假设），用蓝色卡片
- 下方列出 alternatives（替代假设）按钮
- 若 require_prediction_before_reveal=true：先让用户预测后果（文本输入），再点击"揭示"按钮
- 点击替代假设后显示 consequence，用对比布局（左：原始，右：替代）
- 若 highlight_differences=true，用高亮颜色标注差异部分
- 配色：深色背景，原始假设蓝色，替代假设紫色，后果橙色""",

    "soft_hard_toggle": """生成一个「软硬约束切换」HTML页面。
核心要求（违反即为严重错误）：
- 所有约束的 toggle 开关初始即可操作，禁止用 confirm()/alert() 对话框解锁
- hard=true 的约束：toggle 显示为锁定状态（红色，cursor:not-allowed），但仍然渲染，不隐藏
- hard=false 的约束：toggle 初始为"激活"状态，可点击切换开/关
- 右侧/下方用 SVG 绘制解空间可视化（坐标系 + 约束边界线 + 可行域填充）
- 每次切换 toggle 时，必须立即重绘 SVG：
  1. 激活的约束显示为实线边界（红色=硬，黄色=软）
  2. 关闭的约束边界消失
  3. 可行域（绿色半透明填充）根据剩余约束实时重新计算
  4. 顶部状态栏实时显示"可行解：存在/不存在"
- SVG 约束可视化：用直线/圆弧表示约束边界，用 clipPath 或多边形表示可行域
- 配色：硬约束红色 #f85149，软约束黄色 #d29922，可行域绿色 rgba(63,185,80,0.2)""",

    "invariant_detection_lab": """生成一个「不变量检测实验室」HTML页面。
要求：
- 展示所有 instances（实例），每个实例必须包含 SVG 可视化图表（折线图/散点图），不能只用文字描述
- SVG 图表数据必须用 JavaScript 真实计算（如梯度下降用 theta -= alpha * grad 迭代），不能用随机数或硬编码坐标
- 每个实例卡片：顶部 SVG 图表（高度 120px），下方显示关键参数（α值、迭代次数、终止损失）
- 实例卡片网格排列（3列），带彩色状态徽章（缓慢/震荡/收敛）
- 注意：此页面不需要生成文本输入框和提交按钮（AI对话widget会接管）
- 在 body 末尾留 id='chatAnchor' 的空 div
- 配色：深色背景 #0d1117，实例卡片 #161b22，缓慢=黄色，震荡=红色，收敛=绿色""",

    "rule_construction_prompt": """生成一个「规则构建提示」HTML页面。
要求：
- 顶部展示 concrete_examples（具体例子），每个例子用卡片展示，包含：公式/代码块 + 简短说明
- 若例子涉及数值变化（如参数更新），用内联 SVG 小图（宽200px，高80px）展示变化趋势
- 中间是引导提问区（prompt_template 文字），用蓝色左边框卡片突出显示
- 注意：不需要生成文本输入框和提交按钮（AI对话widget会接管），在 body 末尾留 id='chatAnchor' 的空 div
- 若 provide_scaffolding=true，提供折叠式"脚手架提示"按钮（点击展开）
- 配色：深色背景 #0d1117，例子卡片 #161b22，引导区蓝色左边框，脚手架 #21262d""",

    "feature_toggle_interface": """生成一个「特征开关界面」HTML页面。
要求：
- 列出所有 features，每个特征有一个 checkbox 开关
- 开关切换时，右侧预览区实时更新（show_effect=true）
- 提交后揭示哪些特征是 relevant=true 的（reveal_on_submit）
- 不相关特征被选中时给出温和提示（gentle_redirect）
- 布局：左侧特征列表，右侧效果预览
- 配色：深色背景，相关特征绿色，不相关特征灰色""",

    "example_generation_task": """生成一个「示例生成任务」HTML页面。
要求：
- 顶部显示 abstract_rule（抽象规则）和 constraints（约束条件）
- 中间是表单（根据 example_format.fields 生成对应输入框）
- 提交后验证是否满足 validation_criteria，给出通过/失败反馈
- 若 show_peer_examples=true，底部展示2-3个示范例子
- 若 allow_multiple=true，支持添加多个例子
- 配色：深色背景，规则区蓝色，表单区深灰，成功绿色""",

    "dual_representation_view": """生成一个「双表征视图」HTML页面。
核心要求（违反即为严重错误）：
- 左右两栏并排：左侧 representation_a（高维/符号表征），右侧 representation_b（低维/几何表征）
- 两侧必须用 SVG 自行绘制，不要用 viz-slot 占位符
- 数据点由 JS 生成（如 20-30 个随机点，带 id），两侧图表展示同一批点的不同表征
- 若 linked=true，实现真实联动：
  1. 每个 SVG 数据点加 data-id 属性
  2. mouseover 时：两侧对应点同时放大+变色（橙色），中间用 SVG line 连接（绝对定位覆盖层）
  3. mouseout 时恢复原状
- 若 allow_manipulation="both"，提供 slider 控制参数（如降维维度数/邻域大小）
  slider oninput 时：重新计算两侧数据并完整重绘两个 SVG
- 若 show_mapping_labels=true，在两侧图表间用小标签标注对应关系
- 配色：左侧蓝色数据点 #4fc3f7，右侧绿色数据点 #3fb950，高亮橙色 #d29922，连线紫色 #a371f7""",

    "transform_view_switch": """生成一个「变换视图切换」 HTML页面。
要求：
- 顶部有视图切换按钮（每个 view 一个按钮）
- 每个视图的图表用 viz-slot 占位符，不要自己写 SVG
- 切换时用 JS 控制 display:none/block 切换不同的 viz-container
- 若 show_invariants=true，在视图下方显示不变量列表
- 若 explain_transform=true，每个视图下方有变换说明文字
- viz-slot 直接放在视图 div 内，不要用 flex+center 包裹
- 配色：深色背景，当前视图蓝色高亮，不变量金色标注""",

    "multi_view_panel": """生成一个「多视角面板」HTML页面。
要求：
- 根据 layout（tabs/grid/carousel）布局 perspectives
- 每个视角显示 label 和 key_insight
- 若 allow_compare=true，提供"对比模式"按钮，并排显示两个视角
- 若 show_connections=true，视角间用箭头或连线标注关联
- 底部显示 synthesis_prompt，引导综合思考
- 配色：深色背景，各视角用不同颜色区分，综合区金色""",

    "expandable_structure_graph": """生成一个「可展开结构图」HTML页面。
要求：
- 用 SVG 或 div 树形结构渲染 root_node 及其 children
- 初始展开 initially_expanded 层，其余折叠
- 点击节点展开/折叠子节点（allow_expand/allow_collapse）
- 若 show_on_hover=true，悬停显示节点详情 tooltip
- 若 highlight_path=true，点击节点时高亮从根到该节点的路径
- 配色：深色背景，根节点主色，子节点渐变色，连线灰色""",

    "drag_and_combine_workspace": """生成一个「拖拽组合工作区」HTML页面。
要求：
- 左侧组件库（components 列表），右侧画布区
- 支持从组件库拖拽到画布（HTML5 drag API 或鼠标事件模拟）
- 若 validate_on_connect=true，连接时检查 compatible_with，不兼容显示红色警告
- 若 show_compatibility=true，拖拽时高亮可连接的目标
- 若 show_result_preview=true，组合后显示结果预览
- 配色：深色背景，组件库深灰，画布区更深，连接线蓝色""",

    "reorderable_pipeline": """生成一个「可重排管道」HTML页面。
要求：
- 显示所有 steps 为可拖拽卡片（HTML5 drag API）
- 每张卡片显示 label 和 description
- 若 show_step_details=true，点击卡片展开 hint
- 提交后与 correct_order 对比，若 highlight_first_error=true 高亮第一个错误位置
- 若 explain_order_rationale=true，显示正确顺序的理由
- 配色：深色背景，卡片深灰，拖拽中蓝色，正确绿色，错误红色""",

    "parallel_structure_view": """生成一个「平行结构视图」HTML页面。
要求：
- 左右两列分别显示 domain_a 和 domain_b 的 elements
- 学生用鼠标连线建立映射（allow_draw_mapping=true）
- 若 validate_on_connect=true，连接后与 isomorphism_map 对比
- 若 show_structural_property=true，显示两个领域共享的结构属性
- 正确映射绿色，错误映射红色，未映射灰色
- 配色：深色背景，领域A蓝色，领域B橙色，映射线紫色""",

    "analogy_mapping_board": """生成一个「类比映射板」HTML页面。
要求：
- 左侧显示 source_domain（已知领域）：problem + solution + structure
- 右侧显示 target_domain（新领域）：problem，solution 待填写
- 若 require_mapping_first=true，先完成结构映射才能填写解法
- 中间用箭头显示 structural_alignment（结构对齐）
- 若 show_source_solution=true，已知领域解法可见
- 配色：深色背景，已知领域蓝色，新领域橙色，映射箭头紫色""",

    "embedding_visualizer": """生成一个「结构嵌入可视化」HTML页面。
要求：
- 用同心圆或嵌套矩形显示 inner_structure 嵌入 outer_structure
- 若 show_embedding_map=true，用连线标注嵌入映射关系
- 若 highlight_preserved_properties=true，用绿色标注保留的属性
- 若 show_lost_properties=true，用灰色标注丢失的属性
- 若 allow_zoom=true，支持鼠标滚轮缩放
- 配色：深色背景，内层结构蓝色，外层结构深蓝，保留属性绿色""",
}


HTML_COMPILER_SYSTEM_PROMPT = """你是 DSL v2 的 HTML Compiler Agent，同时也是一位教育设计师。
你的任务：根据 IR 一次性生成完整、可直接在浏览器运行的 HTML 教学页面。

## 页面结构（必须按此顺序，每区都不可省略）

### 区域 1：学习者定向区

**① Hook 卡片**（蓝色左边框 4px solid #4fc3f7，背景 #0d2137）
- 大字（22px+）显示 IR 中的 learner_hook
- 小字显示 learning_goal（"学完本页，你将能够…"）

**② 三层概念简介**（深色卡片 #161b22，三个子区块）
- 「直觉」：用一个生活类比或具体场景解释"这是什么感觉"（1-2句）
- 「机制」：解释"它是怎么工作的"，包含关键步骤（2-3句）
- 「形式」：如果 key_formula 非空，用代码块（monospace）显示公式并逐项解释符号含义
- 三个子区块用不同左边框颜色区分：直觉=橙色 #d29922，机制=蓝色 #4fc3f7，形式=绿色 #3fb950

**③ 学习路径标签行**
- 左：「需要先了解」+ prerequisite 标签（灰色 #21262d）
- 右：「学完后探索」+ next_step 标签（蓝色 #0d2137，文字 #4fc3f7，带 →）

### 区域 2：预测引导区（必须有，这是认知科学的核心）

在主交互区之前，放一个「先猜一猜」卡片（背景 #1a1f2a，边框 #4fc3f7 虚线）：
- 根据当前 interaction_pattern 提出 1 个具体的预测问题
  - extreme_case_simulator：「你猜，如果邻域参数 k 变得极小，降维结果会怎样？」
  - dynamic_parameter_lab：「在你调整参数之前，先猜猜：增大这个值，曲线会变陡还是变平？」
  - soft_hard_toggle：「如果我们放松所有约束，解空间会变大还是变小？」
  - dual_representation_view：「同一个数据点，在高维空间和低维空间的位置关系是什么？」
  - 其他 pattern：根据内容提出一个合理的预测问题
- 提供 2-3 个单选按钮（radio button）供学习者选择预测答案
- 一个「开始探索」按钮，点击后：隐藏预测区，显示主交互区，并在交互区顶部显示"你的预测：XXX"

### 区域 3：主交互区（初始隐藏，点击「开始探索」后显示）

根据 interaction_pattern 和 Pattern 编译规范生成交互内容。

**交互的黄金法则（违反任何一条都是严重错误）：**
1. 所有控件（slider/button/toggle）初始状态必须可操作，禁止用 confirm() 对话框解锁功能
2. 每次交互（点击/拖拽/滑动）必须立即更新 SVG 图表——不能只改文字，图必须变
3. SVG 数据必须用 JS 真实计算（迭代、模拟、变换），禁止硬编码坐标点
4. 按钮切换时，用 JS 控制 display:none/block 并重新渲染图表数据
5. 交互后在图表旁边显示「观察到了什么？」的引导文字（对应预测区的问题）

### 区域 4：页面底部导航区

- 标题「下一步探索」
- 为 next_step 中每个条目生成一个导航卡片（样式：#161b22 背景，hover 时右移 5px）
- 导航卡片点击时 console.log 即可（真实路由由外部系统处理）

## 技术规范

**SVG 规范：**
- 必须写 width="100%" viewBox="0 0 W H"
- 禁止用 display:flex + align-items:center 包裹 SVG（导致高度塌陷）
- SVG 容器：width:100%; overflow:hidden;

**JS 规范：**
- 所有 slider 绑定 oninput，事件函数必须重新计算并更新 SVG DOM
- 禁止使用 alert()、confirm()、prompt() 对话框
- 联动图表：每个数据点加 data-id，用 mouseover 跨图高亮

**Widget 集成：**
- 问答类 pattern 不要生成 textarea 和提交按钮（widget 自动注入）
- </body> 前保留 <div id="chatAnchor"></div>

## 设计规范
- 背景：#0d1117，文字：#e6edf3，主色：#4fc3f7
- 卡片：#161b22，边框：#30363d
- 成功：#3fb950，警告：#d29922，错误：#f85149
- 字体：system-ui；圆角：8px；内边距：16-20px
- 预测区虚线边框：border: 1px dashed #4fc3f7

## 输出格式
直接输出 HTML，不要解释文字，不要 markdown 代码块标记。
"""


def _clean_html(html: str) -> str:
    """清理 LLM 输出中可能的 markdown 包裹"""
    html = html.strip()
    if html.startswith("```"):
        html = re.sub(r"^```(?:html)?\s*", "", html)
        html = re.sub(r"\s*```$", "", html)
    return html


def compile_ir_to_html(
    ir_dict: Dict[str, Any],
    llm_client: Optional[LLMClient] = None,
    api_base: str = "http://localhost:8000",
    inject_chat_widget: bool = True,
    use_viz_compiler: bool = False,  # 保留参数兼容旧调用，但不再使用
) -> str:
    """
    一次性生成完整 HTML 页面（含 SVG+JS 交互），然后注入 chat widget。

    LLM 在单次调用中同时生成：页面结构、CSS、SVG 图表、JS 交互逻辑。
    这样 slider/button 的事件处理函数与 SVG DOM 在同一上下文中，交互必然有效。
    """
    from app.agents.v2_chat_widget import build_chat_widget, extract_widget_config

    if llm_client is None:
        llm_client = LLMClient(get_settings())

    pattern = ir_dict.get("interaction_pattern", "")
    pattern_prompt = PATTERN_COMPILE_PROMPTS.get(pattern, "生成一个教学交互 HTML 页面。")
    settings = get_settings()
    model = settings.html_model

    # 问答类 pattern：告知 LLM 不要生成静态反馈区
    widget_config = extract_widget_config(ir_dict) if inject_chat_widget else None
    widget_note = ""
    if widget_config:
        widget_note = (
            "\n\n## 重要提示\n"
            "此页面将自动注入流式 AI 对话 widget 替代静态反馈。\n"
            "因此：\n"
            "- 不要生成 submitAnswer / submitHypothesis 等提交按钮和静态反馈区\n"
            "- 不要生成 textarea 输入框（widget 自带）\n"
            "- 保留内容展示区（实例卡片、例子列表、引导提问文字等）\n"
            "- 在 <body> 末尾留一个 id='chatAnchor' 的空 div 作为 widget 挂载点"
        )

    user_content = f"""## 编译任务
interaction_pattern: {pattern}
operator_subtype: {ir_dict.get('operator_subtype', '')}
execution_mode: {ir_dict.get('execution_mode', '')}
agency_ratio: {ir_dict.get('agency_ratio', '')}

## Pattern 编译规范
{pattern_prompt}{widget_note}

## IR 数据（JSON）
{json.dumps(ir_dict, ensure_ascii=False, indent=2)}

请根据以上 IR 数据生成完整 HTML 页面，包含所有 SVG 图表和 JS 交互逻辑。
"""

    print(f"  [HTML] Compiling ({pattern})...", end=" ", flush=True)
    html = llm_client.chat_completion(
        system_prompt=HTML_COMPILER_SYSTEM_PROMPT,
        user_content=user_content,
        model=model,
        temperature=0.2,
    )

    if not html:
        raise ValueError(f"LLM 返回空内容 (pattern={pattern})")

    html = _clean_html(html)
    print(f"OK {len(html)}b")

    # ── 后处理：修复 SVG 宽度 ──────────────────────────────────
    # 防止 LLM 遗漏 width="100%"
    html = re.sub(r'(<svg)\s+(viewBox=)', r'\1 width="100%" \2', html)

    # ── Chat Widget 注入 ───────────────────────────────────────
    if widget_config and inject_chat_widget:
        widget_html = build_chat_widget(
            topic=widget_config["topic"],
            question=widget_config["question"],
            model_answer=widget_config["model_answer"],
            pattern=widget_config["pattern"],
            placeholder=widget_config["placeholder"],
            api_base=api_base,
        )
        if "</body>" in html:
            html = html.replace(
                "</body>",
                f'<div id="chatAnchor" style="max-width:900px;margin:0 auto 40px;padding:0 20px;">'
                f'{widget_html}</div>\n</body>',
                1,
            )
        else:
            html += f'\n<div id="chatAnchor">{widget_html}</div>'

    return html


def content_compile(
    ir_dict: Dict[str, Any],
    llm_client: Optional[LLMClient] = None,
) -> str:
    """向后兼容接口：直接调用 compile_ir_to_html（不注入 widget）"""
    return compile_ir_to_html(ir_dict, llm_client, inject_chat_widget=False)
