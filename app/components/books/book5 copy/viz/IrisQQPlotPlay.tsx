'use client';
import { useState, useMemo } from 'react';

// Iris dataset (same as before)
const irisData = {
  sepalLength: [5.1, 4.9, 4.7, 4.6, 5.0, 5.4, 4.6, 5.0, 4.4, 4.9, 5.4, 4.8, 4.8, 4.3, 5.8, 5.7, 5.4, 5.1, 5.7, 5.1, 5.4, 5.1, 4.6, 5.1, 4.8, 5.0, 5.0, 5.2, 5.2, 4.7, 4.8, 5.4, 5.2, 5.5, 4.9, 5.0, 5.5, 4.9, 4.4, 5.1, 5.0, 4.5, 4.4, 5.0, 5.1, 4.8, 5.1, 4.6, 5.3, 5.0, 7.0, 6.4, 6.9, 5.5, 6.5, 5.7, 6.3, 4.9, 6.6, 5.2, 5.0, 5.9, 6.0, 6.1, 5.6, 6.7, 5.6, 5.8, 6.2, 5.6, 5.9, 6.1, 6.3, 6.1, 6.4, 6.6, 6.8, 6.7, 6.0, 5.7, 5.5, 5.5, 5.8, 6.0, 5.4, 6.0, 6.7, 6.3, 5.6, 5.5, 5.5, 6.1, 5.8, 5.0, 5.6, 5.7, 5.7, 6.2, 5.1, 5.7, 6.3, 5.8, 7.1, 6.3, 6.5, 7.6, 4.9, 7.3, 6.7, 7.2, 6.5, 6.4, 6.8, 5.7, 5.8, 6.4, 6.5, 7.7, 7.7, 6.0, 6.9, 5.6, 7.7, 6.3, 6.7, 7.2, 6.2, 6.1, 6.4, 7.2, 7.4, 7.9, 6.4, 6.3, 6.1, 7.7, 6.3, 6.4, 6.0, 6.9, 6.7, 6.9, 5.8, 6.8, 6.7, 6.7, 6.3, 6.5, 6.2, 5.9],
  sepalWidth: [3.5, 3.0, 3.2, 3.1, 3.6, 3.9, 3.4, 3.4, 2.9, 3.1, 3.7, 3.4, 3.0, 3.0, 4.0, 4.4, 3.9, 3.5, 3.8, 3.8, 3.4, 3.7, 3.6, 3.3, 3.4, 3.0, 3.4, 3.5, 3.4, 3.2, 3.1, 3.4, 4.1, 4.2, 3.1, 3.2, 3.5, 3.6, 3.0, 3.4, 3.5, 2.3, 3.2, 3.5, 3.8, 3.0, 3.8, 3.2, 3.7, 3.3, 3.2, 3.2, 3.1, 2.3, 2.8, 2.8, 3.3, 2.4, 2.9, 2.7, 2.0, 3.0, 2.2, 2.9, 2.9, 3.1, 3.0, 2.7, 2.2, 2.5, 3.2, 2.8, 2.5, 2.8, 2.9, 3.0, 2.8, 3.0, 2.9, 2.6, 2.4, 2.4, 2.7, 2.7, 3.0, 3.4, 3.1, 2.3, 3.0, 2.5, 2.6, 3.0, 2.6, 2.3, 2.7, 3.0, 2.9, 2.9, 2.5, 2.8, 3.3, 2.7, 3.0, 2.9, 3.0, 3.0, 2.5, 2.9, 2.5, 3.6, 3.2, 2.7, 3.0, 2.5, 2.8, 3.2, 3.0, 3.8, 2.6, 2.2, 3.2, 2.8, 2.8, 2.7, 3.3, 3.2, 2.8, 3.0, 2.8, 3.0, 2.8, 3.8, 2.8, 2.8, 2.6, 3.0, 3.4, 3.1, 3.0, 3.1, 3.1, 3.1, 2.7, 3.2, 3.3, 3.0, 2.5, 3.0, 3.4, 3.0],
  petalLength: [1.4, 1.4, 1.3, 1.5, 1.4, 1.7, 1.4, 1.5, 1.4, 1.5, 1.5, 1.6, 1.4, 1.1, 1.2, 1.5, 1.3, 1.4, 1.7, 1.5, 1.7, 1.5, 1.0, 1.7, 1.9, 1.6, 1.6, 1.5, 1.4, 1.6, 1.6, 1.5, 1.5, 1.4, 1.5, 1.2, 1.3, 1.4, 1.3, 1.5, 1.3, 1.3, 1.3, 1.6, 1.9, 1.4, 1.6, 1.4, 1.5, 1.4, 4.7, 4.5, 4.9, 4.0, 4.6, 4.5, 4.7, 3.3, 4.6, 3.9, 3.5, 4.2, 4.0, 4.7, 3.6, 4.4, 4.5, 4.1, 4.5, 3.9, 4.8, 4.0, 4.9, 4.7, 4.3, 4.4, 4.8, 5.0, 4.5, 3.5, 3.8, 3.7, 3.9, 5.1, 4.5, 4.5, 4.7, 4.4, 4.1, 4.0, 4.4, 4.6, 4.0, 3.3, 4.2, 4.2, 4.2, 4.3, 3.0, 4.1, 6.0, 5.1, 5.9, 5.6, 5.8, 6.6, 4.5, 6.3, 5.8, 6.1, 5.1, 5.3, 5.5, 5.0, 5.1, 5.3, 5.5, 6.7, 6.9, 5.0, 5.7, 4.9, 6.7, 4.9, 5.7, 6.0, 4.8, 4.9, 5.6, 5.8, 6.1, 6.4, 5.6, 5.1, 5.6, 6.1, 5.6, 5.5, 4.8, 5.4, 5.6, 5.1, 5.1, 5.9, 5.7, 5.2, 5.0, 5.2, 5.4, 5.1],
  petalWidth: [0.2, 0.2, 0.2, 0.2, 0.2, 0.4, 0.3, 0.2, 0.2, 0.1, 0.2, 0.2, 0.1, 0.1, 0.2, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.4, 0.2, 0.5, 0.2, 0.2, 0.4, 0.2, 0.2, 0.2, 0.2, 0.4, 0.1, 0.2, 0.2, 0.2, 0.2, 0.1, 0.2, 0.2, 0.3, 0.3, 0.2, 0.6, 0.4, 0.3, 0.2, 0.2, 0.2, 0.2, 1.4, 1.5, 1.5, 1.3, 1.5, 1.3, 1.6, 1.0, 1.3, 1.4, 1.0, 1.5, 1.0, 1.4, 1.3, 1.4, 1.5, 1.0, 1.5, 1.1, 1.8, 1.3, 1.5, 1.2, 1.3, 1.4, 1.4, 1.7, 1.5, 1.0, 1.1, 1.0, 1.2, 1.6, 1.5, 1.6, 1.5, 1.3, 1.3, 1.3, 1.2, 1.4, 1.2, 1.0, 1.3, 1.2, 1.3, 1.3, 1.1, 1.3, 2.5, 1.9, 2.1, 1.8, 2.2, 2.1, 1.7, 1.8, 1.8, 2.5, 2.0, 1.9, 2.1, 2.0, 2.4, 2.3, 1.8, 2.2, 2.3, 1.5, 2.3, 2.0, 2.0, 1.8, 2.1, 1.8, 1.8, 1.8, 2.1, 1.6, 1.9, 2.0, 2.2, 1.5, 1.4, 2.3, 2.4, 1.8, 1.8, 2.1, 2.4, 2.3, 1.9, 2.3, 2.5, 2.3, 1.9, 2.0, 2.3, 1.8]
};

// Standard normal PPF (approximate)
const stdNormalPPF = (p: number): number => {
  // Rational approximation for 0 < p < 1
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  
  const c0 = 2.515517, c1 = 0.802853, c2 = 0.010328;
  const d1 = 1.432788, d2 = 0.189269, d3 = 0.001308;
  
  if (p < 0.5) {
    const t = Math.sqrt(-2 * Math.log(p));
    return -(t - ((c2*t + c1)*t + c0) / (((d3*t + d2)*t + d1)*t + 1));
  } else {
    const t = Math.sqrt(-2 * Math.log(1 - p));
    return t - ((c2*t + c1)*t + c0) / (((d3*t + d2)*t + d1)*t + 1);
  }
};

// Calculate QQ plot data
const calculateQQData = (data: number[]) => {
  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;
  
  return sorted.map((value, i) => {
    const p = (i + 0.5) / n; // Use (i+0.5)/n to avoid extremes
    const theoreticalQuantile = stdNormalPPF(p);
    return {
      theoretical: theoreticalQuantile,
      empirical: value
    };
  });
};

// Calculate R虏 for goodness of fit
const calculateR2 = (qqData: { theoretical: number; empirical: number }[]) => {
  const n = qqData.length;
  const meanEmpirical = qqData.reduce((sum, d) => sum + d.empirical, 0) / n;
  
  let ssTotal = 0;
  let ssResidual = 0;
  
  // Calculate best fit line (y = mx + b)
  const meanTheoretical = qqData.reduce((sum, d) => sum + d.theoretical, 0) / n;
  
  let numerator = 0;
  let denominator = 0;
  qqData.forEach(d => {
    numerator += (d.theoretical - meanTheoretical) * (d.empirical - meanEmpirical);
    denominator += Math.pow(d.theoretical - meanTheoretical, 2);
  });
  
  const slope = numerator / denominator;
  const intercept = meanEmpirical - slope * meanTheoretical;
  
  qqData.forEach(d => {
    const predicted = slope * d.theoretical + intercept;
    ssResidual += Math.pow(d.empirical - predicted, 2);
    ssTotal += Math.pow(d.empirical - meanEmpirical, 2);
  });
  
  return 1 - (ssResidual / ssTotal);
};

type FeatureName = 'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth';

export default function IrisQQPlotPlay() {
  const [selectedFeature, setSelectedFeature] = useState<FeatureName>('sepalLength');
  const [showReferenceLine, setShowReferenceLine] = useState(true);
  const [showFitLine, setShowFitLine] = useState(false);

  const features = {
    sepalLength: { name: '鑺辫惣闀垮害', unit: 'cm', data: irisData.sepalLength, color: '#3b82f6' },
    sepalWidth: { name: '鑺辫惣瀹藉害', unit: 'cm', data: irisData.sepalWidth, color: '#10b981' },
    petalLength: { name: '鑺辩摚闀垮害', unit: 'cm', data: irisData.petalLength, color: '#f59e0b' },
    petalWidth: { name: '鑺辩摚瀹藉害', unit: 'cm', data: irisData.petalWidth, color: '#ef4444' }
  };

  const currentFeature = features[selectedFeature];
  const qqData = useMemo(() => calculateQQData(currentFeature.data), [currentFeature.data]);
  const r2 = useMemo(() => calculateR2(qqData), [qqData]);

  const width = 700, height = 500;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = Math.min(...qqData.map(d => d.theoretical)) - 0.3;
  const xMax = Math.max(...qqData.map(d => d.theoretical)) + 0.3;
  const yMin = Math.min(...qqData.map(d => d.empirical)) - 0.3;
  const yMax = Math.max(...qqData.map(d => d.empirical)) + 0.3;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // Calculate fit line parameters
  const meanTheoretical = qqData.reduce((sum, d) => sum + d.theoretical, 0) / qqData.length;
  const meanEmpirical = qqData.reduce((sum, d) => sum + d.empirical, 0) / qqData.length;
  
  let numerator = 0;
  let denominator = 0;
  qqData.forEach(d => {
    numerator += (d.theoretical - meanTheoretical) * (d.empirical - meanEmpirical);
    denominator += Math.pow(d.theoretical - meanTheoretical, 2);
  });
  
  const slope = numerator / denominator;
  const intercept = meanEmpirical - slope * meanTheoretical;

  // Fit quality assessment
  const getFitQuality = () => {
    if (r2 > 0.98) return { label: '浼樼鎷熷悎', color: '#10b981', icon: '鉁撯湏鉁? };
    if (r2 > 0.95) return { label: '鑹ソ鎷熷悎', color: '#3b82f6', icon: '鉁撯湏' };
    if (r2 > 0.90) return { label: '涓€鑸嫙鍚?, color: '#f59e0b', icon: '鉁? };
    return { label: '鎷熷悎涓嶄匠', color: '#ef4444', icon: '鉁? };
  };

  const fitQuality = getFitQuality();

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搱 QQ 鍥撅紙鍒嗕綅-鍒嗕綅鍥撅級
        </h3>
        <p className="text-sm text-slate-500">Quantile-Quantile Plot</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鐗瑰緛閫夋嫨</h4>
            <div className="space-y-2">
              {(Object.keys(features) as FeatureName[]).map(key => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={selectedFeature === key}
                    onChange={() => setSelectedFeature(key)}
                    className="w-4 h-4"
                    style={{ accentColor: features[key].color }}
                  />
                  <span className="text-sm">{features[key].name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showReferenceLine}
                  onChange={(e) => setShowReferenceLine(e.target.checked)}
                  className="w-4 h-4 accent-indigo-500"
                />
                <span className="text-sm">鍙傝€冨瑙掔嚎 (y=x)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFitLine}
                  onChange={(e) => setShowFitLine(e.target.checked)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">鏈€浣虫嫙鍚堢嚎</span>
              </label>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: fitQuality.color + '20' }}>
            <div className="text-sm font-medium mb-2" style={{ color: fitQuality.color }}>
              鎷熷悎璐ㄩ噺璇勪及
            </div>
            <div className="text-xs space-y-1" style={{ color: fitQuality.color }}>
              <div>{fitQuality.icon} {fitQuality.label}</div>
              <div className="font-mono text-lg mt-2">R虏 = {r2.toFixed(4)}</div>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">QQ 鍥惧師鐞?/div>
            <div className="text-xs text-indigo-700 space-y-1">
              <div>1. 璁＄畻鏍锋湰 ECDF</div>
              <div>2. 鐢?PPF 杞崲涓虹悊璁哄垎浣嶆暟</div>
              <div>3. 鏁ｇ偣鍥惧姣?/div>
              <div>4. 瓒婃帴杩戠洿绾胯秺绗﹀悎鍒嗗竷</div>
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {currentFeature.name} - QQ 鍥?(vs 鏍囧噯姝ｆ€佸垎甯?
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-qq" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-qq)" />

              {/* Reference diagonal line (y = x) */}
              {showReferenceLine && (
                <line
                  x1={scaleX(xMin)}
                  y1={scaleY(yMin)}
                  x2={scaleX(xMax)}
                  y2={scaleY(yMax)}
                  stroke="#94a3b8"
                  strokeWidth={2}
                  strokeDasharray="4,4"
                />
              )}

              {/* Best fit line */}
              {showFitLine && (
                <line
                  x1={scaleX(xMin)}
                  y1={scaleY(slope * xMin + intercept)}
                  x2={scaleX(xMax)}
                  y2={scaleY(slope * xMax + intercept)}
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  strokeDasharray="2,2"
                />
              )}

              {/* QQ scatter points */}
              {qqData.map((d, i) => (
                <circle
                  key={i}
                  cx={scaleX(d.theoretical)}
                  cy={scaleY(d.empirical)}
                  r={3}
                  fill={currentFeature.color}
                  opacity={0.7}
                />
              ))}

              {/* X axis */}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* Y axis */}
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* X axis ticks */}
              {[-2, -1, 0, 1, 2].map(val => (
                <g key={val}>
                  <line
                    x1={scaleX(val)}
                    y1={margin.top + chartH}
                    x2={scaleX(val)}
                    y2={margin.top + chartH + 5}
                    stroke="#374151"
                    strokeWidth={1.5}
                  />
                  <text
                    x={scaleX(val)}
                    y={margin.top + chartH + 20}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#64748b"
                  >
                    {val}
                  </text>
                </g>
              ))}

              {/* Y axis ticks */}
              {Array.from({ length: 6 }, (_, i) => {
                const val = yMin + (yMax - yMin) * i / 5;
                return (
                  <g key={i}>
                    <line
                      x1={margin.left - 5}
                      y1={scaleY(val)}
                      x2={margin.left}
                      y2={scaleY(val)}
                      stroke="#374151"
                      strokeWidth={1.5}
                    />
                    <text
                      x={margin.left - 10}
                      y={scaleY(val)}
                      textAnchor="end"
                      fontSize="10"
                      fill="#64748b"
                      alignmentBaseline="middle"
                    >
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Axis labels */}
              <text
                x={margin.left + chartW / 2}
                y={margin.top + chartH + 45}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
              >
                鐞嗚鍒嗕綅鏁?(鏍囧噯姝ｆ€?
              </text>

              <text
                x={margin.left - 40}
                y={margin.top + chartH / 2}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
                transform={`rotate(-90 ${margin.left - 40} ${margin.top + chartH / 2})`}
              >
                鏍锋湰鍒嗕綅鏁?({currentFeature.name}, {currentFeature.unit})
              </text>

              {/* Legend */}
              <g transform={`translate(${margin.left + 10}, ${margin.top + 10})`}>
                <circle cx={6} cy={6} r={3} fill={currentFeature.color} opacity={0.7} />
                <text x={15} y={10} fontSize="11" fill="#374151">QQ 鏁ｇ偣</text>
                {showReferenceLine && (
                  <g transform="translate(0, 18)">
                    <line x1={0} y1={6} x2={14} y2={6} stroke="#94a3b8" strokeWidth={2} strokeDasharray="4,4" />
                    <text x={20} y={10} fontSize="11" fill="#374151">y = x 鍙傝€冪嚎</text>
                  </g>
                )}
              </g>
            </svg>
          </div>

          {/* 鍥涗釜鐗瑰緛瀵规瘮 */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-sm font-medium text-green-700 mb-2">鉁?鎺ヨ繎姝ｆ€佸垎甯?/div>
              <div className="text-xs text-green-600 space-y-1">
                <div><strong>鑺辫惣闀垮害锛?/strong>鏁ｇ偣鎺ヨ繎鐩寸嚎</div>
                <div><strong>鑺辫惣瀹藉害锛?/strong>杈冨ソ鐨勭嚎鎬у叧绯?/div>
                <div className="text-xs text-green-500 mt-2 bg-white rounded p-2">
                  QQ 鍥炬暎鐐规部瀵硅绾垮垎甯冿紝琛ㄦ槑鏁版嵁鍩烘湰绗﹀悎姝ｆ€佸垎甯?
                </div>
              </div>
            </div>

            <div className="bg-red-50 rounded-lg p-3">
              <div className="text-sm font-medium text-red-700 mb-2">鉁?鍋忕姝ｆ€佸垎甯?/div>
              <div className="text-xs text-red-600 space-y-1">
                <div><strong>鑺辩摚闀垮害锛?/strong>鏄庢樉鐨勬洸绾垮舰鎬?/div>
                <div><strong>鑺辩摚瀹藉害锛?/strong>澶氬嘲鐗瑰緛鏄庢樉</div>
                <div className="text-xs text-red-500 mt-2 bg-white rounded p-2">
                  QQ 鍥炬暎鐐瑰亸绂诲瑙掔嚎锛屽憟鐜?S 褰㈡垨鍏朵粬鏇茬嚎锛屼笉绗﹀悎姝ｆ€佸垎甯?
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>QQ 鍥惧垽璇绘寚鍗楋細</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鎺ヨ繎鐩寸嚎锛?/strong>鏁版嵁绗﹀悎鍋囪鍒嗗竷锛堟鎬佸垎甯冿級</li>
          <li><strong>S 褰㈡洸绾匡細</strong>鏁版嵁鍛堢幇鍋忔€侊紙宸﹀亸鎴栧彸鍋忥級</li>
          <li><strong>涓ょ涓婄繕锛?/strong>鑲ュ熬鍒嗗竷锛坔eavy-tailed锛夛紝鏋佺鍊艰緝澶?/li>
          <li><strong>涓ょ涓嬪集锛?/strong>鐦﹀熬鍒嗗竷锛坙ight-tailed锛夛紝鏋佺鍊艰緝灏?/li>
          <li><strong>澶氭鎶樼嚎锛?/strong>澶氬嘲鍒嗗竷鎴栨贩鍚堝垎甯?/li>
        </ul>
      </div>
    </div>
  );
}
