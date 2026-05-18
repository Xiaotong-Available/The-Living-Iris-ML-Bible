'use client';

import React, { useState } from 'react';

export default function ReferenceLinesDemo() {
  const [hLineValue, setHLineValue] = useState(3);
  const [vLineValue, setVLineValue] = useState(5);
  const [showHLine, setShowHLine] = useState(true);
  const [showVLine, setShowVLine] = useState(true);

  // 生成曲线数据
  const generateCurve = () => {
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = i / 10;
      const y = 2 + 2 * Math.sin(x * 0.8) + Math.cos(x * 0.3);
      points.push({ x, y });
    }
    return points;
  };

  const curve = generateCurve();

  const toSVG = (x: number, y: number) => ({
    x: x * 40 + 60,
    y: 400 - y * 50
  });

  return (
    <div className="w-full bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-pink-800 mb-2">
          8.4 参考线：axhline / axvline 标记关键值
        </h3>
        <p className="text-sm text-pink-600">添加水平和垂直参考线辅助分析</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-slate-700">
                水平参考线：y = {hLineValue.toFixed(1)}
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showHLine}
                  onChange={(e) => setShowHLine(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-xs">显示</span>
              </label>
            </div>
            <input
              type="range"
              min="0"
              max="6"
              step="0.1"
              value={hLineValue}
              onChange={(e) => setHLineValue(Number(e.target.value))}
              className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0</span>
              <span>6</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-slate-700">
                垂直参考线：x = {vLineValue.toFixed(1)}
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showVLine}
                  onChange={(e) => setShowVLine(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-xs">显示</span>
              </label>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={vLineValue}
              onChange={(e) => setVLineValue(Number(e.target.value))}
              className="w-full h-2 bg-rose-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0</span>
              <span>10</span>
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

          {/* 曲线 */}
          <path
            d={curve.map((p, i) => {
              const svg = toSVG(p.x, p.y);
              return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
            }).join(' ')}
            stroke="#3b82f6"
            strokeWidth="2.5"
            fill="none"
          />

          {/* 水平参考线 */}
          {showHLine && (
            <g>
              <line
                x1="60"
                y1={400 - hLineValue * 50}
                x2="460"
                y2={400 - hLineValue * 50}
                stroke="#ec4899"
                strokeWidth="2"
                strokeDasharray="8,4"
              />
              <rect
                x="465"
                y={400 - hLineValue * 50 - 12}
                width="30"
                height="24"
                fill="#ec4899"
                rx="4"
              />
              <text
                x="480"
                y={400 - hLineValue * 50 + 4}
                textAnchor="middle"
                className="text-xs fill-white font-semibold"
              >
                {hLineValue.toFixed(1)}
              </text>
            </g>
          )}

          {/* 垂直参考线 */}
          {showVLine && (
            <g>
              <line
                x1={vLineValue * 40 + 60}
                y1="50"
                x2={vLineValue * 40 + 60}
                y2="400"
                stroke="#f43f5e"
                strokeWidth="2"
                strokeDasharray="8,4"
              />
              <rect
                x={vLineValue * 40 + 60 - 15}
                y="20"
                width="30"
                height="24"
                fill="#f43f5e"
                rx="4"
              />
              <text
                x={vLineValue * 40 + 60}
                y="36"
                textAnchor="middle"
                className="text-xs fill-white font-semibold"
              >
                {vLineValue.toFixed(1)}
              </text>
            </g>
          )}

          {/* 交点标记 */}
          {showHLine && showVLine && (
            <circle
              cx={vLineValue * 40 + 60}
              cy={400 - hLineValue * 50}
              r="6"
              fill="#dc2626"
              stroke="white"
              strokeWidth="2"
            >
              <title>交点: ({vLineValue.toFixed(1)}, {hLineValue.toFixed(1)})</title>
            </circle>
          )}
        </svg>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)
y = 2 + 2*np.sin(x*0.8) + np.cos(x*0.3)

# 绘制曲线
plt.plot(x, y, 'b-', linewidth=2.5, label='f(x)')

# 添加水平参考线
plt.axhline(y=${hLineValue.toFixed(1)}, color='hotpink', 
            linestyle='--', linewidth=2, label='y=${hLineValue.toFixed(1)}')

# 添加垂直参考线
plt.axvline(x=${vLineValue.toFixed(1)}, color='crimson', 
            linestyle='--', linewidth=2, label='x=${vLineValue.toFixed(1)}')

plt.xlabel('X')
plt.ylabel('Y')
plt.legend()
plt.grid(alpha=0.3)
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-pink-50 border-l-4 border-pink-400 rounded-r-lg p-3">
        <div className="text-sm text-pink-800">
          <strong>💡 参考线的应用：</strong><br/>
          • <strong>阈值标记</strong>：标出警戒线、目标值、平均值<br/>
          • <strong>区间划分</strong>：将数据分为不同区域<br/>
          • <strong>关键时刻</strong>：标记重要时间点或事件<br/>
          • <strong>比较基准</strong>：提供对比的参考标准<br/>
          • 拖动滑块调整参考线位置，观察与曲线的关系
        </div>
      </div>
    </div>
  );
}
