'use client';
import { useState } from 'react';

export default function MatrixViewPlay() {
  const [view, setView] = useState<'column' | 'row'>('column');

  // X: 3x2 data matrix (3 samples, 2 features)
  const X = [[2, 3], [4, 1], [3, 4]];
  // V: 2x2 orthogonal matrix (rotation)
  const angle = 45;
  const rad = angle * Math.PI / 180;
  const V = [
    [Math.cos(rad), -Math.sin(rad)],
    [Math.sin(rad), Math.cos(rad)]
  ];

  // Z = XV
  const Z = X.map(row => [
    row[0] * V[0][0] + row[1] * V[1][0],
    row[0] * V[0][1] + row[1] * V[1][1]
  ]);

  const cellSize = 45;

  const renderMatrix = (matrix: number[][], label: string, colors: string[][]) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {matrix.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j}
                className="flex items-center justify-center text-xs font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: colors[i][j] }}>
                {val.toFixed(1)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  // Colors for highlighting
  const xColors = X.map(() => ['#fef3c7', '#dbeafe']);
  const vColors = V.map(() => ['#dcfce7', '#fce7f3']);
  const zColors = Z.map(() => ['#e0e7ff', '#fef3c7']);

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Z = XV 的两种视角</h3>
        <p className="text-sm text-slate-500">列向量视角 vs 行向量视角</p>
      </div>

      {/* View selector */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => setView('column')}
          className={`px-5 py-2 rounded-full font-medium transition ${
            view === 'column' ? 'bg-teal-500 text-white' : 'bg-white text-slate-600 shadow-sm'
          }`}>
          列向量视角
        </button>
        <button
          onClick={() => setView('row')}
          className={`px-5 py-2 rounded-full font-medium transition ${
            view === 'row' ? 'bg-cyan-500 text-white' : 'bg-white text-slate-600 shadow-sm'
          }`}>
          行向量视角
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Matrix multiplication display */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-3">
            {renderMatrix(X, 'X (3x2)', xColors)}
            <span className="text-xl text-slate-400">x</span>
            {renderMatrix(V, 'V (2x2)', vColors)}
            <span className="text-xl text-slate-400">=</span>
            {renderMatrix(Z, 'Z (3x2)', zColors)}
          </div>
        </div>

        {/* Interpretation */}
        <div className="space-y-4">
          {view === 'column' ? (
            <div className="bg-teal-50 rounded-lg p-4">
              <div className="text-sm font-bold text-teal-700 mb-2">列向量视角</div>
              <div className="text-xs text-teal-600 space-y-2">
                <div className="bg-white/50 rounded p-2">
                  <strong>zj = X . vj</strong>
                  <br />Z 的第 j 列 = X 所有列的加权组合
                </div>
                <div>
                  <div className="font-medium">z1 = {X[0][0]}*{V[0][0].toFixed(2)} + {X[0][1]}*{V[1][0].toFixed(2)} = ...</div>
                  <div className="text-teal-500">X 的特征列按 v1 的分量加权求和</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-cyan-50 rounded-lg p-4">
              <div className="text-sm font-bold text-cyan-700 mb-2">行向量视角</div>
              <div className="text-xs text-cyan-600 space-y-2">
                <div className="bg-white/50 rounded p-2">
                  <strong>z(i) = x(i) . V</strong>
                  <br />Z 的第 i 行 = 样本在新基底下的坐标
                </div>
                <div>
                  <div className="font-medium">z(1) = [{X[0][0]}, {X[0][1]}] . V</div>
                  <div className="text-cyan-500">样本 1 在旋转后坐标系中的位置</div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">元素级理解</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-3">
              z_ij = x(i) . vj = 样本 i 在方向 vj 上的投影
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-100 to-cyan-100 rounded-lg p-4">
            <div className="text-sm font-medium text-teal-700 mb-2">几何意义</div>
            <div className="text-xs text-teal-600">
              {view === 'column' 
                ? '每列 zj 是原始特征的线性组合，由 vj 的分量决定权重'
                : '每行 z(i) 是样本在新坐标系(由V的列构成)下的坐标'
              }
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>两种视角统一</strong>：无论从列还是行来看，Z = XV 都是将数据从原坐标系变换到由 V 的列向量构成的新坐标系。
      </div>
    </div>
  );
}
