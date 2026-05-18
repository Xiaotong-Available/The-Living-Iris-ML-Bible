'use client';
import { useState } from 'react';

export default function MatrixFactorOverview() {
  const [selected, setSelected] = useState<'LU' | 'QR' | 'Cholesky' | 'SVD'>('LU');

  const factorizations = {
    LU: {
      formula: 'A = LU',
      desc: '下三角 × 上三角',
      use: '求解线性方程组、计算行列式',
      condition: '方阵，主元非零',
      color: '#3b82f6',
      L: [[1, 0], ['l21', 1]],
      R: [['u11', 'u12'], [0, 'u22']]
    },
    QR: {
      formula: 'A = QR',
      desc: '正交矩阵 × 上三角',
      use: '最小二乘、特征值算法',
      condition: '列满秩',
      color: '#10b981',
      L: [['q11', 'q12'], ['q21', 'q22']],
      R: [['r11', 'r12'], [0, 'r22']]
    },
    Cholesky: {
      formula: 'A = LLT',
      desc: '下三角 × 下三角转置',
      use: '正定矩阵求解、采样',
      condition: '对称正定',
      color: '#f59e0b',
      L: [['l11', 0], ['l21', 'l22']],
      R: [['l11', 'l21'], [0, 'l22']]
    },
    SVD: {
      formula: 'A = USVt',
      desc: '正交 × 对角 × 正交',
      use: '降维、压缩、伪逆',
      condition: '任意矩阵',
      color: '#8b5cf6',
      L: [['u1', 'u2']],
      R: [['s1', 0], [0, 's2']]
    }
  };

  const f = factorizations[selected];
  const cellSize = 45;

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵分解一览</h3>
        <p className="text-sm text-slate-500">不同分解方法的对比</p>
      </div>

      {/* Selector */}
      <div className="flex justify-center gap-2 mb-6">
        {(Object.keys(factorizations) as Array<keyof typeof factorizations>).map(key => (
          <button key={key}
            onClick={() => setSelected(key)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selected === key ? 'text-white' : 'bg-white text-slate-600 shadow-sm hover:bg-slate-50'
            }`}
            style={{ backgroundColor: selected === key ? factorizations[key].color : undefined }}>
            {key}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Info */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-5 shadow-sm text-center">
            <div className="text-3xl font-bold font-mono mb-2" style={{ color: f.color }}>
              {f.formula}
            </div>
            <div className="text-sm text-slate-600">{f.desc}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg p-3" style={{ backgroundColor: f.color + '15' }}>
                <div className="text-xs text-slate-500 mb-1">应用场景</div>
                <div className="text-sm font-medium" style={{ color: f.color }}>{f.use}</div>
              </div>
              <div className="rounded-lg p-3 bg-slate-50">
                <div className="text-xs text-slate-500 mb-1">适用条件</div>
                <div className="text-sm font-medium text-slate-700">{f.condition}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">分解特点</div>
            <div className="text-xs text-slate-600 space-y-1">
              {selected === 'LU' && (
                <>
                  <div>• L 对角线为 1，存储消元乘数</div>
                  <div>• U 是高斯消元的结果</div>
                  <div>• det(A) = det(U) = 对角线乘积</div>
                </>
              )}
              {selected === 'QR' && (
                <>
                  <div>• Q 是正交矩阵：QTQ = I</div>
                  <div>• 数值稳定性好</div>
                  <div>• Gram-Schmidt 或 Householder</div>
                </>
              )}
              {selected === 'Cholesky' && (
                <>
                  <div>• 只需存储 L（节省一半空间）</div>
                  <div>• 计算量是 LU 的一半</div>
                  <div>• 仅适用于正定矩阵</div>
                </>
              )}
              {selected === 'SVD' && (
                <>
                  <div>• 最通用的分解</div>
                  <div>• 奇异值揭示矩阵结构</div>
                  <div>• 用于低秩近似</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="bg-white rounded-lg p-4 shadow-sm flex flex-col justify-center">
          <div className="flex justify-center items-center gap-3">
            {/* A matrix */}
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-1">A</div>
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
                {[[1, 2], [3, 4]].map((row, i) => (
                  <div key={i} className="flex">
                    {row.map((_, j) => (
                      <div key={j} className="w-10 h-8 flex items-center justify-center text-xs m-0.5 rounded bg-slate-100">
                        a{i+1}{j+1}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <span className="text-xl text-slate-400">=</span>

            {/* Left factor */}
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-1">{selected === 'LU' ? 'L' : selected === 'QR' ? 'Q' : selected === 'Cholesky' ? 'L' : 'U'}</div>
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
                {f.L.map((row, i) => (
                  <div key={i} className="flex">
                    {(Array.isArray(row) ? row : [row]).map((val, j) => (
                      <div key={j} 
                        className="w-10 h-8 flex items-center justify-center text-xs m-0.5 rounded"
                        style={{ backgroundColor: f.color + '20' }}>
                        {val}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <span className="text-xl text-slate-400">×</span>

            {/* Right factor */}
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-1">{selected === 'LU' ? 'U' : selected === 'QR' ? 'R' : selected === 'Cholesky' ? 'LT' : 'SVt'}</div>
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
                {f.R.map((row, i) => (
                  <div key={i} className="flex">
                    {row.map((val, j) => (
                      <div key={j} 
                        className="w-10 h-8 flex items-center justify-center text-xs m-0.5 rounded"
                        style={{ backgroundColor: f.color + '30' }}>
                        {val}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>选择指南</strong>：
        一般方程组用 LU；最小二乘用 QR；正定矩阵用 Cholesky（更快）；降维/压缩用 SVD。
      </div>
    </div>
  );
}
