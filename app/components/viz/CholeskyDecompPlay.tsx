'use client';
import { useState } from 'react';

export default function CholeskyDecompPlay() {
  const [matrix, setMatrix] = useState([[4, 2], [2, 5]]);
  const [step, setStep] = useState(0);

  const A = matrix;
  const a = A[0][0], b = A[0][1], c = A[1][1];

  // Check if positive definite
  const det = a * c - b * b;
  const isPD = a > 0 && det > 0;

  // Cholesky: A = LL^T
  // L = [[l11, 0], [l21, l22]]
  const l11 = isPD ? Math.sqrt(a) : 0;
  const l21 = isPD && l11 > 0 ? b / l11 : 0;
  const l22 = isPD ? Math.sqrt(c - l21 * l21) : 0;

  const L = [[l11, 0], [l21, l22]];
  const LT = [[l11, l21], [0, l22]];

  // Verify
  const LLT = [
    [L[0][0]*LT[0][0], L[0][0]*LT[0][1]],
    [L[1][0]*LT[0][0] + L[1][1]*LT[1][0], L[1][0]*LT[0][1] + L[1][1]*LT[1][1]]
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
                className="flex items-center justify-center text-sm font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val.toFixed(2)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const steps = [
    { title: '对称正定矩阵 A', desc: '检查是否满足 Cholesky 条件' },
    { title: '计算 L11', desc: 'l11 = sqrt(a11) = ' + l11.toFixed(3) },
    { title: '计算 L21', desc: 'l21 = a21/l11 = ' + l21.toFixed(3) },
    { title: '计算 L22', desc: 'l22 = sqrt(a22 - l21 sq) = ' + l22.toFixed(3) },
    { title: '验证 A = LLT', desc: '分解完成！' }
  ];

  const presets = [
    { name: '正定', m: [[4, 2], [2, 5]] },
    { name: '单位阵', m: [[1, 0], [0, 1]] },
    { name: '相关矩阵', m: [[1, 0.8], [0.8, 1]] },
    { name: '非正定', m: [[1, 2], [2, 1]] }
  ];

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Cholesky 分解演示</h3>
        <p className="text-sm text-slate-500">A = LLT，下三角乘其转置</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">对称矩阵 A（可编辑）</div>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" step="0.5" value={matrix[0][0]}
                onChange={(e) => setMatrix([[parseFloat(e.target.value)||0, matrix[0][1]], [matrix[0][1], matrix[1][1]]])}
                className="h-12 text-center font-mono border-2 border-slate-200 rounded-lg" />
              <input type="number" step="0.5" value={matrix[0][1]}
                onChange={(e) => {
                  const v = parseFloat(e.target.value)||0;
                  setMatrix([[matrix[0][0], v], [v, matrix[1][1]]]);
                }}
                className="h-12 text-center font-mono border-2 border-slate-200 rounded-lg" />
              <input type="number" step="0.5" value={matrix[1][0]} disabled
                className="h-12 text-center font-mono border-2 border-slate-100 rounded-lg bg-slate-50" />
              <input type="number" step="0.5" value={matrix[1][1]}
                onChange={(e) => setMatrix([[matrix[0][0], matrix[0][1]], [matrix[0][1], parseFloat(e.target.value)||0]])}
                className="h-12 text-center font-mono border-2 border-slate-200 rounded-lg" />
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">对称矩阵：a21 = a12</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">预设矩阵</div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p, i) => (
                <button key={i} onClick={() => setMatrix(p.m)}
                  className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className={`rounded-lg p-3 ${isPD ? 'bg-emerald-100' : 'bg-red-100'}`}>
            <div className={`text-sm font-medium ${isPD ? 'text-emerald-700' : 'text-red-700'}`}>
              {isPD ? '✓ 正定矩阵，可分解' : '✗ 非正定，无法分解'}
            </div>
            <div className={`text-xs mt-1 ${isPD ? 'text-emerald-600' : 'text-red-600'}`}>
              det(A) = {det.toFixed(2)}, a11 = {a.toFixed(2)}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">分解步骤</div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={i} onClick={() => setStep(i)}
                  className={`flex-1 py-2 rounded text-xs font-medium transition ${
                    step === i ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {i}
                </button>
              ))}
            </div>
            <div className="mt-3 bg-amber-50 rounded p-2">
              <div className="text-sm font-medium text-amber-700">{steps[step].title}</div>
              <div className="text-xs text-amber-600">{steps[step].desc}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-3">
            {step >= 0 && renderMatrix(A, 'A', '#fef3c7')}
            
            {step >= 4 && isPD && (
              <>
                <span className="text-xl text-slate-400">=</span>
                {renderMatrix(L, 'L', '#dcfce7')}
                <span className="text-xl text-slate-400">×</span>
                {renderMatrix(LT, 'LT', '#dbeafe')}
              </>
            )}
          </div>

          {step >= 1 && step < 4 && isPD && (
            <div className="mt-4 text-center">
              <div className="text-sm text-slate-600 mb-2">构造中的 L</div>
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
                <div className="flex">
                  <div className={`w-12 h-10 flex items-center justify-center m-0.5 rounded ${step >= 1 ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                    {step >= 1 ? l11.toFixed(2) : '?'}
                  </div>
                  <div className="w-12 h-10 flex items-center justify-center bg-slate-100 m-0.5 rounded">0</div>
                </div>
                <div className="flex">
                  <div className={`w-12 h-10 flex items-center justify-center m-0.5 rounded ${step >= 2 ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                    {step >= 2 ? l21.toFixed(2) : '?'}
                  </div>
                  <div className={`w-12 h-10 flex items-center justify-center m-0.5 rounded ${step >= 3 ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                    {step >= 3 ? l22.toFixed(2) : '?'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step >= 4 && isPD && (
            <div className="mt-4 text-center">
              <div className="text-sm text-slate-600 mb-2">验证：LLT =</div>
              {renderMatrix(LLT, '', '#e0e7ff')}
              <div className="mt-2 text-sm text-emerald-600">
                {Math.abs(LLT[0][0] - A[0][0]) < 0.01 ? '✓ 分解正确！' : ''}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>Cholesky 优势</strong>：只需存储 L（节省一半空间），计算量是 LU 的一半，数值更稳定。
        常用于协方差矩阵、最小二乘正规方程。
      </div>
    </div>
  );
}
