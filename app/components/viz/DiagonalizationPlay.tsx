'use client';
import { useState } from 'react';

export default function DiagonalizationPlay() {
  const [step, setStep] = useState(0);

  // Example: A = [[4, 1], [2, 3]]
  // Eigenvalues: λ1 = 5, λ2 = 2
  // Eigenvectors: v1 = [1, 1], v2 = [1, -2]
  const A = [[4, 1], [2, 3]];
  const lambda1 = 5, lambda2 = 2;
  const v1 = [1, 1], v2 = [1, -2];
  
  // Normalize (for display)
  const norm1 = Math.sqrt(v1[0]**2 + v1[1]**2);
  const norm2 = Math.sqrt(v2[0]**2 + v2[1]**2);
  
  const P = [[v1[0], v2[0]], [v1[1], v2[1]]];
  const D = [[lambda1, 0], [0, lambda2]];
  
  // P^-1
  const detP = P[0][0]*P[1][1] - P[0][1]*P[1][0];
  const Pinv = [[P[1][1]/detP, -P[0][1]/detP], [-P[1][0]/detP, P[0][0]/detP]];

  const cellSize = 45;

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j} className="flex items-center justify-center text-xs font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {Number.isInteger(val) ? val : val.toFixed(2)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const steps = [
    { title: '原矩阵 A', desc: '要对角化的矩阵' },
    { title: '求特征值', desc: 'det(A-λI)=0 → λ₁=5, λ₂=2' },
    { title: '求特征向量', desc: '(A-λI)v=0 → v₁, v₂' },
    { title: '构造 P 和 D', desc: 'P=[v₁,v₂], D=diag(λ₁,λ₂)' },
    { title: '验证 A=PDP⁻¹', desc: '对角化完成！' }
  ];

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 对角化分步演示</h3>
        <p className="text-sm text-slate-500">A = PDP⁻¹，将矩阵化为对角形式</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">对角化步骤</div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={i} onClick={() => setStep(i)}
                  className={`flex-1 py-1.5 rounded text-xs font-medium transition ${
                    step === i ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>{i}</button>
              ))}
            </div>
            <div className="mt-3 bg-teal-50 rounded p-2">
              <div className="text-sm font-medium text-teal-700">{steps[step].title}</div>
              <div className="text-xs text-teal-600">{steps[step].desc}</div>
            </div>
          </div>

          {step >= 1 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-rose-700 mb-2">特征值</div>
              <div className="flex gap-4 justify-center">
                <div className="bg-rose-50 rounded px-4 py-2">
                  <span className="text-rose-600">λ₁ = </span>
                  <span className="font-bold text-rose-700">{lambda1}</span>
                </div>
                <div className="bg-blue-50 rounded px-4 py-2">
                  <span className="text-blue-600">λ₂ = </span>
                  <span className="font-bold text-blue-700">{lambda2}</span>
                </div>
              </div>
            </div>
          )}

          {step >= 2 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-emerald-700 mb-2">特征向量</div>
              <div className="flex gap-4 justify-center text-sm">
                <div className="bg-rose-50 rounded px-3 py-2">
                  v₁ = [{v1[0]}, {v1[1]}]ᵀ
                </div>
                <div className="bg-blue-50 rounded px-3 py-2">
                  v₂ = [{v2[0]}, {v2[1]}]ᵀ
                </div>
              </div>
            </div>
          )}

          {step >= 4 && (
            <div className="bg-gradient-to-r from-teal-400 to-cyan-400 rounded-lg p-4 text-white">
              <div className="text-sm opacity-90">对角化公式</div>
              <div className="text-lg font-bold font-mono mt-1">A = PDP⁻¹</div>
              <div className="text-xs opacity-80 mt-1">等价于 D = P⁻¹AP</div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-2">
            {step >= 0 && renderMatrix(A, 'A', '#e0e7ff')}
            
            {step >= 4 && (
              <>
                <span className="text-lg text-slate-400">=</span>
                {renderMatrix(P, 'P', '#dcfce7')}
                {renderMatrix(D, 'D', '#fef3c7')}
                {renderMatrix(Pinv, 'P⁻¹', '#fce7f3')}
              </>
            )}
          </div>

          {step >= 3 && step < 4 && (
            <div className="mt-4 flex justify-center gap-4">
              {renderMatrix(P, 'P=[v₁,v₂]', '#dcfce7')}
              {renderMatrix(D, 'D', '#fef3c7')}
            </div>
          )}

          {step >= 4 && (
            <div className="mt-4 text-center text-sm text-emerald-600">
              ✓ 对角化成功！A 有 2 个线性无关的特征向量
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>对角化条件</strong>：矩阵有 n 个线性无关的特征向量时可对角化。对称矩阵总是可对角化。
      </div>
    </div>
  );
}
