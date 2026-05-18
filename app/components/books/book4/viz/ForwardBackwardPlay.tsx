'use client';
import { useState } from 'react';

export default function ForwardBackwardPlay() {
  const [step, setStep] = useState(0);

  // Example: Solve Ax = b where A = LU
  // L = [[1, 0], [2, 1]], U = [[4, 3], [0, -3]], b = [7, 8]
  const L = [[1, 0], [2, 1]];
  const U = [[4, 3], [0, -3]];
  const b = [7, 8];

  // Forward substitution: Ly = b
  const y1 = b[0] / L[0][0]; // y1 = 7
  const y2 = (b[1] - L[1][0] * y1) / L[1][1]; // y2 = 8 - 2*7 = -6
  const y = [y1, y2];

  // Backward substitution: Ux = y
  const x2 = y[1] / U[1][1]; // x2 = -6 / -3 = 2
  const x1 = (y[0] - U[0][1] * x2) / U[0][0]; // x1 = (7 - 3*2) / 4 = 0.25
  const x = [x1, x2];

  const cellSize = 50;

  const renderVector = (v: number[], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {v.map((val, i) => (
          <div key={i}
            className="flex items-center justify-center text-sm font-semibold m-0.5 rounded"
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
              <div key={j}
                className="flex items-center justify-center text-sm font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val.toFixed(1)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const steps = [
    { title: '问题设置', desc: '求解 Ax = b，其中 A = LU' },
    { title: '前代求解 Ly = b', desc: '从上往下，逐个求出 y' },
    { title: '回代求解 Ux = y', desc: '从下往上，逐个求出 x' },
    { title: '验证结果', desc: '检验 Ax = b' }
  ];

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 前代与回代求解</h3>
        <p className="text-sm text-slate-500">Ax = b 分两步：Ly = b（前代）→ Ux = y（回代）</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">求解步骤</div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={i} onClick={() => setStep(i)}
                  className={`flex-1 py-2 rounded text-xs font-medium transition ${
                    step === i ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {i}
                </button>
              ))}
            </div>
            <div className="mt-3 bg-emerald-50 rounded p-2">
              <div className="text-sm font-medium text-emerald-700">{steps[step].title}</div>
              <div className="text-xs text-emerald-600">{steps[step].desc}</div>
            </div>
          </div>

          {step >= 1 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-blue-700 mb-2">前代求解 Ly = b</div>
              <div className="text-xs font-mono bg-blue-50 rounded p-2 space-y-1">
                <div>y1 = b1 / L11 = {b[0]} / {L[0][0]} = <strong>{y1.toFixed(2)}</strong></div>
                <div>y2 = (b2 - L21*y1) / L22</div>
                <div className="pl-4">= ({b[1]} - {L[1][0]}*{y1}) / {L[1][1]} = <strong>{y2.toFixed(2)}</strong></div>
              </div>
            </div>
          )}

          {step >= 2 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-amber-700 mb-2">回代求解 Ux = y</div>
              <div className="text-xs font-mono bg-amber-50 rounded p-2 space-y-1">
                <div>x2 = y2 / U22 = {y2.toFixed(2)} / {U[1][1]} = <strong>{x2.toFixed(2)}</strong></div>
                <div>x1 = (y1 - U12*x2) / U11</div>
                <div className="pl-4">= ({y1} - {U[0][1]}*{x2.toFixed(2)}) / {U[0][0]} = <strong>{x1.toFixed(2)}</strong></div>
              </div>
            </div>
          )}

          {step >= 3 && (
            <div className="bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg p-4 text-white">
              <div className="text-sm opacity-90 mb-1">最终解</div>
              <div className="text-2xl font-bold font-mono">
                x = [{x1.toFixed(2)}, {x2.toFixed(2)}]
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-2 mb-4">
            {renderMatrix(L, 'L', '#dcfce7')}
            {renderMatrix(U, 'U', '#fef3c7')}
            {renderVector(b, 'b', '#dbeafe')}
          </div>

          {step >= 1 && (
            <div className="flex justify-center items-center gap-2 mb-4 pt-4 border-t">
              <div className="text-sm text-blue-600 font-medium">Ly = b →</div>
              {renderVector(y, 'y', '#bfdbfe')}
            </div>
          )}

          {step >= 2 && (
            <div className="flex justify-center items-center gap-2 pt-4 border-t">
              <div className="text-sm text-amber-600 font-medium">Ux = y →</div>
              {renderVector(x, 'x', '#fde68a')}
            </div>
          )}

          {step >= 3 && (
            <div className="mt-4 pt-4 border-t text-center">
              <div className="text-xs text-slate-500 mb-1">验证：Ax = LUx</div>
              <div className="text-sm text-emerald-600 font-medium">
                = [{(L[0][0]*U[0][0]*x1 + L[0][0]*U[0][1]*x2).toFixed(2)}, {(L[1][0]*U[0][0]*x1 + L[1][0]*U[0][1]*x2 + L[1][1]*U[1][1]*x2).toFixed(2)}] = b ✓
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>效率优势</strong>：一旦有 LU 分解，求解 Ax = b 只需 O(n 平方) 而非 O(n 立方)。
        对于多个右端向量 b，LU 只需算一次。
      </div>
    </div>
  );
}
