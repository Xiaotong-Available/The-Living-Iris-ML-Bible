'use client';
import { useState } from 'react';

export default function WhyMatrixMulPlay() {
  const [step, setStep] = useState(0);
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const scenarios = [
    {
      title: '🎮 场景一：游戏角色变换',
      question: '角色先旋转 30°，再缩放 2 倍。如何用一次运算完成？',
      options: ['旋转矩阵 + 缩放矩阵', '缩放矩阵 × 旋转矩阵', '一个矩阵都不用'],
      correct: 1,
      explanation: '矩阵乘法 = 变换的复合！先旋转后缩放 = 缩放矩阵 × 旋转矩阵（从右往左读）'
    },
    {
      title: '🤖 场景二：神经网络前向传播',
      question: '输入 x 经过权重矩阵 W₁ 和 W₂ 两层，输出是什么？',
      options: ['W₁ + W₂ + x', 'W₂(W₁x)', 'W₁W₂x'],
      correct: 1,
      explanation: '神经网络 = 矩阵乘法链！y = W₂(W₁x)，先乘 W₁ 再乘 W₂。深度学习就是很多矩阵乘法。'
    },
    {
      title: '📊 场景三：推荐系统',
      question: '用户矩阵 U(100×10) 和物品矩阵 V(10×1000)。UV 得到什么？',
      options: ['10×10 的矩阵', '100×1000 的评分预测矩阵', '无法相乘'],
      correct: 1,
      explanation: 'UV = 100用户 × 1000物品的评分矩阵！这就是矩阵分解推荐的核心思想。'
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
        <div className="inline-block px-3 py-1 bg-pink-500/20 rounded-full text-pink-300 text-sm mb-2">
          🎮 矩阵乘法能做什么？
        </div>
        <h3 className="text-xl font-bold">线性代数中最重要的运算</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 rounded-xl p-4">
          <svg viewBox="0 0 300 220" className="w-full">
            {step === 0 && (
              <>
                <text x="150" y="20" fontSize="11" fill="#94a3b8" textAnchor="middle">变换复合</text>
                
                {/* Original square */}
                <rect x="30" y="80" width="40" height="40" fill="none" stroke="#3b82f6" strokeWidth="2" />
                <text x="50" y="140" fontSize="9" fill="#3b82f6" textAnchor="middle">原图</text>
                
                {/* Arrow 1 */}
                <text x="90" y="100" fontSize="14" fill="#f59e0b">→</text>
                <text x="90" y="115" fontSize="8" fill="#f59e0b">R(30°)</text>
                
                {/* Rotated */}
                <g transform="translate(130, 100) rotate(30)">
                  <rect x="-20" y="-20" width="40" height="40" fill="none" stroke="#f59e0b" strokeWidth="2" />
                </g>
                
                {/* Arrow 2 */}
                <text x="170" y="100" fontSize="14" fill="#10b981">→</text>
                <text x="170" y="115" fontSize="8" fill="#10b981">S(2×)</text>
                
                {/* Scaled and rotated */}
                <g transform="translate(240, 100) rotate(30) scale(1.5)">
                  <rect x="-20" y="-20" width="40" height="40" fill="none" stroke="#10b981" strokeWidth="2" />
                </g>
                
                <text x="150" y="180" fontSize="10" fill="#94a3b8" textAnchor="middle">S × R × x = 一步到位</text>
              </>
            )}
            
            {step === 1 && (
              <>
                <text x="150" y="20" fontSize="11" fill="#94a3b8" textAnchor="middle">神经网络前向传播</text>
                
                {/* Input */}
                <circle cx="40" cy="100" r="15" fill="#3b82f6" />
                <text x="40" y="105" fontSize="10" fill="white" textAnchor="middle">x</text>
                
                {/* W1 */}
                <rect x="80" y="80" width="40" height="40" fill="#f59e0b30" stroke="#f59e0b" strokeWidth="2" rx="4" />
                <text x="100" y="105" fontSize="10" fill="#f59e0b" textAnchor="middle">W₁</text>
                
                {/* Hidden */}
                <circle cx="160" cy="100" r="15" fill="#f59e0b" />
                <text x="160" y="105" fontSize="9" fill="white" textAnchor="middle">h</text>
                
                {/* W2 */}
                <rect x="190" y="80" width="40" height="40" fill="#10b98130" stroke="#10b981" strokeWidth="2" rx="4" />
                <text x="210" y="105" fontSize="10" fill="#10b981" textAnchor="middle">W₂</text>
                
                {/* Output */}
                <circle cx="270" cy="100" r="15" fill="#10b981" />
                <text x="270" y="105" fontSize="10" fill="white" textAnchor="middle">y</text>
                
                {/* Arrows */}
                <line x1="55" y1="100" x2="78" y2="100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowMM)" />
                <line x1="122" y1="100" x2="143" y2="100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowMM)" />
                <line x1="177" y1="100" x2="188" y2="100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowMM)" />
                <line x1="232" y1="100" x2="253" y2="100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowMM)" />
                
                <defs>
                  <marker id="arrowMM" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L6,3 z" fill="#64748b" />
                  </marker>
                </defs>
                
                <text x="150" y="160" fontSize="10" fill="#94a3b8" textAnchor="middle">y = W₂(W₁x)</text>
                <text x="150" y="180" fontSize="9" fill="#64748b" textAnchor="middle">深度学习 = 矩阵乘法链</text>
              </>
            )}
            
            {step === 2 && (
              <>
                <text x="150" y="20" fontSize="11" fill="#94a3b8" textAnchor="middle">推荐系统矩阵分解</text>
                
                {/* User matrix */}
                <rect x="20" y="60" width="50" height="80" fill="#3b82f620" stroke="#3b82f6" strokeWidth="2" rx="4" />
                <text x="45" y="105" fontSize="10" fill="#3b82f6" textAnchor="middle">U</text>
                <text x="45" y="155" fontSize="8" fill="#3b82f6" textAnchor="middle">100×10</text>
                
                {/* × */}
                <text x="90" y="105" fontSize="16" fill="white">×</text>
                
                {/* Item matrix */}
                <rect x="110" y="70" width="80" height="50" fill="#10b98120" stroke="#10b981" strokeWidth="2" rx="4" />
                <text x="150" y="100" fontSize="10" fill="#10b981" textAnchor="middle">V</text>
                <text x="150" y="135" fontSize="8" fill="#10b981" textAnchor="middle">10×1000</text>
                
                {/* = */}
                <text x="210" y="105" fontSize="16" fill="white">=</text>
                
                {/* Rating matrix */}
                <rect x="230" y="50" width="60" height="100" fill="#f59e0b20" stroke="#f59e0b" strokeWidth="2" rx="4" />
                <text x="260" y="105" fontSize="10" fill="#f59e0b" textAnchor="middle">R</text>
                <text x="260" y="165" fontSize="8" fill="#f59e0b" textAnchor="middle">100×1000</text>
                
                <text x="150" y="195" fontSize="9" fill="#64748b" textAnchor="middle">每个用户对每个物品的评分预测</text>
              </>
            )}
          </svg>
        </div>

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
        <div className="mt-6 bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-500/30 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-pink-300 mb-2">💡 矩阵乘法无处不在</div>
          <p className="text-slate-200">
            图形变换、神经网络、推荐系统、PageRank...<br/>
            <strong>掌握矩阵乘法 = 掌握现代计算的基础！</strong>
          </p>
        </div>
      )}
    </div>
  );
}
