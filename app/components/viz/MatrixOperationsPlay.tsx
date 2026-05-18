'use client';
import { useState } from 'react';

export default function MatrixOperationsPlay() {
  const [operation, setOperation] = useState<'add' | 'scalar'>('add');
  const [scalar, setScalar] = useState(2);
  const [matrixA, setMatrixA] = useState([[1, 2], [3, 4]]);
  const [matrixB, setMatrixB] = useState([[5, 6], [7, 8]]);

  const result = operation === 'add'
    ? matrixA.map((row, i) => row.map((val, j) => val + matrixB[i][j]))
    : matrixA.map(row => row.map(val => val * scalar));

  const cellSize = 50;

  const renderMatrix = (matrix: number[][], label: string, color: string, editable: boolean, setMatrix?: (m: number[][]) => void) => (
    <div className="text-center">
      <div className="text-sm text-slate-500 mb-2">{label}</div>
      <svg width={2 * cellSize + 20} height={2 * cellSize + 20}>
        <path d={`M 10 5 L 0 5 L 0 ${2 * cellSize + 15} L 10 ${2 * cellSize + 15}`}
          fill="none" stroke="#374151" strokeWidth="2" />
        {matrix.map((row, i) =>
          row.map((val, j) => (
            <g key={`${i}-${j}`}>
              <rect x={10 + j * cellSize} y={10 + i * cellSize} width={cellSize - 4} height={cellSize - 4}
                fill={color} stroke={color.replace('50', '400').replace('100', '500')} strokeWidth="2" rx="4" />
              {editable ? (
                <foreignObject x={10 + j * cellSize} y={10 + i * cellSize} width={cellSize - 4} height={cellSize - 4}>
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => {
                      if (setMatrix) {
                        const newMatrix = matrix.map((r, ri) =>
                          r.map((c, ci) => ri === i && ci === j ? (parseFloat(e.target.value) || 0) : c)
                        );
                        setMatrix(newMatrix);
                      }
                    }}
                    className="w-full h-full text-center font-semibold bg-transparent border-none focus:outline-none"
                    style={{ fontSize: '14px' }}
                  />
                </foreignObject>
              ) : (
                <text x={10 + j * cellSize + cellSize / 2 - 2} y={10 + i * cellSize + cellSize / 2 + 5}
                  fontSize="14" fill="#374151" textAnchor="middle" fontWeight="600">
                  {val}
                </text>
              )}
            </g>
          ))
        )}
        <path d={`M ${2 * cellSize + 5} 5 L ${2 * cellSize + 15} 5 L ${2 * cellSize + 15} ${2 * cellSize + 15} L ${2 * cellSize + 5} ${2 * cellSize + 15}`}
          fill="none" stroke="#374151" strokeWidth="2" />
      </svg>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵运算实验室</h3>
        <p className="text-sm text-slate-500">修改矩阵元素，实时查看运算结果</p>
      </div>

      {/* Operation selector */}
      <div className="flex justify-center gap-3 mb-6">
        <button onClick={() => setOperation('add')}
          className={`px-5 py-2 rounded-full font-medium transition ${
            operation === 'add' ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}>
          矩阵加法 A + B
        </button>
        <button onClick={() => setOperation('scalar')}
          className={`px-5 py-2 rounded-full font-medium transition ${
            operation === 'scalar' ? 'bg-amber-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}>
          标量乘法 k·A
        </button>
      </div>

      {/* Scalar slider (for scalar operation) */}
      {operation === 'scalar' && (
        <div className="bg-white rounded-lg p-4 mb-4 max-w-xs mx-auto shadow-sm">
          <label className="flex items-center justify-between text-sm text-slate-600">
            <span>标量 k = {scalar}</span>
            <input type="range" min="-3" max="5" step="0.5" value={scalar}
              onChange={(e) => setScalar(parseFloat(e.target.value))}
              className="w-32 h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-500" />
          </label>
        </div>
      )}

      {/* Matrices display */}
      <div className="flex flex-wrap justify-center items-center gap-4">
        {renderMatrix(matrixA, '矩阵 A（可编辑）', '#fef3c7', true, setMatrixA)}
        
        <div className="text-2xl font-bold text-slate-400">
          {operation === 'add' ? '+' : `× ${scalar}`}
        </div>
        
        {operation === 'add' && renderMatrix(matrixB, '矩阵 B（可编辑）', '#dbeafe', true, setMatrixB)}
        
        <div className="text-2xl font-bold text-slate-400">=</div>
        
        {renderMatrix(result, operation === 'add' ? 'A + B' : `${scalar}·A`, '#dcfce7', false)}
      </div>

      {/* Calculation details */}
      <div className="mt-6 bg-white rounded-lg p-4 shadow-sm">
        <div className="text-sm font-medium text-slate-700 mb-2">计算过程</div>
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          {result.map((row, i) =>
            row.map((val, j) => (
              <div key={`${i}-${j}`} className="bg-slate-50 rounded px-2 py-1 text-slate-600">
                {operation === 'add'
                  ? `[${i + 1},${j + 1}]: ${matrixA[i][j]} + ${matrixB[i][j]} = ${val}`
                  : `[${i + 1},${j + 1}]: ${scalar} × ${matrixA[i][j]} = ${val}`
                }
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-600 text-center">
        {operation === 'add'
          ? <span><strong>💡 加法规则</strong>：对应位置元素相加，要求两矩阵大小相同</span>
          : <span><strong>💡 标量乘法</strong>：每个元素都乘以标量 k</span>
        }
      </div>
    </div>
  );
}
