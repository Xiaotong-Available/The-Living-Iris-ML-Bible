# EduFlow HTML 生成质量优化方案

> **诊断日期**: 2026-05-14  
> **当前成功率估算**: IR生成 ~95%，HTML生成质量不稳定（约 60-75%）  
> **优化目标**: 将 HTML 生成可用率提升至 90%+

---

## 🔍 问题诊断

### 核心架构分析

**当前流程**:
```
前端请求 → Planner → IR Generator (v2) → HTML Compiler → 返回HTML
           ↓          ↓                      ↓
        节点规划    生成中间表示          一次性生成完整HTML
                    (3次重试)              (无重试，无验证)
```

**已发现的系统性问题**:

#### 1. **HTML 生成缺乏质量保障机制**
- ✅ IR Generator 有 3 次智能重试 + 5 层 JSON 提取
- ❌ HTML Compiler **无重试机制**，生成失败直接返回错误
- ❌ **未集成质量检查器**（`HTMLQualityChecker` 存在但未使用）
- ❌ 没有生成后的自动验证流程

**影响**: 即使 IR 完美，HTML 生成中的任何小错误都会导致整个页面不可用。

---

#### 2. **一次性生成策略的固有风险**
当前 `compile_ir_to_html()` 要求 LLM 一次性输出:
- 完整的 HTML 结构（4 个区域）
- 所有 CSS 样式
- 所有 SVG 图表（可能多个）
- 完整的 JS 交互逻辑

**问题清单**:
```python
# @v2_html_compiler.py:241-246
# 交互的黄金法则（违反任何一条都是严重错误）：
# 1. 所有控件（slider/button/toggle）初始状态必须可操作
# 2. 每次交互必须立即更新 SVG 图表——不能只改文字
# 3. SVG 数据必须用 JS 真实计算
# 4. 按钮切换时，用 JS 控制 display:none/block 并重新渲染
# 5. 交互后在图表旁边显示「观察到了什么？」的引导文字
```

**现实情况**: LLM 在长输出中容易:
- 忘记绑定事件监听器（`oninput` 缺失）
- 硬编码 SVG 坐标（违反规则3）
- 遗漏 `display:none/block` 切换逻辑
- 生成的 JS 函数引用了不存在的 DOM 元素

**根本原因**: 提示词再详细，LLM 也无法保证在单次 8K-16K token 输出中完美遵守所有规则。

---

#### 3. **复杂 Pattern 的成功率更低**

**简单 Pattern（成功率 ~85%）**:
- `static_content`: 纯展示，无交互
- `classify_and_feedback`: 简单选择题

**复杂 Pattern（成功率 ~50-60%）**:
- `dual_representation_view`: 需要双 SVG + 联动高亮
- `soft_hard_toggle`: 需要动态计算可行域 + SVG 重绘
- `drag_and_combine_workspace`: 需要拖拽 API + 兼容性验证

**数据支持**（来自 `ir_robustness_improvements.md`）:
> 测试用例2：复杂Pattern（易截断）
> 算子: drag_and_combine_workspace
> Pattern: 需要多个components + target_structure
> 预期: max_tokens=16384足够容纳
> 结果: ✅ 第1次生成成功，**未触发重试**（IR层面）

**问题**: IR 层面成功 ≠ HTML 层面可用。HTML 生成是更复杂的任务。

---

#### 4. **提示词设计的矛盾**

**`HTML_COMPILER_SYSTEM_PROMPT` 的困境**:

```markdown
## 页面结构（必须按此顺序，每区都不可省略）
### 区域 1：学习者定向区
  - Hook 卡片
  - 三层概念简介
  - 学习路径标签行
### 区域 2：预测引导区（必须有）
### 区域 3：主交互区
### 区域 4：页面底部导航区
```

**+ 15 个 Pattern-specific prompts（每个 200-500 字）**

**问题分析**:
1. **认知负荷过高**: LLM 需要同时记住通用规范 + 特定 Pattern 要求
2. **规则冲突**: "不要用 viz-slot"（dual_representation_view）vs "用 viz-slot"（transform_view_switch）
3. **无优先级**: 哪些是"严重错误"（必须遵守）vs "建议"（可灵活）？

---

#### 5. **缺少错误恢复路径**

当前代码:
```python
# @v2_html_compiler.py:351-352
if not html:
    raise ValueError(f"LLM 返回空内容 (pattern={pattern})")

html = _clean_html(html)
print(f"OK {len(html)}b")
# 直接返回，无验证！
```

**缺失的环节**:
- ❌ 没有解析 HTML 检查基本结构
- ❌ 没有提取 `<script>` 检查 JS 语法
- ❌ 没有检查是否包含必需的交互元素
- ❌ 生成失败时没有降级策略（如使用模板）

---

## 🎯 优化方案（分阶段实施）

### **阶段 1：快速修复（1-2 天）- 立即提升至 80%**

#### 1.1 集成质量检查器 + 自动重试

**位置**: `@v2_html_compiler.py:compile_ir_to_html()`

**实现**:
```python
def compile_ir_to_html(
    ir_dict: Dict[str, Any],
    llm_client: Optional[LLMClient] = None,
    api_base: str = "http://localhost:8000",
    inject_chat_widget: bool = True,
    max_retries: int = 3,  # 新增参数
) -> str:
    """
    一次性生成完整 HTML 页面，带质量检查和重试机制。
    """
    from app.agents.quality_checker import HTMLQualityChecker
    from app.agents.v2_chat_widget import build_chat_widget, extract_widget_config

    if llm_client is None:
        llm_client = LLMClient(get_settings())
    
    # 构建提示词（省略原有代码）...
    
    quality_checker = HTMLQualityChecker()
    
    # 🔧 新增：重试循环
    for attempt in range(max_retries):
        print(f"  [HTML] Compiling ({pattern}) attempt {attempt+1}/{max_retries}...", end=" ", flush=True)
        
        html = llm_client.chat_completion(
            system_prompt=HTML_COMPILER_SYSTEM_PROMPT,
            user_content=user_content,
            model=model,
            temperature=0.2,
        )
        
        if not html:
            print(f"❌ Empty")
            continue
        
        html = _clean_html(html)
        
        # 🔧 新增：质量检查
        try:
            # 构造一个临时 EduFlowNode 用于验证
            temp_node = _ir_to_temp_node(ir_dict)
            check_result = quality_checker.check_html(html, temp_node)
            
            if check_result.passed:
                print(f"✅ OK {len(html)}b (score: {check_result.score:.0f}/100)")
                break  # 质量检查通过，跳出重试循环
            else:
                print(f"⚠️ Quality issues (score: {check_result.score:.0f}/100)")
                # 打印关键问题
                for issue in check_result.issues[:2]:
                    print(f"    {issue}")
                
                # 最后一次尝试也失败，返回带警告的 HTML
                if attempt == max_retries - 1:
                    print(f"  ⚠️ Max retries reached, returning with issues")
                    break
                
                # 🔧 构建重试提示（基于质量检查反馈）
                retry_hints = "\n".join([
                    "【上次生成的质量问题】：",
                    *check_result.issues[:3],
                    "【本次请务必修复以上问题】"
                ])
                user_content = f"{retry_hints}\n\n{user_content}"
        
        except Exception as e:
            print(f"⚠️ Quality check error: {e}")
            # 质量检查出错，继续使用该 HTML（向后兼容）
            break
    
    # 后处理和 Widget 注入（原有代码）...
    
    return html


def _ir_to_temp_node(ir_dict: Dict[str, Any]) -> EduFlowNode:
    """从 IR 构造临时 EduFlowNode 用于质量检查"""
    from app.models import EduFlowNode, NodeType
    
    operator = ir_dict.get("operator_subtype", "encoding_shift")
    # 映射到 node_type（简化版）
    node_type_map = {
        "analogical_transfer": "intro",
        "encoding_shift": "concept_explain",
        "instantiation": "example_walkthrough",
        # ...补充其他映射
    }
    node_type = node_type_map.get(operator, "concept_explain")
    
    return EduFlowNode(
        node_id="temp",
        node_type=NodeType(node_type),
        title=ir_dict.get("learner_hook", "临时节点")[:30],
        knowledge_point="临时验证",
        # ...其他必需字段用默认值
    )
```

**效果**:
- ✅ 自动检测常见问题（缺失交互、JS错误、CSS重复）
- ✅ 最多重试 3 次，每次根据质量反馈调整
- ✅ 即使最终失败，也返回带警告的最佳版本

---

#### 1.2 修复 Pattern-specific prompts 的关键漏洞

**问题 Pattern 1: `soft_hard_toggle`**

当前提示词要求:
> hard=true 的约束：toggle 显示为锁定状态（红色，cursor:not-allowed），但仍然渲染，不隐藏

**LLM 常见错误**:
```html
<!-- ❌ 错误：用 disabled 属性 -->
<input type="checkbox" id="c1" disabled>

<!-- ❌ 错误：用 confirm() 对话框 -->
<script>
toggle.onclick = () => {
  if (isHard && !confirm("确定要修改硬约束吗？")) return;
}
</script>
```

**优化提示词**:
```python
"soft_hard_toggle": """生成一个「软硬约束切换」HTML页面。
核心要求（违反即为严重错误）：
- ❌ 禁止使用 disabled 属性、confirm()/alert() 对话框
- ✅ hard=true 的约束：用 CSS 样式模拟锁定外观
  ```css
  .toggle.hard {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;  /* 阻止点击 */
  }
  ```
- ✅ 所有 toggle 在 HTML 中渲染，初始可见
- ✅ 每次切换时，必须立即调用 updateFeasibleRegion() 重绘 SVG

【完整代码示例】：
```html
<div class="constraint-list">
  <div class="constraint-item">
    <span class="constraint-label">x + y ≤ 10 (硬约束)</span>
    <div class="toggle hard" data-constraint="c1">
      <div class="toggle-track"></div>
      <div class="toggle-thumb"></div>
    </div>
  </div>
</div>
<svg id="solutionSpace" width="100%" viewBox="0 0 400 400">
  <!-- 坐标轴 -->
  <line x1="40" y1="360" x2="380" y2="360" stroke="#30363d" />
  <line x1="40" y1="360" x2="40" y2="40" stroke="#30363d" />
  <!-- 约束边界（动态） -->
  <g id="constraintLines"></g>
  <!-- 可行域（动态） -->
  <path id="feasibleRegion" d="" fill="rgba(63,185,80,0.2)" />
</svg>

<script>
const constraints = [
  {id: 'c1', hard: true, active: true, line: (x) => 10 - x},  // x+y≤10
  {id: 'c2', hard: false, active: true, line: (x) => x - 2},   // y≥x-2
];

document.querySelectorAll('.toggle').forEach(toggle => {
  const cid = toggle.dataset.constraint;
  const constraint = constraints.find(c => c.id === cid);
  
  // 硬约束不可点击（已通过 CSS pointer-events: none 阻止）
  if (constraint.hard) return;
  
  toggle.onclick = () => {
    constraint.active = !constraint.active;
    toggle.classList.toggle('active', constraint.active);
    updateFeasibleRegion();  // 立即重绘
  };
});

function updateFeasibleRegion() {
  const activeConstraints = constraints.filter(c => c.active);
  // 计算可行域多边形顶点（具体算法省略）
  const vertices = computeFeasibleVertices(activeConstraints);
  
  // 清空并重绘约束线
  const linesGroup = document.getElementById('constraintLines');
  linesGroup.innerHTML = '';
  activeConstraints.forEach(c => {
    const color = c.hard ? '#f85149' : '#d29922';
    // 绘制约束边界线（省略具体代码）
  });
  
  // 更新可行域路径
  const path = document.getElementById('feasibleRegion');
  if (vertices.length > 0) {
    path.setAttribute('d', `M ${vertices.map(v => `${v.x},${v.y}`).join(' L ')} Z`);
  } else {
    path.setAttribute('d', '');  // 无可行解
  }
}
</script>
```

【严格检查】：
- [ ] 是否有任何 disabled 属性？（❌ 不允许）
- [ ] 是否有 confirm()/alert() 调用？（❌ 不允许）
- [ ] 硬约束的 toggle 是否有 .hard 类名？（✅ 必须）
- [ ] 是否定义了 updateFeasibleRegion() 函数？（✅ 必须）
- [ ] 切换 toggle 时是否调用了 updateFeasibleRegion()？（✅ 必须）
""",
```

**同样优化其他高频出错的 Pattern**:
- `dual_representation_view`: 添加完整联动代码示例
- `extreme_case_simulator`: 强调数据必须真实计算，给出具体公式
- `invariant_detection_lab`: 明确"不要生成文本输入框"

---

#### 1.3 增强提示词的层次结构

**当前问题**: `HTML_COMPILER_SYSTEM_PROMPT` 是一个扁平的长文本。

**优化策略**: 使用 Markdown 层级 + 优先级标记

```python
HTML_COMPILER_SYSTEM_PROMPT = """你是 DSL v2 的 HTML Compiler Agent。

## 🚨 严重错误（违反任何一条都会被拒绝）

1. **禁止使用 alert()/confirm()/prompt() 对话框**
2. **所有 SVG 数据必须用 JS 计算，禁止硬编码坐标**
3. **slider/button 的 oninput/onclick 必须绑定到真实函数**
4. **交互必须立即更新图表，不能只改文字**

如果你生成的 HTML 违反以上任何一条，将被自动拒绝并要求重新生成。

---

## ✅ 必需区域（缺一不可）

### 区域 1：学习者定向区
【目的】：回答"这是什么、为什么学、我能学到什么"
【内容】：
- Hook 卡片（蓝色左边框，显示 learner_hook）
- 三层概念简介（直觉、机制、形式）
- 学习路径标签

### 区域 2：预测引导区
【目的】：激活学习者的先验知识（认知科学核心）
【内容】：
- 提出一个具体的预测问题（根据 interaction_pattern 定制）
- 2-3 个单选按钮
- "开始探索"按钮（点击后显示主交互区）

### 区域 3：主交互区
【目的】：让学习者操作变量、观察结果、验证预测
【内容】：根据 Pattern编译规范生成（见下方各 pattern 详细要求）

### 区域 4：导航区
【目的】：引导后续学习
【内容】：next_step 导航卡片

---

## 📐 技术规范（必须遵守）

### SVG 规范
```html
<svg width="100%" viewBox="0 0 800 400">...</svg>
```
- ❌ 禁止：display:flex + align-items:center 包裹 SVG
- ✅ 必须：SVG 容器用 width:100%; overflow:hidden;

### JS 规范
- ✅ 所有事件监听器必须定义对应函数
- ✅ 数据计算必须写在 <script> 中，不要用 eval()
- ❌ 禁止引用不存在的 DOM 元素

---

## 🎨 设计规范（建议遵守）
- 背景：#0d1117
- 主色：#4fc3f7
- 成功：#3fb950，警告：#d29922，错误：#f85149
- 圆角：8px，内边距：16-20px

---

## 输出格式
直接输出 HTML，不要解释，不要 markdown 代码块标记。
"""
```

**关键改进**:
1. 用 🚨/✅/📐/🎨 emoji 区分优先级
2. 严重错误 → 必需区域 → 技术规范 → 设计规范（递减的严格性）
3. 每个要求都有【目的】说明，帮助 LLM 理解而非死记

---

### **阶段 2：结构化改进（3-5 天）- 提升至 90%**

#### 2.1 实现两阶段生成（骨架 → 细节）

**核心思想**: 先生成结构，再填充交互。

**新流程**:
```
IR → Stage1: 骨架生成 → Stage2: 交互填充 → 质量检查 → 返回
      ↓                    ↓
   HTML 结构 + 占位符    注入 SVG + JS
```

**Stage 1 Prompt**（简化，专注结构）:
```python
SKELETON_PROMPT = """生成 HTML 页面骨架，包含：
1. 完整的 4 个区域（学习者定向、预测引导、主交互、导航）
2. 所有文字内容（从 IR 中提取）
3. 交互区域用占位符标记，如：
   <div id="interactionContainer">
     <!-- INTERACTION_PLACEHOLDER: {pattern} -->
   </div>

不要生成 SVG 和 JS，只生成 HTML 结构和 CSS。
"""
```

**Stage 2 Prompt**（专注交互）:
```python
INTERACTION_PROMPT = """为以下占位符生成交互内容：
Pattern: {pattern}
IR Data: {ir_dict}

生成内容：
1. 完整的 SVG 图表（带坐标轴、数据点）
2. 控件（slider/button）的 HTML
3. 完整的 <script> 块（包含事件处理函数）

要求：
- SVG 数据必须用 JS 真实计算
- 事件监听器必须立即更新图表
"""
```

**实现**:
```python
def compile_ir_to_html_staged(ir_dict, llm_client):
    # Stage 1: 生成骨架
    skeleton = llm_client.chat_completion(
        system_prompt=SKELETON_PROMPT,
        user_content=build_skeleton_prompt(ir_dict),
        temperature=0.1,  # 更低的温度，保证结构稳定
    )
    
    # Stage 2: 填充交互
    pattern = ir_dict.get("interaction_pattern")
    interaction_html = llm_client.chat_completion(
        system_prompt=INTERACTION_PROMPT.format(pattern=pattern),
        user_content=json.dumps(ir_dict, ensure_ascii=False),
        temperature=0.3,
    )
    
    # 合并
    final_html = skeleton.replace(
        f"<!-- INTERACTION_PLACEHOLDER: {pattern} -->",
        interaction_html
    )
    
    return final_html
```

**优势**:
- ✅ Stage 1 专注结构，成功率 ~95%
- ✅ Stage 2 专注交互，可独立重试
- ✅ 降低单次生成的复杂度

---

#### 2.2 构建交互模板库（Pattern Templates）

**问题**: 每次从零生成 SVG + JS，容易出错。

**解决方案**: 为常用 Pattern 提供可填充的模板。

**示例 - parameter_sweep 模板**:
```python
PARAMETER_SWEEP_TEMPLATE = """
<div class="parameter-lab">
  {{#parameters}}
  <div class="param-control">
    <label>{{label}}</label>
    <input type="range" id="{{name}}" 
           min="{{range.0}}" max="{{range.1}}" 
           step="{{step}}" value="{{default}}"
           oninput="updateVisualization()">
    <span id="{{name}}_value">{{default}}</span>
  </div>
  {{/parameters}}
  
  <svg id="viz" width="100%" viewBox="0 0 800 400">
    <g id="chart"></g>
  </svg>
</div>

<script>
const params = {
  {{#parameters}}
  {{name}}: {{default}},
  {{/parameters}}
};

function updateVisualization() {
  // 1. 更新参数值
  {{#parameters}}
  params.{{name}} = parseFloat(document.getElementById('{{name}}').value);
  document.getElementById('{{name}}_value').textContent = params.{{name}}.toFixed(2);
  {{/parameters}}
  
  // 2. 重新计算数据
  const data = computeData(params);  // TODO: 由 LLM 填充
  
  // 3. 重绘图表
  const chart = document.getElementById('chart');
  chart.innerHTML = '';
  // TODO: 由 LLM 填充绘图逻辑
}

function computeData(p) {
  // TODO: 由 LLM 根据 topic 填充计算逻辑
  // 示例：f(x) = p.a * x^2 + p.b * x + p.c
  return Array.from({length: 100}, (_, i) => {
    const x = i / 10 - 5;
    const y = /* TODO */;
    return {x, y};
  });
}

updateVisualization();  // 初始渲染
</script>
"""
```

**使用流程**:
1. 根据 `interaction_pattern` 选择模板
2. LLM 只需填充 `computeData()` 和绘图逻辑
3. 其他部分（控件、事件绑定）由模板保证

**效果**:
- ✅ 减少 70% 的代码生成量
- ✅ 保证核心框架正确
- ✅ LLM 专注于算法逻辑

---

#### 2.3 增强质量检查器

**当前 `HTMLQualityChecker` 的局限**:
- 只检查静态特征（是否有 `<button>`、`draggable="true"`）
- 无法检测运行时错误（JS 函数未定义、事件未绑定）

**新增检查项**:

```python
class HTMLQualityChecker:
    def __init__(self):
        self.checks = {
            # 现有检查...
            "js_syntax": self._check_js_syntax,  # 新增
            "event_bindings": self._check_event_bindings,  # 新增
            "svg_completeness": self._check_svg_completeness,  # 新增
        }
    
    def _check_js_syntax(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查 JS 语法错误"""
        import re
        messages = []
        
        # 提取所有 <script> 块
        script_blocks = re.findall(r'<script[^>]*>(.*?)</script>', html, re.DOTALL)
        
        for i, script in enumerate(script_blocks):
            # 检查常见语法错误
            if 'function(' in script or 'function (' in script:
                # 正常函数定义
                pass
            elif '=>' in script:
                # 箭头函数
                pass
            else:
                # 检查是否有未闭合的括号
                if script.count('(') != script.count(')'):
                    messages.append(f"❌ Script {i+1}: 括号未闭合")
                if script.count('{') != script.count('}'):
                    messages.append(f"❌ Script {i+1}: 大括号未闭合")
            
            # 检查是否有未定义的函数调用
            # 提取所有函数调用
            calls = re.findall(r'(\w+)\s*\(', script)
            # 提取所有函数定义
            defs = re.findall(r'function\s+(\w+)\s*\(', script)
            defs += re.findall(r'const\s+(\w+)\s*=\s*\(', script)
            
            # 内置函数白名单
            builtins = {'console', 'alert', 'document', 'parseFloat', 'parseInt', 
                        'Array', 'Math', 'Object', 'setTimeout', 'setInterval'}
            
            for call in calls:
                if call not in defs and call not in builtins:
                    messages.append(f"⚠️ Script {i+1}: 调用了未定义的函数 '{call}'")
        
        passed = len(messages) == 0
        return passed, messages
    
    def _check_event_bindings(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查事件绑定是否完整"""
        import re
        messages = []
        
        # 提取所有 oninput/onclick 引用的函数名
        events = re.findall(r'on(?:input|click|change)=["\'](\w+)\([^)]*\)', html)
        
        # 检查这些函数是否在 <script> 中定义
        script_content = '\n'.join(re.findall(r'<script[^>]*>(.*?)</script>', html, re.DOTALL))
        
        for func_name in set(events):
            if f'function {func_name}' not in script_content and \
               f'const {func_name}' not in script_content and \
               f'let {func_name}' not in script_content:
                messages.append(f"❌ 事件处理函数 '{func_name}' 未定义")
        
        passed = len(messages) == 0
        return passed, messages
    
    def _check_svg_completeness(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查 SVG 是否完整"""
        import re
        messages = []
        
        # 检查是否有 SVG
        if '<svg' not in html:
            messages.append("⚠️ 未找到 SVG 元素")
            return False, messages
        
        # 提取所有 SVG 块
        svgs = re.findall(r'<svg[^>]*>(.*?)</svg>', html, re.DOTALL)
        
        for i, svg in enumerate(svgs):
            # 检查是否有 width/viewBox
            if 'viewBox=' not in html[html.find(f'<svg'):html.find(f'<svg') + 200]:
                messages.append(f"⚠️ SVG {i+1}: 缺少 viewBox 属性")
            
            # 检查是否有实际内容（不只是空 g 标签）
            content_tags = re.findall(r'<(circle|rect|path|line|polygon|text)', svg)
            if len(content_tags) == 0:
                messages.append(f"❌ SVG {i+1}: 没有实际图形元素")
        
        passed = len(messages) == 0
        return passed, messages
```

---

### **阶段 3：智能化提升（1-2 周）- 提升至 95%+**

#### 3.1 基于学情的动态复杂度调整

**核心思想**: 学生水平低时，使用更简单的 Pattern。

**实现**:
```python
def select_pattern_by_learner_level(
    operator_subtype: str,
    learner_profile: LearnerProfile,
    context: Dict[str, Any],
) -> str:
    """根据学情动态选择 interaction_pattern"""
    
    base_pattern = OPERATOR_TO_PATTERN[operator_subtype][0]  # 默认 pattern
    
    # 如果学习者是初学者，降级到更简单的 pattern
    if learner_profile.difficulty in ("high_school", "beginner"):
        simple_mappings = {
            "dual_representation_view": "transform_view_switch",  # 从双表征降级到单视图切换
            "drag_and_combine_workspace": "reorderable_pipeline",  # 从自由拖拽降级到固定排序
            "soft_hard_toggle": "extreme_case_simulator",  # 从约束优化降级到场景对比
        }
        return simple_mappings.get(base_pattern, base_pattern)
    
    # 如果是高级学习者，可以使用更复杂的 pattern
    if learner_profile.difficulty == "graduate":
        advanced_mappings = {
            "static_content": "dynamic_parameter_lab",  # 从静态升级到动态
            "classify_and_feedback": "prediction_verify",  # 增加预测环节
        }
        return advanced_mappings.get(base_pattern, base_pattern)
    
    return base_pattern
```

---

#### 3.2 生成后自动测试（Headless Browser）

**工具**: Playwright（已在 `package.json` 中）

**实现**:
```python
async def validate_html_with_playwright(html: str, pattern: str) -> Dict[str, Any]:
    """用 Playwright 自动测试生成的 HTML"""
    from playwright.async_api import async_playwright
    import asyncio
    
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        
        # 加载 HTML
        await page.set_content(html)
        
        errors = []
        
        # 检查 JS 错误
        page.on("pageerror", lambda err: errors.append(f"JS Error: {err}"))
        
        # 等待页面加载
        await asyncio.sleep(1)
        
        # 测试交互（根据 pattern 定制）
        if pattern == "dynamic_parameter_lab":
            # 查找 slider
            slider = await page.query_selector('input[type="range"]')
            if slider:
                # 模拟拖动
                await slider.fill("75")
                await asyncio.sleep(0.5)
                
                # 检查 SVG 是否更新
                svg_content = await page.inner_html('svg')
                # TODO: 验证 SVG 内容变化
            else:
                errors.append("未找到 slider 控件")
        
        await browser.close()
        
        return {
            "passed": len(errors) == 0,
            "errors": errors,
        }
```

**集成到生成流程**:
```python
# 在 compile_ir_to_html() 最后
if settings.enable_playwright_validation:
    test_result = await validate_html_with_playwright(html, pattern)
    if not test_result["passed"]:
        print(f"  ⚠️ Playwright 测试失败: {test_result['errors']}")
        # 可选：触发重试或降级策略
```

---

#### 3.3 错误模式学习（Meta-Learning）

**思路**: 收集历史失败案例，提取共性错误，更新提示词。

**实现**:
```python
class ErrorPatternLearner:
    def __init__(self, log_dir="teaching_outputs/error_logs"):
        self.log_dir = Path(log_dir)
        self.log_dir.mkdir(exist_ok=True)
    
    def log_failure(self, ir_dict: Dict, html: str, check_result: QualityCheckResult):
        """记录失败案例"""
        pattern = ir_dict.get("interaction_pattern")
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        
        log_file = self.log_dir / f"{pattern}_{timestamp}.json"
        log_file.write_text(json.dumps({
            "pattern": pattern,
            "operator": ir_dict.get("operator_subtype"),
            "issues": check_result.issues,
            "warnings": check_result.warnings,
            "html_length": len(html),
            "score": check_result.score,
        }, ensure_ascii=False, indent=2))
    
    def analyze_patterns(self, pattern: str, last_n: int = 50) -> List[str]:
        """分析某个 pattern 的常见错误"""
        logs = sorted(self.log_dir.glob(f"{pattern}_*.json"))[-last_n:]
        
        error_counter = {}
        for log_file in logs:
            data = json.loads(log_file.read_text())
            for issue in data["issues"]:
                # 提取错误类型（去掉具体细节）
                error_type = issue.split(":")[0] if ":" in issue else issue
                error_counter[error_type] = error_counter.get(error_type, 0) + 1
        
        # 返回前5个最常见的错误
        top_errors = sorted(error_counter.items(), key=lambda x: x[1], reverse=True)[:5]
        return [f"{err} (出现 {count} 次)" for err, count in top_errors]
    
    def generate_pattern_reminder(self, pattern: str) -> str:
        """为特定 pattern 生成提醒清单"""
        common_errors = self.analyze_patterns(pattern)
        
        if not common_errors:
            return ""
        
        reminder = f"\n【{pattern} 常见错误（请务必避免）】\n"
        for error in common_errors:
            reminder += f"- ❌ {error}\n"
        
        return reminder
```

**集成**:
```python
# 在生成 HTML 前
learner = ErrorPatternLearner()
pattern_reminder = learner.generate_pattern_reminder(pattern)
user_content = f"{pattern_reminder}\n\n{user_content}"
```

---

## 📊 预期效果

| 优化阶段 | 实施时间 | 预期成功率 | 关键技术 |
|---------|---------|-----------|---------|
| **当前** | - | ~60-75% | 基础提示词 |
| **阶段 1** | 1-2 天 | ~80% | 质量检查 + 重试 + 提示词优化 |
| **阶段 2** | 3-5 天 | ~90% | 两阶段生成 + 模板库 + 增强检查 |
| **阶段 3** | 1-2 周 | ~95%+ | 动态调整 + 自动测试 + 错误学习 |

---

## 🛠️ 实施优先级

### P0（立即实施，1-2天）
1. ✅ 在 `compile_ir_to_html()` 中集成 `HTMLQualityChecker`
2. ✅ 实现 3 次重试机制（基于质量检查反馈）
3. ✅ 修复 3 个高频出错 Pattern 的提示词（soft_hard_toggle, dual_representation_view, extreme_case_simulator）

### P1（第一周）
4. ✅ 重构 `HTML_COMPILER_SYSTEM_PROMPT` 的层次结构
5. ✅ 增强 `HTMLQualityChecker`：JS语法检查、事件绑定检查、SVG完整性检查
6. ✅ 实现两阶段生成（骨架+交互）

### P2（第二周）
7. ✅ 构建 5-8 个高频 Pattern 的模板库
8. ✅ 实现基于学情的动态 Pattern 选择
9. ✅ 集成 Playwright 自动测试（可选）

### P3（持续改进）
10. ✅ 错误模式学习系统
11. ✅ A/B 测试不同提示词策略
12. ✅ 用户反馈收集和迭代

---

## 🔬 监控指标

### 生成阶段指标
- **IR 生成成功率**（当前 ~95%）
- **HTML 生成成功率**（目标 90%+）
- **质量检查通过率**（按 Pattern 分类）
- **平均重试次数**（目标 ≤1.5 次）

### 质量指标
- **交互可用性**（所有控件能正常工作）
- **SVG 准确性**（数据由 JS 真实计算）
- **JS 错误率**（浏览器 console 无错误）
- **用户满意度**（教案评分 ≥4.0/5.0）

### 性能指标
- **单节点生成时间**（目标 ≤15 秒）
- **完整教案生成时间**（8-12 节点，目标 ≤3 分钟）
- **LLM Token 消耗**（优化后减少 20-30%）

---

## 📝 后续建议

1. **建立测试教案库**: 为 20+ 个主题生成测试教案，作为回归测试基准
2. **用户反馈循环**: 在前端添加"报告问题"按钮，收集真实失败案例
3. **文档更新**: 将成功的 Pattern 示例加入文档，供开发者参考
4. **社区共享**: 将高质量模板开源，接受社区贡献和改进

---

**本优化方案已综合考虑**:
- ✅ 系统架构现状（DSL v2 + IR Generator + HTML Compiler）
- ✅ 已有质量检查器（但未充分使用）
- ✅ IR 生成的成功经验（3次重试 + 5层提取）
- ✅ 15+ Pattern 的不同复杂度
- ✅ 实际部署约束（GLM-4 API 限频、单用户场景）

**核心哲学**: 不追求 LLM 完美生成，而是建立**生成 → 验证 → 修正**的闭环系统。
