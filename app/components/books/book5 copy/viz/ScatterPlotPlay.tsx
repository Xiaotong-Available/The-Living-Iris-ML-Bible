'use client';
import { useState, useMemo } from 'react';

// Iris dataset (150 samples, 4 features)
const irisData = {
  sepalLength: [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9],
  sepalWidth: [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0],
  petalLength: [1.4,1.4,1.3,1.5,1.4,1.7,1.4,1.5,1.4,1.5,1.5,1.6,1.4,1.1,1.2,1.5,1.3,1.4,1.7,1.5,1.7,1.5,1.0,1.7,1.9,1.6,1.6,1.5,1.4,1.6,1.6,1.5,1.5,1.4,1.5,1.2,1.3,1.4,1.3,1.5,1.3,1.3,1.3,1.6,1.9,1.4,1.6,1.4,1.5,1.4,4.7,4.5,4.9,4.0,4.6,4.5,4.7,3.3,4.6,3.9,3.5,4.2,4.0,4.7,3.6,4.4,4.5,4.1,4.5,3.9,4.8,4.0,4.9,4.7,4.3,4.4,4.8,5.0,4.5,3.5,3.8,3.7,3.9,5.1,4.5,4.5,4.7,4.4,4.1,4.0,4.4,4.6,4.0,3.3,4.2,4.2,4.2,4.3,3.0,4.1,6.0,5.1,5.9,5.6,5.8,6.6,4.5,6.3,5.8,6.1,5.1,5.3,5.5,5.0,5.1,5.3,5.5,6.7,6.9,5.0,5.7,4.9,6.7,4.9,5.7,6.0,4.8,4.9,5.6,5.8,6.1,6.4,5.6,5.1,5.6,6.1,5.6,5.5,4.8,5.4,5.6,5.1,5.1,5.9,5.7,5.2,5.0,5.2,5.4,5.1],
  petalWidth: [0.2,0.2,0.2,0.2,0.2,0.4,0.3,0.2,0.2,0.1,0.2,0.2,0.1,0.1,0.2,0.4,0.4,0.3,0.3,0.3,0.2,0.4,0.2,0.5,0.2,0.2,0.4,0.2,0.2,0.2,0.2,0.4,0.1,0.2,0.2,0.2,0.2,0.1,0.2,0.2,0.3,0.3,0.2,0.6,0.4,0.3,0.2,0.2,0.2,0.2,1.4,1.5,1.5,1.3,1.5,1.3,1.6,1.0,1.3,1.4,1.0,1.5,1.0,1.4,1.3,1.4,1.5,1.0,1.5,1.1,1.8,1.3,1.5,1.2,1.3,1.4,1.4,1.7,1.5,1.0,1.1,1.0,1.2,1.6,1.5,1.6,1.5,1.3,1.3,1.3,1.2,1.4,1.2,1.0,1.3,1.2,1.3,1.3,1.1,1.3,2.5,1.9,2.1,1.8,2.2,2.1,1.7,1.8,1.8,2.5,2.0,1.9,2.1,2.0,2.4,2.3,1.8,2.2,2.3,1.5,2.3,2.0,2.0,1.8,2.1,1.8,1.8,1.8,2.1,1.6,1.9,2.0,2.2,1.5,1.4,2.3,2.4,1.8,1.8,2.1,2.4,2.3,1.9,2.3,2.5,2.3,1.9,2.0,2.3,1.8],
  species: Array(50).fill('setosa').concat(Array(50).fill('versicolor')).concat(Array(50).fill('virginica'))
};

const features = [
  { key: 'sepalLength', label: '鑺辫惣闀垮害', short: 'X鈧? },
  { key: 'sepalWidth', label: '鑺辫惣瀹藉害', short: 'X鈧? },
  { key: 'petalLength', label: '鑺辩摚闀垮害', short: 'X鈧? },
  { key: 'petalWidth', label: '鑺辩摚瀹藉害', short: 'X鈧? },
];

const speciesColors: Record<string, string> = {
  setosa: '#3b82f6',
  versicolor: '#f59e0b', 
  virginica: '#10b981'
};

type FeatureKey = 'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth';

export default function ScatterPlotPlay() {
  const [xFeature, setXFeature] = useState<FeatureKey>('sepalLength');
  const [yFeature, setYFeature] = useState<FeatureKey>('sepalWidth');
  const [showLabels, setShowLabels] = useState(true);
  const [showMarginal, setShowMarginal] = useState(true);

  const xData = irisData[xFeature];
  const yData = irisData[yFeature];
  const xLabel = features.find(f => f.key === xFeature)!;
  const yLabel = features.find(f => f.key === yFeature)!;

  // Calculate ranges
  const xMin = Math.min(...xData) - 0.5;
  const xMax = Math.max(...xData) + 0.5;
  const yMin = Math.min(...yData) - 0.5;
  const yMax = Math.max(...yData) + 0.5;

  // Calculate histogram for marginal distributions
  const xHistogram = useMemo(() => {
    const bins = 15;
    const binWidth = (xMax - xMin) / bins;
    const counts = Array(bins).fill(0);
    xData.forEach(val => {
      const idx = Math.min(Math.floor((val - xMin) / binWidth), bins - 1);
      if (idx >= 0) counts[idx]++;
    });
    return { counts, binWidth, max: Math.max(...counts) };
  }, [xData, xMin, xMax]);

  const yHistogram = useMemo(() => {
    const bins = 15;
    const binWidth = (yMax - yMin) / bins;
    const counts = Array(bins).fill(0);
    yData.forEach(val => {
      const idx = Math.min(Math.floor((val - yMin) / binWidth), bins - 1);
      if (idx >= 0) counts[idx]++;
    });
    return { counts, binWidth, max: Math.max(...counts) };
  }, [yData, yMin, yMax]);

  // SVG dimensions
  const mainSize = 320;
  const marginSize = 60;
  const padding = 40;
  const totalWidth = mainSize + marginSize + padding;
  const totalHeight = mainSize + marginSize + padding;

  // Scales
  const xScale = (val: number) => padding + ((val - xMin) / (xMax - xMin)) * mainSize;
  const yScale = (val: number) => marginSize + mainSize - ((val - yMin) / (yMax - yMin)) * mainSize;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鏁ｇ偣鍥炬帰绱㈠櫒</h3>
        <p className="text-sm text-slate-500">閫夋嫨涓や釜鐗瑰緛锛屾帰绱㈠畠浠箣闂寸殑鍏崇郴</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">X 杞寸壒寰?/div>
            <div className="space-y-1">
              {features.map(f => (
                <button
                  key={f.key}
                  onClick={() => setXFeature(f.key as FeatureKey)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition ${
                    xFeature === f.key
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {f.short} {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">Y 杞寸壒寰?/div>
            <div className="space-y-1">
              {features.map(f => (
                <button
                  key={f.key}
                  onClick={() => setYFeature(f.key as FeatureKey)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition ${
                    yFeature === f.key
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {f.short} {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                className="accent-blue-500"
              />
              <span className="text-sm text-slate-700">鏄剧ず鍒嗙被鏍囩</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showMarginal}
                onChange={(e) => setShowMarginal(e.target.checked)}
                className="accent-blue-500"
              />
              <span className="text-sm text-slate-700">鏄剧ず杈圭紭鐩存柟鍥?/span>
            </label>
          </div>

          {showLabels && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">鍥句緥</div>
              <div className="space-y-1 text-sm">
                {Object.entries(speciesColors).map(([name, color]) => (
                  <div key={name} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></span>
                    <span className="text-slate-600 capitalize">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${totalWidth} ${totalHeight}`} className="w-full">
            {/* Top marginal histogram */}
            {showMarginal && (
              <g>
                {xHistogram.counts.map((count, i) => {
                  const barHeight = (count / xHistogram.max) * (marginSize - 10);
                  const x = padding + (i * xHistogram.binWidth / (xMax - xMin)) * mainSize;
                  const barWidth = (xHistogram.binWidth / (xMax - xMin)) * mainSize - 1;
                  return (
                    <rect
                      key={i}
                      x={x}
                      y={marginSize - 5 - barHeight}
                      width={Math.max(barWidth, 1)}
                      height={barHeight}
                      fill="#94a3b8"
                      fillOpacity={0.5}
                    />
                  );
                })}
              </g>
            )}

            {/* Right marginal histogram */}
            {showMarginal && (
              <g>
                {yHistogram.counts.map((count, i) => {
                  const barWidth = (count / yHistogram.max) * (marginSize - 10);
                  const y = marginSize + mainSize - ((i + 1) * yHistogram.binWidth / (yMax - yMin)) * mainSize;
                  const barHeight = (yHistogram.binWidth / (yMax - yMin)) * mainSize - 1;
                  return (
                    <rect
                      key={i}
                      x={padding + mainSize + 5}
                      y={y}
                      width={barWidth}
                      height={Math.max(barHeight, 1)}
                      fill="#94a3b8"
                      fillOpacity={0.5}
                    />
                  );
                })}
              </g>
            )}

            {/* Main scatter plot area */}
            <rect
              x={padding}
              y={marginSize}
              width={mainSize}
              height={mainSize}
              fill="#f8fafc"
              stroke="#e2e8f0"
            />

            {/* Grid lines */}
            {[0.25, 0.5, 0.75].map(ratio => (
              <g key={ratio}>
                <line
                  x1={padding + ratio * mainSize}
                  y1={marginSize}
                  x2={padding + ratio * mainSize}
                  y2={marginSize + mainSize}
                  stroke="#e2e8f0"
                  strokeDasharray="4 2"
                />
                <line
                  x1={padding}
                  y1={marginSize + ratio * mainSize}
                  x2={padding + mainSize}
                  y2={marginSize + ratio * mainSize}
                  stroke="#e2e8f0"
                  strokeDasharray="4 2"
                />
              </g>
            ))}

            {/* Scatter points */}
            {xData.map((x, i) => {
              const y = yData[i];
              const species = irisData.species[i];
              const color = showLabels ? speciesColors[species] : '#64748b';
              return (
                <circle
                  key={i}
                  cx={xScale(x)}
                  cy={yScale(y)}
                  r={4}
                  fill={color}
                  fillOpacity={0.7}
                  stroke={color}
                  strokeWidth={1}
                />
              );
            })}

            {/* X axis */}
            <line
              x1={padding}
              y1={marginSize + mainSize}
              x2={padding + mainSize}
              y2={marginSize + mainSize}
              stroke="#64748b"
            />
            {[0, 0.5, 1].map(ratio => {
              const val = xMin + ratio * (xMax - xMin);
              return (
                <g key={ratio}>
                  <line
                    x1={padding + ratio * mainSize}
                    y1={marginSize + mainSize}
                    x2={padding + ratio * mainSize}
                    y2={marginSize + mainSize + 5}
                    stroke="#64748b"
                  />
                  <text
                    x={padding + ratio * mainSize}
                    y={marginSize + mainSize + 18}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#64748b"
                  >
                    {val.toFixed(1)}
                  </text>
                </g>
              );
            })}
            <text
              x={padding + mainSize / 2}
              y={totalHeight - 5}
              textAnchor="middle"
              fontSize="12"
              fill="#475569"
            >
              {xLabel.label} ({xLabel.short})
            </text>

            {/* Y axis */}
            <line
              x1={padding}
              y1={marginSize}
              x2={padding}
              y2={marginSize + mainSize}
              stroke="#64748b"
            />
            {[0, 0.5, 1].map(ratio => {
              const val = yMin + ratio * (yMax - yMin);
              return (
                <g key={ratio}>
                  <line
                    x1={padding - 5}
                    y1={marginSize + mainSize - ratio * mainSize}
                    x2={padding}
                    y2={marginSize + mainSize - ratio * mainSize}
                    stroke="#64748b"
                  />
                  <text
                    x={padding - 8}
                    y={marginSize + mainSize - ratio * mainSize + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                  >
                    {val.toFixed(1)}
                  </text>
                </g>
              );
            })}
            <text
              x={12}
              y={marginSize + mainSize / 2}
              textAnchor="middle"
              fontSize="12"
              fill="#475569"
              transform={`rotate(-90 12 ${marginSize + mainSize / 2})`}
            >
              {yLabel.label} ({yLabel.short})
            </text>
          </svg>

          <div className="mt-4 grid grid-cols-2 gap-3 text-center text-xs">
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">鏍锋湰鏁?n</div>
              <div className="font-bold text-slate-700">150</div>
            </div>
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">鍒嗙被鏁?/div>
              <div className="font-bold text-slate-700">3 绉?/div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏁ｇ偣鍥捐В璇?/strong>锛氭瘡涓偣浠ｈ〃涓€涓牱鏈紝妯旱鍧愭爣琛ㄧず璇ユ牱鏈湪涓や釜鐗瑰緛涓婄殑鍙栧€笺€?
        杈圭紭鐩存柟鍥炬樉绀哄崟鍙橀噺鐨勫垎甯冿紙杈圭紭鍒嗗竷锛夛紝鏁ｇ偣鍖哄煙鏄剧ず涓ゅ彉閲忕殑鑱斿悎鍒嗗竷銆?
      </div>
    </div>
  );
}
