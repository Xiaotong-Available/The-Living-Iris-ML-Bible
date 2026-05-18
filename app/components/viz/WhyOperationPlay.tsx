'use client';
import { useState } from 'react';

export default function WhyOperationPlay() {
  const [step, setStep] = useState(0);
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const scenarios = [
    {
      title: '🎯 场景一：判断相似度',
      question: '你有两篇文章的词向量 a 和 b。如何判断它们是否讨论相似的话题？',
      options: ['计算 a + b', '计算 a · b (内积)', '计算 a - b'],
      correct: 1,
      explanation: '内积（点积）可以衡量两个向量的相似程度！a·b = ‖a‖‖b‖cos θ，夹角越小越相似。'
    },
    {
      title: '🚀 场景二：移动物体',
      question: '游戏中角色在位置 p，你想让他向右移动 5 步、向上移动 3 步。怎么计算新位置？',
      options: ['p × [5, 3]', 'p + [5, 3]', 'p · [5, 3]'],
      correct: 1,
      explanation: '向量加法就是位移！新位置 = 原位置 + 位移向量。这就是平行四边形法则。'
    },
    {
      title: '📐 场景三：找垂直方向',
      question: '3D 游戏中有一个平面由向量 a 和 b 确定。如何找到垂直于这个平面的方向？',
      options: ['a + b', 'a · b', 'a × b (叉积)'],
      correct: 2,
      explanation: '叉积的结果垂直于两个输入向量！这就是为什么叉积在 3D 图形学中如此重要。'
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

  const scale = 25;
  const cx = 150, cy = 120;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-6">
        <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-300 text-sm mb-2">
          🎮 向量能做什么运算？
        </div>
        <h3 className="text-xl font-bold">不同的运算，解决不同的问题</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-4">
          <svg viewBox="0 0 300 240" className="w-full">
            <defs>
              <marker id="arrowWO1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowWO2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowWO3" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            {step === 0 && (
              <>
                {/* Two document vectors */}
                <line x1={cx} y1={cy} x2={cx + 80} y2={cy - 60} stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowWO1)" />
                <text x={cx + 90} y={cy - 55} fontSize="12" fill="#3b82f6">文章 a</text>
                
                <line x1={cx} y1={cy} x2={cx + 90} y2={cy - 40} stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowWO2)" />
                <text x={cx + 95} y={cy - 35} fontSize="12" fill="#10b981">文章 b</text>
                
                {/* Angle arc */}
                <path d={`M ${cx + 40} ${cy - 30} A 50 50 0 0 1 ${cx + 45} ${cy - 20}`}
                  fill="none" stroke="#f59e0b" strokeWidth="2" />
                <text x={cx + 55} y={cy - 15} fontSize="11" fill="#f59e0b">θ 小 = 相似</text>
                
                <circle cx={cx} cy={cy} r="4" fill="white" />
                
                <text x={cx} y={cy + 60} fontSize="11" fill="#94a3b8" textAnchor="middle">
                  内积 a·b = ‖a‖‖b‖cos θ
                </text>
              </>
            )}

            {step === 1 && (
              <>
                {/* Position vector */}
                <circle cx={cx - 50} cy={cy + 20} r="8" fill="#3b82f6" />
                <text x={cx - 50} y={cy + 45} fontSize="10" fill="#3b82f6" textAnchor="middle">原位置 p</text>
                
                {/* Displacement vector */}
                <line x1={cx - 50} y1={cy + 20} x2={cx + 50} y2={cy - 40}
                  stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowWO3)" strokeDasharray="6 3" />
                <text x={cx} y={cy - 10} fontSize="10" fill="#f59e0b">位移 [5, 3]</text>
                
                {/* New position */}
                <circle cx={cx + 50} cy={cy - 40} r="8" fill="#10b981" />
                <text x={cx + 50} y={cy - 55} fontSize="10" fill="#10b981" textAnchor="middle">新位置</text>
                
                <text x={cx} y={cy + 80} fontSize="11" fill="#94a3b8" textAnchor="middle">
                  新位置 = p + 位移
                </text>
              </>
            )}

            {step === 2 && (
              <>
                {/* 3D-ish plane */}
                <polygon points="80,140 220,140 250,80 110,80" fill="#3b82f620" stroke="#3b82f6" strokeWidth="2" />
                
                {/* Vectors a and b on the plane */}
                <line x1="150" y1="110" x2="210" y2="100" stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowWO1)" />
                <text x="215" y="95" fontSize="10" fill="#3b82f6">a</text>
                
                <line x1="150" y1="110" x2="180" y2="80" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowWO2)" />
                <text x="185" y="75" fontSize="10" fill="#10b981">b</text>
                
                {/* Normal vector (cross product) */}
                <line x1="150" y1="110" x2="150" y2="40" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowWO3)" />
                <text x="155" y="35" fontSize="10" fill="#f59e0b">a × b</text>
                
                <text x="150" y="180" fontSize="11" fill="#94a3b8" textAnchor="middle">
                  叉积 ⊥ 两个输入向量
                </text>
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
        <div className="mt-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-blue-300 mb-2">💡 核心洞察</div>
          <p className="text-slate-200">
            <strong>加法</strong>→位移，<strong>内积</strong>→相似度，<strong>叉积</strong>→垂直方向<br/>
            每种运算都有独特的几何意义和应用场景！
          </p>
        </div>
      )}
    </div>
  );
}
