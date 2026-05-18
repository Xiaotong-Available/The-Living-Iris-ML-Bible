"""
规则模块，当前主要提供知识点类型到呈现形式的默认映射。
"""

from .presentation_rules import (
    DEFAULT_PRESENTATION_RULES,
    suggest_presentation_mode,
    suggest_theory_tags,
)

__all__ = [
    "DEFAULT_PRESENTATION_RULES",
    "suggest_presentation_mode",
    "suggest_theory_tags",
]


