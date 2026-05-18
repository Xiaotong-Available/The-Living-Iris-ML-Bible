# EduFlow 对比实验框架

## 1. 实验目标

验证不同版本的 **DSL（Planner）** 和 **HTML Agent** 组合对生成质量的影响，找出最优配置。

---

## 2. 实验变量

### 2.1 自变量（Independent Variables）

#### A. DSL/Planner 版本

| 版本ID | 名称 | 核心特征 | 文件 |
|--------|------|----------|------|
| `dsl_v1` | 元数据型DSL | 只有knowledge_type、presentation_mode等标签，缺少可执行契约 | `planner_zpd_prompt.py` (当前) |
| `dsl_v2` | 契约型DSL | 新增reveal_rule、manipulated_vars、interaction_type、layout_schema | 待创建 |
| `dsl_v3` | 完整契约DSL | 包含完整的UI Plan中间表示、validation_checks | 待创建 |

#### B. HTML Agent 版本

| 版本ID | 名称 | 核心特征 | 文件 |
|--------|------|----------|------|
| `agent_v1` | 原版 | 24K prompt，全局强制约束，无质量验证 | `html_agent.py` |
| `agent_v2` | 优化版 | 10K prompt，压缩约束，质量验证 | `html_agent_optimized.py` |
| `agent_v3` | 分层版 | 3层prompt（System+Template+Validator），按requires触发 | 待创建 |
| `agent_v4` | 契约执行版 | 先生成UI Plan，再翻译为HTML | 待创建 |

### 2.2 因变量（Dependent Variables / 评估指标）

#### A. 结构完整性指标
- `has_edu_node_container`: 是否有.edu-node根容器
- `has_node_header`: 是否有header结构
- `has_main_content`: 是否有main-content区域
- `has_script`: 是否有<script>标签
- `has_feedback`: 是否有反馈区域

#### B. 交互质量指标
- `interaction_count`: 交互元素数量（button/input/select）
- `has_event_listener`: 是否有事件监听器
- `has_state_management`: 是否有状态管理（let/const state = {}）
- `interaction_concept_binding`: 交互是否与概念绑定（需人工评估）

#### C. 内容质量指标
- `has_placeholder`: 是否有占位符内容
- `has_forbidden_words`: 是否有禁止词（"下图"、"图X"）
- `content_specificity`: 内容具体程度（1-5分，人工评估）
- `reveal_rule_clarity`: 规则揭示清晰度（1-5分，人工评估）

#### D. DSL契约执行指标
- `requires_satisfied`: requires字段满足率
- `layout_schema_followed`: 布局是否符合schema
- `interaction_type_matched`: 交互类型是否匹配DSL指定

#### E. 工程质量指标
- `js_error_free`: JS无语法错误
- `html_valid`: HTML结构有效
- `generation_time_sec`: 生成耗时（秒）
- `html_length`: HTML长度（字符）

---

## 3. 实验矩阵

### 3.1 组合矩阵（DSL × Agent）

```
                    agent_v1    agent_v2    agent_v3    agent_v4
                   (原版)      (优化版)    (分层版)    (契约执行版)
dsl_v1 (元数据型)    [A1]        [A2]        [A3]        [A4]
dsl_v2 (契约型)      [B1]        [B2]        [B3]        [B4]
dsl_v3 (完整契约)    [C1]        [C2]        [C3]        [C4]
```

### 3.2 核心假设

| 假设ID | 假设内容 | 验证方法 |
|--------|----------|----------|
| H1 | 契约型DSL（v2/v3）比元数据型DSL（v1）产生更高的`requires_satisfied`率 | 对比A列 vs B/C列 |
| H2 | 契约执行版Agent（v4）比原版Agent（v1）产生更高的`interaction_concept_binding` | 对比1列 vs 4列 |
| H3 | 分层prompt（v3）比长prompt（v1）的`generation_time`更短 | 对比1列 vs 3列 |
| H4 | DSL和Agent版本存在交互效应：高版本DSL需要高版本Agent才能发挥优势 | 对比对角线 vs 非对角线 |

---

## 4. 测试用例设计

### 4.1 标准测试节点（5个覆盖不同类型）

```python
TEST_NODES = [
    {
        "id": "test_intro_01",
        "node_type": "intro",
        "knowledge_point": "PageRank算法的核心思想",
        "presentation_mode": "story_card",
        "interaction_level": "medium",
        "description": "测试导入节点的场景引入和预测性问题生成"
    },
    {
        "id": "test_concept_01",
        "node_type": "concept_explain",
        "knowledge_point": "回归与分类的区别",
        "presentation_mode": "comparison_matrix",
        "interaction_level": "high",
        "requires": ["drag-sort", "classify-and-feedback"],
        "description": "测试概念对比节点的双列布局和分类练习"
    },
    {
        "id": "test_procedure_01",
        "node_type": "procedure",
        "knowledge_point": "梯度下降的迭代步骤",
        "presentation_mode": "step_by_step",
        "interaction_level": "high",
        "requires": ["step-player", "parameter-sweep"],
        "description": "测试过程节点的步骤播放和参数调节"
    },
    {
        "id": "test_practice_01",
        "node_type": "guided_practice",
        "knowledge_point": "计算损失函数",
        "presentation_mode": "worked_example",
        "interaction_level": "high",
        "requires": ["numeric-worked-example", "inline-check"],
        "description": "测试练习节点的数值例题和即时检查"
    },
    {
        "id": "test_apply_01",
        "node_type": "apply",
        "knowledge_point": "选择合适的模型",
        "presentation_mode": "scenario_analysis",
        "interaction_level": "medium",
        "description": "测试应用节点的场景分析和决策反思"
    }
]
```

### 4.2 边界测试用例

```python
EDGE_CASES = [
    # 高复杂度要求
    {"requires": ["3d-visualization", "matrix-graph-bihighlight", "step-player"]},
    
    # 最小交互要求
    {"interaction_level": "low", "requires": []},
    
    # 冲突测试：简单节点但高复杂度requires
    {"node_type": "intro", "requires": ["drag-sort", "step-player"]},
]
```

---

## 5. 版本配置系统

### 5.1 配置文件结构

```python
# experiments/config.py

EXPERIMENT_CONFIG = {
    "dsl_versions": {
        "v1": {
            "name": "元数据型DSL",
            "planner_prompt_file": "planner_zpd_prompt.py",
            "fields": ["knowledge_type", "presentation_mode", "theory_tags"],
            "has_contract_fields": False
        },
        "v2": {
            "name": "契约型DSL",
            "planner_prompt_file": "planner_contract_prompt.py",
            "fields": ["reveal_rule", "manipulated_vars", "interaction_type", "layout_schema"],
            "has_contract_fields": True
        },
        "v3": {
            "name": "完整契约DSL",
            "planner_prompt_file": "planner_full_contract_prompt.py",
            "fields": ["ui_plan", "validation_checks", "feedback_mapping"],
            "has_contract_fields": True
        }
    },
    
    "agent_versions": {
        "v1": {
            "name": "原版Agent",
            "agent_class": "HTMLVisualAgent",
            "prompt_length": 24986,
            "has_validation": False
        },
        "v2": {
            "name": "优化版Agent",
            "agent_class": "OptimizedHTMLVisualAgent",
            "prompt_length": 9500,
            "has_validation": True
        },
        "v3": {
            "name": "分层版Agent",
            "agent_class": "LayeredHTMLAgent",
            "prompt_length": "dynamic",
            "has_validation": True
        },
        "v4": {
            "name": "契约执行版Agent",
            "agent_class": "ContractHTMLAgent",
            "prompt_length": "dynamic",
            "has_validation": True,
            "generates_ui_plan": True
        }
    }
}
```

### 5.2 API接口设计

```python
# POST /experiment/generate
{
    "dsl_version": "v2",
    "agent_version": "v3",
    "test_node_id": "test_concept_01",
    "record_metrics": true
}

# Response
{
    "experiment_id": "exp_20260112_001",
    "config": {"dsl": "v2", "agent": "v3"},
    "html": "...",
    "metrics": {
        "has_script": true,
        "interaction_count": 6,
        "generation_time_sec": 45.2,
        "requires_satisfied": 0.85,
        ...
    },
    "ui_plan": {...}  # 如果agent_v4
}
```

---

## 6. 评估流程

### 6.1 自动评估（每次生成后立即执行）

```python
def auto_evaluate(html: str, dsl_node: dict) -> dict:
    return {
        # 结构指标
        "has_edu_node_container": 'class="edu-node"' in html,
        "has_script": "<script>" in html,
        "has_feedback": "feedback" in html.lower(),
        
        # 交互指标
        "interaction_count": count_interactions(html),
        "has_event_listener": "addEventListener" in html,
        "has_state_management": bool(re.search(r'(let|const)\s+state\s*=', html)),
        
        # 内容指标
        "has_placeholder": bool(re.search(r'(TODO|占位|示例)', html)),
        "has_forbidden_words": bool(re.search(r'(下图|图\d)', html)),
        
        # DSL契约指标
        "requires_satisfied": check_requires(html, dsl_node.get("requires", [])),
    }
```

### 6.2 人工评估（抽样进行）

评估表格：

| 维度 | 1分 | 3分 | 5分 |
|------|-----|-----|-----|
| 内容具体性 | 全是占位符/泛泛而谈 | 有具体内容但不深入 | 内容丰富、有细节、与知识点紧密相关 |
| 规则揭示性 | 无揭示/像PPT | 有交互但与概念弱相关 | 交互直接揭示规则/因果 |
| 交互有效性 | 无交互/装饰性 | 有交互但无反馈 | 有意义的交互+即时反馈 |
| 教学逻辑 | 内容散乱无逻辑 | 有结构但跳跃 | 清晰的学习路径 |

---

## 7. 实验执行计划

### Phase 1: 基线建立（当前）
- [ ] 使用 dsl_v1 + agent_v1 生成5个测试节点，记录指标
- [ ] 使用 dsl_v1 + agent_v2 生成5个测试节点，记录指标
- [ ] 建立基线对比数据

### Phase 2: DSL改进验证
- [ ] 创建 dsl_v2（契约型DSL）的planner prompt
- [ ] 使用 dsl_v2 + agent_v1/v2 生成测试节点
- [ ] 对比 H1 假设：requires_satisfied率是否提升

### Phase 3: Agent改进验证
- [ ] 创建 agent_v3（分层版）
- [ ] 创建 agent_v4（契约执行版）
- [ ] 对比 H2/H3 假设

### Phase 4: 交互效应分析
- [ ] 完成完整矩阵实验
- [ ] 分析 DSL×Agent 交互效应
- [ ] 确定最优组合

---

## 8. 文件结构

```
EduFlow/
├── experiments/
│   ├── EXPERIMENT_FRAMEWORK.md      # 本文档
│   ├── config.py                    # 版本配置
│   ├── runner.py                    # 实验运行器
│   ├── evaluator.py                 # 自动评估器
│   ├── test_nodes.py                # 测试用例
│   └── results/                     # 实验结果
│       ├── exp_20260112_001.json
│       └── ...
├── app/
│   └── agents/
│       ├── html_agent.py            # agent_v1 (原版24K prompt)
│       ├── html_agent_optimized.py  # agent_v2 (压缩10K + 质量验证)
│       ├── html_agent_layered.py    # agent_v3 (分层prompt: System+Template+Validator)
│       ├── html_agent_contract.py   # agent_v4 (契约执行: UI Plan → HTML)
│       ├── html_agent_slot_filler.py # agent_v5 (槽位填充器: 范畴论版)
│       ├── planner_zpd_prompt.py    # dsl_v1 (ZPD调控型: 学情驱动)
│       ├── planner_contract_prompt.py    # dsl_v2 (契约型: reveal_rule + requires)
│       └── planner_algebraic_prompt.py # dsl_v3 (代数构造子型: Constructor + Slots)
```

---

## 9. 快速开始

```bash
# 1. 设置实验配置
$env:DSL_VERSION="v1"
$env:AGENT_VERSION="v2"

# 2. 运行单个测试
python -m experiments.runner --node test_concept_01

# 3. 运行完整矩阵
python -m experiments.runner --matrix all

# 4. 生成报告
python -m experiments.evaluator --report
```
