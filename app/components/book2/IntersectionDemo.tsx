'use client';

import React, { useState } from 'react';

export default function IntersectionDemo() {
  const [showIntersections, setShowIntersections] = useState(true);
  const [curve2Param, setCurve2Param] = useState(0.5);

  // 生成两条曲线
  const generateCurves = () => {
    const curve1: { x: number; y: number }[] = [];
    const curve2: { x: number; y: number }[] = [];
    
    for (let i = 0; i <= 100; i++) {
      const x = i / 10;
      curve1.push({ x, y: 2 + 2 * Math.sin(x * 0.8) });
      curve2.push({ x, y: 3 + curve2Param * Math.cos(x * 0.6) });
    }
    
    return { curve1, curve2 };
  };

  const { curve1, curve2 } = generateCurves();

  // 计算交点（简化算法）
  const findIntersections = () => {
    const intersections: { x: number; y: number }[] = [];
    
    for (let i = 0; i < curve1.length - 1; i++) {
      const y1_1 = curve1[i].y;
      const y1_2 = curve1[i + 1].y;
      const y2_1 = curve2[i].y;
      const y2_2 = curve2[i + 1].y;
      
      // 检查是否穿过
      if ((y1_1 - y2_1) * (y1_2 - y2_2) < 0) {
        // 线性插值估算交点
        const t = (y2_1 - y1_1) / ((y1_2 - y1_1) - (y2_2 - y2_1));
        const x = curve1[i].x + t * (curve1[i + 1].x - curve1[i].x);
        const y = curve1[i].y + t * (curve1[i + 1].y - curve1[i].y);
        intersections.push({ x, y });
      }
    }
    
    return intersections;
  };

  const intersections = findIntersections();

  const toSVG = (x: number, y: number) => ({
    x: x * 40 + 60,
    y: 400 - y * 50
  });

  return (
    <div className="w-full bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-orange-800 mb-2">
          8.6 交点标注：找出两条曲线的交叉位置
        </h3>
        <p className="text-sm text-orange-600">计算并标注曲线交点，辅助数据分析</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              调整曲线2参数：{curve2Param.toFixed(2)}
            </label>
            <input
              type="range"
              min="-1"
              max="2"
              step="0.1"
              value={curve2Param}
              onChange={(e) => setCurve2Param(Number(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-1</span>
              <span>2</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showIntersections}
                onChange={(e) => setShowIntersections(e.target.checked)}
                className="w-4 h-4 text-orange-600"
              />
              <span className="text-sm font-semibold text-slate-700">显示交点</span>
            </label>
            <div className="text-sm text-slate-600">
              找到 <span className="font-bold text-orange-700">{intersections.length}</span> 个交点
            </div>
          </div>
        </div>
      </div>

      {/* 图表 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="450" viewBox="0 0 500 450" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="60" y1="400" x2="460" y2="400" stroke="#94a3b8" strokeWidth="2" />
          <line x1="60" y1="50" x2="60" y2="400" stroke="#94a3b8" strokeWidth="2" />
          
          {/* X轴刻度 */}
          {[0, 2, 4, 6, 8, 10].map((val) => (
            <g key={`x-${val}`}>
              <line x1={val * 40 + 60} y1="400" x2={val * 40 + 60} y2="405" stroke="#94a3b8" strokeWidth="1" />
              <text x={val * 40 + 60} y="420" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
            </g>
          ))}

          {/* Y轴刻度 */}
          {[0, 1, 2, 3, 4, 5, 6].map((val) => (
            <g key={`y-${val}`}>
              <line x1="55" y1={400 - val * 50} x2="60" y2={400 - val * 50} stroke="#94a3b8" strokeWidth="1" />
              <text x="45" y={400 - val * 50 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
            </g>
          ))}

          {/* 曲线1 */}
          <path
            d={curve1.map((p, i) => {
              const svg = toSVG(p.x, p.y);
              return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
            }).join(' ')}
            stroke="#3b82f6"
            strokeWidth="2.5"
            fill="none"
          />

          {/* 曲线2 */}
          <path
            d={curve2.map((p, i) => {
              const svg = toSVG(p.x, p.y);
              return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
            }).join(' ')}
            stroke="#10b981"
            strokeWidth="2.5"
            fill="none"
          />

          {/* 交点标记 */}
          {showIntersections && intersections.map((point, i) => {
            const svg = toSVG(point.x, point.y);
            return (
              <g key={i}>
                {/* 交点圆圈 */}
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r="8"
                  fill="#ef4444"
                  stroke="white"
                  strokeWidth="2"
                />
                {/* 交叉线 */}
                <line x1={svg.x - 12} y1={svg.y - 12} x2={svg.x + 12} y2={svg.y + 12} stroke="white" strokeWidth="2" />
                <line x1={svg.x - 12} y1={svg.y + 12} x2={svg.x + 12} y2={svg.y - 12} stroke="white" strokeWidth="2" />
                
                {/* 标注 */}
                <g transform={`translate(${svg.x + 15}, ${svg.y - 15})`}>
                  <rect x="0" y="0" width="60" height="32" fill="#ef4444" rx="4" />
                  <text x="30" y="12" textAnchor="middle" className="text-[10px] fill-white font-semibold">
                    ({point.x.toFixed(2)},
                  </text>
                  <text x="30" y="24" textAnchor="middle" className="text-[10px] fill-white font-semibold">
                    {point.y.toFixed(2)})
                  </text>
                </g>
              </g>
            );
          })}

          {/* 图例 */}
          <g transform="translate(370, 70)">
            <rect x="0" y="0" width="110" height="80" fill="white" stroke="#e2e8f0" strokeWidth="1" rx="4" />
            <line x1="10" y1="20" x2="35" y2="20" stroke="#3b82f6" strokeWidth="2.5" />
            <text x="40" y="24" className="text-xs fill-slate-700">f(x)</text>
            
            <line x1="10" y1="40" x2="35" y2="40" stroke="#10b981" strokeWidth="2.5" />
            <text x="40" y="44" className="text-xs fill-slate-700">g(x)</text>
            
            <circle cx="22" cy="60" r="6" fill="#ef4444" stroke="white" strokeWidth="1" />
            <text x="40" y="64" className="text-xs fill-slate-700">交点</text>
          </g>
        </svg>
      </div>

      {/* 交点列表 */}
      {intersections.length > 0 && (
        <div className="mt-6 bg-white rounded-lg p-4 border-2 border-orange-200">
          <div className="font-bold text-orange-800 mb-3">交点坐标：</div>
          <div className="grid md:grid-cols-3 gap-2">
            {intersections.map((point, i) => (
              <div key={i} className="bg-orange-50 rounded p-2 text-sm font-mono">
                <span className="text-orange-700">P{i + 1}:</span> ({point.x.toFixed(3)}, {point.y.toFixed(3)})
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 10, 100)
y1 = 2 + 2*np.sin(x*0.8)
y2 = 3 + ${curve2Param.toFixed(2)}*np.cos(x*0.6)

# 绘制两条曲线
plt.plot(x, y1, 'b-', linewidth=2.5, label='f(x)')
plt.plot(x, y2, 'g-', linewidth=2.5, label='g(x)')

# 找交点（符号变化法）
idx = np.where(np.diff(np.sign(y1 - y2)))[0]

# 标注交点
for i in idx:
    # 线性插值
    x_cross = x[i] + (x[i+1]-x[i])*(0-(y1[i]-y2[i]))/((y1[i+1]-y2[i+1])-(y1[i]-y2[i]))
    y_cross = np.interp(x_cross, x, y1)
    
    plt.plot(x_cross, y_cross, 'ro', markersize=8)
    plt.annotate(f'({x_cross:.2f}, {y_cross:.2f})', 
                xy=(x_cross, y_cross),
                xytext=(10, 10), textcoords='offset points')

plt.xlabel('X')
plt.ylabel('Y')
plt.legend()
plt.grid(alpha=0.3)
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-orange-50 border-l-4 border-orange-400 rounded-r-lg p-3">
        <div className="text-sm text-orange-800">
          <strong>💡 交点分析的应用：</strong><br/>
          • <strong>经济学</strong>：供需平衡点、盈亏平衡点<br/>
          • <strong>物理学</strong>：运动轨迹交叉、波的干涉<br/>
          • <strong>工程学</strong>：系统响应的临界点<br/>
          • <strong>金融学</strong>：均线交叉信号（金叉/死叉）<br/>
          • 拖动滑块改变曲线形状，观察交点如何移动
        </div>
      </div>
    </div>
  );
}
