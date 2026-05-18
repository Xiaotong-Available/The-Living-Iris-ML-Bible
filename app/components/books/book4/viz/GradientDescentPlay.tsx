'use client';
import { useState, useEffect } from 'react';

export default function GradientDescentPlay() {
  const [lr, setLr] = useState(0.1);
  const [iterations, setIterations] = useState(0);
  const [path, setPath] = useState([{ x: 2, y: 2 }]);
  const [isRunning, setIsRunning] = useState(false);

  // Function: f(x,y) = x² + 2y² (elliptic bowl)
  const f = (x: number, y: number) => x * x + 2 * y * y;
  const gradF = (x: number, y: number) => ({ x: 2 * x, y: 4 * y });

  // Gradient descent step
  const step = () => {
    const current = path[path.length - 1];
    const grad = gradF(current.x, current.y);
    const newX = current.x - lr * grad.x;
    const newY = current.y - lr * grad.y;
    setPath([...path, { x: newX, y: newY }]);
    setIterations(iterations + 1);
  };

  useEffect(() => {
    if (isRunning && iterations < 50) {
      const timer = setTimeout(step, 200);
      return () => clearTimeout(timer);
    }
    if (iterations >= 50) setIsRunning(false);
  }, [isRunning, iterations, path]);

  const reset = () => {
    setPath([{ x: 2, y: 2 }]);
    setIterations(0);
    setIsRunning(false);
  };

  const current = path[path.length - 1];
  const currentF = f(current.x, current.y);
  const grad = gradF(current.x, current.y);
  const gradMag = Math.sqrt(grad.x ** 2 + grad.y ** 2);

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Contour levels
  const levels = [0.5, 1, 2, 4, 8];

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 梯度下降可视化</h3>
        <p className="text-sm text-slate-500">x(k+1) = x(k) - α∇f(x(k))</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">学习率 α = {lr.toFixed(2)}</div>
            <input type="range" min="0.01" max="0.5" step="0.01" value={lr}
              onChange={(e) => { setLr(parseFloat(e.target.value)); reset(); }}
              className="w-full accent-orange-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.01 (慢)</span>
              <span>0.5 (快/不稳)</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex gap-2">
              <button onClick={() => setIsRunning(!isRunning)}
                className={`flex-1 py-2 rounded-lg font-medium ${
                  isRunning ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'
                }`}>
                {isRunning ? '⏸ 暂停' : '▶ 运行'}
              </button>
              <button onClick={step} disabled={isRunning}
                className="flex-1 py-2 rounded-lg bg-slate-100 text-slate-600 font-medium disabled:opacity-50">
                单步
              </button>
              <button onClick={reset}
                className="flex-1 py-2 rounded-lg bg-slate-100 text-slate-600 font-medium">
                重置
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">迭代次数</div>
              <div className="text-xl font-bold text-orange-600">{iterations}</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">f(x,y)</div>
              <div className="text-xl font-bold text-orange-600">{currentF.toFixed(4)}</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-400 to-red-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-1">当前位置</div>
            <div className="font-mono">({current.x.toFixed(3)}, {current.y.toFixed(3)})</div>
            <div className="text-xs opacity-80 mt-1">|∇f| = {gradMag.toFixed(4)}</div>
          </div>

          <div className={`rounded-lg p-3 ${gradMag < 0.01 ? 'bg-emerald-100' : 'bg-amber-100'}`}>
            <div className={`text-sm font-medium ${gradMag < 0.01 ? 'text-emerald-700' : 'text-amber-700'}`}>
              {gradMag < 0.01 ? '✓ 已收敛到最小值!' : '优化进行中...'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridGD" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridGD)" />

            {/* Contours (ellipses for f = x² + 2y²) */}
            {levels.map((level, i) => (
              <ellipse key={i} cx={cx} cy={cy}
                rx={Math.sqrt(level) * scale}
                ry={Math.sqrt(level / 2) * scale}
                fill="none" stroke="#fb923c" strokeWidth="1" opacity={0.4} />
            ))}

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Path */}
            {path.length > 1 && (
              <path
                d={`M ${path.map(p => `${toScreen(p.x, p.y).x} ${toScreen(p.x, p.y).y}`).join(' L ')}`}
                fill="none" stroke="#ef4444" strokeWidth="2" />
            )}

            {/* Path points */}
            {path.map((p, i) => (
              <circle key={i}
                cx={toScreen(p.x, p.y).x}
                cy={toScreen(p.x, p.y).y}
                r={i === path.length - 1 ? 6 : 3}
                fill={i === path.length - 1 ? '#ef4444' : '#fca5a5'}
                stroke="white" strokeWidth={i === path.length - 1 ? 2 : 0} />
            ))}

            {/* Minimum */}
            <circle cx={cx} cy={cy} r="4" fill="#10b981" stroke="white" strokeWidth="2" />
            <text x={cx + 8} y={cy + 4} fontSize="10" fill="#10b981">min</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            f(x,y) = x² + 2y²，最小值在原点
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>学习率影响</strong>：太小收敛慢，太大可能震荡甚至发散。自适应学习率（Adam等）可自动调节。
      </div>
    </div>
  );
}
