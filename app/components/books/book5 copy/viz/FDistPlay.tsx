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

// F-distribution PDF
const fPDF = (x: number, d1: number, d2: number): number => {
  if (x <= 0) return 0;
  
  const numerator = Math.pow(d1 * x / d2, d1 / 2) * Math.pow(1 + (d1 * x) / d2, -(d1 + d2) / 2);
  const denominator = x * betaFunc(d1 / 2, d2 / 2);
  
  const result = numerator / denominator;
  return isNaN(result) || !isFinite(result) ? 0 : result;
};

export default function FDistPlay() {
  const [d1, setD1] = useState(5);
  const [d2, setD2] = useState(10);
  const [showComparison, setShowComparison] = useState(false);

  // SVG dimensions
  const width = 400, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMax = 5;
  const scaleX = (x: number) => margin.left + (x / xMax) * chartW;

  // Statistics
  const mean = d2 > 2 ? d2 / (d2 - 2) : Infinity;
  const variance = d2 > 4 ? (2 * d2 * d2 * (d1 + d2 - 2)) / (d1 * (d2 - 2) * (d2 - 2) * (d2 - 4)) : Infinity;
  const mode = d1 > 2 ? ((d1 - 2) / d1) * (d2 / (d2 + 2)) : 0;

  // Generate points
  const { pdfPoints, maxPDF } = useMemo(() => {
    const pdf: { x: number; y: number }[] = [];
    let maxY = 0;
    
    for (let x = 0.01; x <= xMax; x += 0.05) {
      const y = fPDF(x, d1, d2);
      if (!isNaN(y) && isFinite(y)) {
        pdf.push({ x, y });
        if (y > maxY) maxY = y;
      }
    }
    
    return { pdfPoints: pdf, maxPDF: maxY };
  }, [d1, d2]);

  // Comparison: swap d1 and d2
  const { pdfPointsSwapped } = useMemo(() => {
    const pdf: { x: number; y: number }[] = [];
    
    for (let x = 0.01; x <= xMax; x += 0.05) {
      const y = fPDF(x, d2, d1);
      if (!isNaN(y) && isFinite(y)) {
        pdf.push({ x, y });
      }
    }
    
    return { pdfPointsSwapped: pdf };
  }, [d1, d2]);

  const yMax = Math.min(Math.max(maxPDF * 1.1, 0.5), 3);
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // Presets for d1 and d2
  const dfPresets = [1, 2, 5, 10, 20];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 F-鍒嗗竷 (F-Distribution)</h3>
        <p className="text-sm text-slate-500">涓や釜鍗℃柟鍒嗗竷姣斿€肩殑鍒嗗竷</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鑷敱搴?d鈧?/div>
            <input
              type="range" min={1} max={30} step={1} value={d1}
              onChange={(e) => setD1(parseInt(e.target.value))}
              className="w-full accent-purple-500"
            />
            <div className="text-center text-lg font-bold text-purple-600 mt-2">
              d鈧?= {d1}
            </div>
            
            <div className="flex flex-wrap gap-1 mt-3">
              {dfPresets.map(val => (
                <button
                  key={val}
                  onClick={() => setD1(val)}
                  className={`px-2 py-1 rounded text-xs transition ${
                    d1 === val ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鑷敱搴?d鈧?/div>
            <input
              type="range" min={1} max={30} step={1} value={d2}
              onChange={(e) => setD2(parseInt(e.target.value))}
              className="w-full accent-pink-500"
            />
            <div className="text-center text-lg font-bold text-pink-600 mt-2">
              d鈧?= {d2}
            </div>
            
            <div className="flex flex-wrap gap-1 mt-3">
              {dfPresets.map(val => (
                <button
                  key={val}
                  onClick={() => setD2(val)}
                  className={`px-2 py-1 rounded text-xs transition ${
                    d2 === val ? 'bg-pink-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowComparison(!showComparison)}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              showComparison ? 'bg-fuchsia-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            馃攧 浜ゆ崲 d鈧?鈫?d鈧?
          </button>

          {/* Statistics */}
          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-purple-700 space-y-1 font-mono">
              <div>E(X) = {isFinite(mean) ? mean.toFixed(3) : '鈭?}</div>
              <div>浼楁暟 鈮?{mode.toFixed(3)}</div>
              {d2 <= 2 && <div className="text-red-600">d鈧傗墹2 鏃舵湡鏈涗笉瀛樺湪</div>}
            </div>
          </div>

          {/* Definition */}
          <div className="bg-pink-100 rounded-lg p-4">
            <div className="text-sm font-medium text-pink-800 mb-2">瀹氫箟</div>
            <div className="text-xs text-pink-700 font-mono text-center">
              X = (S鈧?d鈧? / (S鈧?d鈧?
            </div>
            <div className="text-xs text-pink-600 text-center mt-1">
              S鈧亊蠂虏(d鈧?, S鈧倊蠂虏(d鈧?
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              PDF: F({d1}, {d2})
              {showComparison && <span className="text-pink-500"> vs F({d2}, {d1})</span>}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-f" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-f)" />

              {/* PDF curve F(d1, d2) */}
              <path
                d={`M ${scaleX(0)} ${scaleY(0)} ` +
                  pdfPoints.map(p => `L ${scaleX(p.x)} ${scaleY(Math.min(p.y, yMax))}`).join(' ') +
                  ` L ${scaleX(pdfPoints[pdfPoints.length - 1]?.x || xMax)} ${scaleY(0)} Z`}
                fill="rgba(168, 85, 247, 0.2)"
                stroke="#a855f7"
                strokeWidth={2.5}
              />

              {/* Comparison: F(d2, d1) */}
              {showComparison && (
                <path
                  d={pdfPointsSwapped.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(Math.min(p.y, yMax))}`
                  ).join(' ')}
                  fill="none"
                  stroke="#ec4899"
                  strokeWidth={2}
                  strokeDasharray="4,2"
                />
              )}

              {/* Mode marker */}
              {mode > 0 && mode <= xMax && isFinite(mode) && (
                <>
                  <line x1={scaleX(mode)} y1={margin.top} x2={scaleX(mode)} y2={margin.top + chartH}
                    stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4,2" />
                  <text x={scaleX(mode)} y={margin.top - 5} textAnchor="middle" fontSize="9" fill="#ef4444">
                    Mode
                  </text>
                </>
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[0, 1, 2, 3, 4, 5].map(v => (
                <g key={v}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 16} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                f(x)
              </text>
            </svg>
          </div>

          {/* Beta function */}
          <div className="mt-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">Beta 鍑芥暟</div>
            <div className="text-xs text-purple-700 font-mono text-center">
              B(伪, 尾) = 螕(伪)螕(尾) / 螕(伪+尾)
            </div>
            <div className="text-xs text-slate-600 text-center mt-2">
              F-鍒嗗竷鐨凱DF娑夊強 Beta 鍑芥暟
            </div>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">闈炲绉版€?/div>
              <div className="text-xs text-purple-600">
                F(d鈧?d鈧? 鈮?F(d鈧?d鈧?
              </div>
            </div>
            <div className="bg-pink-50 rounded-lg p-3">
              <div className="text-sm font-medium text-pink-700 mb-1">搴旂敤</div>
              <div className="text-xs text-pink-600">
                ANOVA銆佸洖褰掓樉钁楁€ф楠?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>F-鍒嗗竷</strong>鏄袱涓?strong>鐙珛鍗℃柟鍒嗗竷</strong>闄や互鍚勮嚜鑷敱搴﹀悗鐨勬瘮鍊煎垎甯冦€?
        骞挎硾鐢ㄤ簬<strong>鏂瑰樊鍒嗘瀽(ANOVA)</strong>鍜?strong>绾挎€у洖褰掓樉钁楁€ф楠?/strong>銆?
      </div>
    </div>
  );
}
