'use client';

import React, { useState } from 'react';

export default function MaskDemo() {
  const [threshold, setThreshold] = useState(3);
  const [maskMode, setMaskMode] = useState<'above' | 'below' | 'range'>('above');

  // 生成曲线数据
  const generateData = () => {
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = i / 10;
      const y = 3 + 2 * Math.sin(x * 0.6) * Math.cos(x * 0.2);
      points.push({ x, y });
    }
    return points;
  };

  const data = generateData();

  // 应用mask过滤数据
  const getMaskedSegments = () => {
    const segments: { x: number; y: number }[][] = [];
    let currentSegment: { x: number; y: number }[] = [];

    data.forEach((point) => {
      let include = false;
      
      if (maskMode === 'above') {
        include = point.y > threshold;
      } else if (maskMode === 'below') {
        include = point.y < threshold;
      } else {
        include = point.y > 2 && point.y < 4;
      }

      if (include) {
        currentSegment.push(point);
      } else {
        if (currentSegment.length > 0) {
          segments.push(currentSegment);
          currentSegment = [];
        }
      }
    });

    if (currentSegment.length > 0) {
      segments.push(currentSegment);
    }

    return segments;
  };

  const maskedSegments = getMaskedSegments();

  const toSVG = (x: number, y: number) => ({
    x: x * 40 + 60,
    y: 400 - y * 50
  });

  return (
    <div className="w-full bg-gradient-to-br from-rose-50 to-red-50 rounded-2xl p-6 border-2 border-rose-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-rose-800 mb-2">
          8.5 使用面具mask：选择性显示数据
        </h3>
        <p className="text-sm text-rose-600">根据条件筛选和突出显示特定数据段</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Mask模式</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setMaskMode('above')}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  maskMode === 'above'
                    ? 'bg-rose-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                高于阈值
              </button>
              <button
                onClick={() => setMaskMode('below')}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  maskMode === 'below'
                    ? 'bg-rose-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                低于阈值
              </button>
              <button
                onClick={() => setMaskMode('range')}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  maskMode === 'range'
                    ? 'bg-rose-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                区间内
              </button>
            </div>
          </div>

          {maskMode !== 'range' && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                阈值：{threshold.toFixed(1)}
              </label>
              <input
                type="range"
                min="1"
                max="5"
                step="0.1"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full h-2 bg-rose-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>1</span>
                <span>5</span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 p-2 bg-rose-50 rounded text-xs text-rose-700">
          {maskMode === 'above' && `显示 y > ${threshold.toFixed(1)} 的数据段`}
          {maskMode === 'below' && `显示 y < ${threshold.toFixed(1)} 的数据段`}
          {maskMode === 'range' && `显示 2 < y < 4 的数据段`}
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

          {/* 阈值线或区间 */}
          {maskMode === 'range' ? (
            <>
              <rect
                x="60"
                y={400 - 4 * 50}
                width="400"
                height={(4 - 2) * 50}
                fill="#f43f5e"
                opacity="0.1"
              />
              <line x1="60" y1={400 - 2 * 50} x2="460" y2={400 - 2 * 50} stroke="#f43f5e" strokeWidth="1" strokeDasharray="4,2" />
              <line x1="60" y1={400 - 4 * 50} x2="460" y2={400 - 4 * 50} stroke="#f43f5e" strokeWidth="1" strokeDasharray="4,2" />
            </>
          ) : (
            <line
              x1="60"
              y1={400 - threshold * 50}
              x2="460"
              y2={400 - threshold * 50}
              stroke="#f43f5e"
              strokeWidth="2"
              strokeDasharray="8,4"
            />
          )}

          {/* 完整曲线（灰色背景） */}
          <path
            d={data.map((p, i) => {
              const svg = toSVG(p.x, p.y);
              return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
            }).join(' ')}
            stroke="#cbd5e1"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Mask后的曲线段（高亮） */}
          {maskedSegments.map((segment, segIdx) => (
            <path
              key={segIdx}
              d={segment.map((p, i) => {
                const svg = toSVG(p.x, p.y);
                return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
              }).join(' ')}
              stroke="#ef4444"
              strokeWidth="3"
              fill="none"
            />
          ))}
        </svg>
      </div>

      {/* 统计信息 */}
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border-2 border-slate-200">
          <div className="text-sm text-slate-600 mb-1">总数据点</div>
          <div className="text-2xl font-bold text-slate-700">{data.length}</div>
        </div>
        <div className="bg-white rounded-lg p-4 border-2 border-rose-200">
          <div className="text-sm text-rose-600 mb-1">符合条件的点</div>
          <div className="text-2xl font-bold text-rose-700">
            {maskedSegments.reduce((sum, seg) => sum + seg.length, 0)}
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
          <div className="text-sm text-blue-600 mb-1">数据段数</div>
          <div className="text-2xl font-bold text-blue-700">{maskedSegments.length}</div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 10, 100)
y = 3 + 2*np.sin(x*0.6)*np.cos(x*0.2)

# 创建mask
${maskMode === 'above' ? `mask = y > ${threshold.toFixed(1)}` :
  maskMode === 'below' ? `mask = y < ${threshold.toFixed(1)}` :
  `mask = (y > 2) & (y < 4)`}

# 绘制完整曲线（灰色）
plt.plot(x, y, 'lightgray', linewidth=1.5, label='All data')

# 仅绘制满足条件的部分（红色高亮）
plt.plot(x[mask], y[mask], 'r-', linewidth=3, label='Masked data')

# 添加阈值线或区间
${maskMode === 'range' ? 
  `plt.axhspan(2, 4, alpha=0.1, color='red')
plt.axhline(2, color='red', linestyle='--', linewidth=1)
plt.axhline(4, color='red', linestyle='--', linewidth=1)` :
  `plt.axhline(${threshold.toFixed(1)}, color='red', linestyle='--', linewidth=2)`}

plt.xlabel('X')
plt.ylabel('Y')
plt.legend()
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-rose-50 border-l-4 border-rose-400 rounded-r-lg p-3">
        <div className="text-sm text-rose-800">
          <strong>💡 Mask的应用：</strong><br/>
          • <strong>异常检测</strong>：突出显示超出正常范围的数据<br/>
          • <strong>条件筛选</strong>：仅展示符合特定条件的数据段<br/>
          • <strong>数据清洗</strong>：过滤噪声或无效数据<br/>
          • <strong>区间分析</strong>：关注特定值域内的变化<br/>
          • NumPy mask是强大的数组操作工具
        </div>
      </div>
    </div>
  );
}
