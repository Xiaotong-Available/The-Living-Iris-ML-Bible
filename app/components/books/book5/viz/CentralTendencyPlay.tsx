'use client';
import { useState, useMemo } from 'react';

// Iris dataset
const irisData = {
  sepalLength: [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9],
  sepalWidth: [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0],
  species: Array(50).fill('setosa').concat(Array(50).fill('versicolor')).concat(Array(50).fill('virginica'))
};

const speciesInfo = [
  { name: 'setosa', label: '山鸢尾', color: '#3b82f6' },
  { name: 'versicolor', label: '变色鸢尾', color: '#f59e0b' },
  { name: 'virginica', label: '维吉尼亚鸢尾', color: '#10b981' },
];

export default function CentralTendencyPlay() {
  const [showClassMeans, setShowClassMeans] = useState(false);
  const [highlightMean, setHighlightMean] = useState(true);

  // Calculate statistics
  const stats = useMemo(() => {
    const x1 = irisData.sepalLength;
    const x2 = irisData.sepalWidth;
    const n = x1.length;

    // Overall mean
    const mean1 = x1.reduce((a, b) => a + b, 0) / n;
    const mean2 = x2.reduce((a, b) => a + b, 0) / n;

    // Class means
    const classMeans: Record<string, { x1: number; x2: number }> = {};
    speciesInfo.forEach(sp => {
      const indices = irisData.species.map((s, i) => s === sp.name ? i : -1).filter(i => i >= 0);
      classMeans[sp.name] = {
        x1: indices.reduce((sum, i) => sum + x1[i], 0) / indices.length,
        x2: indices.reduce((sum, i) => sum + x2[i], 0) / indices.length,
      };
    });

    // Median
    const sorted1 = [...x1].sort((a, b) => a - b);
    const sorted2 = [...x2].sort((a, b) => a - b);
    const median1 = (sorted1[74] + sorted1[75]) / 2;
    const median2 = (sorted2[74] + sorted2[75]) / 2;

    return { mean1, mean2, classMeans, median1, median2, n };
  }, []);

  // SVG dimensions
  const width = 480;
  const height = 380;
  const padding = { top: 40, right: 30, bottom: 50, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = 4, xMax = 8.5;
  const yMin = 1.8, yMax = 4.6;

  const xScale = (val: number) => padding.left + ((val - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (val: number) => padding.top + chartHeight - ((val - yMin) / (yMax - yMin)) * chartHeight;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 集中度量探索器</h3>
        <p className="text-sm text-slate-500">观察均值和质心在数据中的位置</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">显示选项</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={highlightMean}
                  onChange={(e) => setHighlightMean(e.target.checked)}
                  className="accent-rose-500"
                />
                <span className="text-sm text-slate-700">显示总体均值 (质心)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showClassMeans}
                  onChange={(e) => setShowClassMeans(e.target.checked)}
                  className="accent-rose-500"
                />
                <span className="text-sm text-slate-700">显示各类别质心</span>
              </label>
            </div>
          </div>

          {/* Overall stats */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">总体均值</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">μ₁ (花萼长度)</span>
                <span className="font-mono font-medium text-rose-600">{stats.mean1.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">μ₂ (花萼宽度)</span>
                <span className="font-mono font-medium text-rose-600">{stats.mean2.toFixed(3)}</span>
              </div>
            </div>
          </div>

          {/* Class means */}
          {showClassMeans && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3">各类别质心</div>
              <div className="space-y-3 text-xs">
                {speciesInfo.map(sp => (
                  <div key={sp.name} className="p-2 rounded-lg" style={{ backgroundColor: `${sp.color}15` }}>
                    <div className="font-medium mb-1" style={{ color: sp.color }}>{sp.label}</div>
                    <div className="flex justify-between text-slate-600">
                      <span>μ₁ = {stats.classMeans[sp.name].x1.toFixed(3)}</span>
                      <span>μ₂ = {stats.classMeans[sp.name].x2.toFixed(3)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formula */}
          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">均值公式</div>
            <div className="text-xs text-rose-700 font-mono bg-white/50 rounded p-2">
              μ = (1/n) Σxᵢ
            </div>
            <div className="text-xs text-rose-600 mt-2">
              n = {stats.n} 个样本
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            {/* Background */}
            <rect x={padding.left} y={padding.top} width={chartWidth} height={chartHeight} fill="#fafafa" stroke="#e2e8f0" />

            {/* Grid */}
            {[0.25, 0.5, 0.75].map(ratio => (
              <g key={ratio}>
                <line x1={padding.left + ratio * chartWidth} y1={padding.top} x2={padding.left + ratio * chartWidth} y2={padding.top + chartHeight} stroke="#f1f5f9" />
                <line x1={padding.left} y1={padding.top + ratio * chartHeight} x2={padding.left + chartWidth} y2={padding.top + ratio * chartHeight} stroke="#f1f5f9" />
              </g>
            ))}

            {/* Mean lines */}
            {highlightMean && (
              <>
                <line x1={xScale(stats.mean1)} y1={padding.top} x2={xScale(stats.mean1)} y2={padding.top + chartHeight} stroke="#e11d48" strokeWidth={2} strokeDasharray="6 3" />
                <line x1={padding.left} y1={yScale(stats.mean2)} x2={padding.left + chartWidth} y2={yScale(stats.mean2)} stroke="#e11d48" strokeWidth={2} strokeDasharray="6 3" />
              </>
            )}

            {/* Data points */}
            {irisData.sepalLength.map((x, i) => {
              const sp = speciesInfo.find(s => s.name === irisData.species[i])!;
              return (
                <circle
                  key={i}
                  cx={xScale(x)}
                  cy={yScale(irisData.sepalWidth[i])}
                  r={4}
                  fill={showClassMeans ? sp.color : '#94a3b8'}
                  fillOpacity={0.6}
                />
              );
            })}

            {/* Overall centroid */}
            {highlightMean && (
              <g>
                <circle cx={xScale(stats.mean1)} cy={yScale(stats.mean2)} r={10} fill="#e11d48" stroke="white" strokeWidth={2} />
                <text x={xScale(stats.mean1)} y={yScale(stats.mean2) + 4} textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">μ</text>
              </g>
            )}

            {/* Class centroids */}
            {showClassMeans && speciesInfo.map(sp => (
              <g key={sp.name}>
                <circle cx={xScale(stats.classMeans[sp.name].x1)} cy={yScale(stats.classMeans[sp.name].x2)} r={8} fill={sp.color} stroke="white" strokeWidth={2} />
                <text x={xScale(stats.classMeans[sp.name].x1)} y={yScale(stats.classMeans[sp.name].x2) + 3} textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">×</text>
              </g>
            ))}

            {/* Axes */}
            <line x1={padding.left} y1={padding.top + chartHeight} x2={width - padding.right} y2={padding.top + chartHeight} stroke="#64748b" />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" />

            {/* X axis labels */}
            {[4, 5, 6, 7, 8].map(val => (
              <text key={val} x={xScale(val)} y={padding.top + chartHeight + 18} textAnchor="middle" fontSize="10" fill="#64748b">{val}</text>
            ))}
            <text x={width / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#475569">花萼长度 X₁ (cm)</text>

            {/* Y axis labels */}
            {[2, 2.5, 3, 3.5, 4, 4.5].map(val => (
              <text key={val} x={padding.left - 8} y={yScale(val) + 4} textAnchor="end" fontSize="10" fill="#64748b">{val}</text>
            ))}
            <text x={15} y={height / 2} textAnchor="middle" fontSize="11" fill="#475569" transform={`rotate(-90 15 ${height / 2})`}>花萼宽度 X₂ (cm)</text>

            {/* Title */}
            <text x={width / 2} y={22} textAnchor="middle" fontSize="13" fill="#334155" fontWeight="500">
              均值与质心可视化
            </text>

            {/* Legend */}
            {highlightMean && (
              <g transform={`translate(${padding.left + 10}, ${padding.top + 10})`}>
                <rect x={0} y={0} width={120} height={showClassMeans ? 90 : 30} fill="white" fillOpacity={0.9} rx={4} stroke="#e2e8f0" />
                <circle cx={12} cy={15} r={6} fill="#e11d48" />
                <text x={24} y={19} fontSize="10" fill="#475569">总体质心 (μ₁, μ₂)</text>
                {showClassMeans && speciesInfo.map((sp, i) => (
                  <g key={sp.name} transform={`translate(0, ${20 + i * 20})`}>
                    <circle cx={12} cy={15} r={5} fill={sp.color} />
                    <text x={24} y={19} fontSize="9" fill="#475569">{sp.label}质心</text>
                  </g>
                ))}
              </g>
            )}
          </svg>

          {/* Stats summary */}
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">中位数 X₁</div>
              <div className="font-bold text-slate-700">{stats.median1.toFixed(2)}</div>
            </div>
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">中位数 X₂</div>
              <div className="font-bold text-slate-700">{stats.median2.toFixed(2)}</div>
            </div>
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">样本数</div>
              <div className="font-bold text-slate-700">{stats.n}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>理解质心</strong>：质心是所有数据点的"重心"，由各维度均值组成。在二维空间中，质心 (μ₁, μ₂) 表示数据的中心位置。
        对于有标签数据，每个类别都有自己的质心，称为<strong>类质心</strong>，是聚类分析的重要概念。
      </div>
    </div>
  );
}
