'use client';
import { useState } from 'react';

export default function KKTConditionsPlay() {
  const [constraintType, setConstraintType] = useState<'inactive' | 'active'>('active');

  // Problem: min f(x,y) = (x-2)² + (y-2)²  s.t. x + y ≤ 2
  // Lagrangian: L = f + μ(x + y - 2)
  
  // Unconstrained minimum at (2, 2), but violates constraint
  // Constrained minimum on the boundary x + y = 2
  
  const unconstrainedMin = { x: 2, y: 2 };
  const constrainedMin = { x: 1, y: 1 };
  
  const isActive = constraintType === 'active';
  const currentMin = isActive ? constrainedMin : { x: 0.5, y: 0.5 };
  const mu = isActive ? 2 : 0; // KKT multiplier
  
  // Check KKT conditions
  const h = currentMin.x + currentMin.y - 2; // h(x) ≤ 0
  const gradF = { x: 2 * (currentMin.x - 2), y: 2 * (currentMin.y - 2) };
  const gradH = { x: 1, y: 1 };
  
  const kktConditions = [
    { name: '驻点条件', desc: '∇f + μ∇h = 0', satisfied: isActive },
    { name: '原始可行', desc: 'h(x) ≤ 0', satisfied: h <= 0.01 },
    { name: '对偶可行', desc: 'μ ≥ 0', satisfied: mu >= 0 },
    { name: '互补松弛', desc: 'μ·h(x) = 0', satisfied: Math.abs(mu * h) < 0.01 }
  ];

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + (x - 1) * scale,
    y: cy - (y - 1) * scale
  });

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 KKT 条件演示</h3>
        <p className="text-sm text-slate-500">min (x-2)² + (y-2)²  s.t. x + y ≤ 2</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">约束状态</div>
            <div className="flex gap-2">
              <button onClick={() => setConstraintType('active')}
                className={`flex-1 py-2 rounded-lg font-medium transition ${
                  constraintType === 'active' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                紧致 (active)
              </button>
              <button onClick={() => setConstraintType('inactive')}
                className={`flex-1 py-2 rounded-lg font-medium transition ${
                  constraintType === 'inactive' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                松弛 (inactive)
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">KKT 条件检验</div>
            <div className="space-y-2">
              {kktConditions.map((c, i) => (
                <div key={i} className={`flex items-center gap-2 p-2 rounded text-xs ${
                  c.satisfied ? 'bg-emerald-50' : 'bg-red-50'
                }`}>
                  <span className={c.satisfied ? 'text-emerald-600' : 'text-red-600'}>
                    {c.satisfied ? '✓' : '✗'}
                  </span>
                  <span className="font-medium">{c.name}</span>
                  <span className="text-slate-500">{c.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">最优点</div>
              <div className="font-mono text-sm">({currentMin.x}, {currentMin.y})</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">乘子 μ</div>
              <div className="font-mono text-sm">{mu}</div>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${isActive ? 'bg-rose-100' : 'bg-blue-100'}`}>
            <div className={`text-sm font-medium ${isActive ? 'text-rose-700' : 'text-blue-700'}`}>
              {isActive ? '约束起作用' : '约束不起作用'}
            </div>
            <div className={`text-xs mt-1 ${isActive ? 'text-rose-600' : 'text-blue-600'}`}>
              {isActive 
                ? 'h(x*) = 0, μ > 0：最优点在边界上'
                : 'h(x*) < 0, μ = 0：最优点在内部'
              }
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">互补松弛</div>
            <div className="text-xs text-slate-600 font-mono bg-slate-50 rounded p-2">
              μ · h(x) = {mu} × {h.toFixed(2)} = {(mu * h).toFixed(2)} = 0
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridKKT" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridKKT)" />

            {/* Feasible region (x + y ≤ 2) */}
            <polygon points={`${toScreen(0, 0).x},${toScreen(0, 0).y} ${toScreen(2, 0).x},${toScreen(2, 0).y} ${toScreen(0, 2).x},${toScreen(0, 2).y}`}
              fill="#3b82f620" />

            {/* Constraint boundary */}
            <line x1={toScreen(2.5, -0.5).x} y1={toScreen(2.5, -0.5).y}
              x2={toScreen(-0.5, 2.5).x} y2={toScreen(-0.5, 2.5).y}
              stroke="#3b82f6" strokeWidth="2" />

            {/* Level curves of f */}
            {[0.5, 1, 2, 4].map((r, i) => (
              <circle key={i} cx={toScreen(2, 2).x} cy={toScreen(2, 2).y}
                r={Math.sqrt(r) * scale} fill="none" stroke="#f43f5e" strokeWidth="1" opacity={0.3} />
            ))}

            {/* Unconstrained min */}
            <circle cx={toScreen(unconstrainedMin.x, unconstrainedMin.y).x}
              cy={toScreen(unconstrainedMin.x, unconstrainedMin.y).y}
              r="5" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="3 2" />
            <text x={toScreen(2.1, 2.1).x} y={toScreen(2.1, 2.1).y} fontSize="9" fill="#f43f5e">无约束最优</text>

            {/* Constrained min */}
            <circle cx={toScreen(constrainedMin.x, constrainedMin.y).x}
              cy={toScreen(constrainedMin.x, constrainedMin.y).y}
              r="8" fill="#10b981" stroke="white" strokeWidth="2" />

            {/* Current point */}
            {!isActive && (
              <circle cx={toScreen(currentMin.x, currentMin.y).x}
                cy={toScreen(currentMin.x, currentMin.y).y}
                r="6" fill="#f59e0b" stroke="white" strokeWidth="2" />
            )}

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Labels */}
            <text x={toScreen(1.7, 0.3).x} y={toScreen(1.7, 0.3).y} fontSize="10" fill="#3b82f6">可行域</text>
            <text x="260" y={cy + 15} fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">y</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            红圈=等值线，蓝区=可行域，绿点=最优
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>KKT 条件</strong>：对于凸问题，KKT 条件是最优的充要条件。互补松弛保证要么约束松弛(μ=0)，要么约束紧致(h=0)。
      </div>
    </div>
  );
}
