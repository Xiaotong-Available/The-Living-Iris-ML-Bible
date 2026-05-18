'use client';
import { useState, useEffect } from 'react';

export default function GaussEliminationPlay() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // 3x3 matrix example
  const originalMatrix = [
    [2, 1, -1, 8],
    [-3, -1, 2, -11],
    [-2, 1, 2, -3]
  ];

  // Step-by-step elimination
  const steps = [
    {
      matrix: [[2, 1, -1, 8], [-3, -1, 2, -11], [-2, 1, 2, -3]],
      title: '原增广矩阵',
      operation: '[A|b]',
      pivot: [0, 0]
    },
    {
      matrix: [[2, 1, -1, 8], [0, 0.5, 0.5, 1], [-2, 1, 2, -3]],
      title: '消去 R2 的首元',
      operation: 'R2 + 1.5*R1',
      pivot: [0, 0]
    },
    {
      matrix: [[2, 1, -1, 8], [0, 0.5, 0.5, 1], [0, 2, 1, 5]],
      title: '消去 R3 的首元',
      operation: 'R3 + R1',
      pivot: [1, 1]
    },
    {
      matrix: [[2, 1, -1, 8], [0, 0.5, 0.5, 1], [0, 0, -1, 1]],
      title: '消去 R3 第二元',
      operation: 'R3 - 4*R2',
      pivot: [2, 2]
    },
    {
      matrix: [[2, 1, -1, 8], [0, 0.5, 0.5, 1], [0, 0, -1, 1]],
      title: '上三角形式完成',
      operation: '可以回代求解',
      pivot: null
    }
  ];

  useEffect(() => {
    if (isPlaying && step < steps.length - 1) {
      const timer = setTimeout(() => setStep(s => s + 1), 1500);
      return () => clearTimeout(timer);
    }
    if (step >= steps.length - 1) setIsPlaying(false);
  }, [isPlaying, step, steps.length]);

  const currentStep = steps[step];
  const cellSize = 50;

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 高斯消元法演示</h3>
        <p className="text-sm text-slate-500">逐步消元，化为上三角形式</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-700">演示控制</span>
              <button
                onClick={() => { setStep(0); setIsPlaying(true); }}
                className="px-3 py-1 text-xs bg-violet-500 text-white rounded-full hover:bg-violet-600">
                ▶ 播放
              </button>
            </div>
            <div className="flex gap-1">
              {steps.map((_, i) => (
                <button key={i} onClick={() => { setStep(i); setIsPlaying(false); }}
                  className={`flex-1 py-2 rounded text-xs font-medium transition ${
                    step === i ? 'bg-violet-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {i}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-violet-700 mb-2">{currentStep.title}</div>
            <div className="bg-violet-50 rounded p-3">
              <div className="text-xs text-violet-600 font-mono">{currentStep.operation}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">高斯消元原理</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>1. 选择主元（对角线元素）</div>
              <div>2. 用行变换消去下方元素</div>
              <div>3. 移动到下一列，重复</div>
              <div>4. 最终得到上三角矩阵 U</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-700 mb-1">LU 分解关系</div>
            <div className="text-xs text-violet-600">
              消元过程记录在 L 中，结果是 U。每次行变换的乘数就是 L 的元素。
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-center mb-3 text-sm text-slate-500">增广矩阵 [A|b]</div>
          <div className="flex justify-center">
            <div className="inline-block">
              <div className="border-l-2 border-r-2 border-slate-600 px-1">
                {currentStep.matrix.map((row, i) => (
                  <div key={i} className="flex">
                    {row.map((val, j) => {
                      const isPivot = currentStep.pivot && currentStep.pivot[0] === i && currentStep.pivot[1] === j;
                      const isEliminated = j < 3 && i > j && val === 0;
                      const isRHS = j === 3;
                      
                      return (
                        <div key={j}
                          className={`flex items-center justify-center text-sm font-semibold m-0.5 rounded transition-all ${
                            isPivot ? 'ring-2 ring-amber-400 ring-offset-1' : ''
                          }`}
                          style={{ 
                            width: cellSize - 4, 
                            height: cellSize - 8, 
                            backgroundColor: isRHS ? '#dbeafe' : isEliminated ? '#dcfce7' : isPivot ? '#fef3c7' : '#f1f5f9'
                          }}>
                          {val.toFixed(1)}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="flex justify-center mt-1">
                <div className="flex text-xs text-slate-400">
                  <span style={{ width: (cellSize - 4) * 3 + 6 }} className="text-center">A</span>
                  <span style={{ width: cellSize - 4 }} className="text-center">b</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded bg-amber-100 border border-amber-300"></div>
              <span className="text-slate-500">主元</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded bg-emerald-100 border border-emerald-300"></div>
              <span className="text-slate-500">已消元</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded bg-blue-100 border border-blue-300"></div>
              <span className="text-slate-500">右端</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心思想</strong>：通过行变换将矩阵化为上三角形式。消元过程的乘数构成 L，最终结果是 U。
        这就是 LU 分解的本质。
      </div>
    </div>
  );
}
