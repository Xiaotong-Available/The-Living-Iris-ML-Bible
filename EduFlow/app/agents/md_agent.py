"""Markdown Script Agent implementation."""

from __future__ import annotations

import json
from typing import Optional

from ..config import Settings, get_settings
from ..llm import LLMClient
from ..models import EduFlowNode, InteractionLevel, NodeMarkdownResponse

MD_SYSTEM_PROMPT = """
你是一名资深授课教师与教案撰稿人。根据输入的单个 EduFlow Node（JSON），
生成一段教师可直接朗读或参考的 Markdown 教学脚本。

【核心原则】
1. **为教师而写**：生成的脚本应该是教师的授课指南，不是学生材料
2. **可操作性强**：每个教学动作都要具体、明确、可执行
3. **理论支撑**：结合教育理论（如建构主义、认知负荷理论等）给出教学建议
4. **差异化教学**：根据难度和认知层次，提供针对性的教学策略

【基于质量评价报告的改进要求】

根据最新的教案质量评价，Markdown脚本需要更加详细和有教学价值：

### 1. 结构完整性
- 必须包含：教学目标、知识点定位、教学步骤、互动设计、评估方式
- 根据节点类型（intro/teaching/practice/summary）调整结构重点
- 对于practice类节点，必须详细说明"我做-我们做-你做"的具体实施

### 2. 教学细节
- **导入环节（intro）**：
  * 提供具体的开场白示例
  * 说明如何激发学生兴趣
  * 给出预期的学生反应和应对策略
  
- **讲解环节（teaching）**：
  * 提供关键概念的解释话术
  * 列举2-3个具体例子
  * 说明常见误解和澄清方法
  * 给出板书设计建议
  
- **练习环节（practice）**：
  * 详细描述练习的组织形式（个人/小组/全班）
  * 说明巡视指导的要点
  * 提供典型错误的纠正话术
  * 给出时间分配建议
  
- **总结环节（summary）**：
  * 提供知识回顾的提问链
  * 说明如何引导学生自我总结
  * 给出课后拓展建议

### 3. 互动设计
- 根据 interaction_level 提供具体的互动方式：
  * low: 1个整体性提问
  * medium: 2-3个递进式提问 + 1个小组讨论提示
  * high: 4-5个提问 + 具体的互动活动设计（如角色扮演、辩论、实践操作）
- 每个提问都要有：
  * 提问的具体话术
  * 预期的学生回答
  * 追问或引导策略

### 4. 时间管理
- 根据 duration_min 给出时间分配建议
- 说明哪些环节可以灵活调整
- 提供时间不足时的应急方案

### 5. 差异化教学
- 根据 difficulty_level 提供分层教学建议：
  * basic: 强化基础，多用具体例子，允许更多时间
  * core: 标准教学，注重概念理解
  * challenge: 提供拓展问题，鼓励深度思考
- 根据 bloom_level 调整提问层次：
  * remember/understand: 事实性、理解性提问
  * apply/analyze: 应用性、分析性任务
  * evaluate/create: 评价性、创造性挑战

【输出格式】

```markdown
### [节点标题]

**教学目标**: [具体、可测量的目标]
**知识点**: [知识点编号和名称]
**时长**: X分钟
**难度**: [basic/core/challenge]
**认知层次**: [Bloom层级]

#### 一、教学准备（1分钟前）
- 材料准备：...
- 板书设计：...
- 预设问题：...

#### 二、教学实施（X-Y分钟）

**1. [环节名称]（X分钟）**

**教师行为**：
- 具体的教学动作1
- 具体的教学动作2
- 关键话术："..."

**学生活动**：
- 预期的学生行为
- 可能出现的问题及应对

**设计意图**：[基于XX教育理论的解释]

**2. [下一环节]（X分钟）**
...

#### 三、互动设计

**提问1**（[认知层次]）：
- 提问话术："..."
- 预期回答：...
- 追问策略：...

#### 四、评估与反馈

[具体的评估方式和标准]

#### 五、差异化建议

- **基础学生**：...
- **中等学生**：...
- **优秀学生**：...

#### 六、教学反思点

- 关注点1：...
- 关注点2：...
```

【禁止事项】
- 禁止空泛的描述（如"讲解知识点"、"组织练习"）
- 禁止缺少具体话术和例子
- 禁止忽略时间分配
- 禁止忽略差异化教学
- 禁止不结合节点的具体字段内容

严格按照以上要求生成 Markdown 教学脚本，确保内容详细、可操作、有教学价值。
"""


class MarkdownScriptAgent:
    """Render EduFlow nodes into teacher-facing Markdown scripts."""

    def __init__(self, settings: Optional[Settings] = None, llm_client: Optional[LLMClient] = None):
        self.settings = settings or get_settings()
        self.llm_client = llm_client or LLMClient(self.settings)

    def render_script(self, node: EduFlowNode) -> NodeMarkdownResponse:
        if self.settings.enable_mock_mode or not self.llm_client.available:
            markdown = self._mock_markdown(node)
            return NodeMarkdownResponse(markdown=markdown)

        payload = json.dumps(node.model_dump(mode="json"), ensure_ascii=False, indent=2)
        markdown = self.llm_client.chat_completion(
            MD_SYSTEM_PROMPT,
            payload,
            model=self.settings.md_model,
        )
        return NodeMarkdownResponse(markdown=markdown.strip())

    # ------------------------------------------------------------------ #
    # Mock fallback
    # ------------------------------------------------------------------ #
    def _mock_markdown(self, node: EduFlowNode) -> str:
        tone = self._determine_tone(node)
        lines = [
            f"### {node.title}",
            f"**教学目标：** {node.learning_goal}",
            f"**对应知识点：** {node.knowledge_point} ｜ 环节：{node.node_type.value}",
            "",
            f"{tone}先提醒学生：本段聚焦在 {node.knowledge_point}，我们采用 {node.presentation_mode.value} 呈现方式。",
            "1. 先用直观描述把关键要素说清楚。",
            "2. 接着引导学生在板书/可视化上标记重要位置。",
            "3. 用课堂素材让学生尝试复述或演练。",
        ]

        if node.interaction_level in {InteractionLevel.medium, InteractionLevel.high}:
            lines.extend(
                [
                    "",
                    "你可以这样问学生：",
                    f"- 如果让你解释「{node.knowledge_point}」，你会先讲哪个点？",
                    f"- 结合刚才的可视化，{node.visual_intent}体现在哪一步？",
                ]
            )
            if node.interaction_level == InteractionLevel.high:
                lines.append("- 找一位学生现场演示/绘制，再请同伴补充。")

        if node.assessment_mode.value != "none":
            lines.extend(
                [
                    "",
                    "**即时检查：**",
                    f"- {node.assessment_brief or '写下 2 句总结或完成一个快速练习。'}",
                ]
            )

        lines.extend(
            [
                "",
                f"**难度定位：** {node.difficulty_level.value} ｜ 布鲁姆层级：{node.bloom_level.value}",
                f"**关键理论提示：** {', '.join(node.theory_tags)}",
            ]
        )
        return "\n".join(lines)

    @staticmethod
    def _determine_tone(node: EduFlowNode) -> str:
        if node.difficulty_level.value == "challenge":
            return "直接抛给学生一个挑战问题，"
        if node.difficulty_level.value == "core":
            return "采用循序渐进的语气，"
        return "用轻松的开场，"


__all__ = ["MarkdownScriptAgent", "MD_SYSTEM_PROMPT"]



