'use client';
import { useState } from 'react';

export default function LpNormPlay() {
  const [p, setP] = useState(2);
  const [x1, setX1] = useState(3);
  const [x2, setX2] = useState(4);

  // Calculate Lp norm
  const calcNorm = (p: number) => {
    if (p >= 100) {
      return Math.max(Math.abs(x1), Math.abs(x2));
    }
    return Math.pow(Math.pow(Math.abs(x1), p) + Math.pow(Math.abs(x2), p), 1 / p);
  };

  const norm = calcNorm(p);
  const l1 = calcNorm(1);
  const l2 = calcNorm(2);
  const lInf = calcNorm(100);

  // Generate unit ball points
  const generateBallPoints = (p: number, numPoints = 100) => {
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i <= numPoints; i++) {
      const t = (i / numPoints) * 2 * Math.PI;
      const cos = Math.cos(t);
      const sin = Math.sin(t);
      
      if (p >= 100) {
        // L∞: square
        const maxAbs = Math.max(Math.abs(cos), Math.abs(sin));
        points.push({ x: cos / maxAbs, y: sin / maxAbs });
      } else {
        // General Lp
        const r = Math.pow(
          Math.pow(Math.abs(cos), p) + Math.pow(Math.abs(sin), p),
          -1 / p
        );
        points.push({ x: r * cos, y: r * sin });
      }
    }
    return points;
  };

  const ballPoints = generateBallPoints(p);

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const pLabels = [
    { val: 1, label: 'L¹' },
    { val: 1.5, label: '1.5' },
    { val: 2, label: 'L²' },
    { val: 3, label: '3' },
    { val: 4, label: '4' },
    { val: 100, label: 'L∞' },
  ];

  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Lᵖ 范数探索器</h3>
        <p className="text-sm text-slate-500">‖x‖ₚ = (|x₁|ᵖ + |x₂|ᵖ)^(1/p)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择 p 值</div>
            <div className="flex flex-wrap gap-2">
              {pLabels.map((item) => (
                <button key={item.val}
                  onClick={() => setP(item.val)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                    p === item.val
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <input type="range" min="1" max="10" step="0.5" value={Math.min(p, 10)}
                onChange={(e) => setP(parseFloat(e.target.value))}
                className="w-full accent-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">向量分量</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-slate-500 mb-1">x₁ = {x1}</div>
                <input type="range" min="-4" max="4" step="0.5" value={x1}
                  onChange={(e) => setX1(parseFloat(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">x₂ = {x2}</div>
                <input type="range" min="-4" max="4" step="0.5" value={x2}
                  onChange={(e) => setX2(parseFloat(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-center">
              <div className="text-sm text-blue-600">
                ‖x‖_{p === 100 ? '∞' : p} = {p >= 100 ? 'max(|x₁|, |x₂|)' : `(|${x1}|^${p} + |${x2}|^${p})^(1/${p})`}
              </div>
              <div className="text-3xl font-bold text-blue-700 mt-1">
                {norm.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">范数比较</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 text-xs text-slate-500">L∞</span>
                <div className="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
                  <div className="h-full bg-purple-400 rounded-full" style={{ width: `${(lInf / l1) * 100}%` }} />
                </div>
                <span className="w-12 text-xs text-right">{lInf.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 text-xs text-slate-500">L²</span>
                <div className="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full" style={{ width: `${(l2 / l1) * 100}%` }} />
                </div>
                <span className="w-12 text-xs text-right">{l2.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 text-xs text-slate-500">L¹</span>
                <div className="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: '100%' }} />
                </div>
                <span className="w-12 text-xs text-right">{l1.toFixed(2)}</span>
              </div>
            </div>
            <div className="text-xs text-slate-500 mt-2 text-center">
              ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridLP" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridLP)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit ball */}
            <path d={`M ${ballPoints.map((pt, i) => 
              `${i === 0 ? '' : 'L'} ${toScreen(pt.x, pt.y).x} ${toScreen(pt.x, pt.y).y}`
            ).join(' ')} Z`}
              fill="#3b82f620" stroke="#3b82f6" strokeWidth="2" />

            {/* Scaled ball passing through x */}
            <path d={`M ${ballPoints.map((pt, i) => 
              `${i === 0 ? '' : 'L'} ${toScreen(pt.x * norm, pt.y * norm).x} ${toScreen(pt.x * norm, pt.y * norm).y}`
            ).join(' ')} Z`}
              fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" />

            {/* Vector x */}
            <line x1={cx} y1={cy}
              x2={toScreen(x1, x2).x} y2={toScreen(x1, x2).y}
              stroke="#ef4444" strokeWidth="3" />
            <circle cx={toScreen(x1, x2).x} cy={toScreen(x1, x2).y}
              r="6" fill="#ef4444" stroke="white" strokeWidth="2" />
            <text x={toScreen(x1, x2).x + 10} y={toScreen(x1, x2).y - 5}
              fontSize="12" fill="#ef4444" fontWeight="bold">x</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Labels */}
            <text x="270" y={cy - 5} fontSize="10" fill="#64748b">x₁</text>
            <text x={cx + 5} y="30" fontSize="10" fill="#64748b">x₂</text>

            {/* p value display */}
            <text x="20" y="25" fontSize="14" fill="#3b82f6" fontWeight="bold">
              p = {p >= 100 ? '∞' : p}
            </text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            蓝色 = 单位球, 橙色虚线 = 范数等高线经过 x
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何意义</strong>：p 越大，单位球越"方"；p=1 是菱形，p=2 是圆，p=∞ 是正方形。
      </div>
    </div>
  );
}
