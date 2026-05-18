'use client';
import { useState, useEffect } from 'react';

export default function PowerIterationPlay() {
  const [iteration, setIteration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Matrix A with dominant eigenvalue
  const A = [[3, 1], [1, 2]];
  
  // True eigenvalues: λ1 ≈ 3.618, λ2 ≈ 1.382
  const trueLambda1 = (5 + Math.sqrt(5)) / 2;
  const trueV1 = { x: 0.851, y: 0.526 }; // Normalized

  // Power iteration history
  const maxIter = 10;
  const history: { v: { x: number; y: number }; lambda: number }[] = [];
  
  let v = { x: 1, y: 0 }; // Initial guess
  for (let i = 0; i <= maxIter; i++) {
    // Compute Av
    const Av = { x: A[0][0] * v.x + A[0][1] * v.y, y: A[1][0] * v.x + A[1][1] * v.y };
    const norm = Math.sqrt(Av.x * Av.x + Av.y * Av.y);
    const lambda = norm;
    
    history.push({ v: { ...v }, lambda });
    
    // Normalize
    v = { x: Av.x / norm, y: Av.y / norm };
  }

  useEffect(() => {
    if (isPlaying && iteration < maxIter) {
      const timer = setTimeout(() => setIteration(i => i + 1), 800);
      return () => clearTimeout(timer);
    }
    if (iteration >= maxIter) setIsPlaying(false);
  }, [isPlaying, iteration]);

  const current = history[iteration];
  const error = Math.abs(current.lambda - trueLambda1);

  const scale = 80;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 幂迭代法演示</h3>
        <p className="text-sm text-slate-500">v(k+1) = Av(k) / norm，逼近主特征向量</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-700">迭代控制</span>
              <div className="flex gap-2">
                <button onClick={() => { setIteration(0); setIsPlaying(true); }}
                  className="px-3 py-1 text-xs bg-emerald-500 text-white rounded-full hover:bg-emerald-600">
                  ▶ 播放
                </button>
                <button onClick={() => { setIteration(0); setIsPlaying(false); }}
                  className="px-3 py-1 text-xs bg-slate-200 text-slate-600 rounded-full hover:bg-slate-300">
                  重置
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">迭代次数:</span>
              <input type="range" min="0" max={maxIter} value={iteration}
                onChange={(e) => { setIteration(parseInt(e.target.value)); setIsPlaying(false); }}
                className="flex-1 accent-emerald-500" />
              <span className="text-sm font-bold text-emerald-600 w-8">{iteration}</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵 A</div>
            <div className="flex justify-center">
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-1">
                <div className="flex">
                  <div className="w-10 h-8 flex items-center justify-center bg-slate-100 m-0.5 rounded text-sm">3</div>
                  <div className="w-10 h-8 flex items-center justify-center bg-slate-100 m-0.5 rounded text-sm">1</div>
                </div>
                <div className="flex">
                  <div className="w-10 h-8 flex items-center justify-center bg-slate-100 m-0.5 rounded text-sm">1</div>
                  <div className="w-10 h-8 flex items-center justify-center bg-slate-100 m-0.5 rounded text-sm">2</div>
                </div>
              </div>
            </div>
          </div>

          {/* Current state */}
          <div className="bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg p-4 text-white">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs opacity-80">当前向量 v</div>
                <div className="text-lg font-bold font-mono">
                  ({current.v.x.toFixed(3)}, {current.v.y.toFixed(3)})
                </div>
              </div>
              <div>
                <div className="text-xs opacity-80">估计 λ</div>
                <div className="text-lg font-bold">{current.lambda.toFixed(4)}</div>
              </div>
            </div>
          </div>

          {/* Convergence */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">收敛分析</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-emerald-50 rounded p-2">
                <div className="text-emerald-600">真实 λ1</div>
                <div className="font-bold text-emerald-700">{trueLambda1.toFixed(4)}</div>
              </div>
              <div className={`rounded p-2 ${error < 0.01 ? 'bg-emerald-50' : 'bg-amber-50'}`}>
                <div className={error < 0.01 ? 'text-emerald-600' : 'text-amber-600'}>误差</div>
                <div className={`font-bold ${error < 0.01 ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {error.toFixed(6)}
                </div>
              </div>
            </div>
            <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${Math.min(100, (1 - error / trueLambda1) * 100)}%` }} />
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridPI" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridPI)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#e2e8f0" strokeWidth="1" />

            {/* True eigenvector direction */}
            <line
              x1={toScreen(-trueV1.x * 1.5, -trueV1.y * 1.5).x}
              y1={toScreen(-trueV1.x * 1.5, -trueV1.y * 1.5).y}
              x2={toScreen(trueV1.x * 1.5, trueV1.y * 1.5).x}
              y2={toScreen(trueV1.x * 1.5, trueV1.y * 1.5).y}
              stroke="#10b981" strokeWidth="2" strokeDasharray="5 3" opacity="0.5" />

            {/* History trail */}
            {history.slice(0, iteration + 1).map((h, i) => {
              const opacity = 0.3 + (i / maxIter) * 0.7;
              const s = toScreen(h.v.x, h.v.y);
              return (
                <circle key={i} cx={s.x} cy={s.y} r={i === iteration ? 8 : 4}
                  fill={i === iteration ? '#10b981' : '#94a3b8'}
                  opacity={opacity} />
              );
            })}

            {/* Current vector */}
            <line x1={cx} y1={cy}
              x2={toScreen(current.v.x, current.v.y).x}
              y2={toScreen(current.v.x, current.v.y).y}
              stroke="#10b981" strokeWidth="3" />

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            <text x={toScreen(trueV1.x * 1.3, trueV1.y * 1.3).x + 5}
              y={toScreen(trueV1.x * 1.3, trueV1.y * 1.3).y}
              fontSize="11" fill="#10b981">真实 v1</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            绿色向量逐渐收敛到主特征向量方向
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>幂迭代原理</strong>：反复乘以 A 并归一化，任意初始向量都会收敛到主特征向量（最大特征值对应）。
        收敛速度取决于 |λ2/λ1|，差距越大收敛越快。
      </div>
    </div>
  );
}
