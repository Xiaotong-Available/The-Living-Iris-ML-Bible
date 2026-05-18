'use client';
import { useState } from 'react';

export default function MatrixBuilderPlay() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);
  const [matrix, setMatrix] = useState<number[][]>(
    Array.from({ length: 3 }, (_, i) => Array.from({ length: 4 }, (_, j) => i * 4 + j + 1))
  );
  const [highlightCell, setHighlightCell] = useState<[number, number] | null>(null);

  const updateSize = (newRows: number, newCols: number) => {
    const newMatrix = Array.from({ length: newRows }, (_, i) =>
      Array.from({ length: newCols }, (_, j) =>
        matrix[i]?.[j] ?? (i * newCols + j + 1)
      )
    );
    setRows(newRows);
    setCols(newCols);
    setMatrix(newMatrix);
  };

  const updateCell = (i: number, j: number, value: number) => {
    const newMatrix = matrix.map((row, ri) =>
      row.map((cell, ci) => (ri === i && ci === j ? value : cell))
    );
    setMatrix(newMatrix);
  };

  const cellSize = 50;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵构建器</h3>
        <p className="text-sm text-slate-500">调整大小，点击单元格修改值，理解矩阵结构</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵大小</div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-500">行数 n = {rows}</label>
                <input type="range" min="1" max="5" value={rows}
                  onChange={(e) => updateSize(parseInt(e.target.value), cols)}
                  className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-500" />
              </div>
              <div>
                <label className="text-xs text-slate-500">列数 D = {cols}</label>
                <input type="range" min="1" max="5" value={cols}
                  onChange={(e) => updateSize(rows, parseInt(e.target.value))}
                  className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-500" />
              </div>
            </div>
            <div className="mt-3 text-center">
              <span className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-mono text-lg">
                {rows} × {cols} 矩阵
              </span>
            </div>
          </div>

          {/* Quick presets */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">快速预设</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => updateSize(3, 3)}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                3×3 方阵
              </button>
              <button onClick={() => updateSize(1, 4)}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                行向量
              </button>
              <button onClick={() => updateSize(4, 1)}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                列向量
              </button>
              <button onClick={() => updateSize(2, 3)}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                2×3 矩阵
              </button>
            </div>
          </div>

          {/* Cell info */}
          {highlightCell && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">选中元素</div>
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 px-3 py-2 rounded-lg">
                  <span className="text-amber-700 font-mono">
                    x<sub>{highlightCell[0] + 1},{highlightCell[1] + 1}</sub>
                  </span>
                </div>
                <span className="text-slate-400">=</span>
                <input
                  type="number"
                  value={matrix[highlightCell[0]][highlightCell[1]]}
                  onChange={(e) => updateCell(highlightCell[0], highlightCell[1], parseFloat(e.target.value) || 0)}
                  className="w-20 px-3 py-2 border rounded-lg text-center font-mono"
                />
                <span className="text-xs text-slate-500">
                  第 {highlightCell[0] + 1} 行，第 {highlightCell[1] + 1} 列
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Matrix visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm flex justify-center items-center">
          <svg width={cols * cellSize + 40} height={rows * cellSize + 40}>
            {/* Left bracket */}
            <path d={`M 15 10 L 5 10 L 5 ${rows * cellSize + 30} L 15 ${rows * cellSize + 30}`}
              fill="none" stroke="#374151" strokeWidth="2" />
            
            {/* Cells */}
            {matrix.map((row, i) =>
              row.map((val, j) => (
                <g key={`${i}-${j}`}
                  onClick={() => setHighlightCell([i, j])}
                  className="cursor-pointer">
                  <rect
                    x={20 + j * cellSize}
                    y={15 + i * cellSize}
                    width={cellSize - 4}
                    height={cellSize - 4}
                    fill={highlightCell?.[0] === i && highlightCell?.[1] === j ? '#fef3c7' : '#f8fafc'}
                    stroke={highlightCell?.[0] === i && highlightCell?.[1] === j ? '#f59e0b' : '#e2e8f0'}
                    strokeWidth="2"
                    rx="4"
                    className="hover:fill-blue-50 transition-colors"
                  />
                  <text
                    x={20 + j * cellSize + cellSize / 2 - 2}
                    y={15 + i * cellSize + cellSize / 2 + 5}
                    fontSize="14"
                    fill={highlightCell?.[0] === i && highlightCell?.[1] === j ? '#b45309' : '#475569'}
                    textAnchor="middle"
                    fontWeight="500"
                  >
                    {val}
                  </text>
                </g>
              ))
            )}
            
            {/* Right bracket */}
            <path d={`M ${cols * cellSize + 15} 10 L ${cols * cellSize + 25} 10 L ${cols * cellSize + 25} ${rows * cellSize + 30} L ${cols * cellSize + 15} ${rows * cellSize + 30}`}
              fill="none" stroke="#374151" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 理解</strong>：矩阵是按行和列组织的数字表格。元素 x<sub>ij</sub> 表示第 i 行、第 j 列的值。
        点击任意单元格可以修改其值。
      </div>
    </div>
  );
}
