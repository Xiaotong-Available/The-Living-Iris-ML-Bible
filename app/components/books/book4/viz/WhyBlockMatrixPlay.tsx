'use client';
import { useState } from 'react';

export default function WhyBlockMatrixPlay() {
  const [step, setStep] = useState(0);
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const scenarios = [
    {
      title: '🖼️ 场景一：处理超大图像',
      question: '你要处理一张 10000×10000 的图像矩阵，内存装不下。怎么办？',
      options: ['换更大内存的电脑', '把图像切成小块分别处理', '压缩图像质量'],
      correct: 1,
      explanation: '分块处理！把大矩阵切成小块，逐块加载和计算。这就是分块矩阵的核心思想——"切豆腐"。'
    },
    {
      title: '⚡ 场景二：并行计算',
      question: '你有 4 个 GPU，想加速矩阵乘法 C = AB。如何分配任务？',
      options: ['每个 GPU 算 C 的 1/4 行', '每个 GPU 算 C 的一个子块', '只用一个 GPU'],
      correct: 1,
      explanation: '分块并行！把 A、B、C 都切成 2×2 子块，每个 GPU 负责计算 C 的一个子块。这就是分布式矩阵计算的基础。'
    },
    {
      title: '🔧 场景三：稀疏结构',
      question: '一个 1000×1000 矩阵，只有对角线附近的 4 个 100×100 子块非零。如何高效存储？',
      options: ['存完整的 1000×1000 矩阵', '只存 4 个非零子块', '转成列表存储'],
      correct: 1,
      explanation: '块对角矩阵！只存储非零子块，存储量从 100万 降到 4万。分块视角揭示了稀疏结构。'
    }
  ];

  const currentScenario = scenarios[step];

  const handleChoice = (index: number) => {
    setUserChoice(String(index));
    setShowAnswer(true);
  };

  const nextStep = () => {
    if (step < scenarios.length - 1) {
      setStep(step + 1);
      setUserChoice(null);
      setShowAnswer(false);
    }
  };

  const reset = () => {
    setStep(0);
    setUserChoice(null);
    setShowAnswer(false);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-6">
        <div className="inline-block px-3 py-1 bg-orange-500/20 rounded-full text-orange-300 text-sm mb-2">
          🎮 为什么要分块？
        </div>
        <h3 className="text-xl font-bold">大矩阵的处理艺术</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-4">
          <svg viewBox="0 0 300 220" className="w-full">
            {step === 0 && (
              <>
                <text x="150" y="20" fontSize="11" fill="#94a3b8" textAnchor="middle">10000×10000 图像矩阵</text>

                {/* Large matrix */}
                <rect x="40" y="40" width="100" height="100" fill="#3b82f620" stroke="#3b82f6" strokeWidth="2" rx="4" />
                <text x="90" y="95" fontSize="10" fill="#3b82f6" textAnchor="middle">太大了!</text>
                <text x="90" y="110" fontSize="8" fill="#64748b" textAnchor="middle">内存放不下</text>

                {/* Arrow */}
                <text x="160" y="90" fontSize="20" fill="#f59e0b">→</text>

                {/* Block matrix */}
                <g transform="translate(190, 40)">
                  <rect x="0" y="0" width="45" height="45" fill="#10b98130" stroke="#10b981" strokeWidth="1" rx="2" />
                  <rect x="50" y="0" width="45" height="45" fill="#10b98130" stroke="#10b981" strokeWidth="1" rx="2" />
                  <rect x="0" y="50" width="45" height="45" fill="#10b98130" stroke="#10b981" strokeWidth="1" rx="2" />
                  <rect x="50" y="50" width="45" height="45" fill="#10b98130" stroke="#10b981" strokeWidth="1" rx="2" />
                </g>
                <text x="235" y="160" fontSize="9" fill="#10b981" textAnchor="middle">切成小块</text>
                <text x="235" y="175" fontSize="8" fill="#64748b" textAnchor="middle">逐块处理</text>

                <text x="150" y="200" fontSize="10" fill="#94a3b8" textAnchor="middle">"切豆腐"思想</text>
              </>
            )}

            {step === 1 && (
              <>
                <text x="150" y="20" fontSize="11" fill="#94a3b8" textAnchor="middle">4 GPU 并行计算 C = AB</text>

                {/* 4 GPUs */}
                <g transform="translate(50, 50)">
                  <rect x="0" y="0" width="90" height="70" fill="#3b82f620" stroke="#3b82f6" strokeWidth="2" rx="4" />
                  <rect x="5" y="5" width="38" height="30" fill="#ef444430" stroke="#ef4444" strokeWidth="1" rx="2" />
                  <text x="24" y="24" fontSize="8" fill="#ef4444" textAnchor="middle">GPU1</text>
                  <rect x="47" y="5" width="38" height="30" fill="#f59e0b30" stroke="#f59e0b" strokeWidth="1" rx="2" />
                  <text x="66" y="24" fontSize="8" fill="#f59e0b" textAnchor="middle">GPU2</text>
                  <rect x="5" y="38" width="38" height="30" fill="#10b98130" stroke="#10b981" strokeWidth="1" rx="2" />
                  <text x="24" y="57" fontSize="8" fill="#10b981" textAnchor="middle">GPU3</text>
                  <rect x="47" y="38" width="38" height="30" fill="#8b5cf630" stroke="#8b5cf6" strokeWidth="1" rx="2" />
                  <text x="66" y="57" fontSize="8" fill="#8b5cf6" textAnchor="middle">GPU4</text>
                  <text x="45" y="85" fontSize="9" fill="#3b82f6" textAnchor="middle">结果矩阵 C</text>
                </g>

                {/* Arrow */}
                <text x="160" y="90" fontSize="14" fill="white">=</text>

                {/* A and B */}
                <g transform="translate(180, 50)">
                  <rect x="0" y="0" width="40" height="70" fill="#64748b30" stroke="#64748b" strokeWidth="1" rx="2" />
                  <text x="20" y="40" fontSize="9" fill="#64748b" textAnchor="middle">A</text>
                  <text x="50" y="40" fontSize="12" fill="white">×</text>
                  <rect x="60" y="15" width="50" height="40" fill="#64748b30" stroke="#64748b" strokeWidth="1" rx="2" />
                  <text x="85" y="40" fontSize="9" fill="#64748b" textAnchor="middle">B</text>
                </g>

                <text x="150" y="180" fontSize="10" fill="#94a3b8" textAnchor="middle">每个 GPU 计算 C 的一个子块</text>
                <text x="150" y="200" fontSize="9" fill="#64748b" textAnchor="middle">分块 = 并行的基础</text>
              </>
            )}

            {step === 2 && (
              <>
                <text x="150" y="20" fontSize="11" fill="#94a3b8" textAnchor="middle">块对角矩阵</text>

                {/* Sparse block diagonal matrix */}
                <g transform="translate(75, 40)">
                  <rect x="0" y="0" width="150" height="150" fill="#1e293b" stroke="#334155" strokeWidth="1" rx="4" />

                  {/* Diagonal blocks */}
                  <rect x="5" y="5" width="35" height="35" fill="#3b82f640" stroke="#3b82f6" strokeWidth="1" rx="2" />
                  <rect x="42" y="42" width="35" height="35" fill="#10b98140" stroke="#10b981" strokeWidth="1" rx="2" />
                  <rect x="79" y="79" width="35" height="35" fill="#f59e0b40" stroke="#f59e0b" strokeWidth="1" rx="2" />
                  <rect x="116" y="116" width="30" height="30" fill="#ef444440" stroke="#ef4444" strokeWidth="1" rx="2" />

                  {/* Zero regions label */}
                  <text x="100" y="30" fontSize="8" fill="#64748b">0</text>
                  <text x="30" y="100" fontSize="8" fill="#64748b">0</text>
                </g>

                <text x="150" y="205" fontSize="10" fill="#94a3b8" textAnchor="middle">只存非零子块，存储量↓ 96%</text>
              </>
            )}
          </svg>
        </div>

        {/* Right: Question */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-2">{currentScenario.title}</div>
            <p className="text-slate-200">{currentScenario.question}</p>
          </div>

          {!showAnswer ? (
            <div className="space-y-2">
              {currentScenario.options.map((opt, i) => (
                <button key={i} onClick={() => handleChoice(i)}
                  className="w-full py-3 px-4 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600 rounded-lg text-left transition">
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <div className={`rounded-xl p-4 ${Number(userChoice) === currentScenario.correct ? 'bg-emerald-500/20 border border-emerald-500/50' : 'bg-rose-500/20 border border-rose-500/50'}`}>
              <div className="font-bold mb-1">
                {Number(userChoice) === currentScenario.correct ? '✅ 正确！' : '❌ 再想想~'}
              </div>
              <p className="text-sm text-slate-300">{currentScenario.explanation}</p>
            </div>
          )}

          {showAnswer && (
            <div className="flex gap-2">
              {step < scenarios.length - 1 ? (
                <button onClick={nextStep} className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 rounded-lg font-bold transition">
                  下一题 →
                </button>
              ) : (
                <button onClick={reset} className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 rounded-lg font-bold transition">
                  🎉 完成！
                </button>
              )}
            </div>
          )}

          <div className="flex justify-center gap-2">
            {scenarios.map((_, i) => (
              <div key={i} className={`w-3 h-3 rounded-full ${i === step ? 'bg-cyan-400' : i < step ? 'bg-emerald-400' : 'bg-slate-600'}`} />
            ))}
          </div>
        </div>
      </div>

      {step === scenarios.length - 1 && showAnswer && (
        <div className="mt-6 bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-orange-300 mb-2">💡 分块矩阵的三大应用</div>
          <p className="text-slate-200">
            <strong>大规模计算</strong>（内存优化）+ <strong>并行加速</strong>（GPU/集群）+ <strong>稀疏存储</strong>（块对角）<br/>
            分块思想是高性能计算的基础！
          </p>
        </div>
      )}
    </div>
  );
}
