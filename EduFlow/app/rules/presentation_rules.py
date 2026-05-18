"""
知识点类型 → 呈现形式映射。
"""

from __future__ import annotations

from typing import Dict, List

from app.models import KnowledgeType, PresentationMode


DEFAULT_PRESENTATION_RULES: Dict[KnowledgeType, Dict[str, List[PresentationMode]]] = {
    KnowledgeType.fact: {
        "primary": [PresentationMode.table, PresentationMode.timeline],
        "alternatives": [PresentationMode.flashcards, PresentationMode.story_card],
        "theory_tags": [["dual_coding", "retrieval_practice"], ["spacing"]],
    },
    KnowledgeType.concept: {
        "primary": [
            PresentationMode.concept_map,
            PresentationMode.definition_plus_diagram,
        ],
        "alternatives": [PresentationMode.analogy_panel, PresentationMode.positive_negative_examples],
        "theory_tags": [["schema_theory", "dual_coding"], ["analogy", "cognitive_load"]],
    },
    KnowledgeType.procedure: {
        "primary": [PresentationMode.step_flow, PresentationMode.code_walkthrough],
        "alternatives": [
            PresentationMode.pseudo_interactive_steps,
            PresentationMode.video_demo_placeholder,
        ],
        "theory_tags": [["worked_example", "cognitive_apprenticeship"]],
    },
    KnowledgeType.principle: {
        "primary": [
            PresentationMode.cause_effect_diagram,
            PresentationMode.layered_explanation,
        ],
        "alternatives": [PresentationMode.simulation_screenshot],
        "theory_tags": [["causal_reasoning", "dual_coding"]],
    },
    KnowledgeType.application: {
        "primary": [
            PresentationMode.scenario_task_card,
            PresentationMode.case_list,
        ],
        "alternatives": [PresentationMode.case_comparison],
        "theory_tags": [["situated_learning", "transfer"]],
    },
    KnowledgeType.metacognition: {
        "primary": [PresentationMode.kwl_chart, PresentationMode.reflection_prompts],
        "alternatives": [PresentationMode.strategy_checklist],
        "theory_tags": [["metacognition", "self_regulation"]],
    },
    KnowledgeType.emotion_value: {
        "primary": [PresentationMode.story_reflection, PresentationMode.scenario_question],
        "alternatives": [PresentationMode.value_dilemma_card],
        "theory_tags": [["affective_domain", "value_clarification"]],
    },
}


def suggest_presentation_mode(knowledge_type: KnowledgeType) -> PresentationMode:
    """根据知识点类型推荐一个主呈现形式。"""

    config = DEFAULT_PRESENTATION_RULES.get(knowledge_type)
    if not config:
        return PresentationMode.concept_map
    return config["primary"][0]


def suggest_theory_tags(knowledge_type: KnowledgeType) -> List[str]:
    """返回与知识点类型匹配的首选理论标签列表。"""

    config = DEFAULT_PRESENTATION_RULES.get(knowledge_type)
    if not config:
        return ["dual_coding"]
    theory_groups = config.get("theory_tags") or []
    return theory_groups[0] if theory_groups else ["dual_coding"]


__all__ = [
    "DEFAULT_PRESENTATION_RULES",
    "suggest_presentation_mode",
    "suggest_theory_tags",
]


