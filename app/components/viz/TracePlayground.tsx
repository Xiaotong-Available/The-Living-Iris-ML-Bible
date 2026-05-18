'use client';
import { useState } from 'react';

export default function TracePlayground() {
  const [size, setSize] = useState(3);
  const [matrix, setMatrix] = useState([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);

  const updateMatrix = (newSize: number) => {
    const newMatrix = Array.from({ length: newSize }, (_, i) =>
      Array.from({ length: newSize }, (_, j) => matrix[i]?.[j] ?? (i * newSize + j + 1))
    );
    setSize(newSize);
    setMatrix(newMatrix);
  };

  const updateCell = (i: number, j: number, value: number) => {
    const newMatrix = matrix.map((row, ri) =>
      row.map((cell, ci) => (ri === i && ci === j ? value : cell))
    );
    setMatrix(newMatrix);
  };

  const diagonal = matrix.map((row, i) => row[i]);
  const trace = diagonal.reduce((sum, val) => sum + val, 0);

  const cellSize = 55;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 迹计算器</h3>
        <p className="text-sm text-slate-500">调整对角线元素，观察迹的变化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">方阵大小</div>
            <div className="flex gap-2">
              {[2, 3, 4].map(s => (
                <button key={s}
                  onClick={() => updateMatrix(s)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
                    size === s ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {s}×{s}
                </button>
              ))}
            </div>
          </div>

          {/* Diagonal elements */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">对角线元素（可编辑）</div>
            <div className="flex gap-2 flex-wrap">
              {diagonal.map((val, i) => (
                <div key={i} className="flex items-center gap-1">
                  <span className="text-xs text-slate-500">a<sub>{i + 1}{i + 1}</sub>=</span>
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => updateCell(i, i, parseFloat(e.target.value) || 0)}
                    className="w-14 px-2 py-1 border-2 border-amber-300 rounded text-center font-mono bg-amber-50"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Trace calculation */}
          <div className="bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg p-5 text-white">
            <div className="text-sm opacity-90 mb-2">迹 tr(A) = 对角线元素之和</div>
            <div className="flex items-center gap-2 flex-wrap">
              {diagonal.map((val, i) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="bg-white/20 px-2 py-1 rounded font-mono">{val}</span>
                  {i < diagonal.length - 1 && <span>+</span>}
                </span>
              ))}
              <span>=</span>
              <span className="text-3xl font-bold">{trace}</span>
            </div>
          </div>

          {/* Properties */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">迹的性质</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• tr(A + B) = tr(A) + tr(B)</div>
              <div>• tr(kA) = k · tr(A)</div>
              <div>• tr(AB) = tr(BA)</div>
              <div>• tr(Aᵀ) = tr(A)</div>
            </div>
          </div>
        </div>

        {/* Matrix visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm flex justify-center items-center">
          <svg width={size * cellSize + 40} height={size * cellSize + 40}>
            {/* Left bracket */}
            <path d={`M 15 10 L 5 10 L 5 ${size * cellSize + 30} L 15 ${size * cellSize + 30}`}
              fill="none" stroke="#374151" strokeWidth="2" />
            
            {/* Diagonal highlight line */}
            <line
              x1={20}
              y1={15}
              x2={20 + size * cellSize - 8}
              y2={15 + size * cellSize - 8}
              stroke="#f59e0b"
              strokeWidth="3"
              strokeDasharray="8 4"
              opacity="0.5"
            />
            
            {/* Cells */}
            {matrix.map((row, i) =>
              row.map((val, j) => {
                const isDiagonal = i === j;
                return (
                  <g key={`${i}-${j}`}>
                    <rect
                      x={20 + j * cellSize}
                      y={15 + i * cellSize}
                      width={cellSize - 4}
                      height={cellSize - 4}
                      fill={isDiagonal ? '#fef3c7' : '#f8fafc'}
                      stroke={isDiagonal ? '#f59e0b' : '#e2e8f0'}
                      strokeWidth={isDiagonal ? 3 : 1}
                      rx="4"
                    />
                    {isDiagonal ? (
                      <foreignObject x={20 + j * cellSize + 2} y={15 + i * cellSize + 2}
                        width={cellSize - 8} height={cellSize - 8}>
                        <input
                          type="number"
                          value={val}
                          onChange={(e) => updateCell(i, j, parseFloat(e.target.value) || 0)}
                          className="w-full h-full text-center font-bold bg-transparent border-none focus:outline-none text-amber-700"
                          style={{ fontSize: '16px' }}
                        />
                      </foreignObject>
                    ) : (
                      <text
                        x={20 + j * cellSize + cellSize / 2 - 2}
                        y={15 + i * cellSize + cellSize / 2 + 5}
                        fontSize="14"
                        fill="#9ca3af"
                        textAnchor="middle"
                      >
                        {val}
                      </text>
                    )}
                  </g>
                );
              })
            )}
            
            {/* Right bracket */}
            <path d={`M ${size * cellSize + 15} 10 L ${size * cellSize + 25} 10 L ${size * cellSize + 25} ${size * cellSize + 30} L ${size * cellSize + 15} ${size * cellSize + 30}`}
              fill="none" stroke="#374151" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-600 text-center">
        <strong>💡 理解</strong>：迹只对方阵定义，是对角线元素的和。黄色高亮的就是参与计算的元素。
      </div>
    </div>
  );
}
