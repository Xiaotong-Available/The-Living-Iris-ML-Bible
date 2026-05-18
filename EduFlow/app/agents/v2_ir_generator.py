"""
DSL v2: IR Generator Agent
接收知识主题 + operator_subtype → 调用 LLM → 填充 IR 字段

模型: glm-4.6 (ZhipuAI) 或 gpt-4o-mini (OpenAI)，由 config.py 决定

新增功能：
- Web搜索增强：自动搜索主题最新资料（解决知识过时问题）
- 增强的JSON解析：多重回退策略+自动修复
"""

import json
import sys
import os
import re
from typing import Dict, Any, List, Optional

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents.v2_operator_registry import (
    OPERATOR_REGISTRY, OPERATOR_TO_PATTERN,
    select_pattern, explain_selection,
)
from app.agents.v2_ir_schema import build_ir, BaseIR, LearnerProfile

# 尝试导入Web搜索功能（可选依赖）
try:
    from app.agents.web_search import search_topic_knowledge
    WEB_SEARCH_AVAILABLE = True
except ImportError:
    WEB_SEARCH_AVAILABLE = False
    print("⚠️ Web搜索功能不可用（缺少依赖），将使用模型原有知识")


# ── Schema hints：告诉 LLM 每个 pattern 需要填哪些字段 ────────

SCHEMA_HINTS: Dict[str, str] = {
    "dynamic_parameter_lab": '{"parameters":[{"name":"var","label":"显示名","range":[min,max],"step":step,"default":val,"unit":""}],"interaction_type":"slider","realtime_update":true,"visualization_type":"line_chart","show_formula":true,"show_delta":true,"hint_after_idle_seconds":10}',
    "extreme_case_simulator": '{"normal_case":{"params":{"var":val},"label":"正常情况"},"extreme_cases":[{"label":"极端名","params":{"var":extreme_val},"expected_behavior":"预期行为"}],"allow_custom_input":true,"warn_on_boundary":true,"show_breakdown_explanation":true,"visualization_type":"line_chart"}',
    "hypothesis_swap_panel": '{"original_assumption":"原始假设","alternatives":[{"id":"A1","label":"替代假设","description":"描述","consequence":"后果"}],"require_prediction_before_reveal":true,"show_comparison":true,"consequence_display":"both","highlight_differences":true}',
    "soft_hard_toggle": '{"constraints":[{"id":"C1","label":"约束名","hard":true,"description":"约束描述"}],"allow_relax":true,"show_solution_space":true,"show_feasibility":true,"visualization_type":"scatter"}',
    "invariant_detection_lab": '{"instances":[{"id":"I1","label":"实例名","data":{"key":"val"},"visible_features":["特征1","特征2"]}],"hidden_invariant":"不变量规律（一句话）","allow_annotation":true,"allow_hypothesis":true,"reveal_on_correct":true,"show_counterexample_on_wrong":true,"hint_after_n_wrong":3}',
    "rule_construction_prompt": '{"concrete_examples":["例子1","例子2","例子3"],"target_abstraction_level":"目标抽象层级","prompt_template":"引导提问","allow_free_text":true,"provide_scaffolding":true,"rubric":[{"criterion":"标准","weight":0.5}],"model_answer":"标准答案"}',
    "feature_toggle_interface": '{"features":[{"id":"F1","label":"特征名","relevant":true,"description":"描述"}],"allow_toggle":true,"show_effect":true,"reveal_on_submit":true,"highlight_relevant":false}',
    "example_generation_task": '{"abstract_rule":"抽象规则","constraints":["约束1","约束2"],"example_format":{"fields":["字段1","字段2"]},"input_type":"form","allow_multiple":true,"validation_criteria":["标准1"],"show_peer_examples":true}',
    "dual_representation_view": '{"representation_a":{"type":"symbolic","content":"内容","label":"表征A","editable_params":["param"]},"representation_b":{"type":"geometric","content":"内容","label":"表征B"},"linked":true,"allow_manipulation":"both","sync_on_change":true,"highlight_correspondence":true,"show_mapping_labels":true}',
    "transform_view_switch": '{"views":[{"id":"V1","label":"视图名","transform":null,"description":"描述"},{"id":"V2","label":"变换后视图","transform":"transform_name","description":"描述"}],"current_view":"V1","allow_switch":true,"show_transform_animation":true,"show_invariants":true,"explain_transform":true}',
    "multi_view_panel": '{"perspectives":[{"id":"P1","label":"视角名","key_insight":"核心洞察"}],"layout":"tabs","allow_compare":true,"require_visit_all":false,"synthesis_prompt":"综合提问","show_connections":true}',
    "expandable_structure_graph": '{"root_node":{"id":"root","label":"根概念","children":[{"id":"c1","label":"子概念","children":[]}]},"max_depth":3,"initially_expanded":1,"allow_expand":true,"allow_collapse":true,"show_on_hover":true,"show_relationship_labels":true,"highlight_path":true}',
    "drag_and_combine_workspace": '{"components":[{"id":"C1","label":"组件名","type":"类型","compatible_with":["C2"]}],"target_structure":{"description":"目标描述"},"allow_drag":true,"allow_connect":true,"validate_on_connect":true,"show_compatibility":true,"show_result_preview":true}',
    "reorderable_pipeline": '{"steps":[{"id":"S1","label":"步骤名","description":"描述","hint":"提示"}],"correct_order":["S1","S2","S3"],"allow_drag_reorder":true,"show_step_details":true,"allow_submit":true,"show_correct_on_submit":true,"explain_order_rationale":true}',
    "parallel_structure_view": '{"domain_a":{"label":"领域A","elements":[{"id":"a1","label":"元素"}]},"domain_b":{"label":"领域B","elements":[{"id":"b1","label":"元素"}]},"isomorphism_map":{"a1":"b1"},"allow_draw_mapping":true,"reveal_mapping":false,"validate_on_connect":true,"show_structural_property":true}',
    "analogy_mapping_board": '{"source_domain":{"label":"已知领域","problem":"问题描述","solution":"解法","structure":{}},"target_domain":{"label":"新领域","problem":"问题描述","solution":null},"show_source_solution":true,"require_mapping_first":true,"allow_free_text_solution":true,"show_structural_alignment":true}',
    "embedding_visualizer": '{"inner_structure":{"label":"子结构","elements":[],"properties":[]},"outer_structure":{"label":"外部结构","elements":[],"embedding_map":{}},"show_embedding_map":true,"highlight_preserved_properties":true,"show_lost_properties":true,"allow_zoom":true}',
}

IR_FILL_SYSTEM_PROMPT = """你是 DSL v2 的 IR Generator Agent。
你的任务：为指定的认知算子填充 IR 字段，使其适配给定的知识主题。

规则：
1. 严格输出 JSON，不输出任何解释文字，不加 markdown 代码块标记
2. 字段值必须与知识主题高度相关、具体可执行
3. 不要包含 operator_subtype/interaction_pattern/execution_mode/agency_ratio/complexity_shift（系统自动填充）
4. 数组至少包含 2-3 个元素，不要只写一个占位符
5. 所有字符串用中文（技术术语可保留英文）
6. 【严格字数限制，违反导致 JSON 截断】：
   - learner_hook: ≤60字
   - intuition: ≤40字（没有合适类比则填""）
   - mechanism: ≤60字
   - concept_brief: ≤60字
   - key_formula: 只写公式本身，≤80字符
   - learning_goal: ≤40字
   - 所有 label/description 字段: ≤30字
   - 所有 expected_behavior/consequence 字段: ≤40字

## 叙事字段（必须填充，不可省略）
每个 IR 必须包含以下叙事字段，这是页面信息密度的核心：

- learner_hook: 用 1-2 句话回答"这是什么 / 为什么学 / 和我有什么关系"。
  要有代入感，从学习者视角出发，不要从算法视角出发。
  【重要】禁止使用固定句式开头（如"你有没有想过"、"你是否曾经"）——每个 hook 必须用不同的开头方式，避免审美疲劳。
  可选开头风格（每次只选一种，且不同算子之间要轮换）：
  - 场景描述式：「想象你手里有一张……」「当你第一次看到……」
  - 问题抛出式：「为什么同样的数据，换一种表示方式就能看出规律？」
  - 反直觉式：「看起来复杂的高维数据，其实藏着一个简单的秘密……」
  - 类比引入式：「地图和地球仪承载同样的信息，但一个能放进口袋……」
  - 结果导向式：「掌握这个工具，你就能把1000维的数据压缩成一张可读的图。」
  - 痛点式：「用 PCA 降维后数据还是一团糟？可能是因为数据根本不是线性的。」

- intuition: 1句话，生活化类比，让初学者秒懂核心思想（如「就像把卷起的地图摊平一样」）。没有合适类比则填空字符串。

- mechanism: 1-2句话，工作原理，含关键步骤，可用技术术语。

- concept_brief: 1-2句话，核心概念定义（mechanism的简化版，用于摘要展示）。

- key_formula: 如有关键公式，用 LaTeX 字符串（如 "W^* = \\arg\\min_W \\sum_i ||x_i - W x_j||^2"）。没有则填空字符串。

- prerequisite: 前置概念，1-3个词组。

- learning_goal: 1句话，学完后能做什么（"能够..."开头）。
"""


def _extract_json(text: str) -> Dict[str, Any]:
    """从 LLM 输出中提取 JSON，多重回退策略"""
    text = text.strip()

    # 策略1: ```json ... ``` 代码块
    m = re.search(r"```(?:json)?\s*([\s\S]+?)```", text)
    if m:
        candidate = m.group(1).strip()
        try:
            return json.loads(candidate)
        except json.JSONDecodeError:
            pass

    # 策略2: 直接以 { 开头
    if text.startswith("{"):
        try:
            return json.loads(text)
        except json.JSONDecodeError:
            pass

    # 策略3: 找到第一个 { 到最后一个 } 之间的内容
    start = text.find("{")
    end = text.rfind("}")
    if start != -1 and end != -1 and end > start:
        candidate = text[start:end + 1]
        try:
            return json.loads(candidate)
        except json.JSONDecodeError:
            pass

    # 策略4: JSON 被截断时，尝试补全末尾缺失的括号
    start = text.find("{")
    if start != -1:
        candidate = text[start:]
        # 统计未闭合的括号数量
        depth = 0
        in_string = False
        escape = False
        for ch in candidate:
            if escape:
                escape = False
                continue
            if ch == "\\" and in_string:
                escape = True
                continue
            if ch == '"' and not escape:
                in_string = not in_string
                continue
            if not in_string:
                if ch == "{":
                    depth += 1
                elif ch == "}":
                    depth -= 1
        # 补全缺失的闭合括号
        if depth > 0:
            # 截断到最后一个完整的值（逗号前）
            last_comma = candidate.rfind(",")
            last_colon = candidate.rfind(":")
            if last_comma > last_colon:
                candidate = candidate[:last_comma]
            candidate = candidate + "}" * depth
            try:
                return json.loads(candidate)
            except json.JSONDecodeError:
                pass
    
    # 策略5: 移除常见的非JSON内容（LLM可能添加的说明文字）
    cleaned = text
    # 移除开头的说明文字
    if not cleaned.startswith("{"):
        lines = cleaned.split("\n")
        for i, line in enumerate(lines):
            if line.strip().startswith("{"):
                cleaned = "\n".join(lines[i:])
                break
    # 移除结尾的说明文字
    if not cleaned.endswith("}"):
        lines = cleaned.split("\n")
        for i in range(len(lines) - 1, -1, -1):
            if lines[i].strip().endswith("}"):
                cleaned = "\n".join(lines[:i+1])
                break
    
    if cleaned != text:
        try:
            return json.loads(cleaned)
        except json.JSONDecodeError:
            pass

    raise ValueError(f"无法从输出中提取 JSON:\n{text[:500]}")


def generate_ir(
    operator_subtype: str,
    topic: str,
    topic_context: str = "",
    llm_client: Optional[LLMClient] = None,
    context: Optional[Dict[str, Any]] = None,
    learner_profile: Optional["LearnerProfile"] = None,
    enable_web_search: bool = True,
) -> Dict[str, Any]:
    """
    调用 LLM 填充一个算子的 IR 字段。
    返回完整的 IR dict（已合并系统字段）。

    context 参数用于一对多映射选择，支持的键：
      data_type      : "numerical" | "categorical" | "structural" | "textual"
      agency_ratio   : float
      learner_level  : "beginner" | "intermediate" | "advanced"
      n_instances    : int
      has_formula    : bool
      is_comparison  : bool

    learner_profile: LearnerProfile 实例，驱动个性化内容生成
    enable_web_search: 是否启用Web搜索增强（默认True，需要配置API密钥）
    """
    if llm_client is None:
        llm_client = LLMClient(get_settings())
    
    # ── Web搜索增强：获取主题的最新资料 ──────────────────────────
    search_context = ""
    if enable_web_search and WEB_SEARCH_AVAILABLE:
        try:
            # 使用GLM-4内置搜索，传递llm_client（无需额外API密钥）
            search_context = search_topic_knowledge(
                topic, 
                max_results=3,
                provider="glm",  # 默认使用GLM-4内置搜索
                llm_client=llm_client
            )
            if search_context:
                print(f"    [WebSearch] 已获取 '{topic}' 的最新资料（GLM-4内置搜索）")
        except Exception as e:
            print(f"    [WebSearch] 搜索失败，将使用模型原有知识: {e}")

    meta = OPERATOR_REGISTRY[operator_subtype]

    # ── 一对多映射：根据 context 选择最合适的 pattern ──────────
    if context:
        selection = explain_selection(operator_subtype, context)
        pattern = selection["selected_pattern"]
        print(f"    [PatternSelect] {operator_subtype} → {pattern}  ({selection['reason']})")
    else:
        pattern = OPERATOR_TO_PATTERN[operator_subtype]  # 兼容旧调用

    schema_hint = SCHEMA_HINTS.get(pattern, "{}")

    # ── 学情描述注入 ────────────────────────────────────────────
    learner_desc = ""
    learner_fields_hint = ""
    if learner_profile is not None:
        learner_desc = learner_profile.describe()
        difficulty = learner_profile.difficulty
        # 根据难度层级调整叙事字段要求
        if difficulty == "primary_school":
            depth_req = "面向小学生，使用极简语言，多用游戏、故事、动画等趣味性类比，完全避免数学公式和抽象概念"
            if learner_profile.interests:
                depth_req += f"，结合儿童兴趣（{'/'.join(learner_profile.interests)}）举例"
        elif difficulty in ("middle_school", "high_school"):
            depth_req = "用生活化语言，避免复杂数学符号，多用类比和故事"
            if learner_profile.interests:
                depth_req += f"，可结合学习者兴趣（{'/'.join(learner_profile.interests)}）举例"
        elif difficulty == "undergraduate":
            major = learner_profile.major or "理工科"
            depth_req = f"面向{major}本科生，可使用数学符号，结合专业背景举例"
            if learner_profile.math_background:
                depth_req += f"（数学背景：{learner_profile.math_background}）"
        elif difficulty == "graduate":
            depth_req = "面向研究生，可深入数学推导，联系前沿研究"
            if learner_profile.research_area:
                depth_req += f"，结合研究方向（{learner_profile.research_area}）"
        else:
            # 默认本科级别
            depth_req = "面向本科生，使用标准学术语言，结合专业背景举例"

        learner_fields_hint = f"""
## 0. 学情适配要求
目标学习者：{learner_desc}
内容深度要求：{depth_req}
- learner_hook 必须针对该学习者背景定制，不能用通用模板
- concept_brief 的例子必须来自该学习者熟悉的领域
- prerequisite 必须与该学习者已有知识对接（已掌握：{', '.join(learner_profile.prior_knowledge) if learner_profile.prior_knowledge else '未指定'}）
"""

    narrative_hint = """{
  "learner_hook": "1-2句话，开头风格多样（禁止固定句式）",
  "intuition": "1句话生活类比，没有则填空字符串",
  "mechanism": "1-2句话工作原理",
  "concept_brief": "1-2句话核心定义",
  "key_formula": "LaTeX公式字符串，没有则填空字符串",
  "prerequisite": ["前置概念1", "前置概念2"],
  "learning_goal": "能够...（1句话）"
}"""

    # 构建完整的上下文（包含搜索结果）
    context_parts = [f"知识主题：{topic}"]
    
    if search_context:
        context_parts.append(f"\n{search_context}\n")
    
    if topic_context:
        context_parts.append(f"上下文：{topic_context}")
    
    user_content = f"""{chr(10).join(context_parts)}

算子：{operator_subtype} | pattern：{pattern}
{learner_fields_hint}
输出一个 JSON，包含以下字段：

## A. 叙事字段
{narrative_hint}

## B. 认知路径（简填）
{{"learner_level":"beginner|intermediate|advanced","cognitive_pathway":"起点→步骤→终点","scaffolding_needs":"high|medium|low"}}

## C. 交互字段（严格按 pattern 填写，值必须与主题相关）
{schema_hint}

【重要】如果上面提供了最新资料，请优先使用这些资料中的准确信息和定义，而不是依赖训练数据。
"""

    settings = get_settings()
    model = settings.html_model

    # 重试机制：检测截断并自动重试
    max_retries = 3
    filled_fields = None
    retry_prefix = ""  # 重试时在 user_content 前追加提示

    for attempt in range(max_retries):
        prompt = retry_prefix + user_content if retry_prefix else user_content

        raw = llm_client.chat_completion(
            system_prompt=IR_FILL_SYSTEM_PROMPT,
            user_content=prompt,
            model=model,
            temperature=0.3,
            max_tokens=16384,  # 提升到最大值，防止 JSON 输出被截断
        )

        try:
            filled_fields = _extract_json(raw)

            # 检测是否被截断：检查必需字段是否存在
            required_fields = ["learner_hook", "learning_goal"]
            if all(field in filled_fields for field in required_fields):
                if attempt > 0:
                    print(f"    [Retry] 第 {attempt + 1} 次尝试成功")
                break
            else:
                missing = [f for f in required_fields if f not in filled_fields]
                print(f"    [Truncated] 缺少字段 {missing}，重试 {attempt + 1}/{max_retries}")
                filled_fields = None
                retry_prefix = "【上次输出被截断，字段不完整。本次必须严格控制每个字段长度（见规则6），确保 JSON 完整闭合。】\n\n"

        except ValueError as e:
            if attempt < max_retries - 1:
                print(f"    [ParseError] JSON 解析失败，重试 {attempt + 1}/{max_retries}")
                filled_fields = None
                retry_prefix = "【上次输出无法解析为 JSON，请确保输出以 {{ 开头、以 }} 结尾，不加任何说明文字。】\n\n"
            else:
                raise e

    if filled_fields is None:
        raise ValueError(f"IR 生成失败：经过 {max_retries} 次重试仍无法获取完整 JSON")

    # 合并系统字段 + 学情字段
    ir_dict = {
        "operator_subtype": operator_subtype,
        "interaction_pattern": pattern,
        "execution_mode": meta["default_execution_mode"].value,
        "agency_ratio": context.get("agency_ratio", meta["default_agency_ratio"]) if context else meta["default_agency_ratio"],
        "complexity_shift": meta["complexity_shift"],
    }
    # 注入学情字段
    if learner_profile is not None:
        ir_dict["learner_difficulty"] = learner_profile.difficulty
        ir_dict["learner_major"] = learner_profile.major
        ir_dict["learner_grade"] = learner_profile.grade
        ir_dict["learner_interests"] = learner_profile.interests
        ir_dict["learner_prior"] = learner_profile.prior_knowledge
    ir_dict.update(filled_fields)
    return ir_dict


def generate_all_irs(
    topic: str,
    topic_context: str = "",
    operator_subtypes: List[str] = None,
    llm_client: Optional[LLMClient] = None,
    context: Optional[Dict[str, Any]] = None,
    learner_profile: Optional["LearnerProfile"] = None,
) -> List[Dict[str, Any]]:
    """
    为所有（或指定）算子生成 IR，返回列表。
    context 会传给每个算子的 generate_ir，用于一对多 pattern 选择。
    """
    if operator_subtypes is None:
        operator_subtypes = list(OPERATOR_REGISTRY.keys())

    if llm_client is None:
        llm_client = LLMClient(get_settings())

    results = []
    for subtype in operator_subtypes:
        default_pattern = OPERATOR_TO_PATTERN[subtype]
        print(f"  → 生成 IR: {subtype} (默认={default_pattern})")
        try:
            ir = generate_ir(subtype, topic, topic_context, llm_client, context, learner_profile)
            results.append({"status": "ok", "ir": ir})
        except Exception as e:
            print(f"    ✗ 失败: {e}")
            results.append({"status": "error", "operator_subtype": subtype, "error": str(e)})

    return results
