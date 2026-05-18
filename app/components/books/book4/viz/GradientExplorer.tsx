'use client';
import { useState } from 'react';

export default function GradientExplorer() {
  const [point, setPoint] = useState({ x: 1, y: 1 });
  const [funcType, setFuncType] = useState<'quadratic' | 'saddle' | 'rosenbrock'>('quadratic');

  // Function definitions
  const funcs = {
    quadratic: {
      name: '二次函数',
      f: (x: number, y: number) => x * x + y * y,
      grad: (x: number, y: number) => ({ x: 2 * x, y: 2 * y }),
      formula: 'f(x,y) = x² + y²'
    },
    saddle: {
      name: '鞍点函数',
      f: (x: number, y: number) => x * x - y * y,
      grad: (x: number, y: number) => ({ x: 2 * x, y: -2 * y }),
      formula: 'f(x,y) = x² - y²'
    },
    rosenbrock: {
      name: 'Rosenbrock',
      f: (x: number, y: number) => (1 - x) ** 2 + 10 * (y - x * x) ** 2,
      grad: (x: number, y: number) => ({
        x: -2 * (1 - x) - 40 * x * (y - x * x),
        y: 20 * (y - x * x)
      }),
      formula: 'f = (1-x)² + 10(y-x²)²'
    }
  };

  const func = funcs[funcType];
  const fVal = func.f(point.x, point.y);
  const grad = func.grad(point.x, point.y);
  const gradMag = Math.sqrt(grad.x ** 2 + grad.y ** 2);

  // Generate contour data
  const contourLevels = [0.5, 1, 2, 4, 8, 16];

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Draw contour lines (simplified circles for quadratic)
  const drawContours = () => {
    if (funcType === 'quadratic') {
      return contourLevels.map((level, i) => {
        const r = Math.sqrt(level) * scale;
        return (
          <circle key={i} cx={cx} cy={cy} r={r}
            fill="none" stroke="#94a3b8" strokeWidth="1" opacity={0.5} />
        );
      });
    }
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 梯度向量探索器</h3>
        <p className="text-sm text-slate-500">梯度指向函数增长最快的方向</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* Function selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">选择函数</div>
            <div className="flex gap-2">
              {Object.entries(funcs).map(([key, { name }]) => (
                <button key={key} onClick={() => setFuncType(key as any)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
                    funcType === key ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {name}
                </button>
              ))}
            </div>
            <div className="mt-2 text-center font-mono text-sm text-emerald-600">{func.formula}</div>
          </div>

          {/* Point control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              当前点 ({point.x.toFixed(1)}, {point.y.toFixed(1)})
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-2" max="2" step="0.1" value={point.x}
                  onChange={(e) => setPoint({ ...point, x: parseFloat(e.target.value) })}
                  className="w-full accent-emerald-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-2" max="2" step="0.1" value={point.y}
                  onChange={(e) => setPoint({ ...point, y: parseFloat(e.target.value) })}
                  className="w-full accent-emerald-500" />
              </label>
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">函数值 f(x,y)</div>
              <div className="text-xl font-bold text-emerald-600">{fVal.toFixed(2)}</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">梯度模 |∇f|</div>
              <div className="text-xl font-bold text-emerald-600">{gradMag.toFixed(2)}</div>
            </div>
          </div>

          {/* Gradient vector */}
          <div className="bg-gradient-to-r from-emerald-400 to-green-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-1">梯度向量 ∇f</div>
            <div className="text-xl font-bold font-mono">
              ({grad.x.toFixed(2)}, {grad.y.toFixed(2)})
            </div>
            <div className="text-xs opacity-80 mt-1">
              指向函数增长最快方向
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 shadow-sm text-xs text-slate-600">
            <strong>几何意义</strong>：梯度垂直于等值线，模表示最大变化率
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridGE" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowGrad" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridGE)" />

            {/* Contours */}
            {drawContours()}

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Current point */}
            <circle cx={toScreen(point.x, point.y).x} cy={toScreen(point.x, point.y).y}
              r="8" fill="#10b981" stroke="white" strokeWidth="2" />

            {/* Gradient vector */}
            {gradMag > 0.1 && (
              <line
                x1={toScreen(point.x, point.y).x}
                y1={toScreen(point.x, point.y).y}
                x2={toScreen(point.x + grad.x / gradMag * 0.8, point.y + grad.y / gradMag * 0.8).x}
                y2={toScreen(point.x + grad.x / gradMag * 0.8, point.y + grad.y / gradMag * 0.8).y}
                stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowGrad)" />
            )}

            {/* Negative gradient (descent direction) */}
            {gradMag > 0.1 && (
              <line
                x1={toScreen(point.x, point.y).x}
                y1={toScreen(point.x, point.y).y}
                x2={toScreen(point.x - grad.x / gradMag * 0.5, point.y - grad.y / gradMag * 0.5).x}
                y2={toScreen(point.x - grad.x / gradMag * 0.5, point.y - grad.y / gradMag * 0.5).y}
                stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
            )}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Legend */}
            <g transform="translate(200, 260)">
              <line x1="0" y1="5" x2="20" y2="5" stroke="#ef4444" strokeWidth="2" />
              <text x="25" y="8" fontSize="9" fill="#64748b">∇f (上升)</text>
              <line x1="0" y1="20" x2="20" y2="20" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
              <text x="25" y="23" fontSize="9" fill="#64748b">-∇f (下降)</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>梯度下降</strong>：沿负梯度方向移动可以最快减小函数值，这是优化算法的基础。
      </div>
    </div>
  );
}
