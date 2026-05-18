'use client';

import React, { useState } from 'react';

export default function RadarChartDemo() {
  const [compareMode, setCompareMode] = useState(false);

  // 定义维度
  const dimensions = [
    { name: '编程', max: 100 },
    { name: '算法', max: 100 },
    { name: '数据库', max: 100 },
    { name: '网络', max: 100 },
    { name: '设计', max: 100 },
    { name: '沟通', max: 100 }
  ];

  // 数据集
  const data1 = [85, 75, 60, 70, 55, 80];
  const data2 = [70, 90, 80, 60, 75, 65];

  const numDimensions = dimensions.length;
  const centerX = 250;
  const centerY = 250;
  const maxRadius = 120;

  // 计算点的坐标
  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / numDimensions - Math.PI / 2;
    const radius = (value / 100) * maxRadius;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  };

  // 生成雷达图路径
  const getRadarPath = (values: number[]) => {
    return values.map((value, i) => {
      const point = getPoint(i, value);
      return `${i === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
    }).join(' ') + ' Z';
  };

  return (
    <div className="w-full bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-red-800 mb-2">
          9.6 雷达图：多维数据的星形展示
        </h3>
        <p className="text-sm text-red-600">也称蜘蛛图，用于比较多个维度的能力</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={compareMode}
            onChange={(e) => setCompareMode(e.target.checked)}
            className="w-4 h-4 text-red-600"
          />
          <span className="text-sm font-semibold text-slate-700">显示对比数据</span>
        </label>
      </div>

      {/* 雷达图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="550" viewBox="0 0 500 550" className="border border-slate-200 rounded-lg">
          {/* 同心圆网格 */}
          {[20, 40, 60, 80, 100].map((percent) => {
            const r = (percent / 100) * maxRadius;
            return (
              <circle
                key={percent}
                cx={centerX}
                cy={centerY}
                r={r}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            );
          })}

          {/* 径向轴线 */}
          {dimensions.map((dim, i) => {
            const point = getPoint(i, 100);
            return (
              <line
                key={i}
                x1={centerX}
                y1={centerY}
                x2={point.x}
                y2={point.y}
                stroke="#cbd5e1"
                strokeWidth="1"
              />
            );
          })}

          {/* 数据区域2（如果对比模式） */}
          {compareMode && (
            <g>
              <path
                d={getRadarPath(data2)}
                fill="#3b82f6"
                fillOpacity="0.2"
                stroke="#3b82f6"
                strokeWidth="2"
              />
              {data2.map((value, i) => {
                const point = getPoint(i, value);
                return (
                  <circle
                    key={`data2-${i}`}
                    cx={point.x}
                    cy={point.y}
                    r="4"
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth="2"
                  >
                    <title>{dimensions[i].name}: {value}</title>
                  </circle>
                );
              })}
            </g>
          )}

          {/* 数据区域1 */}
          <path
            d={getRadarPath(data1)}
            fill="#ef4444"
            fillOpacity="0.3"
            stroke="#ef4444"
            strokeWidth="2.5"
          />
          {data1.map((value, i) => {
            const point = getPoint(i, value);
            return (
              <circle
                key={`data1-${i}`}
                cx={point.x}
                cy={point.y}
                r="5"
                fill="#ef4444"
                stroke="white"
                strokeWidth="2"
              >
                <title>{dimensions[i].name}: {value}</title>
              </circle>
            );
          })}

          {/* 维度标签 */}
          {dimensions.map((dim, i) => {
            const labelPoint = getPoint(i, 135);
            return (
              <text
                key={`label-${i}`}
                x={labelPoint.x}
                y={labelPoint.y}
                textAnchor="middle"
                className="text-sm fill-slate-700 font-bold"
              >
                {dim.name}
              </text>
            );
          })}

          {/* 刻度标签 */}
          {[25, 50, 75, 100].map((percent) => (
            <text
              key={percent}
              x={centerX + 5}
              y={centerY - (percent / 100) * maxRadius}
              className="text-[10px] fill-slate-500"
            >
              {percent}
            </text>
          ))}

          {/* 图例 */}
          <g transform="translate(350, 30)">
            <rect x="0" y="0" width="130" height={compareMode ? '70' : '40'} fill="white" stroke="#e2e8f0" strokeWidth="1" rx="4" />
            <circle cx="15" cy="20" r="5" fill="#ef4444" />
            <text x="28" y="24" className="text-xs fill-slate-700">候选人 A</text>
            {compareMode && (
              <>
                <circle cx="15" cy="50" r="5" fill="#3b82f6" />
                <text x="28" y="54" className="text-xs fill-slate-700">候选人 B</text>
              </>
            )}
          </g>
        </svg>
      </div>

      {/* 数据表格 */}
      <div className="mt-6 bg-white rounded-lg p-4 border-2 border-red-200">
        <div className="font-bold text-red-800 mb-3">能力评分对比：</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-2 px-3 text-slate-700">维度</th>
                <th className="text-center py-2 px-3 text-red-700">候选人 A</th>
                {compareMode && <th className="text-center py-2 px-3 text-blue-700">候选人 B</th>}
                {compareMode && <th className="text-center py-2 px-3 text-slate-600">差值</th>}
              </tr>
            </thead>
            <tbody>
              {dimensions.map((dim, i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="py-2 px-3 font-semibold">{dim.name}</td>
                  <td className="text-center py-2 px-3 text-red-700">{data1[i]}</td>
                  {compareMode && <td className="text-center py-2 px-3 text-blue-700">{data2[i]}</td>}
                  {compareMode && (
                    <td className={`text-center py-2 px-3 font-semibold ${
                      data1[i] > data2[i] ? 'text-green-600' : data1[i] < data2[i] ? 'text-orange-600' : 'text-slate-500'
                    }`}>
                      {data1[i] > data2[i] ? '+' : ''}{data1[i] - data2[i]}
                    </td>
                  )}
                </tr>
              ))}
              <tr className="border-t-2 border-slate-200 font-bold">
                <td className="py-2 px-3">总分</td>
                <td className="text-center py-2 px-3 text-red-700">
                  {data1.reduce((a, b) => a + b, 0)}
                </td>
                {compareMode && (
                  <td className="text-center py-2 px-3 text-blue-700">
                    {data2.reduce((a, b) => a + b, 0)}
                  </td>
                )}
                {compareMode && (
                  <td className="text-center py-2 px-3">
                    {data1.reduce((a, b) => a + b, 0) - data2.reduce((a, b) => a + b, 0)}
                  </td>
                )}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import matplotlib.pyplot as plt
import numpy as np

# 维度
categories = ['编程', '算法', '数据库', '网络', '设计', '沟通']
N = len(categories)

# 数据
values_A = [85, 75, 60, 70, 55, 80]
values_B = [70, 90, 80, 60, 75, 65]

# 角度
angles = np.linspace(0, 2*np.pi, N, endpoint=False).tolist()
values_A += values_A[:1]  # 闭合
values_B += values_B[:1]
angles += angles[:1]

# 创建雷达图
fig, ax = plt.subplots(figsize=(8, 8), subplot_kw=dict(projection='polar'))

# 绘制数据
ax.plot(angles, values_A, 'o-', linewidth=2, label='候选人 A', color='red')
ax.fill(angles, values_A, alpha=0.25, color='red')

${compareMode ? `ax.plot(angles, values_B, 'o-', linewidth=2, label='候选人 B', color='blue')
ax.fill(angles, values_B, alpha=0.25, color='blue')` : ''}

# 设置标签
ax.set_xticks(angles[:-1])
ax.set_xticklabels(categories)
ax.set_ylim(0, 100)

plt.legend()
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-red-50 border-l-4 border-red-400 rounded-r-lg p-3">
        <div className="text-sm text-red-800">
          <strong>💡 雷达图的应用：</strong><br/>
          • <strong>人才评估</strong>：多维能力对比、绩效评估<br/>
          • <strong>产品对比</strong>：多指标竞品分析<br/>
          • <strong>健康数据</strong>：体检指标、营养摄入<br/>
          • <strong>游戏属性</strong>：角色能力值、装备属性<br/>
          • 适合5-10个维度的数据，过多会导致图形拥挤
        </div>
      </div>
    </div>
  );
}
