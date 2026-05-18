"""
EduFlow 对比实验配置
支持 DSL版本 × Agent版本 的组合实验
"""

from enum import Enum
from typing import Dict, List, Optional
from dataclasses import dataclass, field


class DSLVersion(str, Enum):
    """DSL/Planner 版本"""
    V1_METADATA = "v1"      # 元数据型：knowledge_type、presentation_mode
    V2_CONTRACT = "v2"      # 契约型：新增 reveal_rule、interaction_type
    V3_ALGEBRAIC = "v3"     # 代数型：Constructor + Slots（范畴论初始代数）


class AgentVersion(str, Enum):
    """HTML Agent 版本"""
    V1_ORIGINAL = "v1"      # 原版：24K prompt
    V2_OPTIMIZED = "v2"     # 优化版：10K prompt + 质量验证
    V3_LAYERED = "v3"       # 分层版：System + Template + Validator
    V4_CONTRACT = "v4"      # 契约执行版：先UI Plan再HTML
    V5_SLOT_FILLER = "v5"   # 槽位填充版：只填槽不自选构造（范畴论）


@dataclass
class DSLConfig:
    """DSL版本配置"""
    version: DSLVersion
    name: str
    planner_prompt_module: str
    contract_fields: List[str]
    has_ui_plan: bool = False
    description: str = ""


@dataclass
class AgentConfig:
    """Agent版本配置"""
    version: AgentVersion
    name: str
    agent_class: str
    prompt_length: int  # 字符数，-1表示动态
    has_validation: bool = False
    generates_ui_plan: bool = False
    description: str = ""


@dataclass
class ExperimentConfig:
    """单次实验配置"""
    experiment_id: str
    dsl_version: DSLVersion
    agent_version: AgentVersion
    test_node_id: str
    record_metrics: bool = True
    save_html: bool = True
    human_eval_required: bool = False


# ============================================================
# 版本注册表
# ============================================================

DSL_VERSIONS: Dict[DSLVersion, DSLConfig] = {
    DSLVersion.V1_METADATA: DSLConfig(
        version=DSLVersion.V1_METADATA,
        name="元数据型DSL",
        planner_prompt_module="planner_zpd_prompt",
        contract_fields=[
            "knowledge_type", "presentation_mode", "theory_tags",
            "interaction_level", "presentation_guidance"
        ],
        has_ui_plan=False,
        description="当前版本：提供教学元数据，但缺少可执行契约"
    ),
    DSLVersion.V2_CONTRACT: DSLConfig(
        version=DSLVersion.V2_CONTRACT,
        name="契约型DSL",
        planner_prompt_module="planner_contract_prompt",
        contract_fields=[
            "reveal_rule", "manipulated_vars", "observed_vars",
            "interaction_type", "feedback_mapping", "layout_schema", "requires"
        ],
        has_ui_plan=False,
        description="改进版：新增揭示契约字段，决策前移"
    ),
    DSLVersion.V3_ALGEBRAIC: DSLConfig(
        version=DSLVersion.V3_ALGEBRAIC,
        name="代数构造子DSL",
        planner_prompt_module="planner_algebraic_prompt",
        contract_fields=[
            "constructor", "slots", "optional_slots",
            "adaptation_trace", "flow_structure"
        ],
        has_ui_plan=False,
        description="范畴论版：用构造子+槽位替代标签推断，结构保持编译"
    ),
}


AGENT_VERSIONS: Dict[AgentVersion, AgentConfig] = {
    AgentVersion.V1_ORIGINAL: AgentConfig(
        version=AgentVersion.V1_ORIGINAL,
        name="原版Agent",
        agent_class="HTMLVisualAgent",
        prompt_length=24986,
        has_validation=False,
        description="当前版本：24K prompt，全局强制约束"
    ),
    AgentVersion.V2_OPTIMIZED: AgentConfig(
        version=AgentVersion.V2_OPTIMIZED,
        name="优化版Agent",
        agent_class="OptimizedHTMLVisualAgent",
        prompt_length=9500,
        has_validation=True,
        description="优化版：压缩prompt，添加质量验证"
    ),
    AgentVersion.V3_LAYERED: AgentConfig(
        version=AgentVersion.V3_LAYERED,
        name="分层版Agent",
        agent_class="LayeredHTMLAgent",
        prompt_length=-1,  # 动态
        has_validation=True,
        description="分层版：System + Template Pack + Validator"
    ),
    AgentVersion.V4_CONTRACT: AgentConfig(
        version=AgentVersion.V4_CONTRACT,
        name="契约执行版Agent",
        agent_class="ContractHTMLAgent",
        prompt_length=-1,
        has_validation=True,
        generates_ui_plan=True,
        description="契约版：先生成UI Plan，再翻译为HTML"
    ),
    AgentVersion.V5_SLOT_FILLER: AgentConfig(
        version=AgentVersion.V5_SLOT_FILLER,
        name="槽位填充版Agent",
        agent_class="SlotFillerHTMLAgent",
        prompt_length=-1,
        has_validation=True,
        generates_ui_plan=False,
        description="范畴论版：构造子决定结构，Agent只填槽位内容"
    ),
}


# ============================================================
# 交互类型枚举（用于契约型DSL）
# ============================================================

class InteractionType(str, Enum):
    """预定义的交互类型"""
    PARAMETER_SWEEP = "parameter_sweep"           # 参数滑动调节
    STEP_PLAYER = "step_player"                   # 步骤播放器
    CLASSIFY_AND_FEEDBACK = "classify_and_feedback"  # 分类+反馈
    DRAG_SORT = "drag_sort"                       # 拖拽排序
    GRAPH_MATRIX_LINKING = "graph_matrix_linking" # 图矩阵双向高亮
    FILL_IN_BLANK = "fill_in_blank"               # 填空
    MULTIPLE_CHOICE = "multiple_choice"           # 选择题
    CODE_PLAYGROUND = "code_playground"           # 代码沙盒
    SCENARIO_SWITCH = "scenario_switch"           # 场景切换
    COMPARISON_TOGGLE = "comparison_toggle"       # 对比切换


class LayoutSchema(str, Enum):
    """预定义的布局模式"""
    SINGLE_COLUMN = "single_column"
    TWO_COLUMN = "two_column"
    THREE_COLUMN = "three_column"
    TOP_BOTTOM = "top_bottom"
    HERO_PLUS_CARDS = "hero_plus_cards"
    DEFINITION_PLUS_DIAGRAM = "definition_plus_diagram"
    COMPARE_LAYOUT = "compare_layout"
    STEP_BY_STEP_LAYOUT = "step_by_step_layout"


class Requires(str, Enum):
    """可选的强化要求（按需触发，非全局强制）"""
    DRAG_SORT = "drag-sort"
    STEP_PLAYER = "step-player"
    PARAMETER_SWEEP = "parameter-sweep"
    NUMERIC_WORKED_EXAMPLE = "numeric-worked-example"
    MATRIX_GRAPH_BIHIGHLIGHT = "matrix-graph-bihighlight"
    THREE_D_VISUALIZATION = "3d-visualization"
    CLASSIFY_AND_FEEDBACK = "classify-and-feedback"
    INLINE_CHECK = "inline-check"
    CODE_WALKTHROUGH = "code-walkthrough"


# ============================================================
# 实验矩阵
# ============================================================

def get_experiment_matrix() -> List[tuple]:
    """生成完整的实验矩阵 (DSL版本, Agent版本)"""
    matrix = []
    for dsl in DSLVersion:
        for agent in AgentVersion:
            matrix.append((dsl, agent))
    return matrix


def get_config_description(dsl_version: DSLVersion, agent_version: AgentVersion) -> str:
    """获取实验组合的描述"""
    dsl_config = DSL_VERSIONS[dsl_version]
    agent_config = AGENT_VERSIONS[agent_version]
    return f"{dsl_config.name} + {agent_config.name}"


# ============================================================
# 假设检验配置
# ============================================================

HYPOTHESES = {
    "H1": {
        "description": "契约型DSL（v2/v3）比元数据型DSL（v1）产生更高的requires_satisfied率",
        "compare": {
            "control": [("v1", "v1"), ("v1", "v2")],
            "treatment": [("v2", "v1"), ("v2", "v2"), ("v3", "v1"), ("v3", "v2")]
        },
        "metric": "requires_satisfied"
    },
    "H2": {
        "description": "契约执行版Agent（v4）比原版Agent（v1）产生更高的interaction_concept_binding",
        "compare": {
            "control": [("v1", "v1"), ("v2", "v1")],
            "treatment": [("v1", "v4"), ("v2", "v4")]
        },
        "metric": "interaction_concept_binding"
    },
    "H3": {
        "description": "分层prompt（v3 Agent）比长prompt（v1 Agent）的generation_time更短",
        "compare": {
            "control": [("v1", "v1"), ("v2", "v1")],
            "treatment": [("v1", "v3"), ("v2", "v3")]
        },
        "metric": "generation_time_sec"
    },
    "H4": {
        "description": "DSL和Agent版本存在交互效应：高版本DSL需要高版本Agent才能发挥优势",
        "compare": {
            "diagonal": [("v1", "v1"), ("v2", "v2"), ("v3", "v3")],
            "off_diagonal": [("v3", "v1"), ("v1", "v3")]
        },
        "metric": "overall_quality_score"
    }
}
