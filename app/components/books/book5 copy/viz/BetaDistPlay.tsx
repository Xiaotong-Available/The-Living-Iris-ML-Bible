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

// Beta function: B(伪, 尾) = 螕(伪)螕(尾) / 螕(伪+尾)
const betaFunc = (alpha: number, beta: number): number => {
  return (gamma(alpha) * gamma(beta)) / gamma(alpha + beta);
};

// Beta PDF: f(x) = x^(伪-1) * (1-x)^(尾-1) / B(伪,尾)
const betaPDF = (x: number, alpha: number, beta: number): number => {
  if (x <= 0 || x >= 1) return 0;
  const result = Math.pow(x, alpha - 1) * Math.pow(1 - x, beta - 1) / betaFunc(alpha, beta);
  return isNaN(result) || !isFinite(result) ? 0 : result;
};

// Beta CDF (numerical integration)
const betaCDF = (x: number, alpha: number, beta: number): number => {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const steps = 200;
  const dx = x / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const xi = (i + 0.5) * dx;
    sum += betaPDF(xi, alpha, beta) * dx;
  }
  return Math.min(sum, 1);
};

export default function BetaDistPlay() {
  const [alpha, setAlpha] = useState(2);
  const [beta, setBeta] = useState(5);
  const [showCDF, setShowCDF] = useState(false);

  // SVG dimensions
  const width = 400, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const scaleX = (x: number) => margin.left + x * chartW;

  // Statistics
  const mean = alpha / (alpha + beta);
  const variance = (alpha * beta) / ((alpha + beta) ** 2 * (alpha + beta + 1));
  const mode = (alpha > 1 && beta > 1) ? (alpha - 1) / (alpha + beta - 2) : NaN;

  // Generate points
  const { pdfPoints, cdfPoints, maxPDF } = useMemo(() => {
    const pdf: { x: number; y: number }[] = [];
    const cdf: { x: number; y: number }[] = [];
    let maxY = 0;
    
    for (let x = 0.005; x <= 0.995; x += 0.01) {
      const pdfY = betaPDF(x, alpha, beta);
      const cdfY = betaCDF(x, alpha, beta);
      if (!isNaN(pdfY) && isFinite(pdfY)) {
        pdf.push({ x, y: pdfY });
        if (pdfY > maxY) maxY = pdfY;
      }
      cdf.push({ x, y: cdfY });
    }
    
    return { pdfPoints: pdf, cdfPoints: cdf, maxPDF: maxY };
  }, [alpha, beta]);

  const yMax = showCDF ? 1.1 : Math.min(Math.max(maxPDF * 1.1, 1), 6);
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // Presets
  const presets = [
    { label: 'U(0,1)', alpha: 1, beta: 1 },
    { label: '宸﹀亸', alpha: 5, beta: 2 },
    { label: '鍙冲亸', alpha: 2, beta: 5 },
    { label: '瀵圭О', alpha: 3, beta: 3 },
    { label: 'U褰?, alpha: 0.5, beta: 0.5 },
  ];

  // Shape description
  const getShapeDesc = () => {
    if (alpha === 1 && beta === 1) return '鍧囧寑鍒嗗竷 U(0,1)';
    if (alpha < 1 && beta < 1) return 'U褰㈠垎甯冿紝涓ょ闆嗕腑';
    if (alpha < 1 && beta >= 1) return '宸︾闆嗕腑锛圝褰級';
    if (alpha >= 1 && beta < 1) return '鍙崇闆嗕腑锛堝弽J褰級';
    if (alpha === beta) return '瀵圭О鍒嗗竷';
    if (alpha > beta) return '宸﹀亸锛堝悜鍙冲€炬枩锛?;
    return '鍙冲亸锛堝悜宸﹀€炬枩锛?;
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 Beta 鍒嗗竷 (Beta Distribution)</h3>
        <p className="text-sm text-slate-500">姒傜巼鐨勬鐜?鈥?璐濆彾鏂帹鏂殑鍩虹煶</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟 伪</div>
            <input
              type="range" min={0.1} max={10} step={0.1} value={alpha}
              onChange={(e) => setAlpha(parseFloat(e.target.value))}
              className="w-full accent-indigo-500"
            />
            <div className="text-center text-lg font-bold text-indigo-600 mt-2">
              伪 = {alpha.toFixed(1)}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟 尾</div>
            <input
              type="range" min={0.1} max={10} step={0.1} value={beta}
              onChange={(e) => setBeta(parseFloat(e.target.value))}
              className="w-full accent-violet-500"
            />
            <div className="text-center text-lg font-bold text-violet-600 mt-2">
              尾 = {beta.toFixed(1)}
            </div>
          </div>

          {/* Presets */}
          <div className="flex flex-wrap gap-1">
            {presets.map(p => (
              <button
                key={p.label}
                onClick={() => { setAlpha(p.alpha); setBeta(p.beta); }}
                className={`px-2 py-1 rounded text-xs transition ${
                  alpha === p.alpha && beta === p.beta 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowCDF(!showCDF)}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              showCDF ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showCDF ? '馃搱 CDF' : '馃搳 PDF'}
          </button>

          {/* Statistics */}
          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-indigo-700 space-y-1 font-mono">
              <div>E(X) = 伪/(伪+尾) = {mean.toFixed(3)}</div>
              <div>Var(X) = {variance.toFixed(4)}</div>
              <div>浼楁暟 = {!isNaN(mode) ? mode.toFixed(3) : '涓嶅瓨鍦?}</div>
            </div>
          </div>

          {/* Shape */}
          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">褰㈡€?/div>
            <div className="text-xs text-violet-700">{getShapeDesc()}</div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showCDF ? 'CDF' : 'PDF'}: Beta({alpha.toFixed(1)}, {beta.toFixed(1)})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-beta" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-beta)" />

              {/* Domain [0,1] highlight */}
              <rect x={scaleX(0)} y={margin.top} width={scaleX(1) - scaleX(0)} height={chartH}
                fill="rgba(99, 102, 241, 0.05)" />

              {showCDF ? (
                <path
                  d={cdfPoints.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                />
              ) : (
                <>
                  {/* PDF curve */}
                  <path
                    d={`M ${scaleX(0)} ${scaleY(0)} ` +
                      pdfPoints.map(p => `L ${scaleX(p.x)} ${scaleY(Math.min(p.y, yMax))}`).join(' ') +
                      ` L ${scaleX(1)} ${scaleY(0)} Z`}
                    fill="rgba(99, 102, 241, 0.2)"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                  />

                  {/* Mean marker */}
                  <line x1={scaleX(mean)} y1={margin.top} x2={scaleX(mean)} y2={margin.top + chartH}
                    stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4,2" />
                  <text x={scaleX(mean)} y={margin.top - 5} textAnchor="middle" fontSize="9" fill="#ef4444">
                    E(X)
                  </text>

                  {/* Mode marker */}
                  {!isNaN(mode) && mode >= 0 && mode <= 1 && (
                    <>
                      <line x1={scaleX(mode)} y1={margin.top} x2={scaleX(mode)} y2={margin.top + chartH}
                        stroke="#22c55e" strokeWidth={1.5} strokeDasharray="2,2" />
                      <text x={scaleX(mode)} y={margin.top + 12} textAnchor="middle" fontSize="9" fill="#22c55e">
                        Mode
                      </text>
                    </>
                  )}
                </>
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[0, 0.25, 0.5, 0.75, 1].map(v => (
                <g key={v}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 16} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x 鈭?[0, 1]</text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                {showCDF ? 'F(x)' : 'f(x)'}
              </text>
            </svg>
          </div>

          {/* Key insight */}
          <div className="mt-4 bg-gradient-to-r from-indigo-100 to-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">鉁?鐗规畩鎯呭喌</div>
            <div className="grid grid-cols-2 gap-2 text-xs text-indigo-700">
              <div>鈥?Beta(1,1) = U(0,1)</div>
              <div>鈥?伪 = 尾 鏃跺绉?/div>
              <div>鈥?伪 {'<'} 1, 尾 {'<'} 1 鈫?U褰?/div>
              <div>鈥?伪 {'>'} 尾 鈫?宸﹀亸</div>
            </div>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="text-sm font-medium text-indigo-700 mb-1">瀹氫箟鍩?/div>
              <div className="text-xs text-indigo-600">
                x 鈭?[0, 1]锛岄€傚悎寤烘ā姒傜巼
              </div>
            </div>
            <div className="bg-violet-50 rounded-lg p-3">
              <div className="text-sm font-medium text-violet-700 mb-1">鍏辫江鍏堥獙</div>
              <div className="text-xs text-violet-600">
                浜岄」鍒嗗竷鐨勫叡杞厛楠屽垎甯?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>Beta 鍒嗗竷</strong>瀹氫箟鍦?[0,1] 鍖洪棿锛岃绉颁负<strong>"姒傜巼鐨勬鐜?</strong>銆?
        瀹冨湪<strong>璐濆彾鏂帹鏂?/strong>涓綔涓?strong>鍏堥獙鍒嗗竷</strong>鍙戞尌鏍稿績浣滅敤锛?
        鏄簩椤瑰垎甯冨弬鏁扮殑鍏辫江鍏堥獙銆?
      </div>
    </div>
  );
}
