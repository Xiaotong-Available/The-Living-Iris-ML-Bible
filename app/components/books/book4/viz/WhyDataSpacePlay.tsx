'use client';
import { useState } from 'react';

export default function WhyDataSpacePlay() {
  const [view, setView] = useState<'row' | 'column'>('row');
  const [showSubspaces, setShowSubspaces] = useState(false);

  // Data matrix (3 samples × 2 features)
  const matrix = [
    [2, 1],
    [4, 2],
    [1, 3]
  ];

  const scale = 30;
  const cx = 150, cy = 150;

  // Row vectors (samples in feature space)
  const rowVectors = matrix.map(row => ({ x: row[0], y: row[1] }));
  
  // Column vectors (features in sample space) - transposed view
  const colVectors = [
    { x: matrix[0][0], y: matrix[1][0], z: matrix[2][0] }, // feature 1
    { x: matrix[0][1], y: matrix[1][1], z: matrix[2][1] }  // feature 2
  ];

  // Colors
  const rowColors = ['#3b82f6', '#10b981', '#f59e0b'];
  const colColors = ['#ef4444', '#8b5cf6'];

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-indigo-500/20 rounded-full text-indigo-300 text-sm mb-2">
          🎮 数据的两种视角
        </div>
        <h3 className="text-xl font-bold">行向量 vs 列向量：同一矩阵，不同故事</h3>
      </div>

      {/* View toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setView('row')}
          className={`px-4 py-2 rounded-lg font-medium transition ${view === 'row' ? 'bg-blue-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📊 行向量视角
        </button>
        <button onClick={() => setView('column')}
          className={`px-4 py-2 rounded-lg font-medium transition ${view === 'column' ? 'bg-purple-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📈 列向量视角
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Matrix display */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 rounded-xl p-4">
            <div className="text-center mb-3 text-slate-300">数据矩阵 X (3×2)</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-500 px-4 py-2">
                {matrix.map((row, i) => (
                  <div key={i} className="flex gap-4 font-mono">
                    {row.map((val, j) => (
                      <span key={j} 
                        className={`w-8 text-center ${view === 'row' ? rowColors[i].replace('#', 'text-[') + ']' : colColors[j].replace('#', 'text-[') + ']'}`}
                        style={{ color: view === 'row' ? rowColors[i] : colColors[j] }}>
                        {val}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center mt-3 text-sm text-slate-400">
              {view === 'row' 
                ? '每行 = 一个样本（在特征空间中）' 
                : '每列 = 一个特征（在样本空间中）'}
            </div>
          </div>

          {/* Gram matrices */}
          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-xl p-3 ${view === 'row' ? 'bg-blue-500/20 ring-2 ring-blue-500' : 'bg-slate-700/50'}`}>
              <div className="text-xs text-slate-400 mb-1">Gram 矩阵 XᵀX</div>
              <div className="text-sm font-mono text-center">
                <div className="text-blue-400">[样本间相似度]</div>
                <div className="text-xs text-slate-500">协方差结构</div>
              </div>
            </div>
            <div className={`rounded-xl p-3 ${view === 'column' ? 'bg-purple-500/20 ring-2 ring-purple-500' : 'bg-slate-700/50'}`}>
              <div className="text-xs text-slate-400 mb-1">Gram 矩阵 XXᵀ</div>
              <div className="text-sm font-mono text-center">
                <div className="text-purple-400">[特征间相似度]</div>
                <div className="text-xs text-slate-500">内积矩阵</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 300" className="w-full">
            {/* Background */}
            <rect x="0" y="0" width="300" height="300" fill="#1e293b" rx="8" />
            
            {/* Grid */}
            {[-4,-2,0,2,4].map(i => (
              <g key={i}>
                <line x1={cx + i * scale} y1="30" x2={cx + i * scale} y2="270" 
                  stroke="#334155" strokeWidth="0.5" />
                <line x1="30" y1={cy - i * scale} x2="270" y2={cy - i * scale} 
                  stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}

            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#475569" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#475569" strokeWidth="1" />

            {view === 'row' ? (
              <>
                {/* Row vectors as points in feature space */}
                {rowVectors.map((v, i) => (
                  <g key={i}>
                    {/* Vector arrow from origin */}
                    <line x1={cx} y1={cy} 
                      x2={cx + v.x * scale} y2={cy - v.y * scale}
                      stroke={rowColors[i]} strokeWidth="2" 
                      markerEnd={`url(#arrow${i})`} />
                    {/* Point */}
                    <circle cx={cx + v.x * scale} cy={cy - v.y * scale}
                      r="8" fill={rowColors[i]} stroke="white" strokeWidth="2" />
                    <text x={cx + v.x * scale + 10} y={cy - v.y * scale}
                      fontSize="10" fill={rowColors[i]}>样本{i + 1}</text>
                  </g>
                ))}
                
                {/* Row space span */}
                {showSubspaces && (
                  <polygon 
                    points={rowVectors.map(v => `${cx + v.x * scale},${cy - v.y * scale}`).join(' ')}
                    fill="#3b82f620" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4" />
                )}

                <text x="150" y="25" fontSize="11" fill="#3b82f6" textAnchor="middle">
                  特征空间 ℝ²（每个点是一个样本）
                </text>
              </>
            ) : (
              <>
                {/* Column vectors in 2D projection of sample space */}
                {colVectors.map((v, i) => (
                  <g key={i}>
                    <line x1={cx} y1={cy} 
                      x2={cx + v.x * scale} y2={cy - v.y * scale}
                      stroke={colColors[i]} strokeWidth="3" 
                      markerEnd={`url(#arrowC${i})`} />
                    <text x={cx + v.x * scale + 10} y={cy - v.y * scale}
                      fontSize="10" fill={colColors[i]}>特征{i + 1}</text>
                  </g>
                ))}

                <text x="150" y="25" fontSize="11" fill="#8b5cf6" textAnchor="middle">
                  样本空间投影（每个箭头是一个特征）
                </text>
              </>
            )}

            <defs>
              {rowColors.map((c, i) => (
                <marker key={i} id={`arrow${i}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill={c} />
                </marker>
              ))}
              {colColors.map((c, i) => (
                <marker key={i} id={`arrowC${i}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill={c} />
                </marker>
              ))}
            </defs>

            {/* Axis labels */}
            <text x="265" y={cy - 5} fontSize="10" fill="#64748b">
              {view === 'row' ? '特征1' : '样本1'}
            </text>
            <text x={cx + 5} y="35" fontSize="10" fill="#64748b">
              {view === 'row' ? '特征2' : '样本2'}
            </text>
          </svg>
        </div>
      </div>

      {/* Insight */}
      <div className="mt-6 bg-indigo-500/20 border border-indigo-500/30 rounded-xl p-4">
        <div className="font-bold text-indigo-300 mb-2">💡 核心洞察</div>
        <p className="text-sm text-slate-300">
          {view === 'row' 
            ? '**行向量视角**：每个样本是特征空间中的一个点。n个样本 = n个点在 ℝᵈ 中。协方差矩阵 XᵀX/(n-1) 描述特征间关系。'
            : '**列向量视角**：每个特征是样本空间中的一个向量。d个特征 = d个向量在 ℝⁿ 中。Gram矩阵 XXᵀ 描述样本间相似度。'}
        </p>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="bg-blue-500/20 rounded-xl p-3 text-center">
          <div className="text-lg mb-1">📊</div>
          <div className="font-bold text-blue-300 text-sm">行空间</div>
          <div className="text-xs text-slate-400">Row(X)</div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-lg mb-1">📈</div>
          <div className="font-bold text-purple-300 text-sm">列空间</div>
          <div className="text-xs text-slate-400">Col(X)</div>
        </div>
        <div className="bg-slate-500/20 rounded-xl p-3 text-center">
          <div className="text-lg mb-1">🔇</div>
          <div className="font-bold text-slate-300 text-sm">零空间</div>
          <div className="text-xs text-slate-400">Null(X)</div>
        </div>
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-lg mb-1">🔈</div>
          <div className="font-bold text-amber-300 text-sm">左零空间</div>
          <div className="text-xs text-slate-400">Null(Xᵀ)</div>
        </div>
      </div>
    </div>
  );
}
