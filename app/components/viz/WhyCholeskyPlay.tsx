'use client';
import { useState } from 'react';

export default function WhyCholeskyPlay() {
  const [matrixType, setMatrixType] = useState<'pd' | 'notpd' | 'cov'>('pd');
  const [showDecomp, setShowDecomp] = useState(false);
  const [eigenStep, setEigenStep] = useState(0);

  // Example matrices
  const matrices = {
    pd: {
      A: [[4, 2], [2, 3]],
      L: [[2, 0], [1, 1.41]],
      eigenvalues: [5, 2],
      isPD: true,
      name: '正定矩阵'
    },
    notpd: {
      A: [[1, 2], [2, 1]],
      L: null,
      eigenvalues: [3, -1],
      isPD: false,
      name: '非正定矩阵'
    },
    cov: {
      A: [[1, 0.8], [0.8, 1]],
      L: [[1, 0], [0.8, 0.6]],
      eigenvalues: [1.8, 0.2],
      isPD: true,
      name: '相关系数矩阵'
    }
  };

  const current = matrices[matrixType];

  const MatrixDisplay = ({ m, label, color }: { m: number[][], label: string, color: string }) => (
    <div className="text-center">
      <div className="text-xs text-slate-400 mb-1">{label}</div>
      <div className={`inline-block p-2 rounded-lg ${color}`}>
        <div className="font-mono text-sm">
          {m.map((row, i) => (
            <div key={i} className="flex gap-3">
              {row.map((val, j) => (
                <span key={j} className="w-8 text-center">
                  {typeof val === 'number' ? val.toFixed(2) : val}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-emerald-500/20 rounded-full text-emerald-300 text-sm mb-2">
          🎮 Cholesky：对称正定矩阵的专属分解
        </div>
        <h3 className="text-xl font-bold">比 LU 快一倍，还更稳定！</h3>
      </div>

      {/* Matrix type selector */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        <button onClick={() => { setMatrixType('pd'); setShowDecomp(false); setEigenStep(0); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${matrixType === 'pd' ? 'bg-emerald-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ✅ 正定矩阵
        </button>
        <button onClick={() => { setMatrixType('notpd'); setShowDecomp(false); setEigenStep(0); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${matrixType === 'notpd' ? 'bg-emerald-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ❌ 非正定
        </button>
        <button onClick={() => { setMatrixType('cov'); setShowDecomp(false); setEigenStep(0); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${matrixType === 'cov' ? 'bg-emerald-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📊 相关矩阵
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-4">
          <div className="text-center mb-4">
            <span className={`px-3 py-1 rounded-full text-sm ${current.isPD ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
              {current.name}
            </span>
          </div>

          {/* Matrix display */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <MatrixDisplay m={current.A} label="A" color="bg-blue-500/20" />
            
            {showDecomp && current.L && (
              <>
                <span className="text-xl">=</span>
                <MatrixDisplay m={current.L} label="L" color="bg-emerald-500/20" />
                <span className="text-xl">×</span>
                <MatrixDisplay 
                  m={current.L.map((row, i) => current.L!.map((_, j) => current.L![j][i]))} 
                  label="Lᵀ" 
                  color="bg-emerald-500/20" 
                />
              </>
            )}
          </div>

          {/* Eigenvalue visualization */}
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-xs text-slate-400 mb-2">特征值检验（正定 ⟺ 全为正）</div>
            <div className="flex justify-center gap-4">
              {current.eigenvalues.map((ev, i) => (
                <div key={i} className={`text-center p-3 rounded-lg transition ${
                  eigenStep > i 
                    ? (ev > 0 ? 'bg-emerald-500/30' : 'bg-red-500/30')
                    : 'bg-slate-600/50'
                }`}>
                  <div className="text-xs text-slate-400">λ{i+1}</div>
                  <div className={`text-xl font-bold ${
                    eigenStep > i
                      ? (ev > 0 ? 'text-emerald-400' : 'text-red-400')
                      : 'text-slate-400'
                  }`}>
                    {ev.toFixed(1)}
                  </div>
                  {eigenStep > i && (
                    <div className="text-xs mt-1">
                      {ev > 0 ? '✓ 正' : '✗ 负'}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <button onClick={() => setEigenStep(Math.min(eigenStep + 1, current.eigenvalues.length))}
              className="w-full mt-3 py-2 bg-slate-600 hover:bg-slate-500 rounded-lg text-sm transition"
              disabled={eigenStep >= current.eigenvalues.length}>
              {eigenStep < current.eigenvalues.length ? '检查下一个特征值 →' : '检查完毕'}
            </button>
          </div>

          {/* Result */}
          {eigenStep >= current.eigenvalues.length && (
            <div className={`mt-4 p-3 rounded-lg text-center ${
              current.isPD ? 'bg-emerald-500/20 border border-emerald-500/30' : 'bg-red-500/20 border border-red-500/30'
            }`}>
              {current.isPD ? (
                <>
                  <div className="font-bold text-emerald-300">✅ 正定！可以 Cholesky 分解</div>
                  <button onClick={() => setShowDecomp(true)}
                    className="mt-2 px-4 py-1 bg-emerald-500 hover:bg-emerald-400 rounded-lg text-sm transition">
                    显示分解 A = LLᵀ
                  </button>
                </>
              ) : (
                <div className="font-bold text-red-300">❌ 非正定！无法 Cholesky 分解</div>
              )}
            </div>
          )}
        </div>

        {/* Right: Explanation */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">🤔 什么是正定矩阵？</div>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex gap-2">
                <span className="text-emerald-400">1.</span>
                <span>对称：A = Aᵀ</span>
              </div>
              <div className="flex gap-2">
                <span className="text-emerald-400">2.</span>
                <span>对任意非零 x：xᵀAx {'>'} 0</span>
              </div>
              <div className="flex gap-2">
                <span className="text-emerald-400">3.</span>
                <span>等价：<strong>所有特征值为正</strong></span>
              </div>
            </div>
          </div>

          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">⚡ 为什么选 Cholesky？</div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2 bg-emerald-500/10 rounded">
                <span className="text-2xl">🚀</span>
                <div>
                  <div className="font-medium">速度快一倍</div>
                  <div className="text-xs text-slate-400">只算 L，Lᵀ 直接转置</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 bg-blue-500/10 rounded">
                <span className="text-2xl">💾</span>
                <div>
                  <div className="font-medium">存储省一半</div>
                  <div className="text-xs text-slate-400">只存下三角 L</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 bg-purple-500/10 rounded">
                <span className="text-2xl">🎯</span>
                <div>
                  <div className="font-medium">数值更稳定</div>
                  <div className="text-xs text-slate-400">无需选主元</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl p-4">
            <div className="font-bold text-emerald-300 mb-2">📊 真实应用</div>
            <p className="text-sm text-slate-300">
              <strong>协方差矩阵</strong>天然是对称半正定的！<br/>
              机器学习中，Cholesky 用于：
            </p>
            <ul className="text-sm text-slate-300 mt-2 space-y-1">
              <li>• 高斯过程回归</li>
              <li>• 卡尔曼滤波</li>
              <li>• 多元正态分布采样</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom comparison */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-rose-500/20 rounded-xl p-4 text-center">
          <div className="text-xl mb-2">🔢 LU 分解</div>
          <div className="text-sm text-slate-300">A = LU</div>
          <div className="text-xs text-slate-400 mt-1">任意方阵，需要存 L 和 U</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-4 text-center">
          <div className="text-xl mb-2">✨ Cholesky</div>
          <div className="text-sm text-slate-300">A = LLᵀ</div>
          <div className="text-xs text-slate-400 mt-1">对称正定，只需存 L！</div>
        </div>
      </div>
    </div>
  );
}
