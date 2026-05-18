'use client';
import { useState } from 'react';

export default function EigenDecompPlay() {
  const [step, setStep] = useState(0);

  // Symmetric matrix for orthogonal diagonalization
  // A = QΛQ^T where Q is orthogonal
  const A = [[3, 1], [1, 2]];
  
  // Eigenvalues
  const lambda1 = (5 + Math.sqrt(5)) / 2; // ≈ 3.618
  const lambda2 = (5 - Math.sqrt(5)) / 2; // ≈ 1.382
  
  // Eigenvectors (normalized)
  const v1 = { x: 0.851, y: 0.526 };
  const v2 = { x: -0.526, y: 0.851 };
  
  const Q = [[v1.x, v2.x], [v1.y, v2.y]];
  const Lambda = [[lambda1, 0], [0, lambda2]];
  const QT = [[v1.x, v1.y], [v2.x, v2.y]];

  const cellSize = 48;

  const renderMatrix = (m: number[][], label: string, color: string, decimals: number = 2) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j}
                className="flex items-center justify-center text-xs font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val.toFixed(decimals)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const steps = [
    { title: '原矩阵 A', desc: '对称矩阵，可正交对角化' },
    { title: '特征值 Λ', desc: '对角矩阵，包含特征值' },
    { title: '特征向量 Q', desc: '正交矩阵，列为特征向量' },
    { title: '验证 A = QΛQ^T', desc: '分解完成！' }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 特征值分解演示</h3>
        <p className="text-sm text-slate-500">A = QΛQ^T，对称矩阵的正交对角化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">分解步骤</div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={i} onClick={() => setStep(i)}
                  className={`flex-1 py-2 rounded text-xs font-medium transition ${
                    step === i ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {i}
                </button>
              ))}
            </div>
            <div className="mt-3 bg-indigo-50 rounded p-2">
              <div className="text-sm font-medium text-indigo-700">{steps[step].title}</div>
              <div className="text-xs text-indigo-600">{steps[step].desc}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">分解公式</div>
            <div className="text-center text-2xl font-bold text-indigo-600 mb-2">
              A = QΛQ<sup>T</sup>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• Q：特征向量矩阵（正交）</div>
              <div>• Λ：特征值对角矩阵</div>
              <div>• Q<sup>T</sup> = Q<sup>-1</sup>（正交矩阵性质）</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-rose-50 rounded-lg p-3 text-center">
              <div className="text-xs text-rose-600">λ1</div>
              <div className="text-xl font-bold text-rose-700">{lambda1.toFixed(3)}</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 text-center">
              <div className="text-xs text-blue-600">λ2</div>
              <div className="text-xl font-bold text-blue-700">{lambda2.toFixed(3)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">正交性验证</div>
            <div className="text-xs font-mono bg-slate-50 rounded p-2">
              Q<sup>T</sup>Q = I ✓<br/>
              v1 · v2 = {(v1.x * v2.x + v1.y * v2.y).toFixed(4)} ≈ 0 ✓
            </div>
          </div>
        </div>

        {/* Matrix decomposition display */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-2">
            {step >= 0 && renderMatrix(A, 'A', '#e0e7ff')}
            
            {step >= 3 && (
              <>
                <span className="text-lg text-slate-400">=</span>
                {renderMatrix(Q, 'Q', '#dcfce7')}
                <span className="text-lg text-slate-400">×</span>
                {renderMatrix(Lambda, 'Λ', '#fef3c7')}
                <span className="text-lg text-slate-400">×</span>
                {renderMatrix(QT, 'Q^T', '#dbeafe')}
              </>
            )}
          </div>

          {step === 1 && (
            <div className="mt-4 flex justify-center">
              {renderMatrix(Lambda, 'Λ (特征值)', '#fef3c7')}
            </div>
          )}

          {step === 2 && (
            <div className="mt-4 flex justify-center gap-4">
              {renderMatrix(Q, 'Q (特征向量)', '#dcfce7')}
              <div className="text-xs text-slate-500 self-center">
                列1 = v1<br/>列2 = v2
              </div>
            </div>
          )}

          {step >= 3 && (
            <div className="mt-4 text-center text-sm text-emerald-600">
              ✓ 分解验证成功！
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>分解意义</strong>：特征分解揭示了矩阵的本质结构。
        A的作用 = 先变换到特征向量坐标系(Q^T) → 沿各轴缩放(Λ) → 变换回原坐标系(Q)。
      </div>
    </div>
  );
}
