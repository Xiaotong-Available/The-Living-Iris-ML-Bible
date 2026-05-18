"""
Agent v5: 槽位填充器（Slot Filler）
基于范畴论"初始代数"思想：只填槽，不自选构造

核心理念：
1. 构造子已由DSL确定，Agent只负责"填槽"
2. 每个槽位有明确的语义和格式要求
3. 布局模板由构造子决定，不需要推断

与其他版本的区别：
- v1: 从标签推断整个页面（自由度过高）
- v2: 契约约束 + 自由生成（约束可能被忽略）
- v3: 分层prompt（减少注意力稀释）
- v4: UI Plan中间表示（两阶段生成）
- v5: 槽位填充（构造子决定结构，Agent只填内容）

理论基础：
- 初始代数的折叠（catamorphism）：结构递归生成
- 结构保持函子：F(Constructor) → HTML Template
"""

import json
import re
import os
from typing import Dict, Any, Optional, List
from dataclasses import dataclass, field
from ..models import EduFlowNode, NodeHTMLResponse
from ..config import get_settings
from zhipuai import ZhipuAI


# ============================================================
# 槽位填充器系统提示词
# ============================================================

SLOT_FILLER_SYSTEM_PROMPT = """你是EduFlow槽位填充器，专门为教学交互组件生成内容。

## 你的任务
根据教学节点信息，为HTML模板中的槽位生成合适的内容。

## 输出要求
1. **严格JSON格式**：只输出JSON，不要有其他文字
2. **内容相关性**：所有内容必须与知识点紧密相关
3. **教学适配**：语言生动、符合学习者水平
4. **HTML正确性**：如果槽位需要HTML片段，确保格式正确

## ❌ 严禁装饰性动画
- 不要生成"按顺序播放步骤"的自动动画（步骤轮流高亮）
- 不要生成"选项淡入淡出"、"卡片翻转"、"元素缩放"等纯视觉动画
- 步骤内容应该全部可见，让用户自由浏览，不要强制按顺序播放
- 唯一允许的动画：揭示因果关系（如拖拽参数→图表更新）

## 槽位内容指南

### 导入类槽位
- hook_scenario: 创造引人入胜的情境，让学生产生好奇心
- curiosity_question: 一个能激发思考的问题
- target_concept: 简明扼要地描述核心概念

### 概念类槽位
- concept_name: 概念的简洁名称
- formal_definition: 正式的数学/逻辑定义
- intuitive_explanation: 用比喻或日常语言解释
- key_properties_html: 用<li>标签列出关键属性

### 过程类槽位
- procedure_name: 算法或步骤的名称
- steps_html: 每个步骤用step-card格式
- total_steps: 步骤总数（数字）

### 练习类槽位
- problem_statement: 清晰的问题描述
- options_html: 用<button class="option-btn">格式
- correct_index: 正确答案的索引（从0开始）

## 示例输出
```json
{
  "hook_scenario": "想象你是一位数据科学家，老板给你一堆销售数据，问你：'销售额和广告投入有关系吗？'",
  "curiosity_question": "如何用一条直线来描述两个变量之间的关系？",
  "target_concept": "线性回归是找到最能代表数据趋势的那条直线"
}
```
"""


# ============================================================
# 布局模板库（每个构造子对应一个确定的HTML结构）
# ============================================================

LAYOUT_TEMPLATES: Dict[str, str] = {
    
    # ========== 导入类模板 ==========
    "hero_with_reveal": """
<div class="eduflow-node scenario-hook">
  <style>
    .scenario-hook { font-family: system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 24px; }
    .hero-section { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px; border-radius: 16px; margin-bottom: 24px; }
    .hero-title { font-size: 28px; font-weight: bold; margin-bottom: 16px; }
    .scenario-text { font-size: 18px; line-height: 1.6; margin-bottom: 24px; }
    .curiosity-question { background: rgba(255,255,255,0.2); padding: 20px; border-radius: 12px; font-size: 20px; font-weight: 500; }
    .reveal-section { background: #f8fafc; padding: 24px; border-radius: 12px; border-left: 4px solid #667eea; }
    .reveal-btn { background: #667eea; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-size: 16px; }
    .reveal-btn:hover { background: #5a67d8; }
    .target-concept { margin-top: 20px; padding: 16px; background: #eef2ff; border-radius: 8px; display: none; }
    .target-concept.visible { display: block; animation: fadeIn 0.5s; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  </style>
  
  <div class="hero-section">
    <div class="hero-title">{{TITLE}}</div>
    <div class="scenario-text">{{SLOT:hook_scenario}}</div>
    <div class="curiosity-question">💭 {{SLOT:curiosity_question}}</div>
  </div>
  
  <div class="reveal-section">
    <button class="reveal-btn" onclick="revealConcept()">揭示答案 →</button>
    <div class="target-concept" id="targetConcept">
      <h3>🎯 核心概念</h3>
      <p>{{SLOT:target_concept}}</p>
      {{OPTIONAL:visual_metaphor}}
    </div>
  </div>
  
  <script>
    function revealConcept() {
      document.getElementById('targetConcept').classList.add('visible');
    }
  </script>
</div>
""",

    "question_with_reveal": """
<div class="eduflow-node prediction-prompt">
  <style>
    .prediction-prompt { font-family: system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 24px; }
    .question-card { background: #fff; border: 2px solid #e2e8f0; border-radius: 16px; padding: 32px; margin-bottom: 24px; }
    .question-text { font-size: 22px; font-weight: 600; color: #1a202c; margin-bottom: 24px; }
    .options-grid { display: grid; gap: 12px; }
    .option-btn { background: #f8fafc; border: 2px solid #e2e8f0; padding: 16px 20px; border-radius: 12px; cursor: pointer; text-align: left; font-size: 16px; transition: all 0.2s; }
    .option-btn:hover { border-color: #667eea; background: #eef2ff; }
    .option-btn.selected { border-color: #667eea; background: #eef2ff; }
    .option-btn.correct { border-color: #10b981; background: #d1fae5; }
    .option-btn.incorrect { border-color: #ef4444; background: #fee2e2; }
    .reveal-box { background: #f0fdf4; border: 2px solid #10b981; border-radius: 12px; padding: 24px; margin-top: 24px; display: none; }
    .reveal-box.visible { display: block; animation: fadeIn 0.5s; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  </style>
  
  <div class="question-card">
    <div class="question-text">🤔 {{SLOT:prediction_question}}</div>
    <div class="options-grid" id="optionsGrid">
      {{SLOT:options_html}}
    </div>
  </div>
  
  <div class="reveal-box" id="revealBox">
    <h3>✨ 揭示</h3>
    <p>{{SLOT:reveal_after_predict}}</p>
  </div>
  
  <script>
    const correctAnswer = {{SLOT:correct_index}};
    let answered = false;
    
    document.querySelectorAll('.option-btn').forEach((btn, index) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        
        btn.classList.add('selected');
        if (index === correctAnswer) {
          btn.classList.add('correct');
        } else {
          btn.classList.add('incorrect');
          document.querySelectorAll('.option-btn')[correctAnswer].classList.add('correct');
        }
        document.getElementById('revealBox').classList.add('visible');
      });
    });
  </script>
</div>
""",

    # ========== 概念类模板 ==========
    "definition_plus_diagram": """
<div class="eduflow-node concept-reveal">
  <style>
    .concept-reveal { font-family: system-ui, sans-serif; max-width: 900px; margin: 0 auto; padding: 24px; }
    .concept-header { background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 32px; border-radius: 16px; margin-bottom: 24px; }
    .concept-name { font-size: 32px; font-weight: bold; margin-bottom: 12px; }
    .formal-def { background: rgba(255,255,255,0.15); padding: 16px; border-radius: 8px; font-family: 'Courier New', monospace; }
    .content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px; }
    .content-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; }
    .card-title { font-size: 18px; font-weight: 600; color: #1e40af; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
    .intuitive-text { font-size: 16px; line-height: 1.7; color: #374151; }
    .properties-list { list-style: none; padding: 0; }
    .properties-list li { padding: 12px; margin-bottom: 8px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #3b82f6; }
    .boundary-section { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 12px; padding: 24px; }
    .boundary-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px; }
    .is-box { background: #d1fae5; padding: 16px; border-radius: 8px; }
    .is-not-box { background: #fee2e2; padding: 16px; border-radius: 8px; }
    .formula-box { background: #1e293b; color: #e2e8f0; padding: 20px; border-radius: 12px; font-family: 'Courier New', monospace; text-align: center; font-size: 18px; margin-top: 24px; }
  </style>
  
  <div class="concept-header">
    <div class="concept-name">📚 {{SLOT:concept_name}}</div>
    <div class="formal-def">{{SLOT:formal_definition}}</div>
  </div>
  
  <div class="content-grid">
    <div class="content-card">
      <div class="card-title">💡 直觉理解</div>
      <div class="intuitive-text">{{SLOT:intuitive_explanation}}</div>
    </div>
    
    <div class="content-card">
      <div class="card-title">🔑 关键属性</div>
      <ul class="properties-list">
        {{SLOT:key_properties_html}}
      </ul>
    </div>
  </div>
  
  <div class="boundary-section">
    <div class="card-title">⚠️ 边界案例</div>
    <div class="boundary-grid">
      <div class="is-box">
        <strong>✅ 是</strong>
        {{SLOT:boundary_is}}
      </div>
      <div class="is-not-box">
        <strong>❌ 不是</strong>
        {{SLOT:boundary_is_not}}
      </div>
    </div>
  </div>
  
  {{OPTIONAL:formula_box}}
</div>
""",

    "split_comparison": """
<div class="eduflow-node compare-contrast">
  <style>
    .compare-contrast { font-family: system-ui, sans-serif; max-width: 1000px; margin: 0 auto; padding: 24px; }
    .comparison-header { text-align: center; margin-bottom: 32px; }
    .comparison-header h1 { font-size: 28px; color: #1a202c; }
    .split-view { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px; }
    .concept-panel { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    .panel-header { padding: 20px; color: white; font-size: 20px; font-weight: bold; }
    .panel-a .panel-header { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
    .panel-b .panel-header { background: linear-gradient(135deg, #8b5cf6, #6d28d9); }
    .panel-content { padding: 24px; }
    .comparison-table { width: 100%; background: #fff; border-radius: 12px; overflow: hidden; margin-bottom: 32px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .comparison-table th { background: #f1f5f9; padding: 16px; text-align: left; font-weight: 600; }
    .comparison-table td { padding: 16px; border-top: 1px solid #e2e8f0; }
    .rule-box { background: linear-gradient(135deg, #fef3c7, #fde68a); border: 2px solid #f59e0b; border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 32px; }
    .rule-text { font-size: 20px; font-weight: 600; color: #92400e; }
    .practice-section { background: #f8fafc; border-radius: 12px; padding: 24px; }
    .practice-item { background: #fff; border: 2px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 16px; }
    .practice-question { font-size: 16px; margin-bottom: 16px; }
    .choice-btns { display: flex; gap: 12px; }
    .choice-btn { flex: 1; padding: 12px; border: 2px solid #e2e8f0; border-radius: 8px; cursor: pointer; font-weight: 500; transition: all 0.2s; }
    .choice-btn:hover { background: #f1f5f9; }
    .choice-btn.correct { background: #d1fae5; border-color: #10b981; }
    .choice-btn.incorrect { background: #fee2e2; border-color: #ef4444; }
    .feedback { margin-top: 12px; padding: 12px; border-radius: 8px; display: none; }
    .feedback.visible { display: block; }
    .feedback.correct { background: #d1fae5; color: #065f46; }
    .feedback.incorrect { background: #fee2e2; color: #991b1b; }
  </style>
  
  <div class="comparison-header">
    <h1>{{TITLE}}</h1>
  </div>
  
  <div class="split-view">
    <div class="concept-panel panel-a">
      <div class="panel-header">{{SLOT:concept_a_name}}</div>
      <div class="panel-content">{{SLOT:concept_a_content}}</div>
    </div>
    <div class="concept-panel panel-b">
      <div class="panel-header">{{SLOT:concept_b_name}}</div>
      <div class="panel-content">{{SLOT:concept_b_content}}</div>
    </div>
  </div>
  
  <table class="comparison-table">
    <thead>
      <tr>
        <th>对比维度</th>
        <th>{{SLOT:concept_a_name}}</th>
        <th>{{SLOT:concept_b_name}}</th>
      </tr>
    </thead>
    <tbody>
      {{SLOT:comparison_rows}}
    </tbody>
  </table>
  
  <div class="rule-box">
    <div class="rule-text">📏 判断规则：{{SLOT:classification_rule}}</div>
  </div>
  
  <div class="practice-section">
    <h2>🎯 分类练习</h2>
    {{SLOT:practice_items_html}}
  </div>
  
  <script>
    const answers = {{SLOT:practice_answers}};
    
    document.querySelectorAll('.practice-item').forEach((item, qIndex) => {
      const btns = item.querySelectorAll('.choice-btn');
      const feedback = item.querySelector('.feedback');
      
      btns.forEach((btn, btnIndex) => {
        btn.addEventListener('click', () => {
          if (item.dataset.answered) return;
          item.dataset.answered = 'true';
          
          const isCorrect = btnIndex === answers[qIndex];
          btn.classList.add(isCorrect ? 'correct' : 'incorrect');
          if (!isCorrect) {
            btns[answers[qIndex]].classList.add('correct');
          }
          
          feedback.classList.add('visible', isCorrect ? 'correct' : 'incorrect');
          feedback.textContent = isCorrect ? '✓ 正确！' : '✗ 再想想，看看判断规则';
        });
      });
    });
  </script>
</div>
""",

    # ========== 过程类模板 ==========
    "step_flow_with_player": """
<div class="eduflow-node step-walkthrough">
  <style>
    .step-walkthrough { font-family: system-ui, sans-serif; max-width: 900px; margin: 0 auto; padding: 24px; }
    .procedure-header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 32px; border-radius: 16px; margin-bottom: 24px; }
    .procedure-title { font-size: 28px; font-weight: bold; }
    .steps-container { position: relative; }
    .step-card { background: #fff; border: 2px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-bottom: 16px; opacity: 0.5; transition: all 0.3s; }
    .step-card.active { border-color: #10b981; opacity: 1; box-shadow: 0 4px 12px rgba(16,185,129,0.2); }
    .step-card.completed { border-color: #10b981; opacity: 0.8; }
    .step-number { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; background: #10b981; color: white; border-radius: 50%; font-weight: bold; margin-right: 12px; }
    .step-title { font-size: 18px; font-weight: 600; display: inline; }
    .step-content { margin-top: 16px; padding-left: 44px; }
    .step-action { background: #f0fdf4; padding: 12px; border-radius: 8px; margin-bottom: 8px; }
    .step-reason { background: #fef3c7; padding: 12px; border-radius: 8px; margin-bottom: 8px; }
    .step-result { background: #dbeafe; padding: 12px; border-radius: 8px; }
    .step-error { background: #fee2e2; padding: 12px; border-radius: 8px; margin-top: 8px; font-size: 14px; }
    .player-controls { display: flex; justify-content: center; gap: 16px; margin-top: 24px; padding: 20px; background: #f8fafc; border-radius: 12px; }
    .player-btn { padding: 12px 24px; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; font-weight: 500; transition: all 0.2s; }
    .player-btn.prev { background: #e2e8f0; color: #475569; }
    .player-btn.next { background: #10b981; color: white; }
    .player-btn.reset { background: #f59e0b; color: white; }
    .player-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .progress-bar { height: 4px; background: #e2e8f0; border-radius: 2px; margin-bottom: 24px; }
    .progress-fill { height: 100%; background: #10b981; border-radius: 2px; transition: width 0.3s; }
  </style>
  
  <div class="procedure-header">
    <div class="procedure-title">📋 {{SLOT:procedure_name}}</div>
  </div>
  
  <div class="progress-bar">
    <div class="progress-fill" id="progressFill" style="width: 0%"></div>
  </div>
  
  <div class="steps-container" id="stepsContainer">
    {{SLOT:steps_html}}
  </div>
  
  <div class="player-controls">
    <button class="player-btn prev" id="prevBtn" onclick="prevStep()">← 上一步</button>
    <button class="player-btn reset" onclick="resetSteps()">🔄 重置</button>
    <button class="player-btn next" id="nextBtn" onclick="nextStep()">下一步 →</button>
  </div>
  
  <script>
    const totalSteps = {{SLOT:total_steps}};
    let currentStep = 0;
    
    function updateDisplay() {
      document.querySelectorAll('.step-card').forEach((card, index) => {
        card.classList.remove('active', 'completed');
        if (index < currentStep) card.classList.add('completed');
        if (index === currentStep) card.classList.add('active');
      });
      
      document.getElementById('progressFill').style.width = ((currentStep + 1) / totalSteps * 100) + '%';
      document.getElementById('prevBtn').disabled = currentStep === 0;
      document.getElementById('nextBtn').disabled = currentStep === totalSteps - 1;
    }
    
    function nextStep() {
      if (currentStep < totalSteps - 1) {
        currentStep++;
        updateDisplay();
      }
    }
    
    function prevStep() {
      if (currentStep > 0) {
        currentStep--;
        updateDisplay();
      }
    }
    
    function resetSteps() {
      currentStep = 0;
      updateDisplay();
    }
    
    updateDisplay();
  </script>
</div>
""",

    "slider_with_visualization": """
<div class="eduflow-node parameter-explore">
  <style>
    .parameter-explore { font-family: system-ui, sans-serif; max-width: 900px; margin: 0 auto; padding: 24px; }
    .explore-header { background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: white; padding: 32px; border-radius: 16px; margin-bottom: 24px; }
    .explore-title { font-size: 28px; font-weight: bold; margin-bottom: 8px; }
    .causal-rule { background: rgba(255,255,255,0.2); padding: 16px; border-radius: 8px; font-size: 16px; }
    .control-panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-bottom: 24px; }
    .slider-container { margin-bottom: 20px; }
    .slider-label { display: flex; justify-content: space-between; margin-bottom: 8px; font-weight: 500; }
    .slider-value { background: #8b5cf6; color: white; padding: 4px 12px; border-radius: 4px; }
    .slider { width: 100%; height: 8px; border-radius: 4px; background: #e2e8f0; outline: none; -webkit-appearance: none; }
    .slider::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; border-radius: 50%; background: #8b5cf6; cursor: pointer; }
    .visualization-area { background: #1e293b; border-radius: 12px; padding: 24px; min-height: 300px; display: flex; align-items: center; justify-content: center; }
    .viz-placeholder { color: #94a3b8; font-size: 18px; }
    .tasks-section { background: #faf5ff; border: 1px solid #c4b5fd; border-radius: 12px; padding: 24px; margin-top: 24px; }
    .task-item { padding: 12px; background: #fff; border-radius: 8px; margin-bottom: 8px; display: flex; align-items: center; gap: 12px; }
    .task-checkbox { width: 20px; height: 20px; }
  </style>
  
  <div class="explore-header">
    <div class="explore-title">🔬 探索：{{SLOT:parameter_name}}</div>
    <div class="causal-rule">{{SLOT:causal_rule}}</div>
  </div>
  
  <div class="control-panel">
    <div class="slider-container">
      <div class="slider-label">
        <span>{{SLOT:parameter_name}}</span>
        <span class="slider-value" id="paramValue">{{SLOT:default_value}}</span>
      </div>
      <input type="range" class="slider" id="paramSlider" 
             min="{{SLOT:min_value}}" max="{{SLOT:max_value}}" 
             step="{{SLOT:step_value}}" value="{{SLOT:default_value}}"
             oninput="updateParam(this.value)">
      <div style="display: flex; justify-content: space-between; font-size: 12px; color: #64748b;">
        <span>{{SLOT:min_value}}</span>
        <span>{{SLOT:max_value}}</span>
      </div>
    </div>
  </div>
  
  <div class="visualization-area" id="vizArea">
    {{SLOT:visualization_content}}
  </div>
  
  <div class="tasks-section">
    <h3>🎯 探索任务</h3>
    {{SLOT:exploration_tasks_html}}
  </div>
  
  <script>
    function updateParam(value) {
      document.getElementById('paramValue').textContent = value;
      // 触发可视化更新
      updateVisualization(parseFloat(value));
    }
    
    function updateVisualization(paramValue) {
      {{SLOT:visualization_update_script}}
    }
  </script>
</div>
""",

    # ========== 练习类模板 ==========
    "problem_solution_steps": """
<div class="eduflow-node worked-example">
  <style>
    .worked-example { font-family: system-ui, sans-serif; max-width: 900px; margin: 0 auto; padding: 24px; }
    .problem-card { background: linear-gradient(135deg, #f59e0b, #d97706); color: white; padding: 32px; border-radius: 16px; margin-bottom: 24px; }
    .problem-label { font-size: 14px; text-transform: uppercase; letter-spacing: 1px; opacity: 0.8; margin-bottom: 8px; }
    .problem-text { font-size: 20px; line-height: 1.6; }
    .solution-steps { }
    .solution-step { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 16px; overflow: hidden; }
    .step-header { padding: 16px 20px; background: #f8fafc; cursor: pointer; display: flex; align-items: center; justify-content: space-between; }
    .step-header:hover { background: #f1f5f9; }
    .step-label { font-weight: 600; display: flex; align-items: center; gap: 12px; }
    .step-badge { background: #f59e0b; color: white; padding: 4px 12px; border-radius: 4px; font-size: 14px; }
    .step-toggle { font-size: 20px; transition: transform 0.3s; }
    .step-body { padding: 20px; border-top: 1px solid #e2e8f0; display: none; }
    .step-body.visible { display: block; }
    .step-action { background: #fef3c7; padding: 16px; border-radius: 8px; margin-bottom: 12px; }
    .step-reasoning { background: #dbeafe; padding: 16px; border-radius: 8px; margin-bottom: 12px; }
    .step-result { background: #d1fae5; padding: 16px; border-radius: 8px; }
    .self-explain { background: #faf5ff; border: 2px dashed #c4b5fd; padding: 20px; border-radius: 12px; margin-top: 12px; }
    .self-explain textarea { width: 100%; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; resize: vertical; min-height: 80px; }
    .insights-section { background: #ecfdf5; border: 2px solid #10b981; border-radius: 12px; padding: 24px; margin-top: 24px; }
    .insight-item { display: flex; align-items: start; gap: 12px; margin-bottom: 12px; }
    .insight-icon { font-size: 24px; }
  </style>
  
  <div class="problem-card">
    <div class="problem-label">例题</div>
    <div class="problem-text">{{SLOT:problem_statement}}</div>
  </div>
  
  <div class="solution-steps">
    {{SLOT:solution_steps_html}}
  </div>
  
  <div class="insights-section">
    <h3>💡 关键洞察</h3>
    {{SLOT:key_insights_html}}
  </div>
  
  <script>
    document.querySelectorAll('.step-header').forEach(header => {
      header.addEventListener('click', () => {
        const body = header.nextElementSibling;
        const toggle = header.querySelector('.step-toggle');
        body.classList.toggle('visible');
        toggle.style.transform = body.classList.contains('visible') ? 'rotate(180deg)' : '';
      });
    });
  </script>
</div>
""",

    # 默认模板
    "default": """
<div class="eduflow-node default-node">
  <style>
    .default-node { font-family: system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 24px; }
    .node-header { background: #f8fafc; padding: 24px; border-radius: 12px; margin-bottom: 24px; }
    .node-title { font-size: 24px; font-weight: bold; color: #1a202c; }
    .node-content { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; }
  </style>
  
  <div class="node-header">
    <div class="node-title">{{TITLE}}</div>
  </div>
  
  <div class="node-content">
    {{CONTENT}}
  </div>
</div>
""",
}


# ============================================================
# 槽位填充器类
# ============================================================

class SlotFillerHTMLAgent:
    """
    Agent v5: 槽位填充器
    使用LLM生成槽位内容，但结构由构造子决定
    """
    
    def __init__(self):
        self.templates = LAYOUT_TEMPLATES
        self.settings = get_settings()
        self.client = ZhipuAI(api_key=self.settings.zhipu_api_key)
    
    def render_node(self, node: EduFlowNode) -> NodeHTMLResponse:
        """渲染节点为HTML，使用LLM生成槽位内容"""
        
        print(f"🎰 SlotFillerHTMLAgent开始处理节点: {node.node_id}")
        
        # 1. 获取构造子和布局模板
        constructor = self._get_constructor(node)
        template = self._get_template(constructor)
        print(f"📐 使用构造子: {constructor}")
        
        # 2. 提取模板中需要填充的槽位
        required_slots = self._extract_required_slots(template)
        print(f"📝 需要填充的槽位: {required_slots}")
        
        # 3. 调用LLM生成槽位内容
        filled_slots = self._generate_slots_with_llm(node, constructor, required_slots)
        
        # 4. 填充模板
        html = self._fill_template(template, filled_slots, node)
        
        print(f"✅ 节点 {node.node_id} HTML生成完成")
        return NodeHTMLResponse(html=html)
    
    def _extract_required_slots(self, template: str) -> List[str]:
        """提取模板中所有需要填充的槽位"""
        # 匹配 {{SLOT:xxx}} 格式
        slot_pattern = r'\{\{SLOT:(\w+)\}\}'
        slots = re.findall(slot_pattern, template)
        return list(set(slots))
    
    def _generate_slots_with_llm(self, node: EduFlowNode, constructor: str, slots: List[str]) -> Dict[str, str]:
        """使用LLM生成所有槽位内容"""
        
        # 构建prompt
        prompt = self._build_slot_generation_prompt(node, constructor, slots)
        
        print(f"🤖 调用LLM生成槽位内容...")
        
        try:
            response = self.client.chat.completions.create(
                model=self.settings.html_model,
                messages=[
                    {"role": "system", "content": SLOT_FILLER_SYSTEM_PROMPT},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                max_tokens=16384  # 提升到最大值，防止被截断
            )
            
            content = response.choices[0].message.content
            print(f"📥 LLM返回内容长度: {len(content)} 字符")
            
            # 解析LLM返回的JSON
            filled_slots = self._parse_llm_response(content, slots)
            return filled_slots
            
        except Exception as e:
            print(f"❌ LLM调用失败: {e}")
            # 回退到基础生成
            return self._generate_fallback_slots(node, slots)
    
    def _build_slot_generation_prompt(self, node: EduFlowNode, constructor: str, slots: List[str]) -> str:
        """构建槽位生成的prompt"""
        
        slot_descriptions = self._get_slot_descriptions(constructor, slots)
        
        return f"""请为以下教学节点生成交互组件的内容槽位。

## 节点信息
- **标题**: {node.title}
- **知识点**: {node.knowledge_point}
- **学习目标**: {node.learning_goal}
- **节点类型**: {node.node_type.value}
- **布隆层级**: {node.bloom_level.value}
- **视觉意图**: {node.visual_intent}

## 构造子类型
{constructor}

## 需要填充的槽位
{slot_descriptions}

## 输出要求
请以JSON格式返回所有槽位的内容，确保：
1. 内容与知识点紧密相关
2. 语言生动、适合教学
3. 交互元素设计合理
4. HTML片段格式正确

```json
{{
{self._generate_json_template(slots)}
}}
```"""
    
    def _get_slot_descriptions(self, constructor: str, slots: List[str]) -> str:
        """获取槽位的描述说明"""
        descriptions = {
            "hook_scenario": "场景描述：一个引人入胜的情境，引出知识点",
            "curiosity_question": "好奇心问题：激发学生思考的问题",
            "target_concept": "目标概念：本节要揭示的核心概念",
            "concept_name": "概念名称：简洁的概念标题",
            "formal_definition": "形式定义：概念的正式数学/逻辑定义",
            "intuitive_explanation": "直觉解释：用通俗语言解释概念",
            "key_properties_html": "关键属性HTML：<li>属性1</li><li>属性2</li>格式",
            "boundary_is": "边界案例-是：符合概念的边界例子",
            "boundary_is_not": "边界案例-否：不符合概念的反例",
            "prediction_question": "预测问题：让学生做出预测的问题",
            "options_html": "选项HTML：多个<button class='option-btn'>选项</button>",
            "correct_index": "正确答案索引：0开始的数字",
            "reveal_after_predict": "揭示内容：预测后展示的解释",
            "procedure_name": "过程名称：算法/步骤的名称",
            "steps_html": "步骤HTML：多个step-card格式的步骤",
            "total_steps": "步骤总数：数字",
            "problem_statement": "问题陈述：例题的完整描述",
            "solution_steps_html": "解题步骤HTML：带展开功能的步骤",
            "key_insights_html": "关键洞察HTML：解题的核心思路",
            "concept_a_name": "概念A名称",
            "concept_a_content": "概念A内容描述",
            "concept_b_name": "概念B名称", 
            "concept_b_content": "概念B内容描述",
            "comparison_rows": "对比表格行HTML：<tr><td>维度</td><td>A</td><td>B</td></tr>",
            "classification_rule": "分类规则：判断A还是B的规则",
            "practice_items_html": "练习题HTML",
            "practice_answers": "练习答案数组：[0, 1, 0]格式",
            "parameter_name": "参数名称",
            "causal_rule": "因果规则：参数如何影响结果",
            "default_value": "默认值",
            "min_value": "最小值",
            "max_value": "最大值",
            "step_value": "步长",
            "visualization_content": "可视化内容HTML",
            "visualization_update_script": "可视化更新脚本JS",
            "exploration_tasks_html": "探索任务HTML",
        }
        
        result = []
        for slot in slots:
            desc = descriptions.get(slot, f"{slot}：请根据上下文生成合适内容")
            result.append(f"- **{slot}**: {desc}")
        
        return "\n".join(result)
    
    def _generate_json_template(self, slots: List[str]) -> str:
        """生成JSON模板"""
        lines = []
        for i, slot in enumerate(slots):
            comma = "," if i < len(slots) - 1 else ""
            lines.append(f'  "{slot}": "..."{comma}')
        return "\n".join(lines)
    
    def _parse_llm_response(self, content: str, expected_slots: List[str]) -> Dict[str, str]:
        """解析LLM返回的JSON"""
        try:
            # 尝试提取JSON块
            json_match = re.search(r'```json\s*([\s\S]*?)\s*```', content)
            if json_match:
                json_str = json_match.group(1)
            else:
                # 尝试直接解析
                json_str = content
            
            data = json.loads(json_str)
            return data
        except json.JSONDecodeError as e:
            print(f"⚠️ JSON解析失败: {e}")
            # 尝试提取部分内容
            return self._extract_partial_slots(content, expected_slots)
    
    def _extract_partial_slots(self, content: str, slots: List[str]) -> Dict[str, str]:
        """从非标准格式中提取槽位内容"""
        result = {}
        for slot in slots:
            # 尝试匹配 "slot_name": "value" 模式
            pattern = rf'"{slot}"\s*:\s*"([^"]*)"'
            match = re.search(pattern, content)
            if match:
                result[slot] = match.group(1)
        return result
    
    def _generate_fallback_slots(self, node: EduFlowNode, slots: List[str]) -> Dict[str, str]:
        """生成回退的槽位内容"""
        result = {}
        for slot in slots:
            result[slot] = self._generate_single_slot_fallback(slot, node)
        return result
    
    def _generate_single_slot_fallback(self, slot_name: str, node: EduFlowNode) -> str:
        """为单个槽位生成回退内容"""
        fallback_generators = {
            "hook_scenario": lambda: f"想象你正在学习{node.knowledge_point}，这是一个非常有趣的话题。",
            "curiosity_question": lambda: f"你觉得{node.knowledge_point}的核心是什么？",
            "target_concept": lambda: node.knowledge_point,
            "concept_name": lambda: node.title.split("：")[-1] if "：" in node.title else node.title,
            "formal_definition": lambda: f"{node.knowledge_point}的形式化定义",
            "intuitive_explanation": lambda: f"简单来说，{node.knowledge_point}就是帮助我们理解数据规律的工具。",
            "key_properties_html": lambda: f"<li>{node.knowledge_point}的关键属性1</li><li>关键属性2</li>",
            "boundary_is": lambda: "符合定义的典型例子",
            "boundary_is_not": lambda: "不符合定义的反例",
            "prediction_question": lambda: f"在学习{node.knowledge_point}之前，你认为结果会是什么？",
            "options_html": lambda: '<button class="option-btn">选项A</button><button class="option-btn">选项B</button><button class="option-btn">选项C</button>',
            "correct_index": lambda: "0",
            "reveal_after_predict": lambda: f"正确答案揭示：{node.learning_goal}",
            "procedure_name": lambda: node.title,
            "steps_html": lambda: self._generate_default_steps(node),
            "total_steps": lambda: "3",
            "problem_statement": lambda: f"请分析以下关于{node.knowledge_point}的问题。",
            "solution_steps_html": lambda: self._generate_default_solution_steps(node),
            "key_insights_html": lambda: f'<div class="insight-item"><span class="insight-icon">💡</span><span>{node.learning_goal}</span></div>',
        }
        
        generator = fallback_generators.get(slot_name)
        if generator:
            return generator()
        return f"[{slot_name}]"
    
    def _generate_default_steps(self, node: EduFlowNode) -> str:
        """生成默认的步骤HTML"""
        return f'''
        <div class="step-card">
            <span class="step-number">1</span>
            <span class="step-title">理解问题</span>
            <div class="step-content">
                <div class="step-action">📝 首先，我们需要理解{node.knowledge_point}的基本概念。</div>
            </div>
        </div>
        <div class="step-card">
            <span class="step-number">2</span>
            <span class="step-title">分析数据</span>
            <div class="step-content">
                <div class="step-action">📊 接下来，分析数据的特征和规律。</div>
            </div>
        </div>
        <div class="step-card">
            <span class="step-number">3</span>
            <span class="step-title">得出结论</span>
            <div class="step-content">
                <div class="step-action">✅ 最后，总结{node.learning_goal}。</div>
            </div>
        </div>
        '''
    
    def _generate_default_solution_steps(self, node: EduFlowNode) -> str:
        """生成默认的解题步骤HTML"""
        return f'''
        <div class="solution-step">
            <div class="step-header">
                <span class="step-label"><span class="step-badge">步骤1</span> 理解题意</span>
                <span class="step-toggle">▼</span>
            </div>
            <div class="step-body">
                <div class="step-action">理解{node.knowledge_point}的含义</div>
            </div>
        </div>
        '''
    
    def _fill_template(self, template: str, slots: Dict[str, str], node: EduFlowNode) -> str:
        """使用生成的槽位内容填充模板"""
        html = template
        
        # 替换标题
        html = html.replace("{{TITLE}}", node.title)
        
        # 替换SLOT:xxx格式的槽位
        slot_pattern = r'\{\{SLOT:(\w+)\}\}'
        
        def replace_slot(match):
            slot_name = match.group(1)
            value = slots.get(slot_name, "")
            if not value:
                value = self._generate_single_slot_fallback(slot_name, node)
            return str(value)
        
        html = re.sub(slot_pattern, replace_slot, html)
        
        # 处理可选槽位 {{OPTIONAL:xxx}}
        optional_pattern = r'\{\{OPTIONAL:(\w+)\}\}'
        html = re.sub(optional_pattern, lambda m: slots.get(m.group(1), ""), html)
        
        # 替换{{CONTENT}}占位符
        html = html.replace("{{CONTENT}}", f"<p>{node.learning_goal}</p>")
        
        return html
    
    def _get_constructor(self, node: EduFlowNode) -> str:
        """从节点推断构造子（如果DSL未指定）"""
        # 优先使用DSL v3指定的constructor
        if hasattr(node, 'constructor') and node.constructor:
            return node.constructor
        
        # 回退：根据node_type推断
        type_to_constructor = {
            "intro": "ScenarioHook",
            "concept_explain": "ConceptReveal",
            "comparison_activity": "CompareContrast",
            "procedure_demo": "StepWalkthrough",
            "guided_practice": "WorkedExample",
            "application_task": "TransferScenario",
            "reflection": "ReflectionPrompt",
        }
        return type_to_constructor.get(node.node_type.value, "default")
    
    def _extract_slots(self, node: EduFlowNode) -> Dict[str, Any]:
        """从节点提取槽位内容"""
        slots = {}
        
        # 基础槽位映射
        slots["TITLE"] = node.title
        slots["knowledge_point"] = node.knowledge_point
        slots["learning_goal"] = node.learning_goal
        slots["visual_intent"] = node.visual_intent
        
        # 如果有presentation_guidance，提取更多槽位
        if node.presentation_guidance:
            slots.update(node.presentation_guidance)
        
        return slots
    
    def _get_template(self, constructor: str) -> str:
        """获取构造子对应的模板"""
        from .v3_planner import CONSTRUCTOR_SLOTS, get_layout_template
        
        layout = get_layout_template(constructor)
        return self.templates.get(layout, self.templates["default"])
    
    def _fill_slots(self, template: str, slots: Dict[str, Any], node: EduFlowNode) -> str:
        """填充模板槽位"""
        html = template
        
        # 替换基础槽位
        html = html.replace("{{TITLE}}", slots.get("TITLE", node.title))
        
        # 替换SLOT:xxx格式的槽位
        import re
        slot_pattern = r'\{\{SLOT:(\w+)\}\}'
        
        def replace_slot(match):
            slot_name = match.group(1)
            value = slots.get(slot_name, "")
            if not value:
                # 尝试从node属性获取
                value = self._generate_slot_content(slot_name, node)
            return str(value) if value else f"[{slot_name}]"
        
        html = re.sub(slot_pattern, replace_slot, html)
        
        # 处理可选槽位 {{OPTIONAL:xxx}}
        optional_pattern = r'\{\{OPTIONAL:(\w+)\}\}'
        html = re.sub(optional_pattern, lambda m: slots.get(m.group(1), ""), html)
        
        return html
    
    def _generate_slot_content(self, slot_name: str, node: EduFlowNode) -> str:
        """生成槽位内容（基于节点信息）"""
        # 根据槽位名称和节点信息生成内容
        generators = {
            "hook_scenario": lambda: f"想象你正在面对这样一个问题：{node.knowledge_point}",
            "curiosity_question": lambda: f"你觉得{node.knowledge_point}的关键是什么？",
            "target_concept": lambda: node.knowledge_point,
            "concept_name": lambda: node.title.replace("：", "").replace(":", ""),
            "formal_definition": lambda: node.knowledge_point,
            "intuitive_explanation": lambda: f"简单来说，{node.knowledge_point}",
            "procedure_name": lambda: node.title,
        }
        
        generator = generators.get(slot_name)
        return generator() if generator else ""


# ============================================================
# 导出
# ============================================================

__all__ = ["SlotFillerHTMLAgent", "LAYOUT_TEMPLATES"]
