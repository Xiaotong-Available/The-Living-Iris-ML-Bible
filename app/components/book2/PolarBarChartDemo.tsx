'use client';

import React, { useState } from 'react';

export default function PolarBarChartDemo() {
  const [chartType, setChartType] = useState<'wind' | 'time' | 'direction'>('wind');

  // 生成不同类型的数据
  const generateData = () => {
    if (chartType === 'wind') {
      // 风向风速数据（8个方向）
      return [
        { label: 'N', angle: 0, value: 25 },
        { label: 'NE', angle: 45, value: 15 },
        { label: 'E', angle: 90, value: 30 },
        { label: 'SE', angle: 135, value: 20 },
        { label: 'S', angle: 180, value: 35 },
        { label: 'SW', angle: 225, value: 40 },
        { label: 'W', angle: 270, value: 28 },
        { label: 'NW', angle: 315, value: 18 }
      ];
    } else if (chartType === 'time') {
      // 24小时数据
      return Array.from({ length: 24 }, (_, i) => ({
        label: `${i}h`,
        angle: (i * 360) / 24,
        value: 20 + 30 * Math.sin((i - 6) * Math.PI / 12) + Math.random() * 10
      }));
    } else {
      // 12个方向
      return Array.from({ length: 12 }, (_, i) => ({
        label: `${i * 30}°`,
        angle: i * 30,
        value: 30 + Math.random() * 40
      }));
    }
  };

  const data = generateData();

  // 计算柱子路径
  const getBarPath = (angle: number, value: number, index: number) => {
    const angleWidth = chartType === 'time' ? 360 / 24 : chartType === 'wind' ? 45 : 30;
    const innerRadius = 40;
    const outerRadius = 40 + value * 1.2;
    
    const startAngle = ((angle - angleWidth / 2) * Math.PI) / 180;
    const endAngle = ((angle + angleWidth / 2) * Math.PI) / 180;
    
    const x1 = 250 + innerRadius * Math.cos(startAngle);
    const y1 = 250 - innerRadius * Math.sin(startAngle);
    const x2 = 250 + outerRadius * Math.cos(startAngle);
    const y2 = 250 - outerRadius * Math.sin(startAngle);
    const x3 = 250 + outerRadius * Math.cos(endAngle);
    const y3 = 250 - outerRadius * Math.sin(endAngle);
    const x4 = 250 + innerRadius * Math.cos(endAngle);
    const y4 = 250 - innerRadius * Math.sin(endAngle);
    
    const largeArcFlag = angleWidth > 180 ? 1 : 0;
    
    return `M ${x1} ${y1} L ${x2} ${y2} A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 0 ${x3} ${y3} L ${x4} ${y4} A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 1 ${x1} ${y1}`;
  };

  // 颜色映射
  const getColor = (value: number, index: number) => {
    if (chartType === 'wind') {
      const colors = ['#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#c026d3', '#db2777', '#f43f5e', '#ef4444'];
      return colors[index % 8];
    }
    const intensity = (value / 80) * 255;
    return `rgb(${255 - intensity}, ${100}, ${intensity})`;
  };

  return (
    <div className="w-full bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border-2 border-rose-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-rose-800 mb-2">
          9.5 极坐标柱状图：环形数据展示
        </h3>
        <p className="text-sm text-rose-600">用柱子高度表示不同方向或时间段的数值</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <label className="block text-sm font-bold text-slate-700 mb-2">图表类型</label>
        <div className="grid md:grid-cols-3 gap-2">
          <button
            onClick={() => setChartType('wind')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              chartType === 'wind'
                ? 'bg-rose-500 text-white shadow-lg'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🌬️ 风向风速
          </button>
          <button
            onClick={() => setChartType('time')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              chartType === 'time'
                ? 'bg-rose-500 text-white shadow-lg'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🕐 24小时
          </button>
          <button
            onClick={() => setChartType('direction')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              chartType === 'direction'
                ? 'bg-rose-500 text-white shadow-lg'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🧭 方向分布
          </button>
        </div>
      </div>

      {/* 极坐标柱状图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="550" viewBox="0 0 500 550" className="border border-slate-200 rounded-lg">
          {/* 同心圆参考线 */}
          {[40, 80, 120, 160].map((r) => (
            <circle
              key={r}
              cx="250"
              cy="250"
              r={r}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray="4,2"
            />
          ))}

          {/* 半径标签 */}
          {[20, 40, 60, 80].map((val, i) => (
            <text
              key={val}
              x="255"
              y={250 - (40 + i * 40)}
              className="text-[10px] fill-slate-500"
            >
              {val}
            </text>
          ))}

          {/* 柱子 */}
          {data.map((item, index) => (
            <g key={index}>
              <path
                d={getBarPath(item.angle, item.value, index)}
                fill={getColor(item.value, index)}
                opacity="0.8"
                stroke="white"
                strokeWidth="1"
              >
                <title>{item.label}: {item.value.toFixed(1)}</title>
              </path>
            </g>
          ))}

          {/* 方向标签 */}
          {data.map((item, index) => {
            const labelAngle = (item.angle * Math.PI) / 180;
            const labelRadius = chartType === 'time' ? 185 : 180;
            const x = 250 + labelRadius * Math.cos(labelAngle);
            const y = 250 - labelRadius * Math.sin(labelAngle);
            
            return (
              <text
                key={`label-${index}`}
                x={x}
                y={y}
                textAnchor="middle"
                className="text-xs fill-slate-700 font-semibold"
              >
                {item.label}
              </text>
            );
          })}

          {/* 中心圆 */}
          <circle cx="250" cy="250" r="40" fill="white" stroke="#cbd5e1" strokeWidth="2" />
          <text x="250" y="255" textAnchor="middle" className="text-sm fill-slate-600 font-bold">
            {chartType === 'wind' ? '风' : chartType === 'time' ? '24h' : '360°'}
          </text>
        </svg>
      </div>

      {/* 统计信息 */}
      <div className="mt-6 grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-3 border-2 border-rose-200">
          <div className="text-xs text-rose-600 mb-1">最大值</div>
          <div className="text-xl font-bold text-rose-700">
            {Math.max(...data.map(d => d.value)).toFixed(1)}
          </div>
          <div className="text-[10px] text-slate-500">
            {data.find(d => d.value === Math.max(...data.map(d => d.value)))?.label}
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-pink-200">
          <div className="text-xs text-pink-600 mb-1">最小值</div>
          <div className="text-xl font-bold text-pink-700">
            {Math.min(...data.map(d => d.value)).toFixed(1)}
          </div>
          <div className="text-[10px] text-slate-500">
            {data.find(d => d.value === Math.min(...data.map(d => d.value)))?.label}
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-purple-200">
          <div className="text-xs text-purple-600 mb-1">平均值</div>
          <div className="text-xl font-bold text-purple-700">
            {(data.reduce((sum, d) => sum + d.value, 0) / data.length).toFixed(1)}
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-violet-200">
          <div className="text-xs text-violet-600 mb-1">总数</div>
          <div className="text-xl font-bold text-violet-700">{data.length}</div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import matplotlib.pyplot as plt
import numpy as np

# 数据
${chartType === 'wind' 
  ? `directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
theta = np.deg2rad([0, 45, 90, 135, 180, 225, 270, 315])
values = [25, 15, 30, 20, 35, 40, 28, 18]
width = np.deg2rad(45)`
  : chartType === 'time'
  ? `hours = np.arange(24)
theta = np.deg2rad(hours * 15)  # 每小时15度
values = 20 + 30*np.sin((hours-6)*np.pi/12) + np.random.rand(24)*10
width = np.deg2rad(15)`
  : `directions = np.arange(12)
theta = np.deg2rad(directions * 30)
values = 30 + np.random.rand(12) * 40
width = np.deg2rad(30)`}

# 创建极坐标柱状图
fig, ax = plt.subplots(subplot_kw={'projection': 'polar'})
bars = ax.bar(theta, values, width=width, bottom=10, alpha=0.8)

# 颜色映射
for bar, value in zip(bars, values):
    bar.set_facecolor(plt.cm.viridis(value / max(values)))

ax.set_title('Polar Bar Chart - ${chartType}')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-rose-50 border-l-4 border-rose-400 rounded-r-lg p-3">
        <div className="text-sm text-rose-800">
          <strong>💡 极坐标柱状图的应用：</strong><br/>
          • <strong>气象学</strong>：风向风速玫瑰图，展示主导风向<br/>
          • <strong>时间数据</strong>：24小时行为模式、周期性活动<br/>
          • <strong>方位分析</strong>：地震方位、交通流向、天线覆盖<br/>
          • <strong>角度分布</strong>：相位分布、方向统计<br/>
          • 柱子高度表示数值，角度表示方向或时间
        </div>
      </div>
    </div>
  );
}
