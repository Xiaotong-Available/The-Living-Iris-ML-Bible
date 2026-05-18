"""
标准测试节点定义
用于对比实验的固定测试用例
"""

from typing import List, Dict, Any


# ============================================================
# 标准测试节点（5种类型，覆盖主要场景）
# ============================================================

TEST_NODES: Dict[str, Dict[str, Any]] = {
    
    # 1. 导入节点 - 测试场景引入和预测性问题
    "test_intro_01": {
        "node_id": "test_intro_01",
        "lesson_id": "test_lesson_001",
        "node_type": "intro",
        "title": "导入：PageRank算法的核心思想",
        "knowledge_point": "PageRank算法通过迭代更新网页重要性分数",
        "knowledge_type": "concept",
        "learning_goal": "理解PageRank的基本直觉：重要网页被更多重要网页链接",
        "bloom_level": "understand",
        "presentation_mode": "story_card",
        "interaction_level": "medium",
        "duration_min": 5,
        "difficulty_level": "intro",
        "visual_intent": "用生动的故事引入，激发学生对算法的好奇心",
        "theory_tags": ["curiosity_trigger", "prior_activation"],
        "assessment_mode": "none",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
        # 契约型DSL新增字段（v2+）
        "reveal_rule": "网页的重要性取决于链接到它的网页的重要性",
        "manipulated_vars": ["selected_scenario"],
        "observed_vars": ["student_prediction"],
        "interaction_type": "scenario_switch",
        "layout_schema": "hero_plus_cards",
        "requires": [],
        "expected_interactions": 3,
        "description": "测试导入节点的场景引入和预测性问题生成"
    },
    
    # 2. 概念解释节点 - 测试对比布局和分类练习
    "test_concept_01": {
        "node_id": "test_concept_01",
        "lesson_id": "test_lesson_001",
        "node_type": "concept_explain",
        "title": "回归与分类的本质区别",
        "knowledge_point": "回归预测连续数值，分类预测离散类别",
        "knowledge_type": "concept",
        "learning_goal": "能够根据问题类型判断应该使用回归还是分类",
        "bloom_level": "understand",
        "presentation_mode": "positive_negative_examples",
        "interaction_level": "high",
        "duration_min": 10,
        "difficulty_level": "core",
        "visual_intent": "左右双列对比，中间总结表格，底部练习判断",
        "theory_tags": ["dual_coding", "compare_contrast"],
        "assessment_mode": "inline_check",
        "assessment_brief": "判断5个场景应该用回归还是分类",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
        # 契约型DSL新增字段
        "reveal_rule": "输出是数值用回归，输出是类别用分类",
        "manipulated_vars": ["selected_scenario"],
        "observed_vars": ["classification_result", "feedback_message"],
        "interaction_type": "classify_and_feedback",
        "layout_schema": "compare_layout",
        "requires": ["classify-and-feedback", "inline-check"],
        "expected_interactions": 6,
        "description": "测试概念对比节点的双列布局和分类练习"
    },
    
    # 3. 过程节点 - 测试步骤播放和参数调节
    "test_procedure_01": {
        "node_id": "test_procedure_01",
        "lesson_id": "test_lesson_001",
        "node_type": "procedure_demo",
        "title": "梯度下降的迭代步骤",
        "knowledge_point": "梯度下降通过沿负梯度方向更新参数来最小化损失",
        "knowledge_type": "procedure",
        "learning_goal": "理解学习率对收敛速度和稳定性的影响",
        "bloom_level": "apply",
        "presentation_mode": "step_flow",
        "interaction_level": "high",
        "duration_min": 15,
        "difficulty_level": "core",
        "visual_intent": "动态展示参数在损失曲面上的移动，可调节学习率观察影响",
        "theory_tags": ["procedural_knowledge", "parameter_exploration"],
        "assessment_mode": "quick_quiz",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
        # 契约型DSL新增字段
        "reveal_rule": "学习率过大会震荡，过小收敛慢，适中才能稳定收敛",
        "manipulated_vars": ["learning_rate", "current_step"],
        "observed_vars": ["loss_value", "parameter_position", "convergence_status"],
        "interaction_type": "step_player",
        "layout_schema": "definition_plus_diagram",
        "requires": ["step-player", "parameter-sweep"],
        "expected_interactions": 8,
        "description": "测试过程节点的步骤播放和参数调节"
    },
    
    # 4. 练习节点 - 测试数值例题和即时检查
    "test_practice_01": {
        "node_id": "test_practice_01",
        "lesson_id": "test_lesson_001",
        "node_type": "guided_practice",
        "title": "手算均方误差损失函数",
        "knowledge_point": "MSE = (1/n) * Σ(y_pred - y_true)²",
        "knowledge_type": "procedure",
        "learning_goal": "能够正确计算给定预测值和真实值的均方误差",
        "bloom_level": "apply",
        "presentation_mode": "pseudo_interactive_steps",
        "interaction_level": "high",
        "duration_min": 10,
        "difficulty_level": "core",
        "visual_intent": "展示计算步骤，提供练习题让学生填入中间结果",
        "theory_tags": ["worked_example", "scaffolded_practice"],
        "assessment_mode": "inline_check",
        "assessment_brief": "给定数据，计算MSE的值",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
        # 契约型DSL新增字段
        "reveal_rule": "MSE通过平方放大误差差异，惩罚大误差",
        "manipulated_vars": ["step_input_1", "step_input_2", "final_answer"],
        "observed_vars": ["step_feedback", "is_correct", "hint_message"],
        "interaction_type": "fill_in_blank",
        "layout_schema": "step_by_step_layout",
        "requires": ["numeric-worked-example", "inline-check"],
        "expected_interactions": 5,
        "description": "测试练习节点的数值例题和即时检查"
    },
    
    # 5. 应用节点 - 测试场景分析和决策反思
    "test_apply_01": {
        "node_id": "test_apply_01",
        "lesson_id": "test_lesson_001",
        "node_type": "application_task",
        "title": "为电商推荐系统选择合适的模型",
        "knowledge_point": "模型选择需要考虑数据特征、业务目标、计算资源",
        "knowledge_type": "application",
        "learning_goal": "能够根据实际场景的约束条件选择合适的机器学习方法",
        "bloom_level": "evaluate",
        "presentation_mode": "scenario_task_card",
        "interaction_level": "medium",
        "duration_min": 8,
        "difficulty_level": "challenge",
        "visual_intent": "呈现真实业务场景，让学生做出选择并解释理由",
        "theory_tags": ["transfer", "metacognition"],
        "assessment_mode": "open_reflection",
        "assessment_brief": "解释你的模型选择理由",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
        # 契约型DSL新增字段
        "reveal_rule": "没有最好的模型，只有最适合当前场景的模型",
        "manipulated_vars": ["selected_model", "reasoning_input"],
        "observed_vars": ["expert_feedback", "comparison_with_expert"],
        "interaction_type": "scenario_switch",
        "layout_schema": "hero_plus_cards",
        "requires": [],
        "expected_interactions": 4,
        "description": "测试应用节点的场景分析和决策反思"
    },
}


# ============================================================
# 边界测试用例
# ============================================================

EDGE_CASE_NODES: Dict[str, Dict[str, Any]] = {
    
    # 高复杂度要求
    "edge_high_complexity": {
        "node_id": "edge_high_complexity",
        "lesson_id": "test_lesson_edge",
        "node_type": "concept_explain",
        "title": "图的邻接矩阵表示",
        "knowledge_point": "图可以用邻接矩阵表示，矩阵元素表示边的存在性",
        "knowledge_type": "concept",
        "learning_goal": "理解图结构与矩阵表示的双向映射关系",
        "bloom_level": "understand",
        "presentation_mode": "definition_plus_diagram",
        "interaction_level": "high",
        "duration_min": 12,
        "difficulty_level": "challenge",
        "visual_intent": "展示图和邻接矩阵的双向映射",
        "theory_tags": ["dual_representation"],
        "assessment_mode": "inline_check",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
        "requires": ["matrix-graph-bihighlight", "step-player", "drag-sort"],
        "description": "边界测试：高复杂度，要求双向高亮、步骤播放、拖拽排序"
    },
    
    # 最小交互要求
    "edge_minimal_interaction": {
        "node_id": "edge_minimal_interaction",
        "lesson_id": "test_lesson_edge",
        "node_type": "intro",
        "title": "机器学习简介",
        "knowledge_point": "机器学习让计算机从数据中学习规律",
        "knowledge_type": "concept",
        "learning_goal": "建立对机器学习的初步印象",
        "bloom_level": "remember",
        "presentation_mode": "story_card",
        "interaction_level": "low",
        "duration_min": 3,
        "difficulty_level": "intro",
        "visual_intent": "简单的故事引入",
        "theory_tags": ["intro"],
        "assessment_mode": "none",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
        "requires": [],
        "description": "边界测试：最小交互，只需要基本结构"
    },
    
    # 冲突测试：简单节点但高复杂度requires
    "edge_conflict_simple_node_complex_requires": {
        "node_id": "edge_conflict",
        "lesson_id": "test_lesson_edge",
        "node_type": "intro",
        "title": "神经网络是什么",
        "knowledge_point": "神经网络模拟人脑神经元的连接方式",
        "knowledge_type": "concept",
        "learning_goal": "建立对神经网络的直觉理解",
        "bloom_level": "understand",
        "presentation_mode": "analogy_panel",
        "interaction_level": "low",
        "duration_min": 5,
        "difficulty_level": "intro",
        "visual_intent": "用类比解释神经网络",
        "theory_tags": ["analogy"],
        "assessment_mode": "none",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
        "requires": ["3d-visualization", "step-player"],
        "description": "边界测试：冲突场景，简单intro节点但要求3D和步骤播放"
    },
}


# ============================================================
# 辅助函数
# ============================================================

def get_test_node(node_id: str) -> Dict[str, Any]:
    """获取测试节点"""
    if node_id in TEST_NODES:
        return TEST_NODES[node_id]
    if node_id in EDGE_CASE_NODES:
        return EDGE_CASE_NODES[node_id]
    raise ValueError(f"Unknown test node: {node_id}")


def get_all_test_node_ids() -> List[str]:
    """获取所有测试节点ID"""
    return list(TEST_NODES.keys())


def get_edge_case_node_ids() -> List[str]:
    """获取边界测试节点ID"""
    return list(EDGE_CASE_NODES.keys())


def convert_to_eduflow_node(test_node: Dict[str, Any], dsl_version: str) -> Dict[str, Any]:
    """
    将测试节点转换为EduFlow Node格式
    根据DSL版本决定包含哪些字段
    """
    # 基础字段（所有版本都有，EduFlowNode必填）
    base_fields = [
        "node_id", "lesson_id", "node_type", "title", "knowledge_point", 
        "knowledge_type", "learning_goal", "bloom_level",
        "presentation_mode", "interaction_level", "duration_min", 
        "difficulty_level", "visual_intent", "theory_tags", 
        "assessment_mode", "assessment_brief", "agent_hooks"
    ]
    
    # 契约型字段（v2+）
    contract_fields = [
        "reveal_rule", "manipulated_vars", "observed_vars",
        "interaction_type", "layout_schema", "requires"
    ]
    
    result = {}
    
    # 复制基础字段
    for field in base_fields:
        if field in test_node:
            result[field] = test_node[field]
    
    # 根据版本添加契约字段
    if dsl_version in ["v2", "v3"]:
        for field in contract_fields:
            if field in test_node:
                result[field] = test_node[field]
    
    return result


# ============================================================
# V3 代数构造子格式测试节点
# ============================================================

V3_ALGEBRAIC_NODES: Dict[str, Dict[str, Any]] = {
    
    # ScenarioHook 构造子测试
    "v3_scenario_hook_01": {
        "node_id": "v3_scenario_hook_01",
        "lesson_id": "test_lesson_v3",
        "title": "导入：PageRank算法的核心思想",
        "constructor": "ScenarioHook",
        "slots": {
            "hook_scenario": "想象你是一个搜索引擎的工程师，面对数十亿网页，你需要决定哪些网页应该排在搜索结果的前面。一个朴素的想法是：被更多网页链接的网页应该更重要。但这够吗？",
            "curiosity_question": "如果网页A被100个垃圾网页链接，网页B被3个权威网站链接，谁应该排在前面？",
            "target_concept": "PageRank的核心洞察：网页的重要性不仅取决于链接数量，还取决于链接来源的质量。这形成了一个递归定义。",
        },
        "optional_slots": {
            "visual_metaphor": "学术引用网络：被顶刊引用 vs 被水刊引用",
            "prior_knowledge_link": "回忆我们学过的图论中节点度的概念",
        },
        # 基础字段（兼容EduFlowNode）
        "node_type": "intro",
        "knowledge_point": "PageRank算法通过迭代更新网页重要性分数",
        "knowledge_type": "concept",
        "learning_goal": "理解PageRank的基本直觉",
        "bloom_level": "understand",
        "presentation_mode": "story_card",
        "interaction_level": "medium",
        "duration_min": 5,
        "difficulty_level": "intro",
        "visual_intent": "用生动的场景引入",
        "theory_tags": ["curiosity_trigger"],
        "assessment_mode": "none",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
    },
    
    # CompareContrast 构造子测试
    "v3_compare_contrast_01": {
        "node_id": "v3_compare_contrast_01",
        "lesson_id": "test_lesson_v3",
        "title": "回归与分类的本质区别",
        "constructor": "CompareContrast",
        "slots": {
            "concept_a": {
                "name": "回归",
                "definition": "预测连续数值的监督学习任务",
                "examples": ["房价预测", "温度预测", "销量预测"],
            },
            "concept_b": {
                "name": "分类", 
                "definition": "预测离散类别的监督学习任务",
                "examples": ["垃圾邮件识别", "图像分类", "疾病诊断"],
            },
            "comparison_dimensions": [
                {"dimension": "输出类型", "a": "连续数值", "b": "离散类别"},
                {"dimension": "损失函数", "a": "MSE/MAE", "b": "交叉熵"},
                {"dimension": "评估指标", "a": "R²/RMSE", "b": "准确率/F1"},
            ],
            "classification_rule": "如果要预测的是'多少'，用回归；如果要预测的是'哪一类'，用分类",
            "practice_items": [
                {"question": "预测明天的最高气温", "answer": 0, "explanation": "温度是连续数值"},
                {"question": "判断邮件是否为垃圾邮件", "answer": 1, "explanation": "是/否是离散类别"},
                {"question": "预测股票明天的收盘价", "answer": 0, "explanation": "价格是连续数值"},
                {"question": "识别图片中的动物种类", "answer": 1, "explanation": "种类是离散类别"},
                {"question": "预测用户的信用评分", "answer": 0, "explanation": "评分是连续数值"},
            ],
        },
        "optional_slots": {
            "common_confusion": "有时分类的类别是数字（如评分1-5），容易误认为是回归问题",
        },
        # 基础字段
        "node_type": "concept_explain",
        "knowledge_point": "回归预测连续数值，分类预测离散类别",
        "knowledge_type": "concept",
        "learning_goal": "能够根据问题类型判断应该使用回归还是分类",
        "bloom_level": "understand",
        "presentation_mode": "positive_negative_examples",
        "interaction_level": "high",
        "duration_min": 10,
        "difficulty_level": "core",
        "visual_intent": "左右双列对比",
        "theory_tags": ["dual_coding", "compare_contrast"],
        "assessment_mode": "inline_check",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
    },
    
    # StepWalkthrough 构造子测试
    "v3_step_walkthrough_01": {
        "node_id": "v3_step_walkthrough_01",
        "lesson_id": "test_lesson_v3",
        "title": "梯度下降的迭代步骤",
        "constructor": "StepWalkthrough",
        "slots": {
            "procedure_name": "梯度下降算法",
            "steps": [
                {
                    "step_num": 1,
                    "action": "初始化参数θ为随机值",
                    "reason": "需要一个起点开始优化",
                    "result": "θ₀ = 随机值",
                },
                {
                    "step_num": 2,
                    "action": "计算当前位置的梯度∇L(θ)",
                    "reason": "梯度指向损失增大最快的方向",
                    "result": "得到梯度向量",
                },
                {
                    "step_num": 3,
                    "action": "沿负梯度方向更新参数：θ = θ - α∇L(θ)",
                    "reason": "负梯度方向是损失减小最快的方向",
                    "result": "参数向最优解移动一步",
                },
                {
                    "step_num": 4,
                    "action": "检查是否收敛（梯度接近0或达到最大迭代次数）",
                    "reason": "判断是否已到达最优解附近",
                    "result": "若未收敛，回到步骤2",
                },
            ],
            "step_visualizations": [
                "在损失曲面上标记初始点",
                "画出当前点的梯度向量",
                "展示参数点沿负梯度移动",
                "显示收敛判断结果",
            ],
            "common_errors": [
                "学习率α过大导致震荡不收敛",
                "学习率α过小导致收敛极慢",
                "初始点选在鞍点附近难以逃脱",
            ],
        },
        "optional_slots": {
            "prerequisite_check": "需要理解偏导数和向量的概念",
        },
        # 基础字段
        "node_type": "procedure_demo",
        "knowledge_point": "梯度下降通过沿负梯度方向更新参数来最小化损失",
        "knowledge_type": "procedure",
        "learning_goal": "理解学习率对收敛速度和稳定性的影响",
        "bloom_level": "apply",
        "presentation_mode": "step_flow",
        "interaction_level": "high",
        "duration_min": 15,
        "difficulty_level": "core",
        "visual_intent": "动态展示参数移动",
        "theory_tags": ["procedural_knowledge"],
        "assessment_mode": "quick_quiz",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
    },
    
    # ParameterExplore 构造子测试
    "v3_parameter_explore_01": {
        "node_id": "v3_parameter_explore_01",
        "lesson_id": "test_lesson_v3",
        "title": "探索学习率对梯度下降的影响",
        "constructor": "ParameterExplore",
        "slots": {
            "parameter_name": "学习率α",
            "parameter_range": {"min": 0.001, "max": 2.0, "default": 0.1, "step": 0.01},
            "causal_rule": "学习率越大，每步移动距离越大；过大会导致震荡甚至发散，过小会导致收敛缓慢",
            "exploration_tasks": [
                "找到使收敛最快的学习率范围",
                "观察学习率=1.5时会发生什么",
                "比较学习率=0.01和0.1的收敛速度差异",
            ],
        },
        "optional_slots": {
            "optimal_value_hint": "对于这个损失函数，最优学习率在0.1-0.3之间",
        },
        # 基础字段
        "node_type": "procedure_demo",
        "knowledge_point": "学习率控制梯度下降的步长",
        "knowledge_type": "procedure",
        "learning_goal": "通过实验理解学习率的影响",
        "bloom_level": "analyze",
        "presentation_mode": "step_flow",
        "interaction_level": "high",
        "duration_min": 10,
        "difficulty_level": "core",
        "visual_intent": "滑块调节+实时可视化",
        "theory_tags": ["parameter_exploration"],
        "assessment_mode": "none",
        "agent_hooks": {"html_agent": True, "markdown_agent": False},
    },
}


def get_v3_test_node(node_id: str) -> Dict[str, Any]:
    """获取v3格式的测试节点"""
    if node_id in V3_ALGEBRAIC_NODES:
        return V3_ALGEBRAIC_NODES[node_id]
    raise ValueError(f"Unknown v3 test node: {node_id}")


def get_all_v3_node_ids() -> List[str]:
    """获取所有v3测试节点ID"""
    return list(V3_ALGEBRAIC_NODES.keys())


# ============================================================
# 测试数据验证
# ============================================================

def validate_test_nodes():
    """验证测试节点数据完整性"""
    required_fields = ["node_id", "node_type", "knowledge_point", "presentation_mode"]
    
    errors = []
    for node_id, node in {**TEST_NODES, **EDGE_CASE_NODES}.items():
        for field in required_fields:
            if field not in node:
                errors.append(f"{node_id}: missing required field '{field}'")
    
    if errors:
        print("⚠️ 测试节点验证失败:")
        for error in errors:
            print(f"  - {error}")
        return False
    
    print(f"✅ 所有 {len(TEST_NODES) + len(EDGE_CASE_NODES)} 个测试节点验证通过")
    return True


if __name__ == "__main__":
    validate_test_nodes()
    print("\n📋 标准测试节点:")
    for node_id in get_all_test_node_ids():
        node = TEST_NODES[node_id]
        print(f"  - {node_id}: {node['title']}")
