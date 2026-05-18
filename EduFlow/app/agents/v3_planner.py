"""
DSL v3: 代数构造子 + 槽位模式
基于范畴论"初始代数"思想设计

核心理念：
1. 用有限的构造子（constructors）定义语义边界
2. 每个构造子带必填槽位（slots），下游只能填槽
3. 构造子是"代数数据类型"，不是标签推断

与v1/v2的区别：
- v1: 标签型（knowledge_type + presentation_mode → 推断页面）
- v2: 契约型（reveal_rule + requires → 约束生成）
- v3: 代数型（Constructor(slot1, slot2, ...) → 确定性编译）

理论基础：
- 初始代数（Initial Algebra）：α: H(X) → X
- 结构保持函子：F(g∘f) = F(g)∘F(f)
- 组合律：DSL修改 → 可预测的页面变化
"""

from enum import Enum
from typing import List, Dict, Any, Optional


# ============================================================
# 构造子定义（Constructors）
# 每个构造子是一个"代数数据类型"，带固定槽位
# ============================================================

class NodeConstructor(str, Enum):
    """
    节点构造子枚举
    每个构造子对应一种确定性的页面结构
    """
    # 导入类构造子
    SCENARIO_HOOK = "ScenarioHook"           # 场景钩子：激发好奇心
    PREDICTION_PROMPT = "PredictionPrompt"   # 预测提示：先猜再学
    
    # 概念类构造子
    CONCEPT_REVEAL = "ConceptReveal"         # 概念揭示：定义+可视化+边界
    COMPARE_CONTRAST = "CompareContrast"     # 对比辨析：A vs B + 判断练习
    MISCONCEPTION_FIX = "MisconceptionFix"   # 误解修正：错误案例+正确案例+诊断
    
    # 过程类构造子
    STEP_WALKTHROUGH = "StepWalkthrough"     # 步骤演示：分步+可控播放
    PARAMETER_EXPLORE = "ParameterExplore"   # 参数探索：调参+观察因果
    ALGORITHM_TRACE = "AlgorithmTrace"       # 算法追踪：状态可视化+单步执行
    
    # 练习类构造子
    WORKED_EXAMPLE = "WorkedExample"         # 例题讲解：分步解题+关键点标注
    SCAFFOLDED_PRACTICE = "ScaffoldedPractice"  # 支架练习：提示递减
    DIAGNOSTIC_QUIZ = "DiagnosticQuiz"       # 诊断测验：定位薄弱点
    
    # 应用类构造子
    TRANSFER_SCENARIO = "TransferScenario"   # 迁移场景：新情境应用
    DESIGN_CHALLENGE = "DesignChallenge"     # 设计挑战：开放任务
    
    # 元认知构造子
    REFLECTION_PROMPT = "ReflectionPrompt"   # 反思提示：自我评估
    STRATEGY_SUMMARY = "StrategySummary"     # 策略总结：方法论提炼


# ============================================================
# 槽位定义（Slots）
# 每个构造子的必填和可选槽位
# ============================================================

CONSTRUCTOR_SLOTS: Dict[str, Dict[str, Any]] = {
    
    # ========== 导入类 ==========
    "ScenarioHook": {
        "required_slots": {
            "hook_scenario": "引发好奇的场景描述（50-100字）",
            "curiosity_question": "激发思考的问题",
            "target_concept": "本节要揭示的核心概念",
        },
        "optional_slots": {
            "visual_metaphor": "视觉隐喻（可选）",
            "prior_knowledge_link": "与已知知识的连接",
        },
        "interaction_spec": {
            "type": "scenario_reveal",
            "user_action": "点击/滑动探索场景",
            "system_response": "逐步展开场景，引出问题",
        },
        "layout_template": "hero_with_reveal",
    },
    
    "PredictionPrompt": {
        "required_slots": {
            "prediction_question": "让学生预测的问题",
            "options": "预测选项列表（2-4个）",
            "reveal_after_predict": "预测后揭示的正确答案与解释",
        },
        "optional_slots": {
            "common_wrong_predictions": "常见错误预测及其原因",
        },
        "interaction_spec": {
            "type": "predict_then_reveal",
            "user_action": "选择预测",
            "system_response": "揭示答案+解释为什么",
        },
        "layout_template": "question_with_reveal",
    },
    
    # ========== 概念类 ==========
    "ConceptReveal": {
        "required_slots": {
            "concept_name": "概念名称",
            "formal_definition": "形式化定义",
            "intuitive_explanation": "直觉解释（类比/比喻）",
            "key_properties": "关键属性列表",
            "boundary_cases": "边界案例（什么是/什么不是）",
        },
        "optional_slots": {
            "formula": "数学公式（如有）",
            "visualization_type": "可视化类型",
        },
        "interaction_spec": {
            "type": "progressive_disclosure",
            "user_action": "点击展开/折叠各部分",
            "system_response": "渐进呈现定义→直觉→属性→边界",
        },
        "layout_template": "definition_plus_diagram",
    },
    
    "CompareContrast": {
        "required_slots": {
            "concept_a": "概念A名称与定义",
            "concept_b": "概念B名称与定义",
            "comparison_dimensions": "对比维度列表",
            "classification_rule": "分类判断规则（一句话）",
            "practice_items": "分类练习题（至少3题）",
        },
        "optional_slots": {
            "common_confusion": "常见混淆点",
        },
        "interaction_spec": {
            "type": "classify_and_feedback",
            "user_action": "将案例拖拽/点击分类",
            "system_response": "即时反馈+规则强化",
        },
        "layout_template": "split_comparison",
    },
    
    "MisconceptionFix": {
        "required_slots": {
            "misconception": "要纠正的误解",
            "wrong_example": "错误案例（为什么看起来对但其实错）",
            "correct_example": "正确案例",
            "diagnostic_items": "诊断题（检测是否仍有误解）",
            "fix_explanation": "纠正解释",
        },
        "optional_slots": {
            "misconception_origin": "误解的来源",
        },
        "interaction_spec": {
            "type": "diagnose_and_fix",
            "user_action": "判断案例对错",
            "system_response": "揭示误解+提供纠正",
        },
        "layout_template": "error_correction",
    },
    
    # ========== 过程类 ==========
    "StepWalkthrough": {
        "required_slots": {
            "procedure_name": "过程名称",
            "steps": "步骤列表（每步包含：操作、原因、结果）",
            "step_visualizations": "每步的可视化说明",
            "common_errors": "每步常见错误",
        },
        "optional_slots": {
            "prerequisite_check": "前置检查",
        },
        "interaction_spec": {
            "type": "step_player",
            "user_action": "上一步/下一步/重播",
            "system_response": "高亮当前步骤，动画展示变化",
        },
        "layout_template": "step_flow_with_player",
    },
    
    "ParameterExplore": {
        "required_slots": {
            "parameter_name": "参数名称",
            "parameter_range": "参数范围",
            "causal_rule": "因果规则（参数变化→效果变化）",
            "exploration_tasks": "探索任务（发现什么规律）",
        },
        "optional_slots": {
            "optimal_value_hint": "最优值提示",
        },
        "interaction_spec": {
            "type": "parameter_sweep",
            "user_action": "拖拽滑块调节参数",
            "system_response": "实时显示参数对结果的影响",
        },
        "layout_template": "slider_with_visualization",
    },
    
    "AlgorithmTrace": {
        "required_slots": {
            "algorithm_name": "算法名称",
            "data_structure_visualization": "数据结构可视化方式",
            "state_variables": "要追踪的状态变量",
            "trace_example": "追踪示例（输入→各步状态→输出）",
        },
        "optional_slots": {
            "complexity_note": "复杂度说明",
        },
        "interaction_spec": {
            "type": "algorithm_stepper",
            "user_action": "单步执行/自动播放/重置",
            "system_response": "高亮当前执行位置，更新状态可视化",
        },
        "layout_template": "code_with_state_panel",
    },
    
    # ========== 练习类 ==========
    "WorkedExample": {
        "required_slots": {
            "problem_statement": "问题陈述",
            "solution_steps": "解题步骤（每步包含：操作、推理、结果）",
            "key_insights": "关键洞察点",
            "self_explanation_prompts": "自我解释提示",
        },
        "optional_slots": {
            "alternative_approach": "替代解法",
        },
        "interaction_spec": {
            "type": "worked_example_effect",
            "user_action": "展开每步，回答自我解释问题",
            "system_response": "渐进展示解题过程",
        },
        "layout_template": "problem_solution_steps",
    },
    
    "ScaffoldedPractice": {
        "required_slots": {
            "practice_problem": "练习问题",
            "scaffolding_levels": "支架级别（full→partial→minimal）",
            "hints": "各级别提示",
            "solution": "完整解答",
        },
        "optional_slots": {
            "fading_schedule": "支架消退计划",
        },
        "interaction_spec": {
            "type": "scaffolded_input",
            "user_action": "填写答案，请求提示",
            "system_response": "根据需要提供递减的支架",
        },
        "layout_template": "practice_with_hints",
    },
    
    "DiagnosticQuiz": {
        "required_slots": {
            "diagnostic_goal": "诊断目标",
            "quiz_items": "测验题目列表",
            "knowledge_mapping": "题目→知识点映射",
            "remediation_paths": "薄弱点→补救路径",
        },
        "optional_slots": {
            "adaptive_rules": "自适应规则",
        },
        "interaction_spec": {
            "type": "diagnostic_feedback",
            "user_action": "作答",
            "system_response": "即时反馈+诊断报告",
        },
        "layout_template": "quiz_with_diagnosis",
    },
    
    # ========== 应用类 ==========
    "TransferScenario": {
        "required_slots": {
            "new_scenario": "新场景描述",
            "transfer_mapping": "知识迁移映射（旧→新）",
            "application_task": "应用任务",
            "evaluation_criteria": "评估标准",
        },
        "optional_slots": {
            "expert_solution": "专家解答",
        },
        "interaction_spec": {
            "type": "scenario_application",
            "user_action": "分析场景，提出方案",
            "system_response": "提供反馈，对比专家方案",
        },
        "layout_template": "scenario_task_card",
    },
    
    "DesignChallenge": {
        "required_slots": {
            "challenge_description": "挑战描述",
            "constraints": "约束条件",
            "success_criteria": "成功标准",
            "starter_resources": "起步资源",
        },
        "optional_slots": {
            "exemplar_solutions": "范例解答",
        },
        "interaction_spec": {
            "type": "open_design",
            "user_action": "设计并提交方案",
            "system_response": "根据标准评估，提供改进建议",
        },
        "layout_template": "challenge_workspace",
    },
    
    # ========== 元认知类 ==========
    "ReflectionPrompt": {
        "required_slots": {
            "reflection_questions": "反思问题列表",
            "self_assessment_rubric": "自我评估标准",
            "metacognitive_scaffolds": "元认知支架",
        },
        "optional_slots": {
            "peer_discussion_prompts": "同伴讨论提示",
        },
        "interaction_spec": {
            "type": "reflection_journal",
            "user_action": "回答反思问题",
            "system_response": "提供反思模板和提示",
        },
        "layout_template": "reflection_cards",
    },
    
    "StrategySummary": {
        "required_slots": {
            "strategies_learned": "学到的策略列表",
            "application_contexts": "适用场景",
            "strategy_selection_rules": "策略选择规则",
        },
        "optional_slots": {
            "strategy_pitfalls": "策略陷阱",
        },
        "interaction_spec": {
            "type": "strategy_organizer",
            "user_action": "整理和标注策略",
            "system_response": "生成策略卡片/思维导图",
        },
        "layout_template": "strategy_cards",
    },
}


# ============================================================
# 控制流组合子（原则B：seq/par/branch）
# ============================================================

class FlowCombinator(str, Enum):
    """流程组合子"""
    SEQ = "seq"       # 顺序执行
    PAR = "par"       # 并行/并列
    BRANCH = "branch" # 条件分支
    MERGE = "merge"   # 分支合并
    LOOP = "loop"     # 循环（如练习直到掌握）


# ============================================================
# 学情上下文传播（原则C：可追溯）
# ============================================================

class AdaptationTrace:
    """适配追踪：记录每个适配决策的来源"""
    def __init__(self):
        self.decisions = []
    
    def add_decision(self, 
                     field: str, 
                     value: Any, 
                     source_rule: str, 
                     source_data: str):
        """记录一个适配决策"""
        self.decisions.append({
            "field": field,
            "value": value,
            "rule": source_rule,
            "data_source": source_data,
        })
    
    def to_dict(self) -> List[Dict]:
        return self.decisions


# ============================================================
# DSL v3 系统提示词
# ============================================================

PLANNER_ALGEBRAIC_SYSTEM_PROMPT = """你是EduFlow教案规划器（代数构造子版本）。

【核心原则：构造子+槽位】
你必须为每个教学节点选择一个**构造子（Constructor）**，并填充其**必填槽位（Required Slots）**。
这不是"标签推断"，而是"代数数据类型"——构造子决定了页面的确定性结构。

【可用构造子清单】
导入类：
- ScenarioHook(hook_scenario, curiosity_question, target_concept)
- PredictionPrompt(prediction_question, options, reveal_after_predict)

概念类：
- ConceptReveal(concept_name, formal_definition, intuitive_explanation, key_properties, boundary_cases)
- CompareContrast(concept_a, concept_b, comparison_dimensions, classification_rule, practice_items)
- MisconceptionFix(misconception, wrong_example, correct_example, diagnostic_items, fix_explanation)

过程类：
- StepWalkthrough(procedure_name, steps, step_visualizations, common_errors)
- ParameterExplore(parameter_name, parameter_range, causal_rule, exploration_tasks)
- AlgorithmTrace(algorithm_name, data_structure_visualization, state_variables, trace_example)

练习类：
- WorkedExample(problem_statement, solution_steps, key_insights, self_explanation_prompts)
- ScaffoldedPractice(practice_problem, scaffolding_levels, hints, solution)
- DiagnosticQuiz(diagnostic_goal, quiz_items, knowledge_mapping, remediation_paths)

应用类：
- TransferScenario(new_scenario, transfer_mapping, application_task, evaluation_criteria)
- DesignChallenge(challenge_description, constraints, success_criteria, starter_resources)

元认知类：
- ReflectionPrompt(reflection_questions, self_assessment_rubric, metacognitive_scaffolds)
- StrategySummary(strategies_learned, application_contexts, strategy_selection_rules)

【输出格式】
```json
{
  "lesson_id": "...",
  "title": "...",
  "flow_structure": {
    "type": "seq",  // 或 par, branch
    "nodes": ["N01", "N02", ...]
  },
  "nodes": [
    {
      "node_id": "N01",
      "constructor": "ScenarioHook",  // 必须从构造子清单中选择
      "slots": {
        "hook_scenario": "...",  // 必填槽位
        "curiosity_question": "...",
        "target_concept": "..."
      },
      "optional_slots": {
        "visual_metaphor": "..."  // 可选槽位
      },
      "adaptation_trace": [  // 学情适配追踪（如有）
        {
          "field": "scaffolding_level",
          "value": "heavy",
          "rule": "average_score < 60 → heavy scaffolding",
          "data_source": "learning_context.average_score = 55"
        }
      ]
    }
  ]
}
```

【禁止行为】
1. ❌ 不得发明新构造子
2. ❌ 不得省略必填槽位
3. ❌ 不得用presentation_mode/knowledge_type等旧标签替代构造子
4. ❌ 不得让槽位内容为空或占位符

【学情驱动的适配】
当提供学情数据时，你的适配决策必须可追溯：
- 每个适配决策记录在adaptation_trace中
- 说明：什么数据 + 什么规则 → 什么决策

【流程组合】
- seq: 顺序执行
- par: 并列呈现（同一页面多区域）
- branch: 条件分支（根据学情/答题结果）
- merge: 分支合并到统一总结
"""

# ============================================================
# 辅助函数
# ============================================================

def get_constructor_slots(constructor: str) -> Dict[str, Any]:
    """获取构造子的槽位定义"""
    return CONSTRUCTOR_SLOTS.get(constructor, {})


def validate_node_slots(node: Dict[str, Any]) -> List[str]:
    """验证节点槽位完整性，返回缺失的必填槽位"""
    constructor = node.get("constructor")
    if not constructor or constructor not in CONSTRUCTOR_SLOTS:
        return [f"Unknown constructor: {constructor}"]
    
    spec = CONSTRUCTOR_SLOTS[constructor]
    required = spec.get("required_slots", {}).keys()
    provided = node.get("slots", {}).keys()
    
    missing = [slot for slot in required if slot not in provided]
    return missing


def get_interaction_spec(constructor: str) -> Dict[str, Any]:
    """获取构造子的交互规格"""
    spec = CONSTRUCTOR_SLOTS.get(constructor, {})
    return spec.get("interaction_spec", {})


def get_layout_template(constructor: str) -> str:
    """获取构造子的布局模板"""
    spec = CONSTRUCTOR_SLOTS.get(constructor, {})
    return spec.get("layout_template", "default")
