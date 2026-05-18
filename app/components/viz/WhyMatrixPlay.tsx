'use client';
import { useState } from 'react';

export default function WhyMatrixPlay() {
  const [step, setStep] = useState(0);
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const scenarios = [
    {
      title: '📊 场景一：存储数据',
      question: '你有 100 个用户，每个用户有 5 个特征（年龄、收入、评分...）。如何组织这些数据？',
      options: ['500 个独立变量', '100 个长度为 5 的向量', '一个 100×5 的矩阵'],
      correct: 2,
      explanation: '矩阵是组织数据的最佳方式！每行一个用户，每列一个特征。这就是数据科学中的「数据矩阵」。'
    },
    {
      title: '🔄 场景二：变换图像',
      question: '你想把一张图片旋转 45°。数学上怎么做？',
      options: ['每个像素单独计算', '乘以一个旋转矩阵', '用加法'],
      correct: 1,
      explanation: '矩阵乘法就是变换！旋转、缩放、剪切都可以用 2×2 矩阵表示。y = Ax'
    },
    {
      title: '🧠 场景三：神经网络',
      question: '神经网络的一层有 100 个输入神经元和 50 个输出神经元。权重怎么存？',
      options: ['150 个数字', '一个 50×100 的权重矩阵', '两个向量'],
      correct: 1,
      explanation: '神经网络的每一层就是矩阵乘法！输出 = W × 输入 + 偏置。深度学习 = 很多矩阵乘法。'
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
        <div className="inline-block px-3 py-1 bg-violet-500/20 rounded-full text-violet-300 text-sm mb-2">
          🎮 为什么需要矩阵？
        </div>
        <h3 className="text-xl font-bold">矩阵不只是数字表格</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-4">
          <svg viewBox="0 0 300 220" className="w-full">
            {step === 0 && (
              <>
                {/* Data matrix visualization */}
                <text x="150" y="20" fontSize="12" fill="#94a3b8" textAnchor="middle">100 用户 × 5 特征</text>
                
                {/* Matrix bracket left */}
                <path d="M 60 35 L 50 35 L 50 185 L 60 185" fill="none" stroke="white" strokeWidth="2" />
                {/* Matrix bracket right */}
                <path d="M 240 35 L 250 35 L 250 185 L 240 185" fill="none" stroke="white" strokeWidth="2" />
                
                {/* Matrix cells */}
                {[0,1,2,3,4].map((row) => (
                  [0,1,2,3,4].map((col) => (
                    <rect key={`${row}-${col}`} x={65 + col * 36} y={40 + row * 28} width="32" height="24" 
                      fill={row === 0 ? '#3b82f620' : '#1e293b'} stroke="#334155" rx="2" />
                  ))
                ))}
                
                {/* ... indicator */}
                <text x="150" y="180" fontSize="14" fill="#64748b" textAnchor="middle">...</text>
                
                {/* Labels */}
                <text x="30" y="55" fontSize="10" fill="#3b82f6">用户1</text>
                <text x="30" y="83" fontSize="10" fill="#64748b">用户2</text>
                <text x="75" y="200" fontSize="9" fill="#64748b">年龄</text>
                <text x="111" y="200" fontSize="9" fill="#64748b">收入</text>
                <text x="183" y="200" fontSize="9" fill="#64748b">...</text>
              </>
            )}
            
            {step === 1 && (
              <>
                {/* Before: square */}
                <rect x="40" y="60" width="60" height="60" fill="none" stroke="#3b82f6" strokeWidth="2" />
                <text x="70" y="140" fontSize="10" fill="#3b82f6" textAnchor="middle">原图</text>
                
                {/* Arrow */}
                <text x="130" y="95" fontSize="20" fill="#f59e0b">→</text>
                
                {/* Rotation matrix */}
                <text x="155" y="70" fontSize="9" fill="#f59e0b">× R(45°)</text>
                
                {/* After: rotated square */}
                <g transform="translate(200, 90) rotate(45)">
                  <rect x="-30" y="-30" width="60" height="60" fill="none" stroke="#10b981" strokeWidth="2" />
                </g>
                <text x="200" y="140" fontSize="10" fill="#10b981" textAnchor="middle">旋转后</text>
                
                {/* Formula */}
                <text x="150" y="180" fontSize="11" fill="#94a3b8" textAnchor="middle">
                  y = R × x
                </text>
              </>
            )}
            
            {step === 2 && (
              <>
                {/* Neural network layer */}
                <text x="150" y="20" fontSize="11" fill="#94a3b8" textAnchor="middle">神经网络的一层</text>
                
                {/* Input neurons */}
                {[0,1,2].map((i) => (
                  <circle key={`in-${i}`} cx="60" cy={60 + i * 40} r="12" fill="#3b82f6" />
                ))}
                <text x="60" y="175" fontSize="9" fill="#3b82f6" textAnchor="middle">输入(100)</text>
                
                {/* Weight matrix */}
                <rect x="110" y="50" width="80" height="100" fill="#f59e0b20" stroke="#f59e0b" strokeWidth="2" rx="4" />
                <text x="150" y="105" fontSize="12" fill="#f59e0b" textAnchor="middle">W</text>
                <text x="150" y="120" fontSize="9" fill="#f59e0b" textAnchor="middle">50×100</text>
                
                {/* Output neurons */}
                {[0,1].map((i) => (
                  <circle key={`out-${i}`} cx="240" cy={80 + i * 40} r="12" fill="#10b981" />
                ))}
                <text x="240" y="175" fontSize="9" fill="#10b981" textAnchor="middle">输出(50)</text>
                
                {/* Connections (simplified) */}
                <line x1="72" y1="60" x2="110" y2="75" stroke="#64748b" strokeWidth="1" opacity="0.5" />
                <line x1="72" y1="100" x2="110" y2="100" stroke="#64748b" strokeWidth="1" opacity="0.5" />
                <line x1="190" y1="80" x2="228" y2="80" stroke="#64748b" strokeWidth="1" opacity="0.5" />
                <line x1="190" y1="120" x2="228" y2="120" stroke="#64748b" strokeWidth="1" opacity="0.5" />
                
                <text x="150" y="200" fontSize="10" fill="#94a3b8" textAnchor="middle">output = W × input</text>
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
                <button onClick={nextStep}
                  className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 rounded-lg font-bold transition">
                  下一题 →
                </button>
              ) : (
                <button onClick={reset}
                  className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 rounded-lg font-bold transition">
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
        <div className="mt-6 bg-gradient-to-r from-violet-500/20 to-purple-500/20 border border-violet-500/30 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-violet-300 mb-2">💡 矩阵的三重身份</div>
          <p className="text-slate-200">
            <strong>数据容器</strong>（表格）+ <strong>线性变换</strong>（旋转/缩放）+ <strong>神经网络权重</strong><br/>
            掌握矩阵 = 掌握机器学习的计算核心！
          </p>
        </div>
      )}
    </div>
  );
}
