'use client';
import { useState } from 'react';

export default function BlockMulPlayground() {
  const [step, setStep] = useState(0);
  const [selectedBlock, setSelectedBlock] = useState<[number, number]>([0, 0]);

  // 2x2 block matrices
  const A = [
    [[[1, 2], [3, 4]], [[5], [6]]],
    [[[7, 8]], [[9]]]
  ];
  const B = [
    [[[1, 0], [0, 1]], [[2], [3]]],
    [[[4, 5]], [[6]]]
  ];

  // Block labels
  const blockLabels = {
    A: [['A₁₁', 'A₁₂'], ['A₂₁', 'A₂₂']],
    B: [['B₁₁', 'B₁₂'], ['B₂₁', 'B₂₂']],
    C: [['C₁₁', 'C₁₂'], ['C₂₁', 'C₂₂']]
  };

  const [i, j] = selectedBlock;

  const cellSize = 32;

  const renderBlockMatrix = (blocks: number[][][][], label: string, colors: string[][]) => (
    <div className="text-center">
      <div className="text-sm text-slate-500 mb-2">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-700 px-1">
        {blocks.map((blockRow, bi) => (
          <div key={bi} className="flex">
            {blockRow.map((block, bj) => (
              <div key={bj}
                className={`m-0.5 rounded ${
                  label === 'A' && bi === i ? 'ring-2 ring-amber-400' :
                  label === 'B' && bj === j ? 'ring-2 ring-blue-400' :
                  label === 'C' && bi === i && bj === j ? 'ring-2 ring-emerald-400' : ''
                }`}
                style={{ backgroundColor: colors[bi][bj] }}>
                {block.map((row, ri) => (
                  <div key={ri} className="flex">
                    {row.map((val, ci) => (
                      <div key={ci} 
                        className="w-7 h-7 flex items-center justify-center text-xs font-medium text-slate-700">
                        {val}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const colors = {
    A: [['#fef3c7', '#fde68a'], ['#fcd34d', '#fbbf24']],
    B: [['#dbeafe', '#bfdbfe'], ['#93c5fd', '#60a5fa']],
    C: [['#dcfce7', '#bbf7d0'], ['#86efac', '#4ade80']]
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 分块矩阵乘法演示</h3>
        <p className="text-sm text-slate-500">点击结果块，查看分块乘法的计算过程</p>
      </div>

      {/* Matrix display */}
      <div className="flex flex-wrap justify-center items-center gap-4 mb-6">
        {renderBlockMatrix(A, '分块矩阵 A', colors.A)}
        <div className="text-2xl text-slate-400">×</div>
        {renderBlockMatrix(B, '分块矩阵 B', colors.B)}
        <div className="text-2xl text-slate-400">=</div>
        {renderBlockMatrix([[[[0,0],[0,0]],[[0],[0]]],[[[0,0]],[[0]]]], '结果 C = AB', colors.C)}
      </div>

      {/* Block selector */}
      <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
        <div className="text-sm font-medium text-slate-700 mb-3">选择要计算的结果块</div>
        <div className="flex justify-center gap-2">
          {[[0, 0], [0, 1], [1, 0], [1, 1]].map(([bi, bj]) => (
            <button key={`${bi}-${bj}`}
              onClick={() => setSelectedBlock([bi, bj])}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                i === bi && j === bj
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}>
              C{bi + 1}{bj + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Calculation detail */}
      <div className="bg-white rounded-lg p-5 shadow-sm">
        <div className="text-center mb-4">
          <span className="text-lg font-bold text-emerald-600">C{i + 1}{j + 1}</span>
          <span className="text-slate-500 mx-2">=</span>
          <span className="text-slate-600">A 的第 {i + 1} 行块 × B 的第 {j + 1} 列块</span>
        </div>

        <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4">
          <div className="flex flex-wrap justify-center items-center gap-3 text-sm">
            <div className="bg-amber-100 px-3 py-2 rounded-lg border border-amber-300">
              <span className="font-semibold text-amber-700">A{i + 1}1</span>
            </div>
            <span className="text-slate-400">×</span>
            <div className="bg-blue-100 px-3 py-2 rounded-lg border border-blue-300">
              <span className="font-semibold text-blue-700">B1{j + 1}</span>
            </div>
            <span className="text-slate-400 text-lg">+</span>
            <div className="bg-amber-100 px-3 py-2 rounded-lg border border-amber-300">
              <span className="font-semibold text-amber-700">A{i + 1}2</span>
            </div>
            <span className="text-slate-400">×</span>
            <div className="bg-blue-100 px-3 py-2 rounded-lg border border-blue-300">
              <span className="font-semibold text-blue-700">B2{j + 1}</span>
            </div>
            <span className="text-slate-400">=</span>
            <div className="bg-emerald-100 px-3 py-2 rounded-lg border-2 border-emerald-400">
              <span className="font-bold text-emerald-700">C{i + 1}{j + 1}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center text-sm text-slate-600">
          <strong>公式</strong>：C<sub>ij</sub> = Σ<sub>k</sub> A<sub>ik</sub> · B<sub>kj</sub>（块乘法 + 块加法）
        </div>
      </div>

      <div className="mt-4 bg-gradient-to-r from-indigo-100 to-violet-100 rounded-lg p-4">
        <div className="text-sm font-medium text-indigo-700 mb-2">💡 关键理解</div>
        <div className="text-xs text-indigo-600 space-y-1">
          <div>• 分块乘法规则与元素乘法<strong>完全相同</strong>：行块 × 列块</div>
          <div>• 唯一区别：单个"元素"变成了"子矩阵"</div>
          <div>• 要求：A 的列分块方式 = B 的行分块方式</div>
        </div>
      </div>
    </div>
  );
}
