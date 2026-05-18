'use client';
import { useState } from 'react';

export default function FourSubspacesViz() {
  const [matrix, setMatrix] = useState<'full' | 'rank1' | 'rank2'>('rank2');

  const matrices: Record<string, { A: number[][], desc: string }> = {
    full: {
      A: [[1, 0], [0, 1], [0, 0]],
      desc: '满列秩 (3×2, rank=2)'
    },
    rank2: {
      A: [[1, 2], [2, 4], [1, 1]],
      desc: '秩亏损 (3×2, rank=2)'
    },
    rank1: {
      A: [[1, 2], [2, 4], [3, 6]],
      desc: '秩=1 (3×2, rank=1)'
    }
  };

  const { A, desc } = matrices[matrix];
  const m = A.length; // 3
  const n = A[0].length; // 2

  // Calculate rank (simplified)
  const rank = matrix === 'rank1' ? 1 : 2;

  // Dimensions of four subspaces
  const colSpaceDim = rank;
  const rowSpaceDim = rank;
  const nullSpaceDim = n - rank;
  const leftNullDim = m - rank;

  const subspaces = [
    {
      name: '列空间 C(A)',
      dim: colSpaceDim,
      space: `ℝ${m}`,
      color: '#3b82f6',
      bgColor: '#dbeafe',
      desc: 'A的列向量张成'
    },
    {
      name: '行空间 C(Aᵀ)',
      dim: rowSpaceDim,
      space: `ℝ${n}`,
      color: '#10b981',
      bgColor: '#dcfce7',
      desc: 'A的行向量张成'
    },
    {
      name: '零空间 N(A)',
      dim: nullSpaceDim,
      space: `ℝ${n}`,
      color: '#f59e0b',
      bgColor: '#fef3c7',
      desc: 'Ax=0 的解集'
    },
    {
      name: '左零空间 N(Aᵀ)',
      dim: leftNullDim,
      space: `ℝ${m}`,
      color: '#ef4444',
      bgColor: '#fee2e2',
      desc: 'Aᵀy=0 的解集'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 to-zinc-100 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 四个基本子空间可视化</h3>
        <p className="text-sm text-slate-500">选择不同秩的矩阵，观察四个子空间的维度变化</p>
      </div>

      {/* Matrix selector */}
      <div className="flex justify-center gap-3 mb-6">
        {Object.entries(matrices).map(([key, { desc }]) => (
          <button key={key}
            onClick={() => setMatrix(key as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              matrix === key ? 'bg-slate-700 text-white' : 'bg-white text-slate-600 hover:bg-slate-50 shadow-sm'
            }`}>
            {desc}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Matrix display */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm font-medium text-slate-700 mb-3 text-center">矩阵 A ({m}×{n})</div>
          <div className="flex justify-center">
            <div className="inline-block border-l-2 border-r-2 border-slate-600 px-1">
              {A.map((row, i) => (
                <div key={i} className="flex">
                  {row.map((val, j) => (
                    <div key={j}
                      className="w-12 h-10 flex items-center justify-center font-semibold text-slate-700 bg-slate-50 m-0.5 rounded">
                      {val}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-3">
            <span className="inline-block bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
              rank(A) = {rank}
            </span>
          </div>
        </div>

        {/* Four subspaces */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-3">
          {subspaces.map((sub, idx) => (
            <div key={idx} className="rounded-lg p-4" style={{ backgroundColor: sub.bgColor }}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold" style={{ color: sub.color }}>{sub.name}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white" style={{ color: sub.color }}>
                  {sub.space}
                </span>
              </div>
              <div className="text-3xl font-bold mb-1" style={{ color: sub.color }}>
                dim = {sub.dim}
              </div>
              <div className="text-xs" style={{ color: sub.color, opacity: 0.8 }}>{sub.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Dimension relationships */}
      <div className="mt-6 bg-white rounded-lg p-4 shadow-sm">
        <div className="text-sm font-medium text-slate-700 mb-3">📐 维度关系定理</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="font-mono text-blue-700">
              dim(C(A)) + dim(N(Aᵀ)) = m
            </div>
            <div className="text-xs text-blue-600 mt-1">
              {colSpaceDim} + {leftNullDim} = {m} ✓
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <div className="font-mono text-green-700">
              dim(C(Aᵀ)) + dim(N(A)) = n
            </div>
            <div className="text-xs text-green-600 mt-1">
              {rowSpaceDim} + {nullSpaceDim} = {n} ✓
            </div>
          </div>
        </div>
      </div>

      {/* Orthogonality diagram */}
      <div className="mt-4 bg-white rounded-lg p-4 shadow-sm">
        <div className="text-sm font-medium text-slate-700 mb-3">⊥ 正交关系</div>
        <div className="flex justify-center items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded flex items-center justify-center text-white text-xs font-bold bg-blue-500">C(A)</div>
            <span className="text-lg">⊥</span>
            <div className="w-8 h-8 rounded flex items-center justify-center text-white text-xs font-bold bg-red-500">N(Aᵀ)</div>
            <span className="text-xs text-slate-500 ml-2">在 ℝ{m} 中</span>
          </div>
          <div className="text-slate-300">|</div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded flex items-center justify-center text-white text-xs font-bold bg-green-500">C(Aᵀ)</div>
            <span className="text-lg">⊥</span>
            <div className="w-8 h-8 rounded flex items-center justify-center text-white text-xs font-bold bg-amber-500">N(A)</div>
            <span className="text-xs text-slate-500 ml-2">在 ℝ{n} 中</span>
          </div>
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-600 text-center">
        <strong>💡 理解</strong>：每个矩阵定义了四个子空间，它们的维度由秩决定，并且满足正交互补关系。
      </div>
    </div>
  );
}
