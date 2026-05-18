'use client';
import { useState } from 'react';

export default function LagrangeMultiplierPlay() {
  const [lambda, setLambda] = useState(1);

  // Problem: min f(x,y) = x + y  s.t. g(x,y) = x² + y² - 1 = 0
  // Lagrangian: L = x + y + λ(x² + y² - 1)
  // ∇L = 0 => [1 + 2λx, 1 + 2λy] = 0 => x = y = -1/(2λ)
  // Constraint: x² + y² = 1 => 2/(4λ²) = 1 => λ = ±1/√2

  const optimalLambda = 1 / Math.sqrt(2);
  const optX = -1 / (2 * lambda);
  const optY = -1 / (2 * lambda);
  const satisfiesConstraint = Math.abs(optX * optX + optY * optY - 1) < 0.1;

  // True optimal point
  const trueX = -1 / Math.sqrt(2);
  const trueY = -1 / Math.sqrt(2);

  const scale = 80;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Generate level curves of f(x,y) = x + y
  const levelCurves = [-2, -1.414, -1, 0, 1];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 拉格朗日乘子法</h3>
        <p className="text-sm text-slate-500">min f(x,y) = x + y  s.t. x² + y² = 1</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">乘子 λ = {lambda.toFixed(2)}</div>
            <input type="range" min="0.1" max="2" step="0.01" value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full accent-purple-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.1</span>
              <span className="text-purple-600">最优 ≈ 0.71</span>
              <span>2.0</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">拉格朗日函数</div>
            <div className="font-mono text-sm text-purple-600 bg-purple-50 rounded p-2">
              L(x,y,λ) = (x + y) + λ(x² + y² - 1)
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">驻点位置</div>
              <div className="text-sm font-mono">({optX.toFixed(2)}, {optY.toFixed(2)})</div>
            </div>
            <div className={`rounded-lg p-3 ${satisfiesConstraint ? 'bg-emerald-50' : 'bg-amber-50'}`}>
              <div className="text-xs text-slate-500">约束满足</div>
              <div className={`text-sm font-bold ${satisfiesConstraint ? 'text-emerald-600' : 'text-amber-600'}`}>
                x²+y² = {(optX*optX + optY*optY).toFixed(2)}
              </div>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${Math.abs(lambda - optimalLambda) < 0.05 ? 'bg-emerald-100' : 'bg-slate-100'}`}>
            <div className={`text-sm font-medium ${Math.abs(lambda - optimalLambda) < 0.05 ? 'text-emerald-700' : 'text-slate-700'}`}>
              {Math.abs(lambda - optimalLambda) < 0.05 ? '✓ 找到最优解！' : '调节 λ 使驻点落在约束上'}
            </div>
            <div className="text-xs mt-1">
              最优值 f* = {(trueX + trueY).toFixed(3)}（在 λ ≈ {optimalLambda.toFixed(2)} 时）
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">最优性条件</div>
            <div className="text-xs text-slate-600 space-y-1 font-mono">
              <div>∇f = -λ∇g</div>
              <div>[1, 1] = -λ[2x, 2y]</div>
              <div>x = y = -1/(2λ)</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridLM" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridLM)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Level curves of f = x + y */}
            {levelCurves.map((c, i) => (
              <line key={i}
                x1={toScreen(-1.5, c + 1.5).x} y1={toScreen(-1.5, c + 1.5).y}
                x2={toScreen(1.5, c - 1.5).x} y2={toScreen(1.5, c - 1.5).y}
                stroke="#a855f7" strokeWidth="1" opacity={0.3 + (i === 1 ? 0.4 : 0)} />
            ))}

            {/* Constraint circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#3b82f6" strokeWidth="2" />

            {/* Current point from Lagrangian */}
            <circle cx={toScreen(optX, optY).x} cy={toScreen(optX, optY).y}
              r="8" fill={satisfiesConstraint ? '#10b981' : '#f59e0b'} stroke="white" strokeWidth="2" />

            {/* True optimal */}
            <circle cx={toScreen(trueX, trueY).x} cy={toScreen(trueX, trueY).y}
              r="5" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />

            {/* Gradient vectors at optimal */}
            {satisfiesConstraint && (
              <>
                <line x1={toScreen(optX, optY).x} y1={toScreen(optX, optY).y}
                  x2={toScreen(optX - 0.5, optY - 0.5).x} y2={toScreen(optX - 0.5, optY - 0.5).y}
                  stroke="#ef4444" strokeWidth="2" />
                <text x={toScreen(optX - 0.6, optY - 0.6).x} y={toScreen(optX - 0.6, optY - 0.6).y}
                  fontSize="10" fill="#ef4444">-∇f</text>
              </>
            )}

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Legend */}
            <g transform="translate(200, 20)">
              <line x1="0" y1="5" x2="20" y2="5" stroke="#3b82f6" strokeWidth="2" />
              <text x="25" y="8" fontSize="9" fill="#64748b">约束</text>
              <line x1="0" y1="20" x2="20" y2="20" stroke="#a855f7" strokeWidth="1" />
              <text x="25" y="23" fontSize="9" fill="#64748b">等值线</text>
            </g>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            最优点：等值线与约束圆相切
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何理解</strong>：最优点处，目标函数等值线与约束曲线相切，即 ∇f 与 ∇g 平行。
      </div>
    </div>
  );
}
