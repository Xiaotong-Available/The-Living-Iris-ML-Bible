"""
算子专属 Section 生成策略
每个算子根据认知特点生成 3-5 个动态 section，支持学习者水平适配
"""

from typing import Dict, List, Any


def _extract_ir_content(ir_dict: Dict[str, Any]) -> Dict[str, Any]:
    """从 IR 中提取常用字段，避免重复代码"""
    return {
        "topic": ir_dict.get("operator_subtype", ""),
        "formula": ir_dict.get("key_formula", ""),
        "goal": ir_dict.get("learning_goal", ""),
        "learner_level": ir_dict.get("learner_level", "intermediate"),
        "n_instances": len(ir_dict.get("cases", [])),
        "params": ir_dict.get("parameters", []),
        "source_domain": ir_dict.get("source_domain", {}),
        "target_domain": ir_dict.get("target_domain", {}),
        "normal_case": ir_dict.get("normal_case", {}),
        "extreme_cases": ir_dict.get("extreme_cases", []),
        "constraints": ir_dict.get("constraints", []),
        "alternatives": ir_dict.get("alternatives", []),
        "views": ir_dict.get("views", []),
        "inner_structure": ir_dict.get("inner_structure", {}),
        "outer_structure": ir_dict.get("outer_structure", {}),
        "components": ir_dict.get("components", []),
        "pipeline_steps": ir_dict.get("pipeline_steps", []),
    }


def _get_name(obj, default=""):
    """从对象中提取名称"""
    if isinstance(obj, dict):
        return obj.get("name") or obj.get("label") or default
    return str(obj) if obj else default


# ============================================================================
# O1: Abstraction / Instantiation
# ============================================================================

def generate_pattern_extraction_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    pattern_extraction: 从多个实例中提取共同规律
    认知路径: 观察实例 → 识别不变量 → 归纳规律 → 验证泛化
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    n_instances = max(ctx["n_instances"], 3)
    level = ctx["learner_level"]
    
    sections = [
        {
            "label": "① 实例观察",
            "focus": f"生成 {n_instances} 个实例的 SVG 可视化网格（3列布局），每个实例标注关键参数和状态值，引导学习者观察差异与共性"
        },
        {
            "label": "② 不变量发现",
            "focus": "生成交互式特征开关面板：学习者勾选/取消特征（颜色、形状、数值范围），SVG 高亮满足该特征的实例，帮助识别哪些特征是不变的"
        },
        {
            "label": "③ 规律归纳",
            "focus": "生成规则构建区：学习者用自然语言或公式描述发现的规律，系统用 JS 验证规则是否覆盖所有实例，显示覆盖率"
        },
        {
            "label": "④ 泛化测试",
            "focus": "生成新实例测试区：系统生成参数随机变化的新实例，学习者预测是否满足归纳的规律，点击验证后显示正确答案和解释"
        }
    ]
    
    # 初学者：添加示例演示 section
    if level == "beginner":
        sections.insert(0, {
            "label": "⓪ 示例演示",
            "focus": "生成动画演示：系统自动标注 2-3 个实例的共同特征，用高亮和箭头引导观察，降低认知负荷"
        })
    
    return sections


def generate_level_elevation_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    level_elevation: 将具体概念提升到更高抽象层
    认知路径: 具体案例 → 抽象特征 → 形式化规则 → 元认知反思
    Section 数量: 4-5 个（高阶学习者 5 个）
    """
    ctx = _extract_ir_content(ir_dict)
    level = ctx["learner_level"]
    formula = ctx["formula"]
    
    sections = [
        {
            "label": "① 具体案例",
            "focus": f"生成 3-4 个具体案例的 SVG 可视化，展示在不同情境下的表现，每个案例标注关键细节和数值"
        },
        {
            "label": "② 抽象提取",
            "focus": "生成对比视图：左侧具体案例卡片，右侧抽象特征卡片，学习者拖拽连线建立对应关系，系统验证映射正确性"
        },
        {
            "label": "③ 规则构建",
            "focus": f"生成开放式规则编辑器：学习者用公式或伪代码描述抽象规则（如 {formula}），系统检验规则的完备性和一致性"
        },
        {
            "label": "④ 层级嵌套",
            "focus": "生成嵌套结构可视化：SVG 展示具体案例如何嵌入抽象规则，抽象规则如何嵌入更高层理论，支持缩放导航"
        }
    ]
    
    # 高阶学习者：添加元认知反思 section
    if level == "advanced":
        sections.append({
            "label": "⑤ 元认知反思",
            "focus": "生成反思提示：对比不同抽象层级的优劣（表达力 vs 简洁性），学习者评估何时应该提升/降低抽象层级"
        })
    
    return sections


def generate_selective_suppression_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    selective_suppression: 忽略无关特征，聚焦核心属性
    认知路径: 全特征展示 → 特征消融 → 最小集发现
    Section 数量: 3 个（简化算子）
    """
    ctx = _extract_ir_content(ir_dict)
    
    return [
        {
            "label": "① 全特征展示",
            "focus": "生成完整的 SVG 可视化，展示所有特征维度（颜色、形状、大小、位置、纹理等），每个特征有独立的开关按钮"
        },
        {
            "label": "② 特征消融",
            "focus": "生成特征开关面板：学习者逐个关闭特征，观察 SVG 中哪些模式消失、哪些模式保留，系统标注核心特征的候选集"
        },
        {
            "label": "③ 最小集挑战",
            "focus": "生成挑战任务：用最少的特征重现目标模式，系统评估特征集的充分性（能否区分类别）和必要性（移除任一特征是否失效）"
        }
    ]


def generate_instantiation_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    instantiation: 将抽象规则具体化为实例
    认知路径: 规则解析 → 参数空间 → 生成实例 → 边界案例
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    formula = ctx["formula"]
    
    return [
        {
            "label": "① 规则解析",
            "focus": f"生成规则卡片：展示抽象规则 {formula}，标注每个符号的含义和约束条件，SVG 可视化规则的几何意义（如可行域）"
        },
        {
            "label": "② 参数空间",
            "focus": "生成参数空间可视化：SVG 展示合法参数区域（绿色填充）和非法区域（红色），学习者点击任意位置查看对应实例是否合法"
        },
        {
            "label": "③ 实例生成",
            "focus": "生成实例构造器：学习者输入参数值或拖拽 slider，系统实时生成并验证实例，显示是否满足规则及违反的约束条件"
        },
        {
            "label": "④ 边界探索",
            "focus": "生成边界案例挑战：学习者尝试构造边界实例（刚好满足/不满足规则），系统标注临界条件和敏感参数"
        }
    ]


# ============================================================================
# O2: Representation Shift
# ============================================================================

def generate_encoding_shift_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    encoding_shift: 在不同表征形式间转换
    认知路径: 源表征 → 变换规则 → 目标表征 → 双向映射
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    source = _get_name(ctx["source_domain"], "源表征")
    target = _get_name(ctx["target_domain"], "目标表征")
    
    return [
        {
            "label": f"① {source}",
            "focus": f"生成「{source}」的 SVG 可视化（如符号公式、代码、图表），数据点带 data-id，展示该表征的特点和优势"
        },
        {
            "label": "② 变换规则",
            "focus": f"生成变换规则卡片：展示从「{source}」到「{target}」的转换步骤，SVG 动画演示变换过程（如公式→图形的映射）"
        },
        {
            "label": f"③ {target}",
            "focus": f"生成「{target}」的 SVG 可视化，与「{source}」并排显示，mouseover 联动高亮对应元素（如公式中的变量与图中的点）"
        },
        {
            "label": "④ 双向探索",
            "focus": "生成双向转换器：学习者在任一表征中修改数据（拖拽点或编辑公式），另一表征实时同步更新，理解表征等价性"
        }
    ]


def generate_coordinate_reframing_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    coordinate_reframing: 切换坐标系或参考框架
    认知路径: 原坐标系 → 变换矩阵 → 新坐标系 → 不变量识别
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    source = _get_name(ctx["source_domain"], "原坐标系")
    target = _get_name(ctx["target_domain"], "新坐标系")
    
    return [
        {
            "label": f"① {source}",
            "focus": f"生成「{source}」坐标系的 SVG：绘制坐标轴、数据点、关键几何对象，标注坐标值和基向量"
        },
        {
            "label": "② 变换控制",
            "focus": "生成变换参数控制器：slider 调节旋转角、缩放比、平移量，SVG 实时显示变换矩阵和几何效果（坐标轴旋转动画）"
        },
        {
            "label": f"③ {target}",
            "focus": f"生成「{target}」坐标系的 SVG：同一数据在新坐标系下的表示，高亮坐标值的变化，对比新旧坐标"
        },
        {
            "label": "④ 不变量发现",
            "focus": "生成不变量检测器：学习者调整变换参数，系统标注哪些量保持不变（距离、角度、面积、行列式），解释不变量的几何意义"
        }
    ]


def generate_perspective_shift_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    perspective_shift: 从不同视角审视同一对象
    认知路径: 单一视角 → 多视角对比 → 视角融合
    Section 数量: 3-4 个（视角数量决定）
    """
    ctx = _extract_ir_content(ir_dict)
    views = ctx["views"]
    topic = ctx["topic"]
    
    # 如果 IR 中没有提供 views，使用通用的 3 个 section（不按视角分）
    if not views or len(views) == 0:
        return [
            {
                "label": "① 第一视角",
                "focus": f"生成第一种理解视角的 SVG 可视化：展示 {topic} 的一个核心侧面，标注关键特征和优势"
            },
            {
                "label": "② 第二视角",
                "focus": f"生成第二种理解视角的 SVG 可视化：从不同角度展示 {topic}，与第一视角形成对比，补充盲区"
            },
            {
                "label": "③ 视角整合",
                "focus": "生成多视图联动面板：学习者切换视角，SVG 同步更新，理解多视角的互补性和全局图景"
            }
        ]
    
    sections = []
    
    # 为每个视角生成一个 section
    for i, view in enumerate(views[:3]):
        view_name = _get_name(view, f"视角{i+1}")
        sections.append({
            "label": f"{'①②③④⑤'[i]} {view_name}",
            "focus": f"生成「{view_name}」视角的 SVG 可视化：展示从该视角看到的特征，标注该视角的优势和局限"
        })
    
    # 最后一个 section：视角整合
    sections.append({
        "label": f"{'①②③④⑤'[len(sections)]} 视角整合",
        "focus": "生成多视图联动面板或 3D 旋转视图：学习者切换视角，SVG 同步更新，理解多视角的互补性和全局图景"
    })
    
    return sections


# ============================================================================
# O3: Structural Recomposition
# ============================================================================

def generate_decomposition_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    decomposition: 将复杂结构分解为子结构
    认知路径: 整体结构 → 第一层分解 → 递归分解 → 依赖分析
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    components = ctx["components"] or ctx["pipeline_steps"]
    n_level1 = len(components) if components else 3
    
    return [
        {
            "label": "① 整体结构",
            "focus": f"生成完整 SVG 结构图：展示所有组件及其连接关系，标注关键接口和数据流，整体呈现系统架构"
        },
        {
            "label": "② 第一层分解",
            "focus": f"生成可展开的树形结构：点击根节点展开为 {n_level1} 个一级子结构，SVG 动画演示分解过程（淡入淡出）"
        },
        {
            "label": "③ 递归分解",
            "focus": "生成多层级展开：继续点击子节点进行二级、三级分解，每层标注分解依据（功能模块/数据流/时序阶段）"
        },
        {
            "label": "④ 依赖分析",
            "focus": "生成依赖关系图：SVG 展示子结构间的依赖关系（数据依赖、控制依赖），高亮关键路径和瓶颈节点"
        }
    ]


def generate_composition_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    composition: 将子结构组合为更大结构
    认知路径: 理解组件 → 自由组合 → 流程验证 → 标准对比
    Section 数量: 4-5 个（高阶学习者 5 个）
    """
    ctx = _extract_ir_content(ir_dict)
    components = ctx["components"]
    n_tiers = len(set(_get_name(c.get("tier", ""), "default") for c in components)) if components else 3
    level = ctx["learner_level"]
    
    sections = [
        {
            "label": "① 组件库",
            "focus": f"生成分层组件库：{n_tiers} 层（输入/结构/算法/输出），每层 3-5 个组件卡片，标注输入输出类型和功能描述"
        },
        {
            "label": "② 自由组合",
            "focus": "生成拖拽画布（左侧组件库，右侧画布）：学习者点击组件添加到画布，点击两个组件建立连接，系统检查类型兼容性（红色虚线=不兼容）"
        },
        {
            "label": "③ 流程验证",
            "focus": "生成验证器：检查是否有从输入到输出的完整路径，标注缺失步骤或冗余连接，显示数据流动画"
        },
        {
            "label": "④ 标准对比",
            "focus": "生成标准流程对比：展示 2-3 个标准组合方案，学习者的方案与标准方案并排对比，分析优劣（步骤数、复杂度、鲁棒性）"
        }
    ]
    
    # 初学者：在开头添加示例演示
    if level == "beginner":
        sections.insert(0, {
            "label": "⓪ 示例演示",
            "focus": "生成动画演示：系统自动演示一个标准组合流程的构建过程（逐步添加组件和连接），降低认知负荷"
        })
    
    # 高阶学习者：添加优化挑战
    if level == "advanced":
        sections.append({
            "label": "⑤ 优化挑战",
            "focus": "生成优化任务：在满足功能的前提下，最小化步骤数或最大化并行度，系统评估优化效果"
        })
    
    return sections


def generate_reordering_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    reordering: 重新排列步骤或元素顺序
    认知路径: 初始流程 → 自由重排 → 性能对比 → 约束发现
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    steps = ctx["pipeline_steps"]
    n_steps = len(steps) if steps else 5
    
    return [
        {
            "label": "① 初始流程",
            "focus": f"生成初始流程图：{n_steps} 个步骤按顺序排列，每步标注输入输出和执行时间，箭头表示数据流"
        },
        {
            "label": "② 自由重排",
            "focus": "生成可拖拽的流程图：学习者拖拽步骤改变顺序，系统实时检查依赖冲突（如步骤 B 需要步骤 A 的输出），红色警告标注"
        },
        {
            "label": "③ 性能对比",
            "focus": "生成性能仪表盘：不同顺序的执行时间、内存占用、并行度对比，SVG 柱状图或雷达图展示多维指标"
        },
        {
            "label": "④ 约束发现",
            "focus": "生成约束标注器：系统自动标注哪些步骤必须先后执行（红色箭头=硬约束），哪些可以并行（绿色虚线=可并行）"
        }
    ]


# ============================================================================
# O4: Constraint Perturbation
# ============================================================================

def generate_parameter_variation_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    parameter_variation: 改变参数值，观察结果变化
    认知路径: 单参数扫描 → 多参数对比 → 参数交互 → 敏感性分析
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    params = ctx["params"]
    param_names = [_get_name(p, f"参数{i+1}") for i, p in enumerate(params[:3])]
    param1 = param_names[0] if param_names else "参数1"
    param2 = param_names[1] if len(param_names) > 1 else "参数2"
    
    return [
        {
            "label": f"① {param1} 探索",
            "focus": f"生成「{param1}」slider + SVG 曲线图，slider 实时触发重绘，标注参数的物理意义和典型值（默认值、最小值、最大值）"
        },
        {
            "label": f"② {param2} 对比",
            "focus": f"生成「{param2}」控制器 + 锁定功能：锁定当前曲线后继续调整参数，SVG 叠加显示多条曲线对比（不同颜色）"
        },
        {
            "label": "③ 参数交互",
            "focus": f"生成 2D 参数空间热力图：横轴 {param1}，纵轴 {param2}，颜色表示结果指标，学习者点击查看该参数组合的详细曲线"
        },
        {
            "label": "④ 敏感性分析",
            "focus": "生成敏感性柱状图：每个参数的变化对结果的影响程度（偏导数或方差贡献），识别关键参数和冗余参数"
        }
    ]


def generate_boundary_stressing_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    boundary_stressing: 测试极端情况和边界条件
    认知路径: 正常情况 → 边界情况 → 极端情况 → 连续过渡
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    normal = _get_name(ctx["normal_case"], "正常情况")
    extremes = ctx["extreme_cases"]
    boundary = _get_name(extremes[0] if extremes else {}, "边界情况")
    extreme = _get_name(extremes[1] if len(extremes) > 1 else {}, "极端情况")
    
    return [
        {
            "label": f"① {normal}",
            "focus": f"生成「{normal}」的 SVG 可视化：展示算法在典型数据下的表现，标注关键指标（准确率、收敛速度等）"
        },
        {
            "label": f"② {boundary}",
            "focus": f"生成「{boundary}」的 SVG 可视化：数据接近边界条件（如样本量→0，维度→∞），观察性能下降和行为变化"
        },
        {
            "label": f"③ {extreme}",
            "focus": f"生成「{extreme}」的 SVG 可视化：极端情况（如全零数据、完全噪声），算法失效或产生异常，标注失效原因"
        },
        {
            "label": "④ 连续过渡",
            "focus": "生成 slider 从正常→边界→极端的连续过渡动画，标注临界点和行为突变位置（如相变点、奇异点）"
        }
    ]


def generate_assumption_replacement_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    assumption_replacement: 替换核心假设，观察系统变化
    认知路径: 识别假设 → 构造反例 → 对比后果 → 适用边界
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    alts = ctx["alternatives"]
    n_assumptions = len(alts) if alts else 3
    
    return [
        {
            "label": "① 假设识别",
            "focus": f"生成假设卡片：列出 {n_assumptions} 个核心假设（如数据连通性、线性可分），每个假设配 SVG 示意图和数学表达"
        },
        {
            "label": "② 反例构造",
            "focus": "生成反例构造器：学习者选择一个假设，系统提供工具构造违反该假设的数据集（如两个分离的流形），可视化反例"
        },
        {
            "label": "③ 后果对比",
            "focus": "生成左右对比视图：左侧满足假设的结果（正常），右侧违反假设的结果（异常），SVG 高亮差异（如嵌入失真、聚类错误）"
        },
        {
            "label": "④ 适用边界",
            "focus": "生成假设空间图：SVG 展示哪些数据类型满足假设（绿色区域），哪些不满足（红色区域），标注边界条件和过渡区"
        }
    ]


def generate_constraint_relaxation_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    constraint_relaxation: 放松约束条件，探索解空间扩展
    认知路径: 约束配置 → 解空间可视化 → 约束松弛 → 权衡分析
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    constraints = ctx["constraints"]
    n_constraints = len(constraints) if constraints else 3
    
    return [
        {
            "label": "① 约束配置",
            "focus": f"生成约束列表：{n_constraints} 个约束，每个约束有 toggle（硬/软）和 slider（强度 0-1），SVG 展示约束边界线和法向量"
        },
        {
            "label": "② 解空间可视化",
            "focus": "生成 SVG 解空间图：坐标轴表示决策变量，绿色填充表示可行域，约束边界线标注公式，最优解标记为红点"
        },
        {
            "label": "③ 约束松弛",
            "focus": "生成约束强度 slider：从 1（硬约束）滑到 0（无约束），SVG 实时显示可行域面积扩大过程（动画过渡）"
        },
        {
            "label": "④ 权衡分析",
            "focus": "生成权衡曲线：横轴约束强度，纵轴目标函数值，展示松弛约束带来的收益（目标值提升）和代价（违反程度）"
        }
    ]


# ============================================================================
# O5: Structural Mapping
# ============================================================================

def generate_isomorphic_mapping_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    isomorphic_mapping: 识别两个领域间的结构同构
    认知路径: 源域结构 → 目标域结构 → 建立映射 → 验证同构
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    source = _get_name(ctx["source_domain"], "源域")
    target = _get_name(ctx["target_domain"], "目标域")
    
    return [
        {
            "label": f"① {source} 结构",
            "focus": f"生成「{source}」的 SVG 结构图：节点表示元素，边表示关系，标注关键属性（度数、邻接关系）"
        },
        {
            "label": f"② {target} 结构",
            "focus": f"生成「{target}」的 SVG 结构图：与「{source}」并排显示，等待学习者建立映射，节点可拖拽连线"
        },
        {
            "label": "③ 映射建立",
            "focus": "生成映射工具：学习者拖拽连线建立节点对应关系，系统检查映射是否保持结构（度数相同、邻接关系一致）"
        },
        {
            "label": "④ 同构验证",
            "focus": "生成验证器：检查映射是否是双射、是否保持所有关系，SVG 高亮不满足同构条件的部分（红色标注），显示同构矩阵"
        }
    ]


def generate_analogical_transfer_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    analogical_transfer: 类比迁移，从源域解法迁移到目标域
    认知路径: 源域问题 → 结构抽象 → 目标域映射 → 解法迁移 → 有效性验证
    Section 数量: 5 个（复杂算子）
    """
    ctx = _extract_ir_content(ir_dict)
    source = _get_name(ctx["source_domain"], "源域")
    target = _get_name(ctx["target_domain"], "目标域")
    
    return [
        {
            "label": f"① {source} 问题",
            "focus": f"生成「{source}」的问题场景：SVG 展示问题情境、已知条件、解法步骤，标注关键策略（如分治、动态规划）"
        },
        {
            "label": "② 结构抽象",
            "focus": f"生成结构提取器：从「{source}」中提取抽象结构（角色、关系、约束），去除表面特征，生成抽象模板"
        },
        {
            "label": f"③ {target} 映射",
            "focus": f"生成「{target}」的问题场景：学习者建立源域和目标域的角色对应关系（拖拽连线），系统验证映射合理性"
        },
        {
            "label": "④ 解法迁移",
            "focus": f"生成迁移验证器：将源域解法应用到目标域，SVG 并排对比两个解法的步骤对应关系，标注需要适配的部分"
        },
        {
            "label": "⑤ 有效性验证",
            "focus": "生成测试用例：在目标域上运行迁移后的解法，验证正确性和效率，分析迁移的成功条件和失败原因"
        }
    ]


def generate_structural_embedding_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    structural_embedding: 理解内外层结构的嵌入关系
    认知路径: 内层结构 → 外层结构 → 嵌入过程 → 层级导航
    Section 数量: 4 个（标准）
    """
    ctx = _extract_ir_content(ir_dict)
    inner = _get_name(ctx["inner_structure"], "内层结构")
    outer = _get_name(ctx["outer_structure"], "外层结构")
    
    return [
        {
            "label": f"① {inner}",
            "focus": f"生成「{inner}」的 SVG 可视化：展示内层结构的组成元素和内部关系，标注接口和输入输出"
        },
        {
            "label": f"② {outer}",
            "focus": f"生成「{outer}」的 SVG 可视化：展示外层结构的框架，留出嵌入内层的位置（虚线框表示插槽）"
        },
        {
            "label": "③ 嵌入过程",
            "focus": "生成嵌入动画：SVG 动画展示内层结构如何嵌入外层结构（缩放、平移、旋转），标注接口匹配和适配层"
        },
        {
            "label": "④ 层级导航",
            "focus": "生成可缩放的层级视图：点击外层查看整体，点击内层查看细节，支持多层级嵌套导航（面包屑导航）"
        }
    ]


# ============================================================================
# 算子 → Section 生成器映射表
# ============================================================================

OPERATOR_SECTION_STRATEGIES = {
    # O1: Abstraction / Instantiation
    "pattern_extraction": {
        "n_sections_range": (4, 5),  # beginner: 5, 其他: 4
        "generator": generate_pattern_extraction_sections
    },
    "level_elevation": {
        "n_sections_range": (4, 5),  # advanced: 5, 其他: 4
        "generator": generate_level_elevation_sections
    },
    "selective_suppression": {
        "n_sections_range": (3, 3),  # 固定 3
        "generator": generate_selective_suppression_sections
    },
    "instantiation": {
        "n_sections_range": (4, 4),  # 固定 4
        "generator": generate_instantiation_sections
    },
    
    # O2: Representation Shift
    "encoding_shift": {
        "n_sections_range": (4, 4),
        "generator": generate_encoding_shift_sections
    },
    "coordinate_reframing": {
        "n_sections_range": (4, 4),
        "generator": generate_coordinate_reframing_sections
    },
    "perspective_shift": {
        "n_sections_range": (3, 4),  # 视角数量决定
        "generator": generate_perspective_shift_sections
    },
    
    # O3: Structural Recomposition
    "decomposition": {
        "n_sections_range": (4, 4),
        "generator": generate_decomposition_sections
    },
    "composition": {
        "n_sections_range": (4, 5),  # beginner: 5, advanced: 5, 其他: 4
        "generator": generate_composition_sections
    },
    "reordering": {
        "n_sections_range": (4, 4),
        "generator": generate_reordering_sections
    },
    
    # O4: Constraint Perturbation
    "parameter_variation": {
        "n_sections_range": (4, 4),
        "generator": generate_parameter_variation_sections
    },
    "boundary_stressing": {
        "n_sections_range": (4, 4),
        "generator": generate_boundary_stressing_sections
    },
    "assumption_replacement": {
        "n_sections_range": (4, 4),
        "generator": generate_assumption_replacement_sections
    },
    "constraint_relaxation": {
        "n_sections_range": (4, 4),
        "generator": generate_constraint_relaxation_sections
    },
    
    # O5: Structural Mapping
    "isomorphic_mapping": {
        "n_sections_range": (4, 4),
        "generator": generate_isomorphic_mapping_sections
    },
    "analogical_transfer": {
        "n_sections_range": (5, 5),  # 固定 5（复杂算子）
        "generator": generate_analogical_transfer_sections
    },
    "structural_embedding": {
        "n_sections_range": (4, 4),
        "generator": generate_structural_embedding_sections
    },
}


def get_operator_sections(ir_dict: Dict[str, Any]) -> List[Dict]:
    """
    根据算子类型生成专属 section 列表
    
    Args:
        ir_dict: IR 字典，必须包含 operator_subtype 字段
        
    Returns:
        section 列表，每个元素包含 label 和 focus
    """
    subtype = ir_dict.get("operator_subtype", "")
    
    if subtype not in OPERATOR_SECTION_STRATEGIES:
        # 未知算子，返回默认 4 个通用 section
        return [
            {"label": "① 概念可视化", "focus": "生成核心概念的 SVG 可视化：坐标轴、数据、初始状态，JS 真实计算"},
            {"label": "② 参数交互", "focus": "生成 slider/button 控件，用户调整参数后 SVG 实时重绘，展示参数影响"},
            {"label": "③ 规律洞察", "focus": "生成观察引导（.observe-hint）+ 关键洞察卡片，连接公式与直觉"},
            {"label": "④ 深度探索", "focus": "生成边界情况测试或反例验证，帮助学习者理解概念的适用范围和局限性"},
        ]
    
    strategy = OPERATOR_SECTION_STRATEGIES[subtype]
    generator = strategy["generator"]
    
    return generator(ir_dict)
