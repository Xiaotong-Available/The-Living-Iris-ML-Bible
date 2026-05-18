"""
DSL v2: Interaction IR Schema - 17个 interaction_pattern 的具体结构定义
替代原来模糊的 object 类型，每个 dataclass 是一个可验证的 IR 结构
"""

from dataclasses import dataclass, field, asdict
from typing import List, Dict, Any, Optional


# ── 学情建模 DSL ──────────────────────────────────────────────

@dataclass
class LearnerProfile:
    """
    学情建模：编码学习者背景，驱动个性化内容生成。

    difficulty 决定整体难度层级：
      - "middle_school"  初中（7-9年级）
      - "high_school"    高中（10-12年级）
      - "undergraduate"  本科
      - "graduate"       硕士/博士

    初中/高中 专属字段：grade, score_band, strong_subjects, interests
    本科/硕士 专属字段：major, research_area, math_background
    """
    difficulty: str = "undergraduate"  # middle_school | high_school | undergraduate | graduate

    # ── 初中/高中专属 ──────────────────────────────────────────
    grade: str = ""           # 如 "初三" "高二"
    score_band: str = ""      # 如 "中等偏上（120-140/150）" "优秀（145+/150）"
    strong_subjects: List[str] = field(default_factory=list)   # 如 ["数学", "物理"]
    weak_subjects: List[str] = field(default_factory=list)     # 如 ["英语"]
    interests: List[str] = field(default_factory=list)         # 如 ["编程", "游戏", "音乐"]

    # ── 本科/硕士专属 ──────────────────────────────────────────
    major: str = ""            # 如 "计算机科学" "统计学" "生物信息学"
    research_area: str = ""    # 硕士专属，如 "自然语言处理" "计算机视觉"
    math_background: str = ""  # 如 "线性代数+概率论" "仅高中数学"

    # ── 通用字段 ───────────────────────────────────────────────
    prior_knowledge: List[str] = field(default_factory=list)   # 已掌握的相关概念
    learning_style: str = ""   # "visual" | "formula" | "code" | "analogy"

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, d: Dict[str, Any]) -> "LearnerProfile":
        return cls(**{k: v for k, v in d.items() if k in cls.__dataclass_fields__})

    def describe(self) -> str:
        """生成自然语言描述，用于注入 LLM prompt"""
        if self.difficulty == "middle_school":
            base = f"初中{self.grade}学生"
            if self.score_band:
                base += f"，成绩{self.score_band}"
            if self.strong_subjects:
                base += f"，擅长{'/'.join(self.strong_subjects)}"
            if self.interests:
                base += f"，兴趣爱好：{'/'.join(self.interests)}"
        elif self.difficulty == "high_school":
            base = f"高中{self.grade}学生"
            if self.score_band:
                base += f"，成绩{self.score_band}"
            if self.strong_subjects:
                base += f"，擅长{'/'.join(self.strong_subjects)}"
            if self.weak_subjects:
                base += f"，薄弱科目：{'/'.join(self.weak_subjects)}"
            if self.interests:
                base += f"，兴趣：{'/'.join(self.interests)}"
        elif self.difficulty == "undergraduate":
            base = f"本科生，专业：{self.major or '未指定'}"
            if self.math_background:
                base += f"，数学背景：{self.math_background}"
            if self.prior_knowledge:
                base += f"，已掌握：{'/'.join(self.prior_knowledge)}"
        else:  # graduate
            base = f"研究生，专业：{self.major or '未指定'}"
            if self.research_area:
                base += f"，研究方向：{self.research_area}"
            if self.math_background:
                base += f"，数学背景：{self.math_background}"
            if self.prior_knowledge:
                base += f"，已掌握：{'/'.join(self.prior_knowledge)}"
        if self.learning_style:
            style_map = {"visual": "偏好可视化", "formula": "偏好公式推导",
                         "code": "偏好代码实现", "analogy": "偏好类比理解"}
            base += f"，{style_map.get(self.learning_style, self.learning_style)}"
        return base


# ── 预设学情模板 ──────────────────────────────────────────────

LEARNER_PRESETS = {
    "undergrad_cs": LearnerProfile(
        difficulty="undergraduate", major="计算机科学",
        math_background="线性代数+概率论+微积分",
        prior_knowledge=["Python编程", "基础机器学习"],
        learning_style="code",
    ),
    "undergrad_stats": LearnerProfile(
        difficulty="undergraduate", major="统计学",
        math_background="线性代数+概率论+数理统计",
        prior_knowledge=["R/Python", "回归分析"],
        learning_style="formula",
    ),
    "undergrad_bio": LearnerProfile(
        difficulty="undergraduate", major="生物信息学",
        math_background="基础线性代数+概率论",
        prior_knowledge=["基础编程", "基因组学基础"],
        learning_style="visual",
    ),
    "grad_ml": LearnerProfile(
        difficulty="graduate", major="机器学习",
        research_area="表示学习",
        math_background="线性代数+概率论+优化理论",
        prior_knowledge=["深度学习", "降维方法", "图神经网络"],
        learning_style="formula",
    ),
    "highschool_stem": LearnerProfile(
        difficulty="high_school", grade="高二",
        score_band="优秀（140+/150）",
        strong_subjects=["数学", "物理"],
        interests=["编程", "人工智能"],
    ),
}


@dataclass
class BaseIR:
    operator_subtype: str = ""
    interaction_pattern: str = ""
    execution_mode: str = "learner_active"
    agency_ratio: float = 0.8
    complexity_shift: int = 0

    # ── 学情字段（可选，由调用方注入）────────────────────────────
    learner_difficulty: str = "undergraduate"   # 对应 LearnerProfile.difficulty
    learner_major: str = ""                     # 专业（本科/硕士）
    learner_grade: str = ""                     # 年级（初中/高中）
    learner_interests: List[str] = field(default_factory=list)  # 兴趣（初中/高中）
    learner_prior: List[str] = field(default_factory=list)      # 已掌握知识

    # ── 叙事字段（每个页面必填）────────────────────────────────
    # 学习者定向：用一两句话回答"这是什么 / 为什么学 / 和我有什么关系"
    learner_hook: str = ""
    # 核心概念简介：2-4 句话，给出直觉解释 + 关键定义，不假设先验知识
    concept_brief: str = ""
    # 关键公式或符号（可选，LaTeX 字符串，没有则留空）
    key_formula: str = ""
    # 前置知识：学这个之前需要知道什么（1-3 个词组）
    prerequisite: List[str] = field(default_factory=list)
    # 学完这个之后自然引出什么（1-2 个词组，用于页面底部"下一步"导航）
    next_step: List[str] = field(default_factory=list)
    # 本页学习目标（1-2 句话，学完后能做什么）
    learning_goal: str = ""

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    def validate(self) -> List[str]:
        errors = []
        rules = {
            "learner_active": lambda r: r >= 0.7,
            "guided_execution": lambda r: 0.4 <= r < 0.7,
            "agent_demonstration": lambda r: r < 0.4,
            "delegated_with_explanation": lambda r: r < 0.4,
        }
        rule = rules.get(self.execution_mode)
        if rule and not rule(self.agency_ratio):
            errors.append(f"agency_ratio={self.agency_ratio} 与 {self.execution_mode} 不匹配")
        return errors


# ── O4: Constraint Perturbation ───────────────────────────────

@dataclass
class DynamicParameterLabIR(BaseIR):
    """O4/parameter_variation"""
    operator_subtype: str = "parameter_variation"
    interaction_pattern: str = "dynamic_parameter_lab"
    agency_ratio: float = 0.8
    parameters: List[Dict] = field(default_factory=list)
    # [{"name":"k","label":"斜率","range":[-5,5],"step":0.1,"default":1.0,"unit":""}]
    interaction_type: str = "slider"
    realtime_update: bool = True
    visualization_type: str = "line_chart"
    show_formula: bool = True
    show_delta: bool = True
    hint_after_idle_seconds: int = 10


@dataclass
class ExtremeCaseSimulatorIR(BaseIR):
    """O4/boundary_stressing"""
    operator_subtype: str = "boundary_stressing"
    interaction_pattern: str = "extreme_case_simulator"
    agency_ratio: float = 0.75
    complexity_shift: int = 1
    normal_case: Dict = field(default_factory=dict)
    extreme_cases: List[Dict] = field(default_factory=list)
    # [{"label":"k→∞","params":{"k":1e6},"expected_behavior":"直线趋于垂直"}]
    allow_custom_input: bool = True
    warn_on_boundary: bool = True
    show_breakdown_explanation: bool = True
    visualization_type: str = "line_chart"
    if_avoids_boundary: str = "prompt_to_explore"


@dataclass
class HypothesisSwapPanelIR(BaseIR):
    """O4/assumption_replacement"""
    operator_subtype: str = "assumption_replacement"
    interaction_pattern: str = "hypothesis_swap_panel"
    agency_ratio: float = 0.7
    complexity_shift: int = 2
    original_assumption: str = ""
    alternatives: List[Dict] = field(default_factory=list)
    # [{"id":"A1","label":"均匀分布","description":"...","consequence":"..."}]
    require_prediction_before_reveal: bool = True
    show_comparison: bool = True
    consequence_display: str = "both"
    highlight_differences: bool = True
    if_wrong_prediction: str = "show_reasoning"


@dataclass
class SoftHardToggleIR(BaseIR):
    """O4/constraint_relaxation"""
    operator_subtype: str = "constraint_relaxation"
    interaction_pattern: str = "soft_hard_toggle"
    execution_mode: str = "guided_execution"
    agency_ratio: float = 0.5
    complexity_shift: int = 1
    constraints: List[Dict] = field(default_factory=list)
    # [{"id":"C1","label":"非负约束","hard":True,"description":"x≥0"}]
    allow_relax: bool = True
    show_solution_space: bool = True
    show_feasibility: bool = True
    visualization_type: str = "scatter"
    if_all_relaxed: str = "warn_trivial_solution"


# ── O1: Abstraction / Instantiation ──────────────────────────

@dataclass
class InvariantDetectionLabIR(BaseIR):
    """O1/pattern_extraction"""
    operator_subtype: str = "pattern_extraction"
    interaction_pattern: str = "invariant_detection_lab"
    agency_ratio: float = 0.85
    complexity_shift: int = 1
    instances: List[Dict] = field(default_factory=list)
    # [{"id":"I1","label":"实例1","data":{...},"visible_features":[...]}]
    hidden_invariant: str = ""
    allow_annotation: bool = True
    allow_hypothesis: bool = True
    reveal_on_correct: bool = True
    show_counterexample_on_wrong: bool = True
    hint_after_n_wrong: int = 3
    viz_slots: List[Dict] = field(default_factory=list)
    # [{"slot_id":"viz_I1","type":"loss_curve","params":{"alpha":0.01,"iterations":100}}]
    # type 可选: loss_curve / scatter / bar / heatmap / surface


@dataclass
class RuleConstructionPromptIR(BaseIR):
    """O1/level_elevation"""
    operator_subtype: str = "level_elevation"
    interaction_pattern: str = "rule_construction_prompt"
    agency_ratio: float = 0.8
    complexity_shift: int = 2
    concrete_examples: List[str] = field(default_factory=list)
    target_abstraction_level: str = ""
    prompt_template: str = ""
    allow_free_text: bool = True
    provide_scaffolding: bool = True
    rubric: List[Dict] = field(default_factory=list)
    # [{"criterion":"包含变量","weight":0.3}]
    model_answer: str = ""
    if_too_specific: str = "prompt_generalize"
    if_too_vague: str = "prompt_specify"
    viz_slots: List[Dict] = field(default_factory=list)
    # [{"slot_id":"viz_ex1","type":"loss_curve","params":{...},"label":"BGD收敛曲线"}]


@dataclass
class FeatureToggleInterfaceIR(BaseIR):
    """O1/selective_suppression"""
    operator_subtype: str = "selective_suppression"
    interaction_pattern: str = "feature_toggle_interface"
    execution_mode: str = "guided_execution"
    agency_ratio: float = 0.6
    features: List[Dict] = field(default_factory=list)
    # [{"id":"F1","label":"特征名","relevant":True,"description":"..."}]
    allow_toggle: bool = True
    show_effect: bool = True
    reveal_on_submit: bool = True
    highlight_relevant: bool = False
    if_irrelevant_selected: str = "gentle_redirect"
    if_relevant_missed: str = "hint_after_2_attempts"


@dataclass
class ExampleGenerationTaskIR(BaseIR):
    """O1/instantiation"""
    operator_subtype: str = "instantiation"
    interaction_pattern: str = "example_generation_task"
    agency_ratio: float = 0.9
    complexity_shift: int = -1
    abstract_rule: str = ""
    constraints: List[str] = field(default_factory=list)
    example_format: Dict = field(default_factory=dict)
    input_type: str = "form"
    allow_multiple: bool = True
    validation_criteria: List[str] = field(default_factory=list)
    show_peer_examples: bool = True
    if_invalid: str = "explain_why_invalid"
    if_trivial: str = "challenge_for_nontrivial"


# ── O2: Representation Shift ──────────────────────────────────

@dataclass
class DualRepresentationViewIR(BaseIR):
    """O2/encoding_shift"""
    operator_subtype: str = "encoding_shift"
    interaction_pattern: str = "dual_representation_view"
    agency_ratio: float = 0.75
    complexity_shift: int = 1
    representation_a: Dict = field(default_factory=dict)
    # {"type":"symbolic","content":"f(x)=ax+b","label":"代数表达式","editable_params":["a","b"]}
    representation_b: Dict = field(default_factory=dict)
    # {"type":"geometric","content":{"plot_type":"line"},"label":"几何图形"}
    linked: bool = True
    allow_manipulation: str = "both"
    sync_on_change: bool = True
    highlight_correspondence: bool = True
    show_mapping_labels: bool = True
    if_only_uses_one: str = "prompt_to_use_other"


@dataclass
class TransformViewSwitchIR(BaseIR):
    """O2/coordinate_reframing"""
    operator_subtype: str = "coordinate_reframing"
    interaction_pattern: str = "transform_view_switch"
    execution_mode: str = "guided_execution"
    agency_ratio: float = 0.55
    complexity_shift: int = 1
    views: List[Dict] = field(default_factory=list)
    # [{"id":"V1","label":"笛卡尔坐标系","transform":None,"description":"..."}]
    current_view: str = ""
    allow_switch: bool = True
    show_transform_animation: bool = True
    show_invariants: bool = True
    explain_transform: bool = True
    if_confused: str = "show_step_by_step_transform"


@dataclass
class MultiViewPanelIR(BaseIR):
    """O2/perspective_shift"""
    operator_subtype: str = "perspective_shift"
    interaction_pattern: str = "multi_view_panel"
    execution_mode: str = "guided_execution"
    agency_ratio: float = 0.5
    complexity_shift: int = 1
    perspectives: List[Dict] = field(default_factory=list)
    # [{"id":"P1","label":"几何视角","key_insight":"...","content":{...}}]
    layout: str = "tabs"
    allow_compare: bool = True
    require_visit_all: bool = False
    synthesis_prompt: str = ""
    show_connections: bool = True
    if_visits_all: str = "trigger_synthesis_question"


# ── O3: Structural Recomposition ─────────────────────────────

@dataclass
class ExpandableStructureGraphIR(BaseIR):
    """O3/decomposition"""
    operator_subtype: str = "decomposition"
    interaction_pattern: str = "expandable_structure_graph"
    execution_mode: str = "agent_demonstration"
    agency_ratio: float = 0.35
    complexity_shift: int = -1
    root_node: Dict = field(default_factory=dict)
    # {"id":"root","label":"概念","children":[{"id":"c1","label":"子概念","children":[...]}]}
    max_depth: int = 3
    initially_expanded: int = 1
    allow_expand: bool = True
    allow_collapse: bool = True
    show_on_hover: bool = True
    show_relationship_labels: bool = True
    highlight_path: bool = True
    if_expands_all_at_once: str = "suggest_focus"


@dataclass
class DragAndCombineWorkspaceIR(BaseIR):
    """O3/composition - 概念图构建工作台"""
    operator_subtype: str = "composition"
    interaction_pattern: str = "drag_and_combine_workspace"
    agency_ratio: float = 0.85
    complexity_shift: int = 1
    
    # 分层概念库（新增）
    concept_tiers: List[Dict] = field(default_factory=list)
    # [
    #   {
    #     "tier": "input",
    #     "label": "输入层",
    #     "concepts": [
    #       {
    #         "id": "high_dim_data",
    #         "label": "高维数据",
    #         "icon": "🎲",
    #         "type": "data_source",
    #         "description": "原始高维数据点",
    #         "input_type": null,
    #         "output_type": "data_matrix"
    #       }
    #     ]
    #   }
    # ]
    
    # 兼容性规则（新增）
    compatibility_rules: Dict[str, List[str]] = field(default_factory=dict)
    # {"high_dim_data": ["distance_metric", "knn_graph"]}
    
    # 标准流程（用于验证，新增）
    standard_pipelines: List[Dict] = field(default_factory=list)
    # [{"name": "Isomap流程", "path": ["high_dim_data", "knn_graph", "isomap", "low_dim_embed"]}]
    
    # 旧字段（向后兼容）
    components: List[Dict] = field(default_factory=list)
    target_structure: Dict = field(default_factory=dict)
    allow_drag: bool = True
    allow_connect: bool = True
    validate_on_connect: bool = True
    show_compatibility: bool = True
    show_result_preview: bool = True
    if_invalid_combination: str = "explain_why_incompatible"
    if_correct_combination: str = "ask_what_emerged"


@dataclass
class ReorderablePipelineIR(BaseIR):
    """O3/reordering"""
    operator_subtype: str = "reordering"
    interaction_pattern: str = "reorderable_pipeline"
    agency_ratio: float = 0.8
    steps: List[Dict] = field(default_factory=list)
    # [{"id":"S1","label":"步骤名","description":"...","hint":"..."}]
    correct_order: List[str] = field(default_factory=list)
    allow_drag_reorder: bool = True
    show_step_details: bool = True
    allow_submit: bool = True
    show_correct_on_submit: bool = True
    explain_order_rationale: bool = True
    if_wrong_order: str = "highlight_first_error"
    if_correct: str = "ask_why_this_order"


# ── O5: Structural Mapping ────────────────────────────────────

@dataclass
class ParallelStructureViewIR(BaseIR):
    """O5/isomorphic_mapping"""
    operator_subtype: str = "isomorphic_mapping"
    interaction_pattern: str = "parallel_structure_view"
    agency_ratio: float = 0.75
    complexity_shift: int = 2
    domain_a: Dict = field(default_factory=dict)
    # {"label":"领域A","elements":[{"id":"a1","label":"..."}]}
    domain_b: Dict = field(default_factory=dict)
    isomorphism_map: Dict = field(default_factory=dict)
    # {"a1": "b1", "a2": "b2"}  (正确映射，学习者不可见)
    allow_draw_mapping: bool = True
    reveal_mapping: bool = False
    validate_on_connect: bool = True
    show_structural_property: bool = True
    if_partial_correct: str = "confirm_correct_part"
    if_all_correct: str = "ask_what_is_preserved"


@dataclass
class AnalogyMappingBoardIR(BaseIR):
    """O5/analogical_transfer"""
    operator_subtype: str = "analogical_transfer"
    interaction_pattern: str = "analogy_mapping_board"
    agency_ratio: float = 0.8
    complexity_shift: int = 2
    source_domain: Dict = field(default_factory=dict)
    # {"label":"已知领域","problem":"...","solution":"...","structure":{...}}
    target_domain: Dict = field(default_factory=dict)
    # {"label":"新领域","problem":"...","solution":None}  (solution待学习者填写)
    show_source_solution: bool = True
    require_mapping_first: bool = True
    allow_free_text_solution: bool = True
    show_structural_alignment: bool = True
    if_skips_mapping: str = "require_mapping_step"
    if_correct_transfer: str = "ask_what_made_it_work"


@dataclass
class EmbeddingVisualizerIR(BaseIR):
    """O5/structural_embedding"""
    operator_subtype: str = "structural_embedding"
    interaction_pattern: str = "embedding_visualizer"
    execution_mode: str = "guided_execution"
    agency_ratio: float = 0.45
    complexity_shift: int = 1
    inner_structure: Dict = field(default_factory=dict)
    # {"label":"子结构","elements":[...],"properties":[...]}
    outer_structure: Dict = field(default_factory=dict)
    # {"label":"外部结构","elements":[...],"embedding_map":{...}}
    show_embedding_map: bool = True
    highlight_preserved_properties: bool = True
    show_lost_properties: bool = True
    allow_zoom: bool = True
    if_misidentifies_embedding: str = "show_counterexample"


# ============================================================
# IR 工厂函数：根据 operator_subtype 创建对应 IR 实例
# ============================================================

IR_CLASS_MAP = {
    "parameter_variation":   DynamicParameterLabIR,
    "boundary_stressing":    ExtremeCaseSimulatorIR,
    "assumption_replacement": HypothesisSwapPanelIR,
    "constraint_relaxation": SoftHardToggleIR,
    "pattern_extraction":    InvariantDetectionLabIR,
    "level_elevation":       RuleConstructionPromptIR,
    "selective_suppression": FeatureToggleInterfaceIR,
    "instantiation":         ExampleGenerationTaskIR,
    "encoding_shift":        DualRepresentationViewIR,
    "coordinate_reframing":  TransformViewSwitchIR,
    "perspective_shift":     MultiViewPanelIR,
    "decomposition":         ExpandableStructureGraphIR,
    "composition":           DragAndCombineWorkspaceIR,
    "reordering":            ReorderablePipelineIR,
    "isomorphic_mapping":    ParallelStructureViewIR,
    "analogical_transfer":   AnalogyMappingBoardIR,
    "structural_embedding":  EmbeddingVisualizerIR,
}


def build_ir(operator_subtype: str, **kwargs) -> BaseIR:
    """根据算子子类型创建对应的 IR 实例"""
    cls = IR_CLASS_MAP.get(operator_subtype)
    if cls is None:
        raise ValueError(f"未知算子: {operator_subtype}。可用: {list(IR_CLASS_MAP.keys())}")
    ir = cls(**kwargs)
    errors = ir.validate()
    if errors:
        raise ValueError(f"IR 验证失败: {errors}")
    return ir
