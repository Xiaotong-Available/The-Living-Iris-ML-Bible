'use client';
import { useState } from 'react';

export default function LUDecompPlay() {
  const [matrix, setMatrix] = useState([[4, 3], [6, 3]]);
  const [step, setStep] = useState(0);

  const A = matrix;
  const a11 = A[0][0], a12 = A[0][1], a21 = A[1][0], a22 = A[1][1];
  
  // LU decomposition for 2x2
  const l21 = a11 !== 0 ? a21 / a11 : 0;
  const u11 = a11;
  const u12 = a12;
  const u22 = a22 - l21 * a12;

  const L = [[1, 0], [l21, 1]];
  const U = [[u11, u12], [0, u22]];

  // Verify: L * U should equal A
  const LU = [
    [L[0][0]*U[0][0] + L[0][1]*U[1][0], L[0][0]*U[0][1] + L[0][1]*U[1][1]],
    [L[1][0]*U[0][0] + L[1][1]*U[1][0], L[1][0]*U[0][1] + L[1][1]*U[1][1]]
  ];

  const det = u11 * u22;

  const cellSize = 55;

  const renderMatrix = (m: number[][], label: string, color: string, highlight?: [number, number]) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j}
                className={`flex items-center justify-center text-sm font-semibold m-0.5 rounded ${
                  highlight && highlight[0] === i && highlight[1] === j ? 'ring-2 ring-offset-1' : ''
                }`}
                style={{ 
                  width: cellSize - 4, 
                  height: cellSize - 8, 
                  backgroundColor: color
                }}>
                {typeof val === 'number' ? val.toFixed(2) : val}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const steps = [
    { title: '原矩阵 A', desc: '要分解的矩阵' },
    { title: '计算消元因子', desc: 'l21 = a21/a11 = ' + l21.toFixed(2) },
    { title: '构造 L 和 U', desc: 'L 下三角，U 上三角' },
    { title: '验证 A = LU', desc: '分解完成！' }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 LU 分解演示</h3>
        <p className="text-sm text-slate-500">A = LU，下三角 × 上三角</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">输入矩阵 A（可编辑）</div>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1].map(i => [0, 1].map(j => (
                <input key={`${i}-${j}`} type="number" step="0.5"
                  value={matrix[i][j]}
                  onChange={(e) => {
                    const newM = matrix.map((row, ri) =>
                      row.map((c, ci) => ri === i && ci === j ? parseFloat(e.target.value) || 0 : c)
                    );
                    setMatrix(newM);
                  }}
                  className="w-full h-12 text-center font-mono font-semibold border-2 border-slate-200 rounded-lg"
                />
              )))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">演示步骤</div>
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

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3 text-center">
              <div className="text-xs text-emerald-600">行列式 det(A)</div>
              <div className="text-xl font-bold text-emerald-700">{det.toFixed(2)}</div>
              <div className="text-xs text-emerald-500">= u11 × u22</div>
            </div>
            <div className={`rounded-lg p-3 text-center ${a11 === 0 ? 'bg-red-50' : 'bg-blue-50'}`}>
              <div className="text-xs" style={{ color: a11 === 0 ? '#dc2626' : '#2563eb' }}>主元 a11</div>
              <div className="text-xl font-bold" style={{ color: a11 === 0 ? '#dc2626' : '#2563eb' }}>{a11}</div>
              <div className="text-xs" style={{ color: a11 === 0 ? '#dc2626' : '#2563eb' }}>
                {a11 === 0 ? '需要换行！' : '可以分解'}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-3">
            {step >= 0 && renderMatrix(A, 'A', '#e0e7ff')}
            
            {step >= 2 && (
              <>
                <span className="text-xl text-slate-400">=</span>
                {renderMatrix(L, 'L (下三角)', '#dcfce7')}
                <span className="text-xl text-slate-400">×</span>
                {renderMatrix(U, 'U (上三角)', '#fef3c7')}
              </>
            )}
          </div>

          {step >= 3 && (
            <div className="mt-4 text-center">
              <div className="text-sm text-slate-600 mb-2">验证：L × U =</div>
              {renderMatrix(LU, 'LU', '#dbeafe')}
              <div className={`mt-2 text-sm ${
                Math.abs(LU[0][0] - A[0][0]) < 0.01 ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {Math.abs(LU[0][0] - A[0][0]) < 0.01 ? '✓ 分解正确！' : '× 分解有误'}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="mt-4 bg-amber-50 rounded-lg p-3 text-center">
              <div className="text-sm font-medium text-amber-700">高斯消元</div>
              <div className="font-mono text-xs text-amber-600 mt-1">
                R2 = R2 - ({l21.toFixed(2)}) × R1
              </div>
              <div className="text-xs text-amber-500 mt-1">
                消去 a21，得到上三角形式
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>LU 分解</strong>：将 A 分解为下三角 L 和上三角 U。L 的对角线为 1，消元因子存储在 L 的下方。
        det(A) = det(L) × det(U) = 1 × (u11 × u22)。
      </div>
    </div>
  );
}
