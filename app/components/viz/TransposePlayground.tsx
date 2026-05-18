'use client';
import { useState } from 'react';

export default function TransposePlayground() {
  const [rows, setRows] = useState(2);
  const [cols, setCols] = useState(3);
  const [showAnimation, setShowAnimation] = useState(false);

  const matrix = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => i * cols + j + 1)
  );

  const transposed = Array.from({ length: cols }, (_, i) =>
    Array.from({ length: rows }, (_, j) => matrix[j][i])
  );

  const cellSize = 45;
  const colors = ['#fef3c7', '#dbeafe', '#dcfce7', '#fce7f3', '#e0e7ff'];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 转置可视化器</h3>
        <p className="text-sm text-slate-500">调整矩阵大小，观察行列如何互换</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">原矩阵大小</div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-500">行数 = {rows}</label>
                <input type="range" min="1" max="4" value={rows}
                  onChange={(e) => setRows(parseInt(e.target.value))}
                  className="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-purple-500" />
              </div>
              <div>
                <label className="text-xs text-slate-500">列数 = {cols}</label>
                <input type="range" min="1" max="4" value={cols}
                  onChange={(e) => setCols(parseInt(e.target.value))}
                  className="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-purple-500" />
              </div>
            </div>
          </div>

          {/* Size comparison */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex justify-around text-center">
              <div>
                <div className="text-xs text-slate-500 mb-1">原矩阵 A</div>
                <div className="text-lg font-bold text-purple-600">{rows} × {cols}</div>
              </div>
              <div className="flex items-center text-2xl text-slate-300">→</div>
              <div>
                <div className="text-xs text-slate-500 mb-1">转置 Aᵀ</div>
                <div className="text-lg font-bold text-pink-600">{cols} × {rows}</div>
              </div>
            </div>
          </div>

          {/* Animation toggle */}
          <button
            onClick={() => setShowAnimation(!showAnimation)}
            className={`w-full py-3 rounded-lg font-medium transition ${
              showAnimation ? 'bg-pink-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-50 shadow-sm'
            }`}>
            {showAnimation ? '🔄 显示颜色对应' : '👁 显示颜色对应'}
          </button>

          {/* Key insight */}
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-700 mb-2">📐 转置规则</div>
            <div className="text-xs text-purple-600 space-y-1">
              <div>• (Aᵀ)<sub>ij</sub> = A<sub>ji</sub></div>
              <div>• 第 i 行 → 第 i 列</div>
              <div>• 形状从 m×n 变为 n×m</div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-6">
            {/* Original matrix */}
            <div className="text-center">
              <div className="text-sm text-slate-500 mb-2">原矩阵 A</div>
              <svg width={cols * cellSize + 20} height={rows * cellSize + 20}>
                <path d={`M 10 5 L 0 5 L 0 ${rows * cellSize + 15} L 10 ${rows * cellSize + 15}`}
                  fill="none" stroke="#374151" strokeWidth="2" />
                {matrix.map((row, i) =>
                  row.map((val, j) => (
                    <g key={`a-${i}-${j}`}>
                      <rect x={10 + j * cellSize} y={10 + i * cellSize}
                        width={cellSize - 4} height={cellSize - 4}
                        fill={showAnimation ? colors[i % colors.length] : '#f8fafc'}
                        stroke={showAnimation ? colors[i % colors.length].replace('c7', '00').replace('fe', 'd0') : '#e2e8f0'}
                        strokeWidth="2" rx="4" />
                      <text x={10 + j * cellSize + cellSize / 2 - 2} y={10 + i * cellSize + cellSize / 2 + 5}
                        fontSize="13" fill="#374151" textAnchor="middle" fontWeight="600">
                        {val}
                      </text>
                    </g>
                  ))
                )}
                <path d={`M ${cols * cellSize + 5} 5 L ${cols * cellSize + 15} 5 L ${cols * cellSize + 15} ${rows * cellSize + 15} L ${cols * cellSize + 5} ${rows * cellSize + 15}`}
                  fill="none" stroke="#374151" strokeWidth="2" />
              </svg>
            </div>

            {/* Arrow */}
            <div className="text-center">
              <div className="text-3xl text-slate-300">→</div>
              <div className="text-xs text-slate-400 mt-1">转置</div>
            </div>

            {/* Transposed matrix */}
            <div className="text-center">
              <div className="text-sm text-slate-500 mb-2">转置 Aᵀ</div>
              <svg width={rows * cellSize + 20} height={cols * cellSize + 20}>
                <path d={`M 10 5 L 0 5 L 0 ${cols * cellSize + 15} L 10 ${cols * cellSize + 15}`}
                  fill="none" stroke="#374151" strokeWidth="2" />
                {transposed.map((row, i) =>
                  row.map((val, j) => (
                    <g key={`t-${i}-${j}`}>
                      <rect x={10 + j * cellSize} y={10 + i * cellSize}
                        width={cellSize - 4} height={cellSize - 4}
                        fill={showAnimation ? colors[j % colors.length] : '#f8fafc'}
                        stroke={showAnimation ? colors[j % colors.length].replace('c7', '00').replace('fe', 'd0') : '#e2e8f0'}
                        strokeWidth="2" rx="4" />
                      <text x={10 + j * cellSize + cellSize / 2 - 2} y={10 + i * cellSize + cellSize / 2 + 5}
                        fontSize="13" fill="#374151" textAnchor="middle" fontWeight="600">
                        {val}
                      </text>
                    </g>
                  ))
                )}
                <path d={`M ${rows * cellSize + 5} 5 L ${rows * cellSize + 15} 5 L ${rows * cellSize + 15} ${cols * cellSize + 15} L ${rows * cellSize + 5} ${cols * cellSize + 15}`}
                  fill="none" stroke="#374151" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {showAnimation && (
            <div className="mt-4 text-center text-xs text-slate-500">
              相同颜色的元素：原矩阵的行 → 转置后的列
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
