"""
Pydantic 数据模型与枚举定义。

该模块是整个系统的“单一数据源”，三类 Agent 与路由都依赖这里的 Schema。
"""

from __future__ import annotations

from enum import Enum
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field, validator
import statistics


class NodeType(str, Enum):
    intro = "intro"
    concept_explain = "concept_explain"
    fact_review = "fact_review"
    procedure_demo = "procedure_demo"
    example_walkthrough = "example_walkthrough"
    comparison_activity = "comparison_activity"
    guided_practice = "guided_practice"
    independent_practice = "independent_practice"
    reflection = "reflection"
    application_task = "application_task"
    summary = "summary"
    assessment_checkpoint = "assessment_checkpoint"


class KnowledgeType(str, Enum):
    fact = "fact"
    concept = "concept"
    procedure = "procedure"
    principle = "principle"
    application = "application"
    metacognition = "metacognition"
    emotion_value = "emotion_value"


class BloomLevel(str, Enum):
    remember = "remember"
    understand = "understand"
    apply = "apply"
    analyze = "analyze"
    evaluate = "evaluate"
    create = "create"


class PresentationMode(str, Enum):
    # fact
    table = "table"
    timeline = "timeline"
    flashcards = "flashcards"
    story_card = "story_card"
    # concept
    concept_map = "concept_map"
    definition_plus_diagram = "definition_plus_diagram"
    analogy_panel = "analogy_panel"
    positive_negative_examples = "positive_negative_examples"
    # procedure
    step_flow = "step_flow"
    code_walkthrough = "code_walkthrough"
    pseudo_interactive_steps = "pseudo_interactive_steps"
    video_demo_placeholder = "video_demo_placeholder"
    # principle
    cause_effect_diagram = "cause_effect_diagram"
    layered_explanation = "layered_explanation"
    simulation_screenshot = "simulation_screenshot"
    # application
    case_list = "case_list"
    scenario_task_card = "scenario_task_card"
    case_comparison = "case_comparison"
    # metacognition
    kwl_chart = "kwl_chart"
    reflection_prompts = "reflection_prompts"
    strategy_checklist = "strategy_checklist"
    # emotion_value
    story_reflection = "story_reflection"
    scenario_question = "scenario_question"
    value_dilemma_card = "value_dilemma_card"


class InteractionLevel(str, Enum):
    none = "none"
    low = "low"
    medium = "medium"
    high = "high"


class AssessmentMode(str, Enum):
    none = "none"
    inline_check = "inline_check"
    quick_quiz = "quick_quiz"
    open_reflection = "open_reflection"


class DifficultyLevel(str, Enum):
    intro = "intro"
    core = "core"
    challenge = "challenge"


class AgentHooks(BaseModel):
    html_agent: bool = Field(default=True, description="是否需要 HTML Agent 渲染")
    markdown_agent: bool = Field(default=True, description="是否需要 Markdown Agent 渲染")

    class Config:
        extra = "allow"


class WhatYouDo(BaseModel):
    """用户交互操作描述（用户友好）"""
    action: str = Field(..., description="用户会做什么操作，如'点击不同网页节点'")
    observe: str = Field(..., description="用户会观察到什么，如'观察排名分数的计算过程'")
    explore: Optional[str] = Field(None, description="（可选）用户可以探索什么")
    
    class Config:
        extra = "allow"


class EduFlowNode(BaseModel):
    # === 基础字段 ===
    node_id: str
    lesson_id: str
    title: str
    node_type: NodeType
    knowledge_point: str
    learning_goal: str
    duration_min: int = Field(ge=1, description="该片段预计耗时（分钟）")
    prerequisite_nodes: List[str] = Field(default_factory=list)
    next_nodes: List[str] = Field(default_factory=list)
    
    # === 用户友好字段（新增，用于前端展示）===
    reveal_rule: Optional[str] = Field(
        None,
        description="核心规则/因果关系（用户可见），如'重要网页 = 被更多重要网页链接'"
    )
    what_you_see: Optional[List[str]] = Field(
        None,
        description="用户会看到的可视化内容列表（用户可见），如['早期搜索引擎结果', 'Google结果', '链接网络图']"
    )
    what_you_do: Optional[WhatYouDo] = Field(
        None,
        description="用户会进行的交互操作（用户可见）"
    )
    
    # === 技术实现字段（主要供 Agent 使用）===
    knowledge_type: KnowledgeType
    bloom_level: BloomLevel
    presentation_mode: PresentationMode
    interaction_level: InteractionLevel
    assessment_mode: AssessmentMode
    assessment_brief: Optional[str] = None
    visual_intent: str
    theory_tags: List[str] = Field(default_factory=list)
    difficulty_level: DifficultyLevel
    agent_hooks: AgentHooks
    html_layout_hint: Optional[str] = None
    markdown_style: Optional[str] = None
    presentation_guidance: Optional[Dict[str, Any]] = Field(
        default=None,
        description="详细的呈现指导，包含内容生成要点、理论依据、具体呈现要求等，用于指导HTML/Markdown Agent生成高质量内容"
    )
    adaptive_params: Optional[AdaptiveParams] = Field(
        None,
        description="根据学情自适应调整的参数"
    )

    @validator("next_nodes", "prerequisite_nodes", pre=True, each_item=True)
    def strip_node_ids(cls, value: str) -> str:
        return value.strip() if isinstance(value, str) else value


class LearningContext(BaseModel):
    """学情上下文数据，用于认知区间调控（ZPD）"""
    # 整体统计
    participation_rate: Optional[float] = Field(None, description="作业参与率")
    average_score: Optional[float] = Field(None, description="平均分")
    score_std: Optional[float] = Field(None, description="分数标准差，反映两极分化程度")
    
    # 维度得分
    execution_score: Optional[float] = Field(None, description="执行能力平均分")
    knowledge_score: Optional[float] = Field(None, description="知识掌握平均分")
    code_quality_score: Optional[float] = Field(None, description="代码质量平均分")
    
    # 知识点掌握情况（字典：知识点名称 -> 平均分）
    knowledge_mastery: Dict[str, float] = Field(default_factory=dict, description="各知识点平均分")
    
    # 薄弱点列表
    weak_points: List[str] = Field(default_factory=list, description="普遍薄弱的知识点")
    common_misconceptions: List[str] = Field(default_factory=list, description="常见误解")
    improvement_areas: List[str] = Field(default_factory=list, description="需要提升的方面")
    
    # AI洞察（可选）
    ai_insights: Optional[str] = Field(None, description="AI生成的学情分析洞察")
    
    class Config:
        extra = "allow"


class AdaptiveParams(BaseModel):
    """节点自适应参数，基于学情动态调整"""
    target_difficulty_adjusted: bool = Field(
        False, 
        description="是否根据学情调整了难度"
    )
    scaffolding_level: str = Field(
        "medium", 
        description="脚手架支持级别：minimal/medium/heavy"
    )
    misconception_addressed: Optional[str] = Field(
        None,
        description="本节点针对性纠正的误解"
    )
    mastery_threshold: Optional[float] = Field(
        None,
        description="该知识点在学情中的掌握度（0-100）"
    )
    
    class Config:
        extra = "allow"


class PlanLessonRequest(BaseModel):
    lesson_id: str
    lesson_title: str
    lesson_outline: str
    knowledge_points: Optional[List[str]] = None
    target_students: Optional[str] = None
    time_budget_min: int = Field(ge=10, description="课时总时长（分钟）")
    node_count: Optional[int] = Field(9, ge=8, le=10, description="节点数量（8-10个）")
    learning_context: Optional[LearningContext] = Field(
        None, 
        description="学情分析数据，用于认知区间调控"
    )


class PlanLessonResponse(BaseModel):
    lesson_id: str
    lesson_title: str
    nodes: List[EduFlowNode]


class OutlineLessonRequest(BaseModel):
    lesson_title: str = Field(..., description="课程名称/主题")
    lesson_outline: str = Field(..., description="教学大纲或课节描述")
    time_budget_min: int = Field(ge=10, description="课时总时长（分钟）")
    lesson_id: Optional[str] = Field(default=None, description="可选的外部 lesson_id")
    knowledge_points: Optional[List[str]] = Field(
        default=None, description="可选：预先拆好的知识点列表"
    )
    target_students: Optional[str] = Field(
        default=None, description="可选：面向的学生画像"
    )
    render_html: bool = Field(default=True, description="是否渲染 HTML 片段")
    render_markdown: bool = Field(default=True, description="是否渲染 Markdown 脚本")


class OutlineLessonResponse(BaseModel):
    plan: PlanLessonResponse
    html_fragments: Dict[str, str] = Field(default_factory=dict)
    markdown_scripts: Dict[str, str] = Field(default_factory=dict)


class NodeHTMLResponse(BaseModel):
    html: str


class NodeMarkdownResponse(BaseModel):
    markdown: str


__all__ = [
    "AdaptiveParams",
    "AgentHooks",
    "AssessmentMode",
    "BloomLevel",
    "DifficultyLevel",
    "EduFlowNode",
    "InteractionLevel",
    "KnowledgeType",
    "LearningContext",
    "NodeHTMLResponse",
    "NodeMarkdownResponse",
    "NodeType",
    "PlanLessonRequest",
    "PlanLessonResponse",
    "OutlineLessonRequest",
    "OutlineLessonResponse",
    "PresentationMode",
]



