"""
契约执行版 HTML Agent (Agent v4)

核心改进：
1. 两阶段生成：先生成UI Plan（可验证的中间表示），再翻译为HTML
2. UI Plan锁定关键决策，避免HTML生成时跑偏
3. 契约验证：检查HTML是否正确执行了UI Plan

优势：
- UI Plan可以被验证和修正
- HTML生成更加聚焦
- 问题可追溯（是Plan问题还是翻译问题）
"""

import json
import re
from typing import Dict, Any, Optional, List
from dataclasses import dataclass, field, asdict
from ..models import EduFlowNode, NodeHTMLResponse


# ============================================================
# UI Plan 数据结构
# ============================================================

@dataclass
class InteractionSpec:
    """交互规格"""
    action: str                    # 用户操作
    target_element: str            # 操作目标元素
    state_change: str              # 状态变化
    feedback: str                  # 反馈内容


@dataclass
class ComponentSpec:
    """组件规格"""
    component_type: str            # 组件类型
    purpose: str                   # 用途
    content_brief: str             # 内容简述
    dom_structure: str             # DOM结构描述


@dataclass
class UIPlan:
    """UI计划（可验证的中间表示）"""
    node_id: str
    reveal_rule: str               # 揭示的规则
    
    # 状态设计
    state_vars: Dict[str, Any]     # 状态变量及初始值
    
    # 交互设计
    interactions: List[InteractionSpec]
    
    # 组件设计
    components: List[ComponentSpec]
    
    # 布局
    layout_description: str
    
    # 必须实现的功能
    must_have: List[str]
    
    def to_dict(self) -> Dict[str, Any]:
        return {
            "node_id": self.node_id,
            "reveal_rule": self.reveal_rule,
            "state_vars": self.state_vars,
            "interactions": [asdict(i) for i in self.interactions],
            "components": [asdict(c) for c in self.components],
            "layout_description": self.layout_description,
            "must_have": self.must_have
        }


# ============================================================
# Phase 1: UI Plan 生成 Prompt
# ============================================================

UI_PLAN_SYSTEM_PROMPT = """你是教学UI设计专家。根据教学节点DSL，输出结构化的UI Plan。

【UI Plan格式】
```json
{
  "node_id": "节点ID",
  "reveal_rule": "这个节点要揭示的核心规则（从DSL复制）",
  
  "state_vars": {
    "变量名1": "初始值或类型描述",
    "变量名2": "初始值或类型描述"
  },
  
  "interactions": [
    {
      "action": "用户做什么操作",
      "target_element": "操作什么元素（如slider、button）",
      "state_change": "状态如何变化",
      "feedback": "给用户什么反馈"
    }
  ],
  
  "components": [
    {
      "component_type": "definition_card | diagram | step_player | quiz | ...",
      "purpose": "这个组件的教学目的",
      "content_brief": "内容简述（具体内容，非占位符）",
      "dom_structure": "HTML结构简述"
    }
  ],
  
  "layout_description": "整体布局描述",
  
  "must_have": ["必须实现的功能1", "必须实现的功能2"]
}
```

【设计原则】
1. state_vars必须与DSL的manipulated_vars和observed_vars对应
2. interactions必须能够揭示reveal_rule
3. components必须满足DSL的requires
4. 每个交互都要有明确的反馈

【输出】
只输出JSON，不要其他内容。
"""


# ============================================================
# Phase 2: HTML 翻译 Prompt
# ============================================================

HTML_TRANSLATE_SYSTEM_PROMPT = """你是HTML开发专家。根据UI Plan生成完整的HTML代码。

【硬约束】
1. 根结构：<section class="edu-node" data-node-id="...">
2. 必须有<script>实现所有interactions
3. 必须有state对象，包含UI Plan中的所有state_vars
4. 必须有feedback-placeholder元素
5. 不得有占位符文本（TODO、示例内容等）
6. 内容必须具体，与知识点相关

【输出】
直接输出HTML代码，从<section>开始，包含<style>和<script>。
"""


# ============================================================
# 主Agent类
# ============================================================

class ContractHTMLAgent:
    """契约执行版HTML Agent"""
    
    def __init__(self):
        self._llm_client = None
    
    def render_node(self, node: EduFlowNode) -> NodeHTMLResponse:
        """渲染单个节点为HTML"""
        
        node_dict = node.model_dump() if hasattr(node, 'model_dump') else dict(node)
        
        # Phase 1: 生成UI Plan
        print("📋 Phase 1: 生成UI Plan...")
        ui_plan = self._generate_ui_plan(node_dict)
        
        # 验证UI Plan
        plan_valid, plan_issues = self._validate_ui_plan(ui_plan, node_dict)
        if not plan_valid:
            print(f"⚠️ UI Plan验证问题: {plan_issues}")
            ui_plan = self._fix_ui_plan(ui_plan, plan_issues, node_dict)
        
        # Phase 2: 翻译为HTML
        print("🔧 Phase 2: 翻译为HTML...")
        html = self._translate_to_html(ui_plan, node_dict)
        
        # 验证HTML
        html_valid, html_issues = self._validate_html(html, ui_plan)
        if not html_valid:
            print(f"⚠️ HTML验证问题: {html_issues}")
            html = self._fix_html(html, html_issues, ui_plan)
        
        return NodeHTMLResponse(
            node_id=node_dict.get('node_id', 'unknown'),
            html=html,
            render_mode="llm_contract",
            ui_plan=ui_plan.to_dict() if ui_plan else None,
            validation_passed=html_valid,
            validation_issues=html_issues if not html_valid else None
        )
    
    def _generate_ui_plan(self, node: Dict[str, Any]) -> UIPlan:
        """Phase 1: 生成UI Plan"""
        
        user_message = f"""
【节点DSL】
```json
{json.dumps(node, ensure_ascii=False, indent=2)}
```

请为这个节点设计UI Plan。
"""
        
        try:
            response = self._call_llm(UI_PLAN_SYSTEM_PROMPT, user_message)
            
            # 解析JSON
            json_match = re.search(r'\{.*\}', response, re.DOTALL)
            if json_match:
                plan_dict = json.loads(json_match.group())
                return self._dict_to_ui_plan(plan_dict)
        except Exception as e:
            print(f"⚠️ UI Plan生成失败: {e}")
        
        # Fallback: 从DSL直接构建
        return self._build_ui_plan_from_dsl(node)
    
    def _dict_to_ui_plan(self, d: Dict[str, Any]) -> UIPlan:
        """将字典转换为UIPlan对象"""
        interactions = [
            InteractionSpec(**i) for i in d.get('interactions', [])
        ]
        components = [
            ComponentSpec(**c) for c in d.get('components', [])
        ]
        
        return UIPlan(
            node_id=d.get('node_id', 'unknown'),
            reveal_rule=d.get('reveal_rule', ''),
            state_vars=d.get('state_vars', {}),
            interactions=interactions,
            components=components,
            layout_description=d.get('layout_description', ''),
            must_have=d.get('must_have', [])
        )
    
    def _build_ui_plan_from_dsl(self, node: Dict[str, Any]) -> UIPlan:
        """从DSL直接构建UI Plan（fallback）"""
        
        # 提取关键字段
        node_id = node.get('node_id', 'unknown')
        reveal_rule = node.get('reveal_rule', node.get('learning_goal', ''))
        manipulated_vars = node.get('manipulated_vars', [])
        observed_vars = node.get('observed_vars', [])
        interaction_type = node.get('interaction_type', 'none')
        requires = node.get('requires', [])
        
        # 构建state_vars
        state_vars = {}
        for var in manipulated_vars:
            state_vars[var] = "initial_value"
        for var in observed_vars:
            state_vars[var] = "computed_value"
        
        # 构建interactions
        interactions = []
        if interaction_type == 'parameter_sweep':
            interactions.append(InteractionSpec(
                action="调节滑块",
                target_element="range slider",
                state_change=f"更新 {manipulated_vars[0] if manipulated_vars else 'param'}",
                feedback="显示参数变化对结果的影响"
            ))
        elif interaction_type == 'step_player':
            interactions.append(InteractionSpec(
                action="点击下一步/上一步",
                target_element="step buttons",
                state_change="更新 currentStep",
                feedback="显示当前步骤内容"
            ))
        elif interaction_type == 'classify_and_feedback':
            interactions.append(InteractionSpec(
                action="选择分类",
                target_element="classification buttons",
                state_change="记录选择",
                feedback="显示正确/错误反馈"
            ))
        
        # 构建components
        components = [
            ComponentSpec(
                component_type="header",
                purpose="显示标题和元信息",
                content_brief=node.get('title', '节点标题'),
                dom_structure="<div class='node-header'>"
            ),
            ComponentSpec(
                component_type="main_content",
                purpose="主要内容区域",
                content_brief=node.get('knowledge_point', '知识点'),
                dom_structure="<div class='node-main-content'>"
            )
        ]
        
        return UIPlan(
            node_id=node_id,
            reveal_rule=reveal_rule,
            state_vars=state_vars,
            interactions=interactions,
            components=components,
            layout_description=node.get('layout_schema', 'single_column'),
            must_have=requires
        )
    
    def _validate_ui_plan(self, plan: UIPlan, node: Dict[str, Any]) -> tuple[bool, List[str]]:
        """验证UI Plan"""
        issues = []
        
        # 检查reveal_rule
        if not plan.reveal_rule:
            issues.append("缺少reveal_rule")
        
        # 检查state_vars覆盖DSL变量
        manipulated = set(node.get('manipulated_vars', []))
        observed = set(node.get('observed_vars', []))
        state_keys = set(plan.state_vars.keys())
        
        missing_manipulated = manipulated - state_keys
        if missing_manipulated:
            issues.append(f"state_vars缺少manipulated_vars: {missing_manipulated}")
        
        # 检查interactions
        if node.get('interaction_type', 'none') != 'none' and not plan.interactions:
            issues.append("有interaction_type但没有interactions")
        
        # 检查requires覆盖
        requires = set(node.get('requires', []))
        must_have = set(plan.must_have)
        missing_requires = requires - must_have
        if missing_requires:
            issues.append(f"must_have缺少requires: {missing_requires}")
        
        return len(issues) == 0, issues
    
    def _fix_ui_plan(self, plan: UIPlan, issues: List[str], node: Dict[str, Any]) -> UIPlan:
        """修复UI Plan问题"""
        
        for issue in issues:
            if "缺少reveal_rule" in issue:
                plan.reveal_rule = node.get('reveal_rule', node.get('learning_goal', '核心规则'))
            
            if "state_vars缺少" in issue:
                for var in node.get('manipulated_vars', []):
                    if var not in plan.state_vars:
                        plan.state_vars[var] = "initial_value"
                for var in node.get('observed_vars', []):
                    if var not in plan.state_vars:
                        plan.state_vars[var] = "computed_value"
            
            if "must_have缺少" in issue:
                for req in node.get('requires', []):
                    if req not in plan.must_have:
                        plan.must_have.append(req)
        
        return plan
    
    def _translate_to_html(self, plan: UIPlan, node: Dict[str, Any]) -> str:
        """Phase 2: 将UI Plan翻译为HTML"""
        
        user_message = f"""
【UI Plan】
```json
{json.dumps(plan.to_dict(), ensure_ascii=False, indent=2)}
```

【原始DSL（参考）】
```json
{json.dumps(node, ensure_ascii=False, indent=2)}
```

请根据UI Plan生成完整的HTML代码。
"""
        
        try:
            html = self._call_llm(HTML_TRANSLATE_SYSTEM_PROMPT, user_message)
            
            # 检查LLM是否返回了有效内容
            if not html or len(html.strip()) < 50:
                print("⚠️ LLM返回内容为空或太短，使用fallback")
                return self._mock_translate(plan, node)
            
            # 提取HTML代码块
            if '```html' in html:
                match = re.search(r'```html\s*(.*?)\s*```', html, re.DOTALL)
                if match:
                    return match.group(1)
            elif '```' in html:
                match = re.search(r'```\s*(.*?)\s*```', html, re.DOTALL)
                if match:
                    return match.group(1)
            
            return html
            
        except Exception as e:
            print(f"⚠️ HTML翻译失败: {e}")
            return self._mock_translate(plan, node)
    
    def _mock_translate(self, plan: UIPlan, node: Dict[str, Any]) -> str:
        """Mock翻译（fallback）"""
        
        title = node.get('title', 'Node')
        reveal_rule = plan.reveal_rule
        
        # 生成state初始化代码
        state_init = json.dumps(plan.state_vars, ensure_ascii=False)
        
        # 生成交互代码
        interaction_code = ""
        for interaction in plan.interactions:
            interaction_code += f"""
  // {interaction.action}
  // Target: {interaction.target_element}
  // State change: {interaction.state_change}
  // Feedback: {interaction.feedback}
"""
        
        html = f"""
<section class="edu-node" data-node-id="{plan.node_id}">
  <div class="node-header">
    <h1>{title}</h1>
    <div class="node-meta">
      <span>{node.get('duration_min', 5)}分钟</span>
    </div>
  </div>
  
  <div class="node-main-content">
    <div class="reveal-rule-card">
      <h3>核心规则</h3>
      <p class="rule-text">{reveal_rule}</p>
    </div>
    
    <div class="interaction-area">
"""
        
        # 根据must_have添加组件
        if 'step-player' in plan.must_have:
            html += """
      <div class="step-player">
        <div class="step-content" id="step-display">步骤内容</div>
        <div class="step-controls">
          <button id="prev-btn" class="btn-secondary">上一步</button>
          <span id="step-indicator">1 / 5</span>
          <button id="next-btn" class="btn-primary">下一步</button>
        </div>
      </div>
"""
        
        if 'parameter-sweep' in plan.must_have:
            param_name = list(plan.state_vars.keys())[0] if plan.state_vars else 'param'
            html += f"""
      <div class="parameter-control">
        <label>{param_name}: <span id="param-value">0.1</span></label>
        <input type="range" id="param-slider" min="0.01" max="1" step="0.01" value="0.1">
      </div>
"""
        
        if 'classify-feedback' in plan.must_have or 'inline-check' in plan.must_have:
            html += """
      <div class="quiz-area">
        <p class="question">请选择正确答案：</p>
        <div class="options">
          <button class="option-btn" data-value="a">选项A</button>
          <button class="option-btn" data-value="b">选项B</button>
        </div>
      </div>
"""
        
        # 添加通用交互按钮
        html += """
      <button id="explore-btn" class="btn-primary">开始探索</button>
    </div>
    
    <div class="feedback-placeholder" aria-live="polite"></div>
  </div>
</section>

<script>
(function() {
  'use strict';
  
  // 状态管理
  let state = """ + state_init + """;
  
  // 更新反馈显示
  function showFeedback(message) {
    const feedback = document.querySelector('.feedback-placeholder');
    if (feedback) {
      feedback.textContent = message;
      feedback.style.display = 'block';
    }
  }
  
  // 按钮点击
  document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function() {
      showFeedback('操作已执行');
    });
  });
  
  // 参数滑块
  const slider = document.getElementById('param-slider');
  if (slider) {
    slider.addEventListener('input', function(e) {
      const value = parseFloat(e.target.value);
      document.getElementById('param-value').textContent = value.toFixed(2);
      state[Object.keys(state)[0]] = value;
      showFeedback('参数已更新: ' + value.toFixed(2));
    });
  }
  
  // 步骤控制
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  if (prevBtn && nextBtn) {
    let currentStep = 1;
    const totalSteps = 5;
    
    function updateStep() {
      document.getElementById('step-indicator').textContent = currentStep + ' / ' + totalSteps;
      showFeedback('当前步骤: ' + currentStep);
    }
    
    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) { currentStep--; updateStep(); }
    });
    
    nextBtn.addEventListener('click', () => {
      if (currentStep < totalSteps) { currentStep++; updateStep(); }
    });
  }
  
  // 选项按钮
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      this.classList.add('selected');
      showFeedback('已选择: ' + this.textContent);
    });
  });
  
""" + interaction_code + """
})();
</script>

<style>
.edu-node { font-family: system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
.node-header h1 { margin: 0 0 10px 0; color: #1a1a2e; }
.node-meta { color: #666; font-size: 14px; }
.reveal-rule-card { background: #f0f7ff; border-left: 4px solid #3b82f6; padding: 16px; margin: 20px 0; border-radius: 4px; }
.rule-text { font-size: 16px; color: #1e40af; margin: 8px 0 0 0; }
.interaction-area { margin: 20px 0; }
.step-player { background: #f9fafb; padding: 16px; border-radius: 8px; margin: 16px 0; }
.step-controls { display: flex; align-items: center; gap: 12px; margin-top: 12px; }
.parameter-control { margin: 16px 0; }
.parameter-control input[type="range"] { width: 200px; }
.quiz-area { margin: 16px 0; }
.options { display: flex; gap: 8px; margin-top: 8px; }
.option-btn { padding: 8px 16px; border: 1px solid #d1d5db; border-radius: 4px; cursor: pointer; background: white; }
.option-btn:hover { background: #f3f4f6; }
.option-btn.selected { background: #3b82f6; color: white; border-color: #3b82f6; }
.btn-primary { background: #3b82f6; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }
.btn-primary:hover { background: #2563eb; }
.btn-secondary { background: #f3f4f6; color: #374151; border: 1px solid #d1d5db; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
.feedback-placeholder { margin-top: 16px; padding: 12px; background: #ecfdf5; border-radius: 4px; color: #065f46; display: none; }
</style>
"""
        return html
    
    def _validate_html(self, html: str, plan: UIPlan) -> tuple[bool, List[str]]:
        """验证HTML是否正确执行了UI Plan"""
        issues = []
        
        # 检查根结构
        if 'class="edu-node"' not in html:
            issues.append("缺少.edu-node根容器")
        
        # 检查state变量
        for var in plan.state_vars.keys():
            if var not in html and var.replace('_', '') not in html.lower():
                issues.append(f"state变量未在HTML中使用: {var}")
        
        # 检查must_have
        for item in plan.must_have:
            if not self._check_must_have(html, item):
                issues.append(f"must_have未实现: {item}")
        
        # 检查feedback
        if 'feedback' not in html.lower():
            issues.append("缺少反馈区域")
        
        # 检查script
        if plan.interactions and '<script>' not in html:
            issues.append("有交互但缺少script")
        
        return len(issues) == 0, issues
    
    def _check_must_have(self, html: str, item: str) -> bool:
        """检查must_have项是否实现"""
        patterns = {
            "step-player": r'step|prev.*btn|next.*btn',
            "parameter-sweep": r'type=["\']range["\']|slider',
            "svg-diagram": r'<svg',
            "inline-check": r'option.*btn|type=["\']radio["\']',
            "classify-feedback": r'classify|option.*btn',
            "drag-sort": r'draggable',
        }
        
        pattern = patterns.get(item)
        if pattern:
            return bool(re.search(pattern, html, re.I))
        return True
    
    def _fix_html(self, html: str, issues: List[str], plan: UIPlan) -> str:
        """修复HTML问题"""
        
        for issue in issues:
            if "缺少反馈区域" in issue:
                if '</section>' in html:
                    html = html.replace(
                        '</section>',
                        '<div class="feedback-placeholder" aria-live="polite"></div>\n</section>'
                    )
            
            if "缺少script" in issue:
                script = """
<script>
(function() {
  let state = {};
  document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const fb = document.querySelector('.feedback-placeholder');
      if (fb) { fb.textContent = '已处理'; fb.style.display = 'block'; }
    });
  });
})();
</script>
"""
                if '</section>' in html:
                    html = html.replace('</section>', script + '\n</section>')
        
        return html
    
    def _call_llm(self, system_prompt: str, user_message: str) -> str:
        """调用LLM"""
        import time
        try:
            from ..config import get_settings
            settings = get_settings()
            
            if settings.zhipu_api_key:
                from zhipuai import ZhipuAI
                client = ZhipuAI(api_key=settings.zhipu_api_key)
                
                print(f"🤖 [LLM调用开始] 模型: {settings.html_model}")
                start_time = time.time()
                
                response = client.chat.completions.create(
                    model=settings.html_model,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message}
                    ],
                    temperature=0.7,
                    max_tokens=4096,
                    timeout=60  # 60秒超时
                )
                
                elapsed = time.time() - start_time
                content = response.choices[0].message.content
                print(f"✅ [LLM调用成功] 耗时: {elapsed:.1f}秒, 返回长度: {len(content)}")
                
                return content
                
        except Exception as e:
            print(f"❌ [LLM调用失败] 错误类型: {type(e).__name__}")
            print(f"❌ [LLM调用失败] 错误信息: {str(e)}")
            import traceback
            traceback.print_exc()
        
        return ""


# 导出
__all__ = ['ContractHTMLAgent', 'UIPlan', 'InteractionSpec', 'ComponentSpec']
