# EduFlow Agent 文件组织结构

## 📁 新的组织方式（按DSL版本配对）

EduFlow采用**DSL版本**作为核心维度，每个版本包含：
- **Planner Prompt**: 定义如何生成教案DSL
- **HTML Agent**: 定义如何将DSL节点渲染为HTML交互组件

每个版本是一个**完整的配对**，不可混用。

---

## 🎯 三个版本及其配对关系

### DSL v1: 默认版本（元数据型 + ZPD调控）

**设计理念**: 自由度最高，通过标签推断页面结构

| 组件 | 文件 | 说明 |
|------|------|------|
| **Planner基类** | `planner_base.py` | LessonPlannerAgent通用实现 |
| **Planner Prompt** | `v1_planner_zpd.py` | ZPD调控型提示词，根据学情动态调整 |
| **HTML Agent** | `v1_html_agent.py` | HTMLVisualAgent，24K prompt，自由度最高 |

**特点**:
- Planner生成DSL时包含大量元数据标签
- HTML Agent根据标签自由发挥，创造性强
- 适合探索性教学设计

---

### DSL v2: 契约版本（可执行契约）

**设计理念**: 通过契约约束HTML Agent行为，减少自由度

| 组件 | 文件 | 说明 |
|------|------|------|
| **Planner Prompt** | `v2_planner.py` | 契约型提示词，定义reveal_rule等契约字段 |
| **HTML Agent** | `v2_html_agent.py` | ContractHTMLAgent，执行契约生成UI Plan再转HTML |

**特点**:
- Planner生成DSL时明确定义4个契约字段:
  - `reveal_rule`: 要揭示的规则
  - `manipulated_vars`: 学生操作的变量
  - `observed_vars`: 学生观察的结果
  - `feedback_mapping`: 操作↔反馈映射
- HTML Agent按契约生成交互，中等自由度
- 适合结构化教学设计

---

### DSL v3: 代数构造子版本（范畴论）

**设计理念**: 基于初始代数，通过构造子+槽位确定性生成

| 组件 | 文件 | 说明 |
|------|------|------|
| **Planner Prompt** | `v3_planner.py` | 代数构造子型，选择constructor并填充required_slots |
| **HTML Agent** | `v3_html_agent.py` | SlotFillerHTMLAgent，槽位填充，结构由构造子决定 |

**特点**:
- Planner生成DSL时选择预定义的**构造子**:
  - `ScenarioHook`: 情境导入
  - `ConceptReveal`: 概念揭示
  - `PredictFirst`: 预测优先
  - `StepWalkthrough`: 步骤演示
  - `WorkedExample`: 例题讲解
  - `CompareContrast`: 对比辨析
  - `ParameterSweep`: 参数探索
  - `PracticeExercise`: 练习巩固
- HTML Agent只负责**填充槽位内容**，结构完全由构造子决定
- 自由度最低，但可预测性最强
- 适合标准化教学设计

---

## 🔄 如何切换版本

### 方法1: 通过环境变量（全局默认）

```bash
# .env 文件
DSL_VERSION=v3
HTML_AGENT_VERSION=v3
```

### 方法2: 通过HTTP Header（请求级别）

```python
response = requests.post(
    "http://localhost:8000/plan_lesson",
    headers={
        "X-DSL-Version": "v3",
        "X-Agent-Version": "v3"
    },
    json={...}
)
```

### 方法3: 前端UI选择器

在前端表单中选择DSL版本和Agent版本，请求会自动带上对应的Header。

---

## 🗂️ 文件结构

```
app/agents/
├── README.md                    # 本文档
│
├── # === DSL v1 (默认版本/ZPD调控) ===
├── planner_base.py              # LessonPlannerAgent基类（通用）
├── v1_planner_zpd.py            # v1 Planner Prompt (ZPD调控)
├── v1_html_agent.py             # v1 HTML Agent (自由度最高)
│
├── # === DSL v2 (契约版本) ===
├── v2_planner.py                # v2 Planner Prompt (契约型)
├── v2_html_agent.py             # v2 HTML Agent (契约执行)
│
├── # === DSL v3 (代数构造子版本) ===
├── v3_planner.py                # v3 Planner Prompt (代数构造子)
├── v3_html_agent.py             # v3 HTML Agent (槽位填充)
│
├── # === 通用工具 ===
├── interaction_templates.py     # 交互模板库
├── node_quality_standards.py    # 节点质量标准
├── quality_checker.py           # HTML质量检查器
├── md_agent.py                  # Markdown脚本生成器
├── lesson_plan_doc_agent.py     # 教案文档生成器
│
└── __init__.py                  # 模块导出
```

---

## ⚙️ 配对使用矩阵

| DSL版本 | Planner Prompt | HTML Agent | 推荐场景 |
|---------|---------------|------------|----------|
| **v1** | `v1_planner_zpd.py` | `v1_html_agent.py` | 探索性教学，需要创造力 |
| **v2** | `v2_planner.py` | `v2_html_agent.py` | 结构化教学，需要契约约束 |
| **v3** | `v3_planner.py` | `v3_html_agent.py` | 标准化教学，需要可预测性 |

⚠️ **重要**: 不要跨版本混用！例如，不要用v1的Planner生成的DSL去喂v3的HTML Agent。

---

## 📝 已删除的文件（实验性，不再维护）

- ❌ `html_agent_enhanced.py` - 旧增强版
- ❌ `html_agent_layered.py` - 分层prompt版（实验性）
- ❌ `html_agent_optimized.py` - 优化版（实验性）

这些文件已被移除，统一为v1/v2/v3三个正式版本。

---

## 🔍 版本选择建议

### 选择 v1 如果:
- ✅ 你希望AI有更大的创造空间
- ✅ 教学内容较新颖，没有固定模式
- ✅ 你愿意接受生成结果的不确定性
- ❌ 但生成的HTML可能格式不统一

### 选择 v2 如果:
- ✅ 你希望平衡创造性和约束性
- ✅ 教学需要明确的交互契约（操作→反馈）
- ✅ 你想要UI Plan作为中间表示以便调试
- ⚖️ 生成时间适中

### 选择 v3 如果:
- ✅ 你希望生成结果高度可预测
- ✅ 教学内容适合标准化模板
- ✅ 你需要严格的质量控制
- ⚠️ 但生成时间较长（每个节点都调用LLM填槽）

---

## 🚀 开发指南

### 添加新的构造子（v3）

1. 在`v3_planner.py`的`CONSTRUCTOR_SLOTS`中定义新构造子
2. 在`v3_html_agent.py`的`LAYOUT_TEMPLATES`中添加对应HTML模板
3. 更新本README的构造子列表

### 调试技巧

- 查看Planner生成的DSL: 检查`reveal_rule`（v2）或`constructor`（v3）字段
- 查看HTML Agent日志: 观察`🎰 SlotFillerHTMLAgent开始处理节点`日志
- 对比不同版本: 用同样的教案请求测试v1/v2/v3的差异

---

**最后更新**: 2026-01-13
**维护者**: EduFlow开发团队
