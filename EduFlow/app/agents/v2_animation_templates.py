"""
可靠的 SVG+JS 动画模板库

提供经过测试的代码片段，LLM 在此基础上组合和定制，而非从零生成。
每个模板都有明确的接口和替换点（用 {{placeholder}} 标记）。

使用方式：
  在 CORE_SYSTEM 提示词中注入适用的模板代码，让 LLM 在此基础上修改。
"""

from typing import Dict, List


# ─── 模板1：Slider联动SVG重绘（最常用的动画模式） ────────────────
TEMPLATE_SLIDER_SVG = '''
<!-- 模板：Slider 联动 SVG -->
<div class="card" style="margin-bottom:16px;">
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
    <label style="color:var(--muted);font-size:13px;min-width:80px;">{{PARAM_LABEL}}</label>
    <input type="range" id="{{PREFIX}}_slider_{{PARAM_ID}}"
           min="{{MIN}}" max="{{MAX}}" value="{{DEFAULT}}" step="{{STEP}}"
           oninput="{{PREFIX}}_onSliderChange()"
           style="flex:1;accent-color:var(--primary);">
    <span id="{{PREFIX}}_val_{{PARAM_ID}}" style="color:var(--primary);font-weight:600;min-width:40px;">{{DEFAULT}}</span>
  </div>
</div>

<div class="svg-wrap">
  <svg id="{{PREFIX}}_svg" width="100%" viewBox="0 0 {{SVG_W}} {{SVG_H}}"
       style="background:#1a1f2a;border-radius:8px;">
  </svg>
</div>

<div class="observe-hint">{{OBSERVE_HINT}}</div>

<script>
(function() {
  var PADDING = 40;
  var W = {{SVG_W}}, H = {{SVG_H}};
  var plotW = W - 2 * PADDING, plotH = H - 2 * PADDING;

  function getParam() {
    return parseFloat(document.getElementById('{{PREFIX}}_slider_{{PARAM_ID}}').value);
  }

  function computeData(paramVal) {
    // === LLM 替换此函数体 ===
    var data = [];
    for (var i = 0; i < 50; i++) {
      var x = i / 49;
      var y = Math.sin(x * Math.PI * paramVal);  // 示例计算
      data.push({x: x, y: y});
    }
    return data;
  }

  function render(data) {
    var svg = document.getElementById('{{PREFIX}}_svg');
    if (!svg) return;
    svg.innerHTML = '';

    // 计算数据范围
    var xMin = Math.min.apply(null, data.map(function(d){return d.x;}));
    var xMax = Math.max.apply(null, data.map(function(d){return d.x;}));
    var yMin = Math.min.apply(null, data.map(function(d){return d.y;}));
    var yMax = Math.max.apply(null, data.map(function(d){return d.y;}));
    var xRange = xMax - xMin || 1;
    var yRange = yMax - yMin || 1;

    // 坐标转换函数
    function sx(v) { return PADDING + (v - xMin) / xRange * plotW; }
    function sy(v) { return PADDING + plotH - (v - yMin) / yRange * plotH; }

    // 绘制网格线
    var grid = '';
    for (var i = 0; i <= 4; i++) {
      var gx = PADDING + i * plotW / 4;
      var gy = PADDING + i * plotH / 4;
      grid += '<line x1="'+gx+'" y1="'+PADDING+'" x2="'+gx+'" y2="'+(PADDING+plotH)+'" stroke="#30363d" stroke-width="0.5"/>';
      grid += '<line x1="'+PADDING+'" y1="'+gy+'" x2="'+(PADDING+plotW)+'" y2="'+gy+'" stroke="#30363d" stroke-width="0.5"/>';
    }
    svg.innerHTML += grid;

    // 绘制坐标轴
    svg.innerHTML += '<line x1="'+PADDING+'" y1="'+(PADDING+plotH)+'" x2="'+(PADDING+plotW)+'" y2="'+(PADDING+plotH)+'" stroke="#8b949e" stroke-width="1"/>';
    svg.innerHTML += '<line x1="'+PADDING+'" y1="'+PADDING+'" x2="'+PADDING+'" y2="'+(PADDING+plotH)+'" stroke="#8b949e" stroke-width="1"/>';

    // 绘制数据曲线
    if (data.length > 1) {
      var path = 'M';
      for (var i = 0; i < data.length; i++) {
        var px = Math.round(sx(data[i].x));
        var py = Math.round(sy(data[i].y));
        path += (i === 0 ? '' : ' L') + px + ' ' + py;
      }
      svg.innerHTML += '<path d="'+path+'" fill="none" stroke="#4fc3f7" stroke-width="2"/>';
    }

    // 轴标签
    svg.innerHTML += '<text x="'+(W/2)+'" y="'+(H-5)+'" text-anchor="middle" fill="#8b949e" font-size="11">x</text>';
    svg.innerHTML += '<text x="12" y="'+(H/2)+'" text-anchor="middle" fill="#8b949e" font-size="11" transform="rotate(-90,12,'+(H/2)+')">y</text>';
  }

  window.{{PREFIX}}_onSliderChange = function() {
    var val = getParam();
    document.getElementById('{{PREFIX}}_val_{{PARAM_ID}}').textContent = val.toFixed({{DECIMALS}});
    var data = computeData(val);
    render(data);
  };

  // 初始渲染
  window.{{PREFIX}}_onSliderChange();
})();
</script>
'''


# ─── 模板2：按钮切换多个预计算状态 ──────────────────────────────
TEMPLATE_BUTTON_SWITCH = '''
<!-- 模板：按钮切换状态 -->
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
  {{BUTTONS_HTML}}
</div>

<div class="svg-wrap">
  <svg id="{{PREFIX}}_svg" width="100%" viewBox="0 0 {{SVG_W}} {{SVG_H}}"
       style="background:#1a1f2a;border-radius:8px;">
  </svg>
</div>

<div id="{{PREFIX}}_desc" class="card" style="margin-top:12px;">
  <p style="color:var(--muted);font-size:14px;">{{DEFAULT_DESC}}</p>
</div>

<script>
(function() {
  var PADDING = 40;
  var W = {{SVG_W}}, H = {{SVG_H}};
  var plotW = W - 2 * PADDING, plotH = H - 2 * PADDING;
  var currentCase = '{{DEFAULT_CASE}}';

  var CASES = {
    // === LLM 替换此处 ===
    // 每个 case: {data: [...], color: '#hex', desc: '描述'}
  };

  function render(caseName) {
    var svg = document.getElementById('{{PREFIX}}_svg');
    var desc = document.getElementById('{{PREFIX}}_desc');
    if (!svg || !CASES[caseName]) return;
    currentCase = caseName;

    var caseData = CASES[caseName];
    desc.innerHTML = '<p style="color:var(--muted);font-size:14px;">' + caseData.desc + '</p>';

    // 更新按钮状态
    document.querySelectorAll('.{{PREFIX}}_btn').forEach(function(btn) {
      btn.style.background = btn.dataset.case === caseName ? 'var(--primary)' : '#21262d';
      btn.style.color = btn.dataset.case === caseName ? '#0d1117' : 'var(--text)';
    });

    // 渲染SVG（LLM根据具体需求实现）
    svg.innerHTML = '';
    // ... 绘制逻辑
  }

  window.{{PREFIX}}_switchCase = function(caseName) {
    render(caseName);
  };

  // 初始渲染
  render('{{DEFAULT_CASE}}');
})();
</script>
'''


# ─── 模板3：双面板联动（hover高亮对应点） ─────────────────────────
TEMPLATE_DUAL_PANEL = '''
<!-- 模板：双面板联动 -->
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
  <div>
    <h4 style="color:var(--muted);font-size:12px;margin-bottom:8px;">{{LEFT_TITLE}}</h4>
    <div class="svg-wrap">
      <svg id="{{PREFIX}}_left" width="100%" viewBox="0 0 {{SVG_W}} {{SVG_H}}"
           style="background:#1a1f2a;border-radius:8px;"></svg>
    </div>
  </div>
  <div>
    <h4 style="color:var(--muted);font-size:12px;margin-bottom:8px;">{{RIGHT_TITLE}}</h4>
    <div class="svg-wrap">
      <svg id="{{PREFIX}}_right" width="100%" viewBox="0 0 {{SVG_W}} {{SVG_H}}"
           style="background:#1a1f2a;border-radius:8px;"></svg>
    </div>
  </div>
</div>

<script>
(function() {
  var PADDING = 40;
  var W = {{SVG_W}}, H = {{SVG_H}};

  // === LLM 替换：生成左右两侧数据 ===
  var leftData = [];   // [{x, y, id}]
  var rightData = [];  // [{x, y, id}]

  function renderPanel(svgId, data, highlightId) {
    var svg = document.getElementById(svgId);
    if (!svg) return;
    svg.innerHTML = '';

    // 计算范围和绘制（同模板1的坐标系逻辑）
    // ...

    data.forEach(function(pt) {
      var isHighlight = pt.id === highlightId;
      var circle = '<circle cx="'+pt.sx+'" cy="'+pt.sy+'" r="'+(isHighlight?6:3)+'" '
        + 'fill="'+(isHighlight?'#d29922':'#4fc3f7')+'" '
        + 'data-id="'+pt.id+'" style="cursor:pointer;" '
        + 'onmouseover="{{PREFIX}}_highlight(\''+pt.id+'\')" '
        + 'onmouseout="{{PREFIX}}_highlight(null)"/>';
      svg.innerHTML += circle;
    });
  }

  window.{{PREFIX}}_highlight = function(id) {
    renderPanel('{{PREFIX}}_left', leftData, id);
    renderPanel('{{PREFIX}}_right', rightData, id);
  };

  // 初始渲染
  renderPanel('{{PREFIX}}_left', leftData, null);
  renderPanel('{{PREFIX}}_right', rightData, null);
})();
</script>
'''


# ─── 模板4：静态信息卡片（无JS） ────────────────────────────────
TEMPLATE_STATIC_CARDS = '''
<!-- 模板：静态信息卡片 -->
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px;">
  {{CARDS_HTML}}
</div>
'''

TEMPLATE_STATIC_CARD_ITEM = '''
<div class="card" style="border-left:3px solid {{BORDER_COLOR}};">
  <h4 style="color:{{TITLE_COLOR}};font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">{{TITLE}}</h4>
  <p style="color:var(--text);font-size:14px;line-height:1.6;">{{CONTENT}}</p>
  {{FORMULA_BLOCK}}
</div>
'''


# ─── 模板5：点击揭示答案（常用于归纳类算子） ─────────────────────
TEMPLATE_REVEAL_ANSWER = '''
<!-- 模板：点击揭示 -->
<div id="{{PREFIX}}_question" class="card card-pred">
  <p style="font-size:16px;font-weight:500;margin-bottom:12px;">{{QUESTION}}</p>
  {{OPTIONS_HTML}}
  <button class="btn btn-primary" onclick="{{PREFIX}}_reveal()" style="margin-top:12px;">
    揭示答案
  </button>
</div>

<div id="{{PREFIX}}_answer" style="display:none;">
  <div class="card" style="border-left:3px solid var(--success);background:#1a2a1a;">
    <h4 style="color:var(--success);margin-bottom:8px;">{{ANSWER_TITLE}}</h4>
    <p style="color:var(--text);line-height:1.6;">{{ANSWER_CONTENT}}</p>
    {{ANSWER_FORMULA}}
  </div>
</div>

<script>
(function() {
  window.{{PREFIX}}_reveal = function() {
    document.getElementById('{{PREFIX}}_question').style.display = 'none';
    document.getElementById('{{PREFIX}}_answer').style.display = 'block';
  };
})();
</script>
'''


# ─── 模板6：可靠的散点图渲染函数 ─────────────────────────────────
TEMPLATE_SCATTER_RENDER = '''
function {{PREFIX}}_renderScatter(svgId, points, options) {
  /*
   * 通用散点图渲染函数
   * points: [{x, y, label?, color?}]
   * options: {xLabel, yLabel, title?, colorDefault?}
   */
  var svg = document.getElementById(svgId);
  if (!svg || !points || points.length === 0) return;
  svg.innerHTML = '';

  var P = 45, W = svg.viewBox.baseVal.width, H = svg.viewBox.baseVal.height;
  var pW = W - 2*P, pH = H - 2*P;

  var xArr = points.map(function(p){return p.x;});
  var yArr = points.map(function(p){return p.y;});
  var xMin = Math.min.apply(null, xArr), xMax = Math.max.apply(null, xArr);
  var yMin = Math.min.apply(null, yArr), yMax = Math.max.apply(null, yArr);
  var xR = xMax - xMin || 1, yR = yMax - yMin || 1;
  // 添加 10% padding
  xMin -= xR * 0.05; xMax += xR * 0.05; xR = xMax - xMin;
  yMin -= yR * 0.05; yMax += yR * 0.05; yR = yMax - yMin;

  function sx(v){return Math.round(P + (v-xMin)/xR * pW);}
  function sy(v){return Math.round(P + pH - (v-yMin)/yR * pH);}

  // 网格
  var html = '';
  for(var i=0;i<=4;i++){
    var gx=P+i*pW/4, gy=P+i*pH/4;
    html+='<line x1="'+gx+'" y1="'+P+'" x2="'+gx+'" y2="'+(P+pH)+'" stroke="#30363d" stroke-width="0.5"/>';
    html+='<line x1="'+P+'" y1="'+gy+'" x2="'+(P+pW)+'" y2="'+gy+'" stroke="#30363d" stroke-width="0.5"/>';
    // 刻度标签
    var xV=(xMin+i*xR/4).toFixed(1), yV=(yMax-i*yR/4).toFixed(1);
    html+='<text x="'+gx+'" y="'+(P+pH+14)+'" text-anchor="middle" fill="#8b949e" font-size="10">'+xV+'</text>';
    html+='<text x="'+(P-6)+'" y="'+(gy+4)+'" text-anchor="end" fill="#8b949e" font-size="10">'+yV+'</text>';
  }
  // 轴
  html+='<line x1="'+P+'" y1="'+(P+pH)+'" x2="'+(P+pW)+'" y2="'+(P+pH)+'" stroke="#8b949e"/>';
  html+='<line x1="'+P+'" y1="'+P+'" x2="'+P+'" y2="'+(P+pH)+'" stroke="#8b949e"/>';
  // 轴标签
  if(options.xLabel) html+='<text x="'+(W/2)+'" y="'+(H-4)+'" text-anchor="middle" fill="#8b949e" font-size="11">'+options.xLabel+'</text>';
  if(options.yLabel) html+='<text x="10" y="'+(H/2)+'" text-anchor="middle" fill="#8b949e" font-size="11" transform="rotate(-90,10,'+(H/2)+')">'+options.yLabel+'</text>';

  // 数据点
  var defaultColor = options.colorDefault || '#4fc3f7';
  points.forEach(function(pt){
    var cx=sx(pt.x), cy=sy(pt.y);
    var c = pt.color || defaultColor;
    html+='<circle cx="'+cx+'" cy="'+cy+'" r="4" fill="'+c+'" opacity="0.8"/>';
  });

  svg.innerHTML = html;
}
'''


# ─── 模板7：可靠的折线图渲染函数 ─────────────────────────────────
TEMPLATE_LINE_RENDER = '''
function {{PREFIX}}_renderLine(svgId, series, options) {
  /*
   * 通用折线图渲染函数
   * series: [{points:[{x,y}], color, label}]
   * options: {xLabel, yLabel, showLegend?}
   */
  var svg = document.getElementById(svgId);
  if (!svg || !series || series.length === 0) return;
  svg.innerHTML = '';

  var P = 45, W = svg.viewBox.baseVal.width, H = svg.viewBox.baseVal.height;
  var pW = W - 2*P, pH = H - 2*P;

  // 全局范围
  var allPts = [];
  series.forEach(function(s){allPts = allPts.concat(s.points);});
  if(allPts.length === 0) return;
  var xMin=Math.min.apply(null,allPts.map(function(p){return p.x;}));
  var xMax=Math.max.apply(null,allPts.map(function(p){return p.x;}));
  var yMin=Math.min.apply(null,allPts.map(function(p){return p.y;}));
  var yMax=Math.max.apply(null,allPts.map(function(p){return p.y;}));
  var xR=xMax-xMin||1, yR=yMax-yMin||1;
  yMin-=yR*0.05; yMax+=yR*0.05; yR=yMax-yMin;

  function sx(v){return Math.round(P+(v-xMin)/xR*pW);}
  function sy(v){return Math.round(P+pH-(v-yMin)/yR*pH);}

  var html = '';
  // 网格+轴（同scatter模板）
  for(var i=0;i<=4;i++){
    var gx=P+i*pW/4, gy=P+i*pH/4;
    html+='<line x1="'+gx+'" y1="'+P+'" x2="'+gx+'" y2="'+(P+pH)+'" stroke="#30363d" stroke-width="0.5"/>';
    html+='<line x1="'+P+'" y1="'+gy+'" x2="'+(P+pW)+'" y2="'+gy+'" stroke="#30363d" stroke-width="0.5"/>';
  }
  html+='<line x1="'+P+'" y1="'+(P+pH)+'" x2="'+(P+pW)+'" y2="'+(P+pH)+'" stroke="#8b949e"/>';
  html+='<line x1="'+P+'" y1="'+P+'" x2="'+P+'" y2="'+(P+pH)+'" stroke="#8b949e"/>';
  if(options.xLabel) html+='<text x="'+(W/2)+'" y="'+(H-4)+'" text-anchor="middle" fill="#8b949e" font-size="11">'+options.xLabel+'</text>';
  if(options.yLabel) html+='<text x="10" y="'+(H/2)+'" text-anchor="middle" fill="#8b949e" font-size="11" transform="rotate(-90,10,'+(H/2)+')">'+options.yLabel+'</text>';

  // 绘制各系列
  series.forEach(function(s, idx){
    if(!s.points || s.points.length < 2) return;
    var path = 'M';
    s.points.forEach(function(pt, i){
      path += (i===0?'':' L') + sx(pt.x) + ' ' + sy(pt.y);
    });
    html+='<path d="'+path+'" fill="none" stroke="'+(s.color||'#4fc3f7')+'" stroke-width="2"/>';
  });

  // 图例
  if(options.showLegend && series.length > 1){
    series.forEach(function(s,i){
      var ly = P + 10 + i*18;
      html+='<rect x="'+(W-100)+'" y="'+(ly-5)+'" width="12" height="12" fill="'+(s.color||'#4fc3f7')+'" rx="2"/>';
      html+='<text x="'+(W-84)+'" y="'+(ly+5)+'" fill="#e6edf3" font-size="10">'+(s.label||'系列'+(i+1))+'</text>';
    });
  }

  svg.innerHTML = html;
}
'''


# ─── 模板选择器 ──────────────────────────────────────────────────

TEMPLATE_CATALOG: Dict[str, Dict[str, str]] = {
    "slider_svg": {
        "name": "Slider联动SVG曲线",
        "tier": "animated",
        "template": TEMPLATE_SLIDER_SVG,
        "use_when": "参数变化→曲线/散点变化的场景",
    },
    "button_switch": {
        "name": "按钮切换多状态",
        "tier": "interactive",
        "template": TEMPLATE_BUTTON_SWITCH,
        "use_when": "离散状态对比（正常/边界/极端情况切换）",
    },
    "dual_panel": {
        "name": "双面板hover联动",
        "tier": "interactive",
        "template": TEMPLATE_DUAL_PANEL,
        "use_when": "源/目标表征对比、高维/低维对比",
    },
    "static_cards": {
        "name": "静态信息卡片",
        "tier": "static",
        "template": TEMPLATE_STATIC_CARDS,
        "use_when": "概念列举、假设展示、公式解析",
    },
    "reveal_answer": {
        "name": "点击揭示答案",
        "tier": "interactive",
        "template": TEMPLATE_REVEAL_ANSWER,
        "use_when": "规律归纳后的验证环节",
    },
    "scatter_render": {
        "name": "通用散点图渲染函数",
        "tier": "animated",
        "template": TEMPLATE_SCATTER_RENDER,
        "use_when": "需要渲染散点图（可被多个section复用）",
    },
    "line_render": {
        "name": "通用折线图渲染函数",
        "tier": "animated",
        "template": TEMPLATE_LINE_RENDER,
        "use_when": "需要渲染折线图（可被多个section复用）",
    },
}


def get_templates_for_tier(tier: str) -> List[Dict[str, str]]:
    """返回适用于给定层级的模板列表"""
    return [
        {"name": v["name"], "template": v["template"], "use_when": v["use_when"]}
        for v in TEMPLATE_CATALOG.values()
        if v["tier"] == tier or v["tier"] == "animated" and tier == "animated"
    ]


def get_template_hint_for_prompt(tier: str, pattern: str = "") -> str:
    """
    生成注入到 LLM 提示词中的模板提示
    不是直接给完整模板代码（太长），而是给出关键代码模式
    """
    if tier == "static":
        return """## 代码模式（本section无需JS，只用HTML+CSS）
使用 .card 类和 grid 布局组织信息。
公式用 <div class="formula-block">...</div> 包裹。
"""

    if tier == "interactive":
        return """## 代码模式（轻量JS：切换/高亮）
```javascript
// 按钮切换模式
function PREFIX_switch(name) {
  document.querySelectorAll('.PREFIX_panel').forEach(p => p.style.display='none');
  document.getElementById('PREFIX_' + name).style.display = 'block';
  // 更新按钮active状态
}
// hover联动模式
function PREFIX_highlight(id) {
  document.querySelectorAll('[data-id]').forEach(el => {
    el.setAttribute('r', el.dataset.id === id ? '6' : '3');
    el.setAttribute('fill', el.dataset.id === id ? '#d29922' : '#4fc3f7');
  });
}
```
"""

    # tier == "animated"
    if "parameter" in pattern or "lab" in pattern:
        return """## 代码模式（Slider实时重绘）
关键结构：
```javascript
(function() {
  // 1. 常量
  var P=40, W=500, H=300, pW=W-2*P, pH=H-2*P;
  // 2. 读取参数
  function getParams() { return parseFloat(document.getElementById('PREFIX_slider').value); }
  // 3. 计算数据（必须用真实公式）
  function compute(param) { var data=[]; /*...*/ return data; }
  // 4. 渲染SVG（计算范围→网格→轴→数据）
  function render(data) {
    var svg = document.getElementById('PREFIX_svg');
    svg.innerHTML = '';
    var xs = data.map(d=>d.x), ys = data.map(d=>d.y);
    var xMin=Math.min(...xs), xMax=Math.max(...xs), xR=xMax-xMin||1;
    var yMin=Math.min(...ys), yMax=Math.max(...ys), yR=yMax-yMin||1;
    function sx(v){return Math.round(P+(v-xMin)/xR*pW);}
    function sy(v){return Math.round(P+pH-(v-yMin)/yR*pH);}
    // 绘制网格、轴、曲线...
  }
  // 5. 事件绑定
  window.PREFIX_update = function() {
    var p = getParams();
    document.getElementById('PREFIX_val').textContent = p.toFixed(2);
    render(compute(p));
  };
  // 6. 初始渲染（关键！）
  window.PREFIX_update();
})();
```
**关键约束**：
- compute() 必须用真实数学公式，不能用 Math.random()
- render() 必须先清空 svg.innerHTML='' 再重绘
- 末尾必须调用一次 update() 显示初始状态
"""

    return """## 代码模式（通用动画）
使用 IIFE 封装，确保：
1. 变量不泄露到全局
2. DOM操作前检查元素存在
3. 初始化时立即渲染默认状态
4. 除法前检查分母不为零
"""
