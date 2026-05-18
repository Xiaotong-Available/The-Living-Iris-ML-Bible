# EduFlow DSL 标签系统优化方案
## 从用户体验视角重新设计

---

## 问题诊断

### 当前标签示例
```
知识点：[KP01] PageRank算法的迭代更新原理
知识类型：concept
呈现模式：concept_map
交互级别：medium
理论标签：curiosity_trigger
Agent钩子：HTML Agent, Markdown Agent
可视化意图：展示早期搜索引擎结果页，突出"垃圾信息"和"权威信息"混杂的问题。
```

### 用户视角分析

#### ❌ 应该删除的标签（技术实现细节，用户不关心）

| 标签 | 问题 | 
|------|------|
| `knowledge_type: concept` | 技术分类，用户无法理解也不需要知道 |
| `interaction_level: medium` | 抽象级别，"medium"对用户无意义 |
| `theory_tags: curiosity_trigger` | 教育学术语，用户看不懂 |
| `Agent钩子: HTML Agent, Markdown Agent` | 纯技术信息，与学习体验无关 |
| `presentation_mode: concept_map` | 技术术语，应改为自然语言描述 |

#### ⚠️ 保留但需改进的标签

| 标签 | 当前问题 | 改进方向 |
|------|----------|----------|
| `可视化意图` | 描述偏抽象 | 应明确告诉用户"你会看到什么画面" |
| `知识点` | 仅标注编号和名称 | 应增加学习目标描述 |

#### ✅ 缺失但必要的信息（用户真正需要）

| 信息 | 为什么重要 | 示例 |
|------|-----------|------|
| **学习目标** | 让用户知道"学完能做什么" | "能解释为什么热门网页会被优先展示" |
| **预计时长** | 帮助用户规划学习时间 | "约 5 分钟" |
| **核心规则** | 明确本节点要揭示的因果/规律 | "重要网页 = 被更多重要网页链接的网页" |
| **你会做什么** | 具体交互操作描述 | "点击不同网页，观察排名变化" |
| **前置要求** | 避免学习断层 | "需要先了解什么是超链接" |

---

## 优化方案

### 核心原则

1. **自然语言优先** - 不使用技术术语（concept、medium、curiosity_trigger）
2. **行动导向** - 告诉用户"你会看到什么"、"你会做什么"、"你会学到什么"
3. **删除技术细节** - Agent 钩子、knowledge_type、bloom_level 等对用户不可见
4. **增加学习价值信息** - 时长、目标、前置要求、核心规则

---

### 优化前后对比

#### 优化前（技术视角）
```yaml
知识点: [KP01] PageRank算法的迭代更新原理
knowledge_type: concept
presentation_mode: concept_map
interaction_level: medium
bloom_level: understand
theory_tags: 
  - curiosity_trigger
  - cognitive_conflict
agent_hooks:
  html_agent: true
  markdown_agent: true
visual_intent: 展示早期搜索引擎结果页，突出"垃圾信息"和"权威信息"混杂的问题
```

#### 优化后（用户视角）
```yaml
# === 用户可见信息 ===
节点标题: "为什么 Google 搜索结果比早期搜索引擎准确？"
学习目标: "理解重要网页的判定规则：被越多重要网页链接，自己就越重要"
预计时长: 5 分钟
难度: 入门

# 核心规则（揭示性）
核心规则: "网页重要性 = f(链接到它的网页的重要性总和)"

# 你会看到什么
可视化内容:
  - "1990年代搜索引擎结果页（充满垃圾信息）"
  - "Google 搜索结果页（高质量信息在前）"
  - "网页链接关系网络图"

# 你会做什么
交互方式:
  操作: "点击不同网页节点"
  观察: "观察该网页的排名分数如何计算"
  探索: "调整链接关系，看排名如何变化"

# 前置要求（可选）
需要先学: 
  - "[KP00] 什么是超链接"

# === 技术实现字段（用户不可见）===
_internal:
  node_id: "L1-N01"
  knowledge_type: concept
  bloom_level: understand
  presentation_mode: concept_map
  theory_tags: [curiosity_trigger, cognitive_conflict]
  agent_hooks: {html: true, markdown: true}
```

---

## 推荐的最小字段集

### 对用户可见（前端展示）

```typescript
interface UserVisibleNodeInfo {
  // 1. 基础信息
  title: string;              // "为什么 Google 比早期搜索引擎准确？"
  duration_min: number;       // 5
  difficulty: "入门" | "进阶" | "挑战";
  
  // 2. 学习价值
  learning_goal: string;      // "理解网页重要性的判定规则"
  reveal_rule: string;        // "重要网页 = 被更多重要网页链接"
  
  // 3. 内容预览
  what_you_see: string[];     // ["早期搜索引擎结果", "Google结果", "链接网络图"]
  what_you_do: {
    action: string;           // "点击不同网页节点"
    observe: string;          // "观察排名分数的计算过程"
  };
  
  // 4. 依赖关系
  prerequisites?: string[];   // ["[KP00] 什么是超链接"]
}
```

### 技术实现字段（仅后端使用）

```typescript
interface InternalNodeConfig {
  // DSL 执行字段
  node_id: string;
  knowledge_type: KnowledgeType;
  presentation_mode: PresentationMode;
  interaction_type: InteractionType;
  layout_schema: LayoutSchema;
  
  // Agent 控制
  agent_hooks: AgentHooks;
  requires: string[];         // ["svg-network", "step-player"]
  
  // 教育学标签
  bloom_level: BloomLevel;
  theory_tags: string[];
  
  // 揭示性契约（DSL v2）
  manipulated_vars: string[]; // ["selected_node"]
  observed_vars: string[];    // ["rank_score"]
  feedback_mapping: object;
}
```

---

## 前端展示建议

### 节点卡片示例

```
┌─────────────────────────────────────────────┐
│ 🎯 为什么 Google 搜索结果更准确？           │
│                                             │
│ ⏱️  约 5 分钟  |  💡 入门级                 │
│                                             │
│ 📍 你会学到                                 │
│ 理解"重要网页 = 被更多重要网页链接"         │
│                                             │
│ 👁️ 你会看到                                 │
│ • 1990年代搜索引擎 vs Google 结果对比       │
│ • 网页链接关系网络图                        │
│                                             │
│ 🎮 你会做什么                               │
│ 点击不同网页 → 观察排名如何计算             │
│                                             │
│ 📚 前置要求                                 │
│ 需要先了解：什么是超链接                    │
└─────────────────────────────────────────────┘
```

---

## DSL 字段重构建议

### 方案一：双层结构（推荐）

```python
class EduFlowNode(BaseModel):
    # === 用户可见层 ===
    user_info: UserVisibleInfo
    
    # === 技术实现层 ===
    _internal: InternalConfig
```

**优点：**
- 清晰分离关注点
- 前端只需读取 `user_info`
- 技术字段不污染用户界面

### 方案二：字段前缀标记

```python
class EduFlowNode(BaseModel):
    # 用户可见（无前缀）
    title: str
    duration_min: int
    learning_goal: str
    
    # 技术实现（_前缀）
    _node_id: str
    _knowledge_type: str
    _bloom_level: str
```

### 方案三：保持现有结构，前端过滤

```python
# DSL 定义
FIELDS_VISIBLE_TO_USER = [
    "title", "duration_min", "learning_goal", 
    "reveal_rule", "visual_intent", "prerequisites"
]

FIELDS_INTERNAL_ONLY = [
    "knowledge_type", "bloom_level", "theory_tags",
    "agent_hooks", "presentation_mode"
]
```

---

## 实施步骤

### Phase 1: 增量改进（不破坏现有系统）

1. **新增用户友好字段**
   - `learning_goal`: 替代抽象的 bloom_level
   - `reveal_rule`: 明确核心规则
   - `what_you_see`: 替代 visual_intent
   - `what_you_do`: 具体化 interaction_level

2. **前端选择性展示**
   - 隐藏：knowledge_type, bloom_level, theory_tags, agent_hooks
   - 展示：title, duration_min, learning_goal, reveal_rule, prerequisites

3. **术语自然语言化**
   - `difficulty_level: intro` → `难度: 入门`
   - `presentation_mode: concept_map` → `呈现方式: 概念关系图`
   - `interaction_level: medium` → `互动程度: 适中（点击观察）`

### Phase 2: 结构重构（可选，需要更大改动）

1. 采用双层结构（`user_info` + `_internal`）
2. 迁移现有字段到对应层级
3. 更新 Planner Agent 生成逻辑
4. 更新前端渲染逻辑

---

## 关键原则总结

### ✅ 保留什么

| 信息类型 | 示例 | 原因 |
|---------|------|------|
| 学习目标 | "能解释网页排名规则" | 告诉用户学习价值 |
| 核心规则 | "重要性 = f(链接数)" | 揭示性学习的核心 |
| 时长 | "5 分钟" | 帮助规划学习时间 |
| 难度 | "入门" | 帮助判断是否适合 |
| 前置要求 | "需要先学超链接" | 避免知识断层 |
| 可视化内容 | "你会看到网络图" | 建立预期 |
| 交互描述 | "点击→观察排名" | 明确操作方式 |

### ❌ 删除什么

| 信息类型 | 原因 |
|---------|------|
| knowledge_type | 技术分类，用户不理解 |
| bloom_level | 教育学术语，无行动价值 |
| theory_tags | 学术标签，用户不关心 |
| agent_hooks | 纯技术实现细节 |
| presentation_mode（术语） | 应转为自然语言 |

### 🔄 改进什么

| 原字段 | 问题 | 改进后 |
|--------|------|--------|
| `interaction_level: medium` | 抽象 | `你会做什么: 点击观察` |
| `visual_intent` | 描述不具体 | `你会看到: [列表]` |
| `difficulty_level: intro` | 术语化 | `难度: 入门` |
| `presentation_mode: concept_map` | 技术术语 | `呈现方式: 概念关系图` |

---

## 附录：完整对比示例

### 示例 1: PageRank 节点

#### 当前（技术视角）
```json
{
  "node_id": "L1-N01",
  "knowledge_point": "[KP01] PageRank算法的迭代更新原理",
  "knowledge_type": "concept",
  "presentation_mode": "concept_map",
  "interaction_level": "medium",
  "bloom_level": "understand",
  "theory_tags": ["curiosity_trigger", "cognitive_conflict"],
  "agent_hooks": {"html_agent": true, "markdown_agent": true},
  "visual_intent": "展示早期搜索引擎结果页，突出垃圾信息和权威信息混杂的问题"
}
```

#### 优化后（用户视角）
```json
{
  "title": "为什么 Google 搜索结果比 Yahoo 更准确？",
  "duration_min": 5,
  "difficulty": "入门",
  "learning_goal": "理解网页重要性的判定规则：被越多重要网页链接，自己就越重要",
  "reveal_rule": "网页的重要性取决于链接到它的网页的重要性总和",
  "what_you_see": [
    "1990年代Yahoo搜索结果（充满SEO作弊）",
    "Google搜索结果（高质量网页在前）",
    "网页链接关系网络图"
  ],
  "what_you_do": {
    "action": "点击网络图中的不同网页节点",
    "observe": "观察该网页的PageRank分数如何根据链接计算",
    "explore": "调整链接关系，实时看到排名变化"
  },
  "prerequisites": ["[KP00] 什么是超链接"],
  
  "_internal": {
    "node_id": "L1-N01",
    "knowledge_type": "concept",
    "bloom_level": "understand",
    "presentation_mode": "concept_map",
    "interaction_type": "graph_explore",
    "theory_tags": ["curiosity_trigger"],
    "requires": ["svg-network", "step-player"]
  }
}
```

### 示例 2: 算法步骤演示节点

#### 当前
```json
{
  "knowledge_type": "procedure",
  "presentation_mode": "step_flow",
  "interaction_level": "high",
  "bloom_level": "apply",
  "theory_tags": ["worked_example", "scaffolding"]
}
```

#### 优化后
```json
{
  "title": "PageRank 计算的 4 个步骤",
  "duration_min": 8,
  "difficulty": "进阶",
  "learning_goal": "能手动计算简单网络的 PageRank 分数",
  "reveal_rule": "迭代计算：每轮用上一轮的分数来更新这一轮的分数",
  "what_you_see": [
    "4个网页组成的链接网络",
    "每一步的计算公式和数值变化",
    "分数收敛的动画演示"
  ],
  "what_you_do": {
    "action": "点击"下一步"按钮，逐步执行计算",
    "observe": "每个网页的分数如何从初始值逐步收敛",
    "practice": "在空白处填写中间计算结果"
  },
  "prerequisites": ["[KP01] PageRank基本原理"],
  
  "_internal": {
    "knowledge_type": "procedure",
    "presentation_mode": "step_flow",
    "interaction_type": "step_player",
    "requires": ["step-player", "inline-check"]
  }
}
```
