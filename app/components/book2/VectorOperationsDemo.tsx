'use client';

import React, { useState } from 'react';

export default function VectorOperationsDemo() {
  const [vectorA, setVectorA] = useState({ x: 3, y: 2 });
  const [vectorB, setVectorB] = useState({ x: 1, y: 3 });
  const [operation, setOperation] = useState<'add' | 'subtract' | 'scalar'>('add');
  const [scalar, setScalar] = useState(2);

  // 计算结果向量
  const getResultVector = () => {
    if (operation === 'add') {
      return { x: vectorA.x + vectorB.x, y: vectorA.y + vectorB.y };
    } else if (operation === 'subtract') {
      return { x: vectorA.x - vectorB.x, y: vectorA.y - vectorB.y };
    } else {
      return { x: vectorA.x * scalar, y: vectorA.y * scalar };
    }
  };

  const result = getResultVector();

  // 转换到SVG坐标
  const toSVG = (x: number, y: number) => ({
    x: 250 + x * 30,
    y: 250 - y * 30
  });

  // 绘制箭头
  const Arrow = ({ x, y, color, label, dashed = false }: { x: number; y: number; color: string; label: string; dashed?: boolean }) => {
    const start = toSVG(0, 0);
    const end = toSVG(x, y);
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);
    
    const arrowSize = 10;
    const arrowX = end.x - arrowSize * Math.cos(angle - Math.PI / 6);
    const arrowY = end.y - arrowSize * Math.sin(angle - Math.PI / 6);
    const arrowX2 = end.x - arrowSize * Math.cos(angle + Math.PI / 6);
    const arrowY2 = end.y - arrowSize * Math.sin(angle + Math.PI / 6);

    return (
      <g>
        <line
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          stroke={color}
          strokeWidth="3"
          strokeDasharray={dashed ? "5,5" : "none"}
          markerEnd="url(#arrowhead)"
        />
        <polygon
          points={`${end.x},${end.y} ${arrowX},${arrowY} ${arrowX2},${arrowY2}`}
          fill={color}
        />
        <text
          x={end.x + 15}
          y={end.y - 10}
          className="text-sm font-bold"
          fill={color}
        >
          {label}
        </text>
        <text
          x={end.x + 15}
          y={end.y + 5}
          className="text-xs"
          fill={color}
        >
          ({x.toFixed(1)}, {y.toFixed(1)})
        </text>
      </g>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-purple-800 mb-2">
          17.2 向量运算：加法、减法、数乘
        </h3>
        <p className="text-sm text-purple-600">用箭头图直观理解向量运算的几何意义</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">运算类型</label>
          <div className="grid grid-cols-3 gap-2">
            {(['add', 'subtract', 'scalar'] as const).map((op) => (
              <button
                key={op}
                onClick={() => setOperation(op)}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  operation === op
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {op === 'add' ? '向量加法' : op === 'subtract' ? '向量减法' : '数乘'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              向量 A: ({vectorA.x}, {vectorA.y})
            </label>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-600">x 分量</label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.5"
                  value={vectorA.x}
                  onChange={(e) => setVectorA({ ...vectorA, x: Number(e.target.value) })}
                  className="w-full h-2 bg-blue-200 rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600">y 分量</label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.5"
                  value={vectorA.y}
                  onChange={(e) => setVectorA({ ...vectorA, y: Number(e.target.value) })}
                  className="w-full h-2 bg-blue-200 rounded-lg"
                />
              </div>
            </div>
          </div>

          {operation !== 'scalar' && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                向量 B: ({vectorB.x}, {vectorB.y})
              </label>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">x 分量</label>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.5"
                    value={vectorB.x}
                    onChange={(e) => setVectorB({ ...vectorB, x: Number(e.target.value) })}
                    className="w-full h-2 bg-green-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600">y 分量</label>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.5"
                    value={vectorB.y}
                    onChange={(e) => setVectorB({ ...vectorB, y: Number(e.target.value) })}
                    className="w-full h-2 bg-green-200 rounded-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {operation === 'scalar' && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                标量：{scalar}
              </label>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.5"
                value={scalar}
                onChange={(e) => setScalar(Number(e.target.value))}
                className="w-full h-2 bg-orange-200 rounded-lg"
              />
            </div>
          )}
        </div>
      </div>

      {/* 向量可视化 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="520" viewBox="0 0 500 520" className="border border-slate-200 rounded-lg">
          {/* 网格 */}
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="500" height="500" fill="url(#grid)" />

          {/* 坐标轴 */}
          <line x1="0" y1="250" x2="500" y2="250" stroke="#94a3b8" strokeWidth="2" />
          <line x1="250" y1="0" x2="250" y2="500" stroke="#94a3b8" strokeWidth="2" />

          {/* 坐标轴标签 */}
          <text x="480" y="240" className="text-sm fill-slate-600 font-semibold">x</text>
          <text x="260" y="20" className="text-sm fill-slate-600 font-semibold">y</text>

          {/* 刻度 */}
          {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((val) => (
            <g key={`tick-${val}`}>
              <line x1={250 + val * 30} y1="245" x2={250 + val * 30} y2="255" stroke="#94a3b8" strokeWidth="1" />
              <text x={250 + val * 30} y="270" textAnchor="middle" className="text-xs fill-slate-500">{val}</text>
              <line x1="245" y1={250 - val * 30} x2="255" y2={250 - val * 30} stroke="#94a3b8" strokeWidth="1" />
              <text x="235" y={250 - val * 30 + 4} textAnchor="end" className="text-xs fill-slate-500">{val}</text>
            </g>
          ))}

          {/* 向量A */}
          <Arrow x={vectorA.x} y={vectorA.y} color="#3b82f6" label="A" />

          {/* 向量B */}
          {operation !== 'scalar' && (
            <>
              <Arrow x={vectorB.x} y={vectorB.y} color="#10b981" label="B" />
              
              {/* 平行四边形法（加法）或三角形法（减法） */}
              {operation === 'add' && (
                <>
                  {/* 从A终点绘制B的虚线 */}
                  <line
                    x1={toSVG(vectorA.x, vectorA.y).x}
                    y1={toSVG(vectorA.x, vectorA.y).y}
                    x2={toSVG(vectorA.x + vectorB.x, vectorA.y + vectorB.y).x}
                    y2={toSVG(vectorA.x + vectorB.x, vectorA.y + vectorB.y).y}
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    opacity="0.5"
                  />
                </>
              )}
            </>
          )}

          {/* 结果向量 */}
          <Arrow x={result.x} y={result.y} color="#ef4444" label={operation === 'add' ? 'A+B' : operation === 'subtract' ? 'A-B' : `${scalar}A`} />
        </svg>

        {/* 运算公式 */}
        <div className="mt-4 p-4 bg-slate-50 rounded-lg">
          <div className="text-center font-mono text-lg">
            {operation === 'add' && (
              <>
                <span className="text-blue-600">[{vectorA.x}, {vectorA.y}]</span>
                {' + '}
                <span className="text-green-600">[{vectorB.x}, {vectorB.y}]</span>
                {' = '}
                <span className="text-red-600">[{result.x}, {result.y}]</span>
              </>
            )}
            {operation === 'subtract' && (
              <>
                <span className="text-blue-600">[{vectorA.x}, {vectorA.y}]</span>
                {' - '}
                <span className="text-green-600">[{vectorB.x}, {vectorB.y}]</span>
                {' = '}
                <span className="text-red-600">[{result.x}, {result.y}]</span>
              </>
            )}
            {operation === 'scalar' && (
              <>
                <span className="text-orange-600">{scalar}</span>
                {' × '}
                <span className="text-blue-600">[{vectorA.x}, {vectorA.y}]</span>
                {' = '}
                <span className="text-red-600">[{result.x}, {result.y}]</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import matplotlib.pyplot as plt
import numpy as np

# 定义向量
A = np.array([${vectorA.x}, ${vectorA.y}])
${operation !== 'scalar' ? `B = np.array([${vectorB.x}, ${vectorB.y}])` : ''}

# 绘制箭头
fig, ax = plt.subplots(figsize=(8, 8))
ax.quiver(0, 0, A[0], A[1], angles='xy', scale_units='xy', scale=1, 
          color='blue', width=0.006, label='A')
${operation !== 'scalar' ? `ax.quiver(0, 0, B[0], B[1], angles='xy', scale_units='xy', scale=1,
          color='green', width=0.006, label='B')` : ''}

# 计算结果
${operation === 'add' ? `result = A + B` : operation === 'subtract' ? `result = A - B` : `result = ${scalar} * A`}
ax.quiver(0, 0, result[0], result[1], angles='xy', scale_units='xy', scale=1,
          color='red', width=0.008, label='${operation === 'add' ? 'A+B' : operation === 'subtract' ? 'A-B' : `${scalar}A`}')

ax.set_xlim(-6, 6)
ax.set_ylim(-6, 6)
ax.grid(True, alpha=0.3)
ax.axhline(0, color='black', linewidth=0.5)
ax.axvline(0, color='black', linewidth=0.5)
ax.legend()
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-purple-50 border-l-4 border-purple-400 rounded-r-lg p-3">
        <div className="text-sm text-purple-800">
          <strong>💡 向量运算的几何意义：</strong><br/>
          • <strong>向量加法</strong>：平行四边形法则或首尾相连法<br/>
          • <strong>向量减法</strong>：A - B = A + (-B)，指向被减向量<br/>
          • <strong>数乘</strong>：标量改变向量长度，负数反转方向<br/>
          • 拖动滑块调整向量分量，观察结果向量的变化
        </div>
      </div>
    </div>
  );
}
