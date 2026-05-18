'use client';
import { useState } from 'react';

export default function KroneckerProductPlay() {
  const [matrixA, setMatrixA] = useState([[1, 2], [3, 4]]);
  const [matrixB, setMatrixB] = useState([[1, 0], [0, 1]]);

  // Compute Kronecker product
  const rowsA = matrixA.length, colsA = matrixA[0].length;
  const rowsB = matrixB.length, colsB = matrixB[0].length;

  const result: number[][] = [];
  for (let i = 0; i < rowsA * rowsB; i++) {
    result[i] = [];
    for (let j = 0; j < colsA * colsB; j++) {
      const ai = Math.floor(i / rowsB);
      const aj = Math.floor(j / colsB);
      const bi = i % rowsB;
      const bj = j % colsB;
      result[i][j] = matrixA[ai][aj] * matrixB[bi][bj];
    }
  }

  const cellSize = 36;

  const renderEditableMatrix = (
    matrix: number[][],
    setMatrix: (m: number[][]) => void,
    label: string,
    color: string
  ) => (
    <div className="text-center">
      <div className="text-sm text-slate-500 mb-2">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-1">
        {matrix.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <input
                key={j}
                type="number"
                value={val}
                onChange={(e) => {
                  const newMatrix = matrix.map((r, ri) =>
                    r.map((c, ci) => ri === i && ci === j ? (parseInt(e.target.value) || 0) : c)
                  );
                  setMatrix(newMatrix);
                }}
                className="text-center font-semibold border-none focus:outline-none focus:ring-2 focus:ring-offset-1 rounded m-0.5"
                style={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: color,
                  fontSize: '14px'
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const getBlockColor = (i: number, j: number) => {
    const ai = Math.floor(i / rowsB);
    const aj = Math.floor(j / colsB);
    const colors = [
      ['#fef3c7', '#fde68a'],
      ['#dbeafe', '#bfdbfe']
    ];
    return colors[ai % 2][aj % 2];
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 克罗内克积计算器</h3>
        <p className="text-sm text-slate-500">修改矩阵 A 和 B，实时查看 A ⊗ B 的结果</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input matrices */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex flex-wrap justify-center items-center gap-4">
              {renderEditableMatrix(matrixA, setMatrixA, 'A (2×2)', '#fef3c7')}
              <span className="text-xl text-slate-400">⊗</span>
              {renderEditableMatrix(matrixB, setMatrixB, 'B (2×2)', '#dbeafe')}
            </div>
          </div>

          {/* Presets */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">快速预设 B</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setMatrixB([[1, 0], [0, 1]])}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                单位矩阵
              </button>
              <button onClick={() => setMatrixB([[2, 0], [0, 2]])}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                2倍缩放
              </button>
              <button onClick={() => setMatrixB([[0, 1], [1, 0]])}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                交换矩阵
              </button>
              <button onClick={() => setMatrixB([[1, 1], [1, 1]])}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                全1矩阵
              </button>
            </div>
          </div>

          {/* Size info */}
          <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-700 mb-2">📐 尺寸规则</div>
            <div className="text-xs text-orange-600 space-y-1">
              <div>A: {rowsA}×{colsA} ⊗ B: {rowsB}×{colsB}</div>
              <div className="font-bold">= 结果: {rowsA * rowsB}×{colsA * colsB}</div>
              <div className="mt-2 text-orange-500">
                一般：(m×n) ⊗ (p×q) = (mp)×(nq)
              </div>
            </div>
          </div>
        </div>

        {/* Result matrix */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-center mb-3">
            <span className="text-sm text-slate-500">结果 A ⊗ B ({rowsA * rowsB}×{colsA * colsB})</span>
          </div>
          <div className="flex justify-center">
            <div className="inline-block border-l-2 border-r-2 border-slate-600 px-1">
              {result.map((row, i) => (
                <div key={i} className="flex">
                  {row.map((val, j) => (
                    <div key={j}
                      className="flex items-center justify-center text-xs font-medium m-0.5 rounded"
                      style={{
                        width: cellSize - 4,
                        height: cellSize - 4,
                        backgroundColor: getBlockColor(i, j)
                      }}>
                      {val}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 text-xs text-slate-500 text-center">
            每个 aᵢⱼ 被替换为 aᵢⱼ·B（用颜色标记）
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 shadow-sm">
        <div className="text-sm font-medium text-slate-700 mb-2">🔢 克罗内克积性质</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-50 rounded p-2 text-slate-600">
            <strong>(A⊗B)(C⊗D)</strong> = (AC)⊗(BD)
          </div>
          <div className="bg-slate-50 rounded p-2 text-slate-600">
            <strong>(A⊗B)ᵀ</strong> = Aᵀ⊗Bᵀ
          </div>
          <div className="bg-slate-50 rounded p-2 text-slate-600">
            <strong>(A⊗B)⁻¹</strong> = A⁻¹⊗B⁻¹
          </div>
        </div>
      </div>
    </div>
  );
}
