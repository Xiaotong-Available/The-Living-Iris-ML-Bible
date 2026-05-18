"""
EduFlow 对比实验框架

用于测试不同版本的 DSL（Planner）和 HTML Agent 组合的效果。

使用方法：
    # 单次实验
    python -m experiments.runner --node test_concept_01 --dsl v1 --agent v2
    
    # 矩阵实验
    python -m experiments.runner --matrix
    
    # 列出测试节点
    python -m experiments.runner --list
"""

from .config import (
    DSLVersion,
    AgentVersion,
    DSL_VERSIONS,
    AGENT_VERSIONS,
    InteractionType,
    LayoutSchema,
    Requires,
    get_experiment_matrix,
)

from .test_nodes import (
    TEST_NODES,
    EDGE_CASE_NODES,
    get_test_node,
    get_all_test_node_ids,
    convert_to_eduflow_node,
)

from .evaluator import (
    HTMLEvaluator,
    EvaluationMetrics,
    evaluate_html,
    compare_results,
    generate_report,
)

from .runner import ExperimentRunner

__all__ = [
    "DSLVersion",
    "AgentVersion",
    "DSL_VERSIONS",
    "AGENT_VERSIONS",
    "InteractionType",
    "LayoutSchema",
    "Requires",
    "get_experiment_matrix",
    "TEST_NODES",
    "EDGE_CASE_NODES",
    "get_test_node",
    "get_all_test_node_ids",
    "convert_to_eduflow_node",
    "HTMLEvaluator",
    "EvaluationMetrics",
    "evaluate_html",
    "compare_results",
    "generate_report",
    "ExperimentRunner",
]
