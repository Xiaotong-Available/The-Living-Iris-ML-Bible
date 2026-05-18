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

export default function DispersionPlay() {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [showMean, setShowMean] = useState(true);
  const [showSigma1, setShowSigma1] = useState(true);
  const [showSigma2, setShowSigma2] = useState(false);

  const stats = useMemo(() => {
    return features.map((f, idx) => {
      const data = irisData[f.key as keyof typeof irisData];
      const n = data.length;
      const mean = data.reduce((a, b) => a + b, 0) / n;
      const variance = data.reduce((sum, x) => sum + (x - mean) ** 2, 0) / n;
      const std = Math.sqrt(variance);
      const min = Math.min(...data);
      const max = Math.max(...data);
      const range = max - min;
      return { mean, variance, std, min, max, range, data };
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

  const maxCount = Math.max(...histogram);

  // SVG dimensions
  const width = 500;
  const height = 300;
  const padding = { top: 30, right: 20, bottom: 50, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xScale = (val: number) => padding.left + ((val - histMin) / (histMax - histMin)) * chartWidth;
  const yScale = (val: number) => padding.top + chartHeight - (val / 45) * chartHeight;
  const barWidth = chartWidth / bins - 1;

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鍒嗘暎搴﹂噺鎺㈢储鍣?/h3>
        <p className="text-sm text-slate-500">瑙傚療鏁版嵁鐨勫垎鏁ｇ▼搴︼細鏋佸樊銆佹柟宸€佹爣鍑嗗樊</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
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
                      ? 'bg-violet-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.symbol} {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Display options */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏄剧ず閫夐」</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showMean} onChange={e => setShowMean(e.target.checked)} className="accent-violet-500" />
                <span className="text-sm text-slate-700">鍧囧€?渭</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showSigma1} onChange={e => setShowSigma1(e.target.checked)} className="accent-violet-500" />
                <span className="text-sm text-slate-700">渭 卤 蟽 (68%)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showSigma2} onChange={e => setShowSigma2(e.target.checked)} className="accent-violet-500" />
                <span className="text-sm text-slate-700">渭 卤 2蟽 (95%)</span>
              </label>
            </div>
          </div>

          {/* Stats display */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">{feature.symbol} 缁熻閲?/div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">鍧囧€?渭</span>
                <span className="font-mono font-medium text-violet-600">{current.mean.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">鏂瑰樊 蟽虏</span>
                <span className="font-mono font-medium text-violet-600">{current.variance.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">鏍囧噯宸?蟽</span>
                <span className="font-mono font-medium text-violet-600">{current.std.toFixed(3)}</span>
              </div>
              <div className="border-t border-slate-100 pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">鏈€灏忓€?/span>
                  <span className="font-mono text-slate-600">{current.min.toFixed(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">鏈€澶у€?/span>
                  <span className="font-mono text-slate-600">{current.max.toFixed(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">鏋佸樊</span>
                  <span className="font-mono font-medium text-orange-600">{current.range.toFixed(1)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            {/* Background */}
            <rect x={padding.left} y={padding.top} width={chartWidth} height={chartHeight} fill="#fafafa" stroke="#e2e8f0" />

            {/* 蟽 ranges background */}
            {showSigma2 && (
              <rect
                x={xScale(current.mean - 2 * current.std)}
                y={padding.top}
                width={xScale(current.mean + 2 * current.std) - xScale(current.mean - 2 * current.std)}
                height={chartHeight}
                fill="#c4b5fd"
                fillOpacity={0.2}
              />
            )}
            {showSigma1 && (
              <rect
                x={xScale(current.mean - current.std)}
                y={padding.top}
                width={xScale(current.mean + current.std) - xScale(current.mean - current.std)}
                height={chartHeight}
                fill="#8b5cf6"
                fillOpacity={0.2}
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
                  fill="#8b5cf6"
                  fillOpacity={0.7}
                  stroke="#7c3aed"
                  strokeWidth={0.5}
                />
              );
            })}

            {/* Mean line */}
            {showMean && (
              <line
                x1={xScale(current.mean)}
                y1={padding.top}
                x2={xScale(current.mean)}
                y2={padding.top + chartHeight}
                stroke="#dc2626"
                strokeWidth={2}
              />
            )}

            {/* 蟽 lines */}
            {showSigma1 && (
              <>
                <line x1={xScale(current.mean - current.std)} y1={padding.top} x2={xScale(current.mean - current.std)} y2={padding.top + chartHeight} stroke="#dc2626" strokeWidth={1.5} strokeDasharray="4 2" />
                <line x1={xScale(current.mean + current.std)} y1={padding.top} x2={xScale(current.mean + current.std)} y2={padding.top + chartHeight} stroke="#dc2626" strokeWidth={1.5} strokeDasharray="4 2" />
              </>
            )}

            {/* 2蟽 lines */}
            {showSigma2 && (
              <>
                <line x1={xScale(current.mean - 2 * current.std)} y1={padding.top} x2={xScale(current.mean - 2 * current.std)} y2={padding.top + chartHeight} stroke="#dc2626" strokeWidth={1} strokeDasharray="2 2" />
                <line x1={xScale(current.mean + 2 * current.std)} y1={padding.top} x2={xScale(current.mean + 2 * current.std)} y2={padding.top + chartHeight} stroke="#dc2626" strokeWidth={1} strokeDasharray="2 2" />
              </>
            )}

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
            <g transform={`translate(${padding.left + 10}, ${padding.top + 10})`}>
              <rect x={0} y={0} width={100} height={showSigma2 ? 70 : (showSigma1 ? 50 : 30)} fill="white" fillOpacity={0.9} rx={4} stroke="#e2e8f0" />
              {showMean && (
                <g>
                  <line x1={8} y1={12} x2={25} y2={12} stroke="#dc2626" strokeWidth={2} />
                  <text x={30} y={16} fontSize="9" fill="#475569">渭 = {current.mean.toFixed(2)}</text>
                </g>
              )}
              {showSigma1 && (
                <g transform="translate(0, 20)">
                  <rect x={8} y={4} width={17} height={10} fill="#8b5cf6" fillOpacity={0.3} />
                  <text x={30} y={12} fontSize="9" fill="#475569">渭 卤 蟽</text>
                </g>
              )}
              {showSigma2 && (
                <g transform="translate(0, 40)">
                  <rect x={8} y={4} width={17} height={10} fill="#c4b5fd" fillOpacity={0.3} />
                  <text x={30} y={12} fontSize="9" fill="#475569">渭 卤 2蟽</text>
                </g>
              )}
            </g>
          </svg>

          {/* Range indicator */}
          <div className="mt-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-3">
            <div className="flex items-center justify-between text-sm">
              <div className="text-orange-700">
                <span className="font-medium">鏋佸樊 (Range)</span> = max - min
              </div>
              <div className="font-mono font-bold text-orange-600">
                {current.max.toFixed(1)} - {current.min.toFixed(1)} = {current.range.toFixed(1)} cm
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 68-95-99.7 rule */}
      <div className="mt-4 bg-white rounded-lg p-4 shadow-sm">
        <div className="text-sm font-medium text-slate-700 mb-3">馃搻 68-95-99.7 娉曞垯锛堟鎬佸垎甯冿級</div>
        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div className="bg-violet-100 rounded-lg p-3">
            <div className="text-violet-800 font-bold">渭 卤 蟽</div>
            <div className="text-2xl font-bold text-violet-600">68%</div>
            <div className="text-violet-600 text-xs">鐨勬暟鎹?/div>
          </div>
          <div className="bg-violet-50 rounded-lg p-3">
            <div className="text-violet-800 font-bold">渭 卤 2蟽</div>
            <div className="text-2xl font-bold text-violet-500">95%</div>
            <div className="text-violet-500 text-xs">鐨勬暟鎹?/div>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <div className="text-purple-800 font-bold">渭 卤 3蟽</div>
            <div className="text-2xl font-bold text-purple-500">99.7%</div>
            <div className="text-purple-500 text-xs">鐨勬暟鎹?/div>
          </div>
        </div>
      </div>
    </div>
  );
}
