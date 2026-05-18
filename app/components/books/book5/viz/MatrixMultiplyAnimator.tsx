'use client';
import React, { useState } from 'react';

export default function MatrixMultiplyAnimator() {
  const [step, setStep] = useState(0);

  const A = [
    [1, 2],
    [3, 4]
  ];
  const B = [
    [5, 6],
    [7, 8]
  ];

  const computeResult = (i: number, j: number) => {
    return A[i][0] * B[0][j] + A[i][1] * B[1][j];
  };

  const positions = [
    { i: 0, j: 0 },
    { i: 0, j: 1 },
    { i: 1, j: 0 },
    { i: 1, j: 1 }
  ];

  const currentPos = positions[step] || { i: 0, j: 0 };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">🔢 Matrix Multiplication Animation</h3>
        <p className="text-sm text-slate-600">Step-by-step matrix multiplication: C = A × B</p>
      </div>

      <div className="flex justify-center items-center gap-8 mb-6 bg-slate-50 rounded-xl p-6">
        <div>
          <div className="text-xs font-bold mb-2 text-center">Matrix A</div>
          {A.map((row, i) => (
            <div key={i} className="flex">
              {row.map((val, j) => (
                <div
                  key={j}
                  className={`w-12 h-12 flex items-center justify-center font-mono border border-slate-300 ${
                    i === currentPos.i ? 'bg-blue-200' : 'bg-white'
                  }`}
                >
                  {val}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="text-2xl font-bold">×</div>

        <div>
          <div className="text-xs font-bold mb-2 text-center">Matrix B</div>
          {B.map((row, i) => (
            <div key={i} className="flex">
              {row.map((val, j) => (
                <div
                  key={j}
                  className={`w-12 h-12 flex items-center justify-center font-mono border border-slate-300 ${
                    j === currentPos.j ? 'bg-green-200' : 'bg-white'
                  }`}
                >
                  {val}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="text-2xl font-bold">=</div>

        <div>
          <div className="text-xs font-bold mb-2 text-center">Result C</div>
          {positions.map((_, i) => (
            <div key={i} className="flex">
              {positions.slice(0, 2).map((_, j) => {
                const isComputed = step > i * 2 + j;
                const isCurrent = currentPos.i === i && currentPos.j === j;
                return (
                  <div
                    key={j}
                    className={`w-12 h-12 flex items-center justify-center font-mono border border-slate-300 ${
                      isCurrent ? 'bg-purple-300' : isComputed ? 'bg-purple-100' : 'bg-white'
                    }`}
                  >
                    {(isComputed || isCurrent) && computeResult(i, j)}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-4 mb-4">
        <div className="font-mono text-sm">
          C[{currentPos.i}][{currentPos.j}] = A[{currentPos.i}][0]×B[0][{currentPos.j}] + A[{currentPos.i}][1]×B[1][{currentPos.j}]
          <br/>
          = {A[currentPos.i][0]}×{B[0][currentPos.j]} + {A[currentPos.i][1]}×{B[1][currentPos.j]} = <strong>{computeResult(currentPos.i, currentPos.j)}</strong>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 disabled:opacity-50"
        >
          ← Previous
        </button>
        <button
          onClick={() => setStep(Math.min(3, step + 1))}
          disabled={step === 3}
          className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 disabled:opacity-50"
        >
          Next →
        </button>
        <button
          onClick={() => setStep(0)}
          className="ml-auto px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
