# 认知重构工作台优化方案

## 当前问题诊断

### 问题1：概念库太少且不分层次
**现状**：
```javascript
// 只有4个组件，平铺展示
components: [
  {id: "C1", label: "高维数据点"},
  {id: "C2", label: "k-NN 邻域图"},
  {id: "C3", label: "测地距离计算"},
  {id: "C4", label: "低维坐标映射"}
]
```

**问题**：
- 概念颗粒度不对：既有"数据源"这种输入，又有"算法"，还有"输出"，混在一起
- 缺少中间概念：如"距离度量选择"、"图构建策略"、"优化目标"
- 没有层次：不知道哪些是基础概念，哪些是高级概念

---

### 问题2：拖拽交互粗糙
**现状**：
```javascript
// 只是简单堆叠
workspace.appendChild(componentClone);
```

**问题**：
- 拖拽后只是垂直堆叠，没有"连接"的概念
- 无法表达"A的输出是B的输入"这种依赖关系
- 没有兼容性检查：任意组件都能拖到一起

---

### 问题3：缺乏即时反馈
**现状**：
- 拖拽时没有高亮提示哪些位置可以放
- 放错了没有警告
- 放对了也没有视觉奖励（如连线、高亮）

---

### 问题4：可视化单薄
**现状**：
```html
<svg id="visualization">
  <!-- 只有静态坐标轴 -->
  <g id="data-points"></g>
</svg>
```

**问题**：
- 拖拽组件后，SVG 没有对应变化
- 无法看到"组合后的效果"
- 缺少动画过渡

---

### 问题5：Bug - HTML5 Drag API 不稳定
**现状**：
```javascript
element.draggable = true;
element.addEventListener('dragstart', ...);
```

**问题**：
- 在某些浏览器（特别是移动端）不工作
- 拖拽时的视觉反馈不一致
- 容易出现"拖不动"或"拖了没反应"

---

## 优化方案

### 方案A：概念图式工作台（推荐）

#### 核心思路
不是"拖拽堆叠"，而是**构建概念依赖图**：
- 概念是节点（SVG circle）
- 依赖关系是边（SVG line）
- 学生通过点击连接概念

#### 界面设计

```html
<div id="concept-workspace">
  <!-- 左侧：分层概念库 -->
  <div class="concept-palette">
    <div class="concept-tier" data-tier="input">
      <h4>📥 输入层</h4>
      <div class="concept-card" data-id="high_dim_data">
        <span class="icon">🎲</span>
        <span class="label">高维数据</span>
        <span class="type">数据源</span>
      </div>
    </div>
    
    <div class="concept-tier" data-tier="structure">
      <h4>🔗 结构层</h4>
      <div class="concept-card" data-id="distance_metric">
        <span class="icon">📏</span>
        <span class="label">距离度量</span>
        <span class="type">度量选择</span>
        <span class="options">欧氏 | 余弦 | 马氏</span>
      </div>
      <div class="concept-card" data-id="knn_graph">
        <span class="icon">🕸️</span>
        <span class="label">k-NN图</span>
        <span class="type">图构建</span>
        <span class="params">k=5</span>
      </div>
      <div class="concept-card" data-id="geodesic_dist">
        <span class="icon">🌊</span>
        <span class="label">测地距离</span>
        <span class="type">距离计算</span>
      </div>
    </div>
    
    <div class="concept-tier" data-tier="algorithm">
      <h4>⚙️ 算法层</h4>
      <div class="concept-card" data-id="isomap">
        <span class="icon">🗺️</span>
        <span class="label">Isomap</span>
        <span class="type">降维算法</span>
      </div>
      <div class="concept-card" data-id="lle">
        <span class="icon">🔄</span>
        <span class="label">LLE</span>
        <span class="type">降维算法</span>
      </div>
      <div class="concept-card" data-id="mds">
        <span class="icon">📐</span>
        <span class="label">MDS</span>
        <span class="type">多维缩放</span>
      </div>
    </div>
    
    <div class="concept-tier" data-tier="output">
      <h4>📤 输出层</h4>
      <div class="concept-card" data-id="low_dim_embed">
        <span class="icon">🎯</span>
        <span class="label">低维嵌入</span>
        <span class="type">输出结果</span>
      </div>
    </div>
  </div>
  
  <!-- 中间：概念图画布 -->
  <div class="concept-canvas">
    <h3>你的流形学习流程</h3>
    <svg id="concept-graph" width="600" height="500">
      <!-- 学生点击概念后，节点会出现在这里 -->
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#4fc3f7" />
        </marker>
      </defs>
      <g id="edges"></g>
      <g id="nodes"></g>
    </svg>
    
    <!-- 连接模式提示 -->
    <div class="connection-hint" style="display:none;">
      <span class="from-node"></span>
      <span class="arrow">→</span>
      <span class="to-node"></span>
      <button class="confirm-btn">确认连接</button>
      <button class="cancel-btn">取消</button>
    </div>
  </div>
  
  <!-- 右侧：实时可视化 + AI评论 -->
  <div class="visualization-panel">
    <h3>构造效果</h3>
    <svg id="result-viz" width="300" height="300">
      <!-- 根据学生构造的图，实时显示降维效果 -->
    </svg>
    
    <!-- AI实时评论 -->
    <div class="ai-feedback">
      <div class="feedback-item advocate" style="display:none;">
        <span class="avatar">📘</span>
        <span class="text"></span>
      </div>
      <div class="feedback-item challenger" style="display:none;">
        <span class="avatar">⚡</span>
        <span class="text"></span>
      </div>
      <div class="feedback-item connector" style="display:none;">
        <span class="avatar">🔗</span>
        <span class="text"></span>
      </div>
    </div>
    
    <!-- 验证按钮 -->
    <button class="validate-btn">验证我的流程</button>
  </div>
</div>
```

#### 交互流程

**1. 学生点击概念卡片 → 节点出现在画布**
```javascript
conceptCard.addEventListener('click', () => {
  const node = createNode(conceptCard.dataset.id);
  conceptGraph.appendChild(node);
  
  // AI倡导者评论
  showFeedback('advocate', `你选择了「${conceptCard.label}」，这是流形学习的关键组件...`);
});
```

**2. 学生点击两个节点 → 建立连接**
```javascript
let selectedNodes = [];
node.addEventListener('click', () => {
  selectedNodes.push(node);
  if (selectedNodes.length === 2) {
    showConnectionHint(selectedNodes[0], selectedNodes[1]);
  }
});

confirmBtn.addEventListener('click', () => {
  const edge = createEdge(selectedNodes[0], selectedNodes[1]);
  
  // 检查兼容性
  if (isCompatible(selectedNodes[0], selectedNodes[1])) {
    edge.classList.add('valid');
    showFeedback('advocate', `很好！「${node1.label}」的输出可以作为「${node2.label}」的输入`);
  } else {
    edge.classList.add('invalid');
    showFeedback('challenger', `等等，「${node1.label}」和「${node2.label}」不兼容。${node1.label}输出的是${node1.outputType}，但${node2.label}需要${node2.inputType}`);
  }
});
```

**3. 学生点击"验证" → AI形式化者给出公式对应**
```javascript
validateBtn.addEventListener('click', () => {
  const graph = extractGraph();
  
  // 检查是否是完整流程
  if (hasPath('high_dim_data', 'low_dim_embed', graph)) {
    const formula = generateFormula(graph);
    showFeedback('formalizer', `你的构造对应公式：${formula}`);
    
    // 实时可视化
    runPipeline(graph);
  } else {
    showFeedback('challenger', `流程不完整。你需要从「高维数据」到「低维嵌入」的完整路径`);
  }
});
```

#### 概念兼容性规则

```javascript
const COMPATIBILITY_RULES = {
  "high_dim_data": {
    outputType: "data_matrix",
    compatibleWith: ["distance_metric", "knn_graph"]
  },
  "distance_metric": {
    inputType: "data_matrix",
    outputType: "distance_matrix",
    compatibleWith: ["knn_graph", "geodesic_dist"]
  },
  "knn_graph": {
    inputType: "data_matrix | distance_matrix",
    outputType: "graph",
    compatibleWith: ["geodesic_dist", "isomap", "lle"]
  },
  "geodesic_dist": {
    inputType: "graph",
    outputType: "geodesic_matrix",
    compatibleWith: ["mds", "isomap"]
  },
  "isomap": {
    inputType: "graph | geodesic_matrix",
    outputType: "embedding",
    compatibleWith: ["low_dim_embed"]
  },
  "lle": {
    inputType: "graph",
    outputType: "embedding",
    compatibleWith: ["low_dim_embed"]
  },
  "mds": {
    inputType: "distance_matrix | geodesic_matrix",
    outputType: "embedding",
    compatibleWith: ["low_dim_embed"]
  },
  "low_dim_embed": {
    inputType: "embedding",
    outputType: null
  }
};
```

#### AI反馈触发时机

| 时机 | 角色 | 反馈内容 |
|------|------|---------|
| 选择概念 | 倡导者 | 解释该概念的作用 |
| 建立兼容连接 | 倡导者 | 肯定并解释为什么兼容 |
| 建立不兼容连接 | 质疑者 | 指出类型不匹配 |
| 选择多个算法 | 连接者 | 对比不同算法的差异 |
| 验证完整流程 | 形式化者 | 给出对应公式 |
| 缺少关键步骤 | 质疑者 | 提示缺失的组件 |

---

### 方案B：流水线拼图（备选）

#### 核心思路
类似"管道工游戏"，学生拼接流程步骤。

#### 界面设计
```html
<div id="pipeline-puzzle">
  <!-- 左侧：步骤卡片 -->
  <div class="step-cards">
    <div class="step-card" data-id="S1">
      <div class="input-port">📥</div>
      <div class="content">
        <h4>k-NN图构建</h4>
        <p>输入：数据矩阵</p>
        <p>输出：邻域图</p>
      </div>
      <div class="output-port">📤</div>
    </div>
    <!-- 更多步骤... -->
  </div>
  
  <!-- 中间：拼接区 -->
  <div class="pipeline-area">
    <div class="pipeline-slot" data-index="0">
      <span class="placeholder">拖拽步骤到这里</span>
    </div>
    <div class="connector">→</div>
    <div class="pipeline-slot" data-index="1"></div>
    <div class="connector">→</div>
    <div class="pipeline-slot" data-index="2"></div>
  </div>
  
  <!-- 右侧：数据流可视化 -->
  <div class="dataflow-viz">
    <svg id="flow-animation">
      <!-- 粒子沿管道流动的动画 -->
    </svg>
  </div>
</div>
```

**优点**：
- 更直观（像拼图）
- 顺序清晰（强制线性流程）

**缺点**：
- 不适合有分支的流程
- 限制了探索自由度

---

## 技术实现细节

### 1. 替换 HTML5 Drag API

**问题**：HTML5 drag API 在移动端和某些浏览器不稳定

**解决方案**：用鼠标/触摸事件模拟拖拽

```javascript
class DragSimulator {
  constructor(element) {
    this.element = element;
    this.isDragging = false;
    this.offsetX = 0;
    this.offsetY = 0;
    
    this.element.addEventListener('mousedown', this.onStart.bind(this));
    this.element.addEventListener('touchstart', this.onStart.bind(this));
  }
  
  onStart(e) {
    this.isDragging = true;
    const rect = this.element.getBoundingClientRect();
    const clientX = e.clientX || e.touches[0].clientX;
    const clientY = e.clientY || e.touches[0].clientY;
    
    this.offsetX = clientX - rect.left;
    this.offsetY = clientY - rect.top;
    
    document.addEventListener('mousemove', this.onMove.bind(this));
    document.addEventListener('touchmove', this.onMove.bind(this));
    document.addEventListener('mouseup', this.onEnd.bind(this));
    document.addEventListener('touchend', this.onEnd.bind(this));
  }
  
  onMove(e) {
    if (!this.isDragging) return;
    
    const clientX = e.clientX || e.touches[0].clientX;
    const clientY = e.clientY || e.touches[0].clientY;
    
    this.element.style.position = 'absolute';
    this.element.style.left = (clientX - this.offsetX) + 'px';
    this.element.style.top = (clientY - this.offsetY) + 'px';
    
    // 检测是否在drop zone上
    const dropZone = this.getDropZoneUnder(clientX, clientY);
    if (dropZone) {
      dropZone.classList.add('drag-over');
    }
  }
  
  onEnd(e) {
    this.isDragging = false;
    // 检查是否放在有效区域
    const clientX = e.clientX || e.changedTouches[0].clientX;
    const clientY = e.clientY || e.changedTouches[0].clientY;
    const dropZone = this.getDropZoneUnder(clientX, clientY);
    
    if (dropZone) {
      this.onDrop(dropZone);
    } else {
      // 回到原位
      this.element.style.position = '';
      this.element.style.left = '';
      this.element.style.top = '';
    }
  }
}
```

### 2. 概念图的SVG渲染

```javascript
class ConceptGraphRenderer {
  constructor(svgElement) {
    this.svg = svgElement;
    this.nodes = new Map();
    this.edges = new Map();
  }
  
  addNode(id, label, x, y, tier) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    node.setAttribute('id', `node-${id}`);
    node.setAttribute('transform', `translate(${x}, ${y})`);
    
    // 圆形节点
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('r', 30);
    circle.setAttribute('fill', this.getTierColor(tier));
    circle.setAttribute('stroke', '#4fc3f7');
    circle.setAttribute('stroke-width', 2);
    
    // 文字标签
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dy', '0.3em');
    text.setAttribute('fill', '#fff');
    text.setAttribute('font-size', 12);
    text.textContent = label;
    
    node.appendChild(circle);
    node.appendChild(text);
    this.svg.querySelector('#nodes').appendChild(node);
    
    this.nodes.set(id, {element: node, x, y, label, tier});
    
    // 点击事件
    node.addEventListener('click', () => this.onNodeClick(id));
  }
  
  addEdge(fromId, toId, isValid = true) {
    const from = this.nodes.get(fromId);
    const to = this.nodes.get(toId);
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', from.x);
    line.setAttribute('y1', from.y);
    line.setAttribute('x2', to.x);
    line.setAttribute('y2', to.y);
    line.setAttribute('stroke', isValid ? '#4fc3f7' : '#f85149');
    line.setAttribute('stroke-width', 2);
    line.setAttribute('marker-end', 'url(#arrowhead)');
    
    // 动画：边逐渐出现
    line.style.strokeDasharray = '5,5';
    line.style.animation = 'dash 0.5s linear forwards';
    
    this.svg.querySelector('#edges').appendChild(line);
    this.edges.set(`${fromId}-${toId}`, {element: line, from: fromId, to: toId, isValid});
  }
  
  getTierColor(tier) {
    const colors = {
      'input': '#4fc3f7',
      'structure': '#a371f7',
      'algorithm': '#3fb950',
      'output': '#d29922'
    };
    return colors[tier] || '#666';
  }
}
```

### 3. 实时可视化更新

```javascript
function runPipeline(graph) {
  // 提取流程路径
  const path = findPath('high_dim_data', 'low_dim_embed', graph);
  
  // 逐步执行
  let data = generateSwissRoll(50);
  
  for (let i = 0; i < path.length - 1; i++) {
    const step = path[i];
    
    // 高亮当前步骤
    highlightNode(step, true);
    
    // 执行计算
    if (step === 'knn_graph') {
      const k = getParamValue('k');
      data = computeKNN(data, k);
      visualizeGraph(data);
    } else if (step === 'geodesic_dist') {
      data = computeGeodesic(data);
      visualizeDistanceMatrix(data);
    } else if (step === 'isomap') {
      data = runIsomap(data);
      visualizeEmbedding(data);
    }
    
    // 等待动画
    await sleep(1000);
    highlightNode(step, false);
  }
}
```

---

## IR扩展方案

### 当前IR结构
```python
@dataclass
class DragAndCombineWorkspaceIR(BaseIR):
    components: List[Dict] = field(default_factory=list)
    # [{"id":"C1","label":"组件名","type":"类型"}]
```

### 优化后IR结构
```python
@dataclass
class ConceptWorkspaceIR(BaseIR):
    """优化后的概念工作台IR"""
    operator_subtype: str = "composition"
    interaction_pattern: str = "concept_workspace"
    
    # 分层概念库
    concept_tiers: List[Dict] = field(default_factory=list)
    # [
    #   {
    #     "tier": "input",
    #     "label": "输入层",
    #     "concepts": [
    #       {
    #         "id": "high_dim_data",
    #         "label": "高维数据",
    #         "icon": "🎲",
    #         "type": "data_source",
    #         "description": "原始高维数据点集合",
    #         "output_type": "data_matrix"
    #       }
    #     ]
    #   },
    #   {
    #     "tier": "structure",
    #     "label": "结构层",
    #     "concepts": [...]
    #   }
    # ]
    
    # 兼容性规则
    compatibility_rules: Dict[str, Dict] = field(default_factory=dict)
    # {
    #   "high_dim_data": {
    #     "output_type": "data_matrix",
    #     "compatible_with": ["distance_metric", "knn_graph"]
    #   }
    # }
    
    # 标准流程（用于验证）
    standard_pipelines: List[List[str]] = field(default_factory=list)
    # [
    #   ["high_dim_data", "distance_metric", "knn_graph", "geodesic_dist", "isomap", "low_dim_embed"],
    #   ["high_dim_data", "knn_graph", "lle", "low_dim_embed"]
    # ]
    
    # AI反馈模板
    feedback_templates: Dict[str, Dict] = field(default_factory=dict)
    # {
    #   "select_concept": {
    #     "advocate": "你选择了「{label}」，{description}",
    #     "connector": "「{label}」与之前学过的{related_concept}类似..."
    #   },
    #   "valid_connection": {
    #     "advocate": "很好！「{from}」的{from_output}可以作为「{to}」的输入"
    #   },
    #   "invalid_connection": {
    #     "challenger": "等等，「{from}」输出{from_output}，但「{to}」需要{to_input}"
    #   }
    # }
```

---

## 实施计划

### Phase 1：核心功能（2天）
- [ ] 实现概念图渲染器（SVG节点+边）
- [ ] 实现点击选择+连接逻辑
- [ ] 实现兼容性检查
- [ ] 替换HTML5 drag API为鼠标事件模拟

### Phase 2：AI反馈（1天）
- [ ] 定义反馈触发时机
- [ ] 实现4个角色的反馈模板
- [ ] 集成到UI（气泡显示）

### Phase 3：可视化（1天）
- [ ] 实现流程执行动画
- [ ] 实现实时降维效果展示
- [ ] 添加参数调节（如k值slider）

### Phase 4：IR生成（1天）
- [ ] 扩展IR schema
- [ ] 为流形学习生成完整的concept_tiers
- [ ] 定义兼容性规则和标准流程

### Phase 5：测试优化（1天）
- [ ] 修复拖拽bug
- [ ] 移动端适配
- [ ] 性能优化（大量节点时）

**总计：6天**

---

## 成功标准

### 功能完整性
- [ ] 至少10个概念，分4层
- [ ] 兼容性检查100%准确
- [ ] 支持至少3条不同的标准流程

### 交互质量
- [ ] 拖拽/点击在所有主流浏览器正常工作
- [ ] 连接时有清晰的视觉反馈
- [ ] 错误操作有明确提示

### AI反馈
- [ ] 每个关键操作都有对应的AI评论
- [ ] 反馈内容与IR中的领域知识对应
- [ ] 4个角色的话语风格明显区分

### 可视化
- [ ] 流程执行有动画
- [ ] 降维效果实时更新
- [ ] 参数调节立即生效

---

## 附录：完整示例IR

```json
{
  "operator_subtype": "composition",
  "interaction_pattern": "concept_workspace",
  "learner_hook": "像搭积木一样，把流形学习的核心组件拼起来",
  "learning_goal": "理解流形学习算法的构成模块及其组合方式",
  
  "concept_tiers": [
    {
      "tier": "input",
      "label": "📥 输入层",
      "concepts": [
        {
          "id": "high_dim_data",
          "label": "高维数据",
          "icon": "🎲",
          "type": "data_source",
          "description": "原始高维数据点集合，如图像、文本向量",
          "output_type": "data_matrix",
          "example": "1000个128维的图像特征向量"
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
          "type": "metric",
          "description": "定义数据点之间的相似性",
          "input_type": "data_matrix",
          "output_type": "distance_matrix",
          "options": ["欧氏距离", "余弦相似度", "马氏距离"],
          "default_option": "欧氏距离"
        },
        {
          "id": "knn_graph",
          "label": "k-NN图",
          "icon": "🕸️",
          "type": "graph_builder",
          "description": "为每个点找k个最近邻，构建邻域图",
          "input_type": "data_matrix | distance_matrix",
          "output_type": "graph",
          "parameters": [{"name": "k", "default": 5, "range": [2, 20]}]
        },
        {
          "id": "geodesic_dist",
          "label": "测地距离",
          "icon": "🌊",
          "type": "distance_calculator",
          "description": "沿流形表面的最短路径距离",
          "input_type": "graph",
          "output_type": "geodesic_matrix",
          "formula": "d_geo(x,y) = min_path Σ ||x_i - x_{i+1}||"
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
          "type": "manifold_learner",
          "description": "保持测地距离的降维算法",
          "input_type": "geodesic_matrix",
          "output_type": "embedding",
          "key_idea": "用MDS在低维空间保持测地距离"
        },
        {
          "id": "lle",
          "label": "LLE",
          "icon": "🔄",
          "type": "manifold_learner",
          "description": "局部线性嵌入",
          "input_type": "graph",
          "output_type": "embedding",
          "key_idea": "保持每个点的局部线性重构权重"
        },
        {
          "id": "mds",
          "label": "MDS",
          "icon": "📐",
          "type": "dimension_reducer",
          "description": "多维缩放",
          "input_type": "distance_matrix | geodesic_matrix",
          "output_type": "embedding",
          "key_idea": "最小化距离矩阵的重构误差"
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
          "type": "result",
          "description": "降维后的低维坐标",
          "input_type": "embedding",
          "output_type": null
        }
      ]
    }
  ],
  
  "compatibility_rules": {
    "high_dim_data": {
      "compatible_with": ["distance_metric", "knn_graph"]
    },
    "distance_metric": {
      "compatible_with": ["knn_graph", "mds"]
    },
    "knn_graph": {
      "compatible_with": ["geodesic_dist", "lle"]
    },
    "geodesic_dist": {
      "compatible_with": ["isomap", "mds"]
    },
    "isomap": {
      "compatible_with": ["low_dim_embed"]
    },
    "lle": {
      "compatible_with": ["low_dim_embed"]
    },
    "mds": {
      "compatible_with": ["low_dim_embed"]
    }
  },
  
  "standard_pipelines": [
    {
      "name": "Isomap完整流程",
      "path": ["high_dim_data", "distance_metric", "knn_graph", "geodesic_dist", "isomap", "low_dim_embed"]
    },
    {
      "name": "LLE流程",
      "path": ["high_dim_data", "knn_graph", "lle", "low_dim_embed"]
    },
    {
      "name": "经典MDS",
      "path": ["high_dim_data", "distance_metric", "mds", "low_dim_embed"]
    }
  ],
  
  "feedback_templates": {
    "select_concept": {
      "advocate": "你选择了「{label}」。{description}",
      "connector": "「{label}」与之前学过的{related}概念类似..."
    },
    "valid_connection": {
      "advocate": "很好！「{from}」的{from_output}可以作为「{to}」的输入。{to_description}"
    },
    "invalid_connection": {
      "challenger": "等等，「{from}」输出{from_output}，但「{to}」需要{to_input}。你需要在中间加一个转换步骤。"
    },
    "complete_pipeline": {
      "formalizer": "你的流程对应公式：{formula}。这是{pipeline_name}的标准实现。"
    },
    "missing_step": {
      "challenger": "流程不完整。从「{from}」到「{to}」还缺少关键步骤。提示：你需要先{hint}"
    }
  }
}
```

---

**文档版本**：v1.0  
**创建日期**：2026-02-22  
**状态**：优化方案 - 待实施
