'use client';
import { useState, useMemo } from 'react';

// Gamma function approximation
const gamma = (z: number): number => {
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  }
  z -= 1;
  const g = 7;
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  let x = c[0];
  for (let i = 1; i < g + 2; i++) {
    x += c[i] / (z + i);
  }
  const t = z + g + 0.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
};

// Chi-square PDF: f(x) = (x^(k/2-1) * e^(-x/2)) / (2^(k/2) * 螕(k/2))
const chiSquarePDF = (x: number, k: number): number => {
  if (x <= 0) return 0;
  const halfK = k / 2;
  const coef = 1 / (Math.pow(2, halfK) * gamma(halfK));
  return coef * Math.pow(x, halfK - 1) * Math.exp(-x / 2);
};

// Chi-square CDF (numerical integration approximation)
const chiSquareCDF = (x: number, k: number): number => {
  if (x <= 0) return 0;
  const steps = 200;
  const dx = x / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const xi = (i + 0.5) * dx;
    sum += chiSquarePDF(xi, k) * dx;
  }
  return Math.min(sum, 1);
};

export default function ChiSquareDistPlay() {
  const [k, setK] = useState(3);
  const [showCDF, setShowCDF] = useState(false);

  // SVG dimensions
  const width = 400, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMax = Math.max(k * 3, 15);
  const scaleX = (x: number) => margin.left + (x / xMax) * chartW;

  // Statistics
  const mean = k;
  const variance = 2 * k;
  const mode = Math.max(k - 2, 0);

  // Generate points
  const { pdfPoints, cdfPoints, maxPDF } = useMemo(() => {
    const pdf: { x: number; y: number }[] = [];
    const cdf: { x: number; y: number }[] = [];
    let maxY = 0;
    
    for (let x = 0.01; x <= xMax; x += xMax / 100) {
      const pdfY = chiSquarePDF(x, k);
      const cdfY = chiSquareCDF(x, k);
      pdf.push({ x, y: pdfY });
      cdf.push({ x, y: cdfY });
      if (pdfY > maxY && !isNaN(pdfY) && isFinite(pdfY)) maxY = pdfY;
    }
    
    return { pdfPoints: pdf, cdfPoints: cdf, maxPDF: maxY };
  }, [k, xMax]);

  // Multiple k values for comparison
  const multiKPoints = useMemo(() => {
    const kValues = [1, 2, 3, 5, 10];
    return kValues.map(kVal => {
      const points: { x: number; y: number }[] = [];
      for (let x = 0.01; x <= 15; x += 0.2) {
        const y = chiSquarePDF(x, kVal);
        if (!isNaN(y) && isFinite(y)) {
          points.push({ x, y });
        }
      }
      return { k: kVal, points };
    });
  }, []);

  const yMax = showCDF ? 1.1 : Math.min(Math.max(maxPDF * 1.1, 0.2), 1);
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // k presets
  const kPresets = [1, 2, 3, 5, 10, 20, 30];

  return (
    <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 鍗℃柟鍒嗗竷 (Chi-Square Distribution)</h3>
        <p className="text-sm text-slate-500">k 涓嫭绔嬫爣鍑嗘鎬佸彉閲忓钩鏂瑰拰鐨勫垎甯?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鑷敱搴?k (df)</div>
            <input
              type="range" min={1} max={30} step={1} value={k}
              onChange={(e) => setK(parseInt(e.target.value))}
              className="w-full accent-red-500"
            />
            <div className="text-center text-lg font-bold text-red-600 mt-2">
              k = {k}
            </div>
            
            <div className="flex flex-wrap gap-1 mt-3">
              {kPresets.map(kVal => (
                <button
                  key={kVal}
                  onClick={() => setK(kVal)}
                  className={`px-2 py-1 rounded text-xs transition ${
                    k === kVal ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {kVal}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowCDF(!showCDF)}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              showCDF ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showCDF ? '馃搱 CDF' : '馃搳 PDF'}
          </button>

          {/* Statistics */}
          <div className="bg-red-100 rounded-lg p-4">
            <div className="text-sm font-medium text-red-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-red-700 space-y-1 font-mono">
              <div>E(X) = k = {mean}</div>
              <div>Var(X) = 2k = {variance}</div>
              <div>浼楁暟 = max(k-2, 0) = {mode}</div>
            </div>
          </div>

          {/* Definition */}
          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">瀹氫箟</div>
            <div className="text-xs text-orange-700 font-mono text-center">
              X = 危 Z<sub>i</sub>虏 ~ 蠂虏(k)
            </div>
            <div className="text-xs text-orange-600 text-center mt-1">
              Z<sub>i</sub> ~ N(0,1) 鐙珛
            </div>
          </div>

          {/* Insight */}
          <div className="bg-yellow-100 rounded-lg p-4">
            <div className="text-sm font-medium text-yellow-800 mb-2">褰㈡€佸彉鍖?/div>
            <div className="text-xs text-yellow-700">
              {k === 1 ? 'k=1: 鍦▁=0澶勬湁娓愯繎绾? : 
               k === 2 ? 'k=2: 鎸囨暟鍒嗗竷褰㈡€? :
               k < 10 ? 'k<10: 鏄庢樉鍙冲亸' : 
               k >= 30 ? 'k鈮?0: 鎺ヨ繎姝ｆ€佸垎甯? : '涓瓑鍋忔€?}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showCDF ? 'CDF' : 'PDF'}: 蠂虏({k})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-chi" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-chi)" />

              {showCDF ? (
                <path
                  d={cdfPoints.filter(p => !isNaN(p.y) && isFinite(p.y)).map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                />
              ) : (
                <>
                  {/* PDF curve */}
                  <path
                    d={`M ${scaleX(0)} ${scaleY(0)} ` +
                      pdfPoints.filter(p => !isNaN(p.y) && isFinite(p.y)).map(p => 
                        `L ${scaleX(p.x)} ${scaleY(Math.min(p.y, yMax))}`
                      ).join(' ') +
                      ` L ${scaleX(pdfPoints[pdfPoints.length - 1]?.x || xMax)} ${scaleY(0)} Z`}
                    fill="rgba(239, 68, 68, 0.2)"
                    stroke="#ef4444"
                    strokeWidth={2.5}
                  />

                  {/* Mean marker */}
                  {mean <= xMax && (
                    <>
                      <line x1={scaleX(mean)} y1={margin.top} x2={scaleX(mean)} y2={margin.top + chartH}
                        stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="4,2" />
                      <text x={scaleX(mean)} y={margin.top - 5} textAnchor="middle" fontSize="9" fill="#3b82f6">
                        E(X)={mean}
                      </text>
                    </>
                  )}
                </>
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {Array.from({ length: 6 }, (_, i) => Math.round(i * xMax / 5)).map(v => (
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

          {/* Multiple k comparison */}
          <div className="mt-4 bg-slate-50 rounded-lg p-4">
            <div className="text-sm font-medium text-slate-700 mb-2">涓嶅悓鑷敱搴﹀姣?/div>
            <div className="flex items-center gap-4 text-xs flex-wrap">
              {multiKPoints.map((d, i) => (
                <div key={d.k} className="flex items-center gap-1">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: `hsl(${0 + i * 15}, 70%, 50%)` }}
                  />
                  <span>k={d.k}</span>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              k 瓒婂ぇ 鈫?鏈熸湜瓒婂ぇ 鈫?瓒婃帴杩戞鎬佸垎甯?
            </div>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-red-50 rounded-lg p-3">
              <div className="text-sm font-medium text-red-700 mb-1">鍙彇姝ｅ€?/div>
              <div className="text-xs text-red-600">
                X = 危 Z虏 鈮?0锛屾€绘槸闈炶礋
              </div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="text-sm font-medium text-orange-700 mb-1">椹皬璺濈</div>
              <div className="text-xs text-orange-600">
                椹皬璺濈鐨勫钩鏂规湇浠?蠂虏 鍒嗗竷
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍗℃柟鍒嗗竷</strong>鏄?k 涓嫭绔嬫爣鍑嗘鎬侀殢鏈哄彉閲?strong>骞虫柟鍜?/strong>鐨勫垎甯冦€?
        骞挎硾鐢ㄤ簬<strong>鍋囪妫€楠?/strong>锛堝鍗℃柟妫€楠岋級銆?strong>缃俊鍖洪棿</strong>浼拌鍜?strong>椹皬璺濈</strong>璁＄畻銆?
      </div>
    </div>
  );
}
