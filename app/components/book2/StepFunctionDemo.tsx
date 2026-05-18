'use client';

import React, { useState } from 'react';

export default function StepFunctionDemo() {
  const [stepMode, setStepMode] = useState<'pre' | 'mid' | 'post'>('mid');
  const [dataType, setDataType] = useState<'discrete' | 'stairs'>('discrete');

  // 生成数据
  const generateData = () => {
    if (dataType === 'discrete') {
      return [
        { x: 0, y: 1 },
        { x: 1, y: 3 },
        { x: 2, y: 2 },
        { x: 3, y: 5 },
        { x: 4, y: 4 },
        { x: 5, y: 6 }
      ];
    } else {
      return [
        { x: 0, y: 2 },
        { x: 1, y: 2 },
        { x: 2, y: 4 },
        { x: 3, y: 4 },
        { x: 4, y: 3 },
        { x: 5, y: 3 },
        { x: 6, y: 5 }
      ];
    }
  };

  const data = generateData();

  // 计算SVG路径
  const getStepPath = () => {
    let path = `M ${data[0].x * 60 + 60} ${400 - data[0].y * 50}`;
    
    for (let i = 1; i < data.length; i++) {
      const prevX = data[i - 1].x * 60 + 60;
      const prevY = 400 - data[i - 1].y * 50;
      const currX = data[i].x * 60 + 60;
      const currY = 400 - data[i].y * 50;

      if (stepMode === 'pre') {
        // 先水平，后垂直
        path += ` L ${currX} ${prevY} L ${currX} ${currY}`;
      } else if (stepMode === 'post') {
        // 先垂直，后水平
        path += ` L ${prevX} ${currY} L ${currX} ${currY}`;
      } else {
        // mid: 在中点转折
        const midX = (prevX + currX) / 2;
        path += ` L ${midX} ${prevY} L ${midX} ${currY} L ${currX} ${currY}`;
      }
    }
    
    return path;
  };

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-indigo-800 mb-2">
          8.2 阶跃函数：plt.step() 绘制离散值
        </h3>
        <p className="text-sm text-indigo-600">理解三种阶跃模式的差异</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">阶跃模式（where参数）</label>
            <div className="grid grid-cols-3 gap-2">
              {(['pre', 'mid', 'post'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setStepMode(mode)}
                  className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                    stepMode === mode
                      ? 'bg-indigo-500 text-white shadow-lg'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <div className="mt-2 text-xs text-slate-600">
              {stepMode === 'pre' && '• 先水平后垂直（默认）'}
              {stepMode === 'mid' && '• 在中点转折'}
              {stepMode === 'post' && '• 先垂直后水平'}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">数据类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setDataType('discrete')}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  dataType === 'discrete'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                离散值
              </button>
              <button
                onClick={() => setDataType('stairs')}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  dataType === 'stairs'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                阶梯状
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 阶跃函数图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="450" viewBox="0 0 500 450" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="60" y1="400" x2="460" y2="400" stroke="#94a3b8" strokeWidth="2" />
          <line x1="60" y1="50" x2="60" y2="400" stroke="#94a3b8" strokeWidth="2" />
          
          {/* X轴刻度 */}
          {data.map((point, i) => (
            <g key={`x-${i}`}>
              <line
                x1={point.x * 60 + 60}
                y1="400"
                x2={point.x * 60 + 60}
                y2="405"
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text
                x={point.x * 60 + 60}
                y="420"
                textAnchor="middle"
                className="text-xs fill-slate-600"
              >
                {point.x}
              </text>
            </g>
          ))}

          {/* Y轴刻度 */}
          {[0, 1, 2, 3, 4, 5, 6].map((val) => (
            <g key={`y-${val}`}>
              <line
                x1="55"
                y1={400 - val * 50}
                x2="60"
                y2={400 - val * 50}
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text
                x="45"
                y={400 - val * 50 + 4}
                textAnchor="end"
                className="text-xs fill-slate-600"
              >
                {val}
              </text>
            </g>
          ))}

          {/* 轴标签 */}
          <text x="260" y="440" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
            X
          </text>
          <text x="20" y="225" textAnchor="middle" transform="rotate(-90, 20, 225)" className="text-sm fill-slate-700 font-semibold">
            Y
          </text>

          {/* 阶跃路径 */}
          <path
            d={getStepPath()}
            stroke="#6366f1"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 数据点 */}
          {data.map((point, i) => (
            <circle
              key={i}
              cx={point.x * 60 + 60}
              cy={400 - point.y * 50}
              r="5"
              fill="#ef4444"
              stroke="white"
              strokeWidth="2"
            >
              <title>{`(${point.x}, ${point.y})`}</title>
            </circle>
          ))}
        </svg>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import matplotlib.pyplot as plt
import numpy as np

x = np.array([${data.map(p => p.x).join(', ')}])
y = np.array([${data.map(p => p.y).join(', ')}])

# where参数控制阶跃方式
plt.step(x, y, where='${stepMode}', linewidth=2, color='blue')
plt.scatter(x, y, c='red', s=50, zorder=5)
plt.xlabel('X')
plt.ylabel('Y')
plt.title('Step Function (where="${stepMode}")')
plt.grid(alpha=0.3)
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
        <div className="text-sm text-indigo-800">
          <strong>💡 阶跃函数的应用：</strong><br/>
          • <strong>pre</strong>：数字信号处理中常用，值在下一个采样点前保持<br/>
          • <strong>mid</strong>：直方图绘制，在区间中点转换<br/>
          • <strong>post</strong>：控制系统中，输出在输入改变后立即响应<br/>
          • 适合展示离散时间序列、数字信号、分段常数函数
        </div>
      </div>
    </div>
  );
}
