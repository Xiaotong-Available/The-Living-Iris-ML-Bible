'use client';
import { useState } from 'react';

export default function WhyVectorPlay() {
  const [step, setStep] = useState(0);
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  // Sample data: a flower with 4 measurements
  const flower = { sepalL: 5.1, sepalW: 3.5, petalL: 1.4, petalW: 0.2 };

  const scenarios = [
    {
      title: '🌸 场景一：描述一朵花',
      question: '这朵鸢尾花有 4 个测量值：花萼长 5.1cm、花萼宽 3.5cm、花瓣长 1.4cm、花瓣宽 0.2cm。如何用一个数学对象表示它？',
      options: ['一个数字', '四个独立的数字', '一个向量 [5.1, 3.5, 1.4, 0.2]ᵀ'],
      correct: 2,
      explanation: '向量把多个数值"打包"成一个整体！这朵花 = 一个 4 维向量。'
    },
    {
      title: '🎨 场景二：描述一种颜色',
      question: '电脑屏幕上的红色是 RGB(255, 0, 0)。这是什么？',
      options: ['三个独立的亮度值', '一个 3 维向量', '一个矩阵'],
      correct: 1,
      explanation: '每种颜色都是 3 维向量 [R, G, B]ᵀ！颜色混合 = 向量加法。'
    },
    {
      title: '📍 场景三：描述一个位置',
      question: 'GPS 显示你在 (经度 116.4, 纬度 39.9)。从数学角度，这是什么？',
      options: ['两个坐标', '一个 2 维向量', '一条线段'],
      correct: 1,
      explanation: '位置 = 向量！从原点指向该点的箭头。地球上每个位置都是一个向量。'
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
        <div className="inline-block px-3 py-1 bg-emerald-500/20 rounded-full text-emerald-300 text-sm mb-2">
          🎮 先来思考一个问题
        </div>
        <h3 className="text-xl font-bold">数据无处不在，如何表示它们？</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-4">
          <svg viewBox="0 0 300 250" className="w-full">
            {step === 0 && (
              <>
                {/* Flower illustration */}
                <ellipse cx="150" cy="100" rx="60" ry="30" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
                <ellipse cx="150" cy="100" rx="40" ry="20" fill="#fef3c7" />
                <ellipse cx="150" cy="140" rx="15" ry="35" fill="#ec4899" stroke="#be185d" strokeWidth="2" />
                <ellipse cx="150" cy="140" rx="10" ry="25" fill="#f9a8d4" />
                
                {/* Measurements */}
                <line x1="90" y1="100" x2="210" y2="100" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4" />
                <text x="215" y="105" fontSize="10" fill="#3b82f6">5.1cm</text>
                
                <line x1="150" y1="70" x2="150" y2="130" stroke="#10b981" strokeWidth="2" strokeDasharray="4" />
                <text x="155" y="65" fontSize="10" fill="#10b981">3.5cm</text>
                
                {/* Vector representation */}
                <text x="150" y="210" fontSize="12" fill="#94a3b8" textAnchor="middle">
                  → [5.1, 3.5, 1.4, 0.2]ᵀ
                </text>
              </>
            )}
            
            {step === 1 && (
              <>
                {/* RGB color cube simplified */}
                <rect x="100" y="50" width="100" height="100" fill="rgb(255, 0, 0)" stroke="white" strokeWidth="2" rx="8" />
                <text x="150" y="110" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">红色</text>
                
                {/* RGB values */}
                <g transform="translate(100, 170)">
                  <rect x="0" y="0" width="30" height="20" fill="#ef4444" rx="4" />
                  <text x="15" y="14" fontSize="10" fill="white" textAnchor="middle">255</text>
                  
                  <rect x="35" y="0" width="30" height="20" fill="#22c55e" rx="4" />
                  <text x="50" y="14" fontSize="10" fill="white" textAnchor="middle">0</text>
                  
                  <rect x="70" y="0" width="30" height="20" fill="#3b82f6" rx="4" />
                  <text x="85" y="14" fontSize="10" fill="white" textAnchor="middle">0</text>
                </g>
                
                <text x="150" y="220" fontSize="12" fill="#94a3b8" textAnchor="middle">
                  → [255, 0, 0]ᵀ
                </text>
              </>
            )}
            
            {step === 2 && (
              <>
                {/* Map illustration */}
                <rect x="50" y="30" width="200" height="150" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" rx="8" />
                
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map(i => (
                  <line key={`h${i}`} x1="50" y1={30 + i * 37.5} x2="250" y2={30 + i * 37.5} stroke="#3b82f640" strokeWidth="1" />
                ))}
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <line key={`v${i}`} x1={50 + i * 40} y1="30" x2={50 + i * 40} y2="180" stroke="#3b82f640" strokeWidth="1" />
                ))}
                
                {/* Location point */}
                <circle cx="180" cy="80" r="8" fill="#ef4444" stroke="white" strokeWidth="2" />
                <text x="190" y="75" fontSize="10" fill="#ef4444">📍 你在这里</text>
                
                {/* Origin */}
                <circle cx="50" cy="180" r="4" fill="#94a3b8" />
                <text x="55" y="195" fontSize="9" fill="#94a3b8">原点</text>
                
                {/* Vector arrow */}
                <line x1="50" y1="180" x2="180" y2="80" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowWV)" />
                <defs>
                  <marker id="arrowWV" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
                  </marker>
                </defs>
                
                <text x="150" y="220" fontSize="12" fill="#94a3b8" textAnchor="middle">
                  → [116.4, 39.9]ᵀ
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
                {Number(userChoice) === currentScenario.correct ? '✅ 正确！' : '❌ 不太对~'}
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
                  🎉 完成！再来一次
                </button>
              )}
            </div>
          )}

          {/* Progress */}
          <div className="flex justify-center gap-2">
            {scenarios.map((_, i) => (
              <div key={i} className={`w-3 h-3 rounded-full ${i === step ? 'bg-cyan-400' : i < step ? 'bg-emerald-400' : 'bg-slate-600'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Revelation */}
      {step === scenarios.length - 1 && showAnswer && (
        <div className="mt-6 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-emerald-300 mb-2">💡 发现了吗？</div>
          <p className="text-slate-200">
            花、颜色、位置、音频、图片、文字...所有数据都可以表示为<strong className="text-emerald-300">向量</strong>！<br/>
            这就是为什么向量是机器学习的<strong>基础语言</strong>。
          </p>
        </div>
      )}
    </div>
  );
}
