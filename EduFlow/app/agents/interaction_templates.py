"""
交互模式模板库
基于质量评价报告中A级节点（N03/N08/N09）的设计模式
提供标准化的交互模板，确保生成质量的一致性
"""

from typing import Dict, List
from dataclasses import dataclass


@dataclass
class InteractionTemplate:
    """交互模板数据类"""
    name: str
    description: str
    use_cases: List[str]
    html_template: str
    js_template: str
    css_template: str
    quality_checklist: List[str]


class InteractionTemplateLibrary:
    """交互模式模板库"""
    
    def __init__(self):
        self.templates: Dict[str, InteractionTemplate] = {
            "bidirectional_mapping": self._create_bidirectional_mapping(),
            "three_phase_practice": self._create_three_phase_practice(),
            "comparison_contrast": self._create_comparison_contrast(),
            "drag_sort": self._create_drag_sort(),
            "step_navigator": self._create_step_navigator(),
            "multi_view_sync": self._create_multi_view_sync(),
        }
    
    def get_template(self, template_name: str) -> InteractionTemplate:
        """获取指定的交互模板"""
        return self.templates.get(template_name)
    
    def get_templates_for_node_type(self, node_type: str) -> List[InteractionTemplate]:
        """根据节点类型获取推荐的交互模板"""
        mapping = {
            "intro": ["three_phase_practice", "step_navigator"],
            "teaching": ["bidirectional_mapping", "comparison_contrast"],
            "guided_practice": ["three_phase_practice", "drag_sort", "step_navigator"],
            "independent_practice": ["drag_sort", "multi_view_sync"],
            "summary": ["multi_view_sync", "comparison_contrast"],
        }
        template_names = mapping.get(node_type, [])
        return [self.templates[name] for name in template_names if name in self.templates]
    
    @staticmethod
    def _create_bidirectional_mapping() -> InteractionTemplate:
        """双向映射交互模板（参考N03邻接矩阵）"""
        return InteractionTemplate(
            name="双向映射交互",
            description="点击A高亮B，点击B高亮A的双向联动效果",
            use_cases=["图论教学", "数据结构映射", "概念关系展示"],
            html_template="""
<!-- 双向映射交互结构 -->
<div class="bidirectional-mapping">
  <div class="view-a">
    <!-- 视图A：如网络图 -->
    <svg id="network-graph">
      <line data-edge="0-1" class="edge"></line>
      <!-- 更多边 -->
    </svg>
  </div>
  
  <div class="view-b">
    <!-- 视图B：如邻接矩阵 -->
    <table>
      <tbody>
        <tr>
          <td data-matrix="0-1" class="matrix-cell">1</td>
          <!-- 更多单元格 -->
        </tr>
      </tbody>
    </table>
  </div>
  
  <div class="highlight-info" id="highlight-info" style="display: none;">
    <p><strong>当前选中：</strong><span id="selected-info"></span></p>
    <p><strong>说明：</strong><span id="explanation"></span></p>
  </div>
</div>
""",
            js_template="""
(function() {
  // 映射关系定义
  const aToB = {
    '0-1': ['0-1', '1-0'],
    // 更多映射
  };
  
  const bToA = {
    '0-1': '0-1',
    '1-0': '0-1',
    // 更多映射
  };
  
  // 清除所有高亮
  function clearHighlights() {
    document.querySelectorAll('.highlight').forEach(el => el.classList.remove('highlight'));
  }
  
  // 点击视图A，高亮视图B
  document.querySelectorAll('[data-edge]').forEach(edge => {
    edge.addEventListener('click', function() {
      clearHighlights();
      const key = this.getAttribute('data-edge');
      const bKeys = aToB[key];
      
      if (bKeys) {
        this.classList.add('highlight');
        bKeys.forEach(bKey => {
          const bElement = document.querySelector(`[data-matrix="${bKey}"]`);
          if (bElement) bElement.classList.add('highlight');
        });
        
        // 显示说明
        document.getElementById('highlight-info').style.display = 'block';
        document.getElementById('selected-info').textContent = `视图A: ${key}`;
        document.getElementById('explanation').textContent = `对应视图B的位置: ${bKeys.join(', ')}`;
      }
    });
  });
  
  // 点击视图B，高亮视图A
  document.querySelectorAll('[data-matrix]').forEach(cell => {
    cell.addEventListener('click', function() {
      clearHighlights();
      const key = this.getAttribute('data-matrix');
      const aKey = bToA[key];
      
      if (aKey) {
        this.classList.add('highlight');
        const aElement = document.querySelector(`[data-edge="${aKey}"]`);
        if (aElement) aElement.classList.add('highlight');
        
        // 显示说明
        document.getElementById('highlight-info').style.display = 'block';
        document.getElementById('selected-info').textContent = `视图B: ${key}`;
        document.getElementById('explanation').textContent = `对应视图A的位置: ${aKey}`;
      }
    });
  });
})();
""",
            css_template="""
.bidirectional-mapping {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.view-a, .view-b {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.edge, .matrix-cell {
  cursor: pointer;
  transition: all 0.3s ease;
}

.edge:hover, .matrix-cell:hover {
  stroke-width: 4px;
  background: #e9ecef;
}

.highlight-info {
  grid-column: 1 / -1;
  padding: 15px;
  background: #d1ecf1;
  border-radius: 8px;
  margin-top: 10px;
}
""",
            quality_checklist=[
                "✓ 实现了A→B的映射逻辑",
                "✓ 实现了B→A的映射逻辑",
                "✓ 有清除高亮的功能",
                "✓ 有实时说明显示",
                "✓ 映射关系准确无误",
            ]
        )
    
    @staticmethod
    def _create_three_phase_practice() -> InteractionTemplate:
        """三段式练习模板（参考N08 PageRank）"""
        return InteractionTemplate(
            name="三段式练习（我做-我们做-你做）",
            description="符合脚手架教学理论的渐进式练习结构",
            use_cases=["算法教学", "技能练习", "步骤学习"],
            html_template="""
<!-- 三段式练习结构 -->
<div class="three-phase-practice">
  <!-- 标签页切换 -->
  <div class="phase-tabs">
    <button class="phase-tab active" data-phase="i-do">我做（演示）</button>
    <button class="phase-tab" data-phase="we-do">我们做（引导）</button>
    <button class="phase-tab" data-phase="you-do">你做（独立）</button>
  </div>
  
  <!-- 我做：完整演示 -->
  <div class="phase-content active" data-phase="i-do">
    <h3>完整演示</h3>
    <div class="demo-steps">
      <!-- 步骤1, 2, 3... -->
    </div>
  </div>
  
  <!-- 我们做：引导练习 -->
  <div class="phase-content" data-phase="we-do">
    <h3>跟随练习</h3>
    <div class="guided-practice">
      <!-- 拖拽排序或填空 -->
      <div class="sortable-list">
        <div class="sortable-item" draggable="true" data-id="1">步骤1</div>
        <div class="sortable-item" draggable="true" data-id="2">步骤2</div>
      </div>
      <button class="check-order-btn">检查顺序</button>
      <div class="feedback-placeholder"></div>
    </div>
  </div>
  
  <!-- 你做：独立任务 -->
  <div class="phase-content" data-phase="you-do">
    <h3>独立完成</h3>
    <div class="independent-task">
      <!-- 任务描述 -->
      <textarea class="task-input" placeholder="输入你的答案..."></textarea>
      <button class="submit-task-btn">提交任务</button>
      <div class="feedback-placeholder"></div>
    </div>
  </div>
</div>
""",
            js_template="""
(function() {
  // 标签页切换
  const tabs = document.querySelectorAll('.phase-tab');
  const contents = document.querySelectorAll('.phase-content');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const phase = this.getAttribute('data-phase');
      
      // 切换标签激活状态
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      // 切换内容显示
      contents.forEach(c => {
        c.classList.toggle('active', c.getAttribute('data-phase') === phase);
      });
    });
  });
  
  // 拖拽排序逻辑（我们做环节）
  let draggedElement = null;
  const sortableItems = document.querySelectorAll('.sortable-item');
  
  sortableItems.forEach(item => {
    item.addEventListener('dragstart', function(e) {
      draggedElement = this;
      this.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    
    item.addEventListener('dragend', function() {
      this.classList.remove('dragging');
    });
    
    item.addEventListener('dragover', function(e) {
      e.preventDefault();
      const afterElement = getDragAfterElement(this.parentElement, e.clientY);
      const container = this.parentElement;
      if (afterElement == null) {
        container.appendChild(draggedElement);
      } else {
        container.insertBefore(draggedElement, afterElement);
      }
    });
  });
  
  function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.sortable-item:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }
  
  // 检查顺序
  const checkBtn = document.querySelector('.check-order-btn');
  if (checkBtn) {
    checkBtn.addEventListener('click', function() {
      const items = document.querySelectorAll('.sortable-item');
      const order = Array.from(items).map(item => item.getAttribute('data-id'));
      const correctOrder = ['1', '2', '3']; // 根据实际情况设置
      
      const feedback = document.querySelector('.phase-content[data-phase="we-do"] .feedback-placeholder');
      if (JSON.stringify(order) === JSON.stringify(correctOrder)) {
        feedback.innerHTML = '<div class="feedback-success">✓ 正确！步骤顺序完全正确。</div>';
        feedback.className = 'feedback-placeholder feedback-success';
      } else {
        feedback.innerHTML = '<div class="feedback-error">✗ 顺序不正确，请重新排列。</div>';
        feedback.className = 'feedback-placeholder feedback-error';
      }
    });
  }
  
  // 提交独立任务
  const submitBtn = document.querySelector('.submit-task-btn');
  if (submitBtn) {
    submitBtn.addEventListener('click', function() {
      const input = document.querySelector('.task-input');
      const feedback = document.querySelector('.phase-content[data-phase="you-do"] .feedback-placeholder');
      
      if (input.value.trim()) {
        feedback.innerHTML = '<div class="feedback-success">✓ 已提交！继续保持这种思考方式。</div>';
        feedback.className = 'feedback-placeholder feedback-success';
      } else {
        feedback.innerHTML = '<div class="feedback-error">请输入你的答案</div>';
        feedback.className = 'feedback-placeholder feedback-error';
      }
    });
  }
})();
""",
            css_template="""
.three-phase-practice {
  background: white;
  border-radius: 12px;
  padding: 20px;
}

.phase-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e9ecef;
}

.phase-tab {
  padding: 12px 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-weight: 600;
  color: #6c757d;
  transition: all 0.3s ease;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
}

.phase-tab.active {
  color: #667eea;
  border-bottom-color: #667eea;
}

.phase-content {
  display: none;
  animation: fadeIn 0.5s ease;
}

.phase-content.active {
  display: block;
}

.sortable-list {
  min-height: 200px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 15px;
}

.sortable-item {
  padding: 15px;
  background: white;
  border-radius: 8px;
  margin-bottom: 10px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}

.sortable-item.dragging {
  opacity: 0.5;
}

.task-input {
  width: 100%;
  min-height: 150px;
  padding: 15px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-family: inherit;
  resize: vertical;
  margin-bottom: 15px;
}
""",
            quality_checklist=[
                "✓ 实现了三个阶段的标签页切换",
                "✓ '我做'环节有完整演示",
                "✓ '我们做'环节有可拖拽排序",
                "✓ '你做'环节有独立任务输入",
                "✓ 每个环节都有即时反馈",
            ]
        )
    
    @staticmethod
    def _create_comparison_contrast() -> InteractionTemplate:
        """对比式设计模板（参考N09代码质量）"""
        return InteractionTemplate(
            name="对比式设计",
            description="左右并列展示正反例、好坏对比",
            use_cases=["正反例教学", "对比学习", "质量评估"],
            html_template="""
<!-- 对比式设计结构 -->
<div class="comparison-container">
  <div class="comparison-grid">
    <div class="comparison-column negative">
      <h4>❌ 不好的例子</h4>
      <div class="example-content">
        <!-- 内容 -->
      </div>
      <div class="issue-tags">
        <span class="tag danger">问题1</span>
        <span class="tag danger">问题2</span>
      </div>
    </div>
    
    <div class="comparison-column positive">
      <h4>✅ 好的例子</h4>
      <div class="example-content">
        <!-- 内容 -->
      </div>
      <div class="improvement-tags">
        <span class="tag success">改进1</span>
        <span class="tag success">改进2</span>
      </div>
    </div>
  </div>
  
  <div class="comparison-explanation">
    <h5>关键区别：</h5>
    <ul>
      <li>区别点1</li>
      <li>区别点2</li>
    </ul>
  </div>
</div>
""",
            js_template="""
(function() {
  // 高亮对比功能
  const columns = document.querySelectorAll('.comparison-column');
  
  columns.forEach(column => {
    column.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.02)';
      this.style.zIndex = '10';
    });
    
    column.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
      this.style.zIndex = '1';
    });
  });
  
  // 标签点击展开详细说明
  document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', function() {
      const detail = this.getAttribute('data-detail');
      if (detail) {
        alert(detail); // 实际应用中可用模态框
      }
    });
  });
})();
""",
            css_template="""
.comparison-container {
  margin: 20px 0;
}

.comparison-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.comparison-column {
  padding: 20px;
  border-radius: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.comparison-column.negative {
  background: #fff5f5;
  border: 2px solid #f5c6cb;
}

.comparison-column.positive {
  background: #f0f8f5;
  border: 2px solid #c3e6cb;
}

.example-content {
  margin: 15px 0;
  padding: 15px;
  background: white;
  border-radius: 8px;
}

.issue-tags, .improvement-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 15px;
}

.comparison-explanation {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.comparison-explanation ul {
  list-style-position: inside;
  margin-top: 10px;
}
""",
            quality_checklist=[
                "✓ 实现了左右并列对比布局",
                "✓ 负面例子有明确的问题标签",
                "✓ 正面例子有明确的改进标签",
                "✓ 有关键区别的文字说明",
                "✓ 鼠标悬停有视觉反馈",
            ]
        )
    
    @staticmethod
    def _create_drag_sort() -> InteractionTemplate:
        """拖拽排序模板"""
        return InteractionTemplate(
            name="拖拽排序",
            description="完整的HTML5拖拽排序实现",
            use_cases=["步骤排序", "优先级排列", "匹配练习"],
            html_template="""
<!-- 拖拽排序结构 -->
<div class="drag-sort-container">
  <h4>拖拽排列正确顺序</h4>
  <div class="sortable-list" id="sortable-list">
    <div class="sortable-item" draggable="true" data-id="1" data-correct="1">
      项目1
    </div>
    <div class="sortable-item" draggable="true" data-id="2" data-correct="2">
      项目2
    </div>
    <div class="sortable-item" draggable="true" data-id="3" data-correct="3">
      项目3
    </div>
  </div>
  <div class="sort-controls">
    <button class="btn-primary check-order-btn">检查顺序</button>
    <button class="btn-secondary reset-order-btn">重置</button>
  </div>
  <div class="feedback-placeholder"></div>
</div>
""",
            js_template="""
(function() {
  const container = document.getElementById('sortable-list');
  if (!container) return;
  
  let draggedElement = null;
  const initialOrder = Array.from(container.children).map(child => child.cloneNode(true));
  
  // 拖拽开始
  container.addEventListener('dragstart', function(e) {
    if (e.target.classList.contains('sortable-item')) {
      draggedElement = e.target;
      draggedElement.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    }
  });
  
  // 拖拽结束
  container.addEventListener('dragend', function(e) {
    if (e.target.classList.contains('sortable-item')) {
      e.target.classList.remove('dragging');
    }
  });
  
  // 拖拽经过
  container.addEventListener('dragover', function(e) {
    e.preventDefault();
    const afterElement = getDragAfterElement(container, e.clientY);
    if (draggedElement) {
      if (afterElement == null) {
        container.appendChild(draggedElement);
      } else {
        container.insertBefore(draggedElement, afterElement);
      }
    }
  });
  
  function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.sortable-item:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }
  
  // 检查顺序
  const checkBtn = document.querySelector('.check-order-btn');
  const feedback = document.querySelector('.drag-sort-container .feedback-placeholder');
  
  if (checkBtn && feedback) {
    checkBtn.addEventListener('click', function() {
      const items = container.querySelectorAll('.sortable-item');
      let correct = true;
      
      items.forEach((item, index) => {
        const correctPos = parseInt(item.getAttribute('data-correct'));
        if (correctPos !== index + 1) {
          correct = false;
        }
      });
      
      if (correct) {
        feedback.innerHTML = '<div class="feedback-success">✓ 完全正确！顺序排列正确。</div>';
        feedback.className = 'feedback-placeholder feedback-success';
      } else {
        feedback.innerHTML = '<div class="feedback-error">✗ 顺序不正确，请重新排列。提示：请仔细阅读每个项目的逻辑关系。</div>';
        feedback.className = 'feedback-placeholder feedback-error';
      }
    });
  }
  
  // 重置顺序
  const resetBtn = document.querySelector('.reset-order-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      container.innerHTML = '';
      initialOrder.forEach(item => {
        container.appendChild(item.cloneNode(true));
      });
      if (feedback) {
        feedback.innerHTML = '';
        feedback.className = 'feedback-placeholder';
      }
    });
  }
})();
""",
            css_template="""
.drag-sort-container {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
}

.sortable-list {
  min-height: 200px;
  padding: 15px;
  background: white;
  border-radius: 8px;
  margin-bottom: 15px;
}

.sortable-item {
  padding: 15px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
  margin-bottom: 10px;
  cursor: move;
  user-select: none;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.sortable-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.sortable-item.dragging {
  opacity: 0.5;
  transform: rotate(5deg);
}

.sort-controls {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}
""",
            quality_checklist=[
                "✓ 实现了完整的拖拽事件监听",
                "✓ 拖拽时有视觉反馈",
                "✓ 有检查顺序功能",
                "✓ 有重置功能",
                "✓ 答案验证准确",
            ]
        )
    
    @staticmethod
    def _create_step_navigator() -> InteractionTemplate:
        """步骤导航器模板"""
        return InteractionTemplate(
            name="步骤导航器",
            description="分步骤呈现内容，支持前进后退",
            use_cases=["流程讲解", "算法演示", "分步教学"],
            html_template="""
<!-- 步骤导航器结构 -->
<div class="step-navigator">
  <div class="step-indicator">
    <div class="step-dot active" data-step="1">1</div>
    <div class="step-dot" data-step="2">2</div>
    <div class="step-dot" data-step="3">3</div>
  </div>
  
  <div class="step-content-container">
    <div class="step-content active" data-step="1">
      <h3>步骤 1</h3>
      <p>第一步的内容...</p>
    </div>
    
    <div class="step-content" data-step="2">
      <h3>步骤 2</h3>
      <p>第二步的内容...</p>
    </div>
    
    <div class="step-content" data-step="3">
      <h3>步骤 3</h3>
      <p>第三步的内容...</p>
    </div>
  </div>
  
  <div class="step-controls">
    <button class="btn-secondary" id="prevStep">上一步</button>
    <button class="btn-primary" id="nextStep">下一步</button>
  </div>
</div>
""",
            js_template="""
(function() {
  let currentStep = 1;
  const totalSteps = 3; // 根据实际步骤数调整
  
  const prevBtn = document.getElementById('prevStep');
  const nextBtn = document.getElementById('nextStep');
  const stepDots = document.querySelectorAll('.step-dot');
  const stepContents = document.querySelectorAll('.step-content');
  
  function updateStep(step) {
    currentStep = step;
    
    // 更新指示器
    stepDots.forEach(dot => {
      const dotStep = parseInt(dot.getAttribute('data-step'));
      dot.classList.toggle('active', dotStep === currentStep);
      dot.classList.toggle('completed', dotStep < currentStep);
    });
    
    // 更新内容
    stepContents.forEach(content => {
      const contentStep = parseInt(content.getAttribute('data-step'));
      content.classList.toggle('active', contentStep === currentStep);
    });
    
    // 更新按钮状态
    if (prevBtn) prevBtn.disabled = (currentStep === 1);
    if (nextBtn) {
      nextBtn.disabled = (currentStep === totalSteps);
      nextBtn.textContent = (currentStep === totalSteps) ? '完成' : '下一步';
    }
  }
  
  // 按钮事件
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      if (currentStep > 1) {
        updateStep(currentStep - 1);
      }
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      if (currentStep < totalSteps) {
        updateStep(currentStep + 1);
      } else {
        alert('已完成所有步骤！');
      }
    });
  }
  
  // 点击指示器跳转
  stepDots.forEach(dot => {
    dot.addEventListener('click', function() {
      const step = parseInt(this.getAttribute('data-step'));
      updateStep(step);
    });
  });
  
  // 初始化
  updateStep(1);
})();
""",
            css_template="""
.step-navigator {
  padding: 30px;
  background: white;
  border-radius: 12px;
}

.step-indicator {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-bottom: 30px;
  position: relative;
}

.step-indicator::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 20%;
  right: 20%;
  height: 2px;
  background: #e9ecef;
  z-index: 0;
}

.step-dot {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1;
  position: relative;
}

.step-dot.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: scale(1.2);
}

.step-dot.completed {
  background: #28a745;
  color: white;
}

.step-content {
  display: none;
  animation: fadeIn 0.5s ease;
}

.step-content.active {
  display: block;
}

.step-controls {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}
""",
            quality_checklist=[
                "✓ 实现了步骤指示器",
                "✓ 实现了前进后退功能",
                "✓ 点击指示器可跳转",
                "✓ 按钮状态动态更新",
                "✓ 步骤切换有动画效果",
            ]
        )
    
    @staticmethod
    def _create_multi_view_sync() -> InteractionTemplate:
        """多视图联动模板（参考N05中心性对比）"""
        return InteractionTemplate(
            name="多视图联动",
            description="多个视图（按钮、表格、图）联动高亮",
            use_cases=["数据可视化", "多维度对比", "关联展示"],
            html_template="""
<!-- 多视图联动结构 -->
<div class="multi-view-sync">
  <!-- 控制按钮 -->
  <div class="view-controls">
    <button class="view-btn active" data-view="view1">视图1</button>
    <button class="view-btn" data-view="view2">视图2</button>
    <button class="view-btn" data-view="view3">视图3</button>
  </div>
  
  <!-- 数据表格 -->
  <table class="data-table">
    <thead>
      <tr>
        <th>项目</th>
        <th>视图1</th>
        <th>视图2</th>
        <th>视图3</th>
      </tr>
    </thead>
    <tbody>
      <tr data-id="item1">
        <td>项目1</td>
        <td data-view="view1">数据A</td>
        <td data-view="view2">数据B</td>
        <td data-view="view3">数据C</td>
      </tr>
    </tbody>
  </table>
  
  <!-- 可视化图表 -->
  <div class="visualization">
    <div class="chart-item" data-id="item1">图表项1</div>
    <!-- 更多图表项 -->
  </div>
</div>
""",
            js_template="""
(function() {
  let currentView = 'view1';
  
  // 按钮切换
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      currentView = this.getAttribute('data-view');
      
      // 更新按钮状态
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // 高亮对应列
      document.querySelectorAll('td').forEach(cell => cell.classList.remove('highlight'));
      document.querySelectorAll(`td[data-view="${currentView}"]`).forEach(cell => {
        cell.classList.add('highlight');
      });
    });
  });
  
  // 行点击联动图表
  document.querySelectorAll('tr[data-id]').forEach(row => {
    row.addEventListener('click', function() {
      const id = this.getAttribute('data-id');
      
      // 高亮行
      document.querySelectorAll('tr').forEach(r => r.classList.remove('highlight'));
      this.classList.add('highlight');
      
      // 高亮对应图表项
      document.querySelectorAll('.chart-item').forEach(item => item.classList.remove('highlight'));
      const chartItem = document.querySelector(`.chart-item[data-id="${id}"]`);
      if (chartItem) chartItem.classList.add('highlight');
    });
  });
  
  // 图表项点击联动表格
  document.querySelectorAll('.chart-item').forEach(item => {
    item.addEventListener('click', function() {
      const id = this.getAttribute('data-id');
      
      // 高亮图表项
      document.querySelectorAll('.chart-item').forEach(i => i.classList.remove('highlight'));
      this.classList.add('highlight');
      
      // 高亮对应行
      document.querySelectorAll('tr').forEach(r => r.classList.remove('highlight'));
      const row = document.querySelector(`tr[data-id="${id}"]`);
      if (row) {
        row.classList.add('highlight');
        row.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
})();
""",
            css_template="""
.multi-view-sync {
  padding: 20px;
}

.view-controls {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.view-btn {
  padding: 10px 20px;
  border: 2px solid #e9ecef;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.view-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: transparent;
}

.data-table {
  width: 100%;
  margin-bottom: 20px;
}

.data-table tr {
  cursor: pointer;
  transition: all 0.3s ease;
}

.data-table tr:hover {
  background: #f8f9fa;
}

.visualization {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
}

.chart-item {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.chart-item:hover {
  background: #e9ecef;
  transform: translateY(-5px);
}
""",
            quality_checklist=[
                "✓ 实现了按钮切换功能",
                "✓ 实现了表格列高亮",
                "✓ 实现了行点击联动图表",
                "✓ 实现了图表点击联动表格",
                "✓ 滚动自动定位到高亮元素",
            ]
        )
    
    def get_prompt_enhancement(self, node_type: str, knowledge_type: str) -> str:
        """根据节点类型和知识类型，获取提示词增强内容"""
        templates = self.get_templates_for_node_type(node_type)
        
        if not templates:
            return ""
        
        enhancement = f"\n\n【针对{node_type}节点的交互增强要求】\n"
        enhancement += f"当前节点类型为 {node_type}，知识类型为 {knowledge_type}。\n"
        enhancement += "根据质量评价报告中的A级节点标准，你必须实现以下交互模式之一：\n\n"
        
        for template in templates:
            enhancement += f"### 模式：{template.name}\n"
            enhancement += f"{template.description}\n"
            enhancement += f"**适用场景**：{', '.join(template.use_cases)}\n"
            enhancement += f"**质量检查清单**：\n"
            for item in template.quality_checklist:
                enhancement += f"  {item}\n"
            enhancement += "\n"
        
        enhancement += "**强制要求**：\n"
        enhancement += "- 必须至少实现上述一种交互模式的完整功能\n"
        enhancement += "- 不允许只输出HTML结构而不实现JavaScript逻辑\n"
        enhancement += "- 所有交互必须有即时反馈\n"
        enhancement += "- 代码必须包含错误处理\n"
        
        return enhancement


# 创建全局实例
interaction_library = InteractionTemplateLibrary()


__all__ = ["InteractionTemplate", "InteractionTemplateLibrary", "interaction_library"]
