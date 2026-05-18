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
  { key: 'sepalLength', label: '鑺辫惣闀垮害', symbol: 'X鈧? },
  { key: 'sepalWidth', label: '鑺辫惣瀹藉害', symbol: 'X鈧? },
  { key: 'petalLength', label: '鑺辩摚闀垮害', symbol: 'X鈧? },
  { key: 'petalWidth', label: '鑺辩摚瀹藉害', symbol: 'X鈧? },
];

type QuantileMode = 'quartile' | 'percentile';

export default function QuantilePlay() {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [mode, setMode] = useState<QuantileMode>('quartile');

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

      return {
        data,
        sorted,
        min: sorted[0],
        max: sorted[n - 1],
        q1: percentile(25),
        q2: percentile(50),
        q3: percentile(75),
        p1: percentile(1),
        p99: percentile(99),
        iqr: percentile(75) - percentile(25),
      };
    });
  }, []);

  const current = stats[selectedFeature];
  const feature = features[selectedFeature];

  // Histogram calculation
  const binWidth = 0.2;
  const histMin = 0;
  const histMax = 8;
  const bins = Math.ceil((histMax - histMin) / binWidth);
  
  const histogram = useMemo(() => {
    const counts = new Array(bins).fill(0);
    current.data.forEach(val => {
      const binIdx = Math.floor((val - histMin) / binWidth);
      if (binIdx >= 0 && binIdx < bins) counts[binIdx]++;
    });
    return counts;
  }, [current, bins]);

  // SVG dimensions
  const width = 500;
  const height = 300;
  const padding = { top: 30, right: 20, bottom: 50, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xScale = (val: number) => padding.left + ((val - histMin) / (histMax - histMin)) * chartWidth;
  const yScale = (val: number) => padding.top + chartHeight - (val / 45) * chartHeight;
  const barWidth = chartWidth / bins - 1;

  const quantileLines = mode === 'quartile' 
    ? [
        { value: current.q1, label: 'Q鈧?(25%)', color: '#3b82f6' },
        { value: current.q2, label: 'Q鈧?(50%)', color: '#ef4444' },
        { value: current.q3, label: 'Q鈧?(75%)', color: '#10b981' },
      ]
    : [
        { value: current.p1, label: '1%', color: '#f59e0b' },
        { value: current.q2, label: '50%', color: '#ef4444' },
        { value: current.p99, label: '99%', color: '#8b5cf6' },
      ];

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鍒嗕綅鏁版帰绱㈠櫒</h3>
        <p className="text-sm text-slate-500">瑙傚療鍥涘垎浣嶆暟鍜岀櫨鍒嗕綅鏁板湪鏁版嵁涓殑浣嶇疆</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Mode selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏄剧ず妯″紡</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setMode('quartile')}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                  mode === 'quartile' ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                鍥涘垎浣嶆暟
              </button>
              <button
                onClick={() => setMode('percentile')}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                  mode === 'percentile' ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                鐧惧垎浣嶆暟
              </button>
            </div>
          </div>

          {/* Feature selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨鐗瑰緛</div>
            <div className="grid grid-cols-2 gap-2">
              {features.map((f, idx) => (
                <button
                  key={f.key}
                  onClick={() => setSelectedFeature(idx)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                    selectedFeature === idx
                      ? 'bg-teal-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.symbol} {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stats display */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">{feature.symbol} 鍒嗕綅鏁?/div>
            {mode === 'quartile' ? (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Q鈧?(25%)</span>
                  <span className="font-mono font-medium text-blue-600">{current.q1.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Q鈧?(50% 涓綅鏁?</span>
                  <span className="font-mono font-medium text-red-600">{current.q2.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Q鈧?(75%)</span>
                  <span className="font-mono font-medium text-emerald-600">{current.q3.toFixed(2)}</span>
                </div>
                <div className="border-t border-slate-100 pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">IQR</span>
                    <span className="font-mono font-medium text-teal-600">{current.iqr.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">1% 鍒嗕綅</span>
                  <span className="font-mono font-medium text-amber-600">{current.p1.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">50% 鍒嗕綅</span>
                  <span className="font-mono font-medium text-red-600">{current.q2.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">99% 鍒嗕綅</span>
                  <span className="font-mono font-medium text-violet-600">{current.p99.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>

          {/* IQR formula */}
          {mode === 'quartile' && (
            <div className="bg-teal-100 rounded-lg p-4">
              <div className="text-sm font-medium text-teal-800 mb-2">鍥涘垎浣嶈窛 IQR</div>
              <div className="text-xs text-teal-700 font-mono bg-white/50 rounded p-2">
                IQR = Q鈧?鈭?Q鈧?= {current.q3.toFixed(2)} 鈭?{current.q1.toFixed(2)} = {current.iqr.toFixed(2)}
              </div>
            </div>
          )}
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            {/* Background */}
            <rect x={padding.left} y={padding.top} width={chartWidth} height={chartHeight} fill="#fafafa" stroke="#e2e8f0" />

            {/* IQR range for quartile mode */}
            {mode === 'quartile' && (
              <rect
                x={xScale(current.q1)}
                y={padding.top}
                width={xScale(current.q3) - xScale(current.q1)}
                height={chartHeight}
                fill="#14b8a6"
                fillOpacity={0.15}
              />
            )}

            {/* Histogram bars */}
            {histogram.map((count, i) => {
              const x = histMin + i * binWidth;
              return (
                <rect
                  key={i}
                  x={xScale(x) + 0.5}
                  y={yScale(count)}
                  width={barWidth}
                  height={chartHeight - (yScale(count) - padding.top)}
                  fill="#14b8a6"
                  fillOpacity={0.7}
                  stroke="#0d9488"
                  strokeWidth={0.5}
                />
              );
            })}

            {/* Quantile lines */}
            {quantileLines.map((q, i) => (
              <g key={i}>
                <line
                  x1={xScale(q.value)}
                  y1={padding.top}
                  x2={xScale(q.value)}
                  y2={padding.top + chartHeight}
                  stroke={q.color}
                  strokeWidth={2}
                />
                <text
                  x={xScale(q.value)}
                  y={padding.top - 8}
                  textAnchor="middle"
                  fontSize="9"
                  fill={q.color}
                  fontWeight="bold"
                >
                  {q.label}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1={padding.left} y1={padding.top + chartHeight} x2={width - padding.right} y2={padding.top + chartHeight} stroke="#64748b" />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" />

            {/* X axis labels */}
            {[0, 2, 4, 6, 8].map(val => (
              <text key={val} x={xScale(val)} y={padding.top + chartHeight + 18} textAnchor="middle" fontSize="10" fill="#64748b">{val}</text>
            ))}
            <text x={width / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#475569">{feature.label} {feature.symbol} (cm)</text>

            {/* Y axis labels */}
            {[0, 10, 20, 30, 40].map(val => (
              <text key={val} x={padding.left - 8} y={yScale(val) + 4} textAnchor="end" fontSize="10" fill="#64748b">{val}</text>
            ))}
            <text x={15} y={height / 2} textAnchor="middle" fontSize="11" fill="#475569" transform={`rotate(-90 15 ${height / 2})`}>棰戞暟</text>

            {/* Legend */}
            <g transform={`translate(${width - padding.right - 90}, ${padding.top + 10})`}>
              <rect x={0} y={0} width={85} height={mode === 'quartile' ? 70 : 55} fill="white" fillOpacity={0.9} rx={4} stroke="#e2e8f0" />
              {quantileLines.map((q, i) => (
                <g key={i} transform={`translate(0, ${8 + i * 18})`}>
                  <line x1={8} y1={6} x2={25} y2={6} stroke={q.color} strokeWidth={2} />
                  <text x={30} y={10} fontSize="9" fill="#475569">{q.label}: {q.value.toFixed(2)}</text>
                </g>
              ))}
            </g>
          </svg>

          {/* Data summary */}
          <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">鏈€灏忓€?/div>
              <div className="font-bold text-slate-700">{current.min.toFixed(1)}</div>
            </div>
            <div className="bg-blue-50 rounded p-2">
              <div className="text-blue-600">Q鈧?/div>
              <div className="font-bold text-blue-700">{current.q1.toFixed(2)}</div>
            </div>
            <div className="bg-emerald-50 rounded p-2">
              <div className="text-emerald-600">Q鈧?/div>
              <div className="font-bold text-emerald-700">{current.q3.toFixed(2)}</div>
            </div>
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">鏈€澶у€?/div>
              <div className="font-bold text-slate-700">{current.max.toFixed(1)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鐞嗚В鍒嗕綅鏁?/strong>锛氬垎浣嶆暟灏嗘暟鎹寜姣斾緥鍒掑垎銆俀鈧佽〃绀?5%鐨勬暟鎹皬浜庢鍊硷紝Q鈧?涓綅鏁?琛ㄧず50%锛孮鈧冭〃绀?5%銆?
        <strong>IQR</strong>(鍥涘垎浣嶈窛)琛￠噺鏁版嵁鐨勪腑闂?0%鐨勫垎鏁ｇ▼搴︼紝甯哥敤浜庤瘑鍒紓甯稿€笺€?
      </div>
    </div>
  );
}
