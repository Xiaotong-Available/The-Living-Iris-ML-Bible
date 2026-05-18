'use client';
import { useState, useMemo } from 'react';

// Gamma function approximation (Lanczos)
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

// Student's t PDF
const studentTPDF = (x: number, nu: number): number => {
  const coef = gamma((nu + 1) / 2) / (Math.sqrt(nu * Math.PI) * gamma(nu / 2));
  return coef * Math.pow(1 + (x * x) / nu, -(nu + 1) / 2);
};

// Gaussian PDF for comparison
const gaussianPDF = (x: number): number => {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
};

export default function StudentTDistPlay() {
  const [nu, setNu] = useState(3);
  const [showComparison, setShowComparison] = useState(true);
  const [animating, setAnimating] = useState(false);

  // SVG dimensions
  const width = 400, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = -5, xMax = 5;
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;

  // Generate points
  const { tPoints, normalPoints, maxPDF } = useMemo(() => {
    const tPts: { x: number; y: number }[] = [];
    const normalPts: { x: number; y: number }[] = [];
    let maxY = 0;
    
    for (let x = xMin; x <= xMax; x += 0.05) {
      const tY = studentTPDF(x, nu);
      const nY = gaussianPDF(x);
      tPts.push({ x, y: tY });
      normalPts.push({ x, y: nY });
      if (tY > maxY) maxY = tY;
      if (nY > maxY) maxY = nY;
    }
    
    return { tPoints: tPts, normalPoints: normalPts, maxPDF: maxY };
  }, [nu]);

  // Multiple nu values for comparison
  const multiNuPoints = useMemo(() => {
    const nuValues = [1, 3, 10, 30];
    return nuValues.map(n => {
      const points: { x: number; y: number }[] = [];
      for (let x = xMin; x <= xMax; x += 0.1) {
        points.push({ x, y: studentTPDF(x, n) });
      }
      return { nu: n, points };
    });
  }, []);

  const yMax = Math.max(maxPDF * 1.1, 0.45);
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // Animate nu
  const animateNu = () => {
    if (animating) return;
    setAnimating(true);
    let currentNu = 1;
    const interval = setInterval(() => {
      currentNu += 1;
      setNu(currentNu);
      if (currentNu >= 30) {
        clearInterval(interval);
        setAnimating(false);
      }
    }, 100);
  };

  // Nu presets
  const nuPresets = [1, 2, 3, 5, 10, 30];

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 瀛︾敓 t-鍒嗗竷 (Student's t-Distribution)</h3>
        <p className="text-sm text-slate-500">鍘氬熬鍒嗗竷锛岃嚜鐢卞害 谓 瓒婂ぇ瓒婃帴杩戦珮鏂?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鑷敱搴?谓 (df)</div>
            <input
              type="range" min={1} max={30} step={1} value={nu}
              onChange={(e) => setNu(parseInt(e.target.value))}
              className="w-full accent-rose-500"
            />
            <div className="text-center text-lg font-bold text-rose-600 mt-2">
              谓 = {nu}
            </div>
            
            <div className="flex flex-wrap gap-1 mt-3">
              {nuPresets.map(n => (
                <button
                  key={n}
                  onClick={() => setNu(n)}
                  className={`px-2 py-1 rounded text-xs transition ${
                    nu === n ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={animateNu}
            disabled={animating}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              animating ? 'bg-slate-300 text-slate-500' : 'bg-rose-500 text-white hover:bg-rose-600'
            }`}
          >
            {animating ? '馃攧 鍔ㄧ敾涓?..' : '鈻讹笍 鍔ㄧ敾锛毼?浠?1 鍒?30'}
          </button>

          <button
            onClick={() => setShowComparison(!showComparison)}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              showComparison ? 'bg-pink-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showComparison ? '馃攧 瀵规瘮鏍囧噯姝ｆ€? : '馃搳 浠?t-鍒嗗竷'}
          </button>

          {/* Statistics */}
          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-rose-700 space-y-1">
              <div>E(X) = 0 (谓 {'>'} 1)</div>
              <div>Var(X) = 谓/(谓-2) {nu > 2 ? `= ${(nu/(nu-2)).toFixed(2)}` : '(谓 > 2)'}</div>
              <div className="text-rose-600 font-medium mt-2">
                {nu <= 2 ? '鈿狅笍 鏂瑰樊鏈畾涔? : nu <= 5 ? '鍘氬熬鏄庢樉' : nu >= 30 ? '鈮?姝ｆ€佸垎甯? : '涓瓑鍘氬熬'}
              </div>
            </div>
          </div>

          {/* Gamma function note */}
          <div className="bg-pink-100 rounded-lg p-4">
            <div className="text-sm font-medium text-pink-800 mb-2">Gamma 鍑芥暟</div>
            <div className="text-xs text-pink-700">
              螕(n) = (n-1)! 闃朵箻鐨勬帹骞?br/>
              螕(1/2) = 鈭毾€
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              t(谓={nu}) {showComparison && 'vs N(0,1)'}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-t" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-t)" />

              {/* Fat tail highlight */}
              {showComparison && (
                <>
                  <rect x={scaleX(-4.5)} y={margin.top} width={scaleX(-2.5) - scaleX(-4.5)} height={chartH} fill="rgba(244, 63, 94, 0.1)" />
                  <rect x={scaleX(2.5)} y={margin.top} width={scaleX(4.5) - scaleX(2.5)} height={chartH} fill="rgba(244, 63, 94, 0.1)" />
                </>
              )}

              {/* Normal PDF */}
              {showComparison && (
                <path
                  d={normalPoints.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeDasharray="4,2"
                />
              )}

              {/* t PDF */}
              <path
                d={`M ${scaleX(tPoints[0].x)} ${scaleY(0)} ` +
                  tPoints.map(p => `L ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ') +
                  ` L ${scaleX(tPoints[tPoints.length - 1].x)} ${scaleY(0)} Z`}
                fill="rgba(244, 63, 94, 0.2)"
                stroke="#f43f5e"
                strokeWidth={2.5}
              />

              {/* Legend */}
              <line x1={margin.left + 10} y1={margin.top + 12} x2={margin.left + 30} y2={margin.top + 12} stroke="#f43f5e" strokeWidth={2.5} />
              <text x={margin.left + 35} y={margin.top + 15} fontSize="9" fill="#f43f5e">t(谓={nu})</text>
              {showComparison && (
                <>
                  <line x1={margin.left + 90} y1={margin.top + 12} x2={margin.left + 110} y2={margin.top + 12} stroke="#64748b" strokeWidth={2} strokeDasharray="4,2" />
                  <text x={margin.left + 115} y={margin.top + 15} fontSize="9" fill="#64748b">N(0,1)</text>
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
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>f(x)</text>
            </svg>
          </div>

          {/* Key insights */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-rose-50 rounded-lg p-3">
              <div className="text-sm font-medium text-rose-700 mb-1">谓 = 1: Cauchy 鍒嗗竷</div>
              <div className="text-xs text-rose-600">
                鏋佺鍘氬熬锛屽潎鍊煎拰鏂瑰樊閮戒笉瀛樺湪
              </div>
            </div>
            <div className="bg-pink-50 rounded-lg p-3">
              <div className="text-sm font-medium text-pink-700 mb-1">谓 鈫?鈭? 姝ｆ€佸垎甯?/div>
              <div className="text-xs text-pink-600">
                鑷敱搴﹁秺澶э紝瓒婃帴杩戞爣鍑嗘鎬?
              </div>
            </div>
          </div>

          {/* Multi-nu comparison */}
          <div className="mt-4 bg-slate-50 rounded-lg p-4">
            <div className="text-sm font-medium text-slate-700 mb-2">涓嶅悓鑷敱搴﹀姣?/div>
            <div className="flex items-center gap-4 text-xs">
              {multiNuPoints.map((d, i) => (
                <div key={d.nu} className="flex items-center gap-1">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: `hsl(${350 - i * 20}, 70%, 50%)` }}
                  />
                  <span>谓={d.nu}</span>
                </div>
              ))}
              <div className="flex items-center gap-1">
                <div className="w-3 h-0.5 bg-slate-500"></div>
                <span>N(0,1)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>瀛︾敓 t-鍒嗗竷</strong>鏄帤灏惧垎甯冪殑鍏稿瀷浠ｈ〃銆傚綋鏍锋湰閲忓皬涓旀€讳綋鏂瑰樊鏈煡鏃讹紝
        鐢?t-鍒嗗竷浠ｆ浛姝ｆ€佸垎甯冭繘琛?strong>鍋囪妫€楠?/strong>鍜?strong>缃俊鍖洪棿浼拌</strong>銆?
      </div>
    </div>
  );
}
