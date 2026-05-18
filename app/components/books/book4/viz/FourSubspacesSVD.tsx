'use client';
import { useState } from 'react';

export default function FourSubspacesSVD() {
  const [rank, setRank] = useState(2);

  // m x n matrix with rank r
  const m = 3, n = 4;
  
  // Dimensions based on rank-nullity theorem
  const colSpace = rank;        // dim(Col(A)) = r
  const rowSpace = rank;        // dim(Row(A)) = r
  const nullSpace = n - rank;   // dim(Null(A)) = n - r
  const leftNull = m - rank;    // dim(Null(A^T)) = m - r

  const subspaces = [
    { name: '列空间', dim: colSpace, space: `ℝ^${m}`, color: '#ef4444', desc: 'Col(A) = U的前r列' },
    { name: '行空间', dim: rowSpace, space: `ℝ^${n}`, color: '#3b82f6', desc: 'Row(A) = V的前r列' },
    { name: '零空间', dim: nullSpace, space: `ℝ^${n}`, color: '#10b981', desc: 'Null(A) = V的后n-r列' },
    { name: '左零空间', dim: leftNull, space: `ℝ^${m}`, color: '#f59e0b', desc: 'Null(Aᵀ) = U的后m-r列' }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 SVD 与四个基本子空间</h3>
        <p className="text-sm text-slate-500">SVD 揭示矩阵的完整结构</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">
              矩阵 A: {m}×{n}，秩 r = {rank}
            </div>
            <input type="range" min="1" max={Math.min(m, n)} value={rank}
              onChange={(e) => setRank(parseInt(e.target.value))}
              className="w-full accent-slate-500" />
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">四个基本子空间</div>
            <div className="space-y-2">
              {subspaces.map((s, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded"
                  style={{ backgroundColor: s.color + '15' }}>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                  <div className="flex-1">
                    <div className="text-sm font-medium" style={{ color: s.color }}>{s.name}</div>
                    <div className="text-xs text-slate-500">{s.desc}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold" style={{ color: s.color }}>{s.dim}</div>
                    <div className="text-xs text-slate-400">⊂ {s.space}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">秩-零度定理</div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="bg-slate-50 rounded p-2">
                Col + LeftNull = {colSpace} + {leftNull} = {m}
              </div>
              <div className="bg-slate-50 rounded p-2">
                Row + Null = {rowSpace} + {nullSpace} = {n}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">子空间关系图</div>
          <svg viewBox="0 0 280 200" className="w-full">
            {/* Domain R^n */}
            <rect x="10" y="20" width="120" height="160" rx="10" fill="#f1f5f9" stroke="#94a3b8" />
            <text x="70" y="15" fontSize="11" fill="#64748b" textAnchor="middle">定义域 ℝ^{n}</text>
            
            {/* Row space */}
            <rect x="20" y="30" width="100" height={60 * rank / Math.min(m,n)} rx="5" fill="#3b82f620" stroke="#3b82f6" strokeWidth="2" />
            <text x="70" y={45 + 30 * rank / Math.min(m,n)} fontSize="10" fill="#3b82f6" textAnchor="middle">Row(A)</text>
            
            {/* Null space */}
            <rect x="20" y={100} width="100" height={60 * nullSpace / n} rx="5" fill="#10b98120" stroke="#10b981" strokeWidth="2" />
            {nullSpace > 0 && <text x="70" y={115 + 30 * nullSpace / n} fontSize="10" fill="#10b981" textAnchor="middle">Null(A)</text>}

            {/* Codomain R^m */}
            <rect x="150" y="20" width="120" height="160" rx="10" fill="#f1f5f9" stroke="#94a3b8" />
            <text x="210" y="15" fontSize="11" fill="#64748b" textAnchor="middle">值域 ℝ^{m}</text>
            
            {/* Col space */}
            <rect x="160" y="30" width="100" height={60 * rank / Math.min(m,n)} rx="5" fill="#ef444420" stroke="#ef4444" strokeWidth="2" />
            <text x="210" y={45 + 30 * rank / Math.min(m,n)} fontSize="10" fill="#ef4444" textAnchor="middle">Col(A)</text>
            
            {/* Left null space */}
            <rect x="160" y={100} width="100" height={60 * leftNull / m} rx="5" fill="#f59e0b20" stroke="#f59e0b" strokeWidth="2" />
            {leftNull > 0 && <text x="210" y={115 + 30 * leftNull / m} fontSize="10" fill="#f59e0b" textAnchor="middle">Null(Aᵀ)</text>}

            {/* Arrow A */}
            <path d="M 125 80 L 145 80" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowFS)" />
            <text x="135" y="73" fontSize="10" fill="#64748b" textAnchor="middle">A</text>
            
            <defs>
              <marker id="arrowFS" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#64748b" />
              </marker>
            </defs>

            {/* Orthogonality */}
            <text x="70" y="195" fontSize="9" fill="#64748b" textAnchor="middle">Row ⊥ Null</text>
            <text x="210" y="195" fontSize="9" fill="#64748b" textAnchor="middle">Col ⊥ LeftNull</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>SVD 揭示</strong>：U 的列给出 Col(A) 和 Null(Aᵀ) 的正交基，V 的列给出 Row(A) 和 Null(A) 的正交基。
      </div>
    </div>
  );
}
