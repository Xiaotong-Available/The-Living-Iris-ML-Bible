'use client';
import { useState } from 'react';

export default function LinearCombinationPlay() {
  const [c1, setC1] = useState(1);
  const [c2, setC2] = useState(1);

  // Basis vectors
  const e1 = { x: 1, y: 0 };
  const e2 = { x: 0, y: 1 };

  // Result vector
  const result = { x: c1 * e1.x + c2 * e2.x, y: c1 * e1.y + c2 * e2.y };

  const scale = 40;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 线性组合</h3>
        <p className="text-sm text-slate-500">v = c₁e₁ + c₂e₂ — 向量的加权和</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">调节系数</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-blue-600">c₁ = {c1.toFixed(1)}</span>
                  <span className="text-slate-400">× e₁</span>
                </div>
                <input type="range" min="-2" max="3" step="0.1" value={c1}
                  onChange={(e) => setC1(parseFloat(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-emerald-600">c₂ = {c2.toFixed(1)}</span>
                  <span className="text-slate-400">× e₂</span>
                </div>
                <input type="range" min="-2" max="3" step="0.1" value={c2}
                  onChange={(e) => setC2(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>

          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-center">
              <div className="text-sm text-amber-600">线性组合</div>
              <div className="font-mono text-lg font-bold text-amber-700">
                v = {c1.toFixed(1)}·e₁ + {c2.toFixed(1)}·e₂
              </div>
              <div className="font-mono text-sm text-amber-600 mt-1">
                = [{result.x.toFixed(1)}, {result.y.toFixed(1)}]ᵀ
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600">基向量 e₁</div>
              <div className="font-mono font-bold text-blue-700">[1, 0]ᵀ</div>
              <div className="text-xs text-slate-500">水平方向</div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">基向量 e₂</div>
              <div className="font-mono font-bold text-emerald-700">[0, 1]ᵀ</div>
              <div className="text-xs text-slate-500">垂直方向</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">线性组合的意义</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• c₁, c₂ 是<strong>坐标</strong>（在 e₁, e₂ 基下）</div>
              <div>• 任意 2D 向量都是 e₁, e₂ 的线性组合</div>
              <div>• 基向量不同 → 坐标不同</div>
              <div>• 线性组合张成整个平面</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特殊情况</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div className={c1 === 0 && c2 === 0 ? 'text-amber-600 font-bold' : ''}>
                • c₁=c₂=0: 零向量
              </div>
              <div className={c2 === 0 && c1 !== 0 ? 'text-blue-600 font-bold' : ''}>
                • c₂=0: 沿 e₁ 方向
              </div>
              <div className={c1 === 0 && c2 !== 0 ? 'text-emerald-600 font-bold' : ''}>
                • c₁=0: 沿 e₂ 方向
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridLC" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowLC1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowLC2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowLCr" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridLC)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Basis vectors (unit) */}
            <line x1={cx} y1={cy} x2={toScreen(1, 0).x} y2={toScreen(1, 0).y}
              stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
            <line x1={cx} y1={cy} x2={toScreen(0, 1).x} y2={toScreen(0, 1).y}
              stroke="#10b981" strokeWidth="2" strokeDasharray="4 2" />

            {/* Scaled basis vectors */}
            <line x1={cx} y1={cy}
              x2={toScreen(c1, 0).x} y2={toScreen(c1, 0).y}
              stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowLC1)" />
            <line x1={toScreen(c1, 0).x} y1={toScreen(c1, 0).y}
              x2={toScreen(c1, c2).x} y2={toScreen(c1, c2).y}
              stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowLC2)" />

            {/* Result vector */}
            <line x1={cx} y1={cy}
              x2={toScreen(result.x, result.y).x}
              y2={toScreen(result.x, result.y).y}
              stroke="#f59e0b" strokeWidth="4" markerEnd="url(#arrowLCr)" />

            {/* Parallelogram */}
            <path d={`M ${cx} ${cy} L ${toScreen(c1, 0).x} ${toScreen(c1, 0).y} L ${toScreen(c1, c2).x} ${toScreen(c1, c2).y} L ${toScreen(0, c2).x} ${toScreen(0, c2).y} Z`}
              fill="#f59e0b20" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" />

            {/* Labels */}
            <text x={toScreen(c1 / 2, 0).x} y={cy + 20}
              fontSize="10" fill="#3b82f6" textAnchor="middle">c₁e₁</text>
            <text x={toScreen(c1, c2 / 2).x + 15} y={toScreen(c1, c2 / 2).y}
              fontSize="10" fill="#10b981">c₂e₂</text>
            <text x={toScreen(result.x, result.y).x + 10}
              y={toScreen(result.x, result.y).y - 10}
              fontSize="12" fill="#f59e0b" fontWeight="bold">v</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Result point */}
            <circle cx={toScreen(result.x, result.y).x}
              cy={toScreen(result.x, result.y).y}
              r="6" fill="#f59e0b" stroke="white" strokeWidth="2" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            黄色向量 = 蓝色 + 绿色（平行四边形法则）
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心概念</strong>：线性组合是线性代数的基石，投影、变换、方程求解都基于此。
      </div>
    </div>
  );
}
