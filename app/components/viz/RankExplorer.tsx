'use client';
import { useState } from 'react';

export default function RankExplorer() {
  const [matrix, setMatrix] = useState([
    [1, 2, 3],
    [2, 4, 6],
    [1, 1, 1]
  ]);

  const rows = matrix.length;
  const cols = matrix[0].length;

  // Calculate rank using row echelon form (simplified)
  const calculateRank = () => {
    // Create a copy
    const m = matrix.map(row => [...row]);
    let rank = 0;
    let pivotCol = 0;

    for (let row = 0; row < rows && pivotCol < cols; row++) {
      // Find pivot
      let maxRow = row;
      for (let i = row + 1; i < rows; i++) {
        if (Math.abs(m[i][pivotCol]) > Math.abs(m[maxRow][pivotCol])) {
          maxRow = i;
        }
      }

      if (Math.abs(m[maxRow][pivotCol]) < 0.0001) {
        pivotCol++;
        row--;
        continue;
      }

      // Swap rows
      [m[row], m[maxRow]] = [m[maxRow], m[row]];
      rank++;

      // Eliminate below
      for (let i = row + 1; i < rows; i++) {
        const factor = m[i][pivotCol] / m[row][pivotCol];
        for (let j = pivotCol; j < cols; j++) {
          m[i][j] -= factor * m[row][j];
        }
      }
      pivotCol++;
    }

    return { rank, reduced: m };
  };

  const { rank, reduced } = calculateRank();

  const updateCell = (i: number, j: number, value: number) => {
    const newMatrix = matrix.map((row, ri) =>
      row.map((cell, ci) => (ri === i && ci === j ? value : cell))
    );
    setMatrix(newMatrix);
  };

  const cellSize = 50;

  // Check column dependence
  const col1 = matrix.map(row => row[0]);
  const col2 = matrix.map(row => row[1]);
  const col3 = matrix.map(row => row[2]);

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵秩探索器</h3>
        <p className="text-sm text-slate-500">修改矩阵元素，观察秩如何变化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Matrix input */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">输入矩阵 A（点击修改）</div>
            <div className="flex justify-center">
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-1">
                {matrix.map((row, i) => (
                  <div key={i} className="flex">
                    {row.map((val, j) => (
                      <input
                        key={j}
                        type="number"
                        value={val}
                        onChange={(e) => updateCell(i, j, parseFloat(e.target.value) || 0)}
                        className="text-center font-semibold border-none focus:outline-none focus:ring-2 rounded m-0.5"
                        style={{ 
                          width: cellSize, 
                          height: cellSize, 
                          backgroundColor: j === 0 ? '#fef3c7' : j === 1 ? '#dbeafe' : '#dcfce7',
                          fontSize: '16px'
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              列向量用不同颜色标记
            </div>
          </div>

          {/* Quick presets */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">快速预设</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setMatrix([[1, 0, 0], [0, 1, 0], [0, 0, 1]])}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                满秩 (I₃)
              </button>
              <button onClick={() => setMatrix([[1, 2, 3], [2, 4, 6], [1, 1, 1]])}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                秩=2 (行2=2×行1)
              </button>
              <button onClick={() => setMatrix([[1, 2, 3], [2, 4, 6], [3, 6, 9]])}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                秩=1 (全成比例)
              </button>
              <button onClick={() => setMatrix([[0, 0, 0], [0, 0, 0], [0, 0, 0]])}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                零矩阵
              </button>
            </div>
          </div>

          {/* Rank result */}
          <div className="bg-gradient-to-r from-cyan-400 to-sky-400 rounded-lg p-5 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">矩阵的秩</span>
              <span className="text-4xl font-bold">{rank}</span>
            </div>
            <div className="text-sm opacity-90">
              {rank === Math.min(rows, cols) ? '✅ 满秩' : `⚠️ 秩亏损 (最大可能 ${Math.min(rows, cols)})`}
            </div>
            <div className="mt-2 text-xs opacity-75">
              • 列空间维度 = {rank}<br />
              • 零空间维度 = {cols - rank}<br />
              • {rank === cols ? '列向量线性无关' : '列向量线性相关'}
            </div>
          </div>
        </div>

        {/* Column vectors visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm font-medium text-slate-700 mb-3 text-center">列向量可视化（前两维投影）</div>
          <svg viewBox="0 0 300 260" className="w-full">
            <defs>
              <pattern id="gridRank" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowY" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
              <marker id="arrowB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
            </defs>
            <rect width="300" height="260" fill="url(#gridRank)" />

            {/* Axes */}
            <line x1="20" y1="130" x2="280" y2="130" stroke="#94a3b8" strokeWidth="1" />
            <line x1="150" y1="20" x2="150" y2="240" stroke="#94a3b8" strokeWidth="1" />

            {/* Column vectors (using first two components) */}
            {[[col1, '#f59e0b', 'arrowY'], [col2, '#3b82f6', 'arrowB'], [col3, '#10b981', 'arrowG']].map(([col, color, marker], idx) => {
              const c = col as number[];
              const x2 = 150 + c[0] * 25;
              const y2 = 130 - c[1] * 25;
              return (
                <g key={idx}>
                  <line x1="150" y1="130" x2={x2} y2={y2}
                    stroke={color as string} strokeWidth="3" markerEnd={`url(#${marker})`} />
                  <text x={x2 + 8} y={y2 - 5} fontSize="12" fill={color as string} fontWeight="600">
                    c{idx + 1}
                  </text>
                </g>
              );
            })}

            {/* Origin */}
            <circle cx="150" cy="130" r="4" fill="#374151" />

            {/* Legend */}
            <g transform="translate(200, 200)">
              <rect width="90" height="55" fill="white" fillOpacity="0.9" rx="5" stroke="#e2e8f0" />
              <circle cx="15" cy="15" r="5" fill="#f59e0b" />
              <text x="25" y="18" fontSize="10" fill="#78716c">列1</text>
              <circle cx="15" cy="30" r="5" fill="#3b82f6" />
              <text x="25" y="33" fontSize="10" fill="#78716c">列2</text>
              <circle cx="15" cy="45" r="5" fill="#10b981" />
              <text x="25" y="48" fontSize="10" fill="#78716c">列3</text>
            </g>
          </svg>
          <div className="text-xs text-slate-500 text-center mt-2">
            秩 = 线性无关的列向量个数
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 秩的意义</strong>：秩是矩阵的"有效维度"，等于列空间（或行空间）的维度。
        满秩矩阵的列向量线性无关，秩亏损意味着存在冗余。
      </div>
    </div>
  );
}
