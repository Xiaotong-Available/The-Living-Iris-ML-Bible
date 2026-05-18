'use client';
import { useState, useMemo } from 'react';

// Iris dataset - all 4 features
const irisData = {
  sepalLength: [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9],
  sepalWidth: [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0],
  petalLength: [1.4,1.4,1.3,1.5,1.4,1.7,1.4,1.5,1.4,1.5,1.5,1.6,1.4,1.1,1.2,1.5,1.3,1.4,1.7,1.5,1.7,1.5,1.0,1.7,1.9,1.6,1.6,1.5,1.4,1.6,1.6,1.5,1.5,1.4,1.5,1.2,1.3,1.4,1.3,1.5,1.3,1.3,1.3,1.6,1.9,1.4,1.6,1.4,1.5,1.4,4.7,4.5,4.9,4.0,4.6,4.5,4.7,3.3,4.6,3.9,3.5,4.2,4.0,4.7,3.6,4.4,4.5,4.1,4.5,3.9,4.8,4.0,4.9,4.7,4.3,4.4,4.8,5.0,4.5,3.5,3.8,3.7,3.9,5.1,4.5,4.5,4.7,4.4,4.1,4.0,4.4,4.6,4.0,3.3,4.2,4.2,4.2,4.3,3.0,4.1,6.0,5.1,5.9,5.6,5.8,6.6,4.5,6.3,5.8,6.1,5.1,5.3,5.5,5.0,5.1,5.3,5.5,6.7,6.9,5.0,5.7,4.9,6.7,4.9,5.7,6.0,4.8,4.9,5.6,5.8,6.1,6.4,5.6,5.1,5.6,6.1,5.6,5.5,4.8,5.4,5.6,5.1,5.1,5.9,5.7,5.2,5.0,5.2,5.4,5.1],
  petalWidth: [0.2,0.2,0.2,0.2,0.2,0.4,0.3,0.2,0.2,0.1,0.2,0.2,0.1,0.1,0.2,0.4,0.4,0.3,0.3,0.3,0.2,0.4,0.2,0.5,0.2,0.2,0.4,0.2,0.2,0.2,0.2,0.4,0.1,0.2,0.2,0.2,0.2,0.1,0.2,0.2,0.3,0.3,0.2,0.6,0.4,0.3,0.2,0.2,0.2,0.2,1.4,1.5,1.5,1.3,1.5,1.3,1.6,1.0,1.3,1.4,1.0,1.5,1.0,1.4,1.3,1.4,1.5,1.0,1.5,1.1,1.8,1.3,1.5,1.2,1.3,1.4,1.4,1.7,1.5,1.0,1.1,1.0,1.2,1.6,1.5,1.6,1.5,1.3,1.3,1.3,1.2,1.4,1.2,1.0,1.3,1.2,1.3,1.3,1.1,1.3,2.5,1.9,2.1,1.8,2.2,2.1,1.7,1.8,1.8,2.5,2.0,1.9,2.1,2.0,2.4,2.3,1.8,2.2,2.3,1.5,2.3,2.0,2.0,1.8,2.1,1.8,1.8,1.8,2.1,1.6,1.9,2.0,2.2,1.5,1.4,2.3,2.4,1.8,1.8,2.1,2.4,2.3,1.9,2.3,2.5,2.3,1.9,2.0,2.3,1.8]
};

const features = [
  { key: 'sepalLength', label: '花萼长度', symbol: 'X₁' },
  { key: 'sepalWidth', label: '花萼宽度', symbol: 'X₂' },
  { key: 'petalLength', label: '花瓣长度', symbol: 'X₃' },
  { key: 'petalWidth', label: '花瓣宽度', symbol: 'X₄' },
];

type ViewMode = 'boxplot' | 'violin' | 'swarm';

export default function BoxPlotPlay() {
  const [viewMode, setViewMode] = useState<ViewMode>('boxplot');
  const [showPoints, setShowPoints] = useState(false);

  const stats = useMemo(() => {
    return features.map((f) => {
      const data = irisData[f.key as keyof typeof irisData];
      const sorted = [...data].sort((a, b) => a - b);
      const n = sorted.length;
      
      const percentile = (p: number) => {
        const idx = (p / 100) * (n - 1);
        const lower = Math.floor(idx);
        const upper = Math.ceil(idx);
        if (lower === upper) return sorted[lower];
        return sorted[lower] + (sorted[upper] - sorted[lower]) * (idx - lower);
      };

      const q1 = percentile(25);
      const q2 = percentile(50);
      const q3 = percentile(75);
      const iqr = q3 - q1;
      const lowerWhisker = Math.max(sorted[0], q1 - 1.5 * iqr);
      const upperWhisker = Math.min(sorted[n - 1], q3 + 1.5 * iqr);
      const outliers = data.filter(v => v < lowerWhisker || v > upperWhisker);

      return { data, sorted, q1, q2, q3, iqr, lowerWhisker, upperWhisker, outliers, min: sorted[0], max: sorted[n - 1] };
    });
  }, []);

  // SVG dimensions
  const width = 520;
  const height = 340;
  const padding = { top: 40, right: 30, bottom: 60, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const boxWidth = chartWidth / 4 - 20;

  const yMin = 0, yMax = 8;
  const yScale = (val: number) => padding.top + chartHeight - ((val - yMin) / (yMax - yMin)) * chartHeight;

  // Simple KDE for violin plot
  const getViolinPath = (data: number[], xCenter: number, maxWidth: number) => {
    const bandwidth = 0.3;
    const steps = 40;
    const points: { y: number; density: number }[] = [];
    
    for (let i = 0; i <= steps; i++) {
      const y = yMin + (i / steps) * (yMax - yMin);
      let density = 0;
      data.forEach(d => {
        const u = (y - d) / bandwidth;
        density += Math.exp(-0.5 * u * u) / (bandwidth * Math.sqrt(2 * Math.PI));
      });
      density /= data.length;
      points.push({ y, density });
    }

    const maxDensity = Math.max(...points.map(p => p.density));
    const scale = maxWidth / 2 / maxDensity;

    const leftPath = points.map((p, i) => {
      const x = xCenter - p.density * scale;
      const y = yScale(p.y);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    const rightPath = [...points].reverse().map((p) => {
      const x = xCenter + p.density * scale;
      const y = yScale(p.y);
      return `L ${x} ${y}`;
    }).join(' ');

    return leftPath + ' ' + rightPath + ' Z';
  };

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 箱型图探索器</h3>
        <p className="text-sm text-slate-500">对比箱型图、小提琴图和分布散点图</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* View mode */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">图表类型</div>
            <div className="space-y-2">
              {[
                { mode: 'boxplot' as ViewMode, label: '📦 箱型图', desc: 'Box Plot' },
                { mode: 'violin' as ViewMode, label: '🎻 小提琴图', desc: 'Violin Plot' },
                { mode: 'swarm' as ViewMode, label: '🐝 蜂群图', desc: 'Swarm Plot' },
              ].map(item => (
                <button
                  key={item.mode}
                  onClick={() => setViewMode(item.mode)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm font-medium transition ${
                    viewMode === item.mode
                      ? 'bg-sky-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <div>{item.label}</div>
                  <div className={`text-xs ${viewMode === item.mode ? 'text-sky-100' : 'text-slate-400'}`}>{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Options */}
          {viewMode === 'boxplot' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showPoints} onChange={e => setShowPoints(e.target.checked)} className="accent-sky-500" />
                <span className="text-sm text-slate-700">显示数据点</span>
              </label>
            </div>
          )}

          {/* Legend */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">箱型图结构</div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-slate-600"></div>
                <span className="text-slate-600">上须 (Q₃+1.5×IQR)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-3 bg-sky-200 border border-sky-400"></div>
                <span className="text-slate-600">箱体 (Q₁ ~ Q₃)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-red-500"></div>
                <span className="text-slate-600">中位数 (Q₂)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <span className="text-slate-600">异常值</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-3 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            {/* Background */}
            <rect x={padding.left} y={padding.top} width={chartWidth} height={chartHeight} fill="#fafafa" stroke="#e2e8f0" />

            {/* Grid */}
            {[1, 2, 3, 4, 5, 6, 7].map(val => (
              <line key={val} x1={padding.left} y1={yScale(val)} x2={width - padding.right} y2={yScale(val)} stroke="#f1f5f9" />
            ))}

            {/* Charts */}
            {stats.map((s, i) => {
              const xCenter = padding.left + (i + 0.5) * (chartWidth / 4);

              if (viewMode === 'violin') {
                return (
                  <g key={i}>
                    <path d={getViolinPath(s.data, xCenter, boxWidth)} fill={colors[i]} fillOpacity={0.3} stroke={colors[i]} strokeWidth={1.5} />
                    {/* Median line */}
                    <line x1={xCenter - boxWidth / 3} y1={yScale(s.q2)} x2={xCenter + boxWidth / 3} y2={yScale(s.q2)} stroke="white" strokeWidth={3} />
                    <line x1={xCenter - boxWidth / 3} y1={yScale(s.q2)} x2={xCenter + boxWidth / 3} y2={yScale(s.q2)} stroke={colors[i]} strokeWidth={2} />
                  </g>
                );
              }

              if (viewMode === 'swarm') {
                // Simple jittered points
                return (
                  <g key={i}>
                    {s.data.map((val, j) => {
                      const jitter = (Math.sin(j * 13.7) * 0.5) * boxWidth * 0.4;
                      return (
                        <circle
                          key={j}
                          cx={xCenter + jitter}
                          cy={yScale(val)}
                          r={3}
                          fill={colors[i]}
                          fillOpacity={0.7}
                        />
                      );
                    })}
                  </g>
                );
              }

              // Box plot
              return (
                <g key={i}>
                  {/* Whiskers */}
                  <line x1={xCenter} y1={yScale(s.lowerWhisker)} x2={xCenter} y2={yScale(s.q1)} stroke={colors[i]} strokeWidth={1.5} />
                  <line x1={xCenter} y1={yScale(s.q3)} x2={xCenter} y2={yScale(s.upperWhisker)} stroke={colors[i]} strokeWidth={1.5} />
                  <line x1={xCenter - boxWidth / 4} y1={yScale(s.lowerWhisker)} x2={xCenter + boxWidth / 4} y2={yScale(s.lowerWhisker)} stroke={colors[i]} strokeWidth={1.5} />
                  <line x1={xCenter - boxWidth / 4} y1={yScale(s.upperWhisker)} x2={xCenter + boxWidth / 4} y2={yScale(s.upperWhisker)} stroke={colors[i]} strokeWidth={1.5} />

                  {/* Box */}
                  <rect
                    x={xCenter - boxWidth / 2}
                    y={yScale(s.q3)}
                    width={boxWidth}
                    height={yScale(s.q1) - yScale(s.q3)}
                    fill={colors[i]}
                    fillOpacity={0.2}
                    stroke={colors[i]}
                    strokeWidth={1.5}
                  />

                  {/* Median */}
                  <line x1={xCenter - boxWidth / 2} y1={yScale(s.q2)} x2={xCenter + boxWidth / 2} y2={yScale(s.q2)} stroke="#dc2626" strokeWidth={2} />

                  {/* Outliers */}
                  {s.outliers.map((val, j) => (
                    <circle key={j} cx={xCenter} cy={yScale(val)} r={4} fill="none" stroke="#f97316" strokeWidth={1.5} />
                  ))}

                  {/* Data points */}
                  {showPoints && s.data.map((val, j) => {
                    const jitter = (Math.sin(j * 7.3) * 0.5) * boxWidth * 0.3;
                    return (
                      <circle key={j} cx={xCenter + jitter} cy={yScale(val)} r={2} fill={colors[i]} fillOpacity={0.5} />
                    );
                  })}
                </g>
              );
            })}

            {/* Y axis */}
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" />
            {[0, 2, 4, 6, 8].map(val => (
              <g key={val}>
                <line x1={padding.left - 4} y1={yScale(val)} x2={padding.left} y2={yScale(val)} stroke="#64748b" />
                <text x={padding.left - 8} y={yScale(val) + 4} textAnchor="end" fontSize="10" fill="#64748b">{val}</text>
              </g>
            ))}
            <text x={15} y={height / 2} textAnchor="middle" fontSize="11" fill="#475569" transform={`rotate(-90 15 ${height / 2})`}>值 (cm)</text>

            {/* X axis labels */}
            {features.map((f, i) => {
              const xCenter = padding.left + (i + 0.5) * (chartWidth / 4);
              return (
                <g key={i}>
                  <text x={xCenter} y={height - padding.bottom + 20} textAnchor="middle" fontSize="10" fill="#64748b">{f.symbol}</text>
                  <text x={xCenter} y={height - padding.bottom + 35} textAnchor="middle" fontSize="9" fill="#94a3b8">{f.label}</text>
                </g>
              );
            })}

            {/* Title */}
            <text x={width / 2} y={20} textAnchor="middle" fontSize="13" fill="#334155" fontWeight="500">
              {viewMode === 'boxplot' ? '箱型图' : viewMode === 'violin' ? '小提琴图' : '蜂群图'} - 鸢尾花四特征
            </text>
          </svg>

          {/* Stats table */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-sky-50">
                  <th className="border border-sky-200 px-2 py-1">特征</th>
                  <th className="border border-sky-200 px-2 py-1">Q₁</th>
                  <th className="border border-sky-200 px-2 py-1 text-red-600">Q₂</th>
                  <th className="border border-sky-200 px-2 py-1">Q₃</th>
                  <th className="border border-sky-200 px-2 py-1">IQR</th>
                  <th className="border border-sky-200 px-2 py-1">异常值</th>
                </tr>
              </thead>
              <tbody>
                {stats.map((s, i) => (
                  <tr key={i}>
                    <td className="border border-slate-200 px-2 py-1 font-medium">{features[i].symbol}</td>
                    <td className="border border-slate-200 px-2 py-1 text-center font-mono">{s.q1.toFixed(2)}</td>
                    <td className="border border-slate-200 px-2 py-1 text-center font-mono text-red-600">{s.q2.toFixed(2)}</td>
                    <td className="border border-slate-200 px-2 py-1 text-center font-mono">{s.q3.toFixed(2)}</td>
                    <td className="border border-slate-200 px-2 py-1 text-center font-mono">{s.iqr.toFixed(2)}</td>
                    <td className="border border-slate-200 px-2 py-1 text-center">{s.outliers.length > 0 ? `${s.outliers.length}个` : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>图表对比</strong>：箱型图展示五数概括(min, Q₁, Q₂, Q₃, max)；小提琴图额外显示数据分布密度；蜂群图则展示每个数据点的位置。三种图互为补充。
      </div>
    </div>
  );
}
