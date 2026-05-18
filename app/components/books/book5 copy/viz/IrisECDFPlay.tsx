'use client';
import { useState, useMemo } from 'react';

// Iris dataset (same as before)
const irisData = {
  sepalLength: [5.1, 4.9, 4.7, 4.6, 5.0, 5.4, 4.6, 5.0, 4.4, 4.9, 5.4, 4.8, 4.8, 4.3, 5.8, 5.7, 5.4, 5.1, 5.7, 5.1, 5.4, 5.1, 4.6, 5.1, 4.8, 5.0, 5.0, 5.2, 5.2, 4.7, 4.8, 5.4, 5.2, 5.5, 4.9, 5.0, 5.5, 4.9, 4.4, 5.1, 5.0, 4.5, 4.4, 5.0, 5.1, 4.8, 5.1, 4.6, 5.3, 5.0, 7.0, 6.4, 6.9, 5.5, 6.5, 5.7, 6.3, 4.9, 6.6, 5.2, 5.0, 5.9, 6.0, 6.1, 5.6, 6.7, 5.6, 5.8, 6.2, 5.6, 5.9, 6.1, 6.3, 6.1, 6.4, 6.6, 6.8, 6.7, 6.0, 5.7, 5.5, 5.5, 5.8, 6.0, 5.4, 6.0, 6.7, 6.3, 5.6, 5.5, 5.5, 6.1, 5.8, 5.0, 5.6, 5.7, 5.7, 6.2, 5.1, 5.7, 6.3, 5.8, 7.1, 6.3, 6.5, 7.6, 4.9, 7.3, 6.7, 7.2, 6.5, 6.4, 6.8, 5.7, 5.8, 6.4, 6.5, 7.7, 7.7, 6.0, 6.9, 5.6, 7.7, 6.3, 6.7, 7.2, 6.2, 6.1, 6.4, 7.2, 7.4, 7.9, 6.4, 6.3, 6.1, 7.7, 6.3, 6.4, 6.0, 6.9, 6.7, 6.9, 5.8, 6.8, 6.7, 6.7, 6.3, 6.5, 6.2, 5.9],
  sepalWidth: [3.5, 3.0, 3.2, 3.1, 3.6, 3.9, 3.4, 3.4, 2.9, 3.1, 3.7, 3.4, 3.0, 3.0, 4.0, 4.4, 3.9, 3.5, 3.8, 3.8, 3.4, 3.7, 3.6, 3.3, 3.4, 3.0, 3.4, 3.5, 3.4, 3.2, 3.1, 3.4, 4.1, 4.2, 3.1, 3.2, 3.5, 3.6, 3.0, 3.4, 3.5, 2.3, 3.2, 3.5, 3.8, 3.0, 3.8, 3.2, 3.7, 3.3, 3.2, 3.2, 3.1, 2.3, 2.8, 2.8, 3.3, 2.4, 2.9, 2.7, 2.0, 3.0, 2.2, 2.9, 2.9, 3.1, 3.0, 2.7, 2.2, 2.5, 3.2, 2.8, 2.5, 2.8, 2.9, 3.0, 2.8, 3.0, 2.9, 2.6, 2.4, 2.4, 2.7, 2.7, 3.0, 3.4, 3.1, 2.3, 3.0, 2.5, 2.6, 3.0, 2.6, 2.3, 2.7, 3.0, 2.9, 2.9, 2.5, 2.8, 3.3, 2.7, 3.0, 2.9, 3.0, 3.0, 2.5, 2.9, 2.5, 3.6, 3.2, 2.7, 3.0, 2.5, 2.8, 3.2, 3.0, 3.8, 2.6, 2.2, 3.2, 2.8, 2.8, 2.7, 3.3, 3.2, 2.8, 3.0, 2.8, 3.0, 2.8, 3.8, 2.8, 2.8, 2.6, 3.0, 3.4, 3.1, 3.0, 3.1, 3.1, 3.1, 2.7, 3.2, 3.3, 3.0, 2.5, 3.0, 3.4, 3.0],
  petalLength: [1.4, 1.4, 1.3, 1.5, 1.4, 1.7, 1.4, 1.5, 1.4, 1.5, 1.5, 1.6, 1.4, 1.1, 1.2, 1.5, 1.3, 1.4, 1.7, 1.5, 1.7, 1.5, 1.0, 1.7, 1.9, 1.6, 1.6, 1.5, 1.4, 1.6, 1.6, 1.5, 1.5, 1.4, 1.5, 1.2, 1.3, 1.4, 1.3, 1.5, 1.3, 1.3, 1.3, 1.6, 1.9, 1.4, 1.6, 1.4, 1.5, 1.4, 4.7, 4.5, 4.9, 4.0, 4.6, 4.5, 4.7, 3.3, 4.6, 3.9, 3.5, 4.2, 4.0, 4.7, 3.6, 4.4, 4.5, 4.1, 4.5, 3.9, 4.8, 4.0, 4.9, 4.7, 4.3, 4.4, 4.8, 5.0, 4.5, 3.5, 3.8, 3.7, 3.9, 5.1, 4.5, 4.5, 4.7, 4.4, 4.1, 4.0, 4.4, 4.6, 4.0, 3.3, 4.2, 4.2, 4.2, 4.3, 3.0, 4.1, 6.0, 5.1, 5.9, 5.6, 5.8, 6.6, 4.5, 6.3, 5.8, 6.1, 5.1, 5.3, 5.5, 5.0, 5.1, 5.3, 5.5, 6.7, 6.9, 5.0, 5.7, 4.9, 6.7, 4.9, 5.7, 6.0, 4.8, 4.9, 5.6, 5.8, 6.1, 6.4, 5.6, 5.1, 5.6, 6.1, 5.6, 5.5, 4.8, 5.4, 5.6, 5.1, 5.1, 5.9, 5.7, 5.2, 5.0, 5.2, 5.4, 5.1],
  petalWidth: [0.2, 0.2, 0.2, 0.2, 0.2, 0.4, 0.3, 0.2, 0.2, 0.1, 0.2, 0.2, 0.1, 0.1, 0.2, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.4, 0.2, 0.5, 0.2, 0.2, 0.4, 0.2, 0.2, 0.2, 0.2, 0.4, 0.1, 0.2, 0.2, 0.2, 0.2, 0.1, 0.2, 0.2, 0.3, 0.3, 0.2, 0.6, 0.4, 0.3, 0.2, 0.2, 0.2, 0.2, 1.4, 1.5, 1.5, 1.3, 1.5, 1.3, 1.6, 1.0, 1.3, 1.4, 1.0, 1.5, 1.0, 1.4, 1.3, 1.4, 1.5, 1.0, 1.5, 1.1, 1.8, 1.3, 1.5, 1.2, 1.3, 1.4, 1.4, 1.7, 1.5, 1.0, 1.1, 1.0, 1.2, 1.6, 1.5, 1.6, 1.5, 1.3, 1.3, 1.3, 1.2, 1.4, 1.2, 1.0, 1.3, 1.2, 1.3, 1.3, 1.1, 1.3, 2.5, 1.9, 2.1, 1.8, 2.2, 2.1, 1.7, 1.8, 1.8, 2.5, 2.0, 1.9, 2.1, 2.0, 2.4, 2.3, 1.8, 2.2, 2.3, 1.5, 2.3, 2.0, 2.0, 1.8, 2.1, 1.8, 1.8, 1.8, 2.1, 1.6, 1.9, 2.0, 2.2, 1.5, 1.4, 2.3, 2.4, 1.8, 1.8, 2.1, 2.4, 2.3, 1.9, 2.3, 2.5, 2.3, 1.9, 2.0, 2.3, 1.8]
};

// Calculate statistics
const calculateStats = (data: number[]) => {
  const n = data.length;
  const mean = data.reduce((a, b) => a + b, 0) / n;
  const variance = data.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / n;
  const std = Math.sqrt(variance);
  return { mean, std };
};

// Calculate ECDF
const calculateECDF = (data: number[]) => {
  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;
  return sorted.map((value, i) => ({
    x: value,
    ecdf: (i + 1) / n
  }));
};

// Gaussian CDF
const gaussianCDF = (x: number, mu: number, sigma: number) => {
  const erf = (x: number) => {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  };
  return 0.5 * (1 + erf((x - mu) / (sigma * Math.sqrt(2))));
};

// Inverse Gaussian CDF (PPF)
const gaussianPPF = (p: number, mu: number, sigma: number) => {
  // Approximate inverse using Newton-Raphson
  let x = mu;
  for (let i = 0; i < 10; i++) {
    const pdf = (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
    const cdf = gaussianCDF(x, mu, sigma);
    x = x - (cdf - p) / pdf;
  }
  return x;
};

type FeatureName = 'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth';
type ViewMode = 'cdf' | 'ppf';

export default function IrisECDFPlay() {
  const [selectedFeature, setSelectedFeature] = useState<FeatureName>('sepalLength');
  const [viewMode, setViewMode] = useState<ViewMode>('cdf');
  const [showECDF, setShowECDF] = useState(true);
  const [showTheoretical, setShowTheoretical] = useState(true);

  const features = {
    sepalLength: { name: '鑺辫惣闀垮害', unit: 'cm', data: irisData.sepalLength, color: '#3b82f6' },
    sepalWidth: { name: '鑺辫惣瀹藉害', unit: 'cm', data: irisData.sepalWidth, color: '#10b981' },
    petalLength: { name: '鑺辩摚闀垮害', unit: 'cm', data: irisData.petalLength, color: '#f59e0b' },
    petalWidth: { name: '鑺辩摚瀹藉害', unit: 'cm', data: irisData.petalWidth, color: '#ef4444' }
  };

  const currentFeature = features[selectedFeature];
  const stats = useMemo(() => calculateStats(currentFeature.data), [currentFeature.data]);
  const ecdfData = useMemo(() => calculateECDF(currentFeature.data), [currentFeature.data]);

  const width = 700, height = 500;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = Math.min(...currentFeature.data) - 0.5;
  const xMax = Math.max(...currentFeature.data) + 0.5;

  const scaleX = viewMode === 'cdf' 
    ? (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW
    : (x: number) => margin.left + x * chartW;

  const scaleY = viewMode === 'cdf'
    ? (y: number) => margin.top + chartH - y * chartH
    : (y: number) => margin.top + chartH - ((y - xMin) / (xMax - xMin)) * chartH;

  // Generate theoretical CDF curve
  const theoreticalCDF = useMemo(() => {
    const points = [];
    const step = (xMax - xMin) / 200;
    for (let x = xMin; x <= xMax; x += step) {
      points.push({ x, y: gaussianCDF(x, stats.mean, stats.std) });
    }
    return points;
  }, [xMin, xMax, stats.mean, stats.std]);

  // Generate PPF data
  const ppfData = useMemo(() => {
    if (viewMode === 'ppf') {
      return ecdfData.map(d => ({
        p: d.ecdf,
        empirical: d.x,
        theoretical: gaussianPPF(d.ecdf, stats.mean, stats.std)
      }));
    }
    return [];
  }, [viewMode, ecdfData, stats.mean, stats.std]);

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 缁忛獙鍒嗗竷鍑芥暟 (ECDF)
        </h3>
        <p className="text-sm text-slate-500">Empirical Cumulative Distribution Function</p>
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
            <h4 className="font-bold text-slate-700 mb-3">瑙嗗浘妯″紡</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={viewMode === 'cdf'}
                  onChange={() => setViewMode('cdf')}
                  className="w-4 h-4 accent-teal-500"
                />
                <span className="text-sm">ECDF vs CDF</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={viewMode === 'ppf'}
                  onChange={() => setViewMode('ppf')}
                  className="w-4 h-4 accent-cyan-500"
                />
                <span className="text-sm">閫咵CDF vs PPF</span>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showECDF}
                  onChange={(e) => setShowECDF(e.target.checked)}
                  className="w-4 h-4 accent-teal-500"
                />
                <span className="text-sm">鏄剧ず{viewMode === 'cdf' ? 'ECDF' : '閫咵CDF'}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTheoretical}
                  onChange={(e) => setShowTheoretical(e.target.checked)}
                  className="w-4 h-4 accent-cyan-500"
                />
                <span className="text-sm">鏄剧ず鐞嗚{viewMode === 'cdf' ? 'CDF' : 'PPF'}</span>
              </label>
            </div>
          </div>

          <div className="bg-teal-100 rounded-lg p-4">
            <div className="text-sm font-medium text-teal-800 mb-2">ECDF 鐗规€?/div>
            <div className="text-xs text-teal-700 space-y-1">
              <div>鈥?闃惰穬鍑芥暟</div>
              <div>鈥?姣忕偣璺宠穬 1/n</div>
              <div>鈥?n = {currentFeature.data.length}</div>
              <div>鈥?璺宠穬澶у皬 鈮?{(1/currentFeature.data.length).toFixed(4)}</div>
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {currentFeature.name} - {viewMode === 'cdf' ? 'ECDF vs CDF' : '閫咵CDF vs PPF'}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-ecdf" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-ecdf)" />

              {viewMode === 'cdf' ? (
                <>
                  {/* ECDF闃舵鍑芥暟 */}
                  {showECDF && ecdfData.map((d, i) => {
                    if (i === 0) return null;
                    const prev = ecdfData[i - 1];
                    return (
                      <g key={i}>
                        {/* 姘村钩绾?*/}
                        <line
                          x1={scaleX(prev.x)}
                          y1={scaleY(prev.ecdf)}
                          x2={scaleX(d.x)}
                          y2={scaleY(prev.ecdf)}
                          stroke={currentFeature.color}
                          strokeWidth={2}
                        />
                        {/* 鍨傜洿绾?*/}
                        <line
                          x1={scaleX(d.x)}
                          y1={scaleY(prev.ecdf)}
                          x2={scaleX(d.x)}
                          y2={scaleY(d.ecdf)}
                          stroke={currentFeature.color}
                          strokeWidth={2}
                          opacity={0.5}
                        />
                      </g>
                    );
                  })}

                  {/* 鐞嗚CDF鏇茬嚎 */}
                  {showTheoretical && (
                    <path
                      d={theoreticalCDF.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                      ).join(' ')}
                      fill="none"
                      stroke="#1f2937"
                      strokeWidth={2}
                      strokeDasharray="4,4"
                    />
                  )}
                </>
              ) : (
                <>
                  {/* 閫咵CDF锛堢粡楠屽垎浣嶆暟锛?*/}
                  {showECDF && ppfData.map((d, i) => (
                    <circle
                      key={i}
                      cx={scaleX(d.p)}
                      cy={scaleY(d.empirical)}
                      r={2}
                      fill={currentFeature.color}
                      opacity={0.6}
                    />
                  ))}

                  {/* 鐞嗚PPF */}
                  {showTheoretical && ppfData.map((d, i) => (
                    <circle
                      key={i}
                      cx={scaleX(d.p)}
                      cy={scaleY(d.theoretical)}
                      r={2}
                      fill="#1f2937"
                      opacity={0.4}
                    />
                  ))}

                  {/* 瀵硅绾垮弬鑰?*/}
                  <line
                    x1={margin.left}
                    y1={margin.top + chartH}
                    x2={margin.left + chartW}
                    y2={margin.top}
                    stroke="#94a3b8"
                    strokeWidth={1}
                    strokeDasharray="2,2"
                  />
                </>
              )}

              {/* X杞?*/}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* Y杞?*/}
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* X杞村埢搴﹀拰鏍囩 */}
              {viewMode === 'cdf' ? (
                Array.from({ length: 6 }, (_, i) => {
                  const val = xMin + (xMax - xMin) * i / 5;
                  return (
                    <g key={i}>
                      <line x1={scaleX(val)} y1={margin.top + chartH} x2={scaleX(val)} y2={margin.top + chartH + 5} stroke="#374151" />
                      <text x={scaleX(val)} y={margin.top + chartH + 20} textAnchor="middle" fontSize="10" fill="#64748b">
                        {val.toFixed(1)}
                      </text>
                    </g>
                  );
                })
              ) : (
                [0, 0.25, 0.5, 0.75, 1].map(val => (
                  <g key={val}>
                    <line x1={scaleX(val)} y1={margin.top + chartH} x2={scaleX(val)} y2={margin.top + chartH + 5} stroke="#374151" />
                    <text x={scaleX(val)} y={margin.top + chartH + 20} textAnchor="middle" fontSize="10" fill="#64748b">
                      {val.toFixed(2)}
                    </text>
                  </g>
                ))
              )}

              {/* Y杞村埢搴?*/}
              {viewMode === 'cdf' ? (
                [0, 0.25, 0.5, 0.75, 1].map(val => (
                  <g key={val}>
                    <line x1={margin.left - 5} y1={scaleY(val)} x2={margin.left} y2={scaleY(val)} stroke="#374151" />
                    <text x={margin.left - 10} y={scaleY(val)} textAnchor="end" fontSize="10" fill="#64748b" alignmentBaseline="middle">
                      {val.toFixed(2)}
                    </text>
                  </g>
                ))
              ) : (
                Array.from({ length: 6 }, (_, i) => {
                  const val = xMin + (xMax - xMin) * i / 5;
                  return (
                    <g key={i}>
                      <line x1={margin.left - 5} y1={scaleY(val)} x2={margin.left} y2={scaleY(val)} stroke="#374151" />
                      <text x={margin.left - 10} y={scaleY(val)} textAnchor="end" fontSize="10" fill="#64748b" alignmentBaseline="middle">
                        {val.toFixed(1)}
                      </text>
                    </g>
                  );
                })
              )}

              {/* 杞存爣绛?*/}
              <text
                x={margin.left + chartW / 2}
                y={margin.top + chartH + 45}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
              >
                {viewMode === 'cdf' ? `${currentFeature.name} (${currentFeature.unit})` : 'CDF 鍊?(姒傜巼)'}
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
                {viewMode === 'cdf' ? '绱Н姒傜巼' : `${currentFeature.name} (${currentFeature.unit})`}
              </text>

              {/* Legend */}
              <g transform={`translate(${margin.left + 10}, ${margin.top + 10})`}>
                {showECDF && (
                  <g>
                    <line x1={0} y1={6} x2={20} y2={6} stroke={currentFeature.color} strokeWidth={2} />
                    <text x={25} y={10} fontSize="11" fill="#374151">
                      {viewMode === 'cdf' ? 'ECDF锛堥樁姊級' : '缁忛獙鍒嗕綅鏁?}
                    </text>
                  </g>
                )}
                {showTheoretical && (
                  <g transform="translate(0, 18)">
                    <line x1={0} y1={6} x2={20} y2={6} stroke="#1f2937" strokeWidth={2} strokeDasharray="4,4" />
                    <text x={25} y={10} fontSize="11" fill="#374151">
                      鐞嗚{viewMode === 'cdf' ? 'CDF' : 'PPF'} N({stats.mean.toFixed(1)}, {stats.std.toFixed(1)}虏)
                    </text>
                  </g>
                )}
              </g>
            </svg>
          </div>

          {/* 璇存槑鍗＄墖 */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-teal-50 rounded-lg p-3">
              <div className="text-sm font-medium text-teal-700 mb-2">
                {viewMode === 'cdf' ? 'ECDF 鐗圭偣' : '閫咵CDF 鐗圭偣'}
              </div>
              <div className="text-xs text-teal-600 space-y-1">
                {viewMode === 'cdf' ? (
                  <>
                    <div>鈥?闃舵鍑芥暟褰㈠紡</div>
                    <div>鈥?姣忎釜鏍锋湰鐐硅烦璺?1/n</div>
                    <div>鈥?闈炲弬鏁版柟娉?/div>
                    <div>鈥?鐩存帴浠庢暟鎹瀯寤?/div>
                  </>
                ) : (
                  <>
                    <div>鈥?ECDF 鐨勯€嗗嚱鏁?/div>
                    <div>鈥?缁忛獙鍒嗕綅鏁?/div>
                    <div>鈥?鐢ㄤ簬 QQ 鍥?/div>
                    <div>鈥?妫€楠屽垎甯冩嫙鍚?/div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-cyan-50 rounded-lg p-3">
              <div className="text-sm font-medium text-cyan-700 mb-2">鎷熷悎璇勪及</div>
              <div className="text-xs text-cyan-600 space-y-1">
                {(selectedFeature === 'sepalLength' || selectedFeature === 'sepalWidth') ? (
                  <>
                    <div>鉁?ECDF 涓?CDF 璐村悎</div>
                    <div>鉁?鎺ヨ繎楂樻柉鍒嗗竷</div>
                    <div>鉁?鍗曞嘲瀵圭О</div>
                  </>
                ) : (
                  <>
                    <div>鉁?ECDF 涓?CDF 鍋忕</div>
                    <div>鉁?涓嶇鍚堥珮鏂垎甯?/div>
                    <div>鉁?澶氬嘲鐗瑰緛鏄庢樉</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>ECDF 鐨勫簲鐢細</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>闈炲弬鏁颁及璁★細</strong>涓嶅亣璁剧壒瀹氬垎甯冿紝鐩存帴浠庢暟鎹瀯寤虹疮绉垎甯?/li>
          <li><strong>鍒嗗竷妫€楠岋細</strong>涓庣悊璁?CDF 姣旇緝锛屽垽鏂暟鎹槸鍚︾鍚堝亣璁惧垎甯?/li>
          <li><strong>鍙屽皠鍑芥暟锛?/strong>姣忎釜杈撳叆鍊煎搴斿敮涓€杈撳嚭鍊硷紝涓斿彲閫?/li>
          <li><strong>QQ 鍥惧熀纭€锛?/strong>閫?ECDF 鐢ㄤ簬鏋勫缓鍒嗕綅-鍒嗕綅鍥撅紝妫€楠屾鎬佹€?/li>
        </ul>
      </div>
    </div>
  );
}
