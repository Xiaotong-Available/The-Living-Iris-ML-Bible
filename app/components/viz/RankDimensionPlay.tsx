'use client';
import { useState } from 'react';

export default function RankDimensionPlay() {
  const [rank, setRank] = useState(2);

  // Matrix dimensions
  const m = 4, n = 5;

  // Dimension calculations based on rank
  const dimColSpace = rank;
  const dimLeftNull = m - rank;
  const dimRowSpace = rank;
  const dimNullSpace = n - rank;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 秩与维数定理</h3>
        <p className="text-sm text-slate-500">秩决定四个空间的维数</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵 A ∈ ℝᵐˣⁿ</div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-slate-50 rounded p-2">
                <div className="text-xs text-slate-500">行数 m</div>
                <div className="text-2xl font-bold text-slate-700">{m}</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-xs text-slate-500">列数 n</div>
                <div className="text-2xl font-bold text-slate-700">{n}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              秩 r = {rank}
            </div>
            <input type="range" min="0" max={Math.min(m, n)} step="1" value={rank}
              onChange={(e) => setRank(parseInt(e.target.value))}
              className="w-full accent-cyan-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0</span>
              <span>max = min(m,n) = {Math.min(m, n)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600">dim Col(A)</div>
              <div className="text-2xl font-bold text-blue-700">{dimColSpace}</div>
              <div className="text-xs text-slate-500">= r</div>
            </div>
            <div className="bg-rose-50 rounded-lg p-3">
              <div className="text-xs text-rose-600">dim Null(Aᵀ)</div>
              <div className="text-2xl font-bold text-rose-700">{dimLeftNull}</div>
              <div className="text-xs text-slate-500">= m - r</div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">dim Row(A)</div>
              <div className="text-2xl font-bold text-emerald-700">{dimRowSpace}</div>
              <div className="text-xs text-slate-500">= r</div>
            </div>
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-xs text-amber-600">dim Null(A)</div>
              <div className="text-2xl font-bold text-amber-700">{dimNullSpace}</div>
              <div className="text-xs text-slate-500">= n - r</div>
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-700 mb-2">维数定理验证</div>
            <div className="space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span>dim Col + dim Null(Aᵀ)</span>
                <span className="text-cyan-700">{dimColSpace} + {dimLeftNull} = {m} = m ✓</span>
              </div>
              <div className="flex justify-between">
                <span>dim Row + dim Null(A)</span>
                <span className="text-cyan-700">{dimRowSpace} + {dimNullSpace} = {n} = n ✓</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特殊情况</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div className={rank === Math.min(m, n) ? 'text-emerald-600 font-bold' : ''}>
                • r = min(m,n): 满秩
              </div>
              <div className={rank === m && m < n ? 'text-blue-600 font-bold' : ''}>
                • r = m {'<'} n: 行满秩，有无穷多解
              </div>
              <div className={rank === n && n < m ? 'text-purple-600 font-bold' : ''}>
                • r = n {'<'} m: 列满秩，最多一解
              </div>
              <div className={rank === 0 ? 'text-slate-600 font-bold' : ''}>
                • r = 0: 零矩阵
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">维数可视化</div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridRD" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridRD)" />

            {/* Input space ℝⁿ */}
            <g transform="translate(30, 40)">
              <text x="50" y="-10" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="600">ℝⁿ (n={n})</text>
              
              {/* Row space bar */}
              <rect x="0" y="0" width={100 * dimRowSpace / n} height="40"
                fill="#10b981" rx="4" />
              <text x={100 * dimRowSpace / n / 2} y="25" fontSize="10" fill="white" textAnchor="middle">
                Row: {dimRowSpace}
              </text>

              {/* Null space bar */}
              <rect x={100 * dimRowSpace / n} y="0" width={100 * dimNullSpace / n} height="40"
                fill="#f59e0b" rx="4" />
              {dimNullSpace > 0 && (
                <text x={100 * dimRowSpace / n + 100 * dimNullSpace / n / 2} y="25" 
                  fontSize="10" fill="white" textAnchor="middle">
                  Null: {dimNullSpace}
                </text>
              )}

              <text x="50" y="55" fontSize="9" fill="#64748b" textAnchor="middle">
                Row ⊥ Null
              </text>
            </g>

            {/* Arrow */}
            <line x1="140" y1="100" x2="160" y2="100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowRD)" />
            <text x="150" y="90" fontSize="10" fill="#64748b" textAnchor="middle">A</text>
            <defs>
              <marker id="arrowRD" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#64748b" />
              </marker>
            </defs>

            {/* Output space ℝᵐ */}
            <g transform="translate(170, 40)">
              <text x="50" y="-10" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="600">ℝᵐ (m={m})</text>
              
              {/* Column space bar */}
              <rect x="0" y="0" width={100 * dimColSpace / m} height="40"
                fill="#3b82f6" rx="4" />
              <text x={100 * dimColSpace / m / 2} y="25" fontSize="10" fill="white" textAnchor="middle">
                Col: {dimColSpace}
              </text>

              {/* Left null space bar */}
              <rect x={100 * dimColSpace / m} y="0" width={100 * dimLeftNull / m} height="40"
                fill="#ef4444" rx="4" />
              {dimLeftNull > 0 && (
                <text x={100 * dimColSpace / m + 100 * dimLeftNull / m / 2} y="25" 
                  fontSize="10" fill="white" textAnchor="middle">
                  L.Null: {dimLeftNull}
                </text>
              )}

              <text x="50" y="55" fontSize="9" fill="#64748b" textAnchor="middle">
                Col ⊥ Null(Aᵀ)
              </text>
            </g>

            {/* Rank indicator */}
            <g transform="translate(80, 140)">
              <rect x="0" y="0" width="140" height="80" fill="#f0fdfa" stroke="#14b8a6" strokeWidth="1" rx="8" />
              <text x="70" y="25" fontSize="14" fill="#0d9488" textAnchor="middle" fontWeight="bold">
                秩 r = {rank}
              </text>
              <text x="70" y="45" fontSize="10" fill="#64748b" textAnchor="middle">
                dim(Row) = dim(Col) = r
              </text>
              <text x="70" y="65" fontSize="10" fill="#64748b" textAnchor="middle">
                核心：秩决定一切
              </text>
            </g>

            {/* Summary equations */}
            <g transform="translate(30, 240)">
              <text x="120" y="0" fontSize="11" fill="#64748b" textAnchor="middle">
                r + (n-r) = n
              </text>
              <text x="120" y="20" fontSize="11" fill="#64748b" textAnchor="middle">
                r + (m-r) = m
              </text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心定理</strong>：秩 r 唯一决定四个空间的维数。Row 和 Col 维数相同（都是 r），它们的正交补维数互补。
      </div>
    </div>
  );
}
