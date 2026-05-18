# HTML Agent 优化方案

## 问题总结
1. Prompt过长 (24,986字符) 导致LLM注意力分散
2. DSL字段没有结构化约束，LLM需要自己解析
3. 负面约束多，正面模板少
4. Mock模式的renderer逻辑未用于LLM模式
5. 没有质量验证
6. 模板库未启用

---

## 方案A: 分层Prompt + 结构化约束 ⭐⭐⭐ (推荐)

### 核心思想
**DSL字段 → Python逻辑 → 精简Prompt → LLM填充内容**

不再把所有规则扔给LLM，而是：
1. Python根据`node_type`、`presentation_mode`选择**基础模板**
2. 只给LLM发送**当前节点类型的精简指令**
3. LLM只负责**填充具体内容**，不负责结构设计

### 实现步骤

#### 1. 创建节点类型特定的Prompt

```python
# 每种节点类型有独立的短prompt
INTRO_NODE_PROMPT = """
你负责生成intro（导入）节点的HTML内容。

要求：
1. 创建引人入胜的场景引入
2. 必须包含3个交互元素：场景切换按钮、动画或视觉元素、预测性提问
3. 使用.story-card或.hero结构
4. 结尾必须有.reflection-input让学生预测

示例结构：
<div class="hero">
  <h2>{吸引人的标题}</h2>
  <div class="scene-chips">
    <button class="scene-chip" data-scene="1">场景1</button>
    <button class="scene-chip" data-scene="2">场景2</button>
  </div>
  <div class="scene-content" data-current="1">
    {场景1的故事内容，3-5句话，具体生动}
  </div>
  <div class="reflection-panel">
    <p>根据以上场景，你认为{knowledge_point}的核心是什么？</p>
    <textarea class="reflection-input"></textarea>
  </div>
</div>
<script>
  // 场景切换逻辑（必须实现）
  document.querySelectorAll('.scene-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      // 切换场景
    });
  });
</script>

你的任务：
- 根据knowledge_point: {knowledge_point}
- 根据learning_goal: {learning_goal}
- 生成完整的HTML片段（包含上述结构和交互逻辑）
"""

CONCEPT_NODE_PROMPT = """
你负责生成concept（概念）节点的HTML内容。

要求：
1. 必须生成概念图或多视图对比
2. 至少4个交互元素：概念卡片点击、筛选、排序、连线
3. 使用.concept-map-container或.compare-layout
4. 必须有SVG连接线可视化关系

... (约500字符的精简指令)
"""
```

#### 2. 基于DSL选择Prompt和模板

```python
class StructuredHTMLAgent:
    def __init__(self):
        self.node_prompts = {
            'intro': INTRO_NODE_PROMPT,
            'concept_explain': CONCEPT_NODE_PROMPT,
            'practice': PRACTICE_NODE_PROMPT,
            'apply': APPLICATION_NODE_PROMPT,
            'summary': SUMMARY_NODE_PROMPT,
        }
        
        self.base_templates = {
            'intro': '<div class="hero">{content}</div>',
            'concept_explain': '<div class="concept-map-container">{content}</div>',
            # ... 其他基础骨架
        }
    
    def render_node(self, node: EduFlowNode) -> NodeHTMLResponse:
        # 1. 根据node_type选择prompt
        prompt = self.node_prompts.get(node.node_type, GENERIC_PROMPT)
        
        # 2. 根据presentation_mode选择基础模板
        template = self.base_templates.get(node.node_type, '{content}')
        
        # 3. 构造精简的上下文
        context = {
            'knowledge_point': node.knowledge_point,
            'learning_goal': node.learning_goal,
            'duration_min': node.duration_min,
            'interaction_level': node.interaction_level.value,
            # 只传递当前节点需要的字段
        }
        
        # 4. 调用LLM生成内容（prompt只有500-1000字符）
        content = self.llm_client.chat_completion(
            prompt.format(**context),
            f"生成{node.node_type}节点的HTML内容",
            model=self.settings.html_model,
        )
        
        # 5. 插入模板
        html = template.format(content=content)
        
        # 6. 添加必需的包装器
        html = self._add_wrapper(html, node)
        
        # 7. 验证质量
        if not self._validate_html(html, node):
            # 重试或使用fallback
            html = self._fallback_render(node)
        
        return NodeHTMLResponse(html=html)
    
    def _validate_html(self, html: str, node: EduFlowNode) -> bool:
        """验证生成的HTML是否符合要求"""
        # 检查交互元素数量
        button_count = html.count('<button')
        input_count = html.count('<input')
        
        min_interactions = {
            'intro': 3,
            'concept_explain': 4,
            'practice': 5,
        }
        
        required = min_interactions.get(node.node_type, 2)
        if button_count + input_count < required:
            return False
        
        # 检查是否有script标签
        if '<script>' not in html:
            return False
        
        # 检查是否有反馈区域
        if 'feedback' not in html.lower():
            return False
        
        return True
```

#### 3. 使用模板库

```python
from .interaction_templates import interaction_library

def _get_interaction_template(self, interaction_type: str) -> str:
    """从模板库获取交互组件"""
    return interaction_library.get_template(interaction_type)
```

---

## 方案B: 启用Enhanced Agent

直接切换到`html_agent_enhanced.py`：

```python
# main.py
from .agents import EnhancedHTMLAgent  # 而不是 HTMLVisualAgent

def get_html_agent() -> EnhancedHTMLAgent:
    return EnhancedHTMLAgent()
```

**优点**：
- 已有质量检查机制
- 模板库已集成
- 12KB vs 60KB，更简洁

**缺点**：
- 需要测试兼容性

---

## 方案C: 混合方案（短期 + 长期）

### 短期（立即可做）：
1. **压缩当前prompt**
   - 删除示例代码，改为引用模板库
   - 合并重复的约束
   - 删除【检查清单】（LLM不会真的执行）
   - 目标：<8000字符

2. **添加质量验证**
   ```python
   html = self.llm_client.chat_completion(...)
   if not self._has_min_interactions(html, node):
       # 追加prompt要求补充交互
       html = self._add_missing_interactions(html, node)
   ```

3. **结构化user prompt**
   ```python
   user_msg = f"""
   节点类型: {node.node_type}
   知识点: {node.knowledge_point}
   学习目标: {node.learning_goal}
   展示模式: {node.presentation_mode}
   交互级别: {node.interaction_level}
   
   要求生成符合'{node.node_type}'节点标准的HTML片段。
   """
   ```

### 长期（重构）：
- 采用方案A，完全重写为分层架构

---

## 推荐实施顺序

### 第1步：立即改进（30分钟）
✅ 压缩prompt到10000字符以内
✅ 添加_validate_html函数
✅ 结构化user message

### 第2步：测试Enhanced Agent（1小时）
✅ 切换到EnhancedHTMLAgent
✅ 生成5个节点对比质量
✅ 如果更好，直接替换

### 第3步：长期重构（如果需要）
✅ 实现方案A的分层架构
✅ 每种节点类型独立prompt (<1000字符)
✅ 质量验证 + 自动重试
✅ 单元测试覆盖

---

## 预期效果

### 当前质量
- N01: 75分 (缺反馈、缺style)
- N02: 90分
- N03: 85分 (缺style)

### 优化后预期
- 所有节点: 90-95分
- 必需元素100%存在
- 交互数量符合标准
- 生成速度提升30%（prompt短）

---

## 需要的决策

1. **优先选择哪个方案？**
   - 方案A（分层重构，最彻底）
   - 方案B（启用Enhanced Agent，最快）
   - 方案C（混合，渐进式）

2. **是否立即实施？**
   - 是 → 我开始修改代码
   - 否 → 先测试Enhanced Agent效果

3. **测试标准是什么？**
   - 生成10个不同类型节点
   - 质量评分>90
   - 必需元素100%覆盖
