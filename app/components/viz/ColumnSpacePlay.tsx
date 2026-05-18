'use client';
import { useState } from 'react';

export default function ColumnSpacePlay() {
  const [c1, setC1] = useState(1);
  const [c2, setC2] = useState(0.5);

  // Matrix A has columns a1 = [2, 1], a2 = [1, 2]
  const a1 = { x: 2, y: 1 };
  const a2 = { x: 1, y: 2 };

  // Linear combination: c1*a1 + c2*a2
  const result = {
    x: c1 * a1.x + c2 * a2.x,
    y: c1 * a1.y + c2 * a2.y
  };

  // Check if result is in column space (always true for 2D full rank)
  const inColSpace = true;

  const scale = 40;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 列空间探索</h3>
        <p className="text-sm text-slate-500">Col(A) = span{'{'}a₁, a₂, ...{'}'} — 列向量的所有线性组合</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">线性组合系数</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>c₁ = {c1.toFixed(1)}</span>
                  <span className="text-blue-600">× a₁</span>
                </div>
                <input type="range" min="-2" max="2" step="0.1" value={c1}
                  onChange={(e) => setC1(parseFloat(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>c₂ = {c2.toFixed(1)}</span>
                  <span className="text-emerald-600">× a₂</span>
                </div>
                <input type="range" min="-2" max="2" step="0.1" value={c2}
                  onChange={(e) => setC2(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-700">结果向量 b = c₁a₁ + c₂a₂</div>
            <div className="font-mono text-xl font-bold text-blue-800 mt-1">
              [{result.x.toFixed(2)}, {result.y.toFixed(2)}]ᵀ
            </div>
            <div className="text-xs text-blue-600 mt-1">
              = {c1.toFixed(1)} × [2,1]ᵀ + {c2.toFixed(1)} × [1,2]ᵀ
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">列向量</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 rounded p-2 text-center">
                <div className="text-xs text-blue-500">a₁</div>
                <div className="font-mono font-bold text-blue-700">[2, 1]ᵀ</div>
              </div>
              <div className="bg-emerald-50 rounded p-2 text-center">
                <div className="text-xs text-emerald-500">a₂</div>
                <div className="font-mono font-bold text-emerald-700">[1, 2]ᵀ</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">Ax = b 的可解性</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• b ∈ Col(A) ⟺ Ax = b 有解</div>
              <div>• 解存在 ⟺ b 可表示为列的线性组合</div>
              <div>• 本例: Col(A) = ℝ²（满秩）</div>
            </div>
          </div>

          <div className={`rounded-lg p-3 ${inColSpace ? 'bg-emerald-100' : 'bg-rose-100'}`}>
            <div className={`text-sm font-medium ${inColSpace ? 'text-emerald-700' : 'text-rose-700'}`}>
              {inColSpace ? '✓ b ∈ Col(A)，方程 Ax = b 有解' : '✗ b ∉ Col(A)，方程无解'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCS" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCS)" />

            {/* Column space (entire plane for rank 2) */}
            <rect x="20" y="20" width="260" height="260" fill="#3b82f610" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Column vectors */}
            <line x1={cx} y1={cy}
              x2={toScreen(a1.x, a1.y).x} y2={toScreen(a1.x, a1.y).y}
              stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowCS1)" />
            <text x={toScreen(a1.x, a1.y).x + 8} y={toScreen(a1.x, a1.y).y - 5}
              fontSize="12" fill="#3b82f6" fontWeight="600">a₁</text>

            <line x1={cx} y1={cy}
              x2={toScreen(a2.x, a2.y).x} y2={toScreen(a2.x, a2.y).y}
              stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowCS2)" />
            <text x={toScreen(a2.x, a2.y).x + 8} y={toScreen(a2.x, a2.y).y - 5}
              fontSize="12" fill="#10b981" fontWeight="600">a₂</text>

            {/* Scaled vectors */}
            <line x1={cx} y1={cy}
              x2={toScreen(c1 * a1.x, c1 * a1.y).x} y2={toScreen(c1 * a1.x, c1 * a1.y).y}
              stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" opacity="0.5" />
            <line x1={toScreen(c1 * a1.x, c1 * a1.y).x} y1={toScreen(c1 * a1.x, c1 * a1.y).y}
              x2={toScreen(result.x, result.y).x} y2={toScreen(result.x, result.y).y}
              stroke="#10b981" strokeWidth="2" strokeDasharray="4 2" opacity="0.5" />

            {/* Result vector */}
            <line x1={cx} y1={cy}
              x2={toScreen(result.x, result.y).x} y2={toScreen(result.x, result.y).y}
              stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowCS3)" />
            <circle cx={toScreen(result.x, result.y).x} cy={toScreen(result.x, result.y).y}
              r="6" fill="#ef4444" stroke="white" strokeWidth="2" />
            <text x={toScreen(result.x, result.y).x + 10} y={toScreen(result.x, result.y).y}
              fontSize="12" fill="#ef4444" fontWeight="600">b</text>

            <defs>
              <marker id="arrowCS1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowCS2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowCS3" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#ef4444" />
              </marker>
            </defs>

            <circle cx={cx} cy={cy} r="3" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            淡蓝背景 = Col(A)，调节 c₁, c₂ 生成不同的 b
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心理解</strong>：列空间是矩阵能"到达"的所有向量。Ax = b 有解 ⟺ b 在列空间中。
      </div>
    </div>
  );
}
