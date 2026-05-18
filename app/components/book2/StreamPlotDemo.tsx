'use client';

import React, { useState } from 'react';

export default function StreamPlotDemo() {
  const [fieldType, setFieldType] = useState<'vortex' | 'sink' | 'saddle'>('vortex');
  const [showArrows, setShowArrows] = useState(true);

  // 定义不同的向量场
  const getVectorField = (x: number, y: number) => {
    if (fieldType === 'vortex') {
      return { u: -y, v: x };
    } else if (fieldType === 'sink') {
      return { u: -x, v: -y };
    } else {
      return { u: y, v: x };
    }
  };

  // 生成流线（简化的Runge-Kutta方法）
  const generateStreamline = (startX: number, startY: number) => {
    const points: { x: number; y: number }[] = [];
    let x = startX;
    let y = startY;
    const dt = 0.05;
    const maxSteps = 100;

    for (let i = 0; i < maxSteps; i++) {
      points.push({ x, y });
      
      const field = getVectorField(x, y);
      const magnitude = Math.sqrt(field.u * field.u + field.v * field.v);
      
      if (magnitude < 0.01) break;
      
      x += (field.u / magnitude) * dt;
      y += (field.v / magnitude) * dt;
      
      if (Math.abs(x) > 5 || Math.abs(y) > 5) break;
    }
    
    return points;
  };

  // 生成多条流线
  const streamlines = [];
  const startPoints = [
    { x: -3, y: -3 }, { x: -3, y: 0 }, { x: -3, y: 3 },
    { x: 0, y: -3 }, { x: 0, y: 3 },
    { x: 3, y: -3 }, { x: 3, y: 0 }, { x: 3, y: 3 },
    { x: -2, y: -2 }, { x: -2, y: 2 }, { x: 2, y: -2 }, { x: 2, y: 2 }
  ];

  startPoints.forEach(start => {
    streamlines.push(generateStreamline(start.x, start.y));
  });

  // 生成箭头向量（网格）
  const generateArrows = () => {
    const arrows = [];
    const gridSize = 12;
    const step = 8 / gridSize;
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = -4 + i * step;
        const y = -4 + j * step;
        const field = getVectorField(x, y);
        arrows.push({ x, y, u: field.u, v: field.v });
      }
    }
    
    return arrows;
  };

  const arrows = generateArrows();

  // 坐标转换
  const toSVG = (x: number, y: number) => ({
    x: 250 + x * 50,
    y: 250 - y * 50
  });

  return (
    <div className="w-full bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-cyan-800 mb-2">
          17.7 流线图：展示向量场的流动趋势
        </h3>
        <p className="text-sm text-cyan-600">流线切线方向即为向量方向，直观展示整体流动模式</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">向量场类型</label>
          <div className="grid grid-cols-3 gap-2">
            {(['vortex', 'sink', 'saddle'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFieldType(type)}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  fieldType === type
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type === 'vortex' ? '🌀 漩涡场' : type === 'sink' ? '🕳️ 汇聚场' : '🔀 鞍点场'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showArrows}
              onChange={(e) => setShowArrows(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm font-semibold text-slate-700">显示箭头网格</span>
          </label>
        </div>
      </div>

      {/* 流线图可视化 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="520" viewBox="0 0 500 520" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="0" y1="250" x2="500" y2="250" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="250" y1="0" x2="250" y2="500" stroke="#cbd5e1" strokeWidth="1" />

          {/* 箭头网格（如果显示） */}
          {showArrows && arrows.map((arrow, i) => {
            const start = toSVG(arrow.x, arrow.y);
            const magnitude = Math.sqrt(arrow.u * arrow.u + arrow.v * arrow.v);
            const scale = magnitude > 0 ? Math.min(0.3 / magnitude, 0.6) : 0;
            const end = toSVG(arrow.x + arrow.u * scale, arrow.y + arrow.v * scale);
            
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            const angle = Math.atan2(dy, dx);
            const arrowSize = 4;
            
            return (
              <g key={`arrow-${i}`} opacity="0.4">
                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                <polygon
                  points={`${end.x},${end.y} ${end.x - arrowSize * Math.cos(angle - Math.PI / 6)},${end.y - arrowSize * Math.sin(angle - Math.PI / 6)} ${end.x - arrowSize * Math.cos(angle + Math.PI / 6)},${end.y - arrowSize * Math.sin(angle + Math.PI / 6)}`}
                  fill="#94a3b8"
                />
              </g>
            );
          })}

          {/* 流线 */}
          {streamlines.map((line, lineIndex) => {
            if (line.length < 2) return null;
            
            const pathData = line.map((point, i) => {
              const svg = toSVG(point.x, point.y);
              return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
            }).join(' ');
            
            // 计算流线起点的向量模长作为颜色
            const startField = getVectorField(line[0].x, line[0].y);
            const magnitude = Math.sqrt(startField.u * startField.u + startField.v * startField.v);
            const colorIntensity = Math.min(magnitude / 5, 1) * 255;
            
            return (
              <g key={`line-${lineIndex}`}>
                <path
                  d={pathData}
                  stroke={`rgb(${255 - colorIntensity}, ${100 + colorIntensity / 2}, ${colorIntensity})`}
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* 在流线上添加方向箭头 */}
                {line.length > 5 && (
                  (() => {
                    const midIndex = Math.floor(line.length / 2);
                    const p1 = toSVG(line[midIndex - 1].x, line[midIndex - 1].y);
                    const p2 = toSVG(line[midIndex].x, line[midIndex].y);
                    const dx = p2.x - p1.x;
                    const dy = p2.y - p1.y;
                    const angle = Math.atan2(dy, dx);
                    const arrowSize = 6;
                    
                    return (
                      <polygon
                        points={`${p2.x},${p2.y} ${p2.x - arrowSize * Math.cos(angle - Math.PI / 6)},${p2.y - arrowSize * Math.sin(angle - Math.PI / 6)} ${p2.x - arrowSize * Math.cos(angle + Math.PI / 6)},${p2.y - arrowSize * Math.sin(angle + Math.PI / 6)}`}
                        fill={`rgb(${255 - colorIntensity}, ${100 + colorIntensity / 2}, ${colorIntensity})`}
                      />
                    );
                  })()
                )}
              </g>
            );
          })}

          {/* 坐标标签 */}
          {[-4, -2, 0, 2, 4].map((val) => (
            <g key={`label-${val}`}>
              <text x={250 + val * 50} y="270" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
              <text x="230" y={250 - val * 50 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
            </g>
          ))}

          {/* 中心点标记（对于汇聚场和漩涡场） */}
          {(fieldType === 'vortex' || fieldType === 'sink') && (
            <circle cx="250" cy="250" r="6" fill="#ef4444" stroke="white" strokeWidth="2">
              <title>{fieldType === 'vortex' ? '漩涡中心' : '汇聚中心'}</title>
            </circle>
          )}
        </svg>

        {/* 向量场公式 */}
        <div className="mt-4 p-4 bg-cyan-50 rounded-lg text-center">
          <div className="font-semibold text-cyan-900 mb-2">向量场定义：</div>
          <div className="font-mono text-lg">
            {fieldType === 'vortex' && (
              <>
                <div>F(x, y) = (-y, x)</div>
                <div className="text-sm text-cyan-700 mt-1">逆时针旋转场</div>
              </>
            )}
            {fieldType === 'sink' && (
              <>
                <div>F(x, y) = (-x, -y)</div>
                <div className="text-sm text-cyan-700 mt-1">向原点汇聚</div>
              </>
            )}
            {fieldType === 'saddle' && (
              <>
                <div>F(x, y) = (y, x)</div>
                <div className="text-sm text-cyan-700 mt-1">鞍点场</div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt

# 定义向量场
x = np.linspace(-4, 4, 20)
y = np.linspace(-4, 4, 20)
X, Y = np.meshgrid(x, y)

${fieldType === 'vortex' 
  ? 'U, V = -Y, X  # 漩涡场' 
  : fieldType === 'sink'
  ? 'U, V = -X, -Y  # 汇聚场'
  : 'U, V = Y, X  # 鞍点场'}

# 绘制流线图
fig, ax = plt.subplots(figsize=(10, 10))
strm = ax.streamplot(X, Y, U, V, 
                     density=1.5,
                     color=np.sqrt(U**2 + V**2),
                     cmap='RdYlBu',
                     linewidth=2,
                     arrowsize=1.5)

# 可选：叠加箭头网格
${showArrows ? 'ax.quiver(X, Y, U, V, alpha=0.4, color=\'gray\')' : '# ax.quiver(X, Y, U, V, alpha=0.4)'}

ax.set_xlabel('x')
ax.set_ylabel('y')
ax.set_title('Streamline Plot - ${fieldType}')
plt.colorbar(strm.lines, label='Magnitude')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-cyan-50 border-l-4 border-cyan-400 rounded-r-lg p-3">
        <div className="text-sm text-cyan-800">
          <strong>💡 流线图 vs 箭头图：</strong><br/>
          • <strong>箭头图</strong>：离散采样点，清晰显示每个位置的向量<br/>
          • <strong>流线图</strong>：连续流线，更好展示整体流动趋势<br/>
          • <strong>流线切线</strong>：每点的切线方向即为该点的向量方向<br/>
          • <strong>应用</strong>：流体力学、电磁场、气象学<br/>
          • 流线颜色反映向量场强度，箭头指示流动方向
        </div>
      </div>
    </div>
  );
}
