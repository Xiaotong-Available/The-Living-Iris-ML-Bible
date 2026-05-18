"""
DSL v2: Operator Registry + 一对多映射表

15个子算子注册表。每个算子有：
  - interaction_pattern: 默认（兜底）pattern
  - pattern_candidates: 候选 pattern 列表，含选择条件

选择逻辑由 select_pattern(subtype, context) 实现：
  context 字段：
    data_type      : "numerical" | "categorical" | "structural" | "textual"
    agency_ratio   : float 0~1（覆盖默认值）
    learner_level  : "beginner" | "intermediate" | "advanced"
    n_instances    : int（实例/案例数量）
    has_formula    : bool（是否涉及公式）
    is_comparison  : bool（是否需要对比多个方案）
"""

from enum import Enum
from typing import Dict, Any, List, Optional


class StructuralLevel(str, Enum):
    PRE_STRUCTURAL = "pre_structural"       # 0
    UNI_STRUCTURAL = "uni_structural"       # 1
    MULTI_STRUCTURAL = "multi_structural"   # 2
    RELATIONAL = "relational"               # 3
    EXTENDED_ABSTRACT = "extended_abstract" # 4

    def numeric(self) -> int:
        return {
            "pre_structural": 0, "uni_structural": 1,
            "multi_structural": 2, "relational": 3, "extended_abstract": 4,
        }[self.value]


class ExecutionMode(str, Enum):
    LEARNER_ACTIVE = "learner_active"                       # agency_ratio >= 0.7
    GUIDED_EXECUTION = "guided_execution"                   # 0.4 ~ 0.7
    AGENT_DEMONSTRATION = "agent_demonstration"             # < 0.4
    DELEGATED_WITH_EXPLANATION = "delegated_with_explanation"  # < 0.4 + explanation


EXECUTION_MODE_RULES = {
    ExecutionMode.LEARNER_ACTIVE: lambda r: r >= 0.7,
    ExecutionMode.GUIDED_EXECUTION: lambda r: 0.4 <= r < 0.7,
    ExecutionMode.AGENT_DEMONSTRATION: lambda r: r < 0.4,
    ExecutionMode.DELEGATED_WITH_EXPLANATION: lambda r: r < 0.4,
}


def validate_agency_ratio(mode: ExecutionMode, ratio: float) -> bool:
    return EXECUTION_MODE_RULES[mode](ratio)


# ============================================================
# 15个子算子注册表（硬编码，不可由 LLM 修改）
# ============================================================

OPERATOR_REGISTRY: Dict[str, Dict[str, Any]] = {
    # ── O1: Abstraction / Instantiation ──────────────────────
    "pattern_extraction": {
        "operator_type": "O1",
        "description": "从多个实例中提取共同规律",
        "complexity_shift": +1,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.85,
        "interaction_pattern": "invariant_detection_lab",
        "pattern_candidates": [
            # 默认：多实例对比，找不变量
            {"pattern": "invariant_detection_lab",
             "condition": "default",
             "description": "多实例对比，归纳不变量（适合数值/曲线数据）"},
            # 数据是分类/离散型：用特征开关界面更直观
            {"pattern": "feature_toggle_interface",
             "condition": "data_type == 'categorical'",
             "description": "离散特征开关，观察哪些特征决定分类"},
            # 实例数量少（≤2）且需要对比：用双表征视图
            {"pattern": "dual_representation_view",
             "condition": "n_instances <= 2 and is_comparison",
             "description": "两个实例并排对比，突出差异"},
        ],
    },
    "level_elevation": {
        "operator_type": "O1",
        "description": "将具体概念提升到更高抽象层",
        "complexity_shift": +2,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.80,
        "interaction_pattern": "rule_construction_prompt",
        "pattern_candidates": [
            # 默认：引导学习者自己写出规则
            {"pattern": "rule_construction_prompt",
             "condition": "default",
             "description": "开放式规则构建提示（适合高 agency）"},
            # 初学者 / 低 agency：先看例子再归纳，用不变量检测实验室
            {"pattern": "invariant_detection_lab",
             "condition": "learner_level == 'beginner' or agency_ratio < 0.6",
             "description": "先观察实例再归纳，降低认知负荷"},
            # 涉及多个抽象层级的结构关系：用嵌入可视化
            {"pattern": "embedding_visualizer",
             "condition": "has_formula and learner_level == 'advanced'",
             "description": "展示具体→抽象的嵌套结构关系"},
        ],
    },
    "selective_suppression": {
        "operator_type": "O1",
        "description": "忽略无关特征，聚焦核心属性",
        "complexity_shift": 0,
        "requires_active_execution": False,
        "default_execution_mode": ExecutionMode.GUIDED_EXECUTION,
        "default_agency_ratio": 0.60,
        "interaction_pattern": "feature_toggle_interface",
    },
    "instantiation": {
        "operator_type": "O1",
        "description": "将抽象规则具体化为实例",
        "complexity_shift": -1,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.90,
        "interaction_pattern": "example_generation_task",
    },
    # ── O2: Representation Shift ──────────────────────────────
    "encoding_shift": {
        "operator_type": "O2",
        "description": "在不同表征形式间转换（符号/图形/数值）",
        "complexity_shift": +1,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.75,
        "interaction_pattern": "dual_representation_view",
    },
    "coordinate_reframing": {
        "operator_type": "O2",
        "description": "切换坐标系或参考框架",
        "complexity_shift": +1,
        "requires_active_execution": False,
        "default_execution_mode": ExecutionMode.GUIDED_EXECUTION,
        "default_agency_ratio": 0.55,
        "interaction_pattern": "transform_view_switch",
    },
    "perspective_shift": {
        "operator_type": "O2",
        "description": "从不同视角审视同一对象",
        "complexity_shift": +1,
        "requires_active_execution": False,
        "default_execution_mode": ExecutionMode.GUIDED_EXECUTION,
        "default_agency_ratio": 0.50,
        "interaction_pattern": "multi_view_panel",
    },
    # ── O3: Structural Recomposition ─────────────────────────
    "decomposition": {
        "operator_type": "O3",
        "description": "将复杂结构分解为子结构",
        "complexity_shift": -1,
        "requires_active_execution": False,
        "default_execution_mode": ExecutionMode.AGENT_DEMONSTRATION,
        "default_agency_ratio": 0.35,
        "interaction_pattern": "expandable_structure_graph",
    },
    "composition": {
        "operator_type": "O3",
        "description": "将子结构组合为更大结构",
        "complexity_shift": +1,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.85,
        "interaction_pattern": "drag_and_combine_workspace",
    },
    "reordering": {
        "operator_type": "O3",
        "description": "重新排列步骤或元素顺序",
        "complexity_shift": 0,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.80,
        "interaction_pattern": "reorderable_pipeline",
    },
    # ── O4: Constraint Perturbation ───────────────────────────
    "parameter_variation": {
        "operator_type": "O4",
        "description": "改变参数值，观察结果变化",
        "complexity_shift": 0,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.80,
        "interaction_pattern": "dynamic_parameter_lab",
        "pattern_candidates": [
            # 默认：滑块实时调参
            {"pattern": "dynamic_parameter_lab",
             "condition": "default",
             "description": "滑块实时调参，观察曲线/结果变化"},
            # 需要对比多个参数配置：用不变量检测实验室（多实例对比）
            {"pattern": "invariant_detection_lab",
             "condition": "is_comparison and n_instances >= 3",
             "description": "多参数配置并排对比，归纳规律"},
            # 参数是离散的约束条件：用软硬约束切换
            {"pattern": "soft_hard_toggle",
             "condition": "data_type == 'categorical'",
             "description": "离散约束开关，观察可行域变化"},
        ],
    },
    "boundary_stressing": {
        "operator_type": "O4",
        "description": "测试极端情况和边界条件",
        "complexity_shift": +1,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.75,
        "interaction_pattern": "extreme_case_simulator",
    },
    "assumption_replacement": {
        "operator_type": "O4",
        "description": "替换核心假设，观察系统变化",
        "complexity_shift": +2,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.70,
        "interaction_pattern": "hypothesis_swap_panel",
        "pattern_candidates": [
            # 默认：替换假设，预测后果
            {"pattern": "hypothesis_swap_panel",
             "condition": "default",
             "description": "替换假设，预测并验证后果"},
            # 假设是数值参数（如学习率）：用动态参数实验室更直观
            {"pattern": "dynamic_parameter_lab",
             "condition": "data_type == 'numerical'",
             "description": "数值假设用滑块调节，实时观察影响"},
            # 假设是结构性约束：用软硬约束切换
            {"pattern": "soft_hard_toggle",
             "condition": "data_type == 'structural'",
             "description": "结构约束开关，探索解空间变化"},
        ],
    },
    "constraint_relaxation": {
        "operator_type": "O4",
        "description": "放松约束条件，探索解空间扩展",
        "complexity_shift": +1,
        "requires_active_execution": False,
        "default_execution_mode": ExecutionMode.GUIDED_EXECUTION,
        "default_agency_ratio": 0.50,
        "interaction_pattern": "soft_hard_toggle",
    },
    # ── O5: Structural Mapping ────────────────────────────────
    "isomorphic_mapping": {
        "operator_type": "O5",
        "description": "识别两个领域间的结构同构",
        "complexity_shift": +2,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.75,
        "interaction_pattern": "parallel_structure_view",
        "pattern_candidates": [
            # 默认：两列并排，连线建立映射
            {"pattern": "parallel_structure_view",
             "condition": "default",
             "description": "两域并排，学习者拖线建立映射关系"},
            # 有明确类比故事（source/target domain）：用类比映射板
            {"pattern": "analogy_mapping_board",
             "condition": "data_type == 'textual'",
             "description": "叙事性类比，先理解源域再迁移"},
            # 一个结构嵌套在另一个内：用嵌入可视化
            {"pattern": "embedding_visualizer",
             "condition": "data_type == 'structural'",
             "description": "嵌套结构关系可视化"},
        ],
    },
    "analogical_transfer": {
        "operator_type": "O5",
        "description": "将已知领域的解法迁移到新领域",
        "complexity_shift": +2,
        "requires_active_execution": True,
        "default_execution_mode": ExecutionMode.LEARNER_ACTIVE,
        "default_agency_ratio": 0.80,
        "interaction_pattern": "analogy_mapping_board",
        "pattern_candidates": [
            # 默认：类比映射板（叙事性源域→目标域）
            {"pattern": "analogy_mapping_board",
             "condition": "default",
             "description": "叙事类比，建立源域→目标域的结构映射"},
            # 两个领域结构高度对称：用并行结构视图更清晰
            {"pattern": "parallel_structure_view",
             "condition": "is_comparison",
             "description": "对称结构并排，强调一一对应关系"},
            # 迁移涉及多视角理解：用多视图面板
            {"pattern": "multi_view_panel",
             "condition": "learner_level == 'advanced'",
             "description": "多视角审视迁移关系，适合高阶学习者"},
        ],
    },
    "structural_embedding": {
        "operator_type": "O5",
        "description": "将一个结构嵌入到更大结构中",
        "complexity_shift": +1,
        "requires_active_execution": False,
        "default_execution_mode": ExecutionMode.GUIDED_EXECUTION,
        "default_agency_ratio": 0.45,
        "interaction_pattern": "embedding_visualizer",
    },
}

# 快速查询：operator_subtype → 默认 interaction_pattern（兼容旧代码）
OPERATOR_TO_PATTERN: Dict[str, str] = {
    k: v["interaction_pattern"] for k, v in OPERATOR_REGISTRY.items()
}

# 快速查询：interaction_pattern → operator_subtype（反向，取默认映射）
PATTERN_TO_OPERATOR: Dict[str, str] = {
    v["interaction_pattern"]: k for k, v in OPERATOR_REGISTRY.items()
}

# 一对多候选表：operator_subtype → List[{pattern, condition, description}]
PATTERN_CANDIDATES: Dict[str, List[Dict[str, str]]] = {
    k: v.get("pattern_candidates", [{"pattern": v["interaction_pattern"], "condition": "default", "description": ""}])
    for k, v in OPERATOR_REGISTRY.items()
}

# 按 operator_type 分组
OPERATORS_BY_TYPE: Dict[str, list] = {}
for subtype, meta in OPERATOR_REGISTRY.items():
    t = meta["operator_type"]
    OPERATORS_BY_TYPE.setdefault(t, []).append(subtype)


def get_operator(subtype: str) -> Dict[str, Any]:
    if subtype not in OPERATOR_REGISTRY:
        raise KeyError(f"未知算子: {subtype}。可用算子: {list(OPERATOR_REGISTRY.keys())}")
    return OPERATOR_REGISTRY[subtype]


def get_pattern(subtype: str) -> str:
    """返回默认 pattern（兼容旧代码）"""
    return get_operator(subtype)["interaction_pattern"]


def get_complexity_shift(subtype: str) -> int:
    return get_operator(subtype)["complexity_shift"]


def validate_level_jump(from_level: StructuralLevel, to_level: StructuralLevel) -> bool:
    """检查认知层级跳跃是否合法（不超过2级）"""
    return abs(to_level.numeric() - from_level.numeric()) <= 2


# ============================================================
# 一对多映射：select_pattern()
# ============================================================

def select_pattern(
    subtype: str,
    context: Optional[Dict[str, Any]] = None,
) -> str:
    """
    根据上下文从候选 pattern 中选择最合适的一个。

    context 支持的键：
      data_type      : "numerical" | "categorical" | "structural" | "textual"
      agency_ratio   : float  (0~1)
      learner_level  : "beginner" | "intermediate" | "advanced"
      n_instances    : int
      has_formula    : bool
      is_comparison  : bool

    选择规则：
      1. 遍历 pattern_candidates 列表（按定义顺序）
      2. 跳过 condition == "default" 的项（兜底）
      3. 对每个 condition 字符串做 eval，context 变量注入局部命名空间
      4. 第一个匹配的 condition 胜出
      5. 若无匹配，返回默认 pattern
    """
    if subtype not in OPERATOR_REGISTRY:
        raise KeyError(f"未知算子: {subtype}")

    # 无 context 时直接返回默认 pattern，不走条件判断
    if not context:
        return OPERATOR_REGISTRY[subtype]["interaction_pattern"]

    ctx = context
    # 注入默认值，防止 eval 时 KeyError
    ns = {
        "data_type":     ctx.get("data_type", "numerical"),
        "agency_ratio":  ctx.get("agency_ratio", OPERATOR_REGISTRY[subtype]["default_agency_ratio"]),
        "learner_level": ctx.get("learner_level", "intermediate"),
        "n_instances":   ctx.get("n_instances", 3),
        "has_formula":   ctx.get("has_formula", False),
        "is_comparison": ctx.get("is_comparison", False),
    }

    candidates = PATTERN_CANDIDATES.get(subtype, [])
    default_pattern = OPERATOR_REGISTRY[subtype]["interaction_pattern"]

    for candidate in candidates:
        condition = candidate.get("condition", "default")
        if condition == "default":
            continue
        try:
            if eval(condition, {"__builtins__": {}}, ns):  # noqa: S307
                return candidate["pattern"]
        except Exception:
            continue  # condition eval 失败时跳过

    return default_pattern


def list_pattern_candidates(subtype: str) -> List[Dict[str, str]]:
    """返回算子的所有候选 pattern 及其条件说明"""
    return PATTERN_CANDIDATES.get(subtype, [])


def explain_selection(
    subtype: str,
    context: Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    """
    返回选择结果及原因，便于调试和日志记录。
    """
    selected = select_pattern(subtype, context)
    candidates = PATTERN_CANDIDATES.get(subtype, [])
    matched_candidate = next(
        (c for c in candidates if c["pattern"] == selected), None
    )
    return {
        "subtype": subtype,
        "context": context or {},
        "selected_pattern": selected,
        "reason": matched_candidate.get("description", "") if matched_candidate else "",
        "all_candidates": [c["pattern"] for c in candidates],
    }
