"""
DSL v2 HTML Agent 适配器
将鸢尾花生成器的 EduFlowNode → DSL v2 IR → HTML

对接策略：
  EduFlowNode.node_type + knowledge_type + presentation_mode
  → 自动映射到 operator_subtype
  → generate_ir（含学情）
  → compile_ir_to_html
"""

import sys
import os
from typing import Dict, Any, Optional

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.models import EduFlowNode, NodeHTMLResponse, NodeType, KnowledgeType, PresentationMode
from app.agents.v2_ir_generator import generate_ir
from app.agents.v2_html_compiler import compile_ir_to_html
from app.agents.v2_operator_registry import OPERATOR_REGISTRY
from app.agents.v2_ir_schema import LearnerProfile


# ── EduFlowNode → operator_subtype 映射表 ─────────────────────
# 根据 node_type + knowledge_type 选择最合适的认知算子

NODE_TO_OPERATOR: Dict[str, str] = {
    # intro 节点 → 类比迁移（用已知引入未知）
    "intro": "analogical_transfer",
    # 概念讲解 → 根据 knowledge_type 细分
    "concept_explain:concept": "encoding_shift",       # 概念 → 双表征
    "concept_explain:principle": "level_elevation",    # 原理 → 规则提升
    "concept_explain:fact": "pattern_extraction",      # 事实 → 模式提取
    "concept_explain:procedure": "decomposition",      # 过程 → 结构分解
    # 步骤演示 → 可重排管道
    "procedure_demo": "reordering",
    # 案例讲解 → 实例化
    "example_walkthrough": "instantiation",
    # 对比活动 → 多视角面板
    "comparison_activity": "perspective_shift",
    # 引导练习 → 参数变化实验
    "guided_practice": "parameter_variation",
    # 独立练习 → 示例生成任务
    "independent_practice": "instantiation",
    # 反思 → 规则构建提示
    "reflection": "level_elevation",
    # 应用任务 → 约束放松
    "application_task": "constraint_relaxation",
    # 总结 → 结构嵌入
    "summary": "structural_embedding",
    # 评估检查点 → 不变量检测
    "assessment_checkpoint": "pattern_extraction",
    # 事实回顾 → 特征切换
    "fact_review": "selective_suppression",
}

# presentation_mode 覆盖映射（优先级高于 node_type）
PRESENTATION_TO_OPERATOR: Dict[str, str] = {
    "step_flow": "reordering",
    "analogy_panel": "analogical_transfer",
    "concept_map": "decomposition",
    "definition_plus_diagram": "encoding_shift",
    "cause_effect_diagram": "boundary_stressing",
    "case_comparison": "perspective_shift",
    "scenario_task_card": "constraint_relaxation",
    "code_walkthrough": "reordering",
}

# difficulty_level → learner_level 映射
DIFFICULTY_TO_LEARNER_LEVEL = {
    "intro": "beginner",
    "core": "intermediate",
    "challenge": "advanced",
}


def _select_operator(node: EduFlowNode) -> str:
    """根据 EduFlowNode 字段选择最合适的 operator_subtype"""
    # 1. presentation_mode 优先
    pm = node.presentation_mode.value if hasattr(node.presentation_mode, "value") else str(node.presentation_mode)
    if pm in PRESENTATION_TO_OPERATOR:
        return PRESENTATION_TO_OPERATOR[pm]

    # 2. node_type + knowledge_type 组合
    nt = node.node_type.value if hasattr(node.node_type, "value") else str(node.node_type)
    kt = node.knowledge_type.value if hasattr(node.knowledge_type, "value") else str(node.knowledge_type)
    combo_key = f"{nt}:{kt}"
    if combo_key in NODE_TO_OPERATOR:
        return NODE_TO_OPERATOR[combo_key]

    # 3. 仅 node_type
    if nt in NODE_TO_OPERATOR:
        return NODE_TO_OPERATOR[nt]

    # 4. 兜底
    return "encoding_shift"


def _node_to_context(node: EduFlowNode) -> Dict[str, Any]:
    """将 EduFlowNode 字段转换为 operator context（用于一对多映射）"""
    dl = node.difficulty_level.value if hasattr(node.difficulty_level, "value") else str(node.difficulty_level)
    il = node.interaction_level.value if hasattr(node.interaction_level, "value") else str(node.interaction_level)
    kt = node.knowledge_type.value if hasattr(node.knowledge_type, "value") else str(node.knowledge_type)

    return {
        "learner_level": DIFFICULTY_TO_LEARNER_LEVEL.get(dl, "intermediate"),
        "data_type": "structural" if kt in ("procedure", "principle") else "numerical",
        "agency_ratio": {"none": 0.3, "low": 0.5, "medium": 0.7, "high": 0.9}.get(il, 0.7),
        "has_formula": any(tag in (node.theory_tags or []) for tag in ["formula", "math"]),
        "is_comparison": node.node_type.value in ("comparison_activity",) if hasattr(node.node_type, "value") else False,
    }


def _build_topic_context(node: EduFlowNode) -> str:
    """从 EduFlowNode 构建 topic_context 字符串"""
    parts = [f"知识点：{node.knowledge_point}"]
    if node.visual_intent:
        parts.append(f"可视化意图：{node.visual_intent}")
    if node.assessment_brief:
        parts.append(f"评估设计：{node.assessment_brief}")
    if node.presentation_guidance:
        pg = node.presentation_guidance
        if pg.get("content_requirements"):
            parts.append(f"内容要求：{'; '.join(pg['content_requirements'])}")
        if pg.get("visual_design_hints"):
            parts.append(f"视觉设计：{'; '.join(pg['visual_design_hints'])}")
    return "\n".join(parts)


class DSLV2HTMLAgent:
    """
    DSL v2 HTML Agent 适配器
    实现与 v1/v2/v3 HTML Agent 相同的 render_node(node) 接口
    """

    def __init__(
        self,
        learner_profile: Optional[LearnerProfile] = None,
        inject_chat_widget: bool = True,
    ):
        self.settings = get_settings()
        self.client = LLMClient(self.settings)
        self.learner_profile = learner_profile
        self.inject_chat_widget = inject_chat_widget

    def render_node(self, node: EduFlowNode) -> NodeHTMLResponse:
        """将 EduFlowNode 转换为 DSL v2 IR 并编译为 HTML"""
        # 1. 选择算子
        operator_subtype = _select_operator(node)

        # 2. 构建 topic（节点标题 + 知识点）
        topic = f"{node.title}（{node.knowledge_point}）"
        topic_context = _build_topic_context(node)

        # 3. 构建 context（用于一对多映射）
        context = _node_to_context(node)

        # 4. 构建学情（如果没有外部传入，从节点推断）
        learner_profile = self.learner_profile
        if learner_profile is None:
            dl = node.difficulty_level.value if hasattr(node.difficulty_level, "value") else str(node.difficulty_level)
            learner_profile = LearnerProfile(
                difficulty="undergraduate",
                math_background="线性代数+概率论",
                learning_style="visual",
            )

        # 5. 生成 IR
        ir_dict = generate_ir(
            operator_subtype=operator_subtype,
            topic=topic,
            topic_context=topic_context,
            llm_client=self.client,
            context=context,
            learner_profile=learner_profile,
        )

        # 6. 编译 HTML
        html = compile_ir_to_html(
            ir_dict=ir_dict,
            llm_client=self.client,
            inject_chat_widget=self.inject_chat_widget,
        )

        return NodeHTMLResponse(html=html)
