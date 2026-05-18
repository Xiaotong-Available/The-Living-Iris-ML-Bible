'use client';
import { useState } from 'react';

export default function TaylorExpansionPlay() {
  const [order, setOrder] = useState(2);
  const [point, setPoint] = useState({ x: 0.5, y: 0.5 });

  // Function: f(x,y) = x² + xy + y² (quadratic, Taylor is exact at order 2)
  const f = (x: number, y: number) => x * x + x * y + y * y;
  
  // At expansion point (x0, y0)
  const x0 = 0, y0 = 0;
  
  // f(x0, y0)
  const f0 = f(x0, y0);
  
  // Gradient at (x0, y0): ∇f = [2x + y, x + 2y]
  const gradX = 2 * x0 + y0;
  const gradY = x0 + 2 * y0;
  
  // Hessian (constant for quadratic): H = [[2, 1], [1, 2]]
  const H = [[2, 1], [1, 2]];

  // Taylor approximations
  const taylor0 = f0;
  const taylor1 = f0 + gradX * (point.x - x0) + gradY * (point.y - y0);
  const taylor2 = taylor1 + 0.5 * (
    H[0][0] * (point.x - x0) ** 2 +
    2 * H[0][1] * (point.x - x0) * (point.y - y0) +
    H[1][1] * (point.y - y0) ** 2
  );

  const trueValue = f(point.x, point.y);
  const approxValue = order === 0 ? taylor0 : order === 1 ? taylor1 : taylor2;
  const error = Math.abs(trueValue - approxValue);

  const scale = 100;
  const cx = 150, cy = 150;

  // Generate contours
  const levels = [0.25, 0.5, 1, 2, 3];

  return (
    <div className="bg-gradient-to-br from-lime-50 to-green-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 多元泰勒展开</h3>
        <p className="text-sm text-slate-500">f(x) ≈ f(x₀) + ∇fᵀ(x-x₀) + ½(x-x₀)ᵀH(x-x₀)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">展开阶数</div>
            <div className="flex gap-2">
              {[0, 1, 2].map(o => (
                <button key={o} onClick={() => setOrder(o)}
                  className={`flex-1 py-2 rounded-lg font-medium transition ${
                    order === o ? 'bg-lime-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {o}阶
                </button>
              ))}
            </div>
            <div className="mt-2 text-xs text-slate-500 text-center">
              {order === 0 && '常数近似：f(x₀)'}
              {order === 1 && '线性近似：f(x₀) + ∇fᵀΔx'}
              {order === 2 && '二次近似：含 Hessian'}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              测试点 ({point.x.toFixed(2)}, {point.y.toFixed(2)})
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-1" max="1" step="0.05" value={point.x}
                  onChange={(e) => setPoint({ ...point, x: parseFloat(e.target.value) })}
                  className="w-full accent-lime-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-1" max="1" step="0.05" value={point.y}
                  onChange={(e) => setPoint({ ...point, y: parseFloat(e.target.value) })}
                  className="w-full accent-lime-500" />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-lg p-3 shadow-sm text-center">
              <div className="text-xs text-slate-500">真实值</div>
              <div className="text-lg font-bold text-slate-700">{trueValue.toFixed(3)}</div>
            </div>
            <div className="bg-lime-50 rounded-lg p-3 text-center">
              <div className="text-xs text-lime-600">{order}阶近似</div>
              <div className="text-lg font-bold text-lime-700">{approxValue.toFixed(3)}</div>
            </div>
            <div className={`rounded-lg p-3 text-center ${error < 0.01 ? 'bg-emerald-50' : 'bg-amber-50'}`}>
              <div className="text-xs text-slate-500">误差</div>
              <div className={`text-lg font-bold ${error < 0.01 ? 'text-emerald-600' : 'text-amber-600'}`}>
                {error.toFixed(4)}
              </div>
            </div>
          </div>

          <div className="bg-lime-50 rounded-lg p-4">
            <div className="text-sm font-medium text-lime-700 mb-1">展开公式 (在原点)</div>
            <div className="text-xs font-mono text-lime-600">
              {order === 0 && 'f ≈ 0'}
              {order === 1 && 'f ≈ 0 + 0·x + 0·y = 0'}
              {order === 2 && 'f ≈ x² + xy + y² (精确!)'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridTE" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridTE)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Contours of true function */}
            {levels.map((level, i) => (
              <ellipse key={i} cx={cx} cy={cy}
                rx={Math.sqrt(level) * scale * 0.7}
                ry={Math.sqrt(level) * scale * 0.5}
                transform={`rotate(-45 ${cx} ${cy})`}
                fill="none" stroke="#84cc16" strokeWidth="1" opacity={0.5} />
            ))}

            {/* Expansion point */}
            <circle cx={cx + x0 * scale} cy={cy - y0 * scale}
              r="6" fill="#374151" stroke="white" strokeWidth="2" />
            <text x={cx + x0 * scale + 10} y={cy - y0 * scale}
              fontSize="10" fill="#374151">展开点</text>

            {/* Test point */}
            <circle cx={cx + point.x * scale} cy={cy - point.y * scale}
              r="8" fill="#84cc16" stroke="white" strokeWidth="2" />

            {/* Connection line */}
            <line x1={cx + x0 * scale} y1={cy - y0 * scale}
              x2={cx + point.x * scale} y2={cy - point.y * scale}
              stroke="#84cc16" strokeWidth="1" strokeDasharray="4 2" />

            <text x={cx + point.x * scale + 10} y={cy - point.y * scale - 5}
              fontSize="10" fill="#84cc16">测试点</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            对于二次函数，2阶展开是精确的
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用</strong>：1阶展开用于梯度下降，2阶展开用于牛顿法。展开点越近，近似越准。
      </div>
    </div>
  );
}
