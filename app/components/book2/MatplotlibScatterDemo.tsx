'use client';

import React, { useState } from 'react';

export default function MatplotlibScatterDemo() {
  const [mode, setMode] = useState<'grid' | 'random'>('grid');
  const [pointCount, setPointCount] = useState(100);

  // 生成网格数据
  const generateGridData = () => {
    const points: { x: number; y: number }[] = [];
    const gridSize = Math.sqrt(pointCount);
    const step = 10 / gridSize;
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        points.push({
          x: i * step,
          y: j * step
        });
      }
    }
    return points.slice(0, pointCount);
  };

  // 生成随机数据
  const generateRandomData = () => {
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i < pointCount; i++) {
      points.push({
        x: Math.random() * 10,
        y: Math.random() * 10
      });
    }
    return points;
  };

  const data = mode === 'grid' ? generateGridData() : generateRandomData();

  // 计算SVG坐标
  const toSVG = (point: { x: number; y: number }) => ({
    x: (point.x / 10) * 400 + 50,
    y: 450 - (point.y / 10) * 400
  });

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-blue-800 mb-2">
          7.1 Matplotlib散点图：规则网格 vs 随机散点
        </h3>
        <p className="text-sm text-blue-600">使用pyplot.scatter()绘制不同分布的散点</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              分布模式
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setMode('grid')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  mode === 'grid'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                📐 规则网格
              </button>
              <button
                onClick={() => setMode('random')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  mode === 'random'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                🎲 随机散点
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              点数：{pointCount}
            </label>
            <input
              type="range"
              min="10"
              max="400"
              step="10"
              value={pointCount}
              onChange={(e) => setPointCount(Number(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>10</span>
              <span>400</span>
            </div>
          </div>
        </div>
      </div>

      {/* 散点图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="500" viewBox="0 0 500 500" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="50" y1="450" x2="450" y2="450" stroke="#94a3b8" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="450" stroke="#94a3b8" strokeWidth="2" />
          
          {/* 刻度和标签 */}
          {[0, 2, 4, 6, 8, 10].map((val) => (
            <g key={`x-${val}`}>
              <line
                x1={50 + (val / 10) * 400}
                y1="450"
                x2={50 + (val / 10) * 400}
                y2="455"
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text
                x={50 + (val / 10) * 400}
                y="470"
                textAnchor="middle"
                className="text-xs fill-slate-600"
              >
                {val}
              </text>
            </g>
          ))}
          {[0, 2, 4, 6, 8, 10].map((val) => (
            <g key={`y-${val}`}>
              <line
                x1="45"
                y1={450 - (val / 10) * 400}
                x2="50"
                y2={450 - (val / 10) * 400}
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text
                x="35"
                y={450 - (val / 10) * 400 + 4}
                textAnchor="end"
                className="text-xs fill-slate-600"
              >
                {val}
              </text>
            </g>
          ))}

          {/* 轴标签 */}
          <text x="250" y="495" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
            X Axis
          </text>
          <text x="15" y="250" textAnchor="middle" transform="rotate(-90, 15, 250)" className="text-sm fill-slate-700 font-semibold">
            Y Axis
          </text>

          {/* 散点 */}
          {data.map((point, idx) => {
            const svgPoint = toSVG(point);
            return (
              <circle
                key={idx}
                cx={svgPoint.x}
                cy={svgPoint.y}
                r={mode === 'grid' ? 4 : 3}
                fill={mode === 'grid' ? '#3b82f6' : '#a855f7'}
                opacity="0.7"
                className="transition-all duration-300"
              />
            );
          })}
        </svg>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码（Matplotlib）：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{mode === 'grid' 
  ? `import matplotlib.pyplot as plt
import numpy as np

# 规则网格数据
x = np.linspace(0, 10, int(np.sqrt(${pointCount})))
y = np.linspace(0, 10, int(np.sqrt(${pointCount})))
X, Y = np.meshgrid(x, y)

plt.scatter(X.flatten(), Y.flatten(), c='blue', alpha=0.7)
plt.xlabel('X Axis')
plt.ylabel('Y Axis')
plt.title('规则网格散点图')
plt.show()`
  : `import matplotlib.pyplot as plt
import numpy as np

# 随机数据
x = np.random.rand(${pointCount}) * 10
y = np.random.rand(${pointCount}) * 10

plt.scatter(x, y, c='purple', alpha=0.7)
plt.xlabel('X Axis')
plt.ylabel('Y Axis')
plt.title('随机散点图')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg p-3">
        <div className="text-sm text-blue-800">
          <strong>💡 关键特性：</strong><br/>
          • <strong>规则网格</strong>：使用np.meshgrid()创建均匀分布的点<br/>
          • <strong>随机散点</strong>：使用np.random.rand()生成随机分布<br/>
          • <strong>pyplot.scatter()</strong>：基础散点图绘制方法，支持颜色、大小、透明度等参数
        </div>
      </div>
    </div>
  );
}
