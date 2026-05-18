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

// Multivariate Beta function B(伪鈧? 伪鈧? 伪鈧? = 螕(伪鈧?螕(伪鈧?螕(伪鈧? / 螕(伪鈧?伪鈧?伪鈧?
const multiBeta = (alphas: number[]): number => {
  const sumAlpha = alphas.reduce((a, b) => a + b, 0);
  const prodGamma = alphas.reduce((acc, a) => acc * gamma(a), 1);
  return prodGamma / gamma(sumAlpha);
};

// Dirichlet PDF for K=3: f(x鈧?x鈧?x鈧? = (1/B(伪)) * 鈭?x岬(伪岬?1)
const dirichletPDF = (x1: number, x2: number, alphas: number[]): number => {
  const x3 = 1 - x1 - x2;
  if (x1 <= 0 || x2 <= 0 || x3 <= 0 || x1 >= 1 || x2 >= 1 || x3 >= 1) return 0;
  if (x1 + x2 > 1) return 0;
  
  const [a1, a2, a3] = alphas;
  const B = multiBeta(alphas);
  const result = (1 / B) * Math.pow(x1, a1 - 1) * Math.pow(x2, a2 - 1) * Math.pow(x3, a3 - 1);
  return isNaN(result) || !isFinite(result) ? 0 : result;
};

// Convert barycentric to Cartesian for triangle visualization
const baryToCart = (x1: number, x2: number, x3: number, size: number) => {
  // Equilateral triangle with vertices at:
  // v1 (top): x1=1, x2=0, x3=0
  // v2 (bottom-left): x1=0, x2=1, x3=0  
  // v3 (bottom-right): x1=0, x2=0, x3=1
  const h = size * Math.sqrt(3) / 2;
  const cx = size / 2;
  const cy = h * 2 / 3;
  
  const px = cx + (x3 - x2) * size / 2;
  const py = cy - x1 * h + (x2 + x3) * h / 3;
  
  return { x: px, y: py };
};

export default function DirichletDistPlay() {
  const [alpha1, setAlpha1] = useState(2);
  const [alpha2, setAlpha2] = useState(2);
  const [alpha3, setAlpha3] = useState(2);

  const alphas = [alpha1, alpha2, alpha3];
  const alpha0 = alpha1 + alpha2 + alpha3;

  // Statistics
  const means = alphas.map(a => a / alpha0);

  // Generate heatmap data for triangle
  const { heatmapData, maxPDF } = useMemo(() => {
    const data: { x1: number; x2: number; x3: number; pdf: number; cx: number; cy: number }[] = [];
    let maxP = 0;
    const size = 200;
    const step = 0.02;
    
    for (let x1 = step; x1 < 1 - step; x1 += step) {
      for (let x2 = step; x2 < 1 - x1 - step; x2 += step) {
        const x3 = 1 - x1 - x2;
        if (x3 > step) {
          const pdf = dirichletPDF(x1, x2, alphas);
          const { x: cx, y: cy } = baryToCart(x1, x2, x3, size);
          data.push({ x1, x2, x3, pdf, cx, cy });
          if (pdf > maxP && isFinite(pdf)) maxP = pdf;
        }
      }
    }
    
    return { heatmapData: data, maxPDF: maxP };
  }, [alpha1, alpha2, alpha3]);

  // Presets
  const presets = [
    { label: '鍧囧寑', a1: 1, a2: 1, a3: 1 },
    { label: '瀵圭О', a1: 4, a2: 4, a3: 4 },
    { label: 'x鈧侀泦涓?, a1: 8, a2: 2, a3: 2 },
    { label: 'x鈧傞泦涓?, a1: 2, a2: 8, a3: 2 },
    { label: 'x鈧冮泦涓?, a1: 2, a2: 2, a3: 8 },
  ];

  const size = 200;
  const h = size * Math.sqrt(3) / 2;

  // Triangle vertices
  const v1 = baryToCart(1, 0, 0, size); // top (x1=1)
  const v2 = baryToCart(0, 1, 0, size); // bottom-left (x2=1)
  const v3 = baryToCart(0, 0, 1, size); // bottom-right (x3=1)

  // Color function
  const getColor = (pdf: number) => {
    const t = Math.min(pdf / (maxPDF * 0.8), 1);
    const r = Math.round(99 + t * 156);
    const g = Math.round(102 - t * 50);
    const b = Math.round(241 - t * 100);
    return `rgb(${r},${g},${b})`;
  };

  return (
    <div className="bg-gradient-to-br from-fuchsia-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 Dirichlet 鍒嗗竷 (鐙勫埄鍏嬮浄鍒嗗竷)</h3>
        <p className="text-sm text-slate-500">澶氬厓 Beta 鍒嗗竷 鈥?姒傜巼鍚戦噺鐨勫垎甯?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鍙傛暟 伪鈧?/div>
            <input
              type="range" min={0.5} max={10} step={0.5} value={alpha1}
              onChange={(e) => setAlpha1(parseFloat(e.target.value))}
              className="w-full accent-fuchsia-500"
            />
            <div className="text-center font-bold text-fuchsia-600">伪鈧?= {alpha1}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鍙傛暟 伪鈧?/div>
            <input
              type="range" min={0.5} max={10} step={0.5} value={alpha2}
              onChange={(e) => setAlpha2(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
            <div className="text-center font-bold text-purple-600">伪鈧?= {alpha2}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鍙傛暟 伪鈧?/div>
            <input
              type="range" min={0.5} max={10} step={0.5} value={alpha3}
              onChange={(e) => setAlpha3(parseFloat(e.target.value))}
              className="w-full accent-violet-500"
            />
            <div className="text-center font-bold text-violet-600">伪鈧?= {alpha3}</div>
          </div>

          {/* Presets */}
          <div className="flex flex-wrap gap-1">
            {presets.map(p => (
              <button
                key={p.label}
                onClick={() => { setAlpha1(p.a1); setAlpha2(p.a2); setAlpha3(p.a3); }}
                className={`px-2 py-1 rounded text-xs transition ${
                  alpha1 === p.a1 && alpha2 === p.a2 && alpha3 === p.a3
                    ? 'bg-fuchsia-500 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Statistics */}
          <div className="bg-fuchsia-100 rounded-lg p-4">
            <div className="text-sm font-medium text-fuchsia-800 mb-2">鏈熸湜</div>
            <div className="text-xs text-fuchsia-700 space-y-1 font-mono">
              <div>E(x鈧? = 伪鈧?伪鈧€ = {means[0].toFixed(3)}</div>
              <div>E(x鈧? = 伪鈧?伪鈧€ = {means[1].toFixed(3)}</div>
              <div>E(x鈧? = 伪鈧?伪鈧€ = {means[2].toFixed(3)}</div>
              <div className="text-fuchsia-500 mt-1">伪鈧€ = {alpha0}</div>
            </div>
          </div>
        </div>

        {/* Triangle Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              PDF: Dir({alpha1}, {alpha2}, {alpha3}) 鈥?鍗曠函褰㈠彲瑙嗗寲
            </div>
            
            <svg viewBox="-20 -20 240 230" className="w-full max-w-md mx-auto">
              {/* Triangle outline */}
              <polygon
                points={`${v1.x},${v1.y} ${v2.x},${v2.y} ${v3.x},${v3.y}`}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="1"
              />

              {/* Heatmap points */}
              {heatmapData.map((d, i) => (
                <circle
                  key={i}
                  cx={d.cx}
                  cy={d.cy}
                  r={3}
                  fill={getColor(d.pdf)}
                  opacity={0.8}
                />
              ))}

              {/* Mean marker */}
              {(() => {
                const meanPt = baryToCart(means[0], means[1], means[2], size);
                return (
                  <g>
                    <circle cx={meanPt.x} cy={meanPt.y} r={6} fill="#ef4444" stroke="#fff" strokeWidth={2} />
                    <text x={meanPt.x + 10} y={meanPt.y + 4} fontSize="10" fill="#ef4444">E</text>
                  </g>
                );
              })()}

              {/* Vertex labels */}
              <text x={v1.x} y={v1.y - 10} textAnchor="middle" fontSize="12" fill="#c026d3" fontWeight="bold">x鈧?/text>
              <text x={v2.x - 10} y={v2.y + 5} textAnchor="end" fontSize="12" fill="#9333ea" fontWeight="bold">x鈧?/text>
              <text x={v3.x + 10} y={v3.y + 5} textAnchor="start" fontSize="12" fill="#7c3aed" fontWeight="bold">x鈧?/text>

              {/* Constraint label */}
              <text x={size/2} y={h + 30} textAnchor="middle" fontSize="10" fill="#64748b">
                x鈧?+ x鈧?+ x鈧?= 1
              </text>
            </svg>
          </div>

          {/* Key insight */}
          <div className="mt-4 bg-gradient-to-r from-fuchsia-100 to-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-fuchsia-800 mb-2">馃敽 鍗曠函褰㈢害鏉?/div>
            <div className="text-xs text-fuchsia-700">
              Dirichlet 鍒嗗竷瀹氫箟鍦?strong>鍗曠函褰?/strong>涓婏細鎵€鏈?x_i 鈮?0 涓?危x_i = 1銆?
              瀵逛簬 K=3锛岃繖鏄竴涓笁瑙掑舰鍖哄煙銆傞鑹茶秺浜〃绀烘鐜囧瘑搴﹁秺楂樸€?
            </div>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-fuchsia-50 rounded-lg p-3">
              <div className="text-sm font-medium text-fuchsia-700 mb-1">澶氬厓 Beta</div>
              <div className="text-xs text-fuchsia-600">
                Beta 鍒嗗竷鐨勫缁存帹骞?
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">鍏辫江鍏堥獙</div>
              <div className="text-xs text-purple-600">
                澶氶」鍒嗗竷鐨勫叡杞厛楠?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>Dirichlet 鍒嗗竷</strong>鏄?strong>澶氬厓 Beta 鍒嗗竷</strong>锛屽畾涔夊湪鍗曠函褰笂銆?
        瀹冨父浣滀负<strong>澶氶」鍒嗗竷</strong>鐨?strong>鍏辫江鍏堥獙</strong>锛?
        鍦ㄤ富棰樻ā鍨?(LDA) 绛夋満鍣ㄥ涔犵畻娉曚腑骞挎硾搴旂敤銆?
      </div>
    </div>
  );
}
