'use client';
import { useState, useMemo } from 'react';

// Gaussian PDF
const gaussianPDF = (x: number, mu: number, sigma: number): number => {
  const coef = 1 / (sigma * Math.sqrt(2 * Math.PI));
  const exp = Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
  return coef * exp;
};

// Gaussian CDF (approximation using error function)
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

// Bivariate Gaussian PDF
const bivariateGaussianPDF = (x1: number, x2: number, mu1: number, mu2: number, 
  sigma1: number, sigma2: number, rho: number): number => {
  const z1 = (x1 - mu1) / sigma1;
  const z2 = (x2 - mu2) / sigma2;
  const rhoSq = rho * rho;
  const coef = 1 / (2 * Math.PI * sigma1 * sigma2 * Math.sqrt(1 - rhoSq));
  const exp = Math.exp(-1 / (2 * (1 - rhoSq)) * (z1 * z1 - 2 * rho * z1 * z2 + z2 * z2));
  return coef * exp;
};

export default function GaussianDistPlay() {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [showBivariate, setShowBivariate] = useState(false);
  const [rho, setRho] = useState(0);
  const [sigma2, setSigma2] = useState(1);

  // SVG dimensions
  const width = 380, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // X range for univariate
  const xMin = -4, xMax = 6;
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;

  // Generate PDF/CDF points
  const { pdfPoints, cdfPoints, maxPDF } = useMemo(() => {
    const pdf: { x: number; y: number }[] = [];
    const cdf: { x: number; y: number }[] = [];
    let maxY = 0;
    
    for (let x = xMin; x <= xMax; x += 0.05) {
      const pdfY = gaussianPDF(x, mu, sigma);
      const cdfY = gaussianCDF(x, mu, sigma);
      pdf.push({ x, y: pdfY });
      cdf.push({ x, y: cdfY });
      if (pdfY > maxY) maxY = pdfY;
    }
    return { pdfPoints: pdf, cdfPoints: cdf, maxPDF: maxY };
  }, [mu, sigma]);

  const yMaxPDF = Math.max(maxPDF * 1.1, 0.5);
  const scaleYPDF = (y: number) => margin.top + chartH - (y / yMaxPDF) * chartH;
  const scaleYCDF = (y: number) => margin.top + chartH - y * chartH;

  // Bivariate heatmap
  const bivariateData = useMemo(() => {
    if (!showBivariate) return { data: [], maxZ: 1 };
    const resolution = 30;
    const range = 3;
    const step = (2 * range) / resolution;
    const data: { x1: number; x2: number; z: number }[] = [];
    let maxZ = 0;
    
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x1 = -range + (i + 0.5) * step;
        const x2 = -range + (j + 0.5) * step;
        const z = bivariateGaussianPDF(x1, x2, 0, 0, 1, sigma2, rho);
        data.push({ x1, x2, z });
        if (z > maxZ) maxZ = z;
      }
    }
    return { data, maxZ };
  }, [showBivariate, rho, sigma2]);

  // Standard normal comparison
  const stdNormalPoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = xMin; x <= xMax; x += 0.1) {
      points.push({ x, y: gaussianPDF(x, 0, 1) });
    }
    return points;
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 楂樻柉鍒嗗竷 (姝ｆ€佸垎甯?</h3>
        <p className="text-sm text-slate-500">鏈€閲嶈鐨勬鐜囧垎甯冿紝娌℃湁涔嬩竴</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-slate-700">鍒嗗竷绫诲瀷</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowBivariate(false)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  !showBivariate ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                涓€鍏?
              </button>
              <button
                onClick={() => setShowBivariate(true)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  showBivariate ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                浜屽厓
              </button>
            </div>
          </div>

          {!showBivariate ? (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3">涓€鍏冮珮鏂弬鏁?/div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>鍧囧€?渭</span>
                    <span>{mu.toFixed(1)}</span>
                  </div>
                  <input
                    type="range" min={-2} max={3} step={0.5} value={mu}
                    onChange={(e) => setMu(parseFloat(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>鏍囧噯宸?蟽</span>
                    <span>{sigma.toFixed(1)}</span>
                  </div>
                  <input
                    type="range" min={0.3} max={2} step={0.1} value={sigma}
                    onChange={(e) => setSigma(parseFloat(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3">浜屽厓楂樻柉鍙傛暟</div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>鐩稿叧绯绘暟 蟻</span>
                    <span>{rho.toFixed(2)}</span>
                  </div>
                  <input
                    type="range" min={-0.9} max={0.9} step={0.1} value={rho}
                    onChange={(e) => setRho(parseFloat(e.target.value))}
                    className="w-full accent-purple-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>蟽鈧?/span>
                    <span>{sigma2.toFixed(1)}</span>
                  </div>
                  <input
                    type="range" min={0.5} max={2} step={0.1} value={sigma2}
                    onChange={(e) => setSigma2(parseFloat(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Formula */}
          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-800 mb-2">
              {showBivariate ? '浜屽厓楂樻柉 PDF' : '涓€鍏冮珮鏂?PDF'}
            </div>
            <div className="text-xs text-blue-700 font-mono text-center">
              {showBivariate ? (
                <span>N(渭, 危) 妞渾绛夐珮绾?/span>
              ) : (
                <>
                  f(x) = (1/蟽鈭?蟺) e<sup>-(x-渭)虏/2蟽虏</sup>
                </>
              )}
            </div>
          </div>

          {/* Statistics */}
          {!showBivariate && (
            <div className="bg-indigo-100 rounded-lg p-4">
              <div className="text-sm font-medium text-indigo-800 mb-2">缁熻閲?/div>
              <div className="text-xs text-indigo-700 space-y-1 font-mono">
                <div>E(X) = 渭 = {mu.toFixed(1)}</div>
                <div>Var(X) = 蟽虏 = {(sigma * sigma).toFixed(2)}</div>
                <div>蟽 = {sigma.toFixed(2)}</div>
              </div>
            </div>
          )}

          {showBivariate && (
            <div className="bg-purple-100 rounded-lg p-4">
              <div className="text-sm font-medium text-purple-800 mb-2">妞渾褰㈡€?/div>
              <div className="text-xs text-purple-700">
                {Math.abs(rho) < 0.1 ? (
                  <span>蟻 鈮?0: 绛夐珮绾夸负鍦嗗舰锛堢嫭绔嬶級</span>
                ) : rho > 0 ? (
                  <span>蟻 {'>'} 0: 妞渾姝ｆ枩鐜囷紙姝ｇ浉鍏筹級</span>
                ) : (
                  <span>蟻 {'<'} 0: 妞渾璐熸枩鐜囷紙璐熺浉鍏筹級</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            {!showBivariate ? (
              <>
                <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                  N({mu}, {(sigma * sigma).toFixed(1)}) vs 鏍囧噯姝ｆ€?N(0,1)
                </div>
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-gauss" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-gauss)" />

                  {/* Standard normal (reference) */}
                  <path
                    d={stdNormalPoints.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleYPDF(p.y)}`
                    ).join(' ')}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth={1.5}
                    strokeDasharray="4,2"
                  />

                  {/* Current PDF */}
                  <path
                    d={`M ${scaleX(pdfPoints[0].x)} ${scaleYPDF(0)} ` +
                      pdfPoints.map(p => `L ${scaleX(p.x)} ${scaleYPDF(p.y)}`).join(' ') +
                      ` L ${scaleX(pdfPoints[pdfPoints.length - 1].x)} ${scaleYPDF(0)} Z`}
                    fill="rgba(59, 130, 246, 0.2)"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                  />

                  {/* Mean line */}
                  <line
                    x1={scaleX(mu)}
                    y1={margin.top}
                    x2={scaleX(mu)}
                    y2={margin.top + chartH}
                    stroke="#ef4444"
                    strokeWidth={1.5}
                    strokeDasharray="4,2"
                  />

                  {/* 卤蟽 lines */}
                  <line x1={scaleX(mu - sigma)} y1={margin.top} x2={scaleX(mu - sigma)} y2={margin.top + chartH} stroke="#10b981" strokeWidth={1} strokeDasharray="2,2" />
                  <line x1={scaleX(mu + sigma)} y1={margin.top} x2={scaleX(mu + sigma)} y2={margin.top + chartH} stroke="#10b981" strokeWidth={1} strokeDasharray="2,2" />

                  {/* Annotations */}
                  <text x={scaleX(mu)} y={margin.top - 8} textAnchor="middle" fontSize="10" fill="#ef4444">渭={mu}</text>
                  <text x={scaleX(mu - sigma)} y={margin.top - 8} textAnchor="middle" fontSize="9" fill="#10b981">渭-蟽</text>
                  <text x={scaleX(mu + sigma)} y={margin.top - 8} textAnchor="middle" fontSize="9" fill="#10b981">渭+蟽</text>

                  {/* Legend */}
                  <line x1={margin.left + 10} y1={margin.top + 12} x2={margin.left + 30} y2={margin.top + 12} stroke="#3b82f6" strokeWidth={2.5} />
                  <text x={margin.left + 35} y={margin.top + 15} fontSize="9" fill="#3b82f6">N({mu}, {(sigma*sigma).toFixed(1)})</text>
                  <line x1={margin.left + 120} y1={margin.top + 12} x2={margin.left + 140} y2={margin.top + 12} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4,2" />
                  <text x={margin.left + 145} y={margin.top + 15} fontSize="9" fill="#94a3b8">N(0, 1)</text>

                  {/* Axes */}
                  <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
                  <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

                  {/* Axis labels */}
                  {[-4, -2, 0, 2, 4, 6].map(v => (
                    <g key={v}>
                      <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} stroke="#64748b" />
                      <text x={scaleX(v)} y={margin.top + chartH + 16} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                    </g>
                  ))}

                  <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
                  <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                    transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>f(x)</text>
                </svg>
              </>
            ) : (
              <>
                <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                  浜屽厓楂樻柉鍒嗗竷 蟻 = {rho.toFixed(2)}
                </div>
                <svg viewBox="0 0 300 300" className="w-full max-w-[300px] mx-auto">
                  {/* Heatmap */}
                  {bivariateData.data.map((d, i) => {
                    const intensity = d.z / bivariateData.maxZ;
                    const cellSize = 300 / 30;
                    const x = ((d.x1 + 3) / 6) * 300;
                    const y = 300 - ((d.x2 + 3) / 6) * 300;
                    return (
                      <rect
                        key={i}
                        x={x - cellSize / 2}
                        y={y - cellSize / 2}
                        width={cellSize}
                        height={cellSize}
                        fill={`rgba(99, 102, 241, ${intensity})`}
                      />
                    );
                  })}

                  {/* Contour approximation (ellipse) */}
                  {[0.5, 1, 1.5, 2].map(k => {
                    const a = k * 1;
                    const b = k * sigma2;
                    const angle = rho !== 0 ? Math.atan(2 * rho / (1 - sigma2 * sigma2)) / 2 : 0;
                    return (
                      <ellipse
                        key={k}
                        cx={150}
                        cy={150}
                        rx={a * 50}
                        ry={b * 50}
                        transform={`rotate(${angle * 180 / Math.PI * Math.sign(rho) * (sigma2 > 1 ? 1 : -1)}, 150, 150)`}
                        fill="none"
                        stroke="white"
                        strokeWidth={1}
                        opacity={0.7}
                      />
                    );
                  })}

                  {/* Axes */}
                  <line x1={0} y1={150} x2={300} y2={150} stroke="#64748b" strokeWidth={0.5} />
                  <line x1={150} y1={0} x2={150} y2={300} stroke="#64748b" strokeWidth={0.5} />

                  <text x={290} y={165} fontSize="10" fill="#374151">x鈧?/text>
                  <text x={155} y={15} fontSize="10" fill="#374151">x鈧?/text>
                </svg>
              </>
            )}
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-700 mb-1">68-95-99.7 娉曞垯</div>
              <div className="text-xs text-blue-600">
                渭卤蟽: 68%, 渭卤2蟽: 95%, 渭卤3蟽: 99.7%
              </div>
            </div>
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="text-sm font-medium text-indigo-700 mb-1">瀵圭О閽熷舰鏇茬嚎</div>
              <div className="text-xs text-indigo-600">
                鍏充簬 x=渭 瀵圭О锛屽熬閮ㄥ揩閫熻“鍑?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>楂樻柉鍒嗗竷</strong>鏄嚜鐒剁晫鍜岀ぞ浼氱幇璞′腑鏈€甯歌鐨勫垎甯冦€?
        <strong>渭</strong> 鍐冲畾鍒嗗竷浣嶇疆锛?strong>蟽</strong> 鍐冲畾鍒嗗竷瀹藉害銆?
        鏍囧噯姝ｆ€佸垎甯?N(0,1) 鏄?渭=0, 蟽=1 鐨勭壒渚嬨€?
      </div>
    </div>
  );
}
