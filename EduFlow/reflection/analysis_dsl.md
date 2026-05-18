DSL 在你这个系统里的作用，不是“把 prompt 写得更像编程语言”，也不是“让模型输出一份结构化 JSON”这么浅。它的核心价值应当是：把教学设计与界面生成中最关键、最容易漂移的部分，转化为可验证、可组合、可复用、可控的中间表示，从而把 LLM 的工作从“自由写作”压缩成“受约束的生成与补全”。

如果把这一点讲清楚，你会发现：你现在的 DSL 与 html_agent prompt 同时存在“功能边界不清”和“控制位缺失”，导致两者没法协同。

下面我用一个更工程化的方式重新定义 DSL 的作用，并直接指出它在你系统里应该承担的职责、应该包含的“最小控制面”，以及它与 html_agent 应该如何分工。

1) DSL 的第一性作用：成为“教学意图—交互揭示”的可执行契约

你希望的不是“页面好看”，而是“交互揭示规则/因果/过程”。这件事最容易漂移：LLM 很容易生成看似互动的按钮，但交互与概念无关。

因此 DSL 的第一性作用是给每个节点建立一份可执行契约（Executable Contract），明确回答四个问题，并且这些答案必须能被下游验证：

我要让学生理解的规则是什么（reveal_rule）

学生通过什么操作去触碰这个规则（action）

操作会改变什么状态变量（state vars）

系统如何把变化反馈给学生（feedback mapping）

没有这四件事，HTML agent 再严格也会退化成“高级PPT”。

换句话说：DSL 的价值不是“结构化”，而是“把揭示性学习的因果链结构化”。

2) DSL 的第二性作用：做“决策前移”，把复杂选择从模型手里拿走

你现在让 html_agent 同时决定：

用什么页面布局；

用什么交互方式；

是否需要公式、例题、动画；

交互复杂度多大；

错误提示怎么做；

是否要拖拽、是否要双向高亮……

这等于把所有设计决策留给模型，而 DSL 只提供一些标签（presentation_mode、knowledge_type、theory_tags）。结果必然不稳定。

正确做法是：DSL 前移决策，让模型只在“被决定的空间”里生成内容。

2.1 DSL 应该决定“交互类型”，而不是让 agent推断

例如：

interaction_type = parameter_sweep | step_player | classify_and_feedback | drag_sort | graph_matrix_linking
这比 interaction_level=medium 强太多。

2.2 DSL 应该决定“展示结构”，而不是只给 hint

html_layout_hint 应升级为可执行布局结构（layout schema），例如：

layout: three_column(definition, concept_map, examples) + bottom(feynman_input + mini_quiz)
这样 html_agent 就不需要“猜”。

2.3 DSL 应该决定“内容硬要求的触发条件”

把你之前 prompt 里“必须有公式/数值例题/标准化/3D”等统统变成 DSL 的 requires，并且是节点级触发，而不是全局强制。

3) DSL 的第三性作用：提供“可组合的模块边界”，降低生成复杂度

你现在的单位是“一个节点生成一大块 HTML”，但节点内部往往需要多个组件：定义区、交互区、反馈区、练习区、反思区……
如果 DSL 不能把这些组件边界说清楚，agent 会在一个巨大的自由文本空间里拼凑，最终质量不可控。

因此 DSL 要做的是：把节点拆成一组可复用的 pedagogical UI primitives（教学 UI 原语），例如：

ExplainBlock（解释区：白话+形式化）

RulePanel（规则面板：变量—规则—观察点）

InteractiveWidget（交互小部件：类型+状态+操作）

WorkedExample（例题：输入—步骤—输出）

Check（即时测验：题目+选项+解析）

Reflection（反思：提示+输入+反馈）

DSL 不需要规定每个 HTML 的细节，但要规定：这次节点由哪些原语组成，每个原语的输入是什么。

4) 你的系统为什么“DSL 和 html_agent 同时有问题”
4.1 DSL 目前更多是“教学元数据”，不是“生成契约”

你有：knowledge_type、bloom、difficulty、scaffolding、presentation_mode。
但缺少：reveal_rule、state vars、action、feedback mapping、interaction_type、layout schema。
所以 html_agent 只能靠 prompt 猜，猜就会漂移。

4.2 html_agent prompt 反过来“覆盖 DSL”

你在 prompt 里强制了太多通用规则（3D、双向高亮、拖拽、公式、数值例题、播放控制……），这些规则很多时候与具体节点不匹配，导致：

DSL 的字段变得“不重要”（反正 prompt 会覆盖一切）

agent 生成变成“满足通用硬规则”的工程作文，而不是“执行 DSL 契约”

这就是“没有协同”。

5) 重新定位：DSL 的正确角色划分（你需要一个清晰的责任边界）
DSL 负责（控制面）

语义控制：学什么、学到什么程度、避免什么误解

揭示控制：规则是什么、变量是什么、操作是什么、反馈是什么

结构控制：页面由哪些组件组成、布局是什么

复杂度控制：交互类型、交互复杂度、哪些 requires 生效

评测控制：每个节点的可验证指标（coverage、consistency、constraints satisfied）

html_agent 负责（生成面）

把 DSL 契约翻译成 HTML/CSS/JS 实现

补全具体内容（例子、表述、题目、解释文字），但不能改契约

生成工程实现细节（DOM、事件、错误处理）

产出可运行片段 + 可验证痕迹（data- attributes / inline comments）

一句话：DSL 定义“做什么、为什么、怎么验收”；agent 只负责“怎么实现与填充”。

6) 你要最大化 DSL 优势，需要新增的“最小字段集”（关键）

如果只允许你对 DSL 做最小改动，我建议至少加入以下字段（每个节点级别）：

reveal_rule: string（1句规则/因果）

manipulated_vars: [string]（可控变量）

observed_vars: [string]（要观察的结果）

interaction_type: enum（预定义交互类型）

feedback_mapping: short spec（if/else 或映射描述）

layout_schema: enum + slots（布局模板与槽位）

requires: [enum]（仅当需要才触发拖拽/双向高亮/step player/数值例题等）

validation_checks: [enum]（用于后验自动检查）

这套字段的意义是：把“可控性”从 prompt 迁移到 DSL。
否则你 prompt 再长也没用。