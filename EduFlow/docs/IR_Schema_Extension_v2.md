# IR Schema 扩展 v2.0
**支持算子专属 Section 生成的新字段**

---

## 新增字段概览

为了支持基于算子认知特点的动态 section 生成，IR 需要扩展以下字段：

| 字段名 | 类型 | 必需 | 说明 |
|--------|------|------|------|
| `learner_level` | string | 否 | 学习者水平：`beginner` / `intermediate` / `advanced` |
| `cognitive_pathway` | string | 否 | 该算子的认知路径描述 |
| `key_transitions` | list[dict] | 否 | 关键认知转换点列表 |
| `scaffolding_needs` | string | 否 | 脚手架支持需求：`high` / `medium` / `low` |

---

## 字段详细说明

### 1. `learner_level`（学习者水平）

**用途**：根据学习者水平动态调整 section 结构和数量

**取值**：
- `"beginner"`：初学者，需要更多演示性 section
- `"intermediate"`：中级学习者（默认值）
- `"advanced"`：高阶学习者，需要更多探索性 section

**影响**：
- **beginner**：
  - 某些算子会添加"示例演示" section（如 `pattern_extraction`、`composition`）
  - 降低认知负荷，提供更多引导
  - Agency ratio 自动降低

- **advanced**：
  - 某些算子会添加"元认知反思"或"优化挑战" section（如 `level_elevation`、`composition`）
  - 提高探索深度，减少引导
  - Agency ratio 自动提高

**示例**：
```json
{
  "operator_subtype": "composition",
  "learner_level": "beginner",
  // 生成 5 个 section：⓪ 示例演示 + ① 组件库 + ② 自由组合 + ③ 流程验证 + ④ 标准对比
}
```

```json
{
  "operator_subtype": "composition",
  "learner_level": "advanced",
  // 生成 5 个 section：① 组件库 + ② 自由组合 + ③ 流程验证 + ④ 标准对比 + ⑤ 优化挑战
}
```

---

### 2. `cognitive_pathway`（认知路径）

**用途**：描述该算子的认知发展路径，用于生成 section 的顺序和侧重点

**类型**：字符串，自然语言描述

**格式**：`"起点 → 中间步骤 → 终点"`

**示例**：

```json
{
  "operator_subtype": "pattern_extraction",
  "cognitive_pathway": "观察多个实例 → 识别共性特征 → 归纳抽象规律 → 验证泛化能力"
}
```

```json
{
  "operator_subtype": "assumption_replacement",
  "cognitive_pathway": "识别核心假设 → 构造违反假设的反例 → 对比正常与异常后果 → 理解假设的适用边界"
}
```

**用途场景**：
- 生成 section 的 focus 描述时参考
- 验证 section 顺序是否符合认知发展规律
- 在教学材料中显示"学习路径图"

---

### 3. `key_transitions`（关键认知转换点）

**用途**：标注认知路径中的关键转换点，每个转换点对应一个 section

**类型**：列表，每个元素是一个字典

**字段结构**：
```json
{
  "from_state": "起始认知状态",
  "to_state": "目标认知状态",
  "transition_type": "转换类型",
  "difficulty": "难度等级",
  "support_needed": "所需支持"
}
```

**转换类型**（`transition_type`）：
- `"concrete_to_abstract"`：具体到抽象
- `"abstract_to_concrete"`：抽象到具体
- `"single_to_multiple"`：单一到多元
- `"local_to_global"`：局部到全局
- `"observation_to_inference"`：观察到推理
- `"rule_to_application"`：规则到应用

**难度等级**（`difficulty`）：
- `"low"`：容易跨越
- `"medium"`：需要引导
- `"high"`：需要大量支持

**示例**：

```json
{
  "operator_subtype": "pattern_extraction",
  "key_transitions": [
    {
      "from_state": "看到多个具体实例",
      "to_state": "识别共同特征",
      "transition_type": "observation_to_inference",
      "difficulty": "medium",
      "support_needed": "特征开关工具，高亮满足条件的实例"
    },
    {
      "from_state": "识别共同特征",
      "to_state": "归纳抽象规律",
      "transition_type": "concrete_to_abstract",
      "difficulty": "high",
      "support_needed": "规则构建区，实时验证规则覆盖率"
    },
    {
      "from_state": "归纳抽象规律",
      "to_state": "验证泛化能力",
      "transition_type": "rule_to_application",
      "difficulty": "low",
      "support_needed": "新实例生成器，预测-验证循环"
    }
  ]
}
```

**用途场景**：
- 每个 transition 对应一个 section
- `difficulty` 决定该 section 的交互复杂度
- `support_needed` 指导该 section 的工具设计

---

### 4. `scaffolding_needs`（脚手架支持需求）

**用途**：指示该算子需要多少教学支持（脚手架）

**取值**：
- `"high"`：高支持需求
  - 更多演示性内容
  - 分步引导
  - 即时反馈
  - 错误预防

- `"medium"`：中等支持需求（默认值）
  - 平衡演示和探索
  - 关键时刻引导
  - 延迟反馈

- `"low"`：低支持需求
  - 最小化引导
  - 开放式探索
  - 学习者主导

**与 Agency Ratio 的关系**：
- `scaffolding_needs: "high"` → 低 agency ratio (0.3-0.5)
- `scaffolding_needs: "medium"` → 中 agency ratio (0.5-0.7)
- `scaffolding_needs: "low"` → 高 agency ratio (0.7-0.9)

**示例**：

```json
{
  "operator_subtype": "decomposition",
  "scaffolding_needs": "high",
  // 原因：分解是演示性操作，学习者主要观察系统如何分解
  // 生成更多动画演示，更少自由操作
}
```

```json
{
  "operator_subtype": "composition",
  "scaffolding_needs": "low",
  // 原因：组合是建构性操作，学习者需要主动尝试
  // 生成更多自由工作区，更少引导
}
```

---

## IR 生成 Prompt 更新

### 原 Prompt（部分）

```python
OPERATOR_IR_PROMPT = """
生成教学中间表示（IR），包含以下字段：
- operator_subtype: 算子类型
- learner_hook: 引入语
- learning_goal: 学习目标
- concept_brief: 概念简介
- key_formula: 核心公式
...
"""
```

### 新 Prompt（扩展）

```python
OPERATOR_IR_PROMPT = """
生成教学中间表示（IR），包含以下字段：

## 基础字段（必需）
- operator_subtype: 算子类型
- learner_hook: 引入语
- learning_goal: 学习目标
- concept_brief: 概念简介
- key_formula: 核心公式
...

## 新增字段（可选但推荐）

### learner_level（学习者水平）
根据主题难度和目标学习者，选择：
- "beginner": 初学者（本科低年级、首次接触该主题）
- "intermediate": 中级学习者（本科高年级、有基础知识）
- "advanced": 高阶学习者（研究生、深入研究）

### cognitive_pathway（认知路径）
用一句话描述学习者的认知发展路径，格式：
"起点 → 中间步骤1 → 中间步骤2 → 终点"

示例：
- pattern_extraction: "观察多个实例 → 识别共性特征 → 归纳抽象规律 → 验证泛化能力"
- composition: "理解组件功能 → 尝试自由组合 → 验证流程完整性 → 对比标准方案"

### key_transitions（关键认知转换点）
列出 3-4 个关键认知转换点，每个包含：
```json
{
  "from_state": "起始认知状态（学习者当前理解）",
  "to_state": "目标认知状态（期望达到的理解）",
  "transition_type": "转换类型（concrete_to_abstract / observation_to_inference 等）",
  "difficulty": "难度等级（low / medium / high）",
  "support_needed": "所需支持（具体的工具或引导方式）"
}
```

### scaffolding_needs（脚手架支持需求）
根据算子的认知操作特点，选择：
- "high": 演示性算子（如 decomposition, coordinate_reframing）
- "medium": 平衡型算子（如 parameter_variation, encoding_shift）
- "low": 建构性算子（如 composition, instantiation）

## 字段生成指南

1. **learner_level** 应该与 topic 的难度匹配
   - 基础主题（如线性回归）→ beginner
   - 中级主题（如流形学习）→ intermediate
   - 高级主题（如变分推断）→ advanced

2. **cognitive_pathway** 应该反映该算子的本质
   - O1（抽象/实例化）：具体 ↔ 抽象
   - O2（表征转换）：源表征 → 目标表征
   - O3（结构重组）：整体 → 部分 或 部分 → 整体
   - O4（约束扰动）：默认 → 变化 → 观察影响
   - O5（结构映射）：源域 → 目标域

3. **key_transitions** 应该对应 section 的数量
   - 3 个 transition → 3 个 section
   - 4 个 transition → 4 个 section

4. **scaffolding_needs** 应该与 agency_ratio 一致
   - high scaffolding → low agency (0.3-0.5)
   - medium scaffolding → medium agency (0.5-0.7)
   - low scaffolding → high agency (0.7-0.9)
"""
```

---

## 完整 IR 示例

### 示例 1：pattern_extraction（模式提取）

```json
{
  "operator_subtype": "pattern_extraction",
  "learner_hook": "为什么这些看似不同的数据集都遵循相同的规律？",
  "learning_goal": "从多个实例中提取共同模式，培养归纳推理能力",
  "concept_brief": "模式提取是从具体实例中识别不变特征的认知过程",
  "key_formula": "Pattern = Invariant(Instance₁, Instance₂, ..., Instanceₙ)",
  
  "learner_level": "intermediate",
  "cognitive_pathway": "观察多个实例 → 识别共性特征 → 归纳抽象规律 → 验证泛化能力",
  "scaffolding_needs": "medium",
  
  "key_transitions": [
    {
      "from_state": "看到多个具体实例",
      "to_state": "识别共同特征",
      "transition_type": "observation_to_inference",
      "difficulty": "medium",
      "support_needed": "特征开关工具，高亮满足条件的实例"
    },
    {
      "from_state": "识别共同特征",
      "to_state": "归纳抽象规律",
      "transition_type": "concrete_to_abstract",
      "difficulty": "high",
      "support_needed": "规则构建区，实时验证规则覆盖率"
    },
    {
      "from_state": "归纳抽象规律",
      "to_state": "验证泛化能力",
      "transition_type": "rule_to_application",
      "difficulty": "low",
      "support_needed": "新实例生成器，预测-验证循环"
    }
  ],
  
  "cases": [
    {"id": 1, "params": {"a": 1, "b": 2}, "result": 3},
    {"id": 2, "params": {"a": 2, "b": 3}, "result": 5},
    {"id": 3, "params": {"a": 3, "b": 4}, "result": 7}
  ]
}
```

### 示例 2：composition（组合）

```json
{
  "operator_subtype": "composition",
  "learner_hook": "如何像搭积木一样组合算法组件，构建完整的机器学习流程？",
  "learning_goal": "理解组件化思维，掌握流程构建和验证方法",
  "concept_brief": "组合是将独立组件按规则连接，形成更大功能单元的过程",
  "key_formula": "Pipeline = Component₁ ∘ Component₂ ∘ ... ∘ Componentₙ",
  
  "learner_level": "beginner",
  "cognitive_pathway": "理解组件功能 → 尝试自由组合 → 验证流程完整性 → 对比标准方案",
  "scaffolding_needs": "low",
  
  "key_transitions": [
    {
      "from_state": "看到独立的组件",
      "to_state": "理解组件的输入输出类型",
      "transition_type": "local_to_global",
      "difficulty": "low",
      "support_needed": "组件卡片标注输入输出类型"
    },
    {
      "from_state": "理解组件功能",
      "to_state": "尝试组合组件",
      "transition_type": "rule_to_application",
      "difficulty": "medium",
      "support_needed": "拖拽画布，类型兼容性检查"
    },
    {
      "from_state": "组合完成",
      "to_state": "验证流程完整性",
      "transition_type": "single_to_multiple",
      "difficulty": "medium",
      "support_needed": "路径检查器，缺失步骤标注"
    },
    {
      "from_state": "验证通过",
      "to_state": "对比标准方案",
      "transition_type": "observation_to_inference",
      "difficulty": "low",
      "support_needed": "并排对比视图，优劣分析"
    }
  ],
  
  "components": [
    {"id": "input_1", "name": "数据加载", "tier": "输入层", "input_type": null, "output_type": "DataFrame"},
    {"id": "transform_1", "name": "标准化", "tier": "预处理层", "input_type": "DataFrame", "output_type": "DataFrame"},
    {"id": "model_1", "name": "PCA降维", "tier": "算法层", "input_type": "DataFrame", "output_type": "Array"},
    {"id": "output_1", "name": "可视化", "tier": "输出层", "input_type": "Array", "output_type": null}
  ]
}
```

---

## 向后兼容性

**旧 IR（不包含新字段）的处理**：
- `learner_level` 默认为 `"intermediate"`
- `cognitive_pathway` 默认为空，不影响 section 生成
- `key_transitions` 默认为空，使用算子默认 section 结构
- `scaffolding_needs` 默认为 `"medium"`

**代码示例**：
```python
def _extract_ir_content(ir_dict: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "learner_level": ir_dict.get("learner_level", "intermediate"),
        "cognitive_pathway": ir_dict.get("cognitive_pathway", ""),
        "key_transitions": ir_dict.get("key_transitions", []),
        "scaffolding_needs": ir_dict.get("scaffolding_needs", "medium"),
        # ... 其他字段
    }
```

---

## 实施计划

1. ✅ **阶段 1**：创建 IR 字段扩展文档（本文档）
2. **阶段 2**：更新 IR 生成 prompt（`v2_ir_generator.py`）
3. **阶段 3**：更新 section 生成器以使用新字段（`v2_operator_sections.py`）
4. **阶段 4**：测试验证新字段的效果
5. **阶段 5**：为所有 15 个算子生成包含新字段的示例 IR

---

**文档版本**：v2.0  
**最后更新**：2026-02-22  
**状态**：已确认，待实施
