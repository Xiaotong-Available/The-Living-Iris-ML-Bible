"""
LLM agents used across the EduFlow DSL backend.

新的组织结构（按DSL版本配对）：
- v1: 默认版本 (planner_base.py + v1_planner_zpd.py + v1_html_agent.py)
- v2: 契约版本 (v2_planner.py + v2_html_agent.py)
- v3: 代数构造子版本 (v3_planner.py + v3_html_agent.py)
"""

# === DSL v1 (默认版本/ZPD调控) ===
from .v1_html_agent import HTMLVisualAgent
from .v1_planner_zpd import PLANNER_ZPD_SYSTEM_PROMPT

# === DSL v2 (契约版本) ===
from .v2_html_agent import ContractHTMLAgent
from .v2_planner import PLANNER_CONTRACT_SYSTEM_PROMPT
from .v2_dsl_html_agent import DSLV2HTMLAgent

# === DSL v3 (代数构造子版本) ===
from .v3_html_agent import SlotFillerHTMLAgent
from .v3_planner import PLANNER_ALGEBRAIC_SYSTEM_PROMPT

# === 通用组件 ===
from .planner_base import LessonPlannerAgent
from .lesson_plan_doc_agent import LessonPlanDocumentAgent
from .md_agent import MarkdownScriptAgent
from .quality_checker import HTMLQualityChecker, QualityCheckResult
from .interaction_templates import InteractionTemplateLibrary, interaction_library
from .node_quality_standards import NodeQualityStandards, quality_standards

__all__ = [
    # === DSL v1 ===
    "HTMLVisualAgent",           # v1 HTML Agent (自由度最高)
    "PLANNER_ZPD_SYSTEM_PROMPT", # v1 Planner Prompt (ZPD调控)
    
    # === DSL v2 ===
    "ContractHTMLAgent",              # v2 HTML Agent (契约执行)
    "PLANNER_CONTRACT_SYSTEM_PROMPT", # v2 Planner Prompt (契约型)
    
    # === DSL v3 ===
    "SlotFillerHTMLAgent",            # v3 HTML Agent (槽位填充)
    "PLANNER_ALGEBRAIC_SYSTEM_PROMPT",# v3 Planner Prompt (代数构造子)
    
    # === 通用组件 ===
    "LessonPlannerAgent",        # Planner基类
    "MarkdownScriptAgent",       # Markdown生成器
    "LessonPlanDocumentAgent",   # 文档生成器
    
    # === 质量工具 ===
    "HTMLQualityChecker",
    "QualityCheckResult",
    "InteractionTemplateLibrary",
    "interaction_library",
    "NodeQualityStandards",
    "quality_standards",
]

