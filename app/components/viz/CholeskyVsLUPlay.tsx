'use client';
import { useState } from 'react';

export default function CholeskyVsLUPlay() {
  const [selected, setSelected] = useState<'LU' | 'Cholesky'>('LU');

  // Example SPD matrix
  const A = [[4, 2], [2, 5]];

  // LU decomposition
  const L_LU = [[1, 0], [0.5, 1]];
  const U_LU = [[4, 2], [0, 4]];

  // Cholesky decomposition
  const L_Ch = [[2, 0], [1, 2]];
  const LT_Ch = [[2, 1], [0, 2]];

  const cellSize = 50;

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j}
                className="flex items-center justify-center text-sm font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const comparisons = [
    { aspect: '分解形式', lu: 'A = LU', ch: 'A = LLT' },
    { aspect: '存储需求', lu: 'L + U (n² 元素)', ch: '仅 L (n²/2 元素)' },
    { aspect: '计算量', lu: 'O(n³/3)', ch: 'O(n³/6)' },
    { aspect: '适用条件', lu: '方阵，主元非零', ch: '对称正定' },
    { aspect: '数值稳定性', lu: '一般', ch: '更好' },
    { aspect: 'L 对角线', lu: '全为 1', ch: '正数（开方结果）' }
  ];

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Cholesky vs LU 对比</h3>
        <p className="text-sm text-slate-500">同一个正定矩阵的两种分解</p>
      </div>

      {/* Selector */}
      <div className="flex justify-center gap-3 mb-6">
        <button onClick={() => setSelected('LU')}
          className={`px-5 py-2 rounded-lg font-medium transition ${
            selected === 'LU' ? 'bg-blue-500 text-white' : 'bg-white text-slate-600 shadow-sm'
          }`}>
          LU 分解
        </button>
        <button onClick={() => setSelected('Cholesky')}
          className={`px-5 py-2 rounded-lg font-medium transition ${
            selected === 'Cholesky' ? 'bg-amber-500 text-white' : 'bg-white text-slate-600 shadow-sm'
          }`}>
          Cholesky 分解
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Decomposition display */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-center mb-4">
            <div className="text-lg font-bold" style={{ color: selected === 'LU' ? '#3b82f6' : '#f59e0b' }}>
              {selected === 'LU' ? 'A = LU' : 'A = LLT'}
            </div>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-2">
            {renderMatrix(A, 'A', '#e0e7ff')}
            <span className="text-xl text-slate-400">=</span>
            
            {selected === 'LU' ? (
              <>
                {renderMatrix(L_LU, 'L', '#dcfce7')}
                <span className="text-xl text-slate-400">×</span>
                {renderMatrix(U_LU, 'U', '#fef3c7')}
              </>
            ) : (
              <>
                {renderMatrix(L_Ch, 'L', '#fef3c7')}
                <span className="text-xl text-slate-400">×</span>
                {renderMatrix(LT_Ch, 'LT', '#fef3c7')}
              </>
            )}
          </div>

          <div className="mt-4 text-center text-xs text-slate-500">
            {selected === 'LU' 
              ? 'LU：L 对角线为 1，U 存储消元结果'
              : 'Cholesky：L 和 LT 互为转置，只需存储 L'
            }
          </div>
        </div>

        {/* Comparison table */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm font-medium text-slate-700 mb-3">对比分析</div>
          <div className="space-y-2">
            {comparisons.map((c, i) => (
              <div key={i} className="flex text-xs">
                <div className="w-24 text-slate-500 py-1">{c.aspect}</div>
                <div className={`flex-1 py-1 px-2 rounded-l ${selected === 'LU' ? 'bg-blue-100 text-blue-700' : 'bg-slate-50 text-slate-500'}`}>
                  {c.lu}
                </div>
                <div className={`flex-1 py-1 px-2 rounded-r ${selected === 'Cholesky' ? 'bg-amber-100 text-amber-700' : 'bg-slate-50 text-slate-500'}`}>
                  {c.ch}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-sm font-medium text-blue-700 mb-1">LU 适用场景</div>
          <div className="text-xs text-blue-600">
            一般方阵、非对称矩阵、多右端向量求解
          </div>
        </div>
        <div className="bg-amber-50 rounded-lg p-3">
          <div className="text-sm font-medium text-amber-700 mb-1">Cholesky 适用场景</div>
          <div className="text-xs text-amber-600">
            协方差矩阵、正规方程、能量最小化问题
          </div>
        </div>
      </div>
    </div>
  );
}
