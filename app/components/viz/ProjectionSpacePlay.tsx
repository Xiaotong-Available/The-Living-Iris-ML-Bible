'use client';
import { useState } from 'react';

export default function ProjectionSpacePlay() {
  const [bx, setBx] = useState(3);
  const [by, setBy] = useState(2);

  // Column space is spanned by a = [2, 1]ᵀ (rank 1 matrix)
  const a = { x: 2, y: 1 };
  const b = { x: bx, y: by };

  // Project b onto Col(A) = span{a}
  // p = (aᵀb / aᵀa) * a
  const aTa = a.x * a.x + a.y * a.y;
  const aTb = a.x * b.x + a.y * b.y;
  const scalar = aTb / aTa;

  const projection = {
    x: scalar * a.x,
    y: scalar * a.y
  };

  // Error vector e = b - p (in left null space)
  const error = {
    x: b.x - projection.x,
    y: b.y - projection.y
  };

  const errorNorm = Math.sqrt(error.x ** 2 + error.y ** 2);

  // Verify orthogonality
  const dotProduct = a.x * error.x + a.y * error.y;

  const scale = 35;
  const cx = 150, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 投影与最小二乘</h3>
        <p className="text-sm text-slate-500">p = 投影到 Col(A)，e = b - p 在 Null(Aᵀ) 中</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">目标向量 b</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">b₁ = {bx.toFixed(1)}</span>
                <input type="range" min="-3" max="4" step="0.1" value={bx}
                  onChange={(e) => setBx(parseFloat(e.target.value))}
                  className="flex-1 accent-rose-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">b₂ = {by.toFixed(1)}</span>
                <input type="range" min="-2" max="4" step="0.1" value={by}
                  onChange={(e) => setBy(parseFloat(e.target.value))}
                  className="flex-1 accent-rose-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">投影 p ∈ Col(A)</div>
              <div className="font-mono text-sm font-bold text-emerald-700">
                [{projection.x.toFixed(2)}, {projection.y.toFixed(2)}]ᵀ
              </div>
            </div>
            <div className="bg-rose-50 rounded-lg p-3">
              <div className="text-xs text-rose-600">误差 e ∈ Null(Aᵀ)</div>
              <div className="font-mono text-sm font-bold text-rose-700">
                [{error.x.toFixed(2)}, {error.y.toFixed(2)}]ᵀ
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">正交验证</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2">
              <div>a · e = {a.x}×{error.x.toFixed(2)} + {a.y}×{error.y.toFixed(2)}</div>
              <div className={`font-bold ${Math.abs(dotProduct) < 0.01 ? 'text-emerald-600' : 'text-slate-600'}`}>
                    = {dotProduct.toFixed(4)} {Math.abs(dotProduct) < 0.01 ? '≈ 0 ⊥' : ''}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">误差范数</div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-rose-400 rounded-full"
                  style={{ width: `${Math.min(errorNorm / 3 * 100, 100)}%` }} />
              </div>
              <span className="text-sm font-bold text-rose-600">{errorNorm.toFixed(3)}</span>
            </div>
            <div className="text-xs text-slate-500 mt-1">
              ‖e‖ = ‖b - p‖ 是 b 到 Col(A) 的最短距离
            </div>
          </div>

          <div className="bg-rose-100 rounded-lg p-3">
            <div className="text-sm font-medium text-rose-700">最小二乘解释</div>
            <div className="text-xs text-rose-600 mt-1">
              当 Ax = b 无解时，找 x̂ 使 ‖Ax̂ - b‖ 最小 → Ax̂ = p
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 280" className="w-full">
            <defs>
              <pattern id="gridPS" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="280" fill="url(#gridPS)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="260" stroke="#94a3b8" strokeWidth="1" />

            {/* Column space line */}
            <line x1={toScreen(-3, -1.5).x} y1={toScreen(-3, -1.5).y}
              x2={toScreen(5, 2.5).x} y2={toScreen(5, 2.5).y}
              stroke="#10b981" strokeWidth="3" opacity="0.3" />
            <text x={toScreen(4.5, 2.5).x} y={toScreen(4.5, 2.5).y - 10}
              fontSize="10" fill="#10b981">Col(A)</text>

            {/* Column vector a */}
            <line x1={cx} y1={cy}
              x2={toScreen(a.x, a.y).x} y2={toScreen(a.x, a.y).y}
              stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowPS1)" />
            <text x={toScreen(a.x, a.y).x + 8} y={toScreen(a.x, a.y).y}
              fontSize="10" fill="#10b981">a</text>

            {/* Vector b */}
            <line x1={cx} y1={cy}
              x2={toScreen(b.x, b.y).x} y2={toScreen(b.x, b.y).y}
              stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowPS2)" />
            <text x={toScreen(b.x, b.y).x + 8} y={toScreen(b.x, b.y).y - 5}
              fontSize="11" fill="#3b82f6" fontWeight="600">b</text>

            {/* Projection p */}
            <line x1={cx} y1={cy}
              x2={toScreen(projection.x, projection.y).x}
              y2={toScreen(projection.x, projection.y).y}
              stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowPS3)" />
            <circle cx={toScreen(projection.x, projection.y).x}
              cy={toScreen(projection.x, projection.y).y}
              r="5" fill="#10b981" stroke="white" strokeWidth="2" />
            <text x={toScreen(projection.x, projection.y).x + 8}
              y={toScreen(projection.x, projection.y).y + 12}
              fontSize="11" fill="#10b981" fontWeight="600">p</text>

            {/* Error vector e */}
            <line x1={toScreen(projection.x, projection.y).x}
              y1={toScreen(projection.x, projection.y).y}
              x2={toScreen(b.x, b.y).x}
              y2={toScreen(b.x, b.y).y}
              stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
            <text x={(toScreen(projection.x, projection.y).x + toScreen(b.x, b.y).x) / 2 + 8}
              y={(toScreen(projection.x, projection.y).y + toScreen(b.x, b.y).y) / 2}
              fontSize="10" fill="#ef4444">e</text>

            {/* Right angle marker */}
            <rect x={toScreen(projection.x, projection.y).x}
              y={toScreen(projection.x, projection.y).y - 8}
              width="8" height="8"
              fill="none" stroke="#64748b" strokeWidth="1"
              transform={`rotate(${-Math.atan2(a.y, a.x) * 180 / Math.PI} ${toScreen(projection.x, projection.y).x} ${toScreen(projection.x, projection.y).y})`} />

            <defs>
              <marker id="arrowPS1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowPS2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowPS3" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
            </defs>

            <circle cx={cx} cy={cy} r="3" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            e ⊥ Col(A)，这是最小二乘的几何本质
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>四空间联系</strong>：b = p + e，其中 p ∈ Col(A)，e ∈ Null(Aᵀ)，这是正交分解。
      </div>
    </div>
  );
}
