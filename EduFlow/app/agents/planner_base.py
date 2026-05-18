"""Lesson Planner Agent implementation."""

from __future__ import annotations

import json
from dataclasses import dataclass
import re
from typing import Any, Dict, List, Optional

from ..config import Settings, get_settings
from ..llm import LLMClient
from ..models import (
    AdaptiveParams,
    AgentHooks,
    AssessmentMode,
    BloomLevel,
    DifficultyLevel,
    EduFlowNode,
    InteractionLevel,
    KnowledgeType,
    LearningContext,
    NodeType,
    PlanLessonRequest,
    PlanLessonResponse,
    PresentationMode,
)
from ..rules import suggest_presentation_mode, suggest_theory_tags
from .v1_planner_zpd import (
    PLANNER_ZPD_SYSTEM_PROMPT,
    prepare_learning_context_summary,
)
from .v2_planner import PLANNER_CONTRACT_SYSTEM_PROMPT
from .v3_planner import PLANNER_ALGEBRAIC_SYSTEM_PROMPT

KNOWLEDGE_TYPE_ALIASES: Dict[str, KnowledgeType] = {
    "fact": KnowledgeType.fact,
    "factual": KnowledgeType.fact,
    "concept": KnowledgeType.concept,
    "conceptual": KnowledgeType.concept,
    "theory": KnowledgeType.concept,
    "procedure": KnowledgeType.procedure,
    "procedural": KnowledgeType.procedure,
    "skill": KnowledgeType.procedure,
    "application": KnowledgeType.application,
    "practice": KnowledgeType.application,
    "analysis": KnowledgeType.application,
    "case": KnowledgeType.application,
    "principle": KnowledgeType.principle,
    "metacognition": KnowledgeType.metacognition,
    "reflection": KnowledgeType.metacognition,
    "affective": KnowledgeType.emotion_value,
    "value": KnowledgeType.emotion_value,
}

DEFAULT_NODE_TYPE_BY_KNOWLEDGE: Dict[KnowledgeType, NodeType] = {
    KnowledgeType.fact: NodeType.fact_review,
    KnowledgeType.concept: NodeType.concept_explain,
    KnowledgeType.procedure: NodeType.procedure_demo,
    KnowledgeType.application: NodeType.application_task,
    KnowledgeType.principle: NodeType.comparison_activity,
    KnowledgeType.metacognition: NodeType.summary,
    KnowledgeType.emotion_value: NodeType.reflection,
}

PLANNER_SYSTEM_PROMPT = """
你是一名资深的教学设计专家兼课程编排师，擅长把一节课拆分成若干符合
"EduFlow Node v0.1"规范的教学片段。请牢记以下原则：

- 行为即节点：每个节点描述课堂中的一个具体教学行为，而不是抽象理论名词。
- 理论作标签：认知/教育理论只作为 metadata（theory_tags）出现。
- 参数可调：按照给定 schema 填写每个字段，供 HTML/Markdown agent 下游使用。
- 输出严格 JSON：整体返回 {lesson_id, lesson_title, nodes[]}，节点字段必须齐全且枚举值合法。
- 合理分配时长：**节点数量约 8–10 个**（用户可指定），保持教学流程简洁清晰，总时长接近请求的 time_budget_min。
- 串联流程：next_nodes / prerequisite_nodes 形成至少一条主线，node_id 需有序（如 L1-S1-S3……）。
- 呈现形式：根据 knowledge_type 选择匹配的 presentation_mode，并给出合适的 theory_tags。

【微颗粒 DSL 约束】
1. **Micro-behavior**：每个节点只承担单一教学动作（比如"观察 PCA 投影示意图"或"拖拽排序 PCA 步骤"）。时长 ≤12 分钟，文本描述 ≤150 字。
2. **知识点标注**：`knowledge_point` 必须采用 `[KPxx] 名称` 格式（例如 `[KP01] PCA 特征值排序`），以保证同一知识点在多节点间名称统一。
3. **用户友好字段（必填）**：
   - `reveal_rule`：用一句话说明本节点要让学生理解的核心规则/因果关系，如"重要网页 = 被更多重要网页链接的网页"
   - `what_you_see`：列出用户会看到的可视化内容，如["1990年代搜索引擎结果", "Google搜索结果", "网页链接网络图"]
   - `what_you_do`：描述用户的交互操作，包含三个部分：
     * `action`: 用户会做什么操作，如"点击不同网页节点"
     * `observe`: 用户会观察到什么，如"观察该网页的PageRank分数如何计算"
     * `explore`（可选）: 用户可以探索什么，如"调整链接关系，观察排名变化"
4. **可视化/交互约束**：
   - 至少 50% 的节点专注于"单一可视化或交互组件"，例如"概念图"、"坐标系示意"、"拖拽排序"、"矩阵-图双向高亮"。
   - `html_layout_hint` 与 `presentation_guidance.content_requirements` 中必须显式写出需要的组件关键字（如 `requires: svg-concept-map + drag-sort`），方便 HTML Agent 精准执行。
   - `presentation_guidance` 各字段（theoretical_basis / content_requirements / visual_design_hints / interaction_suggestions）每项 1-3 条要点，使用短句，突出"要画什么 / 要做什么交互 / 校验标准"。
5. **认知链条**：在 remember → understand → apply → analyze/evaluate 的节奏上，把原本"一个大节点"的任务拆成 5-7 个连续节点。例如"讲公式"与"算一次公式"必须是两个节点。
6. **多模态兜底**：若知识点天生适合图表或流程，必须至少产出一个纯视觉节点；程序/操作类必须至少有一个节点专门描述"常见错误/对比示例"。
7. **评估与交互**：assessment_mode ≠ none 的节点需提供明确的互动意图，并在 `assessment_brief` 中概括检查方式，避免泛泛而谈。

【推荐的教学骨架结构】
为了确保教学节奏合理，建议按以下比例分配节点类型（可根据实际情况调整）：

1. **导入节点（intro）**：10-15%
   - node_type: "intro"
   - bloom_level: "remember"
   - interaction_level: "low"
   - assessment_mode: "none"
   - presentation_mode: "story_card" 或 "timeline"
   - 作用：引起注意，激发兴趣

2. **概念讲解节点（concept_explain）**：25-35%
   - node_type: "concept_explain"
   - bloom_level: "understand"
   - interaction_level: "medium"
   - assessment_mode: "inline_check"
   - presentation_mode: "concept_map" 或 "definition_plus_diagram"
   - 作用：建立核心概念框架

3. **案例走查节点（example_walkthrough）**：15-25%
   - node_type: "example_walkthrough"
   - bloom_level: "apply"
   - interaction_level: "medium"
   - assessment_mode: "inline_check"
   - presentation_mode: "scenario_task_card" 或 "case_list"
   - 作用：在真实场景中应用概念

4. **结构化练习节点（guided_practice）**：15-25%
   - node_type: "guided_practice"
   - bloom_level: "apply"
   - interaction_level: "high"
   - assessment_mode: "quick_quiz"
   - presentation_mode: "step_flow"
   - 作用：动手操作，巩固技能

5. **总结反思节点（summary）**：10-15%
   - node_type: "summary"
   - bloom_level: "analyze" 或 "evaluate"
   - interaction_level: "medium"
   - assessment_mode: "open_reflection"
   - presentation_mode: "reflection_prompts"
   - 作用：整合知识，引导迁移

【重要要求】
- 必须保证节点类型多样性：不能所有节点都是 "concept_explain"
- 必须保证认知层次递进：从 remember → understand → apply → analyze/evaluate
- 第一个节点应该是 intro，最后一个节点应该是 summary
- 中间必须至少包含一个 example_walkthrough 或 guided_practice
"""


@dataclass
class _MockNodeSpec:
    node_type: NodeType
    knowledge_type: KnowledgeType
    bloom_level: BloomLevel
    interaction_level: InteractionLevel
    assessment_mode: AssessmentMode
    difficulty_level: DifficultyLevel
    presentation_mode: Optional[PresentationMode] = None
    html_layout_hint: Optional[str] = None
    markdown_style: Optional[str] = "teacher_script"
    assessment_brief: Optional[str] = None
    ratio: float = 1.0
    title_template: str = "{kp}"
    goal_template: str = "围绕 {kp} 达成清晰理解。"
    visual_intent_template: str = "用直观方式理解 {kp}。"


class LessonPlannerAgent:
    """Convert lesson outlines to EduFlow Node sequences."""

    def __init__(self, settings: Optional[Settings] = None, llm_client: Optional[LLMClient] = None):
        self.settings = settings or get_settings()
        self.llm_client = llm_client or LLMClient(self.settings)

    def plan_lesson(self, request: PlanLessonRequest) -> PlanLessonResponse:
        if self.settings.enable_mock_mode or not self.llm_client.available:
            return self._mock_plan(request)

        # 根据DSL版本选择系统提示词
        dsl_version = self.settings.dsl_version.lower()
        
        if dsl_version in ("v3", "algebraic"):
            system_prompt = PLANNER_ALGEBRAIC_SYSTEM_PROMPT
            print("📋 Planner使用: DSL v3 (代数构造子)")
        elif dsl_version in ("v2", "contract"):
            system_prompt = PLANNER_CONTRACT_SYSTEM_PROMPT
            print("📋 Planner使用: DSL v2 (契约型)")
        elif dsl_version in ("v1", "zpd"):
            system_prompt = PLANNER_ZPD_SYSTEM_PROMPT
            print("📋 Planner使用: DSL v1 (ZPD调控)")
        else:
            # 默认使用v2
            system_prompt = PLANNER_CONTRACT_SYSTEM_PROMPT
            print(f"📋 Planner使用: DSL v2 (默认，原版本'{dsl_version}')")
        
        # 准备用户消息（各DSL版本自己处理学情上下文）
        user_content = self._prepare_user_content(request)
        
        raw = self.llm_client.chat_completion(
            system_prompt,
            user_content,
            model=self.settings.planner_model,
            response_format="json_object",
        )
        
        parsed = self._parse_llm_json(raw)
        normalized = self._normalize_plan(parsed, request)

        return PlanLessonResponse(**normalized)

    def _prepare_user_content(self, request: PlanLessonRequest) -> str:
        """准备用户输入内容，如果有学情上下文则添加学情摘要"""
        payload_dict = {
            "lesson_id": request.lesson_id,
            "lesson_title": request.lesson_title,
            "lesson_outline": request.lesson_outline,
            "knowledge_points": request.knowledge_points or [],
            "target_students": request.target_students,
            "time_budget_min": request.time_budget_min,
            "node_count": request.node_count or 9,
        }
        
        # 如果有学情上下文，添加学情摘要
        learning_summary = ""
        if request.learning_context:
            learning_summary = prepare_learning_context_summary(request.learning_context)
        
        # 组合payload
        base_content = json.dumps(payload_dict, ensure_ascii=False, indent=2)
        
        if learning_summary:
            return base_content + "\n\n" + learning_summary
        return base_content
    
    # ------------------------------------------------------------------ #
    # Mock fallback
    # ------------------------------------------------------------------ #
    def _mock_plan(self, request: PlanLessonRequest) -> PlanLessonResponse:
        knowledge_points = self._derive_knowledge_points(request)
        specs = self._default_specs()
        total_ratio = sum(spec.ratio for spec in specs)
        nodes: List[EduFlowNode] = []
        previous_id: Optional[str] = None

        for idx, spec in enumerate(specs, start=1):
            kp = knowledge_points[min(idx - 1, len(knowledge_points) - 1)]
            node_id = f"{request.lesson_id}-S{idx:02d}"
            duration = max(
                3,
                round(request.time_budget_min * spec.ratio / total_ratio),
            )
            presentation_mode = spec.presentation_mode or suggest_presentation_mode(spec.knowledge_type)
            theory_tags = suggest_theory_tags(spec.knowledge_type)

            node = EduFlowNode(
                node_id=node_id,
                lesson_id=request.lesson_id,
                title=self._render_template(spec.title_template, kp),
                node_type=spec.node_type,
                knowledge_point=kp,
                knowledge_type=spec.knowledge_type,
                learning_goal=self._render_template(spec.goal_template, kp),
                bloom_level=spec.bloom_level,
                duration_min=duration,
                prerequisite_nodes=[previous_id] if previous_id else [],
                next_nodes=[],
                presentation_mode=presentation_mode,
                interaction_level=spec.interaction_level,
                assessment_mode=spec.assessment_mode,
                assessment_brief=spec.assessment_brief,
                visual_intent=self._render_template(spec.visual_intent_template, kp),
                theory_tags=theory_tags,
                difficulty_level=spec.difficulty_level,
                agent_hooks=AgentHooks(html_agent=True, markdown_agent=True),
                html_layout_hint=spec.html_layout_hint,
                markdown_style=spec.markdown_style,
            )
            if previous_id:
                # Update previous node next_nodes linkage
                nodes[-1].next_nodes = [node_id]
            nodes.append(node)
            previous_id = node_id

        return PlanLessonResponse(
            lesson_id=request.lesson_id,
            lesson_title=request.lesson_title,
            nodes=nodes,
        )

    def _derive_knowledge_points(self, request: PlanLessonRequest) -> List[str]:
        """从请求中提取知识点列表，支持多种来源。"""
        if request.knowledge_points:
            return request.knowledge_points
        
        outline = request.lesson_outline.strip()
        if not outline:
            return [request.lesson_title]
        
        # 尝试从大纲中解析带数字前缀的知识点（如 "1. 图的基本概念"）
        numbered_points = []
        lines = [seg.strip() for seg in outline.split("\n") if seg.strip()]
        
        for line in lines:
            # 匹配 "1. "、"1、"、"（1）" 等格式
            match = re.match(r'^[（(]?\d+[）).、]\s*(.+)', line)
            if match:
                numbered_points.append(match.group(1).strip("。:：;；"))
        
        if numbered_points:
            return numbered_points
        
        # 如果没有数字前缀，按行切分，最多取前5个
        sentences = [seg.strip("。:：;；") for seg in lines if seg.strip()]
        return sentences[:5] or [request.lesson_title]

    def _default_specs(self) -> List[_MockNodeSpec]:
        return [
            _MockNodeSpec(
                node_type=NodeType.intro,
                knowledge_type=KnowledgeType.fact,
                bloom_level=BloomLevel.remember,
                interaction_level=InteractionLevel.low,
                assessment_mode=AssessmentMode.none,
                difficulty_level=DifficultyLevel.intro,
                presentation_mode=PresentationMode.story_card,
                html_layout_hint="attention_hook_card",
                ratio=0.12,
                title_template="引起注意：{kp}",
                goal_template="让学生快速感知 {kp} 的重要性。",
                visual_intent_template="用生动引子和故事化信息激发对 {kp} 的兴趣。",
            ),
            _MockNodeSpec(
                node_type=NodeType.concept_explain,
                knowledge_type=KnowledgeType.concept,
                bloom_level=BloomLevel.understand,
                interaction_level=InteractionLevel.medium,
                assessment_mode=AssessmentMode.inline_check,
                assessment_brief="请学生用一句话解释核心概念。",
                difficulty_level=DifficultyLevel.core,
                presentation_mode=PresentationMode.concept_map,
                html_layout_hint="two_column_explain_plus_diagram",
                ratio=0.32,
                title_template="核心概念分层图：{kp}",
                goal_template="学生能绘制或描述 {kp} 的关键层次关系。",
                visual_intent_template="用概念图澄清 {kp} 的组成要素与联系。",
            ),
            _MockNodeSpec(
                node_type=NodeType.example_walkthrough,
                knowledge_type=KnowledgeType.application,
                bloom_level=BloomLevel.apply,
                interaction_level=InteractionLevel.medium,
                assessment_mode=AssessmentMode.inline_check,
                assessment_brief="让学生在案例中标记概念对应位置。",
                difficulty_level=DifficultyLevel.core,
                presentation_mode=PresentationMode.scenario_task_card,
                html_layout_hint="example_plus_annotation",
                ratio=0.2,
                title_template="案例走查：{kp} 的现场应用",
                goal_template="学生能在具体场景中识别 {kp} 的运作方式。",
                visual_intent_template="把抽象 {kp} 放到真实任务中，强化迁移。",
            ),
            _MockNodeSpec(
                node_type=NodeType.guided_practice,
                knowledge_type=KnowledgeType.procedure,
                bloom_level=BloomLevel.apply,
                interaction_level=InteractionLevel.high,
                assessment_mode=AssessmentMode.quick_quiz,
                assessment_brief="小测：独立完成关键步骤并自检。",
                difficulty_level=DifficultyLevel.core,
                presentation_mode=PresentationMode.step_flow,
                html_layout_hint="step_cards_with_icons",
                markdown_style="student_handout",
                ratio=0.2,
                title_template="结构化练习：动手操作 {kp}",
                goal_template="学生按步骤完成与 {kp} 相关的操作流程。",
                visual_intent_template="分步卡片帮助学生逐步完成 {kp}。",
            ),
            _MockNodeSpec(
                node_type=NodeType.summary,
                knowledge_type=KnowledgeType.metacognition,
                bloom_level=BloomLevel.analyze,
                interaction_level=InteractionLevel.medium,
                assessment_mode=AssessmentMode.open_reflection,
                assessment_brief="写 2 句反思：我掌握了什么？下一步怎么做？",
                difficulty_level=DifficultyLevel.challenge,
                presentation_mode=PresentationMode.reflection_prompts,
                html_layout_hint="summary_reflection_board",
                ratio=0.16,
                title_template="反思与迁移：整理 {kp}",
                goal_template="学生能总结 {kp} 的关键洞察并规划下一步。",
                visual_intent_template="通过反思提示巩固 {kp} 并引导自我调节。",
            ),
        ]

    @staticmethod
    def _render_template(template: str, knowledge_point: str) -> str:
        return template.format(kp=knowledge_point)

    @staticmethod
    def _parse_llm_json(raw: str) -> dict:
        """Attempt to coerce the LLM response into valid JSON."""
        candidates = [raw.strip()]

        fenced = LessonPlannerAgent._extract_code_fence(raw)
        if fenced:
            candidates.append(fenced)

        brace = LessonPlannerAgent._extract_brace_payload(raw)
        if brace:
            candidates.append(brace)

        for idx, candidate in enumerate(candidates):
            if not candidate:
                continue
            try:
                return json.loads(candidate)
            except json.JSONDecodeError as e:
                # 只在所有候选都失败时才打印错误
                if idx == len(candidates) - 1:
                    print(f"\n❌ JSON解析失败: {str(e)[:100]}")
                    print(f"   响应长度: {len(raw)} 字符")
                continue
        
        raise ValueError("LLM 返回的 JSON 不合法: 无法从响应中解析出 JSON 对象")

    @staticmethod
    def _extract_code_fence(raw: str) -> Optional[str]:
        # 尝试匹配markdown代码块
        match = re.search(r"```(?:json)?\s*(.*?)```", raw, re.DOTALL | re.IGNORECASE)
        if match:
            content = match.group(1).strip()
            # 移除可能的markdown注释
            if content.startswith('//') or content.startswith('#'):
                lines = content.split('\n')
                content = '\n'.join(line for line in lines if not line.strip().startswith(('//','#')))
            return content
        return None

    @staticmethod
    def _extract_brace_payload(raw: str) -> Optional[str]:
        start = raw.find("{")
        end = raw.rfind("}")
        if start != -1 and end != -1 and start < end:
            return raw[start : end + 1].strip()
        return None

    # ------------------------------------------------------------------ #
    # Normalization helpers
    # ------------------------------------------------------------------ #
    def _normalize_plan(self, raw_plan: Dict[str, Any], request: PlanLessonRequest) -> Dict[str, Any]:
        plan = dict(raw_plan)
        derived_kps = self._derive_knowledge_points(request)

        plan_lesson_id = plan.get("lesson_id") or request.lesson_id
        plan_title = plan.get("lesson_title") or request.lesson_title
        raw_nodes = plan.get("nodes") or []

        normalized_nodes: List[Dict[str, Any]] = []
        previous_node: Optional[Dict[str, Any]] = None

        for idx, raw_node in enumerate(raw_nodes, start=1):
            node = dict(raw_node or {})
            node_id = node.get("node_id") or f"{plan_lesson_id}-S{idx:02d}"

            knowledge_point = node.get("knowledge_point") or derived_kps[min(idx - 1, len(derived_kps) - 1)]
            knowledge_type = self._normalize_knowledge_type(node.get("knowledge_type"))
            node_type = self._normalize_node_type(node.get("node_type"), knowledge_type)

            node["node_id"] = node_id
            node["lesson_id"] = node.get("lesson_id") or plan_lesson_id
            node["knowledge_point"] = knowledge_point
            node["knowledge_type"] = knowledge_type
            node["node_type"] = node_type
            node["title"] = node.get("title") or f"{knowledge_point} 学习节点"
            node["learning_goal"] = node.get("learning_goal") or f"掌握 {knowledge_point} 的核心概念。"
            node["visual_intent"] = node.get("visual_intent") or f"用可视化方式理解 {knowledge_point}。"
            node["duration_min"] = self._coerce_positive_int(node.get("duration_min"), default=5)

            node["bloom_level"] = self._ensure_enum(BloomLevel, node.get("bloom_level"), BloomLevel.understand)
            node["interaction_level"] = self._ensure_enum(
                InteractionLevel, node.get("interaction_level"), InteractionLevel.medium
            )
            node["assessment_mode"] = self._ensure_enum(
                AssessmentMode, node.get("assessment_mode"), AssessmentMode.inline_check
            )
            node["difficulty_level"] = self._ensure_enum(
                DifficultyLevel, node.get("difficulty_level"), DifficultyLevel.core
            )

            node["presentation_mode"] = self._ensure_enum(
                PresentationMode,
                node.get("presentation_mode"),
                suggest_presentation_mode(knowledge_type),
            )
            node["assessment_brief"] = node.get("assessment_brief")
            node["theory_tags"] = self._normalize_str_list(
                node.get("theory_tags"),
                default=suggest_theory_tags(knowledge_type),
            )

            # 应用 theory_tags 的结构约束
            node = self._apply_theory_constraints(node, node["theory_tags"])

            # 根据 node_type 动态配置 AgentHooks
            # 确保 node_type 是 NodeType 枚举
            if isinstance(node_type, NodeType):
                hooks_config = self._configure_agent_hooks(node_type)
            else:
                # 如果是字符串，先转换为枚举
                try:
                    node_type_enum = NodeType(node_type) if isinstance(node_type, str) else NodeType.concept_explain
                    hooks_config = self._configure_agent_hooks(node_type_enum)
                except (ValueError, AttributeError):
                    hooks_config = {"html_agent": True, "markdown_agent": True}
            
            agent_hooks = node.get("agent_hooks") or {}
            # 如果 LLM 没有指定，使用默认配置；否则保留 LLM 的配置
            if not agent_hooks:
                node["agent_hooks"] = hooks_config
            else:
                node["agent_hooks"] = {
                    "html_agent": bool(agent_hooks.get("html_agent", hooks_config["html_agent"])),
                    "markdown_agent": bool(agent_hooks.get("markdown_agent", hooks_config["markdown_agent"])),
                }
            node["html_layout_hint"] = node.get("html_layout_hint")
            node["markdown_style"] = node.get("markdown_style")
            
            # 生成详细的呈现指导
            node["presentation_guidance"] = self._generate_presentation_guidance(
                knowledge_type=knowledge_type,
                presentation_mode=node["presentation_mode"],
                theory_tags=node.get("theory_tags", []),
                visual_intent=node.get("visual_intent", ""),
            )

            prereq = self._normalize_str_list(node.get("prerequisite_nodes"))
            if not prereq and previous_node:
                prereq = [previous_node["node_id"]]
            node["prerequisite_nodes"] = prereq

            next_nodes = self._normalize_str_list(node.get("next_nodes"))
            node["next_nodes"] = next_nodes

            if previous_node:
                prev_next = previous_node.get("next_nodes") or []
                if not prev_next:
                    previous_node["next_nodes"] = [node_id]
                elif node_id not in prev_next:
                    previous_node["next_nodes"] = prev_next + [node_id]

            normalized_nodes.append(node)
            previous_node = node

        # 强制行为多样性和认知节奏
        normalized_nodes = self._enforce_behavioral_diversity(normalized_nodes)

        plan["lesson_id"] = plan_lesson_id
        plan["lesson_title"] = plan_title
        plan["nodes"] = normalized_nodes

        return plan

    @staticmethod
    def _coerce_positive_int(value: Any, default: int) -> int:
        try:
            ivalue = int(value)
            if ivalue > 0:
                return ivalue
        except (TypeError, ValueError):
            pass
        return default

    def _normalize_knowledge_type(self, value: Any) -> KnowledgeType:
        if isinstance(value, KnowledgeType):
            return value
        if isinstance(value, str):
            key = value.strip().lower()
            try:
                return KnowledgeType(key)
            except ValueError:
                if key in KNOWLEDGE_TYPE_ALIASES:
                    return KNOWLEDGE_TYPE_ALIASES[key]
        return KnowledgeType.concept

    def _normalize_node_type(self, value: Any, knowledge_type: KnowledgeType) -> NodeType:
        if isinstance(value, NodeType):
            return value
        if isinstance(value, str):
            key = value.strip().lower()
            for member in NodeType:
                if member.value == key:
                    return member
        return DEFAULT_NODE_TYPE_BY_KNOWLEDGE.get(knowledge_type, NodeType.concept_explain)

    @staticmethod
    def _normalize_str_list(value: Any, default: Optional[List[str]] = None) -> List[str]:
        if isinstance(value, list):
            return [str(item).strip() for item in value if isinstance(item, (str, int))]
        if value is None:
            return list(default or [])
        return [str(value).strip()]

    @staticmethod
    def _ensure_enum(enum_cls, value: Any, default):
        if isinstance(value, enum_cls):
            return value
        if isinstance(value, str):
            key = value.strip().lower()
            for member in enum_cls:
                if member.value == key or member.name.lower() == key:
                    return member
        return default

    def _apply_theory_constraints(
        self, node: Dict[str, Any], theory_tags: List[str]
    ) -> Dict[str, Any]:
        """根据 theory_tags 应用结构约束，影响 presentation_mode、node_type 等。"""
        theory_lower = [tag.lower().replace(" ", "_") for tag in theory_tags]
        
        # 辅助函数：标准化枚举值
        def _get_enum_value(value: Any, enum_cls):
            if isinstance(value, enum_cls):
                return value.value
            if isinstance(value, str):
                return value
            return str(value)
        
        current_presentation = _get_enum_value(node.get("presentation_mode"), PresentationMode)
        current_node_type = _get_enum_value(node.get("node_type"), NodeType)
        
        # 认知负荷理论：要求分步呈现或缩短时长
        if any("cognitive_load" in tag or "认知负荷" in tag for tag in theory_lower):
            if current_presentation not in [
                PresentationMode.step_flow.value,
                PresentationMode.layered_explanation.value,
            ]:
                node["presentation_mode"] = PresentationMode.step_flow.value
            # 如果时长超过15分钟，建议拆分
            if node.get("duration_min", 0) > 15:
                node["duration_min"] = min(node.get("duration_min", 15), 15)
        
        # 类比推理：要求类比面板
        if any("analogy" in tag or "类比" in tag for tag in theory_lower):
            node["presentation_mode"] = PresentationMode.analogy_panel.value
        
        # 工作样例效应：优先 example_walkthrough
        if any("worked_example" in tag or "工作样例" in tag for tag in theory_lower):
            if current_node_type == NodeType.concept_explain.value:
                node["node_type"] = NodeType.example_walkthrough.value
        
        # 情境学习：要求场景任务卡
        if any("situated" in tag or "情境" in tag for tag in theory_lower):
            if current_presentation not in [
                PresentationMode.scenario_task_card.value,
                PresentationMode.case_list.value,
            ]:
                node["presentation_mode"] = PresentationMode.scenario_task_card.value
        
        return node

    def _generate_presentation_guidance(
        self,
        knowledge_type: KnowledgeType,
        presentation_mode: Any,
        theory_tags: List[str],
        visual_intent: str,
    ) -> Dict[str, Any]:
        """
        根据知识点类型和呈现模式生成详细的呈现指导。
        基于"知识呈现逻辑.md"中的理论依据和最佳实践。
        """
        # 标准化presentation_mode为字符串
        if isinstance(presentation_mode, PresentationMode):
            mode_str = presentation_mode.value
        else:
            mode_str = str(presentation_mode)
        
        guidance = {
            "knowledge_type": knowledge_type.value if isinstance(knowledge_type, KnowledgeType) else str(knowledge_type),
            "presentation_mode": mode_str,
            "theoretical_basis": [],
            "content_requirements": [],
            "visual_design_hints": [],
            "interaction_suggestions": [],
        }
        
        # 根据knowledge_type生成基础指导
        if knowledge_type == KnowledgeType.fact:
            guidance["theoretical_basis"].extend([
                "双重编码理论：信息同时以视觉和语言形式呈现时，比只以单一形式呈现更容易被记住和提取。",
                "记忆编码特异性原则：结构化表格将事实按'维度'编码，后续提取时，学生可通过'维度线索'快速定位记忆。",
                "Ebbinghaus间隔重复理论：记忆的遗忘曲线是'先快后慢'，在遗忘临界点进行复习，能将短期记忆转化为长期记忆。",
            ])
            if mode_str in ["table", "timeline"]:
                guidance["content_requirements"].extend([
                    "将零散的事实通过视觉线索组织起来，使用结构化表格或时间轴",
                    "支持按维度筛选和分类，便于学生后续提取记忆",
                ])
                guidance["visual_design_hints"].extend([
                    "使用信息图表将语言信息（事实）与视觉图像（图表、图标）相结合",
                    "时间轴应清晰标注关键时间点和事件",
                ])
            elif mode_str == "flashcards":
                guidance["content_requirements"].extend([
                    "利用间隔重复算法进行巩固，设计记忆卡片（闪卡）",
                    "卡片正面显示问题或关键词，背面显示答案或详细说明",
                ])
            elif mode_str == "story_card":
                guidance["content_requirements"].extend([
                    "将枯燥的事实编织成一个有情节的故事",
                    "利用大脑天生的叙事理解能力，提供组织和意义",
                ])
                guidance["theoretical_basis"].append(
                    "情节记忆与组织加工：大脑对故事和有情节的信息记忆更深，因为故事提供了组织和意义。"
                )
        
        elif knowledge_type == KnowledgeType.concept:
            guidance["theoretical_basis"].extend([
                "图式理论：知识是以'图式'（知识单元）的形式存储在大脑中的。概念图是外部化图式的绝佳工具。",
                "双重编码理论：人类认知系统存在'语言编码'和'非语言编码'两个独立但关联的系统。当知识点同时以两种形式呈现时，记忆效率比单一文字呈现提升50%以上。",
            ])
            if mode_str == "concept_map":
                guidance["content_requirements"].extend([
                    "清晰地展示概念之间的层级和关联",
                    "帮助学生构建、完善和连接已有的知识图式",
                ])
                guidance["visual_design_hints"].extend([
                    "使用中心概念+子概念节点的结构",
                    "用连线表示概念之间的关系（包含、并列、因果等）",
                ])
            elif mode_str == "definition_plus_diagram":
                guidance["content_requirements"].extend([
                    "上方文字定义区域，下方图示占位区域",
                    "同时呈现语言定义和可视化图表，形成双向联结",
                ])
            elif mode_str == "analogy_panel":
                guidance["content_requirements"].extend([
                    "用学生熟悉的事物来解释陌生复杂的概念",
                    "左边'抽象概念解释'，右边'生活类比示例'",
                ])
                guidance["theoretical_basis"].append(
                    "认知负荷理论：类比可以有效降低内在认知负荷，因为它将新信息锚定在已有的、熟悉的图式上。"
                )
            elif mode_str == "positive_negative_examples":
                guidance["content_requirements"].extend([
                    "通过对比，明确概念的边界和关键属性",
                    "用两列结构展示'正例 vs 反例'",
                ])
                guidance["theoretical_basis"].append(
                    "精致化理论：寻找正反例是深度精致化加工的活动，能促成真正的理解而非表面记忆。"
                )
        
        elif knowledge_type == KnowledgeType.procedure:
            guidance["theoretical_basis"].extend([
                "认知学徒制：专家将内部的思维过程和问题解决策略外显给新手。分步演示和出声思考正是这种'思维外显化'的实践。",
                "镜像神经元理论：大脑中的镜像神经元在'观察他人动作'时会被激活，如同自己执行该动作。分步演示视频的'动作特写'能激活学生的镜像神经元。",
                "建构主义理论：学习是通过与环境的互动主动建构的。交互式模拟提供了建构的环境。",
                "情境认知理论：技能的学习需在'真实或模拟的情境'中进行，交互式模拟创造了'安全的试错环境'。",
            ])
            if mode_str == "step_flow":
                guidance["content_requirements"].extend([
                    "按'操作逻辑'拆分步骤，每步配'动作特写 + 语音解说'",
                    "使用有编号的步骤卡片列表（step 1, step 2, ...）",
                ])
                guidance["interaction_suggestions"].extend([
                    "支持'我做，我们做，你做'的渐进式释放模型",
                    "教师最初提供大量支持，随着学生能力提升，逐渐撤去支持",
                ])
            elif mode_str == "code_walkthrough":
                guidance["content_requirements"].extend([
                    "包含代码块占位，并在上方/下方有文字解释区域",
                    "展示代码的执行流程和关键步骤",
                ])
            elif mode_str == "video_demo_placeholder":
                guidance["content_requirements"].extend([
                    "留出一个视频占位区域，并附简要说明",
                    "建议包含分步演示视频，按操作逻辑拆分步骤",
                ])
        
        elif knowledge_type == KnowledgeType.principle:
            guidance["theoretical_basis"].extend([
                "逻辑推理的脑机制：大脑的背外侧前额叶皮层负责逻辑推理，当推导过程以'流程图'呈现时，'前提-结论'的视觉线索能减少该脑区的认知负荷。",
            ])
            if mode_str == "cause_effect_diagram":
                guidance["content_requirements"].extend([
                    "用'原因 → 结果'的链式结构，采用箭头或分块布局",
                    "标注'前提→推理步骤→结论'",
                ])
            elif mode_str == "layered_explanation":
                guidance["content_requirements"].extend([
                    "分层次解释，从直观到形式化，每层一个区域",
                    "帮助学生聚焦'每一步的推理依据'",
                ])
        
        elif knowledge_type == KnowledgeType.application:
            guidance["theoretical_basis"].extend([
                "迁移理论：知识点的迁移效果取决于'学习情境与应用情境的相似性'，以及'对知识点本质规律的理解'。",
                "问题解决的脑机制：大脑的前额叶-顶叶网络负责问题解决，真实情境任务能激活该网络的'目标导向加工'。",
            ])
            if mode_str == "scenario_task_card":
                guidance["content_requirements"].extend([
                    "设置与生活或学科相关的'问题任务'",
                    "一个情境描述 + 明确任务要求 + 提示区域",
                ])
            elif mode_str == "case_list":
                guidance["content_requirements"].extend([
                    "呈现'同一知识点在不同场景的应用案例'",
                    "列出几个情境或案例卡片",
                ])
            elif mode_str == "case_comparison":
                guidance["content_requirements"].extend([
                    "多案例对比：呈现'同一知识点在不同场景的应用案例'",
                    "两个案例对比结构类似'before vs after'、'case A vs case B'",
                ])
        
        elif knowledge_type == KnowledgeType.metacognition:
            guidance["theoretical_basis"].extend([
                "元认知理论：元认知包括元认知知识（关于认知的知识）和元认知控制（对认知过程的监控和调节）。",
                "自我调节学习理论：强调学习者是自身学习的主动管理者，包括设定目标、选择策略、监控进度和调整行为。",
            ])
            if mode_str == "kwl_chart":
                guidance["content_requirements"].extend([
                    "三列结构：K（已知）、W（想知道）、L（学到）",
                    "帮助学生可视化自己的学习路径和进度",
                ])
            elif mode_str == "reflection_prompts":
                guidance["content_requirements"].extend([
                    "一组带问题的反思提示列表",
                    "直接训练学生的元认知控制能力，让他们学会监控自己的理解",
                ])
            elif mode_str == "strategy_checklist":
                guidance["content_requirements"].extend([
                    "可勾选的学习策略清单（静态结构）",
                    "培养自我调节学习能力的结构化支架",
                ])
        
        elif knowledge_type == KnowledgeType.emotion_value:
            guidance["theoretical_basis"].extend([
                "情感迁移理论：情感具有'迁移性'——当学生对案例中的人物或事件产生情感，会将这种情感迁移到对'学科本身'的态度上。",
                "人本主义教育理论：教育的核心是'促进人的全面发展'，情感态度类知识点的目标是'价值观内化'。",
            ])
            if mode_str == "story_reflection":
                guidance["content_requirements"].extend([
                    "用'叙事性文本+图片或短视频'呈现真实案例故事",
                    "真实案例的'细节感'能激活大脑的杏仁核，增强情感共鸣的强度",
                ])
            elif mode_str == "scenario_question":
                guidance["content_requirements"].extend([
                    "围绕'情感体验'设计开放问题",
                    "让学生从自我出发反思而非被动接受，符合'学生中心'的理念",
                ])
        
        # 添加visual_intent相关的提示
        if visual_intent:
            guidance["visual_design_hints"].append(f"视觉意图：{visual_intent}")
        
        # 添加theory_tags相关的理论依据
        if theory_tags:
            guidance["theoretical_basis"].append(f"相关理论标签：{', '.join(theory_tags)}")
        
        return guidance

    def _infer_node_type_from_title(self, title: str) -> Optional[NodeType]:
        """从标题关键词推断 node_type。"""
        title_lower = title.lower()
        
        # 导入相关
        if any(kw in title_lower for kw in ["导入", "引入", "开场", "引入"]):
            return NodeType.intro
        
        # 案例相关
        if any(kw in title_lower for kw in ["案例", "实例", "例子", "实战", "应用"]):
            return NodeType.example_walkthrough
        
        # 练习相关
        if any(kw in title_lower for kw in ["练习", "实践", "动手", "操作", "训练"]):
            return NodeType.guided_practice
        
        # 总结相关
        if any(kw in title_lower for kw in ["总结", "回顾", "反思", "升华", "迁移"]):
            return NodeType.summary
        
        # 任务相关
        if any(kw in title_lower for kw in ["任务", "项目", "活动"]):
            return NodeType.application_task
        
        return None

    def _enforce_behavioral_diversity(
        self, nodes: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """强制行为多样性：确保节点类型有变化，认知层次有递进。"""
        if not nodes:
            return nodes
        
        # 辅助函数：标准化枚举值为字符串
        def _normalize_enum_value(value: Any, enum_cls) -> str:
            if isinstance(value, enum_cls):
                return value.value
            if isinstance(value, str):
                return value
            return str(value)
        
        # 辅助函数：比较节点类型
        def _is_node_type(node: Dict[str, Any], target_type: NodeType) -> bool:
            node_type = node.get("node_type")
            if isinstance(node_type, NodeType):
                return node_type == target_type
            if isinstance(node_type, str):
                return node_type == target_type.value
            return False
        
        # 1. 确保第一个节点是 intro
        if not _is_node_type(nodes[0], NodeType.intro):
            nodes[0]["node_type"] = NodeType.intro.value
            nodes[0]["bloom_level"] = BloomLevel.remember.value
            nodes[0]["interaction_level"] = InteractionLevel.low.value
            nodes[0]["assessment_mode"] = AssessmentMode.none.value
            nodes[0]["presentation_mode"] = PresentationMode.story_card.value
        
        # 2. 确保最后一个节点是 summary
        if len(nodes) > 1 and not _is_node_type(nodes[-1], NodeType.summary):
            nodes[-1]["node_type"] = NodeType.summary.value
            nodes[-1]["bloom_level"] = BloomLevel.analyze.value
            nodes[-1]["interaction_level"] = InteractionLevel.medium.value
            nodes[-1]["assessment_mode"] = AssessmentMode.open_reflection.value
            nodes[-1]["presentation_mode"] = PresentationMode.reflection_prompts.value
        
        # 3. 检查是否有太多连续的相同 node_type
        node_types = [_normalize_enum_value(n.get("node_type"), NodeType) for n in nodes]
        max_consecutive = 3  # 最多允许连续3个相同类型
        
        for i in range(len(nodes) - max_consecutive):
            window = node_types[i : i + max_consecutive + 1]
            if len(set(window)) == 1 and window[0] == NodeType.concept_explain.value:
                # 在中间插入一个 example_walkthrough 或 guided_practice
                insert_idx = i + max_consecutive // 2
                if insert_idx < len(nodes) - 1:  # 不在最后一个位置
                    nodes[insert_idx]["node_type"] = NodeType.example_walkthrough.value
                    nodes[insert_idx]["bloom_level"] = BloomLevel.apply.value
                    nodes[insert_idx]["interaction_level"] = InteractionLevel.medium.value
                    nodes[insert_idx]["presentation_mode"] = PresentationMode.scenario_task_card.value
        
        # 4. 确保认知层次有递进（不能全是 understand）
        bloom_levels = [_normalize_enum_value(n.get("bloom_level"), BloomLevel) for n in nodes]
        if all(bl == BloomLevel.understand.value for bl in bloom_levels):
            # 根据位置提升部分节点的认知层次
            for i, node in enumerate(nodes):
                if i == 0:
                    node["bloom_level"] = BloomLevel.remember.value
                elif i < len(nodes) * 0.6:  # 前60%保持 understand
                    node["bloom_level"] = BloomLevel.understand.value
                elif i < len(nodes) * 0.8:  # 60%-80%提升到 apply
                    node["bloom_level"] = BloomLevel.apply.value
                else:  # 最后20%提升到 analyze
                    node["bloom_level"] = BloomLevel.analyze.value
        
        # 5. 根据标题关键词自动校正 node_type
        for node in nodes[1:-1]:  # 跳过首尾
            inferred = self._infer_node_type_from_title(node.get("title", ""))
            current_type = _normalize_enum_value(node.get("node_type"), NodeType)
            if inferred and current_type == NodeType.concept_explain.value:
                node["node_type"] = inferred.value
                # 同步调整相关字段
                if inferred == NodeType.example_walkthrough:
                    node["bloom_level"] = BloomLevel.apply.value
                    node["presentation_mode"] = PresentationMode.scenario_task_card.value
                elif inferred == NodeType.guided_practice:
                    node["bloom_level"] = BloomLevel.apply.value
                    node["interaction_level"] = InteractionLevel.high.value
                    node["assessment_mode"] = AssessmentMode.quick_quiz.value
                    node["presentation_mode"] = PresentationMode.step_flow.value
        
        return nodes

    def _configure_agent_hooks(self, node_type: NodeType) -> Dict[str, bool]:
        """根据 node_type 动态配置 AgentHooks。"""
        hooks = {"html_agent": True, "markdown_agent": True}
        
        if node_type == NodeType.intro:
            # 导入节点：HTML 为主，Markdown 为辅（教师开场白）
            hooks["html_agent"] = True
            hooks["markdown_agent"] = True
        elif node_type == NodeType.concept_explain:
            # 概念讲解：HTML（概念图+文本），Markdown（教师讲稿）
            hooks["html_agent"] = True
            hooks["markdown_agent"] = True
        elif node_type == NodeType.example_walkthrough:
            # 案例走查：HTML（场景式任务卡），Markdown（案例说明+思考题）
            hooks["html_agent"] = True
            hooks["markdown_agent"] = True
        elif node_type == NodeType.guided_practice:
            # 练习节点：HTML（小测/拖拽/填空组件），Markdown（题目+参考答案）
            hooks["html_agent"] = True
            hooks["markdown_agent"] = True
        elif node_type == NodeType.summary:
            # 反思节点：HTML（提示问题+留白区），Markdown（用于作业/课堂提问）
            hooks["html_agent"] = True
            hooks["markdown_agent"] = True
        elif node_type == NodeType.application_task:
            # 应用任务：HTML 为主，Markdown 为辅
            hooks["html_agent"] = True
            hooks["markdown_agent"] = True
        
        return hooks


__all__ = [
    "LessonPlannerAgent", 
    "PLANNER_SYSTEM_PROMPT",
    "PLANNER_ZPD_SYSTEM_PROMPT",
    "PLANNER_CONTRACT_SYSTEM_PROMPT",
    "PLANNER_ALGEBRAIC_SYSTEM_PROMPT",
]



