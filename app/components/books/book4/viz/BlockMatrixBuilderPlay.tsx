'use client';
import { useState } from 'react';

export default function BlockMatrixBuilderPlay() {
  const [rows] = useState(4);
  const [cols] = useState(5);
  const [rowCuts, setRowCuts] = useState<number[]>([2]);
  const [colCuts, setColCuts] = useState<number[]>([3]);

  const matrix = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => i * cols + j + 1)
  );

  const cellSize = 45;
  const blockColors = [
    ['#fef3c7', '#dbeafe'],
    ['#dcfce7', '#fce7f3']
  ];

  const getBlockIndex = (row: number, col: number) => {
    const blockRow = rowCuts.filter(c => row >= c).length;
    const blockCol = colCuts.filter(c => col >= c).length;
    return [blockRow, blockCol];
  };

  const toggleRowCut = (afterRow: number) => {
    if (rowCuts.includes(afterRow)) {
      setRowCuts(rowCuts.filter(c => c !== afterRow));
    } else {
      setRowCuts([...rowCuts, afterRow].sort((a, b) => a - b));
    }
  };

  const toggleColCut = (afterCol: number) => {
    if (colCuts.includes(afterCol)) {
      setColCuts(colCuts.filter(c => c !== afterCol));
    } else {
      setColCuts([...colCuts, afterCol].sort((a, b) => a - b));
    }
  };

  const numBlockRows = rowCuts.length + 1;
  const numBlockCols = colCuts.length + 1;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 分块矩阵构建器</h3>
        <p className="text-sm text-slate-500">点击行/列之间的切割按钮，自定义分块方式</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Matrix visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex justify-center">
            <div className="relative">
              {/* Column cut buttons */}
              <div className="flex ml-8 mb-1">
                {Array.from({ length: cols - 1 }, (_, j) => (
                  <button
                    key={`col-${j}`}
                    onClick={() => toggleColCut(j + 1)}
                    className={`w-[${cellSize}px] h-6 flex items-center justify-center text-xs transition ${
                      colCuts.includes(j + 1)
                        ? 'text-red-500 font-bold'
                        : 'text-slate-300 hover:text-slate-500'
                    }`}
                    style={{ width: cellSize }}
                  >
                    {colCuts.includes(j + 1) ? '✂️' : '|'}
                  </button>
                ))}
              </div>

              <div className="flex">
                {/* Row cut buttons */}
                <div className="flex flex-col mr-1">
                  {Array.from({ length: rows - 1 }, (_, i) => (
                    <button
                      key={`row-${i}`}
                      onClick={() => toggleRowCut(i + 1)}
                      className={`w-6 flex items-center justify-center text-xs transition ${
                        rowCuts.includes(i + 1)
                          ? 'text-red-500 font-bold'
                          : 'text-slate-300 hover:text-slate-500'
                      }`}
                      style={{ height: cellSize }}
                    >
                      {rowCuts.includes(i + 1) ? '✂️' : '—'}
                    </button>
                  ))}
                </div>

                {/* Matrix */}
                <svg width={cols * cellSize + 20} height={rows * cellSize + 20}>
                  <path d={`M 10 5 L 0 5 L 0 ${rows * cellSize + 15} L 10 ${rows * cellSize + 15}`}
                    fill="none" stroke="#374151" strokeWidth="2" />

                  {matrix.map((row, i) =>
                    row.map((val, j) => {
                      const [blockRow, blockCol] = getBlockIndex(i, j);
                      const color = blockColors[blockRow % 2][blockCol % 2];
                      return (
                        <g key={`${i}-${j}`}>
                          <rect
                            x={10 + j * cellSize}
                            y={10 + i * cellSize}
                            width={cellSize - 2}
                            height={cellSize - 2}
                            fill={color}
                            stroke="#94a3b8"
                            strokeWidth="1"
                            rx="3"
                          />
                          <text
                            x={10 + j * cellSize + cellSize / 2 - 1}
                            y={10 + i * cellSize + cellSize / 2 + 4}
                            fontSize="12"
                            fill="#374151"
                            textAnchor="middle"
                            fontWeight="500"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })
                  )}

                  {/* Cut lines */}
                  {rowCuts.map(cut => (
                    <line key={`rowline-${cut}`}
                      x1={5} y1={10 + cut * cellSize - 1}
                      x2={cols * cellSize + 15} y2={10 + cut * cellSize - 1}
                      stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                  ))}
                  {colCuts.map(cut => (
                    <line key={`colline-${cut}`}
                      x1={10 + cut * cellSize - 1} y1={5}
                      x2={10 + cut * cellSize - 1} y2={rows * cellSize + 15}
                      stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                  ))}

                  <path d={`M ${cols * cellSize + 5} 5 L ${cols * cellSize + 15} 5 L ${cols * cellSize + 15} ${rows * cellSize + 15} L ${cols * cellSize + 5} ${rows * cellSize + 15}`}
                    fill="none" stroke="#374151" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Block info */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">分块结果</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-cyan-600">{numBlockRows} × {numBlockCols}</div>
                <div className="text-xs text-slate-500">块网格大小</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-blue-600">{numBlockRows * numBlockCols}</div>
                <div className="text-xs text-slate-500">子块总数</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">快速预设</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => { setRowCuts([2]); setColCuts([3]); }}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                2×2 分块
              </button>
              <button onClick={() => { setRowCuts([1, 2, 3]); setColCuts([]); }}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                按行分割
              </button>
              <button onClick={() => { setRowCuts([]); setColCuts([1, 2, 3, 4]); }}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                按列分割
              </button>
              <button onClick={() => { setRowCuts([]); setColCuts([]); }}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                不分块
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-700 mb-2">📐 分块表示</div>
            <div className="font-mono text-xs text-cyan-600 bg-white/50 rounded p-2">
              A = [A₁₁, A₁₂, ...; A₂₁, A₂₂, ...]
            </div>
            <div className="text-xs text-cyan-600 mt-2">
              原矩阵 {rows}×{cols} 被分成 {numBlockRows}×{numBlockCols} 个子块
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 提示</strong>：点击 ✂️ 按钮可以添加或移除切割线。相同颜色的单元格属于同一个子块。
      </div>
    </div>
  );
}
