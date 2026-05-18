'use client';
import { useState } from 'react';

export default function RayleighQuotientPlay() {
  const [angle, setAngle] = useState(45);

  // Symmetric matrix A with known eigenvalues
  // A = [[3, 1], [1, 2]], eigenvalues ≈ 3.618, 1.382
  const A = [[3, 1], [1, 2]];
  const lambda1 = (5 + Math.sqrt(5)) / 2; // ≈ 3.618
  const lambda2 = (5 - Math.sqrt(5)) / 2; // ≈ 1.382

  // Eigenvectors (normalized)
  const v1 = { x: 0.851, y: 0.526 };
  const v2 = { x: -0.526, y: 0.851 };

  // Current unit vector x
  const rad = angle * Math.PI / 180;
  const x = { x: Math.cos(rad), y: Math.sin(rad) };

  // Rayleigh quotient R(x) = x^T A x / x^T x = x^T A x (since ||x||=1)
  const Ax = {
    x: A[0][0] * x.x + A[0][1] * x.y,
    y: A[1][0] * x.x + A[1][1] * x.y
  };
  const rayleigh = x.x * Ax.x + x.y * Ax.y;

  // Angle to eigenvector
  const v1Angle = Math.atan2(v1.y, v1.x) * 180 / Math.PI;
  const v2Angle = Math.atan2(v2.y, v2.x) * 180 / Math.PI;

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (px: number, py: number) => ({
    x: cx + px * scale,
    y: cy - py * scale
  });

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Rayleigh 商与特征值</h3>
        <p className="text-sm text-slate-500">R(x) = xᵀAx / xᵀx，最大值是最大特征值</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">方向角 θ = {angle}°</div>
            <input type="range" min="0" max="360" value={angle}
              onChange={(e) => setAngle(parseInt(e.target.value))}
              className="w-full accent-blue-500" />
            <div className="flex gap-2 mt-2">
              <button onClick={() => setAngle(Math.round(v1Angle + 360) % 360)}
                className="flex-1 py-1 text-xs bg-rose-100 text-rose-700 rounded">
                v₁ (λ_max)
              </button>
              <button onClick={() => setAngle(Math.round(v2Angle + 360) % 360)}
                className="flex-1 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                v₂ (λ_min)
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90">Rayleigh 商 R(x)</div>
            <div className="text-3xl font-bold">{rayleigh.toFixed(3)}</div>
            <div className="text-xs opacity-80 mt-1">
              范围: [{lambda2.toFixed(2)}, {lambda1.toFixed(2)}]
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-lg p-3 ${Math.abs(rayleigh - lambda1) < 0.05 ? 'bg-rose-100' : 'bg-white shadow-sm'}`}>
              <div className="text-xs text-slate-500">λ_max</div>
              <div className={`text-xl font-bold ${Math.abs(rayleigh - lambda1) < 0.05 ? 'text-rose-600' : 'text-slate-700'}`}>
                {lambda1.toFixed(3)}
              </div>
            </div>
            <div className={`rounded-lg p-3 ${Math.abs(rayleigh - lambda2) < 0.05 ? 'bg-blue-100' : 'bg-white shadow-sm'}`}>
              <div className="text-xs text-slate-500">λ_min</div>
              <div className={`text-xl font-bold ${Math.abs(rayleigh - lambda2) < 0.05 ? 'text-blue-600' : 'text-slate-700'}`}>
                {lambda2.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">优化问题</div>
            <div className="text-xs font-mono text-slate-600 bg-slate-50 rounded p-2 space-y-1">
              <div>max xᵀAx  s.t. ‖x‖ = 1</div>
              <div>拉格朗日：L = xᵀAx - λ(xᵀx - 1)</div>
              <div>∇L = 2Ax - 2λx = 0</div>
              <div className="text-blue-600">⟹ Ax = λx （特征方程！）</div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-3">
            <div className="text-sm font-medium text-blue-700">
              {Math.abs(rayleigh - lambda1) < 0.05 ? '✓ 达到最大特征值！' :
               Math.abs(rayleigh - lambda2) < 0.05 ? '✓ 达到最小特征值！' :
               '调节方向，观察 Rayleigh 商变化'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridRQ" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridRQ)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit circle constraint */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />

            {/* Eigenvector directions */}
            <line x1={toScreen(-v1.x * 2, -v1.y * 2).x} y1={toScreen(-v1.x * 2, -v1.y * 2).y}
              x2={toScreen(v1.x * 2, v1.y * 2).x} y2={toScreen(v1.x * 2, v1.y * 2).y}
              stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" opacity="0.5" />
            <line x1={toScreen(-v2.x * 2, -v2.y * 2).x} y1={toScreen(-v2.x * 2, -v2.y * 2).y}
              x2={toScreen(v2.x * 2, v2.y * 2).x} y2={toScreen(v2.x * 2, v2.y * 2).y}
              stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 3" opacity="0.5" />

            {/* Current x vector */}
            <line x1={cx} y1={cy} x2={toScreen(x.x, x.y).x} y2={toScreen(x.x, x.y).y}
              stroke="#0ea5e9" strokeWidth="3" />
            <circle cx={toScreen(x.x, x.y).x} cy={toScreen(x.x, x.y).y}
              r="8" fill="#0ea5e9" stroke="white" strokeWidth="2" />

            {/* Ax vector (scaled) */}
            <line x1={cx} y1={cy} x2={toScreen(Ax.x * 0.4, Ax.y * 0.4).x} y2={toScreen(Ax.x * 0.4, Ax.y * 0.4).y}
              stroke="#f59e0b" strokeWidth="2" />

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Legend */}
            <g transform="translate(200, 20)">
              <line x1="0" y1="5" x2="15" y2="5" stroke="#0ea5e9" strokeWidth="2" />
              <text x="20" y="8" fontSize="9" fill="#64748b">x</text>
              <line x1="0" y1="18" x2="15" y2="18" stroke="#f59e0b" strokeWidth="2" />
              <text x="20" y="21" fontSize="9" fill="#64748b">Ax</text>
              <line x1="0" y1="31" x2="15" y2="31" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
              <text x="20" y="34" fontSize="9" fill="#64748b">v₁</text>
            </g>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            当 x 是特征向量时，Ax 与 x 共线
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>特征值的优化视角</strong>：最大特征值 = max R(x)，最小特征值 = min R(x)。
        这就是为什么特征值问题可以用拉格朗日乘子法推导。
      </div>
    </div>
  );
}
