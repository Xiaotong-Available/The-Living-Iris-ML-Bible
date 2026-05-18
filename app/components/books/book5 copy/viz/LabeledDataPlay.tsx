'use client';
import { useState, useMemo } from 'react';

// Iris dataset with labels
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

const speciesInfo = [
  { name: 'setosa', label: '灞遍涪灏?, color: '#3b82f6', bgColor: 'bg-blue-500' },
  { name: 'versicolor', label: '鍙樿壊楦㈠熬', color: '#f59e0b', bgColor: 'bg-amber-500' },
  { name: 'virginica', label: '缁村悏灏间簹楦㈠熬', color: '#10b981', bgColor: 'bg-emerald-500' },
];

type FeatureKey = 'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth';
type ViewMode = 'histogram' | 'scatter' | 'parallel';

export default function LabeledDataPlay() {
  const [viewMode, setViewMode] = useState<ViewMode>('histogram');
  const [selectedFeature, setSelectedFeature] = useState<FeatureKey>('sepalLength');
  const [xFeature, setXFeature] = useState<FeatureKey>('sepalLength');
  const [yFeature, setYFeature] = useState<FeatureKey>('sepalWidth');
  const [visibleSpecies, setVisibleSpecies] = useState<Set<string>>(new Set(['setosa', 'versicolor', 'virginica']));

  const toggleSpecies = (species: string) => {
    const newSet = new Set(visibleSpecies);
    if (newSet.has(species)) {
      if (newSet.size > 1) newSet.delete(species);
    } else {
      newSet.add(species);
    }
    setVisibleSpecies(newSet);
  };

  // Calculate histogram data by species
  const histogramBySpecies = useMemo(() => {
    const data = irisData[selectedFeature];
    const species = irisData.species;
    const minVal = Math.min(...data) - 0.3;
    const maxVal = Math.max(...data) + 0.3;
    const binWidth = 0.3;
    const numBins = Math.ceil((maxVal - minVal) / binWidth);

    const result: Record<string, number[]> = {};
    speciesInfo.forEach(s => {
      result[s.name] = Array(numBins).fill(0);
    });

    data.forEach((val, i) => {
      const binIdx = Math.min(Math.floor((val - minVal) / binWidth), numBins - 1);
      if (binIdx >= 0) result[species[i]][binIdx]++;
    });

    return { bins: result, minVal, maxVal, binWidth, numBins };
  }, [selectedFeature]);

  // SVG dimensions
  const width = 480;
  const height = 300;
  const padding = { top: 30, right: 30, bottom: 50, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Histogram rendering
  const renderHistogram = () => {
    const { bins, minVal, maxVal, binWidth, numBins } = histogramBySpecies;
    const maxCount = Math.max(...Object.values(bins).flat());
    const barGroupWidth = chartWidth / numBins;
    const barWidth = barGroupWidth / 3 - 1;

    const xScale = (val: number) => padding.left + ((val - minVal) / (maxVal - minVal)) * chartWidth;
    const yScale = (val: number) => padding.top + chartHeight - (val / maxCount) * chartHeight;

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        {/* Grid */}
        {[0.25, 0.5, 0.75, 1].map(ratio => (
          <line key={ratio} x1={padding.left} y1={yScale(maxCount * ratio)} x2={width - padding.right} y2={yScale(maxCount * ratio)} stroke="#e2e8f0" />
        ))}

        {/* Bars by species */}
        {speciesInfo.map((sp, spIdx) => (
          visibleSpecies.has(sp.name) && bins[sp.name].map((count, binIdx) => (
            <rect
              key={`${sp.name}-${binIdx}`}
              x={padding.left + binIdx * barGroupWidth + spIdx * barWidth + 1}
              y={yScale(count)}
              width={barWidth}
              height={chartHeight - (yScale(count) - padding.top)}
              fill={sp.color}
              fillOpacity={0.7}
            />
          ))
        ))}

        {/* X axis */}
        <line x1={padding.left} y1={padding.top + chartHeight} x2={width - padding.right} y2={padding.top + chartHeight} stroke="#64748b" />
        {[0, 0.25, 0.5, 0.75, 1].map(ratio => {
          const val = minVal + ratio * (maxVal - minVal);
          return (
            <g key={ratio}>
              <text x={xScale(val)} y={padding.top + chartHeight + 15} textAnchor="middle" fontSize="10" fill="#64748b">{val.toFixed(1)}</text>
            </g>
          );
        })}
        <text x={width / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#475569">
          {features.find(f => f.key === selectedFeature)?.label}
        </text>

        {/* Y axis */}
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" />
        <text x={12} y={height / 2} textAnchor="middle" fontSize="11" fill="#475569" transform={`rotate(-90 12 ${height / 2})`}>棰戞暟</text>

        {/* Title */}
        <text x={width / 2} y={18} textAnchor="middle" fontSize="12" fill="#334155" fontWeight="500">
          鎸夌被鍒垎缁勭殑鐩存柟鍥?
        </text>
      </svg>
    );
  };

  // Scatter plot rendering
  const renderScatter = () => {
    const xData = irisData[xFeature];
    const yData = irisData[yFeature];
    const xMin = Math.min(...xData) - 0.5;
    const xMax = Math.max(...xData) + 0.5;
    const yMin = Math.min(...yData) - 0.5;
    const yMax = Math.max(...yData) + 0.5;

    const xScale = (val: number) => padding.left + ((val - xMin) / (xMax - xMin)) * chartWidth;
    const yScale = (val: number) => padding.top + chartHeight - ((val - yMin) / (yMax - yMin)) * chartHeight;

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        {/* Background */}
        <rect x={padding.left} y={padding.top} width={chartWidth} height={chartHeight} fill="#f8fafc" stroke="#e2e8f0" />

        {/* Grid */}
        {[0.25, 0.5, 0.75].map(ratio => (
          <g key={ratio}>
            <line x1={padding.left + ratio * chartWidth} y1={padding.top} x2={padding.left + ratio * chartWidth} y2={padding.top + chartHeight} stroke="#e2e8f0" strokeDasharray="4 2" />
            <line x1={padding.left} y1={padding.top + ratio * chartHeight} x2={padding.left + chartWidth} y2={padding.top + ratio * chartHeight} stroke="#e2e8f0" strokeDasharray="4 2" />
          </g>
        ))}

        {/* Points */}
        {xData.map((x, i) => {
          const species = irisData.species[i];
          if (!visibleSpecies.has(species)) return null;
          const sp = speciesInfo.find(s => s.name === species)!;
          return (
            <circle key={i} cx={xScale(x)} cy={yScale(yData[i])} r={4} fill={sp.color} fillOpacity={0.7} stroke={sp.color} />
          );
        })}

        {/* X axis */}
        <line x1={padding.left} y1={padding.top + chartHeight} x2={width - padding.right} y2={padding.top + chartHeight} stroke="#64748b" />
        <text x={width / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#475569">
          {features.find(f => f.key === xFeature)?.label}
        </text>

        {/* Y axis */}
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" />
        <text x={12} y={height / 2} textAnchor="middle" fontSize="11" fill="#475569" transform={`rotate(-90 12 ${height / 2})`}>
          {features.find(f => f.key === yFeature)?.label}
        </text>

        {/* Title */}
        <text x={width / 2} y={18} textAnchor="middle" fontSize="12" fill="#334155" fontWeight="500">
          鎸夌被鍒潃鑹茬殑鏁ｇ偣鍥?
        </text>
      </svg>
    );
  };

  // Parallel coordinates rendering
  const renderParallel = () => {
    const featureKeys: FeatureKey[] = ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth'];
    const ranges = featureKeys.map(key => ({
      min: Math.min(...irisData[key]),
      max: Math.max(...irisData[key])
    }));

    const axisSpacing = chartWidth / (featureKeys.length - 1);
    const getX = (featureIdx: number) => padding.left + featureIdx * axisSpacing;
    const getY = (value: number, featureIdx: number) => {
      const { min, max } = ranges[featureIdx];
      return padding.top + chartHeight - ((value - min) / (max - min)) * chartHeight;
    };

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        {/* Axes */}
        {featureKeys.map((key, idx) => (
          <g key={key}>
            <line x1={getX(idx)} y1={padding.top} x2={getX(idx)} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={1.5} />
            <text x={getX(idx)} y={padding.top + chartHeight + 15} textAnchor="middle" fontSize="9" fill="#64748b">
              {features[idx].short}
            </text>
            <text x={getX(idx)} y={padding.top - 8} textAnchor="middle" fontSize="8" fill="#94a3b8">
              {ranges[idx].max.toFixed(1)}
            </text>
            <text x={getX(idx)} y={padding.top + chartHeight + 28} textAnchor="middle" fontSize="8" fill="#94a3b8">
              {ranges[idx].min.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Lines */}
        {irisData.species.map((species, i) => {
          if (!visibleSpecies.has(species)) return null;
          const sp = speciesInfo.find(s => s.name === species)!;
          const points = featureKeys.map((key, idx) => `${getX(idx)},${getY(irisData[key][i], idx)}`).join(' ');
          return (
            <polyline key={i} points={points} fill="none" stroke={sp.color} strokeWidth={1} strokeOpacity={0.5} />
          );
        })}

        {/* Title */}
        <text x={width / 2} y={18} textAnchor="middle" fontSize="12" fill="#334155" fontWeight="500">
          骞宠鍧愭爣鍥?
        </text>
      </svg>
    );
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鏈夋爣绛炬暟鎹彲瑙嗗寲</h3>
        <p className="text-sm text-slate-500">鎺㈢储楦㈠熬鑺变笁涓被鍒殑鍒嗗竷宸紓</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* View mode */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙鍖栫被鍨?/div>
            <div className="space-y-1">
              {[
                { mode: 'histogram' as ViewMode, label: '馃搳 鍒嗙粍鐩存柟鍥?, desc: '鍗曞彉閲忓垎甯? },
                { mode: 'scatter' as ViewMode, label: '馃數 鍒嗙被鏁ｇ偣鍥?, desc: '涓ゅ彉閲忓叧绯? },
                { mode: 'parallel' as ViewMode, label: '馃搱 骞宠鍧愭爣鍥?, desc: '澶氬彉閲忓姣? },
              ].map(({ mode, label, desc }) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                    viewMode === mode ? 'bg-amber-500 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <div className="font-medium">{label}</div>
                  <div className={`text-xs ${viewMode === mode ? 'text-amber-100' : 'text-slate-500'}`}>{desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Feature selection */}
          {viewMode === 'histogram' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">閫夋嫨鐗瑰緛</div>
              <select
                value={selectedFeature}
                onChange={(e) => setSelectedFeature(e.target.value as FeatureKey)}
                className="w-full p-2 border rounded-lg text-sm"
              >
                {features.map(f => (
                  <option key={f.key} value={f.key}>{f.short} {f.label}</option>
                ))}
              </select>
            </div>
          )}

          {viewMode === 'scatter' && (
            <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
              <div>
                <div className="text-sm font-medium text-slate-700 mb-1">X 杞?/div>
                <select value={xFeature} onChange={(e) => setXFeature(e.target.value as FeatureKey)} className="w-full p-2 border rounded-lg text-sm">
                  {features.map(f => (<option key={f.key} value={f.key}>{f.short} {f.label}</option>))}
                </select>
              </div>
              <div>
                <div className="text-sm font-medium text-slate-700 mb-1">Y 杞?/div>
                <select value={yFeature} onChange={(e) => setYFeature(e.target.value as FeatureKey)} className="w-full p-2 border rounded-lg text-sm">
                  {features.map(f => (<option key={f.key} value={f.key}>{f.short} {f.label}</option>))}
                </select>
              </div>
            </div>
          )}

          {/* Species filter */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏄剧ず绫诲埆</div>
            <div className="space-y-2">
              {speciesInfo.map(sp => (
                <label key={sp.name} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={visibleSpecies.has(sp.name)}
                    onChange={() => toggleSpecies(sp.name)}
                    className="accent-amber-500"
                  />
                  <span className={`w-3 h-3 rounded-full ${sp.bgColor}`}></span>
                  <span className="text-sm text-slate-700">{sp.label}</span>
                  <span className="text-xs text-slate-400 capitalize">({sp.name})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">鏁版嵁缁熻</div>
            <div className="text-xs text-amber-700 space-y-1">
              <div>鎬绘牱鏈暟: 150</div>
              <div>姣忕被鏍锋湰: 50</div>
              <div>鐗瑰緛鏁? 4</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          {viewMode === 'histogram' && renderHistogram()}
          {viewMode === 'scatter' && renderScatter()}
          {viewMode === 'parallel' && renderParallel()}

          {/* Legend */}
          <div className="mt-4 flex justify-center gap-6">
            {speciesInfo.map(sp => (
              visibleSpecies.has(sp.name) && (
                <div key={sp.name} className="flex items-center gap-2 text-sm">
                  <span className={`w-3 h-3 rounded-full ${sp.bgColor}`}></span>
                  <span className="text-slate-600">{sp.label}</span>
                </div>
              )
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鐞嗚В鏈夋爣绛炬暟鎹?/strong>锛氭爣绛?label)鏄暟鎹殑绫诲埆淇℃伅銆傞€氳繃鎸夌被鍒潃鑹诧紝鎴戜滑鍙互鐩磋鍦拌瀵熶笉鍚岀被鍒湪鍚勭壒寰佷笂鐨勫垎甯冨樊寮傦紝
        杩欏浜庡垎绫讳换鍔″拰鐗瑰緛閫夋嫨闈炲父閲嶈銆備緥濡傦紝鑺辩摚闀垮害(X鈧?鑳藉緢濂藉湴鍖哄垎灞遍涪灏?setosa)涓庡叾浠栦袱绫汇€?
      </div>
    </div>
  );
}
