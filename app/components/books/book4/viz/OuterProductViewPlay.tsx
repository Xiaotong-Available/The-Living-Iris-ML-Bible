'use client';
import { useState } from 'react';

export default function OuterProductViewPlay() {
  const [k, setK] = useState(1);
  const [showSum, setShowSum] = useState(false);

  // A is 3x2, B is 2x3
  const A_cols = [[1, 2, 3], [4, 5, 6]]; // columns of A
  const B_rows = [[1, 2, 3], [4, 5, 6]]; // rows of B

  // Outer products
  const outerProducts = A_cols.map((col, i) =>
    col.map(a => B_rows[i].map(b => a * b))
  );

  // Sum of outer products = A @ B
  const result = Array.from({ length: 3 }, (_, i) =>
    Array.from({ length: 3 }, (_, j) =>
      outerProducts.reduce((sum, op) => sum + op[i][j], 0)
    )
  );

  const cellSize = 40;

  const renderMatrix = (matrix: number[][], color: string, label: string, highlight?: boolean) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className={`inline-block border-l-2 border-r-2 border-slate-600 px-0.5 rounded ${highlight ? 'ring-2 ring-offset-2 ring-purple-400' : ''}`}>
        {matrix.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j}
                className="flex items-center justify-center text-xs font-medium"
                style={{
                  width: cellSize - 4,
                  height: cellSize - 4,
                  backgroundColor: color,
                  margin: 1,
                  borderRadius: 3
                }}>
                {val}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const renderVector = (vec: number[], isColumn: boolean, color: string, label: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {isColumn ? (
          vec.map((v, i) => (
            <div key={i} className="flex items-center justify-center text-xs font-medium m-0.5 rounded"
              style={{ width: cellSize - 8, height: cellSize - 8, backgroundColor: color }}>
              {v}
            </div>
          ))
        ) : (
          <div className="flex">
            {vec.map((v, i) => (
              <div key={i} className="flex items-center justify-center text-xs font-medium m-0.5 rounded"
                style={{ width: cellSize - 8, height: cellSize - 8, backgroundColor: color }}>
                {v}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 外积展开可视化</h3>
        <p className="text-sm text-slate-500">理解矩阵乘法的"列乘行"视角：AB = Σ (A的列) ⊗ (B的行)</p>
      </div>

      {/* Control */}
      <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
        <div className="flex flex-wrap justify-center items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">选择第 k 项：</span>
            <div className="flex gap-1">
              {[1, 2].map(i => (
                <button key={i}
                  onClick={() => { setK(i); setShowSum(false); }}
                  className={`w-10 h-10 rounded-lg font-medium transition ${
                    k === i && !showSum ? 'bg-fuchsia-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {i}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setShowSum(true)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              showSum ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}>
            查看求和结果
          </button>
        </div>
      </div>

      {/* Visualization */}
      {!showSum ? (
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-center mb-4 text-sm text-slate-600">
            第 <span className="font-bold text-fuchsia-600">{k}</span> 项外积：
            a<sub>{k}</sub> ⊗ b<sub>{k}</sub><sup>T</sup>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4">
            {renderVector(A_cols[k - 1], true, '#fef3c7', `a${k} (A的第${k}列)`)}
            <span className="text-xl text-slate-400">⊗</span>
            {renderVector(B_rows[k - 1], false, '#dbeafe', `b${k}ᵀ (B的第${k}行)`)}
            <span className="text-xl text-slate-400">=</span>
            {renderMatrix(outerProducts[k - 1], k === 1 ? '#fce7f3' : '#e0e7ff', `秩1矩阵`, true)}
          </div>

          <div className="mt-4 text-center text-xs text-slate-500">
            每个外积都是秩1矩阵（所有行成比例）
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-center mb-4 text-sm text-slate-600">
            AB = a<sub>1</sub>⊗b<sub>1</sub><sup>T</sup> + a<sub>2</sub>⊗b<sub>2</sub><sup>T</sup>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3">
            {renderMatrix(outerProducts[0], '#fce7f3', '第1项')}
            <span className="text-xl text-slate-400">+</span>
            {renderMatrix(outerProducts[1], '#e0e7ff', '第2项')}
            <span className="text-xl text-slate-400">=</span>
            {renderMatrix(result, '#dcfce7', 'AB', true)}
          </div>
        </div>
      )}

      {/* Formula */}
      <div className="mt-4 bg-gradient-to-r from-fuchsia-100 to-pink-100 rounded-lg p-4">
        <div className="text-sm font-medium text-fuchsia-700 mb-2">📐 外积展开公式</div>
        <div className="text-xs text-fuchsia-600 space-y-1">
          <div className="font-mono bg-white/50 rounded p-2">
            AB = Σ<sub>k=1</sub><sup>n</sup> (A的第k列) ⊗ (B的第k行)
          </div>
          <div className="mt-2">• 每一项是秩1矩阵</div>
          <div>• 结果是这些秩1矩阵的和</div>
          <div>• 这个视角在低秩近似中非常有用</div>
        </div>
      </div>
    </div>
  );
}
