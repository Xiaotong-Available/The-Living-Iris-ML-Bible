# EduFlow 产品介绍文档
**面向教育学专家的系统说明**

---

## 目录
1. [产品概述](#1-产品概述)
2. [核心理念与教育学依据](#2-核心理念与教育学依据)
3. [算子设计体系](#3-算子设计体系)
4. [生成流程架构](#4-生成流程架构)
5. [交互模式映射逻辑](#5-交互模式映射逻辑)
6. [UI 生成规则与设计原则](#6-ui-生成规则与设计原则)
7. [实际案例：流形学习](#7-实际案例流形学习)

---

## 1. 产品概述

### 1.1 什么是 EduFlow？

**EduFlow** 是一个基于认知操作理论的智能教学内容生成系统，能够根据知识主题和学习者特征，自动生成交互式、个性化的教学材料。

**核心特点：**
- **认知操作驱动**：将教学过程形式化为 15 种认知操作算子
- **自适应生成**：根据学习者水平和主题特点动态选择教学策略
- **交互式学习**：生成的内容不是静态文档，而是可操作的认知工具
- **理论支撑**：基于 SOLO 分类法、认知负荷理论、建构主义等教育学理论

### 1.2 与传统教学内容生成的区别

| 维度 | 传统 AI 生成 | EduFlow |
|------|-------------|---------|
| **生成单位** | 文本段落/PPT | 认知操作序列 |
| **交互性** | 静态展示 | 动态探索工具 |
| **个性化** | 内容替换 | 认知路径重构 |
| **理论基础** | 模板填充 | 认知科学建模 |
| **评估指标** | 内容覆盖度 | 认知参与度 |

---

## 2. 核心理念与教育学依据

### 2.1 认知操作理论（Cognitive Operations）

**核心假设：** 学习不是信息传递，而是学习者在教师引导下执行一系列认知操作的过程。

**理论来源：**
1. **SOLO 分类法**（Structure of Observed Learning Outcomes, Biggs & Collis）
   - 将认知发展分为 5 个层级：前结构 → 单点结构 → 多点结构 → 关联结构 → 扩展抽象
   - EduFlow 的算子设计对应不同 SOLO 层级的认知操作

2. **认知负荷理论**（Cognitive Load Theory, Sweller）
   - 内在负荷（intrinsic）：知识本身的复杂度
   - 外在负荷（extraneous）：教学设计引入的额外负荷
   - 相关负荷（germane）：促进图式构建的有效负荷
   - EduFlow 通过算子的 `complexity_shift` 参数管理认知负荷

3. **建构主义学习理论**（Constructivism, Piaget & Vygotsky）
   - 学习者主动建构知识，而非被动接收
   - 最近发展区（ZPD）：学习者当前水平与潜在水平之间的区域
   - EduFlow 的 `agency_ratio` 参数控制学习者主动性

### 2.2 Agency Ratio（学习者主动性比例）

**定义：** 在教学活动中，学习者执行认知操作的比例（0~1）。

**理论依据：**
- **高 agency (≥0.7)**：学习者主导，适合高阶认知任务（分析、创造）
- **中 agency (0.4~0.7)**：引导式探索，适合理解和应用
- **低 agency (<0.4)**：教师演示，适合复杂概念的初次接触

**映射到交互模式：**
```
agency_ratio ≥ 0.7  → learner_active（拖拽、构建、探索）
0.4 ≤ ratio < 0.7   → guided_execution（选择、调参、观察）
ratio < 0.4         → agent_demonstration（播放、展示、解释）
```

### 2.3 Complexity Shift（认知复杂度变化）

**定义：** 执行该认知操作后，学习者面对的认知复杂度变化量（-2 ~ +2）。

**理论依据：**
- **+2**：显著提升抽象层级（如 `level_elevation`：具体→抽象）
- **+1**：增加结构复杂度（如 `composition`：组合子结构）
- **0**：维持复杂度（如 `parameter_variation`：调参观察）
- **-1**：降低复杂度（如 `instantiation`：抽象→具体）
- **-2**：大幅简化（如 `decomposition`：分解复杂结构）

**教学应用：**
- 初学者：先用负 shift 算子降低复杂度，再逐步提升
- 高阶学习者：直接使用正 shift 算子挑战认知边界

---

## 3. 算子设计体系

### 3.1 五大算子类别（Operator Types）

EduFlow 定义了 **15 个认知操作算子**，分为 5 大类：

#### **O1: Abstraction / Instantiation（抽象与实例化）**
控制抽象层级的上下移动。

| 算子 | 描述 | Complexity Shift | Agency Ratio | 教育学依据 |
|------|------|------------------|--------------|-----------|
| `pattern_extraction` | 从多个实例中提取共同规律 | +1 | 0.85 | 归纳推理（Inductive Reasoning） |
| `level_elevation` | 将具体概念提升到更高抽象层 | +2 | 0.80 | 抽象思维发展（Piaget） |
| `selective_suppression` | 忽略无关特征，聚焦核心属性 | 0 | 0.60 | 选择性注意（Selective Attention） |
| `instantiation` | 将抽象规则具体化为实例 | -1 | 0.90 | 具体化策略（Concreteness Fading） |

**教学场景：**
- **初学阶段**：用 `instantiation` 先给具体例子，降低认知负荷
- **理解阶段**：用 `pattern_extraction` 让学习者归纳规律
- **掌握阶段**：用 `level_elevation` 提升到抽象层，形成通用理解

#### **O2: Representation Shift（表征转换）**
在不同表征形式间切换（符号/图形/数值）。

| 算子 | 描述 | Complexity Shift | Agency Ratio | 教育学依据 |
|------|------|------------------|--------------|-----------|
| `encoding_shift` | 在不同表征形式间转换 | +1 | 0.75 | 多重表征理论（Multiple Representations） |
| `coordinate_reframing` | 切换坐标系或参考框架 | +1 | 0.55 | 参考系转换（Frame of Reference） |
| `perspective_shift` | 从不同视角审视同一对象 | +1 | 0.50 | 多视角理解（Multiple Perspectives） |

**教育学依据：**
- **Bruner 的表征理论**：动作表征 → 图像表征 → 符号表征
- **多重表征学习**：同一概念用多种形式表达，促进深度理解

#### **O3: Structural Recomposition（结构重组）**
分解、组合、重排结构。

| 算子 | 描述 | Complexity Shift | Agency Ratio | 教育学依据 |
|------|------|------------------|--------------|-----------|
| `decomposition` | 将复杂结构分解为子结构 | -1 | 0.35 | 任务分解（Task Decomposition） |
| `composition` | 将子结构组合为更大结构 | +1 | 0.85 | 建构主义（Constructivism） |
| `reordering` | 重新排列步骤或元素顺序 | 0 | 0.80 | 程序性知识（Procedural Knowledge） |

**教学场景：**
- **算法学习**：先 `decomposition` 拆解步骤，再 `composition` 组合完整流程
- **问题解决**：用 `reordering` 探索不同策略的效果

#### **O4: Constraint Perturbation（约束扰动）**
改变参数、边界、假设，观察系统变化。

| 算子 | 描述 | Complexity Shift | Agency Ratio | 教育学依据 |
|------|------|------------------|--------------|-----------|
| `parameter_variation` | 改变参数值，观察结果变化 | 0 | 0.80 | 探究式学习（Inquiry-Based Learning） |
| `boundary_stressing` | 测试极端情况和边界条件 | +1 | 0.75 | 边界案例分析（Boundary Case Analysis） |
| `assumption_replacement` | 替换核心假设，观察系统变化 | +2 | 0.70 | 反事实推理（Counterfactual Reasoning） |
| `constraint_relaxation` | 放松约束条件，探索解空间扩展 | +1 | 0.50 | 约束满足问题（CSP） |

**教育学依据：**
- **发现学习**（Bruner）：通过主动探索发现规律
- **变异理论**（Variation Theory）：通过变化理解不变

#### **O5: Structural Mapping（结构映射）**
识别和建立不同领域间的结构对应关系。

| 算子 | 描述 | Complexity Shift | Agency Ratio | 教育学依据 |
|------|------|------------------|--------------|-----------|
| `isomorphic_mapping` | 识别两个领域间的结构同构 | +2 | 0.75 | 类比推理（Analogical Reasoning） |
| `analogical_transfer` | 将已知领域的解法迁移到新领域 | +2 | 0.80 | 迁移学习（Transfer Learning） |
| `structural_embedding` | 将一个结构嵌入到更大结构中 | +1 | 0.45 | 嵌套结构理解（Nested Structures） |

**教育学依据：**
- **Gentner 的结构映射理论**：类比的本质是结构对应
- **迁移理论**：深层结构理解促进知识迁移

### 3.2 算子选择的自适应逻辑

**输入：**
- 知识主题（topic）
- 学习者特征（learner_profile）：水平、背景、偏好
- 上下文（context）：数据类型、是否对比、实例数量等

**输出：**
- 算子序列（6~12 步）
- 每步的交互模式（interaction_pattern）

**选择规则示例：**

```python
# 规则 1: 初学者先降低复杂度
if learner_level == "beginner":
    start_with = ["instantiation", "decomposition"]  # complexity_shift < 0

# 规则 2: 高 agency 任务优先
if agency_ratio >= 0.7:
    prefer = ["composition", "parameter_variation", "instantiation"]

# 规则 3: 数值数据用参数探索
if data_type == "numerical":
    pattern = "dynamic_parameter_lab"

# 规则 4: 对比场景用多视图
if is_comparison:
    pattern = "multi_view_panel" or "dual_representation_view"
```

---

## 4. 生成流程架构

### 4.1 三阶段生成流程

```
┌─────────────────────────────────────────────────────────────┐
│  Phase 1: 规划阶段（Planning）                               │
│  输入：topic + learner_profile + topic_context              │
│  输出：算子序列（6~12 步）                                   │
│  工具：LLM Planner                                          │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  Phase 2: IR 生成阶段（Intermediate Representation）        │
│  对每个算子：                                                │
│    - 调用 v2_ir_generator.py                                │
│    - 生成结构化中间表示（JSON）                              │
│    - 包含：learner_hook, concept_brief, components, etc.   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  Phase 3: HTML 编译阶段（Compilation）                       │
│  对每个 IR：                                                 │
│    - 调用 v2_sectional_compiler.py                          │
│    - 分段生成 HTML（骨架 → Header → Core → Footer）         │
│    - 每段立即写盘，随时可预览                                │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 Phase 1: 规划阶段详解

**目标：** 根据主题和学情，规划一个认知递进的算子序列。

**LLM Prompt 结构：**
```
你是教学设计专家，根据以下信息规划算子序列：

【知识主题】流形学习
【学习者】本科计算机专业，已掌握线性代数、Python
【可用算子】15 个认知操作算子及其功能描述

【规划原则】
1. 认知递进：从直觉/类比 → 形式化 → 应用
2. 可重复：同一算子可多次出现
3. 可跳过：不需要的算子不强行加入
4. 长度：6~12 步

【输出格式】JSON
{
  "lesson_title": "...",
  "teaching_rationale": "整体设计思路",
  "steps": [
    {
      "step": 1,
      "operator_subtype": "instantiation",
      "teaching_intent": "先给具体例子降低认知负荷",
      "step_title": "流形学习的直观案例",
      "context": {...}
    },
    ...
  ]
}
```

**输出示例（流形学习）：**
```json
{
  "lesson_title": "流形学习：从直觉到算法",
  "teaching_rationale": "先用类比建立直觉，再分解算法步骤，最后让学习者自己组合完整流程",
  "steps": [
    {"step": 1, "operator_subtype": "analogical_transfer", "teaching_intent": "用地图展开类比理解流形"},
    {"step": 2, "operator_subtype": "decomposition", "teaching_intent": "拆解 Isomap 算法步骤"},
    {"step": 3, "operator_subtype": "parameter_variation", "teaching_intent": "探索 k 值对邻域图的影响"},
    {"step": 4, "operator_subtype": "composition", "teaching_intent": "组合完整的流形学习流程"},
    ...
  ]
}
```

### 4.3 Phase 2: IR 生成详解

**IR（Intermediate Representation）** 是算子的结构化描述，包含：

```json
{
  "operator_subtype": "composition",
  "interaction_pattern": "drag_and_combine_workspace",
  "execution_mode": "learner_active",
  "agency_ratio": 0.85,
  "complexity_shift": 1,
  
  "learner_hook": "你有没有想过，为什么手机相册能自动聚类照片？...",
  "concept_brief": "流形学习假设高维数据蜷缩在低维曲面上...",
  "key_formula": "d_{geo}(x,y) = min_{path} \\sum ||x_i - x_{i+1}||",
  
  "concept_tiers": [
    {
      "tier": "input",
      "concepts": [
        {"id": "high_dim_data", "label": "高维数据", "icon": "🎲", ...}
      ]
    },
    {
      "tier": "algorithm",
      "concepts": [
        {"id": "isomap", "label": "Isomap", "icon": "🗺️", ...}
      ]
    },
    ...
  ],
  
  "compatibility_rules": {
    "high_dim_data": ["distance_metric", "knn_graph"],
    "isomap": ["low_dim_embed"]
  },
  
  "standard_pipelines": [
    {
      "name": "Isomap完整流程",
      "path": ["high_dim_data", "distance_metric", "knn_graph", "geodesic_dist", "isomap", "low_dim_embed"]
    }
  ]
}
```

**IR 的作用：**
1. **解耦内容与呈现**：内容由 LLM 生成，呈现由编译器控制
2. **可验证性**：IR 是结构化数据，可以验证完整性和一致性
3. **可复用性**：同一 IR 可以编译成不同的前端（Web/移动端）

### 4.4 Phase 3: HTML 编译详解

**分段生成策略**（避免 token 限制）：

```
Step 1: 生成骨架（Skeleton）
  ├─ CSS 样式（固定模板）
  ├─ <!-- SECTION_HEADER --> 占位符
  ├─ <!-- SECTION_CORE --> 占位符
  └─ Footer（固定模板）
  → 立即写盘，此时 HTML 已经可以打开（占位符显示为空白）

Step 2: 填充 Header
  ├─ LLM 生成：learner_hook + concept_brief + prerequisite
  └─ 替换 <!-- SECTION_HEADER --> → 写盘

Step 3: 填充 Core（交互区）
  ├─ LLM 生成：SVG 可视化 + JS 交互逻辑
  └─ 替换 <!-- SECTION_CORE --> → 写盘

Step 4: 可选 - 添加 Chat Widget
  └─ 嵌入 AI 助教对话框
```

**每次 LLM 调用只生成 300~400 行**，不会超 token 限制。

**容错机制：**
- 任何一步失败，已保存的部分仍然有效
- 可以单独重新生成某个 section

---

## 5. 交互模式映射逻辑

### 5.1 交互模式（Interaction Patterns）

EduFlow 定义了 **13 种交互模式**，每种对应一类认知操作的 UI 实现。

| 交互模式 | 适用算子 | 核心交互 | Agency | 教育学依据 |
|---------|---------|---------|--------|-----------|
| `invariant_detection_lab` | pattern_extraction | 多实例对比，归纳规律 | 高 | 归纳推理 |
| `rule_construction_prompt` | level_elevation | 开放式规则构建 | 高 | 建构主义 |
| `feature_toggle_interface` | selective_suppression | 特征开关，观察影响 | 中 | 选择性注意 |
| `example_generation_task` | instantiation | 生成符合规则的实例 | 高 | 生成性学习 |
| `dual_representation_view` | encoding_shift | 两种表征并排对比 | 高 | 多重表征 |
| `transform_view_switch` | coordinate_reframing | 坐标系切换按钮 | 中 | 参考系转换 |
| `multi_view_panel` | perspective_shift | 多视角面板 | 中 | 多视角理解 |
| `expandable_structure_graph` | decomposition | 可展开的树形结构 | 低 | 任务分解 |
| `drag_and_combine_workspace` | composition | 拖拽组合工作台 | 高 | 建构主义 |
| `reorderable_pipeline` | reordering | 可重排的流程图 | 高 | 程序性知识 |
| `dynamic_parameter_lab` | parameter_variation | 滑块调参实验室 | 高 | 探究式学习 |
| `extreme_case_simulator` | boundary_stressing | 极端情况模拟器 | 高 | 边界分析 |
| `soft_hard_toggle` | constraint_relaxation | 约束开关 | 中 | 约束满足 |
| `analogy_mapping_board` | analogical_transfer | 类比映射板 | 高 | 类比推理 |
| `embedding_visualizer` | structural_embedding | 嵌套结构可视化 | 中 | 嵌套理解 |

### 5.2 映射规则：算子 → 交互模式

**一对多映射**：一个算子可以对应多个交互模式，根据上下文选择。

**示例：`pattern_extraction` 算子**

```python
"pattern_extraction": {
    "default_pattern": "invariant_detection_lab",
    "pattern_candidates": [
        {
            "pattern": "invariant_detection_lab",
            "condition": "default",
            "description": "多实例对比，归纳不变量（适合数值数据）"
        },
        {
            "pattern": "feature_toggle_interface",
            "condition": "data_type == 'categorical'",
            "description": "离散特征开关，观察哪些特征决定分类"
        },
        {
            "pattern": "dual_representation_view",
            "condition": "n_instances <= 2 and is_comparison",
            "description": "两个实例并排对比，突出差异"
        }
    ]
}
```

**选择逻辑：**
```python
def select_pattern(operator_subtype, context):
    registry = OPERATOR_REGISTRY[operator_subtype]
    candidates = registry["pattern_candidates"]
    
    for candidate in candidates:
        if evaluate_condition(candidate["condition"], context):
            return candidate["pattern"]
    
    return registry["default_pattern"]
```

**上下文参数（context）：**
- `data_type`: "numerical" | "categorical" | "structural" | "textual"
- `learner_level`: "beginner" | "intermediate" | "advanced"
- `agency_ratio`: 0~1
- `n_instances`: 实例数量
- `has_formula`: 是否涉及公式
- `is_comparison`: 是否需要对比

### 5.3 交互模式的实现规范

每个交互模式都有明确的 **UI 规范** 和 **JS 函数要求**。

**示例：`drag_and_combine_workspace`（拖拽组合工作台）**

**UI 规范：**
```
布局：
  - 左侧（250px）：分层概念库（输入/结构/算法/输出）
  - 右上：SVG 画布（600×600px），学生拖拽节点建立连接
  - 右下：验证区，检查流程完整性

节点：
  - 圆球半径 ≥ 40px，文字在圆内居中
  - 按层级着色（输入蓝/结构紫/算法绿/输出橙）
  - 可拖拽移动

连线：
  - 兼容连接：蓝色实线
  - 不兼容连接：红色虚线 + 错误提示
  - 右键删除

交互：
  - 点击概念卡片 → 节点出现在画布
  - 点击两个节点 → 建立连接
  - 点击"验证流程" → 检查完整性
```

**JS 函数要求：**
```javascript
// 必须实现的核心函数
core_calculateNodePosition()  // 网格布局计算
core_addNode(id, label, tier)  // 添加可拖拽节点
core_makeNodeDraggable(element)  // 拖拽事件监听
core_connectNodes(from, to)  // 建立连接 + 兼容性检查
core_deleteNode(nodeId)  // 删除节点及连线
core_deleteConnection(connId)  // 删除连接
core_validatePipeline()  // 验证流程完整性
core_showHint(message)  // 显示操作提示
core_showError(message)  // 显示错误反馈
```

**LLM 生成 Prompt：**
```
生成「概念图构建工作台」，必须包含：
- 左侧：分层概念库（至少3层，每层3-5个概念卡片）
- 中间：SVG 画布（600×500），学生点击概念卡片→节点出现，点击两个节点→建立连接
- 右侧：验证按钮 + 实时可视化

## 必须实现的交互功能
1. 节点拖拽：mousedown/mousemove/mouseup 实现
2. 删除功能：右键节点/连线 → 上下文菜单 → 删除
3. 兼容性检查：连接时检查 output_type 是否匹配 input_type
4. 操作引导：显示"请点击概念卡片添加节点"等提示
5. 错误反馈：不兼容连接显示红色虚线 + 错误原因

## JS 函数要求
- core_addNode(id, label, tier) → 节点圆球半径=40px，文字居中，字号14px
- core_connectNodes(from, to) → 检查兼容性，兼容→蓝色实线，不兼容→红色虚线
- core_deleteNode(nodeData) → 删除节点及其所有连线
...

## 关键实现细节
[提供完整的代码示例，包括右键菜单、拖拽逻辑、连线检查等]
```

---

## 6. UI 生成规则与设计原则

### 6.1 UI 设计原则

#### 原则 1: 认知负荷最小化

**依据：** 认知负荷理论（Sweller）

**实施：**
- **渐进式披露**：复杂内容分步展示，不一次性呈现
- **视觉层次**：用颜色、大小、位置区分重要性
- **即时反馈**：每个操作立即显示结果，不让学习者猜测

**示例：**
```css
/* 主要操作：大按钮 + 高对比色 */
.primary-action {
  font-size: 16px;
  padding: 12px 24px;
  background: var(--primary);
}

/* 次要信息：小字号 + 低对比色 */
.secondary-info {
  font-size: 12px;
  color: var(--muted);
}
```

#### 原则 2: 直接操作（Direct Manipulation）

**依据：** Shneiderman 的直接操作理论

**实施：**
- **可见对象**：所有可操作元素清晰可见
- **物理动作**：拖拽、点击等自然手势
- **即时反馈**：操作结果立即可见
- **可逆性**：支持撤销和重置

**示例：**
```javascript
// 拖拽节点时，实时更新连线位置
element.addEventListener('mousemove', function(e) {
  if (isDragging) {
    nodeData.x = svgX;
    nodeData.y = svgY;
    updateConnections(nodeData);  // 立即更新连线
  }
});
```

#### 原则 3: 脚手架（Scaffolding）

**依据：** Vygotsky 的最近发展区理论

**实施：**
- **操作提示**：初次使用时显示引导
- **错误反馈**：不只说"错误"，还说"为什么错"和"怎么改"
- **渐进式挑战**：先简单任务，再复杂任务

**示例：**
```javascript
// 初次进入显示提示
if (isFirstVisit) {
  showHint("请点击左侧概念卡片添加节点到画布");
}

// 错误时给出具体原因
if (!isCompatible) {
  showError(`❌ 不兼容：${from.label}输出${from.outputType}，但${to.label}需要${to.inputType}`);
}
```

#### 原则 4: 多重表征

**依据：** Bruner 的表征理论 + 多重表征学习

**实施：**
- **符号表征**：公式、代码
- **图形表征**：图表、动画
- **数值表征**：数据表格
- **联动高亮**：不同表征间建立对应关系

**示例：**
```html
<!-- 左侧：符号表征 -->
<div class="formula">
  d<sub>geo</sub>(x,y) = min<sub>path</sub> ∑ ||x<sub>i</sub> - x<sub>i+1</sub>||
</div>

<!-- 右侧：图形表征 -->
<svg id="manifold-viz">
  <!-- 流形曲面可视化 -->
</svg>

<!-- 联动：点击公式中的 d_geo，高亮图中的测地路径 -->
```

### 6.2 UI 生成规则

#### 规则 1: 布局规则

**单 Section 布局：**
```html
<div class="page">
  <div class="card-hook">Learner Hook</div>
  <div class="card">Concept Brief</div>
  <div id="core-interaction">
    <!-- 交互区：根据 interaction_pattern 生成 -->
  </div>
</div>
```

**多 Section 布局（Tab）：**
```html
<div class="tab-nav">
  <button class="tab-btn active">① 视角A</button>
  <button class="tab-btn">② 视角B</button>
</div>
<div class="tab-panels">
  <div id="tab-0" class="tab-panel active">...</div>
  <div id="tab-1" class="tab-panel">...</div>
</div>
```

#### 规则 2: 颜色语义

```css
:root {
  --primary: #4fc3f7;    /* 主要操作：蓝色 */
  --success: #3fb950;    /* 成功状态：绿色 */
  --warning: #d29922;    /* 警告信息：黄色 */
  --error: #f85149;      /* 错误状态：红色 */
  --muted: #8b949e;      /* 次要信息：灰色 */
}

/* 层级着色（composition 算子） */
.tier-input { background: #2196f3; }      /* 输入层：蓝色 */
.tier-structure { background: #9c27b0; }  /* 结构层：紫色 */
.tier-algorithm { background: #4caf50; }  /* 算法层：绿色 */
.tier-output { background: #f39c12; }     /* 输出层：橙色 */
```

#### 规则 3: 交互反馈

**Hover 状态：**
```css
.concept-card:hover {
  transform: translateX(4px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
```

**Active 状态：**
```css
.node-circle.selected {
  stroke-width: 4;
  filter: drop-shadow(0 0 10px rgba(0,0,0,0.4));
}
```

**Loading 状态：**
```javascript
showHint("⏳ 正在验证流程...");
// 执行验证
showHint("✅ 验证成功！");
```

#### 规则 4: 响应式设计

```css
/* 桌面端：三栏布局 */
@media (min-width: 768px) {
  .workspace {
    display: flex;
    gap: 16px;
  }
  .concept-library { flex: 0 0 250px; }
  .canvas { flex: 1; }
}

/* 移动端：垂直堆叠 */
@media (max-width: 767px) {
  .workspace {
    display: block;
  }
  .concept-library { width: 100%; }
}
```

### 6.3 SVG 可视化规范

**坐标系统：**
```javascript
// 统一使用 viewBox，便于缩放
<svg viewBox="0 0 600 500" width="100%" height="500">
  <!-- 内容 -->
</svg>
```

**动画规范：**
```javascript
// 使用 requestAnimationFrame 实现流畅动画
function animate() {
  // 更新状态
  updateVisualization();
  requestAnimationFrame(animate);
}
```

**交互规范：**
```javascript
// SVG 元素必须设置 pointer-events
.connection-line {
  pointer-events: stroke;  /* 让连线可点击 */
  stroke-width: 8;         /* 足够粗便于点击 */
}
```

---

## 7. 实际案例：流形学习

### 7.1 规划阶段输出

**LLM 规划的算子序列：**

```json
{
  "lesson_title": "流形学习：从直觉到算法",
  "teaching_rationale": "先用类比建立直觉，再分解算法步骤，最后让学习者自己组合完整流程",
  "steps": [
    {
      "step": 1,
      "operator_subtype": "analogical_transfer",
      "teaching_intent": "用地图展开类比理解流形假设",
      "step_title": "流形学习的直观类比"
    },
    {
      "step": 2,
      "operator_subtype": "decomposition",
      "teaching_intent": "拆解 Isomap 算法的核心步骤",
      "step_title": "Isomap 算法分解"
    },
    {
      "step": 3,
      "operator_subtype": "parameter_variation",
      "teaching_intent": "探索 k 值对邻域图的影响",
      "step_title": "k-NN 参数探索"
    },
    {
      "step": 4,
      "operator_subtype": "composition",
      "teaching_intent": "组合完整的流形学习流程",
      "step_title": "概念图构建工作台"
    },
    {
      "step": 5,
      "operator_subtype": "perspective_shift",
      "teaching_intent": "对比欧氏距离与测地距离",
      "step_title": "距离度量的视角切换"
    }
  ]
}
```

### 7.2 Step 4: Composition 算子详解

**IR 生成：**
```json
{
  "operator_subtype": "composition",
  "interaction_pattern": "drag_and_combine_workspace",
  "agency_ratio": 0.85,
  "complexity_shift": 1,
  
  "learner_hook": "你有没有想过，为什么你的手机相册能自动把相似的照片聚在一起？这背后其实是流形学习在起作用。今天，我们就像搭积木一样，把'寻找邻居'和'计算距离'这些核心零件拼起来，亲手构建一个简单的降维模型。",
  
  "concept_brief": "流形学习是一种降维技术，它假设高维数据实际上蜷缩在一个低维的'曲面'上。它的工作方式不是粗暴地压缩数据，而是先识别出数据点之间的局部邻居关系，然后尝试在低维空间中'展开'这个曲面，同时保持这些局部结构。",
  
  "key_formula": "d_{geo}(x,y) = \\min_{path} \\sum_{i} ||x_i - x_{i+1}||",
  
  "concept_tiers": [
    {
      "tier": "input",
      "label": "📥 输入层",
      "concepts": [
        {
          "id": "high_dim_data",
          "label": "高维数据",
          "icon": "🎲",
          "description": "原始高维数据点集合",
          "input_type": null,
          "output_type": "data_matrix"
        }
      ]
    },
    {
      "tier": "structure",
      "label": "🔗 结构层",
      "concepts": [
        {
          "id": "distance_metric",
          "label": "距离度量",
          "icon": "📏",
          "description": "定义数据点之间的相似性",
          "input_type": "data_matrix",
          "output_type": "distance_matrix"
        },
        {
          "id": "knn_graph",
          "label": "k-NN图",
          "icon": "🕸️",
          "description": "为每个点找k个最近邻",
          "input_type": "data_matrix|distance_matrix",
          "output_type": "graph"
        }
      ]
    },
    {
      "tier": "algorithm",
      "label": "⚙️ 算法层",
      "concepts": [
        {
          "id": "isomap",
          "label": "Isomap",
          "icon": "🗺️",
          "description": "保持测地距离的降维算法",
          "input_type": "geodesic_matrix",
          "output_type": "embedding"
        }
      ]
    },
    {
      "tier": "output",
      "label": "📤 输出层",
      "concepts": [
        {
          "id": "low_dim_embed",
          "label": "低维嵌入",
          "icon": "🎯",
          "description": "降维后的低维坐标",
          "input_type": "embedding",
          "output_type": null
        }
      ]
    }
  ],
  
  "compatibility_rules": {
    "high_dim_data": ["distance_metric", "knn_graph"],
    "distance_metric": ["knn_graph", "mds"],
    "knn_graph": ["geodesic_dist", "lle"],
    "isomap": ["low_dim_embed"]
  },
  
  "standard_pipelines": [
    {
      "name": "Isomap完整流程",
      "path": ["high_dim_data", "distance_metric", "knn_graph", "geodesic_dist", "isomap", "low_dim_embed"],
      "formula": "MDS(d_geo(G(X, k)))"
    }
  ]
}
```

**HTML 编译输出：**

生成的 HTML 包含：
1. **Learner Hook**：激发好奇心的场景
2. **Concept Brief**：流形学习的核心概念
3. **交互工作台**：
   - 左侧：分层概念库（4 层，10+ 个概念卡片）
   - 右上：SVG 画布（600×600px）
   - 右下：验证区
4. **完整的 JS 交互逻辑**：
   - 拖拽节点
   - 建立连接
   - 兼容性检查
   - 右键删除
   - 流程验证

**学习者体验：**
1. 点击"高维数据"卡片 → 节点出现在画布
2. 点击"距离度量"卡片 → 又一个节点出现
3. 点击两个节点 → 建立连接，系统检查兼容性
   - 兼容 → 蓝色实线
   - 不兼容 → 红色虚线 + 错误提示："高维数据输出 data_matrix，但 Isomap 需要 geodesic_matrix"
4. 继续添加节点，构建完整流程
5. 点击"验证流程" → 系统检查是否有从输入到输出的完整路径
   - 有 → 显示对应公式和可视化
   - 无 → 提示缺失步骤

**教育学价值：**
- **主动建构**：学习者自己组合算法流程，而非被动接收
- **即时反馈**：每个操作立即显示结果，强化正确理解
- **错误学习**：不兼容连接提供具体原因，促进深度理解
- **可视化思维**：用图形化方式理解抽象的算法流程

### 7.3 生成效果统计

**流形学习主题生成结果：**
- **算子数量**：17 个（LLM 规划）
- **生成时间**：约 20 分钟
- **成功率**：100%（IR 和 HTML 都成功）
- **平均文件大小**：25KB HTML + 2.5KB IR
- **交互功能**：拖拽、点击、参数调节、动画等

**学习者反馈（模拟）：**
- "终于理解了 Isomap 和 LLE 的区别，原来是中间步骤不同"
- "自己拼出完整流程后，感觉真的掌握了"
- "错误提示很有帮助，知道为什么不能这样连"

---

## 8. 总结与展望

### 8.1 EduFlow 的核心创新

1. **认知操作形式化**
   - 将教学过程建模为 15 种认知操作算子
   - 每个算子有明确的教育学依据和认知效果

2. **自适应教学路径**
   - LLM 根据主题和学情自动规划算子序列
   - 不是固定模板，而是动态生成

3. **交互式认知工具**
   - 生成的不是文档，而是可操作的学习环境
   - 学习者通过操作建构知识

4. **理论驱动的 UI 生成**
   - 每个交互模式都有明确的设计规范
   - UI 不是装饰，而是认知操作的物理化

### 8.2 与传统教学设计的对比

| 维度 | 传统教学设计 | EduFlow |
|------|-------------|---------|
| **设计单位** | 教学环节（导入/讲解/练习） | 认知操作（抽象/转换/组合） |
| **个性化** | 学情分析 + 人工调整 | 算子序列自动规划 |
| **交互性** | PPT + 板书 | 可操作的认知工具 |
| **可扩展性** | 每个主题重新设计 | 算子复用，组合生成 |
| **理论基础** | 教学法（讲授/讨论/实验） | 认知科学（SOLO/认知负荷/建构主义） |

### 8.3 未来方向

1. **学习分析**
   - 记录学习者的操作轨迹
   - 分析认知路径和困难点
   - 动态调整后续算子序列

2. **多模态交互**
   - 语音输入（"帮我添加一个 Isomap 节点"）
   - 手势识别（触摸屏拖拽）
   - VR/AR 环境（3D 流形可视化）

3. **协作学习**
   - 多人共同构建概念图
   - 实时同步和讨论
   - 角色分工（设计者/评审者）

4. **跨学科扩展**
   - 从 STEM 扩展到人文社科
   - 适配不同学科的认知操作特点

---

## 附录

### A. 算子完整列表

| 类别 | 算子 | Complexity Shift | Agency Ratio | 默认 Pattern |
|------|------|------------------|--------------|-------------|
| **O1** | pattern_extraction | +1 | 0.85 | invariant_detection_lab |
| **O1** | level_elevation | +2 | 0.80 | rule_construction_prompt |
| **O1** | selective_suppression | 0 | 0.60 | feature_toggle_interface |
| **O1** | instantiation | -1 | 0.90 | example_generation_task |
| **O2** | encoding_shift | +1 | 0.75 | dual_representation_view |
| **O2** | coordinate_reframing | +1 | 0.55 | transform_view_switch |
| **O2** | perspective_shift | +1 | 0.50 | multi_view_panel |
| **O3** | decomposition | -1 | 0.35 | expandable_structure_graph |
| **O3** | composition | +1 | 0.85 | drag_and_combine_workspace |
| **O3** | reordering | 0 | 0.80 | reorderable_pipeline |
| **O4** | parameter_variation | 0 | 0.80 | dynamic_parameter_lab |
| **O4** | boundary_stressing | +1 | 0.75 | extreme_case_simulator |
| **O4** | assumption_replacement | +2 | 0.70 | hypothesis_swap_panel |
| **O4** | constraint_relaxation | +1 | 0.50 | soft_hard_toggle |
| **O5** | isomorphic_mapping | +2 | 0.75 | parallel_structure_view |
| **O5** | analogical_transfer | +2 | 0.80 | analogy_mapping_board |
| **O5** | structural_embedding | +1 | 0.45 | embedding_visualizer |

### B. 交互模式完整列表

1. `invariant_detection_lab` - 不变量检测实验室
2. `rule_construction_prompt` - 规则构建提示
3. `feature_toggle_interface` - 特征开关界面
4. `example_generation_task` - 实例生成任务
5. `dual_representation_view` - 双表征视图
6. `transform_view_switch` - 变换视图切换
7. `multi_view_panel` - 多视图面板
8. `expandable_structure_graph` - 可展开结构图
9. `drag_and_combine_workspace` - 拖拽组合工作台
10. `reorderable_pipeline` - 可重排流程图
11. `dynamic_parameter_lab` - 动态参数实验室
12. `extreme_case_simulator` - 极端情况模拟器
13. `soft_hard_toggle` - 软硬约束切换
14. `analogy_mapping_board` - 类比映射板
15. `embedding_visualizer` - 嵌入可视化器
16. `parallel_structure_view` - 并行结构视图
17. `hypothesis_swap_panel` - 假设替换面板

### C. 参考文献

1. Biggs, J. B., & Collis, K. F. (1982). *Evaluating the quality of learning: The SOLO taxonomy*. Academic Press.

2. Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science*, 12(2), 257-285.

3. Piaget, J. (1952). *The origins of intelligence in children*. International Universities Press.

4. Vygotsky, L. S. (1978). *Mind in society: The development of higher psychological processes*. Harvard University Press.

5. Bruner, J. S. (1966). *Toward a theory of instruction*. Harvard University Press.

6. Gentner, D. (1983). Structure-mapping: A theoretical framework for analogy. *Cognitive Science*, 7(2), 155-170.

7. Shneiderman, B. (1983). Direct manipulation: A step beyond programming languages. *Computer*, 16(8), 57-69.

8. Ainsworth, S. (2006). DeFT: A conceptual framework for considering learning with multiple representations. *Learning and Instruction*, 16(3), 183-198.

---

**文档版本：** v1.0  
**最后更新：** 2026-02-22  
**联系方式：** eduflow@example.com
