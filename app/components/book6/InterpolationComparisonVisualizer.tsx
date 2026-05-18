'use client';
import React, { useState, useMemo } from 'react';

type InterpolationType = 'previous' | 'next' | 'nearest' | 'linear' | 'cubic';

export default function InterpolationComparisonVisualizer() {
  const [interpType, setInterpType] = useState<InterpolationType>('linear');
  const [showFormula, setShowFormula] = useState(true);

  // 生成已知数据点
  const knownPoints = useMemo(() => {
    return [
      { x: 1, y: 0.3 },
      { x: 2, y: 0.8 },
      { x: 3, y: 0.4 },
      { x: 4, y: 0.9 },
      { x: 5, y: 0.6 },
      { x: 6, y: 0.2 },
    ];
  }, []);

  // 插值函数
  const interpolate = (x: number): number => {
    const n = knownPoints.length;
    
    // 找到x所在区间
    let i = 0;
    while (i < n - 1 && x > knownPoints[i + 1].x) {
      i++;
    }
    
    const p1 = knownPoints[i];
    const p2 = i < n - 1 ? knownPoints[i + 1] : p1;
    
    switch (interpType) {
      case 'previous':
        return p1.y;
      
      case 'next':
        return i < n - 1 ? p2.y : p1.y;
      
      case 'nearest':
        const mid = (p1.x + p2.x) / 2;
        return x < mid ? p1.y : p2.y;
      
      case 'linear':
        if (i >= n - 1) return p1.y;
        const t = (x - p1.x) / (p2.x - p1.x);
        return p1.y + t * (p2.y - p1.y);
      
      case 'cubic':
        // 简化的三次样条（使用抛物线近似）
        if (i >= n - 1) return p1.y;
        const p0 = i > 0 ? knownPoints[i - 1] : p1;
        const p3 = i < n - 2 ? knownPoints[i + 2] : p2;
        
        const t1 = (x - p1.x) / (p2.x - p1.x);
        const t2 = t1 * t1;
        const t3 = t2 * t1;
        
        // Catmull-Rom样条
        const m1 = (p2.y - p0.y) / 2;
        const m2 = (p3.y - p1.y) / 2;
        
        return (2*t3 - 3*t2 + 1) * p1.y +
               (t3 - 2*t2 + t1) * m1 +
               (-2*t3 + 3*t2) * p2.y +
               (t3 - t2) * m2;
      
      default:
        return p1.y;
    }
  };

  // 生成插值曲线
  const interpolatedCurve = useMemo(() => {
    const points: Array<{ x: number; y: number }> = [];
    const steps = 200;
    const xMin = knownPoints[0].x;
    const xMax = knownPoints[knownPoints.length - 1].x;
    
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (xMax - xMin) * i / steps;
      const y = interpolate(x);
      points.push({ x, y });
    }
    
    return points;
  }, [interpType, knownPoints]);

  const svgWidth = 600;
  const svgHeight = 400;
  const padding = { left: 60, right: 40, top: 40, bottom: 60 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  const xMin = 0;
  const xMax = 7;
  const yMin = 0;
  const yMax = 1;

  const scaleX = (x: number) => padding.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
  const scaleY = (y: number) => padding.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📈</span>
        <div>
          <h3 className="text-xl font-bold text-green-800">插值方法对比可视化器</h3>
          <p className="text-sm text-green-600">根据已知点推断未知点的值</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="mb-4">
          <label className="text-sm font-semibold text-slate-700 mb-2 block">选择插值方法</label>
          <div className="grid grid-cols-5 gap-2">
            {[
              { value: 'previous', label: '向前', color: 'blue' },
              { value: 'next', label: '向后', color: 'cyan' },
              { value: 'nearest', label: '最邻近', color: 'purple' },
              { value: 'linear', label: '线性', color: 'green' },
              { value: 'cubic', label: '三次样条', color: 'orange' },
            ].map(({ value, label, color }) => (
              <button
                key={value}
                onClick={() => setInterpType(value as InterpolationType)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                  interpType === value
                    ? `bg-${color}-500 text-white`
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={showFormula}
            onChange={(e) => setShowFormula(e.target.checked)}
          />
          <span className="font-semibold text-slate-700">显示公式</span>
        </label>
      </div>

      {/* 公式说明 */}
      {showFormula && (
        <div className="bg-white rounded-xl p-4 mb-4 border-2 border-green-200">
          <h4 className="font-bold text-green-800 mb-2">当前插值公式</h4>
          <div className="bg-green-50 rounded-lg p-3 font-mono text-sm">
            {interpType === 'previous' && <span>f(x) = y_i, x ∈ [x_i, x_(i+1))</span>}
            {interpType === 'next' && <span>f(x) = y_(i+1), x ∈ [x_i, x_(i+1))</span>}
            {interpType === 'nearest' && <span>f(x) = y_i if x {'<'} (x_i + x_(i+1))/2, else y_(i+1)</span>}
            {interpType === 'linear' && <span>f(x) = y_i + (x - x_i) × (y_(i+1) - y_i) / (x_(i+1) - x_i)</span>}
            {interpType === 'cubic' && <span>f(x) = 三次多项式（Catmull-Rom样条）</span>}
          </div>
        </div>
      )}

      {/* SVG图表 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <svg width={svgWidth} height={svgHeight}>
          {/* 网格 */}
          {[...Array(8)].map((_, i) => (
            <line
              key={`vgrid-${i}`}
              x1={scaleX(i)}
              y1={padding.top}
              x2={scaleX(i)}
              y2={padding.top + plotHeight}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          ))}
          {[...Array(11)].map((_, i) => (
            <line
              key={`hgrid-${i}`}
              x1={padding.left}
              y1={scaleY(i * 0.1)}
              x2={padding.left + plotWidth}
              y2={scaleY(i * 0.1)}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          ))}

          {/* 坐标轴 */}
          <line x1={padding.left} y1={padding.top + plotHeight} x2={svgWidth - padding.right} y2={padding.top + plotHeight} stroke="#475569" strokeWidth="2" />
          <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + plotHeight} stroke="#475569" strokeWidth="2" />

          {/* 插值曲线 */}
          <path
            d={interpolatedCurve.map((p, i) => 
              `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
            ).join(' ')}
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
          />

          {/* 已知数据点 */}
          {knownPoints.map((p, i) => (
            <g key={i}>
              <circle cx={scaleX(p.x)} cy={scaleY(p.y)} r="6" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
              <text x={scaleX(p.x)} y={scaleY(p.y) - 12} textAnchor="middle" className="text-xs font-semibold fill-red-700">
                ({p.x}, {p.y.toFixed(1)})
              </text>
            </g>
          ))}

          {/* X轴标签 */}
          <text x={svgWidth / 2} y={svgHeight - 10} textAnchor="middle" className="text-sm fill-slate-600 font-semibold">
            x
          </text>

          {/* Y轴标签 */}
          <text x={20} y={svgHeight / 2} textAnchor="middle" transform={`rotate(-90 20 ${svgHeight / 2})`} className="text-sm fill-slate-600 font-semibold">
            y
          </text>

          {/* 图例 */}
          <circle cx={svgWidth - 150} cy={padding.top + 10} r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          <text x={svgWidth - 135} y={padding.top + 14} className="text-xs fill-slate-600">已知数据点</text>
          <line x1={svgWidth - 150} y1={padding.top + 30} x2={svgWidth - 130} y2={padding.top + 30} stroke="#10b981" strokeWidth="3" />
          <text x={svgWidth - 125} y={padding.top + 34} className="text-xs fill-slate-600">插值曲线</text>
        </svg>
      </div>

      {/* 方法对比 */}
      <div className="grid md:grid-cols-5 gap-3 mb-4">
        {[
          { type: 'previous', name: '向前', desc: '阶梯状，使用左端点' },
          { type: 'next', name: '向后', desc: '阶梯状，使用右端点' },
          { type: 'nearest', name: '最邻近', desc: '阶梯在中点' },
          { type: 'linear', name: '线性', desc: '直线段拼接' },
          { type: 'cubic', name: '三次样条', desc: '平滑曲线' },
        ].map(({ type, name, desc }) => (
          <div key={type} className="bg-white rounded-lg p-3 border border-green-200">
            <div className="font-semibold text-green-700 text-sm mb-1">{name}</div>
            <div className="text-xs text-slate-600">{desc}</div>
          </div>
        ))}
      </div>

      {/* 应用场景 */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
        <h4 className="font-bold text-green-800 mb-2">📍 应用场景</h4>
        <div className="grid md:grid-cols-2 gap-3 text-sm text-green-700">
          <div>
            <strong>时间序列插值：</strong>
            <ul className="text-xs mt-1 space-y-1">
              <li>• 向前/向后：填补缺失值</li>
              <li>• 线性：连续数据插值</li>
            </ul>
          </div>
          <div>
            <strong>数据可视化：</strong>
            <ul className="text-xs mt-1 space-y-1">
              <li>• 三次样条：生成平滑曲线</li>
              <li>• 线性：快速简单估算</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4 border-l-4 border-green-500 mt-4">
        <div className="text-sm font-bold text-green-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-green-700 space-y-1">
          <li>• 对比常数插值（前/后/邻近）的阶梯状vs线性/三次的连续性</li>
          <li>• 线性插值简单快速，但在拐点处不够平滑</li>
          <li>• 三次样条最平滑，但计算复杂度高</li>
          <li>• 向前插值对应pandas的fillna(method='ffill')</li>
        </ul>
      </div>
    </div>
  );
}
