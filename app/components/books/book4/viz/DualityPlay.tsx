'use client';
import { useState } from 'react';

export default function DualityPlay() {
  const [lambda, setLambda] = useState(1);

  // Primal: min x²  s.t. x ≥ 2
  // Lagrangian: L(x,μ) = x² - μ(x - 2)
  // Dual function: g(μ) = min_x L(x,μ) = min_x [x² - μx + 2μ]
  // ∂L/∂x = 2x - μ = 0 => x* = μ/2
  // g(μ) = (μ/2)² - μ(μ/2) + 2μ = μ²/4 - μ²/2 + 2μ = -μ²/4 + 2μ
  
  // Dual: max g(μ) = max -μ²/4 + 2μ  s.t. μ ≥ 0
  // ∂g/∂μ = -μ/2 + 2 = 0 => μ* = 4
  // g(4) = -4 + 8 = 4 = primal optimal (x* = 2)²

  const xStar = lambda / 2;
  const dualValue = -lambda * lambda / 4 + 2 * lambda;
  const primalOptimal = 4; // (x=2)² = 4
  const dualOptimal = 4;

  // For current lambda, the primal value at the minimizing x
  const primalAtX = xStar >= 2 ? xStar * xStar : 4; // min feasible

  const dualGap = primalAtX - dualValue;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 对偶性演示</h3>
        <p className="text-sm text-slate-500">min x²  s.t. x ≥ 2，原始问题与对偶问题</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">对偶变量 μ = {lambda.toFixed(1)}</div>
            <input type="range" min="0" max="8" step="0.1" value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full accent-amber-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0</span>
              <span className="text-amber-600">最优 μ* = 4</span>
              <span>8</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600">原始最优值 p*</div>
              <div className="text-xl font-bold text-blue-700">{primalOptimal}</div>
              <div className="text-xs text-blue-500">x* = 2</div>
            </div>
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-xs text-amber-600">对偶值 g(μ)</div>
              <div className="text-xl font-bold text-amber-700">{dualValue.toFixed(2)}</div>
              <div className="text-xs text-amber-500">当前 μ = {lambda.toFixed(1)}</div>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${Math.abs(lambda - 4) < 0.2 ? 'bg-emerald-100' : 'bg-slate-100'}`}>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm font-medium text-slate-700">对偶间隙</div>
                <div className="text-xs text-slate-500">p* - g(μ)</div>
              </div>
              <div className={`text-2xl font-bold ${Math.abs(lambda - 4) < 0.2 ? 'text-emerald-600' : 'text-slate-600'}`}>
                {(primalOptimal - dualValue).toFixed(2)}
              </div>
            </div>
            {Math.abs(lambda - 4) < 0.2 && (
              <div className="text-xs text-emerald-600 mt-2">✓ 强对偶：间隙为零！</div>
            )}
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">对偶函数</div>
            <div className="text-xs font-mono text-slate-600 bg-slate-50 rounded p-2 space-y-1">
              <div>L(x,μ) = x² - μ(x - 2)</div>
              <div>g(μ) = min_x L = -μ²/4 + 2μ</div>
              <div className="text-amber-600">max g(μ)  s.t. μ ≥ 0</div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-3">
            <div className="text-sm font-medium text-amber-700">弱对偶定理</div>
            <div className="text-xs text-amber-600">
              对任意可行的 μ ≥ 0，总有 g(μ) ≤ p*
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 250" className="w-full">
            <defs>
              <pattern id="gridDP" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="250" fill="url(#gridDP)" />

            {/* Axes */}
            <line x1="40" y1="200" x2="280" y2="200" stroke="#94a3b8" strokeWidth="1" />
            <line x1="40" y1="20" x2="40" y2="200" stroke="#94a3b8" strokeWidth="1" />

            {/* Primal optimal line */}
            <line x1="40" y1={200 - primalOptimal * 20} x2="280" y2={200 - primalOptimal * 20}
              stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 3" />
            <text x="260" y={200 - primalOptimal * 20 - 5} fontSize="10" fill="#3b82f6">p*=4</text>

            {/* Dual function curve: g(μ) = -μ²/4 + 2μ */}
            <path d={`M 40,200 ${Array.from({ length: 50 }, (_, i) => {
              const mu = i * 0.16;
              const g = -mu * mu / 4 + 2 * mu;
              return `L ${40 + mu * 30} ${200 - g * 20}`;
            }).join(' ')}`}
              fill="none" stroke="#f59e0b" strokeWidth="2" />

            {/* Current point on dual curve */}
            <circle cx={40 + lambda * 30} cy={200 - dualValue * 20}
              r="6" fill="#f59e0b" stroke="white" strokeWidth="2" />

            {/* Optimal dual point */}
            <circle cx={40 + 4 * 30} cy={200 - 4 * 20}
              r="4" fill="none" stroke="#10b981" strokeWidth="2" />

            {/* Gap visualization */}
            {lambda > 0 && (
              <line x1={40 + lambda * 30} y1={200 - dualValue * 20}
                x2={40 + lambda * 30} y2={200 - primalOptimal * 20}
                stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
            )}

            <text x="280" y="215" fontSize="10" fill="#64748b">μ</text>
            <text x="25" y="25" fontSize="10" fill="#64748b">值</text>

            {/* Legend */}
            <g transform="translate(180, 30)">
              <line x1="0" y1="5" x2="20" y2="5" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 3" />
              <text x="25" y="8" fontSize="9" fill="#64748b">p*</text>
              <line x1="0" y1="20" x2="20" y2="20" stroke="#f59e0b" strokeWidth="2" />
              <text x="25" y="23" fontSize="9" fill="#64748b">g(μ)</text>
            </g>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            对偶函数 g(μ) 总在原始最优值 p* 以下
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>强对偶</strong>：对于凸问题，原始最优 = 对偶最优（间隙为零），这是 KKT 条件的理论基础。
      </div>
    </div>
  );
}
