'use client';

import React, { useState } from 'react';

export default function StemPlotDemo() {
  const [dataSet, setDataSet] = useState<'sine' | 'impulse' | 'random'>('sine');
  const [showBaseline, setShowBaseline] = useState(true);

  // 生成不同类型的数据
  const generateData = () => {
    const points: { x: number; y: number }[] = [];
    
    if (dataSet === 'sine') {
      for (let i = 0; i <= 20; i++) {
        points.push({
          x: i,
          y: Math.sin(i * 0.5) * 3 + 3
        });
      }
    } else if (dataSet === 'impulse') {
      for (let i = 0; i <= 20; i++) {
        points.push({
          x: i,
          y: i % 5 === 0 ? 5 : 0.5
        });
      }
    } else {
      for (let i = 0; i <= 20; i++) {
        points.push({
          x: i,
          y: Math.random() * 5 + 0.5
        });
      }
    }
    
    return points;
  };

  const data = generateData();

  const toSVG = (point: { x: number; y: number }) => ({
    x: point.x * 20 + 60,
    y: 380 - point.y * 50
  });

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-purple-800 mb-2">
          8.3 火柴梗图：plt.stem() 展示离散数据
        </h3>
        <p className="text-sm text-purple-600">突出显示每个数据点的幅度</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">数据类型</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setDataSet('sine')}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  dataSet === 'sine'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                正弦波
              </button>
              <button
                onClick={() => setDataSet('impulse')}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  dataSet === 'impulse'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                脉冲
              </button>
              <button
                onClick={() => setDataSet('random')}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  dataSet === 'random'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                随机
              </button>
            </div>
          </div>

          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showBaseline}
                onChange={(e) => setShowBaseline(e.target.checked)}
                className="w-4 h-4 text-purple-600"
              />
              <span className="text-sm font-semibold text-slate-700">显示基线</span>
            </label>
          </div>
        </div>
      </div>

      {/* 火柴梗图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="450" viewBox="0 0 500 450" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="60" y1="380" x2="480" y2="380" stroke="#94a3b8" strokeWidth="2" />
          <line x1="60" y1="50" x2="60" y2="380" stroke="#94a3b8" strokeWidth="2" />
          
          {/* X轴刻度 */}
          {[0, 5, 10, 15, 20].map((val) => (
            <g key={`x-${val}`}>
              <line
                x1={val * 20 + 60}
                y1="380"
                y2="385"
                x2={val * 20 + 60}
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text
                x={val * 20 + 60}
                y="400"
                textAnchor="middle"
                className="text-xs fill-slate-600"
              >
                {val}
              </text>
            </g>
          ))}

          {/* Y轴刻度 */}
          {[0, 1, 2, 3, 4, 5, 6].map((val) => (
            <g key={`y-${val}`}>
              <line
                x1="55"
                y1={380 - val * 50}
                x2="60"
                y2={380 - val * 50}
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text
                x="45"
                y={380 - val * 50 + 4}
                textAnchor="end"
                className="text-xs fill-slate-600"
              >
                {val}
              </text>
            </g>
          ))}

          {/* 基线（如果显示） */}
          {showBaseline && (
            <line
              x1="60"
              y1="380"
              x2="480"
              y2="380"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
          )}

          {/* 火柴梗（茎） */}
          {data.map((point, i) => {
            const svg = toSVG(point);
            return (
              <g key={i}>
                {/* 垂直线 */}
                <line
                  x1={svg.x}
                  y1="380"
                  x2={svg.x}
                  y2={svg.y}
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  className="transition-all"
                />
                {/* 顶端标记 */}
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r="4"
                  fill="#8b5cf6"
                  stroke="white"
                  strokeWidth="1"
                >
                  <title>{`x: ${point.x}\ny: ${point.y.toFixed(2)}`}</title>
                </circle>
              </g>
            );
          })}

          {/* 轴标签 */}
          <text x="270" y="430" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
            Sample Index
          </text>
          <text x="20" y="215" textAnchor="middle" transform="rotate(-90, 20, 215)" className="text-sm fill-slate-700 font-semibold">
            Amplitude
          </text>
        </svg>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import matplotlib.pyplot as plt
import numpy as np

x = np.arange(0, 21)
${dataSet === 'sine' ? 'y = np.sin(x * 0.5) * 3 + 3' : 
  dataSet === 'impulse' ? 'y = np.where(x % 5 == 0, 5, 0.5)' :
  'y = np.random.rand(21) * 5 + 0.5'}

# 绘制火柴梗图
plt.stem(x, y, 
         linefmt='purple',    # 茎的样式
         markerfmt='o',       # 标记样式
         basefmt='${showBaseline ? 'orange' : 'none'}')  # 基线样式

plt.xlabel('Sample Index')
plt.ylabel('Amplitude')
plt.title('Stem Plot - ${dataSet === 'sine' ? 'Sine Wave' : dataSet === 'impulse' ? 'Impulse' : 'Random'}')
plt.grid(alpha=0.3)
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-purple-50 border-l-4 border-purple-400 rounded-r-lg p-3">
        <div className="text-sm text-purple-800">
          <strong>💡 火柴梗图的应用：</strong><br/>
          • <strong>数字信号</strong>：展示离散时间信号的幅度<br/>
          • <strong>频谱分析</strong>：显示频率成分的强度<br/>
          • <strong>脉冲响应</strong>：系统对脉冲输入的响应<br/>
          • <strong>采样数据</strong>：突出每个采样点的值<br/>
          • 相比普通线图，更强调数据的离散性
        </div>
      </div>
    </div>
  );
}
