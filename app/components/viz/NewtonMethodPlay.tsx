'use client';
import { useState, useEffect } from 'react';

export default function NewtonMethodPlay() {
  const [step, setStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Minimize f(x,y) = 2x² + y² - 2xy - 2x
  // Gradient: [4x - 2y - 2, 2y - 2x]
  // Hessian: [[4, -2], [-2, 2]]
  // Hessian inverse: [[1, 1], [1, 2]] / 4
  // Newton: x_new = x - H^(-1) * grad

  const hessian = [[4, -2], [-2, 2]];
  const hessianInv = [[0.25, 0.25], [0.25, 0.5]];

  // Starting point
  const start = { x: 2, y: 0 };
  
  // Newton iterations (converges in ~2 steps for quadratic)
  const computePath = () => {
    const path = [start];
    let current = { ...start };
    
    for (let i = 0; i < 5; i++) {
      const grad = {
        x: 4 * current.x - 2 * current.y - 2,
        y: 2 * current.y - 2 * current.x
      };
      
      const delta = {
        x: hessianInv[0][0] * grad.x + hessianInv[0][1] * grad.y,
        y: hessianInv[1][0] * grad.x + hessianInv[1][1] * grad.y
      };
      
      current = {
        x: current.x - delta.x,
        y: current.y - delta.y
      };
      
      path.push(current);
      
      if (Math.abs(grad.x) < 0.001 && Math.abs(grad.y) < 0.001) break;
    }
    
    return path;
  };

  const path = computePath();
  const currentPoint = path[Math.min(step, path.length - 1)];
  
  // Optimal point is (1, 1)
  const optimal = { x: 1, y: 1 };
  const distToOptimal = Math.sqrt((currentPoint.x - optimal.x) ** 2 + (currentPoint.y - optimal.y) ** 2);

  useEffect(() => {
    if (isRunning && step < path.length - 1) {
      const timer = setTimeout(() => setStep(s => s + 1), 800);
      return () => clearTimeout(timer);
    }
    if (step >= path.length - 1) setIsRunning(false);
  }, [isRunning, step, path.length]);

  const reset = () => {
    setStep(0);
    setIsRunning(false);
  };

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 牛顿法与 Hessian</h3>
        <p className="text-sm text-slate-500">x_new = x - H⁻¹∇f</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">目标函数</div>
            <div className="font-mono text-center bg-indigo-50 rounded p-2">
              f(x,y) = 2x² + y² - 2xy - 2x
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex gap-2">
              <button onClick={() => setIsRunning(!isRunning)}
                className={`flex-1 py-2 rounded-lg font-medium ${
                  isRunning ? 'bg-red-500 text-white' : 'bg-indigo-500 text-white'
                }`}>
                {isRunning ? '⏸ 暂停' : '▶ 运行'}
              </button>
              <button onClick={() => setStep(s => Math.min(s + 1, path.length - 1))}
                disabled={isRunning}
                className="flex-1 py-2 rounded-lg bg-slate-100 font-medium disabled:opacity-50">
                单步
              </button>
              <button onClick={reset}
                className="flex-1 py-2 rounded-lg bg-slate-100 font-medium">
                重置
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="text-xs text-indigo-600">迭代次数</div>
              <div className="text-2xl font-bold text-indigo-700">{step}</div>
            </div>
            <div className={`rounded-lg p-3 ${distToOptimal < 0.01 ? 'bg-emerald-100' : 'bg-amber-100'}`}>
              <div className="text-xs text-slate-500">到最优距离</div>
              <div className={`text-2xl font-bold ${distToOptimal < 0.01 ? 'text-emerald-600' : 'text-amber-600'}`}>
                {distToOptimal.toFixed(4)}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">Hessian 矩阵 H</div>
            <div className="flex justify-center gap-4 items-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-2 gap-1 text-center font-mono text-sm">
                  <div className="w-10 h-8 flex items-center justify-center bg-indigo-100 rounded">4</div>
                  <div className="w-10 h-8 flex items-center justify-center bg-indigo-50 rounded">-2</div>
                  <div className="w-10 h-8 flex items-center justify-center bg-indigo-50 rounded">-2</div>
                  <div className="w-10 h-8 flex items-center justify-center bg-indigo-100 rounded">2</div>
                </div>
              </div>
              <span className="text-slate-500">→</span>
              <div className="text-xs text-slate-600">
                <div>det = 4</div>
                <div>正定 ✓</div>
              </div>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${distToOptimal < 0.01 ? 'bg-emerald-100' : 'bg-indigo-100'}`}>
            <div className={`text-sm font-medium ${distToOptimal < 0.01 ? 'text-emerald-700' : 'text-indigo-700'}`}>
              {distToOptimal < 0.01 
                ? '✓ 已收敛！对于二次函数，牛顿法一步到位'
                : `当前位置: (${currentPoint.x.toFixed(3)}, ${currentPoint.y.toFixed(3)})`
              }
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">牛顿法 vs 梯度下降</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 牛顿法：二阶收敛，对二次函数一步收敛</div>
              <div>• 梯度下降：一阶收敛，需要多次迭代</div>
              <div>• 牛顿法需要计算并求逆 Hessian</div>
              <div>• 拟牛顿法(BFGS)近似 Hessian 逆</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridNM" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridNM)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Level curves (ellipses centered at optimal) */}
            {[0.5, 1, 2, 3, 4].map((level, i) => (
              <ellipse key={i}
                cx={toScreen(optimal.x, optimal.y).x}
                cy={toScreen(optimal.x, optimal.y).y}
                rx={level * 15} ry={level * 25}
                fill="none" stroke="#6366f1" strokeWidth="1" opacity={0.3}
                transform={`rotate(30 ${toScreen(optimal.x, optimal.y).x} ${toScreen(optimal.x, optimal.y).y})`} />
            ))}

            {/* Newton path */}
            {path.slice(0, step + 1).map((p, i) => {
              if (i === 0) return null;
              const prev = path[i - 1];
              return (
                <line key={i}
                  x1={toScreen(prev.x, prev.y).x} y1={toScreen(prev.x, prev.y).y}
                  x2={toScreen(p.x, p.y).x} y2={toScreen(p.x, p.y).y}
                  stroke="#6366f1" strokeWidth="3" />
              );
            })}

            {/* Path points */}
            {path.slice(0, step + 1).map((p, i) => (
              <circle key={i}
                cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                r={i === step ? 8 : 5}
                fill={i === step ? '#6366f1' : '#a5b4fc'}
                stroke="white" strokeWidth="2" />
            ))}

            {/* Optimal point */}
            <circle cx={toScreen(optimal.x, optimal.y).x} cy={toScreen(optimal.x, optimal.y).y}
              r="6" fill="#10b981" stroke="white" strokeWidth="2" />
            <text x={toScreen(optimal.x, optimal.y).x + 10} y={toScreen(optimal.x, optimal.y).y}
              fontSize="10" fill="#10b981">最优</text>

            {/* Start label */}
            <text x={toScreen(start.x, start.y).x + 10} y={toScreen(start.x, start.y).y - 5}
              fontSize="10" fill="#6366f1">起点</text>

            <text x="260" y={cy - 5} fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">y</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            对于二次函数，牛顿法直接跳到最优点
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>牛顿法原理</strong>：用二次近似代替原函数，直接跳到近似函数的极值点。Hessian 正定保证是极小。
      </div>
    </div>
  );
}
