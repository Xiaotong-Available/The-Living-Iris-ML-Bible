'use client';
import { useState } from 'react';

export default function MatrixMulStepByStep() {
  const A = [[1, 2], [3, 4]];
  const B = [[5, 6], [7, 8]];
  const [selectedRow, setSelectedRow] = useState(0);
  const [selectedCol, setSelectedCol] = useState(0);
  const [step, setStep] = useState(0);

  const row = A[selectedRow];
  const col = [B[0][selectedCol], B[1][selectedCol]];
  const products = [row[0] * col[0], row[1] * col[1]];
  const result = products[0] + products[1];

  const C = [
    [A[0][0]*B[0][0] + A[0][1]*B[1][0], A[0][0]*B[0][1] + A[0][1]*B[1][1]],
    [A[1][0]*B[0][0] + A[1][1]*B[1][0], A[1][0]*B[0][1] + A[1][1]*B[1][1]]
  ];

  const cellSize = 50;

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵乘法逐步计算器</h3>
        <p className="text-sm text-slate-500">点击结果矩阵的任意元素，查看它是如何计算出来的</p>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-4 mb-6">
        {/* Matrix A */}
        <div className="text-center">
          <div className="text-sm text-slate-500 mb-2">矩阵 A</div>
          <svg width={cellSize * 2 + 20} height={cellSize * 2 + 20}>
            <path d={`M 10 5 L 5 5 L 5 ${cellSize * 2 + 15} L 10 ${cellSize * 2 + 15}`} 
              fill="none" stroke="#374151" strokeWidth="2" />
            {A.map((row, i) => row.map((val, j) => (
              <g key={`a-${i}-${j}`}>
                <rect x={10 + j * cellSize} y={10 + i * cellSize} width={cellSize - 4} height={cellSize - 4}
                  fill={i === selectedRow ? '#fef3c7' : '#f8fafc'}
                  stroke={i === selectedRow ? '#f59e0b' : '#e2e8f0'} strokeWidth="2" rx="4" />
                <text x={10 + j * cellSize + cellSize / 2 - 2} y={10 + i * cellSize + cellSize / 2 + 5}
                  fontSize="16" fill={i === selectedRow ? '#b45309' : '#475569'} textAnchor="middle" fontWeight="600">
                  {val}
                </text>
              </g>
            )))}
            <path d={`M ${cellSize * 2 + 5} 5 L ${cellSize * 2 + 15} 5 L ${cellSize * 2 + 15} ${cellSize * 2 + 15} L ${cellSize * 2 + 5} ${cellSize * 2 + 15}`} 
              fill="none" stroke="#374151" strokeWidth="2" />
          </svg>
        </div>

        <div className="text-2xl text-slate-400">×</div>

        {/* Matrix B */}
        <div className="text-center">
          <div className="text-sm text-slate-500 mb-2">矩阵 B</div>
          <svg width={cellSize * 2 + 20} height={cellSize * 2 + 20}>
            <path d={`M 10 5 L 5 5 L 5 ${cellSize * 2 + 15} L 10 ${cellSize * 2 + 15}`} 
              fill="none" stroke="#374151" strokeWidth="2" />
            {B.map((row, i) => row.map((val, j) => (
              <g key={`b-${i}-${j}`}>
                <rect x={10 + j * cellSize} y={10 + i * cellSize} width={cellSize - 4} height={cellSize - 4}
                  fill={j === selectedCol ? '#dbeafe' : '#f8fafc'}
                  stroke={j === selectedCol ? '#3b82f6' : '#e2e8f0'} strokeWidth="2" rx="4" />
                <text x={10 + j * cellSize + cellSize / 2 - 2} y={10 + i * cellSize + cellSize / 2 + 5}
                  fontSize="16" fill={j === selectedCol ? '#1d4ed8' : '#475569'} textAnchor="middle" fontWeight="600">
                  {val}
                </text>
              </g>
            )))}
            <path d={`M ${cellSize * 2 + 5} 5 L ${cellSize * 2 + 15} 5 L ${cellSize * 2 + 15} ${cellSize * 2 + 15} L ${cellSize * 2 + 5} ${cellSize * 2 + 15}`} 
              fill="none" stroke="#374151" strokeWidth="2" />
          </svg>
        </div>

        <div className="text-2xl text-slate-400">=</div>

        {/* Result Matrix C */}
        <div className="text-center">
          <div className="text-sm text-slate-500 mb-2">结果 C = A×B（点击元素）</div>
          <svg width={cellSize * 2 + 20} height={cellSize * 2 + 20}>
            <path d={`M 10 5 L 5 5 L 5 ${cellSize * 2 + 15} L 10 ${cellSize * 2 + 15}`} 
              fill="none" stroke="#374151" strokeWidth="2" />
            {C.map((row, i) => row.map((val, j) => (
              <g key={`c-${i}-${j}`} 
                onClick={() => { setSelectedRow(i); setSelectedCol(j); setStep(0); }}
                className="cursor-pointer">
                <rect x={10 + j * cellSize} y={10 + i * cellSize} width={cellSize - 4} height={cellSize - 4}
                  fill={i === selectedRow && j === selectedCol ? '#dcfce7' : '#f8fafc'}
                  stroke={i === selectedRow && j === selectedCol ? '#22c55e' : '#e2e8f0'} strokeWidth="2" rx="4"
                  className="hover:fill-green-100 transition-colors" />
                <text x={10 + j * cellSize + cellSize / 2 - 2} y={10 + i * cellSize + cellSize / 2 + 5}
                  fontSize="16" fill={i === selectedRow && j === selectedCol ? '#15803d' : '#475569'} 
                  textAnchor="middle" fontWeight="600">
                  {val}
                </text>
              </g>
            )))}
            <path d={`M ${cellSize * 2 + 5} 5 L ${cellSize * 2 + 15} 5 L ${cellSize * 2 + 15} ${cellSize * 2 + 15} L ${cellSize * 2 + 5} ${cellSize * 2 + 15}`} 
              fill="none" stroke="#374151" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Calculation Detail */}
      <div className="bg-white rounded-lg p-5 shadow-sm">
        <div className="text-center mb-4">
          <span className="text-sm text-slate-500">计算 C</span>
          <span className="text-lg font-bold text-emerald-600 mx-1">[{selectedRow + 1},{selectedCol + 1}]</span>
          <span className="text-sm text-slate-500">= A 的第 {selectedRow + 1} 行 · B 的第 {selectedCol + 1} 列</span>
        </div>

        {/* Step buttons */}
        <div className="flex justify-center gap-2 mb-4">
          {[0, 1, 2, 3].map(s => (
            <button key={s} onClick={() => setStep(s)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                step === s ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}>
              {s === 0 ? '整体' : s === 3 ? '求和' : `第${s}项`}
            </button>
          ))}
        </div>

        {/* Visualization */}
        <div className="flex flex-wrap justify-center items-center gap-3 py-4">
          {step === 0 && (
            <>
              <div className="flex items-center gap-1 bg-amber-50 px-3 py-2 rounded-lg">
                <span className="text-amber-600 font-mono">[{row[0]}, {row[1]}]</span>
              </div>
              <span className="text-slate-400">·</span>
              <div className="flex flex-col items-center gap-1 bg-blue-50 px-3 py-2 rounded-lg">
                <span className="text-blue-600 font-mono">[{col[0]}]</span>
                <span className="text-blue-600 font-mono">[{col[1]}]</span>
              </div>
              <span className="text-slate-400">=</span>
              <div className="bg-emerald-100 px-4 py-2 rounded-lg">
                <span className="text-emerald-700 font-bold text-xl">{result}</span>
              </div>
            </>
          )}
          
          {step === 1 && (
            <>
              <div className="bg-amber-100 px-3 py-2 rounded-lg border-2 border-amber-400">
                <span className="text-amber-700 font-bold">{row[0]}</span>
              </div>
              <span className="text-slate-400">×</span>
              <div className="bg-blue-100 px-3 py-2 rounded-lg border-2 border-blue-400">
                <span className="text-blue-700 font-bold">{col[0]}</span>
              </div>
              <span className="text-slate-400">=</span>
              <div className="bg-purple-100 px-4 py-2 rounded-lg">
                <span className="text-purple-700 font-bold">{products[0]}</span>
              </div>
            </>
          )}
          
          {step === 2 && (
            <>
              <div className="bg-amber-100 px-3 py-2 rounded-lg border-2 border-amber-400">
                <span className="text-amber-700 font-bold">{row[1]}</span>
              </div>
              <span className="text-slate-400">×</span>
              <div className="bg-blue-100 px-3 py-2 rounded-lg border-2 border-blue-400">
                <span className="text-blue-700 font-bold">{col[1]}</span>
              </div>
              <span className="text-slate-400">=</span>
              <div className="bg-purple-100 px-4 py-2 rounded-lg">
                <span className="text-purple-700 font-bold">{products[1]}</span>
              </div>
            </>
          )}
          
          {step === 3 && (
            <>
              <div className="bg-purple-100 px-3 py-2 rounded-lg">
                <span className="text-purple-700 font-bold">{products[0]}</span>
              </div>
              <span className="text-slate-400 text-xl">+</span>
              <div className="bg-purple-100 px-3 py-2 rounded-lg">
                <span className="text-purple-700 font-bold">{products[1]}</span>
              </div>
              <span className="text-slate-400 text-xl">=</span>
              <div className="bg-emerald-200 px-5 py-3 rounded-lg border-2 border-emerald-500">
                <span className="text-emerald-800 font-bold text-2xl">{result}</span>
              </div>
            </>
          )}
        </div>

        <div className="text-center text-sm text-slate-500 mt-2">
          c<sub>{selectedRow + 1}{selectedCol + 1}</sub> = {row[0]}×{col[0]} + {row[1]}×{col[1]} = {products[0]} + {products[1]} = {result}
        </div>
      </div>
    </div>
  );
}
