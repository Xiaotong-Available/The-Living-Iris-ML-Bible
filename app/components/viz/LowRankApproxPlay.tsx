'use client';
import { useState } from 'react';

export default function LowRankApproxPlay() {
  const [rank, setRank] = useState(2);

  // Example 3x3 matrix with known SVD
  const fullMatrix = [
    [5, 4, 1],
    [4, 5, 1],
    [1, 1, 3]
  ];

  // Singular values (precomputed)
  const sigmas = [9.0, 3.0, 1.0];
  
  // Approximation matrices for different ranks
  const approx = {
    0: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
    1: [[4.5, 4.5, 0.9], [4.5, 4.5, 0.9], [0.9, 0.9, 0.2]],
    2: [[5.0, 4.0, 0.9], [4.0, 5.0, 0.9], [0.9, 0.9, 1.2]],
    3: fullMatrix
  };

  const currentApprox = approx[rank as keyof typeof approx] || fullMatrix;

  // Calculate error
  let errorSum = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      errorSum += Math.pow(fullMatrix[i][j] - currentApprox[i][j], 2);
    }
  }
  const froError = Math.sqrt(errorSum);

  // Energy captured
  const totalEnergy = sigmas.reduce((s, v) => s + v * v, 0);
  const capturedEnergy = sigmas.slice(0, rank).reduce((s, v) => s + v * v, 0);
  const energyRatio = (capturedEnergy / totalEnergy * 100);

  const cellSize = 50;

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j}
                className="flex items-center justify-center text-xs font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val.toFixed(1)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 低秩近似演示</h3>
        <p className="text-sm text-slate-500">保留前 r 个奇异值，得到最佳秩-r 近似</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">保留秩 r = {rank}</div>
            <div className="flex gap-2">
              {[0, 1, 2, 3].map(r => (
                <button key={r} onClick={() => setRank(r)}
                  className={`flex-1 py-3 rounded-lg font-medium transition ${
                    rank === r ? 'bg-cyan-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Singular values bar */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">奇异值分布</div>
            <div className="flex items-end gap-2 h-20">
              {sigmas.map((s, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className={`w-full rounded-t transition-all ${i < rank ? 'bg-cyan-500' : 'bg-slate-200'}`}
                    style={{ height: `${s / 9 * 100}%` }} />
                  <div className="text-xs mt-1 text-slate-600">σ{i + 1}={s}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              {rank > 0 ? `保留 σ1${rank > 1 ? `-σ${rank}` : ''}` : '零矩阵'}
            </div>
          </div>

          {/* Energy and error */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">能量保留</div>
              <div className="text-2xl font-bold text-emerald-700">{energyRatio.toFixed(1)}%</div>
              <div className="h-2 bg-emerald-100 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all" style={{ width: `${energyRatio}%` }} />
              </div>
            </div>
            <div className="bg-rose-50 rounded-lg p-3">
              <div className="text-xs text-rose-600">Frobenius 误差</div>
              <div className="text-2xl font-bold text-rose-700">{froError.toFixed(2)}</div>
              <div className="text-xs text-rose-500 mt-1">
                = sqrt(Σ σi² for i &gt; r)
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-700 mb-1">Eckart-Young 定理</div>
            <div className="text-xs text-cyan-600">
              截断 SVD 是 Frobenius 范数下的最佳低秩近似！
              没有其他秩-r 矩阵比它更接近原矩阵。
            </div>
          </div>
        </div>

        {/* Matrix display */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-3 mb-4">
            {renderMatrix(fullMatrix, '原矩阵 A', '#e0e7ff')}
            <span className="text-xl text-slate-400">≈</span>
            {renderMatrix(currentApprox, `秩-${rank} 近似`, rank === 3 ? '#dcfce7' : '#fef3c7')}
          </div>

          {/* Error matrix */}
          <div className="border-t pt-4">
            <div className="text-sm text-slate-600 text-center mb-2">误差矩阵</div>
            <div className="flex justify-center">
              <div className="inline-block border-l-2 border-r-2 border-slate-400 px-0.5">
                {fullMatrix.map((row, i) => (
                  <div key={i} className="flex">
                    {row.map((val, j) => {
                      const err = Math.abs(val - currentApprox[i][j]);
                      return (
                        <div key={j}
                          className="flex items-center justify-center text-xs m-0.5 rounded"
                          style={{ 
                            width: cellSize - 4, 
                            height: cellSize - 8, 
                            backgroundColor: `rgba(239, 68, 68, ${Math.min(err / 3, 1)})`
                          }}>
                          {err.toFixed(1)}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用场景</strong>：图像压缩（保留主要奇异值）、降噪（去除小奇异值）、
        推荐系统（矩阵补全）、数据降维（PCA 等价于对中心化数据做 SVD）。
      </div>
    </div>
  );
}
