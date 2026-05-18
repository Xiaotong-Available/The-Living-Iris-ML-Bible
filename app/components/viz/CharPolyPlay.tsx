'use client';
import { useState } from 'react';

export default function CharPolyPlay() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(1);
  const [c, setC] = useState(1);
  const [d, setD] = useState(2);

  const A = [[a, b], [c, d]];
  
  // Characteristic polynomial: det(λI - A) = λ² - tr(A)λ + det(A)
  const trace = a + d;
  const det = a * d - b * c;
  
  // Roots: λ = (trace ± √(trace² - 4det)) / 2
  const disc = trace * trace - 4 * det;
  const hasReal = disc >= 0;
  const lambda1 = hasReal ? (trace + Math.sqrt(disc)) / 2 : trace / 2;
  const lambda2 = hasReal ? (trace - Math.sqrt(disc)) / 2 : trace / 2;
  const imagPart = !hasReal ? Math.sqrt(-disc) / 2 : 0;

  // Generate polynomial curve
  const polyPoints: { x: number; y: number }[] = [];
  for (let x = -2; x <= 6; x += 0.1) {
    const y = x * x - trace * x + det;
    polyPoints.push({ x, y });
  }

  const scale = 25;
  const cx = 100, cy = 120;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 特征多项式探索器</h3>
        <p className="text-sm text-slate-500">det(λI - A) = λ² - tr(A)λ + det(A) = 0</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵 A</div>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" step="0.5" value={a} onChange={(e) => setA(parseFloat(e.target.value) || 0)}
                className="h-10 text-center font-mono border-2 border-indigo-200 rounded-lg" />
              <input type="number" step="0.5" value={b} onChange={(e) => setB(parseFloat(e.target.value) || 0)}
                className="h-10 text-center font-mono border-2 border-indigo-200 rounded-lg" />
              <input type="number" step="0.5" value={c} onChange={(e) => setC(parseFloat(e.target.value) || 0)}
                className="h-10 text-center font-mono border-2 border-indigo-200 rounded-lg" />
              <input type="number" step="0.5" value={d} onChange={(e) => setD(parseFloat(e.target.value) || 0)}
                className="h-10 text-center font-mono border-2 border-indigo-200 rounded-lg" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特征多项式</div>
            <div className="text-center font-mono text-lg text-indigo-600">
              p(λ) = λ² - {trace}λ + {det.toFixed(1)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-50 rounded-lg p-3 text-center">
              <div className="text-xs text-indigo-600">tr(A) = λ₁+λ₂</div>
              <div className="text-xl font-bold text-indigo-700">{trace}</div>
            </div>
            <div className="bg-indigo-50 rounded-lg p-3 text-center">
              <div className="text-xs text-indigo-600">det(A) = λ₁·λ₂</div>
              <div className="text-xl font-bold text-indigo-700">{det.toFixed(1)}</div>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${hasReal ? 'bg-emerald-100' : 'bg-amber-100'}`}>
            <div className={`text-sm font-medium ${hasReal ? 'text-emerald-700' : 'text-amber-700'}`}>
              特征值 {hasReal ? '(实数)' : '(复数)'}
            </div>
            {hasReal ? (
              <div className="font-mono text-lg mt-1">
                <span className="text-rose-600">λ₁ = {lambda1.toFixed(2)}</span>
                <span className="mx-2">,</span>
                <span className="text-blue-600">λ₂ = {lambda2.toFixed(2)}</span>
              </div>
            ) : (
              <div className="font-mono text-sm mt-1 text-amber-700">
                λ = {(trace/2).toFixed(2)} ± {imagPart.toFixed(2)}i
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">p(λ) 图像</div>
          <svg viewBox="0 0 200 200" className="w-full">
            <defs>
              <pattern id="gridCP" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="200" height="200" fill="url(#gridCP)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="180" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="180" stroke="#94a3b8" strokeWidth="1" />

            {/* Polynomial curve */}
            <path
              d={`M ${polyPoints.filter(p => Math.abs(p.y) < 10).map(p => 
                `${cx + p.x * scale} ${cy - p.y * scale}`).join(' L ')}`}
              fill="none" stroke="#6366f1" strokeWidth="2" />

            {/* Roots */}
            {hasReal && (
              <>
                <circle cx={cx + lambda1 * scale} cy={cy} r="6" fill="#ef4444" stroke="white" strokeWidth="2" />
                <circle cx={cx + lambda2 * scale} cy={cy} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                <text x={cx + lambda1 * scale} y={cy + 18} fontSize="10" fill="#ef4444" textAnchor="middle">λ₁</text>
                <text x={cx + lambda2 * scale} y={cy + 18} fontSize="10" fill="#3b82f6" textAnchor="middle">λ₂</text>
              </>
            )}

            <text x="180" y={cy - 5} fontSize="10" fill="#64748b">λ</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">p(λ)</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            特征值是多项式与 x 轴的交点
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>韦达定理</strong>：特征值之和 = 迹，特征值之积 = 行列式。
      </div>
    </div>
  );
}
