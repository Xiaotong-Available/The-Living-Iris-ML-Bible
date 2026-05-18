'use client';

import React, { useState } from 'react';

export default function SeabornIrisScatter() {
  const [xAxis, setXAxis] = useState<'sepal_length' | 'sepal_width' | 'petal_length' | 'petal_width'>('sepal_length');
  const [yAxis, setYAxis] = useState<'sepal_length' | 'sepal_width' | 'petal_length' | 'petal_width'>('sepal_width');
  const [showLegend, setShowLegend] = useState(true);

  // 鸢尾花数据（简化版本）
  const irisData = [
    // Setosa (蓝色)
    ...Array.from({ length: 15 }, (_, i) => ({
      sepal_length: 5.0 + Math.random() * 0.8,
      sepal_width: 3.4 + Math.random() * 0.4,
      petal_length: 1.4 + Math.random() * 0.3,
      petal_width: 0.2 + Math.random() * 0.1,
      species: 'setosa' as const,
      color: '#3b82f6'
    })),
    // Versicolor (绿色)
    ...Array.from({ length: 15 }, (_, i) => ({
      sepal_length: 5.9 + Math.random() * 0.7,
      sepal_width: 2.7 + Math.random() * 0.4,
      petal_length: 4.2 + Math.random() * 0.5,
      petal_width: 1.3 + Math.random() * 0.2,
      species: 'versicolor' as const,
      color: '#10b981'
    })),
    // Virginica (红色)
    ...Array.from({ length: 15 }, (_, i) => ({
      sepal_length: 6.5 + Math.random() * 0.7,
      sepal_width: 3.0 + Math.random() * 0.4,
      petal_length: 5.5 + Math.random() * 0.6,
      petal_width: 2.0 + Math.random() * 0.3,
      species: 'virginica' as const,
      color: '#ef4444'
    }))
  ];

  const features = [
    { key: 'sepal_length', label: '花萼长度', range: [4, 8] },
    { key: 'sepal_width', label: '花萼宽度', range: [2, 4.5] },
    { key: 'petal_length', label: '花瓣长度', range: [1, 7] },
    { key: 'petal_width', label: '花瓣宽度', range: [0, 3] }
  ];

  const xFeature = features.find(f => f.key === xAxis)!;
  const yFeature = features.find(f => f.key === yAxis)!;

  const toSVG = (x: number, y: number) => ({
    x: ((x - xFeature.range[0]) / (xFeature.range[1] - xFeature.range[0])) * 350 + 70,
    y: 420 - ((y - yFeature.range[0]) / (yFeature.range[1] - yFeature.range[0])) * 350
  });

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-purple-800 mb-2">
          7.2 Seaborn鸢尾花散点图：多维数据可视化
        </h3>
        <p className="text-sm text-purple-600">使用seaborn.scatterplot()展示鸢尾花数据集</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">X轴特征</label>
            <select
              value={xAxis}
              onChange={(e) => setXAxis(e.target.value as any)}
              className="w-full px-3 py-2 border-2 border-purple-300 rounded-lg font-semibold text-purple-700 focus:outline-none focus:border-purple-500"
            >
              {features.map(f => (
                <option key={f.key} value={f.key}>{f.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Y轴特征</label>
            <select
              value={yAxis}
              onChange={(e) => setYAxis(e.target.value as any)}
              className="w-full px-3 py-2 border-2 border-purple-300 rounded-lg font-semibold text-purple-700 focus:outline-none focus:border-purple-500"
            >
              {features.map(f => (
                <option key={f.key} value={f.key}>{f.label}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showLegend}
                onChange={(e) => setShowLegend(e.target.checked)}
                className="w-4 h-4 text-purple-600"
              />
              <span className="text-sm font-semibold text-slate-700">显示图例</span>
            </label>
          </div>
        </div>
      </div>

      {/* 散点图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="500" viewBox="0 0 550 500" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="70" y1="420" x2="420" y2="420" stroke="#94a3b8" strokeWidth="2" />
          <line x1="70" y1="70" x2="70" y2="420" stroke="#94a3b8" strokeWidth="2" />
          
          {/* X轴刻度 */}
          {Array.from({ length: 5 }, (_, i) => {
            const val = xFeature.range[0] + (xFeature.range[1] - xFeature.range[0]) * i / 4;
            const x = 70 + (i / 4) * 350;
            return (
              <g key={`x-${i}`}>
                <line x1={x} y1="420" x2={x} y2="425" stroke="#94a3b8" strokeWidth="1" />
                <text x={x} y="440" textAnchor="middle" className="text-xs fill-slate-600">
                  {val.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Y轴刻度 */}
          {Array.from({ length: 5 }, (_, i) => {
            const val = yFeature.range[0] + (yFeature.range[1] - yFeature.range[0]) * i / 4;
            const y = 420 - (i / 4) * 350;
            return (
              <g key={`y-${i}`}>
                <line x1="65" y1={y} x2="70" y2={y} stroke="#94a3b8" strokeWidth="1" />
                <text x="55" y={y + 4} textAnchor="end" className="text-xs fill-slate-600">
                  {val.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* 轴标签 */}
          <text x="245" y="470" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
            {xFeature.label}
          </text>
          <text x="20" y="245" textAnchor="middle" transform="rotate(-90, 20, 245)" className="text-sm fill-slate-700 font-semibold">
            {yFeature.label}
          </text>

          {/* 散点 */}
          {irisData.map((point, idx) => {
            const svgPoint = toSVG(point[xAxis], point[yAxis]);
            return (
              <circle
                key={idx}
                cx={svgPoint.x}
                cy={svgPoint.y}
                r="5"
                fill={point.color}
                opacity="0.7"
                className="transition-all duration-300"
              >
                <title>{`${point.species}\n${xFeature.label}: ${point[xAxis].toFixed(2)}\n${yFeature.label}: ${point[yAxis].toFixed(2)}`}</title>
              </circle>
            );
          })}

          {/* 图例 */}
          {showLegend && (
            <g transform="translate(440, 80)">
              <rect x="0" y="0" width="100" height="110" fill="white" stroke="#e2e8f0" strokeWidth="1" rx="4" />
              <text x="10" y="20" className="text-xs fill-slate-700 font-bold">物种</text>
              
              {['setosa', 'versicolor', 'virginica'].map((species, idx) => {
                const colors = ['#3b82f6', '#10b981', '#ef4444'];
                const labels = ['山鸢尾', '变色鸢尾', '维吉尼亚鸢尾'];
                return (
                  <g key={species} transform={`translate(10, ${35 + idx * 25})`}>
                    <circle cx="8" cy="0" r="5" fill={colors[idx]} opacity="0.7" />
                    <text x="20" y="4" className="text-xs fill-slate-700">{labels[idx]}</text>
                  </g>
                );
              })}
            </g>
          )}
        </svg>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码（Seaborn）：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import seaborn as sns
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris

# 加载鸢尾花数据
iris = load_iris(as_frame=True)
df = iris.frame

# 绘制散点图
sns.scatterplot(data=df, 
                x='${xAxis}', 
                y='${yAxis}', 
                hue='target',
                palette='Set1',
                alpha=0.7)
plt.xlabel('${xFeature.label}')
plt.ylabel('${yFeature.label}')
plt.title('鸢尾花散点图')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-purple-50 border-l-4 border-purple-400 rounded-r-lg p-3">
        <div className="text-sm text-purple-800">
          <strong>💡 Seaborn优势：</strong><br/>
          • 自动为不同类别分配颜色（hue参数）<br/>
          • 内置多种美观的配色方案（palette）<br/>
          • 更高级的API，代码更简洁<br/>
          • 自动生成图例
        </div>
      </div>
    </div>
  );
}
