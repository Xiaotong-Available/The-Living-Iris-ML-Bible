'use client';
import { useState } from 'react';

export default function MatrixFunctionPlay() {
  const [func, setFunc] = useState<'exp' | 'sqrt' | 'inv'>('exp');

  // Symmetric matrix with eigendecomposition
  const lambda1 = 2, lambda2 = 1;
  const q1 = { x: 0.707, y: 0.707 };
  const q2 = { x: -0.707, y: 0.707 };

  // Original matrix A
  const A = [
    [lambda1 * q1.x * q1.x + lambda2 * q2.x * q2.x, lambda1 * q1.x * q1.y + lambda2 * q2.x * q2.y],
    [lambda1 * q1.y * q1.x + lambda2 * q2.y * q2.x, lambda1 * q1.y * q1.y + lambda2 * q2.y * q2.y]
  ];

  // Apply function to eigenvalues: f(A) = Q * f(Λ) * Q^T
  const funcs: Record<string, { name: string; apply: (x: number) => number; formula: string }> = {
    exp: { name: 'e^A', apply: Math.exp, formula: 'e^λ' },
    sqrt: { name: '√A', apply: Math.sqrt, formula: '√λ' },
    inv: { name: 'A⁻¹', apply: (x) => 1 / x, formula: '1/λ' }
  };

  const f = funcs[func];
  const fLambda1 = f.apply(lambda1);
  const fLambda2 = f.apply(lambda2);

  const fA = [
    [fLambda1 * q1.x * q1.x + fLambda2 * q2.x * q2.x, fLambda1 * q1.x * q1.y + fLambda2 * q2.x * q2.y],
    [fLambda1 * q1.y * q1.x + fLambda2 * q2.y * q2.x, fLambda1 * q1.y * q1.y + fLambda2 * q2.y * q2.y]
  ];

  const cellSize = 55;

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
                {val.toFixed(2)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵函数</h3>
        <p className="text-sm text-slate-500">f(A) = Q · f(Λ) · Q^T，对特征值逐个应用函数</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* Function selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择矩阵函数</div>
            <div className="flex gap-2">
              {Object.entries(funcs).map(([key, { name }]) => (
                <button key={key} onClick={() => setFunc(key as any)}
                  className={`flex-1 py-3 rounded-lg font-medium transition ${
                    func === key ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Eigenvalue transformation */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特征值变换</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-rose-50 rounded-lg p-3">
                <div className="text-xs text-rose-600">{f.formula}(λ1) = {f.formula}({lambda1})</div>
                <div className="text-xl font-bold text-rose-700">{fLambda1.toFixed(3)}</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-xs text-blue-600">{f.formula}(λ2) = {f.formula}({lambda2})</div>
                <div className="text-xl font-bold text-blue-700">{fLambda2.toFixed(3)}</div>
              </div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-gradient-to-r from-teal-400 to-cyan-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-1">计算公式</div>
            <div className="font-mono text-lg font-bold">
              {f.name} = Q · diag({fLambda1.toFixed(2)}, {fLambda2.toFixed(2)}) · Q^T
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">为什么这样计算？</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>1. A = Q·Λ·Q^T（特征分解）</div>
              <div>2. f(A) = Q·f(Λ)·Q^T（定义）</div>
              <div>3. f(Λ) = diag(f(λ1), f(λ2), ...)（对角阵）</div>
              <div>4. 特征向量 Q 保持不变！</div>
            </div>
          </div>
        </div>

        {/* Matrix display */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-center mb-4">
            <div className="text-lg font-bold text-teal-600 mb-2">{f.name}</div>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-3 mb-6">
            {renderMatrix(A, 'A', '#e0e7ff')}
            <span className="text-2xl text-slate-400">→</span>
            {renderMatrix(fA, f.name, '#ccfbf1')}
          </div>

          <div className="border-t pt-4">
            <div className="text-sm text-slate-600 text-center mb-2">特征向量不变</div>
            <div className="flex justify-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <span>q1: 缩放 {lambda1} → {fLambda1.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>q2: 缩放 {lambda2} → {fLambda2.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>矩阵函数的意义</strong>：特征分解让矩阵函数计算变得简单——只需对特征值应用标量函数。
        这是矩阵指数(微分方程)、矩阵开方(协方差)、矩阵逆等运算的基础。
      </div>
    </div>
  );
}
