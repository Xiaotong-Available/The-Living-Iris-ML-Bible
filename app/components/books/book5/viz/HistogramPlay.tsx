'use client';
import { useState, useMemo } from 'react';

// Iris sepal_length data (150 samples)
const irisSepalLength = [
  5.1, 4.9, 4.7, 4.6, 5.0, 5.4, 4.6, 5.0, 4.4, 4.9, 5.4, 4.8, 4.8, 4.3, 5.8, 5.7, 5.4, 5.1, 5.7, 5.1,
  5.4, 5.1, 4.6, 5.1, 4.8, 5.0, 5.0, 5.2, 5.2, 4.7, 4.8, 5.4, 5.2, 5.5, 4.9, 5.0, 5.5, 4.9, 4.4, 5.1,
  5.0, 4.5, 4.4, 5.0, 5.1, 4.8, 5.1, 4.6, 5.3, 5.0, 7.0, 6.4, 6.9, 5.5, 6.5, 5.7, 6.3, 4.9, 6.6, 5.2,
  5.0, 5.9, 6.0, 6.1, 5.6, 6.7, 5.6, 5.8, 6.2, 5.6, 5.9, 6.1, 6.3, 6.1, 6.4, 6.6, 6.8, 6.7, 6.0, 5.7,
  5.5, 5.5, 5.8, 6.0, 5.4, 6.0, 6.7, 6.3, 5.6, 5.5, 5.5, 6.1, 5.8, 5.0, 5.6, 5.7, 5.7, 6.2, 5.1, 5.7,
  6.3, 5.8, 7.1, 6.3, 6.5, 7.6, 4.9, 7.3, 6.7, 7.2, 6.5, 6.4, 6.8, 5.7, 5.8, 6.4, 6.5, 7.7, 7.7, 6.0,
  6.9, 5.6, 7.7, 6.3, 6.7, 7.2, 6.2, 6.1, 6.4, 7.2, 7.4, 7.9, 6.4, 6.3, 6.1, 7.7, 6.3, 6.4, 6.0, 6.9,
  6.7, 6.9, 5.8, 6.8, 6.7, 6.7, 6.3, 6.5, 6.2, 5.9
];

type DisplayMode = 'frequency' | 'probability' | 'density';

export default function HistogramPlay() {
  const [binWidth, setBinWidth] = useState(0.2);
  const [displayMode, setDisplayMode] = useState<DisplayMode>('frequency');
  const [showCumulative, setShowCumulative] = useState(false);

  const data = irisSepalLength;
  const n = data.length;
  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);

  // Calculate histogram bins
  const histogram = useMemo(() => {
    const binStart = Math.floor(minVal / binWidth) * binWidth;
    const binEnd = Math.ceil(maxVal / binWidth) * binWidth;
    const numBins = Math.ceil((binEnd - binStart) / binWidth);
    
    const bins: { start: number; end: number; count: number }[] = [];
    for (let i = 0; i < numBins; i++) {
      bins.push({
        start: binStart + i * binWidth,
        end: binStart + (i + 1) * binWidth,
        count: 0
      });
    }

    // Count data points in each bin
    data.forEach(val => {
      const binIndex = Math.min(Math.floor((val - binStart) / binWidth), numBins - 1);
      if (binIndex >= 0 && binIndex < bins.length) {
        bins[binIndex].count++;
      }
    });

    return bins;
  }, [data, binWidth, minVal, maxVal]);

  // Calculate display values based on mode
  const displayValues = useMemo(() => {
    return histogram.map(bin => {
      if (displayMode === 'frequency') {
        return bin.count;
      } else if (displayMode === 'probability') {
        return bin.count / n;
      } else {
        return bin.count / (n * binWidth);
      }
    });
  }, [histogram, displayMode, n, binWidth]);

  // Calculate cumulative values
  const cumulativeValues = useMemo(() => {
    let sum = 0;
    return displayValues.map(val => {
      sum += val;
      return sum;
    });
  }, [displayValues]);

  const maxDisplayValue = Math.max(...(showCumulative ? cumulativeValues : displayValues));
  
  // SVG dimensions
  const width = 500;
  const height = 300;
  const padding = { top: 30, right: 30, bottom: 50, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Scales
  const xScale = (val: number) => padding.left + ((val - 4) / 4.5) * chartWidth;
  const yScale = (val: number) => padding.top + chartHeight - (val / maxDisplayValue) * chartHeight;

  const yAxisLabel = displayMode === 'frequency' ? '频数 n' : displayMode === 'probability' ? '概率 p' : '概率密度 f';
  const yUnit = displayMode === 'frequency' ? '' : displayMode === 'probability' ? '' : ` (1/cm)`;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 直方图探索器</h3>
        <p className="text-sm text-slate-500">鸢尾花花萼长度 (Sepal Length) 分布 · n = 150</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">显示模式</div>
            <div className="space-y-2">
              {[
                { mode: 'frequency' as DisplayMode, label: '频数 (Frequency)', desc: 'n_i' },
                { mode: 'probability' as DisplayMode, label: '概率 (Probability)', desc: 'p_i = n_i / n' },
                { mode: 'density' as DisplayMode, label: '概率密度 (Density)', desc: 'f_i = p_i / Δ' },
              ].map(({ mode, label, desc }) => (
                <button
                  key={mode}
                  onClick={() => setDisplayMode(mode)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                    displayMode === mode
                      ? 'bg-cyan-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <div className="font-medium">{label}</div>
                  <div className={`text-xs ${displayMode === mode ? 'text-cyan-100' : 'text-slate-500'}`}>
                    {desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">
              区间宽度 Δ = {binWidth.toFixed(2)} cm
            </div>
            <input
              type="range"
              min="0.1"
              max="0.5"
              step="0.05"
              value={binWidth}
              onChange={(e) => setBinWidth(parseFloat(e.target.value))}
              className="w-full accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0.1</span>
              <span>0.5</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCumulative}
                onChange={(e) => setShowCumulative(e.target.checked)}
                className="accent-cyan-500"
              />
              <span className="text-sm text-slate-700">显示累积分布</span>
            </label>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-800 mb-2">公式关系</div>
            <div className="text-xs text-cyan-700 space-y-1 font-mono">
              <div>Σn_i = n = {n}</div>
              <div>Σp_i = 1</div>
              <div>Σf_i·Δ = 1</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
              <line
                key={ratio}
                x1={padding.left}
                y1={padding.top + chartHeight * (1 - ratio)}
                x2={width - padding.right}
                y2={padding.top + chartHeight * (1 - ratio)}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))}

            {/* Bars */}
            {histogram.map((bin, i) => {
              const value = showCumulative ? cumulativeValues[i] : displayValues[i];
              const barHeight = (value / maxDisplayValue) * chartHeight;
              const x = xScale(bin.start);
              const barWidth = xScale(bin.end) - xScale(bin.start) - 1;
              
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={padding.top + chartHeight - barHeight}
                    width={Math.max(barWidth, 1)}
                    height={barHeight}
                    fill={showCumulative ? '#0891b2' : '#06b6d4'}
                    fillOpacity={0.7}
                    stroke={showCumulative ? '#0e7490' : '#0891b2'}
                    strokeWidth="1"
                  />
                  {/* Value label on hover area */}
                  {barHeight > 15 && (
                    <text
                      x={x + barWidth / 2}
                      y={padding.top + chartHeight - barHeight + 12}
                      textAnchor="middle"
                      fontSize="8"
                      fill="white"
                    >
                      {displayMode === 'frequency' ? value : value.toFixed(2)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* X axis */}
            <line
              x1={padding.left}
              y1={padding.top + chartHeight}
              x2={width - padding.right}
              y2={padding.top + chartHeight}
              stroke="#64748b"
              strokeWidth="1"
            />
            {[4, 5, 6, 7, 8].map((val) => (
              <g key={val}>
                <line
                  x1={xScale(val)}
                  y1={padding.top + chartHeight}
                  x2={xScale(val)}
                  y2={padding.top + chartHeight + 5}
                  stroke="#64748b"
                />
                <text
                  x={xScale(val)}
                  y={padding.top + chartHeight + 18}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#64748b"
                >
                  {val}
                </text>
              </g>
            ))}
            <text
              x={width / 2}
              y={height - 10}
              textAnchor="middle"
              fontSize="12"
              fill="#475569"
            >
              花萼长度 X₁ (cm)
            </text>

            {/* Y axis */}
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={padding.top + chartHeight}
              stroke="#64748b"
              strokeWidth="1"
            />
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const val = maxDisplayValue * ratio;
              return (
                <g key={ratio}>
                  <line
                    x1={padding.left - 5}
                    y1={padding.top + chartHeight * (1 - ratio)}
                    x2={padding.left}
                    y2={padding.top + chartHeight * (1 - ratio)}
                    stroke="#64748b"
                  />
                  <text
                    x={padding.left - 10}
                    y={padding.top + chartHeight * (1 - ratio) + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                  >
                    {displayMode === 'frequency' ? Math.round(val) : val.toFixed(2)}
                  </text>
                </g>
              );
            })}
            <text
              x={15}
              y={height / 2}
              textAnchor="middle"
              fontSize="12"
              fill="#475569"
              transform={`rotate(-90 15 ${height / 2})`}
            >
              {yAxisLabel}{yUnit}
            </text>

            {/* Title */}
            <text x={width / 2} y={18} textAnchor="middle" fontSize="13" fill="#334155" fontWeight="500">
              {showCumulative ? '累积' : ''}{displayMode === 'frequency' ? '频数' : displayMode === 'probability' ? '概率' : '概率密度'}直方图
            </text>
          </svg>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">区间数 M</div>
              <div className="font-bold text-slate-700">{histogram.length}</div>
            </div>
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">最大频数</div>
              <div className="font-bold text-slate-700">{Math.max(...histogram.map(b => b.count))}</div>
            </div>
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">数据范围</div>
              <div className="font-bold text-slate-700">{minVal.toFixed(1)} ~ {maxVal.toFixed(1)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>理解直方图</strong>：频数 n_i 是落在第 i 个区间的数据个数；概率 p_i = n_i/n 表示比例；
        概率密度 f_i = p_i/Δ 使得柱形面积之和等于 1，便于与连续分布比较。
      </div>
    </div>
  );
}
