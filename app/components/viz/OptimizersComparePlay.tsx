'use client';
import { useState, useEffect } from 'react';

export default function OptimizersComparePlay() {
  const [step, setStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Compare GD, Momentum, Newton on ill-conditioned quadratic
  // f(x,y) = 5x² + 0.5y² (condition number = 10)
  const lambda1 = 10, lambda2 = 1;

  const start = { x: 2, y: 2 };
  const lr = 0.08;
  const momentum = 0.9;

  // Generate paths for each optimizer
  const generatePaths = () => {
    const gdPath = [start];
    const momPath = [start];
    const newtonPath = [start];

    let gdCurrent = { ...start };
    let momCurrent = { ...start };
    let momVelocity = { x: 0, y: 0 };
    let newtonCurrent = { ...start };

    for (let i = 0; i < 50; i++) {
      // Gradient Descent
      const gdGrad = { x: 2 * lambda1 * gdCurrent.x, y: 2 * lambda2 * gdCurrent.y };
      gdCurrent = {
        x: gdCurrent.x - lr * gdGrad.x,
        y: gdCurrent.y - lr * gdGrad.y
      };
      gdPath.push(gdCurrent);

      // Momentum
      const momGrad = { x: 2 * lambda1 * momCurrent.x, y: 2 * lambda2 * momCurrent.y };
      momVelocity = {
        x: momentum * momVelocity.x - lr * momGrad.x,
        y: momentum * momVelocity.y - lr * momGrad.y
      };
      momCurrent = {
        x: momCurrent.x + momVelocity.x,
        y: momCurrent.y + momVelocity.y
      };
      momPath.push(momCurrent);

      // Newton (converges in 1 step for quadratic)
      if (i === 0) {
        newtonCurrent = { x: 0, y: 0 };
      }
      newtonPath.push(newtonCurrent);
    }

    return { gdPath, momPath, newtonPath };
  };

  const { gdPath, momPath, newtonPath } = generatePaths();

  useEffect(() => {
    if (!isRunning) return;
    if (step >= 30) {
      setIsRunning(false);
      return;
    }
    const timer = setTimeout(() => setStep(s => s + 1), 150);
    return () => clearTimeout(timer);
  }, [isRunning, step]);

  const reset = () => {
    setStep(0);
    setIsRunning(false);
  };

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Calculate distances to optimum
  const gdDist = Math.sqrt(gdPath[step].x ** 2 + gdPath[step].y ** 2);
  const momDist = Math.sqrt(momPath[step].x ** 2 + momPath[step].y ** 2);
  const newtonDist = Math.sqrt(newtonPath[Math.min(step, 1)].x ** 2 + newtonPath[Math.min(step, 1)].y ** 2);

  return (
    <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 优化器大比拼</h3>
        <p className="text-sm text-slate-500">病态问题上的收敛速度对比 (κ = 10)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex gap-2">
              <button onClick={() => setIsRunning(!isRunning)}
                className={`flex-1 py-2 rounded-lg font-medium ${
                  isRunning ? 'bg-red-500 text-white' : 'bg-purple-500 text-white'
                }`}>
                {isRunning ? '⏸ 暂停' : '▶ 开始比赛'}
              </button>
              <button onClick={reset}
                className="flex-1 py-2 rounded-lg bg-slate-100 font-medium">
                🔄 重置
              </button>
            </div>
            <div className="text-center mt-2 text-sm text-slate-600">
              迭代次数: <span className="font-bold text-purple-600">{step}</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="bg-blue-50 rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                <span className="text-sm font-medium">梯度下降</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-600">{gdDist.toFixed(4)}</div>
                <div className="text-xs text-slate-400">到最优距离</div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium">动量法</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-600">{momDist.toFixed(4)}</div>
                <div className="text-xs text-slate-400">到最优距离</div>
              </div>
            </div>

            <div className="bg-amber-50 rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                <span className="text-sm font-medium">牛顿法</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-amber-600">{newtonDist.toFixed(4)}</div>
                <div className="text-xs text-slate-400">到最优距离</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">问题设置</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 目标: min 5x² + 0.5y²</div>
              <div>• 条件数 κ = 10（病态）</div>
              <div>• 学习率 α = 0.08</div>
              <div>• 动量系数 β = 0.9</div>
            </div>
          </div>

          <div className={`rounded-lg p-3 ${step > 0 ? 'bg-amber-100' : 'bg-slate-100'}`}>
            <div className="text-sm font-medium text-slate-700">
              {step === 0 && '点击开始观察收敛差异'}
              {step > 0 && step < 5 && '🏆 牛顿法一步到位！'}
              {step >= 5 && step < 15 && '动量法加速收敛中...'}
              {step >= 15 && '梯度下降在病态问题上震荡'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridOC" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridOC)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Elliptic level curves (ill-conditioned) */}
            {[0.5, 1, 2, 3, 4].map((level, i) => (
              <ellipse key={i} cx={cx} cy={cy}
                rx={Math.sqrt(level / lambda1) * scale * 2}
                ry={Math.sqrt(level / lambda2) * scale * 2}
                fill="none" stroke="#a855f7" strokeWidth="1" opacity={0.2} />
            ))}

            {/* GD path */}
            {gdPath.slice(0, step + 1).map((p, i) => {
              if (i === 0) return null;
              const prev = gdPath[i - 1];
              return (
                <line key={`gd-${i}`}
                  x1={toScreen(prev.x, prev.y).x} y1={toScreen(prev.x, prev.y).y}
                  x2={toScreen(p.x, p.y).x} y2={toScreen(p.x, p.y).y}
                  stroke="#3b82f6" strokeWidth="2" opacity="0.7" />
              );
            })}

            {/* Momentum path */}
            {momPath.slice(0, step + 1).map((p, i) => {
              if (i === 0) return null;
              const prev = momPath[i - 1];
              return (
                <line key={`mom-${i}`}
                  x1={toScreen(prev.x, prev.y).x} y1={toScreen(prev.x, prev.y).y}
                  x2={toScreen(p.x, p.y).x} y2={toScreen(p.x, p.y).y}
                  stroke="#22c55e" strokeWidth="2" opacity="0.7" />
              );
            })}

            {/* Newton path */}
            {step > 0 && (
              <line
                x1={toScreen(start.x, start.y).x} y1={toScreen(start.x, start.y).y}
                x2={cx} y2={cy}
                stroke="#f59e0b" strokeWidth="3" />
            )}

            {/* Current positions */}
            <circle cx={toScreen(gdPath[step].x, gdPath[step].y).x}
              cy={toScreen(gdPath[step].x, gdPath[step].y).y}
              r="7" fill="#3b82f6" stroke="white" strokeWidth="2" />
            <circle cx={toScreen(momPath[step].x, momPath[step].y).x}
              cy={toScreen(momPath[step].x, momPath[step].y).y}
              r="7" fill="#22c55e" stroke="white" strokeWidth="2" />
            {step > 0 && (
              <circle cx={cx} cy={cy} r="7" fill="#f59e0b" stroke="white" strokeWidth="2" />
            )}

            {/* Start point */}
            <circle cx={toScreen(start.x, start.y).x} cy={toScreen(start.x, start.y).y}
              r="5" fill="#374151" stroke="white" strokeWidth="2" />

            {/* Optimum */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
          <div className="flex justify-center gap-4 mt-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span>GD</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Momentum</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span>Newton</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>结论</strong>：病态问题（大条件数）上，牛顿法最快，动量法次之，普通梯度下降最慢且震荡。
      </div>
    </div>
  );
}
