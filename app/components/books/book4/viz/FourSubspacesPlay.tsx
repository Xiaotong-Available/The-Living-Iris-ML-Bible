'use client';
import { useState } from 'react';

export default function FourSubspacesPlay() {
  const [activeSpace, setActiveSpace] = useState<'col' | 'row' | 'null' | 'leftnull'>('col');

  // Example matrix A (2x3, rank 2)
  const A = [[1, 2, 3], [2, 4, 6]];
  const m = 2, n = 3, r = 1; // rank = 1 (rows are linearly dependent)

  const spaces = {
    col: {
      name: '列空间 Col(A)',
      dim: r,
      description: 'A 的列向量张成的空间',
      formula: 'Col(A) = span{a₁, a₂, ...}',
      basis: '基: [1, 2]ᵀ',
      color: '#3b82f6',
      complement: 'leftnull'
    },
    leftnull: {
      name: '左零空间 Null(Aᵀ)',
      dim: m - r,
      description: 'Aᵀy = 0 的解空间',
      formula: 'Null(Aᵀ) = {y : Aᵀy = 0}',
      basis: '基: [-2, 1]ᵀ',
      color: '#ef4444',
      complement: 'col'
    },
    row: {
      name: '行空间 Row(A)',
      dim: r,
      description: 'A 的行向量张成的空间',
      formula: 'Row(A) = span{row₁, row₂, ...}',
      basis: '基: [1, 2, 3]',
      color: '#10b981',
      complement: 'null'
    },
    null: {
      name: '零空间 Null(A)',
      dim: n - r,
      description: 'Ax = 0 的解空间',
      formula: 'Null(A) = {x : Ax = 0}',
      basis: '基: [-2, 1, 0]ᵀ, [-3, 0, 1]ᵀ',
      color: '#f59e0b',
      complement: 'row'
    }
  };

  const current = spaces[activeSpace];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 四个基本子空间</h3>
        <p className="text-sm text-slate-500">矩阵的空间结构：Col, Row, Null, Left Null</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择子空间</div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(spaces).map(([key, val]) => (
                <button key={key} onClick={() => setActiveSpace(key as any)}
                  className={`py-2 text-xs rounded-lg font-medium transition`}
                  style={{
                    backgroundColor: activeSpace === key ? val.color : '#f1f5f9',
                    color: activeSpace === key ? 'white' : '#64748b'
                  }}>
                  {val.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">示例矩阵 A (2×3)</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-sm">
                  {A.flat().map((val, i) => (
                    <div key={i} className="w-10 h-8 flex items-center justify-center bg-slate-100 rounded">
                      {val}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              秩 r = {r}，m = {m}，n = {n}
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: current.color + '20', borderLeft: `4px solid ${current.color}` }}>
            <div className="text-lg font-bold" style={{ color: current.color }}>{current.name}</div>
            <div className="text-sm text-slate-600 mt-1">{current.description}</div>
            <div className="font-mono text-xs mt-2 bg-white/50 rounded p-2">{current.formula}</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">维数</div>
              <div className="text-xl font-bold" style={{ color: current.color }}>{current.dim}</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">基</div>
              <div className="text-xs font-mono" style={{ color: current.color }}>{current.basis}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">正交补关系</div>
            <div className="text-xs text-slate-600">
              <span style={{ color: current.color }}>{current.name}</span>
              {' ⊥ '}
              <span style={{ color: spaces[current.complement as keyof typeof spaces].color }}>
                {spaces[current.complement as keyof typeof spaces].name}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">空间结构图</div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridFS" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridFS)" />

            {/* Input space (ℝⁿ) */}
            <g transform="translate(30, 50)">
              <text x="50" y="-10" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="600">输入空间 ℝⁿ</text>
              
              {/* Row space */}
              <rect x="0" y="0" width="100" height="80"
                fill={activeSpace === 'row' ? '#10b98140' : '#10b98120'}
                stroke={activeSpace === 'row' ? '#10b981' : '#10b98180'}
                strokeWidth={activeSpace === 'row' ? 3 : 1} rx="4" />
              <text x="50" y="35" fontSize="10" fill="#10b981" textAnchor="middle" fontWeight="500">Row(A)</text>
              <text x="50" y="50" fontSize="9" fill="#64748b" textAnchor="middle">dim = r</text>

              {/* Null space */}
              <rect x="0" y="90" width="100" height="80"
                fill={activeSpace === 'null' ? '#f59e0b40' : '#f59e0b20'}
                stroke={activeSpace === 'null' ? '#f59e0b' : '#f59e0b80'}
                strokeWidth={activeSpace === 'null' ? 3 : 1} rx="4" />
              <text x="50" y="125" fontSize="10" fill="#f59e0b" textAnchor="middle" fontWeight="500">Null(A)</text>
              <text x="50" y="140" fontSize="9" fill="#64748b" textAnchor="middle">dim = n-r</text>

              {/* Orthogonal symbol */}
              <text x="50" y="85" fontSize="12" fill="#64748b" textAnchor="middle">⊥</text>
            </g>

            {/* Arrow */}
            <line x1="140" y1="130" x2="160" y2="130" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowFS)" />
            <text x="150" y="120" fontSize="10" fill="#64748b" textAnchor="middle">A</text>
            <defs>
              <marker id="arrowFS" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#64748b" />
              </marker>
            </defs>

            {/* Output space (ℝᵐ) */}
            <g transform="translate(170, 50)">
              <text x="50" y="-10" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="600">输出空间 ℝᵐ</text>
              
              {/* Column space */}
              <rect x="0" y="0" width="100" height="80"
                fill={activeSpace === 'col' ? '#3b82f640' : '#3b82f620'}
                stroke={activeSpace === 'col' ? '#3b82f6' : '#3b82f680'}
                strokeWidth={activeSpace === 'col' ? 3 : 1} rx="4" />
              <text x="50" y="35" fontSize="10" fill="#3b82f6" textAnchor="middle" fontWeight="500">Col(A)</text>
              <text x="50" y="50" fontSize="9" fill="#64748b" textAnchor="middle">dim = r</text>

              {/* Left null space */}
              <rect x="0" y="90" width="100" height="80"
                fill={activeSpace === 'leftnull' ? '#ef444440' : '#ef444420'}
                stroke={activeSpace === 'leftnull' ? '#ef4444' : '#ef444480'}
                strokeWidth={activeSpace === 'leftnull' ? 3 : 1} rx="4" />
              <text x="50" y="125" fontSize="10" fill="#ef4444" textAnchor="middle" fontWeight="500">Null(Aᵀ)</text>
              <text x="50" y="140" fontSize="9" fill="#64748b" textAnchor="middle">dim = m-r</text>

              {/* Orthogonal symbol */}
              <text x="50" y="85" fontSize="12" fill="#64748b" textAnchor="middle">⊥</text>
            </g>

            {/* Dimension equations */}
            <text x="80" y="230" fontSize="10" fill="#64748b" textAnchor="middle">r + (n-r) = n</text>
            <text x="220" y="230" fontSize="10" fill="#64748b" textAnchor="middle">r + (m-r) = m</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>关键洞察</strong>：Row(A) 和 Null(A) 正交互补，Col(A) 和 Null(Aᵀ) 正交互补。SVD 给出这四个空间的正交基。
      </div>
    </div>
  );
}
