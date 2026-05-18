# EduFlow Section 映射策略 v2.0
**基于算子认知特点的动态 Section 生成方案**

---

## 问题分析

### 当前问题
- 所有算子使用固定的 3-4 个通用 section（概念可视化、参数交互、规律洞察）
- 忽略了不同算子的认知操作特点和教学目标差异
- 导致生成的教学材料结构僵化，无法体现算子的独特价值

### 核心矛盾
**15 个算子 × 5 大类别，每个算子的认知操作本质不同，怎么可能用统一的 section 结构？**

例如：
- `pattern_extraction`（模式提取）：需要"多实例对比 → 归纳规律 → 验证泛化"
- `composition`（组合）：需要"理解组件 → 尝试组合 → 验证完整性"
- `assumption_replacement`（假设替换）：需要"识别假设 → 构造反例 → 对比后果"

这三者的认知路径完全不同，强行套用统一结构会损害教学效果。

---

## 设计原则

### 1. 算子类型驱动（Operator-Type Driven）
每个算子类别（O1-O5）有共同的认知操作模式，section 结构应反映这种模式。

### 2. 认知递进性（Cognitive Progression）
Section 顺序必须符合认知发展规律：
- **具体 → 抽象**（对于 +complexity_shift 算子）
- **抽象 → 具体**（对于 -complexity_shift 算子）
- **单一 → 多元**（对于对比类算子）
- **整体 → 局部 → 整体**（对于结构类算子）

### 3. Agency Ratio 适配（Agency-Adaptive）
- **高 agency (≥0.7)**：更多探索性 section（"自由组合"、"边界挑战"）
- **中 agency (0.4-0.7)**：引导式 section（"参数调节"、"案例对比"）
- **低 agency (<0.4)**：演示性 section（"动画展示"、"分步解析"）

### 4. 内容感知（Content-Aware）
Section 的 label 和 focus 必须从 IR 中提取真实内容，而非使用通用占位符。

---

## 映射策略

### O1: Abstraction / Instantiation（抽象与实例化）

#### 核心认知操作
在抽象层级上下移动：具体 ↔ 抽象

#### `pattern_extraction`（模式提取，+1 complexity）
**认知路径**：观察多个实例 → 识别共性 → 归纳规律 → 验证泛化

```python
sections = [
    {
        "label": "① 实例观察",
        "focus": f"生成 {n_instances} 个实例的 SVG 可视化网格，每个实例标注关键参数和状态，引导学习者观察差异与共性"
    },
    {
        "label": "② 不变量发现",
        "focus": "生成交互式特征开关：学习者勾选/取消特征，SVG 高亮满足该特征的实例，帮助识别哪些特征是不变的"
    },
    {
        "label": "③ 规律归纳",
        "focus": "生成规则构建区：学习者用自然语言或公式描述发现的规律，系统用 JS 验证规则是否覆盖所有实例"
    },
    {
        "label": "④ 泛化测试",
        "focus": "生成新实例（参数随机变化），学习者预测是否满足归纳的规律，系统验证并给出反馈"
    }
]
```

**教育学依据**：归纳推理的四阶段模型（观察 → 模式识别 → 假设形成 → 验证）

---

#### `level_elevation`（层次提升，+2 complexity）
**认知路径**：具体案例 → 抽象特征 → 形式化规则 → 元认知反思

```python
sections = [
    {
        "label": "① 具体案例",
        "focus": f"生成 3-4 个具体案例的 SVG 可视化，展示 {topic} 在不同情境下的表现，标注关键细节"
    },
    {
        "label": "② 抽象提取",
        "focus": "生成对比视图：左侧具体案例，右侧抽象特征卡片，学习者拖拽连线建立对应关系"
    },
    {
        "label": "③ 规则构建",
        "focus": f"生成开放式规则编辑器：学习者用公式或伪代码描述抽象规则（如 {key_formula}），系统检验规则的完备性"
    },
    {
        "label": "④ 层级嵌套",
        "focus": "生成嵌套结构可视化：SVG 展示具体案例如何嵌入抽象规则，抽象规则如何嵌入更高层理论"
    }
]
```

**教育学依据**：Piaget 的抽象思维发展理论，SOLO 分类法的 relational → extended abstract 转换

---

#### `selective_suppression`（选择性抑制，0 complexity）
**认知路径**：全特征展示 → 逐步隐藏 → 识别核心 → 对比验证

```python
sections = [
    {
        "label": "① 全特征展示",
        "focus": f"生成完整的 SVG 可视化，展示 {topic} 的所有特征维度（颜色、形状、大小、位置等），每个特征可独立切换"
    },
    {
        "label": "② 特征消融",
        "focus": "生成特征开关面板：学习者逐个关闭特征，观察 SVG 中哪些模式消失、哪些模式保留，识别核心特征"
    },
    {
        "label": "③ 最小集发现",
        "focus": "生成挑战任务：用最少的特征重现目标模式，系统评估特征集的充分性和必要性"
    },
    {
        "label": "④ 干扰测试",
        "focus": "生成噪声注入器：向非核心特征添加随机噪声，验证核心特征的鲁棒性"
    }
]
```

**教育学依据**：选择性注意理论（Selective Attention），特征工程的消融实验方法

---

#### `instantiation`（实例化，-1 complexity）
**认知路径**：抽象规则 → 参数空间 → 生成实例 → 验证合法性

```python
sections = [
    {
        "label": "① 规则解析",
        "focus": f"生成规则卡片：展示抽象规则 {key_formula}，标注每个符号的含义和约束条件，SVG 可视化规则的几何意义"
    },
    {
        "label": "② 参数探索",
        "focus": "生成参数空间可视化：SVG 展示合法参数区域（绿色）和非法区域（红色），学习者点击任意位置查看对应实例"
    },
    {
        "label": "③ 实例生成",
        "focus": "生成实例构造器：学习者输入参数值或拖拽 slider，系统实时生成并验证实例，显示是否满足规则"
    },
    {
        "label": "④ 边界案例",
        "focus": "生成边界探索：学习者尝试构造边界实例（刚好满足/不满足规则），系统标注临界条件"
    }
]
```

**教育学依据**：具体化策略（Concreteness Fading），从抽象到具体的认知路径

---

### O2: Representation Shift（表征转换）

#### 核心认知操作
在不同表征形式间切换，理解同一概念的多重表达

#### `encoding_shift`（编码转换，+1 complexity）
**认知路径**：源表征 → 变换规则 → 目标表征 → 双向映射

```python
sections = [
    {
        "label": f"① {source_name} 表征",
        "focus": f"生成「{source_name}」的 SVG 可视化（如符号公式、代码、图表），数据点带 data-id，展示该表征的特点和优势"
    },
    {
        "label": "② 变换规则",
        "focus": f"生成变换规则卡片：展示从「{source_name}」到「{target_name}」的转换步骤，SVG 动画演示变换过程"
    },
    {
        "label": f"③ {target_name} 表征",
        "focus": f"生成「{target_name}」的 SVG 可视化，与「{source_name}」并排显示，mouseover 联动高亮对应元素"
    },
    {
        "label": "④ 双向探索",
        "focus": "生成双向转换器：学习者在任一表征中修改数据，另一表征实时同步更新，理解表征等价性"
    }
]
```

**教育学依据**：Bruner 的表征理论（动作 → 图像 → 符号），多重表征学习

---

#### `coordinate_reframing`（坐标重构，+1 complexity）
**认知路径**：原坐标系 → 变换矩阵 → 新坐标系 → 不变量识别

```python
sections = [
    {
        "label": f"① {original_frame} 坐标系",
        "focus": f"生成「{original_frame}」坐标系的 SVG：绘制坐标轴、数据点、关键几何对象，标注坐标值"
    },
    {
        "label": "② 变换控制",
        "focus": f"生成变换参数控制器：slider 调节旋转角、缩放比、平移量，SVG 实时显示变换矩阵和几何效果"
    },
    {
        "label": f"③ {new_frame} 坐标系",
        "focus": f"生成「{new_frame}」坐标系的 SVG：同一数据在新坐标系下的表示，高亮坐标值的变化"
    },
    {
        "label": "④ 不变量发现",
        "focus": "生成不变量检测器：学习者调整变换参数，系统标注哪些量保持不变（距离、角度、面积等）"
    }
]
```

**教育学依据**：参考系转换理论，线性代数的几何直观

---

#### `perspective_shift`（视角切换，+1 complexity）
**认知路径**：单一视角 → 多视角对比 → 视角融合 → 全局理解

```python
sections = [
    {
        "label": f"① {view_1} 视角",
        "focus": f"生成「{view_1}」视角的 SVG 可视化：展示从该视角看到的 {topic} 特征，标注该视角的优势和局限"
    },
    {
        "label": f"② {view_2} 视角",
        "focus": f"生成「{view_2}」视角的 SVG 可视化：展示同一对象的不同侧面，与「{view_1}」形成对比"
    },
    {
        "label": f"③ {view_3} 视角",
        "focus": f"生成「{view_3}」视角的 SVG 可视化：提供第三种理解角度，补充前两个视角的盲区"
    },
    {
        "label": "④ 视角整合",
        "focus": "生成 3D 旋转视图或多视图联动面板：学习者切换视角，SVG 同步更新，理解多视角的互补性"
    }
]
```

**教育学依据**：多视角理解理论，认知灵活性理论（Cognitive Flexibility Theory）

---

### O3: Structural Recomposition（结构重组）

#### 核心认知操作
分解、组合、重排结构，理解部分与整体的关系

#### `decomposition`（分解，-1 complexity）
**认知路径**：整体结构 → 识别边界 → 逐层分解 → 理解层级

```python
sections = [
    {
        "label": "① 整体结构",
        "focus": f"生成 {topic} 的完整 SVG 结构图：展示所有组件及其连接关系，标注关键接口和数据流"
    },
    {
        "label": "② 第一层分解",
        "focus": f"生成可展开的树形结构：点击根节点展开为 {n_level1} 个一级子结构，SVG 动画演示分解过程"
    },
    {
        "label": "③ 递归分解",
        "focus": "生成多层级展开：继续点击子节点进行二级、三级分解，每层标注分解依据（功能/数据/时序）"
    },
    {
        "label": "④ 依赖分析",
        "focus": "生成依赖关系图：SVG 展示子结构间的依赖关系（数据流、控制流），高亮关键路径"
    }
]
```

**教育学依据**：任务分解理论，分而治之策略（Divide and Conquer）

---

#### `composition`（组合，+1 complexity）
**认知路径**：理解组件 → 探索组合 → 验证完整性 → 优化结构

```python
sections = [
    {
        "label": "① 组件库",
        "focus": f"生成分层组件库：{n_tiers} 层（输入/结构/算法/输出），每层 3-5 个组件卡片，标注输入输出类型"
    },
    {
        "label": "② 自由组合",
        "focus": "生成拖拽画布：学习者点击组件添加到画布，点击两个组件建立连接，系统检查类型兼容性"
    },
    {
        "label": "③ 流程验证",
        "focus": "生成验证器：检查是否有从输入到输出的完整路径，标注缺失步骤或冗余连接"
    },
    {
        "label": "④ 标准对比",
        "focus": f"生成标准流程对比：展示 {n_standard} 个标准组合方案，学习者的方案与标准方案并排对比，分析优劣"
    }
]
```

**教育学依据**：建构主义学习理论，主动建构知识

---

#### `reordering`（重排，0 complexity）
**认知路径**：初始顺序 → 尝试重排 → 观察影响 → 识别约束

```python
sections = [
    {
        "label": "① 初始流程",
        "focus": f"生成 {topic} 的初始流程图：{n_steps} 个步骤按顺序排列，每步标注输入输出和执行时间"
    },
    {
        "label": "② 自由重排",
        "focus": "生成可拖拽的流程图：学习者拖拽步骤改变顺序，系统实时检查依赖冲突（如步骤 B 需要步骤 A 的输出）"
    },
    {
        "label": "③ 性能对比",
        "focus": "生成性能仪表盘：不同顺序的执行时间、内存占用、并行度对比，SVG 柱状图或雷达图展示"
    },
    {
        "label": "④ 约束发现",
        "focus": "生成约束标注器：系统自动标注哪些步骤必须先后执行（红色箭头），哪些可以并行（绿色虚线）"
    }
]
```

**教育学依据**：程序性知识学习，算法优化思维

---

### O4: Constraint Perturbation（约束扰动）

#### 核心认知操作
改变参数、边界、假设，观察系统行为变化

#### `parameter_variation`（参数变化，0 complexity）
**认知路径**：默认参数 → 单参数扫描 → 多参数交互 → 敏感性分析

```python
sections = [
    {
        "label": f"① {param_1} 探索",
        "focus": f"生成「{param_1}」slider + SVG 曲线图，slider 实时触发重绘，标注参数的物理意义和典型值"
    },
    {
        "label": f"② {param_2} 对比",
        "focus": f"生成「{param_2}」控制器 + 锁定功能：锁定当前曲线后继续调整参数，SVG 叠加显示多条曲线对比"
    },
    {
        "label": "③ 参数交互",
        "focus": f"生成 2D 参数空间热力图：横轴 {param_1}，纵轴 {param_2}，颜色表示结果指标，学习者点击查看该参数组合的详细曲线"
    },
    {
        "label": "④ 敏感性分析",
        "focus": "生成敏感性柱状图：每个参数的变化对结果的影响程度（偏导数或方差贡献），识别关键参数"
    }
]
```

**教育学依据**：探究式学习（Inquiry-Based Learning），变异理论

---

#### `boundary_stressing`（边界压力，+1 complexity）
**认知路径**：正常情况 → 边界情况 → 极端情况 → 失效分析

```python
sections = [
    {
        "label": f"① {normal_case}",
        "focus": f"生成「{normal_case}」的 SVG 可视化：展示算法在典型数据下的表现，标注关键指标"
    },
    {
        "label": f"② {boundary_case}",
        "focus": f"生成「{boundary_case}」的 SVG 可视化：数据接近边界条件（如样本量→0，维度→∞），观察性能下降"
    },
    {
        "label": f"③ {extreme_case}",
        "focus": f"生成「{extreme_case}」的 SVG 可视化：极端情况（如全零数据、完全噪声），算法失效或产生异常"
    },
    {
        "label": "④ 连续过渡",
        "focus": "生成 slider 从正常→边界→极端的连续过渡动画，标注临界点和行为突变位置"
    }
]
```

**教育学依据**：边界案例分析（Boundary Case Analysis），鲁棒性测试

---

#### `assumption_replacement`（假设替换，+2 complexity）
**认知路径**：识别假设 → 构造反例 → 对比后果 → 理解边界

```python
sections = [
    {
        "label": "① 假设识别",
        "focus": f"生成假设卡片：列出 {topic} 的核心假设（如数据连通性、线性可分），每个假设配 SVG 示意图"
    },
    {
        "label": "② 反例构造",
        "focus": f"生成反例构造器：学习者选择一个假设，系统提供工具构造违反该假设的数据集（如两个分离的流形）"
    },
    {
        "label": "③ 后果对比",
        "focus": "生成左右对比视图：左侧满足假设的结果（正常），右侧违反假设的结果（异常），SVG 高亮差异"
    },
    {
        "label": "④ 适用边界",
        "focus": "生成假设空间图：SVG 展示哪些数据类型满足假设（绿色区域），哪些不满足（红色区域），标注边界条件"
    }
]
```

**教育学依据**：反事实推理（Counterfactual Reasoning），批判性思维

---

#### `constraint_relaxation`（约束松弛，+1 complexity）
**认知路径**：硬约束 → 软约束 → 无约束 → 解空间扩展

```python
sections = [
    {
        "label": "① 约束配置",
        "focus": f"生成约束列表：{n_constraints} 个约束，每个约束有 toggle（硬/软）和 slider（强度），SVG 展示约束边界线"
    },
    {
        "label": "② 解空间可视化",
        "focus": "生成 SVG 解空间图：坐标轴表示决策变量，绿色填充表示可行域，约束边界线标注公式"
    },
    {
        "label": "③ 约束松弛",
        "focus": "生成约束强度 slider：从 1（硬约束）滑到 0（无约束），SVG 实时显示可行域面积扩大过程"
    },
    {
        "label": "④ 权衡分析",
        "focus": "生成权衡曲线：横轴约束强度，纵轴目标函数值，展示松弛约束带来的收益和代价"
    }
]
```

**教育学依据**：约束满足问题（CSP），优化理论

---

### O5: Structural Mapping（结构映射）

#### 核心认知操作
识别和建立不同领域间的结构对应关系

#### `isomorphic_mapping`（同构映射，+2 complexity）
**认知路径**：源域结构 → 目标域结构 → 建立映射 → 验证同构

```python
sections = [
    {
        "label": f"① {source_domain} 结构",
        "focus": f"生成「{source_domain}」的 SVG 结构图：节点表示元素，边表示关系，标注关键属性"
    },
    {
        "label": f"② {target_domain} 结构",
        "focus": f"生成「{target_domain}」的 SVG 结构图：与「{source_domain}」并排显示，等待学习者建立映射"
    },
    {
        "label": "③ 映射建立",
        "focus": "生成映射工具：学习者拖拽连线建立节点对应关系，系统检查映射是否保持结构（度数、邻接关系）"
    },
    {
        "label": "④ 同构验证",
        "focus": "生成验证器：检查映射是否是双射、是否保持所有关系，SVG 高亮不满足同构条件的部分"
    }
]
```

**教育学依据**：Gentner 的结构映射理论，类比推理

---

#### `analogical_transfer`（类比迁移，+2 complexity）
**认知路径**：源域理解 → 结构抽取 → 目标域映射 → 解法迁移

```python
sections = [
    {
        "label": f"① {source_domain} 问题",
        "focus": f"生成「{source_domain}」的问题场景：SVG 展示问题情境、已知条件、解法步骤，标注关键策略"
    },
    {
        "label": "② 结构抽象",
        "focus": f"生成结构提取器：从「{source_domain}」中提取抽象结构（角色、关系、约束），去除表面特征"
    },
    {
        "label": f"③ {target_domain} 映射",
        "focus": f"生成「{target_domain}」的问题场景：学习者建立源域和目标域的角色对应关系（拖拽连线）"
    },
    {
        "label": "④ 解法迁移",
        "focus": f"生成迁移验证器：将源域解法应用到目标域，SVG 并排对比两个解法的步骤对应关系，验证有效性"
    }
]
```

**教育学依据**：迁移学习理论，远迁移（Far Transfer）

---

#### `structural_embedding`（结构嵌入，+1 complexity）
**认知路径**：内层结构 → 外层结构 → 嵌入关系 → 层级理解

```python
sections = [
    {
        "label": f"① {inner_structure}",
        "focus": f"生成「{inner_structure}」的 SVG 可视化：展示内层结构的组成元素和内部关系"
    },
    {
        "label": f"② {outer_structure}",
        "focus": f"生成「{outer_structure}」的 SVG 可视化：展示外层结构的框架，留出嵌入内层的位置"
    },
    {
        "label": "③ 嵌入过程",
        "focus": "生成嵌入动画：SVG 动画展示内层结构如何嵌入外层结构，标注接口和适配层"
    },
    {
        "label": "④ 层级导航",
        "focus": "生成可缩放的层级视图：点击外层查看整体，点击内层查看细节，支持多层级嵌套导航"
    }
]
```

**教育学依据**：嵌套结构理解，分层抽象思维

---

## 实现方案

### 代码结构

```python
# v2_sectional_compiler.py

# 算子类型 → Section 生成策略映射表
OPERATOR_SECTION_STRATEGIES = {
    "pattern_extraction": {
        "n_sections": 4,
        "generator": generate_pattern_extraction_sections
    },
    "level_elevation": {
        "n_sections": 4,
        "generator": generate_level_elevation_sections
    },
    # ... 其他 13 个算子
}

def generate_pattern_extraction_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    为 pattern_extraction 算子生成 4 个 section。
    从 IR 中提取真实内容（实例数量、参数名称等）。
    """
    n_instances = len(ir_dict.get("cases", []))
    topic = ir_dict.get("operator_subtype", "")
    
    return [
        {
            "label": "① 实例观察",
            "focus": f"生成 {n_instances} 个实例的 SVG 可视化网格，每个实例标注关键参数和状态，引导学习者观察差异与共性"
        },
        {
            "label": "② 不变量发现",
            "focus": "生成交互式特征开关：学习者勾选/取消特征，SVG 高亮满足该特征的实例，帮助识别哪些特征是不变的"
        },
        {
            "label": "③ 规律归纳",
            "focus": "生成规则构建区：学习者用自然语言或公式描述发现的规律，系统用 JS 验证规则是否覆盖所有实例"
        },
        {
            "label": "④ 泛化测试",
            "focus": "生成新实例（参数随机变化），学习者预测是否满足归纳的规律，系统验证并给出反馈"
        }
    ]

def _auto_sections(pattern: str, ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    根据 operator_subtype 动态生成 section。
    优先使用算子专属策略，回退到 pattern 通用策略。
    """
    subtype = ir_dict.get("operator_subtype", "")
    
    # 优先级 1: 算子专属策略
    if subtype in OPERATOR_SECTION_STRATEGIES:
        strategy = OPERATOR_SECTION_STRATEGIES[subtype]
        return strategy["generator"](ir_dict)
    
    # 优先级 2: Pattern 通用策略（现有逻辑）
    if pattern in PATTERN_SECTION_TEMPLATES:
        return PATTERN_SECTION_TEMPLATES[pattern](ir_dict)
    
    # 优先级 3: 默认回退（4 个通用 section）
    return _DEFAULT_AUTO_SECTIONS
```

### 优势

1. **算子感知**：每个算子有专属的 section 生成逻辑
2. **内容驱动**：Section 的 label 和 focus 从 IR 中提取真实内容
3. **认知递进**：Section 顺序符合该算子的认知发展规律
4. **可扩展**：新增算子只需添加一个 generator 函数
5. **向后兼容**：保留 pattern 通用策略作为回退

---

## 审核要点

### 请审核以下方面：

1. **认知路径合理性**
   - 每个算子的 4 个 section 是否符合认知发展规律？
   - 顺序是否体现了"具体→抽象"或"整体→局部→整体"？

2. **教育学依据充分性**
   - 每个算子的设计是否有明确的教育学理论支撑？
   - 是否体现了该算子的核心认知操作？

3. **内容感知程度**
   - Section 的 label 和 focus 是否充分利用了 IR 中的真实内容？
   - 是否避免了通用占位符（如"概念可视化"）？

4. **Agency Ratio 适配**
   - 高 agency 算子（如 composition）是否有更多探索性 section？
   - 低 agency 算子（如 decomposition）是否有更多演示性 section？

5. **实现可行性**
   - 代码结构是否清晰？
   - 是否容易为每个算子添加专属 generator？

6. **缺失或冗余**
   - 是否有算子的特点没有被 section 结构体现？
   - 是否有 section 对某些算子来说是多余的？

---

## 审核决策（已确认）

1. **Section 数量动态调整（3-5 个）** ✅
   - 允许每个算子根据认知复杂度动态设置 section 数量
   - 简单算子（如 selective_suppression）：3 个 section
   - 标准算子（大部分）：4 个 section
   - 复杂算子（如 analogical_transfer）：5 个 section

2. **学习者水平适配** ✅
   - 同一算子需要根据学习者水平（beginner/intermediate/advanced）动态调整 section 结构
   - 初学者：更多演示性 section，降低认知负荷
   - 高阶学习者：更多探索性 section，提高 agency

3. **移除 Pattern 通用策略** ✅
   - 完全由算子专属策略替代
   - 移除现有的 `PATTERN_SECTION_TEMPLATES`
   - 只保留算子级别的 `OPERATOR_SECTION_STRATEGIES`

4. **扩展 IR 字段** ✅
   - 新增字段支持更精细的 section 生成：
     - `cognitive_pathway`: 该算子的认知路径描述
     - `key_transitions`: 关键认知转换点列表
     - `learner_level`: 目标学习者水平（beginner/intermediate/advanced）
     - `scaffolding_needs`: 脚手架支持需求（high/medium/low）

---

## 实现状态

**当前进度**：根据审核决策重新实现代码

**下一步**：
1. 为 15 个算子实现专属 section 生成器函数（支持 3-5 个动态数量）
2. 每个生成器函数支持学习者水平参数
3. 移除 pattern 通用策略代码
4. 扩展 IR 字段定义
5. 更新 `v2_sectional_compiler.py` 实现新逻辑
