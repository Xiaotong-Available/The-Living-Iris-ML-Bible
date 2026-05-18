'use client';
import { useState, useMemo } from 'react';

// Logistic PDF: f(x) = exp(-(x-渭)/s) / (s * (1 + exp(-(x-渭)/s))^2)
const logisticPDF = (x: number, mu: number, s: number): number => {
  const z = (x - mu) / s;
  const expNegZ = Math.exp(-z);
  return expNegZ / (s * Math.pow(1 + expNegZ, 2));
};

// Logistic CDF: F(x) = 1 / (1 + exp(-(x-渭)/s))
const logisticCDF = (x: number, mu: number, s: number): number => {
  const z = (x - mu) / s;
  return 1 / (1 + Math.exp(-z));
};

// Gaussian PDF for comparison
const gaussianPDF = (x: number, mu: number, sigma: number): number => {
  const coef = 1 / (sigma * Math.sqrt(2 * Math.PI));
  return coef * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
};

// Gaussian CDF
const erf = (x: number): number => {
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  const t = 1 / (1 + p * x);
  const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
};

const gaussianCDF = (x: number, mu: number, sigma: number): number => {
  return 0.5 * (1 + erf((x - mu) / (sigma * Math.sqrt(2))));
};

export default function LogisticDistPlay() {
  const [mu, setMu] = useState(0);
  const [s, setS] = useState(0.55); // s 鈮?0.55 makes logistic height match N(0,1) at x=0
  const [showComparison, setShowComparison] = useState(true);
  const [showCDF, setShowCDF] = useState(false);

  // SVG dimensions
  const width = 400, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = -5, xMax = 5;
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;

  // Generate points
  const { logisticPoints, gaussianPoints, maxPDF, diffPoints } = useMemo(() => {
    const logistic: { x: number; pdf: number; cdf: number }[] = [];
    const gaussian: { x: number; pdf: number; cdf: number }[] = [];
    const diff: { x: number; y: number }[] = [];
    let maxY = 0;
    
    // Match Gaussian sigma to logistic s for fair comparison
    // For logistic with s, variance = (蟺虏s虏)/3, so 蟽 = 蟺s/鈭?
    const sigma = Math.PI * s / Math.sqrt(3);
    
    for (let x = xMin; x <= xMax; x += 0.05) {
      const lPdf = logisticPDF(x, mu, s);
      const lCdf = logisticCDF(x, mu, s);
      const gPdf = gaussianPDF(x, mu, sigma);
      const gCdf = gaussianCDF(x, mu, sigma);
      
      logistic.push({ x, pdf: lPdf, cdf: lCdf });
      gaussian.push({ x, pdf: gPdf, cdf: gCdf });
      diff.push({ x, y: lPdf - gPdf });
      
      if (lPdf > maxY) maxY = lPdf;
      if (gPdf > maxY) maxY = gPdf;
    }
    
    return { logisticPoints: logistic, gaussianPoints: gaussian, maxPDF: maxY, diffPoints: diff };
  }, [mu, s]);

  const yMaxPDF = Math.max(maxPDF * 1.15, 0.5);
  const scaleYPDF = (y: number) => margin.top + chartH - (y / yMaxPDF) * chartH;
  const scaleYCDF = (y: number) => margin.top + chartH - y * chartH;

  // Variance and stats
  const variance = (Math.PI * Math.PI * s * s) / 3;
  const stdDev = Math.sqrt(variance);

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 閫昏緫鍒嗗竷 (Logistic Distribution)</h3>
        <p className="text-sm text-slate-500">褰技楂樻柉锛屼絾鏈夊帤灏剧壒鎬?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟璁剧疆</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>浣嶇疆 渭</span>
                  <span>{mu.toFixed(1)}</span>
                </div>
                <input
                  type="range" min={-2} max={2} step={0.5} value={mu}
                  onChange={(e) => setMu(parseFloat(e.target.value))}
                  className="w-full accent-violet-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>褰㈢姸 s</span>
                  <span>{s.toFixed(2)}</span>
                </div>
                <input
                  type="range" min={0.3} max={1.5} step={0.05} value={s}
                  onChange={(e) => setS(parseFloat(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鏄剧ず閫夐」</div>
            <div className="space-y-2">
              <button
                onClick={() => setShowCDF(!showCDF)}
                className={`w-full px-3 py-2 rounded-lg text-sm transition ${
                  showCDF ? 'bg-violet-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {showCDF ? '馃搱 鏄剧ず CDF' : '馃搳 鏄剧ず PDF'}
              </button>
              <button
                onClick={() => setShowComparison(!showComparison)}
                className={`w-full px-3 py-2 rounded-lg text-sm transition ${
                  showComparison ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {showComparison ? '馃攧 瀵规瘮楂樻柉' : '馃搳 浠呴€昏緫鍒嗗竷'}
              </button>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">PDF 鍏紡</div>
            <div className="text-xs text-violet-700 font-mono text-center">
              f(x) = e<sup>-(x-渭)/s</sup> / [s(1+e<sup>-(x-渭)/s</sup>)虏]
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">CDF锛圫igmoid锛?/div>
            <div className="text-xs text-purple-700 font-mono text-center">
              F(x) = 1 / (1 + e<sup>-(x-渭)/s</sup>)
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-indigo-700 space-y-1 font-mono">
              <div>E(X) = 渭 = {mu.toFixed(1)}</div>
              <div>Var(X) = 蟺虏s虏/3 = {variance.toFixed(3)}</div>
              <div>蟽 = 蟺s/鈭? = {stdDev.toFixed(3)}</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showCDF ? 'CDF' : 'PDF'}: Logistic(渭={mu}, s={s.toFixed(2)})
              {showComparison && ' vs 楂樻柉鍒嗗竷'}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-logistic" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-logistic)" />

              {showCDF ? (
                <>
                  {/* Gaussian CDF */}
                  {showComparison && (
                    <path
                      d={gaussianPoints.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleYCDF(p.cdf)}`
                      ).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth={2}
                      strokeDasharray="4,2"
                    />
                  )}
                  
                  {/* Logistic CDF */}
                  <path
                    d={logisticPoints.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleYCDF(p.cdf)}`
                    ).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                  />
                </>
              ) : (
                <>
                  {/* Gaussian PDF */}
                  {showComparison && (
                    <path
                      d={gaussianPoints.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleYPDF(p.pdf)}`
                      ).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth={2}
                      strokeDasharray="4,2"
                    />
                  )}
                  
                  {/* Logistic PDF */}
                  <path
                    d={`M ${scaleX(logisticPoints[0].x)} ${scaleYPDF(0)} ` +
                      logisticPoints.map(p => `L ${scaleX(p.x)} ${scaleYPDF(p.pdf)}`).join(' ') +
                      ` L ${scaleX(logisticPoints[logisticPoints.length - 1].x)} ${scaleYPDF(0)} Z`}
                    fill="rgba(139, 92, 246, 0.2)"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                  />

                  {/* Fat tail highlight areas */}
                  {showComparison && (
                    <>
                      <rect x={scaleX(-4.5)} y={margin.top} width={scaleX(-3) - scaleX(-4.5)} height={chartH} fill="rgba(249, 115, 22, 0.1)" />
                      <rect x={scaleX(3)} y={margin.top} width={scaleX(4.5) - scaleX(3)} height={chartH} fill="rgba(249, 115, 22, 0.1)" />
                      <text x={scaleX(-3.7)} y={margin.top + 20} fontSize="9" fill="#f97316">鍘氬熬</text>
                      <text x={scaleX(3.3)} y={margin.top + 20} fontSize="9" fill="#f97316">鍘氬熬</text>
                    </>
                  )}
                </>
              )}

              {/* Mean line */}
              <line
                x1={scaleX(mu)}
                y1={margin.top}
                x2={scaleX(mu)}
                y2={margin.top + chartH}
                stroke="#ef4444"
                strokeWidth={1}
                strokeDasharray="3,2"
              />

              {/* Legend */}
              <line x1={margin.left + 10} y1={margin.top + 12} x2={margin.left + 30} y2={margin.top + 12} stroke="#8b5cf6" strokeWidth={2.5} />
              <text x={margin.left + 35} y={margin.top + 15} fontSize="9" fill="#8b5cf6">Logistic</text>
              {showComparison && (
                <>
                  <line x1={margin.left + 90} y1={margin.top + 12} x2={margin.left + 110} y2={margin.top + 12} stroke="#94a3b8" strokeWidth={2} strokeDasharray="4,2" />
                  <text x={margin.left + 115} y={margin.top + 15} fontSize="9" fill="#94a3b8">Gaussian</text>
                </>
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[-4, -2, 0, 2, 4].map(v => (
                <g key={v}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 16} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                {showCDF ? 'F(x)' : 'f(x)'}
              </text>
            </svg>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-violet-50 rounded-lg p-3">
              <div className="text-sm font-medium text-violet-700 mb-1">鍘氬熬 (Fat Tail)</div>
              <div className="text-xs text-violet-600">
                灏鹃儴姣旈珮鏂垎甯冩洿"鍘?锛屾瀬绔€兼洿甯歌
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">Sigmoid 鍑芥暟</div>
              <div className="text-xs text-purple-600">
                CDF 姝ｆ槸鏈哄櫒瀛︿範涓殑 Sigmoid 鍑芥暟锛?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>閫昏緫鍒嗗竷</strong>鐨?CDF 鏄憲鍚嶇殑 <strong>Sigmoid 鍑芥暟</strong>锛屽箍娉涘簲鐢ㄤ簬閫昏緫鍥炲綊鍜岀缁忕綉缁溿€?
        涓庨珮鏂垎甯冪浉姣旓紝閫昏緫鍒嗗竷涓績"绋嶇槮"浣嗗熬閮ㄦ洿"鍘?銆?
      </div>
    </div>
  );
}
