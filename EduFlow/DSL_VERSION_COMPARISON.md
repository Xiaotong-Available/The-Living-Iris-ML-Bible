# EduFlow DSL 版本对比

## 核心差异

| 维度 | v1 (ZPD) | v2 (Contract) | v3 (Algebraic) |
|------|----------|---------------|----------------|
| **设计理念** | 标签推断 | 可执行契约 | 代数构造子 |
| **决策时机** | html_agent推断 | DSL约束 | DSL完全确定 |
| **核心字段** | `knowledge_type` + `presentation_mode` | `reveal_rule` + `requires` + `interaction_type` | `constructor` + `slots` |
| **理论基础** | ZPD调控 | 契约式设计 | 范畴论初始代数 |

---

## v1: 标签推断型（ZPD）

### 核心字段
```json
{
  "node_type": "concept_explain",
  "knowledge_type": "concept",
  "presentation_mode": "definition_plus_diagram",
  "interaction_level": "medium",
  "difficulty_level": "intro",
  "bloom_level": "understand"
}
```

### 特点
- **标签驱动**：html_agent根据标签推断页面结构
- **ZPD调控**：根据学情动态调整`difficulty_level`和`scaffolding_level`
- **自由度高**：html_agent有较大的创作空间
- **不确定性**：相同标签可能生成不同页面

### 适用场景
- 快速原型，允许html_agent发挥
- 学情驱动的适应性教学

---

## v2: 契约型（Contract）

### 核心新增字段
```json
{
  "reveal_rule": "PageRank的核心：重要网页被更多重要网页链接",
  "manipulated_vars": ["selected_scenario"],
  "observed_vars": ["student_prediction"],
  "interaction_type": "scenario_switch",
  "layout_schema": "hero_plus_cards",
  "requires": ["classify-and-feedback", "inline-check"],
  "feedback_mapping": {
    "change_scenario": "切换到不同案例，观察规律"
  }
}
```

### 特点
- **契约约束**：DSL明确定义"操作→结果"的映射
- **交互类型枚举**：`parameter_sweep`, `step_player`, `classify_and_feedback`等12种
- **布局模式预定义**：`two_column_compare`, `step_flow`, `worked_example`等
- **按需强化**：`requires`只在需要时触发（如3D、拖拽排序）

### 适用场景
- 需要标准化交互模式
- 明确的因果揭示（操作→观察）
- 减少html_agent的不确定性

---

## v3: 代数构造子型（Algebraic）

### 核心结构
```json
{
  "constructor": "CompareContrast",
  "slots": {
    "concept_a": "回归：预测连续数值",
    "concept_b": "分类：预测离散类别",
    "key_difference": "输出类型不同：连续vs离散",
    "diagnostic_question": "预测房价应该用？",
    "diagnostic_options": ["回归", "分类"]
  },
  "optional_slots": {
    "visual_metaphor": "温度计vs开关",
    "common_confusion": "误将回归用于类别判断"
  }
}
```

### 16个构造子
| 类型 | 构造子 | 用途 |
|------|--------|------|
| **导入** | `ScenarioHook` | 场景钩子 |
| | `PredictionPrompt` | 预测提示 |
| **概念** | `ConceptReveal` | 概念揭示 |
| | `CompareContrast` | 对比辨析 |
| | `MisconceptionFix` | 误解修正 |
| **过程** | `StepWalkthrough` | 步骤演示 |
| | `ParameterExplore` | 参数探索 |
| | `AlgorithmTrace` | 算法追踪 |
| **练习** | `WorkedExample` | 例题讲解 |
| | `ScaffoldedPractice` | 支架练习 |
| | `DiagnosticQuiz` | 诊断测验 |
| **应用** | `TransferScenario` | 迁移场景 |
| | `DesignChallenge` | 设计挑战 |
| **元认知** | `ReflectionPrompt` | 反思提示 |
| | `StrategySummary` | 策略总结 |

### 特点
- **代数数据类型**：`Constructor(slots) → 确定性HTML`
- **槽位填充**：html_agent只负责填槽，不做结构决策
- **组合律保证**：`F(g∘f) = F(g)∘F(f)`，DSL修改可预测页面变化
- **范畴论基础**：
  - 初始代数：构造子是"生成器"
  - Monoidal Category：流程组合（`seq`, `par`, `branch`）
  - Comonad：上下文传播（`adaptation_trace`）

### 适用场景
- 需要完全可预测的生成
- 大规模标准化内容生成
- 研究DSL设计的理论边界

---

## 版本选择建议

| 场景 | 推荐版本 | 理由 |
|------|----------|------|
| 快速原型 | v1 | Agent自由度高 |
| 生产环境 | v2 | 标准化+可控 |
| 理论研究 | v3 | 范畴论严格保证 |
| 个性化教学 | v1 | ZPD动态调控 |
| 大规模生成 | v3 | 确定性最强 |

---

## 示例对比

### 同一教学目标的三种DSL

**目标**：教学生理解"回归vs分类"

#### v1 (ZPD)
```json
{
  "node_type": "comparison_activity",
  "knowledge_type": "concept",
  "presentation_mode": "case_comparison",
  "interaction_level": "medium",
  "difficulty_level": "intro"
}
```
→ html_agent推断：可能生成双列对比、表格、测验等

#### v2 (Contract)
```json
{
  "reveal_rule": "回归输出连续值，分类输出离散类别",
  "manipulated_vars": ["selected_example"],
  "observed_vars": ["output_type"],
  "interaction_type": "classify_and_feedback",
  "layout_schema": "two_column_compare",
  "requires": ["inline-check"]
}
```
→ html_agent必须：双列布局 + 分类判断 + 即时反馈

#### v3 (Algebraic)
```json
{
  "constructor": "CompareContrast",
  "slots": {
    "concept_a": "回归：预测房价（连续）",
    "concept_b": "分类：判断花种类（离散）",
    "key_difference": "输出数据类型",
    "diagnostic_question": "预测股价用？",
    "diagnostic_options": ["回归✓", "分类✗"]
  }
}
```
→ html_agent：使用`CompareContrast`模板 + 填入槽位内容
