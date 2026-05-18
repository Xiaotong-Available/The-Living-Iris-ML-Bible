'use client';
import { useState } from 'react';

export default function CholeskySolvePlay() {
  const [step, setStep] = useState(0);

  // A = LL^T, solve Ax = b
  // A = [[4, 2], [2, 5]], L = [[2, 0], [1, 2]]
  const A = [[4, 2], [2, 5]];
  const L = [[2, 0], [1, 2]];
  const LT = [[2, 1], [0, 2]];
  const b = [8, 9];

  // Forward: Ly = b
  const y1 = b[0] / L[0][0]; // 8/2 = 4
  const y2 = (b[1] - L[1][0] * y1) / L[1][1]; // (9 - 1*4)/2 = 2.5
  const y = [y1, y2];

  // Backward: L^T x = y
  const x2 = y[1] / LT[1][1]; // 2.5/2 = 1.25
  const x1 = (y[0] - LT[0][1] * x2) / LT[0][0]; // (4 - 1*1.25)/2 = 1.375
  const x = [x1, x2];

  const cellSize = 45;

  const renderVector = (v: number[], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {v.map((val, i) => (
          <div key={i} className="flex items-center justify-center text-sm font-semibold m-0.5 rounded"
            style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
            {val.toFixed(2)}
          </div>
        ))}
      </div>
    </div>
  );

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j} className="flex items-center justify-center text-sm font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const steps = [
    { title: '问题设置', desc: 'Ax = b，A = LLᵀ' },
    { title: '前代 Ly = b', desc: '从上往下求 y' },
    { title: '回代 Lᵀx = y', desc: '从下往上求 x' },
    { title: '验证', desc: '检验 Ax = b' }
  ];

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Cholesky 求解演示</h3>
        <p className="text-sm text-slate-500">Ax = b → Ly = b → Lᵀx = y</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">求解步骤</div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={i} onClick={() => setStep(i)}
                  className={`flex-1 py-2 rounded text-xs font-medium transition ${
                    step === i ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>{i}</button>
              ))}
            </div>
            <div className="mt-3 bg-orange-50 rounded p-2">
              <div className="text-sm font-medium text-orange-700">{steps[step].title}</div>
              <div className="text-xs text-orange-600">{steps[step].desc}</div>
            </div>
          </div>

          {step >= 1 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-blue-700 mb-2">前代 Ly = b</div>
              <div className="text-xs font-mono bg-blue-50 rounded p-2 space-y-1">
                <div>y₁ = b₁/L₁₁ = {b[0]}/{L[0][0]} = <strong>{y1.toFixed(2)}</strong></div>
                <div>y₂ = (b₂ - L₂₁y₁)/L₂₂ = ({b[1]} - {L[1][0]}×{y1})/{L[1][1]} = <strong>{y2.toFixed(2)}</strong></div>
              </div>
            </div>
          )}

          {step >= 2 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-emerald-700 mb-2">回代 Lᵀx = y</div>
              <div className="text-xs font-mono bg-emerald-50 rounded p-2 space-y-1">
                <div>x₂ = y₂/Lᵀ₂₂ = {y2.toFixed(2)}/{LT[1][1]} = <strong>{x2.toFixed(2)}</strong></div>
                <div>x₁ = (y₁ - Lᵀ₁₂x₂)/Lᵀ₁₁ = ({y1} - {LT[0][1]}×{x2.toFixed(2)})/{LT[0][0]} = <strong>{x1.toFixed(2)}</strong></div>
              </div>
            </div>
          )}

          {step >= 3 && (
            <div className="bg-gradient-to-r from-orange-400 to-amber-400 rounded-lg p-4 text-white">
              <div className="text-sm opacity-90">解 x</div>
              <div className="text-2xl font-bold font-mono">[{x1.toFixed(2)}, {x2.toFixed(2)}]</div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-2 mb-4">
            {renderMatrix(L, 'L', '#fef3c7')}
            {renderMatrix(LT, 'Lᵀ', '#fef3c7')}
            {renderVector(b, 'b', '#dbeafe')}
          </div>

          {step >= 1 && (
            <div className="flex justify-center items-center gap-2 pt-3 border-t">
              <span className="text-sm text-blue-600">y =</span>
              {renderVector(y, '', '#bfdbfe')}
            </div>
          )}

          {step >= 2 && (
            <div className="flex justify-center items-center gap-2 pt-3 border-t">
              <span className="text-sm text-emerald-600">x =</span>
              {renderVector(x, '', '#a7f3d0')}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>Cholesky 求解</strong>：只需一个三角矩阵 L，两次代换即可。比 LU 节省存储和计算。
      </div>
    </div>
  );
}
