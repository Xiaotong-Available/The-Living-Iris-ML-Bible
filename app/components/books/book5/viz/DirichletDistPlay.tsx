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

// Multivariate Beta function B(α₁, α₂, α₃) = Γ(α₁)Γ(α₂)Γ(α₃) / Γ(α₁+α₂+α₃)
const multiBeta = (alphas: number[]): number => {
  const sumAlpha = alphas.reduce((a, b) => a + b, 0);
  const prodGamma = alphas.reduce((acc, a) => acc * gamma(a), 1);
  return prodGamma / gamma(sumAlpha);
};

// Dirichlet PDF for K=3: f(x₁,x₂,x₃) = (1/B(α)) * ∏ xᵢ^(αᵢ-1)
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
    { label: '均匀', a1: 1, a2: 1, a3: 1 },
    { label: '对称', a1: 4, a2: 4, a3: 4 },
    { label: 'x₁集中', a1: 8, a2: 2, a3: 2 },
    { label: 'x₂集中', a1: 2, a2: 8, a3: 2 },
    { label: 'x₃集中', a1: 2, a2: 2, a3: 8 },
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
        <h3 className="text-lg font-semibold text-slate-700">📊 Dirichlet 分布 (狄利克雷分布)</h3>
        <p className="text-sm text-slate-500">多元 Beta 分布 — 概率向量的分布</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">参数 α₁</div>
            <input
              type="range" min={0.5} max={10} step={0.5} value={alpha1}
              onChange={(e) => setAlpha1(parseFloat(e.target.value))}
              className="w-full accent-fuchsia-500"
            />
            <div className="text-center font-bold text-fuchsia-600">α₁ = {alpha1}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">参数 α₂</div>
            <input
              type="range" min={0.5} max={10} step={0.5} value={alpha2}
              onChange={(e) => setAlpha2(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
            <div className="text-center font-bold text-purple-600">α₂ = {alpha2}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">参数 α₃</div>
            <input
              type="range" min={0.5} max={10} step={0.5} value={alpha3}
              onChange={(e) => setAlpha3(parseFloat(e.target.value))}
              className="w-full accent-violet-500"
            />
            <div className="text-center font-bold text-violet-600">α₃ = {alpha3}</div>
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
            <div className="text-sm font-medium text-fuchsia-800 mb-2">期望</div>
            <div className="text-xs text-fuchsia-700 space-y-1 font-mono">
              <div>E(x₁) = α₁/α₀ = {means[0].toFixed(3)}</div>
              <div>E(x₂) = α₂/α₀ = {means[1].toFixed(3)}</div>
              <div>E(x₃) = α₃/α₀ = {means[2].toFixed(3)}</div>
              <div className="text-fuchsia-500 mt-1">α₀ = {alpha0}</div>
            </div>
          </div>
        </div>

        {/* Triangle Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              PDF: Dir({alpha1}, {alpha2}, {alpha3}) — 单纯形可视化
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
              <text x={v1.x} y={v1.y - 10} textAnchor="middle" fontSize="12" fill="#c026d3" fontWeight="bold">x₁</text>
              <text x={v2.x - 10} y={v2.y + 5} textAnchor="end" fontSize="12" fill="#9333ea" fontWeight="bold">x₂</text>
              <text x={v3.x + 10} y={v3.y + 5} textAnchor="start" fontSize="12" fill="#7c3aed" fontWeight="bold">x₃</text>

              {/* Constraint label */}
              <text x={size/2} y={h + 30} textAnchor="middle" fontSize="10" fill="#64748b">
                x₁ + x₂ + x₃ = 1
              </text>
            </svg>
          </div>

          {/* Key insight */}
          <div className="mt-4 bg-gradient-to-r from-fuchsia-100 to-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-fuchsia-800 mb-2">🔺 单纯形约束</div>
            <div className="text-xs text-fuchsia-700">
              Dirichlet 分布定义在<strong>单纯形</strong>上：所有 x_i ≥ 0 且 Σx_i = 1。
              对于 K=3，这是一个三角形区域。颜色越亮表示概率密度越高。
            </div>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-fuchsia-50 rounded-lg p-3">
              <div className="text-sm font-medium text-fuchsia-700 mb-1">多元 Beta</div>
              <div className="text-xs text-fuchsia-600">
                Beta 分布的多维推广
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">共轭先验</div>
              <div className="text-xs text-purple-600">
                多项分布的共轭先验
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>Dirichlet 分布</strong>是<strong>多元 Beta 分布</strong>，定义在单纯形上。
        它常作为<strong>多项分布</strong>的<strong>共轭先验</strong>，
        在主题模型 (LDA) 等机器学习算法中广泛应用。
      </div>
    </div>
  );
}
