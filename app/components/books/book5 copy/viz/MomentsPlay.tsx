'use client';
import { useState, useMemo } from 'react';

// Generate sample distributions for demonstration
const generateData = (type: 'normal' | 'rightSkew' | 'leftSkew' | 'leptokurtic' | 'platykurtic', n = 200) => {
  const data: number[] = [];
  for (let i = 0; i < n; i++) {
    let val: number;
    const u1 = Math.random();
    const u2 = Math.random();
    const normal = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    
    switch (type) {
      case 'rightSkew':
        val = Math.exp(normal * 0.5 + 1);
        break;
      case 'leftSkew':
        val = 10 - Math.exp(normal * 0.5 + 1);
        break;
      case 'leptokurtic':
        val = normal * (Math.random() < 0.1 ? 3 : 0.8) + 5;
        break;
      case 'platykurtic':
        val = (Math.random() - 0.5) * 6 + 5;
        break;
      default:
        val = normal + 5;
    }
    data.push(Math.max(0, Math.min(10, val)));
  }
  return data;
};

const distributions = [
  { key: 'normal', label: '姝ｆ€佸垎甯?, desc: '瀵圭О锛孲鈮?' },
  { key: 'rightSkew', label: '鍙冲亸鍒嗗竷', desc: '姝ｅ亸搴︼紝S>0' },
  { key: 'leftSkew', label: '宸﹀亸鍒嗗竷', desc: '璐熷亸搴︼紝S<0' },
  { key: 'leptokurtic', label: '灏栧嘲鍒嗗竷', desc: '楂樺嘲搴︼紝K>3' },
  { key: 'platykurtic', label: '骞冲嘲鍒嗗竷', desc: '浣庡嘲搴︼紝K<3' },
];

export default function MomentsPlay() {
  const [selectedDist, setSelectedDist] = useState(0);
  const [seed, setSeed] = useState(0);

  const data = useMemo(() => {
    return generateData(distributions[selectedDist].key as any);
  }, [selectedDist, seed]);

  const stats = useMemo(() => {
    const n = data.length;
    const mean = data.reduce((a, b) => a + b, 0) / n;
    const variance = data.reduce((sum, x) => sum + (x - mean) ** 2, 0) / n;
    const std = Math.sqrt(variance);
    
    const m3 = data.reduce((sum, x) => sum + ((x - mean) / std) ** 3, 0) / n;
    const m4 = data.reduce((sum, x) => sum + ((x - mean) / std) ** 4, 0) / n;
    
    return { mean, variance, std, skewness: m3, kurtosis: m4, excessKurtosis: m4 - 3 };
  }, [data]);

  // Histogram
  const binWidth = 0.5;
  const histMin = 0, histMax = 10;
  const bins = Math.ceil((histMax - histMin) / binWidth);
  
  const histogram = useMemo(() => {
    const counts = new Array(bins).fill(0);
    data.forEach(val => {
      const binIdx = Math.floor((val - histMin) / binWidth);
      if (binIdx >= 0 && binIdx < bins) counts[binIdx]++;
    });
    return counts;
  }, [data, bins]);

  const maxCount = Math.max(...histogram);

  // SVG dimensions
  const width = 480;
  const height = 280;
  const padding = { top: 30, right: 20, bottom: 50, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xScale = (val: number) => padding.left + ((val - histMin) / (histMax - histMin)) * chartWidth;
  const yScale = (val: number) => padding.top + chartHeight - (val / (maxCount + 5)) * chartHeight;
  const barWidth = chartWidth / bins - 1;

  const getSkewnessColor = (s: number) => s > 0.3 ? '#f59e0b' : s < -0.3 ? '#3b82f6' : '#10b981';
  const getKurtosisColor = (k: number) => k > 3.5 ? '#ef4444' : k < 2.5 ? '#8b5cf6' : '#10b981';

  return (
    <div className="bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 涓績璺濇帰绱㈠櫒</h3>
        <p className="text-sm text-slate-500">瑙傚療鍋忓害鍜屽嘲搴﹀浣曟弿杩板垎甯冨舰鐘?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Distribution selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨鍒嗗竷绫诲瀷</div>
            <div className="space-y-2">
              {distributions.map((d, idx) => (
                <button
                  key={d.key}
                  onClick={() => setSelectedDist(idx)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm transition ${
                    selectedDist === idx
                      ? 'bg-fuchsia-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <div className="font-medium">{d.label}</div>
                  <div className={`text-xs ${selectedDist === idx ? 'text-fuchsia-100' : 'text-slate-400'}`}>{d.desc}</div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setSeed(s => s + 1)}
              className="w-full mt-3 px-3 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-xs text-slate-600 transition"
            >
              馃攧 閲嶆柊鐢熸垚
            </button>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">缁熻閲?/div>
            <div className="space-y-3 text-sm">
              <div>
                <div className="flex justify-between">
                  <span className="text-slate-500">鍧囧€?渭 (1闃?</span>
                  <span className="font-mono font-medium">{stats.mean.toFixed(3)}</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="text-slate-500">鏂瑰樊 蟽虏 (2闃?</span>
                  <span className="font-mono font-medium">{stats.variance.toFixed(3)}</span>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">鍋忓害 S (3闃?</span>
                  <span className="font-mono font-bold" style={{ color: getSkewnessColor(stats.skewness) }}>
                    {stats.skewness.toFixed(3)}
                  </span>
                </div>
                <div className="text-xs mt-1" style={{ color: getSkewnessColor(stats.skewness) }}>
                  {stats.skewness > 0.3 ? '鈫?鍙冲亸' : stats.skewness < -0.3 ? '鈫?宸﹀亸' : '鈮?瀵圭О'}
                </div>
              </div>
              <div className="border-t border-slate-100 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">宄板害 K (4闃?</span>
                  <span className="font-mono font-bold" style={{ color: getKurtosisColor(stats.kurtosis) }}>
                    {stats.kurtosis.toFixed(3)}
                  </span>
                </div>
                <div className="text-xs mt-1" style={{ color: getKurtosisColor(stats.kurtosis) }}>
                  {stats.kurtosis > 3.5 ? '灏栧嘲鍘氬熬' : stats.kurtosis < 2.5 ? '骞冲嘲钖勫熬' : '鈮?姝ｆ€?}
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
                  fill="#d946ef"
                  fillOpacity={0.6}
                  stroke="#c026d3"
                  strokeWidth={0.5}
                />
              );
            })}

            {/* Mean line */}
            <line x1={xScale(stats.mean)} y1={padding.top} x2={xScale(stats.mean)} y2={padding.top + chartHeight} stroke="#dc2626" strokeWidth={2} />
            <text x={xScale(stats.mean)} y={padding.top - 8} textAnchor="middle" fontSize="9" fill="#dc2626" fontWeight="bold">渭</text>

            {/* Axes */}
            <line x1={padding.left} y1={padding.top + chartHeight} x2={width - padding.right} y2={padding.top + chartHeight} stroke="#64748b" />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" />

            {/* X axis labels */}
            {[0, 2, 4, 6, 8, 10].map(val => (
              <text key={val} x={xScale(val)} y={padding.top + chartHeight + 18} textAnchor="middle" fontSize="10" fill="#64748b">{val}</text>
            ))}
            <text x={width / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#475569">鍊?/text>

            {/* Title */}
            <text x={width / 2} y={18} textAnchor="middle" fontSize="12" fill="#334155" fontWeight="500">
              {distributions[selectedDist].label}
            </text>

            {/* Skewness indicator */}
            <g transform={`translate(${width - padding.right - 80}, ${padding.top + 10})`}>
              <rect x={0} y={0} width={75} height={45} fill="white" fillOpacity={0.9} rx={4} stroke="#e2e8f0" />
              <text x={8} y={16} fontSize="9" fill="#64748b">鍋忓害 S</text>
              <text x={8} y={30} fontSize="11" fontWeight="bold" fill={getSkewnessColor(stats.skewness)}>{stats.skewness.toFixed(2)}</text>
              <text x={8} y={42} fontSize="9" fill="#64748b">宄板害 K = {stats.kurtosis.toFixed(2)}</text>
            </g>
          </svg>

          {/* Visual indicators */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-3 text-center">
              <div className="text-xs text-amber-700 mb-1">鍋忓害 Skewness</div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-blue-500">鈫?宸﹀亸</span>
                <div className="w-16 h-2 bg-gradient-to-r from-blue-400 via-emerald-400 to-amber-400 rounded-full relative">
                  <div 
                    className="absolute w-2 h-2 bg-white border-2 border-slate-600 rounded-full top-0"
                    style={{ left: `${Math.min(100, Math.max(0, (stats.skewness + 1.5) / 3 * 100))}%`, transform: 'translateX(-50%)' }}
                  />
                </div>
                <span className="text-amber-500">鍙冲亸 鈫?/span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg p-3 text-center">
              <div className="text-xs text-violet-700 mb-1">宄板害 Kurtosis</div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-violet-500">骞冲嘲</span>
                <div className="w-16 h-2 bg-gradient-to-r from-violet-400 via-emerald-400 to-red-400 rounded-full relative">
                  <div 
                    className="absolute w-2 h-2 bg-white border-2 border-slate-600 rounded-full top-0"
                    style={{ left: `${Math.min(100, Math.max(0, (stats.kurtosis - 1) / 5 * 100))}%`, transform: 'translateX(-50%)' }}
                  />
                </div>
                <span className="text-red-500">灏栧嘲</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>涓績璺?/strong>锛?闃朵腑蹇冭窛涓?锛?闃朵负鏂瑰樊锛?闃舵爣鍑嗗寲鍚庝负鍋忓害锛堟弿杩板绉版€э級锛?闃舵爣鍑嗗寲鍚庝负宄板害锛堟弿杩板熬閮ㄥ帤搴︼級銆傛鎬佸垎甯冪殑鍋忓害=0锛屽嘲搴?3銆?
      </div>
    </div>
  );
}
