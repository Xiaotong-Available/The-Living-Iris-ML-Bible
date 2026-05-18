'use client';
import { useState } from 'react';

export default function WhyNormPlay() {
  const [step, setStep] = useState(0);
  const [userGuess, setUserGuess] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  // Scenario: You're at point A, need to get to point B
  const pointA = { x: 0, y: 0 };
  const pointB = { x: 4, y: 3 };

  const l1Dist = Math.abs(pointB.x) + Math.abs(pointB.y); // 7
  const l2Dist = Math.sqrt(pointB.x ** 2 + pointB.y ** 2); // 5
  const lInfDist = Math.max(Math.abs(pointB.x), Math.abs(pointB.y)); // 4

  const scale = 40;
  const ox = 60, oy = 200;

  const toScreen = (x: number, y: number) => ({
    x: ox + x * scale,
    y: oy - y * scale
  });

  const scenarios = [
    {
      title: '🚕 场景一：打车去朋友家',
      question: '从你家 A 到朋友家 B，出租车只能沿街道走（不能斜穿），距离是多少？',
      hint: '出租车只能横着或竖着走...',
      correct: 'l1',
      answer: `曼哈顿距离 = ${l1Dist} 个街区`,
      explanation: '城市街道是网格状的，只能横竖走，所以用 L¹ 范数！'
    },
    {
      title: '🚁 场景二：无人机直飞',
      question: '同样从 A 到 B，如果是无人机直线飞行，距离是多少？',
      hint: '无人机可以斜着飞...',
      correct: 'l2',
      answer: `欧氏距离 = ${l2Dist.toFixed(1)} 单位`,
      explanation: '直线最短！这就是我们熟悉的勾股定理，L² 范数。'
    },
    {
      title: '♟️ 场景三：国王走棋盘',
      question: '国际象棋的国王从 A 走到 B（可以斜走），最少需要几步？',
      hint: '国王每步可以往 8 个方向走一格...',
      correct: 'linf',
      answer: `切比雪夫距离 = ${lInfDist} 步`,
      explanation: '国王可以斜走，所以只需要 max(4,3)=4 步，这是 L∞ 范数！'
    }
  ];

  const currentScenario = scenarios[step];

  const handleGuess = (guess: string) => {
    setUserGuess(guess);
    setShowAnswer(true);
  };

  const nextStep = () => {
    if (step < scenarios.length - 1) {
      setStep(step + 1);
      setUserGuess(null);
      setShowAnswer(false);
    }
  };

  const reset = () => {
    setStep(0);
    setUserGuess(null);
    setShowAnswer(false);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-6">
        <div className="inline-block px-3 py-1 bg-amber-500/20 rounded-full text-amber-300 text-sm mb-2">
          🎮 先来玩个游戏
        </div>
        <h3 className="text-xl font-bold">同一段路，为什么「距离」不一样？</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Interactive Map */}
        <div className="bg-slate-800/50 rounded-xl p-4">
          <svg viewBox="0 0 300 250" className="w-full">
            {/* Grid - city blocks */}
            {Array.from({ length: 6 }).map((_, i) =>
              Array.from({ length: 5 }).map((_, j) => (
                <rect key={`${i}-${j}`}
                  x={ox + i * scale - scale / 2 + 2}
                  y={oy - (j + 1) * scale + 2}
                  width={scale - 4} height={scale - 4}
                  fill="#334155" rx="4" />
              ))
            )}

            {/* L1 path - Manhattan */}
            {(step === 0 || showAnswer) && (
              <path d={`M ${toScreen(0, 0).x} ${toScreen(0, 0).y} 
                        L ${toScreen(4, 0).x} ${toScreen(4, 0).y}
                        L ${toScreen(4, 3).x} ${toScreen(4, 3).y}`}
                fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round"
                opacity={step === 0 || userGuess === 'l1' ? 1 : 0.3} />
            )}

            {/* L2 path - Euclidean */}
            {(step === 1 || showAnswer) && (
              <line x1={toScreen(0, 0).x} y1={toScreen(0, 0).y}
                x2={toScreen(4, 3).x} y2={toScreen(4, 3).y}
                stroke="#3b82f6" strokeWidth="4" strokeLinecap="round"
                opacity={step === 1 || userGuess === 'l2' ? 1 : 0.3} />
            )}

            {/* L∞ path - diagonal then straight */}
            {(step === 2 || showAnswer) && (
              <path d={`M ${toScreen(0, 0).x} ${toScreen(0, 0).y}
                        L ${toScreen(3, 3).x} ${toScreen(3, 3).y}
                        L ${toScreen(4, 3).x} ${toScreen(4, 3).y}`}
                fill="none" stroke="#a855f7" strokeWidth="4" strokeLinecap="round"
                strokeDasharray="8 4"
                opacity={step === 2 || userGuess === 'linf' ? 1 : 0.3} />
            )}

            {/* Point A */}
            <circle cx={toScreen(0, 0).x} cy={toScreen(0, 0).y} r="12"
              fill="#10b981" stroke="white" strokeWidth="3" />
            <text x={toScreen(0, 0).x} y={toScreen(0, 0).y + 30}
              fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">你家 A</text>

            {/* Point B */}
            <circle cx={toScreen(4, 3).x} cy={toScreen(4, 3).y} r="12"
              fill="#ef4444" stroke="white" strokeWidth="3" />
            <text x={toScreen(4, 3).x} y={toScreen(4, 3).y - 18}
              fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">朋友家 B</text>

            {/* Coordinates label */}
            <text x={toScreen(4, 3).x + 20} y={toScreen(4, 3).y + 5}
              fontSize="10" fill="#94a3b8">(4, 3)</text>

            {/* Legend */}
            <g transform="translate(180, 20)">
              <rect x="0" y="0" width="12" height="4" fill="#fbbf24" rx="2" />
              <text x="18" y="5" fontSize="9" fill="#94a3b8">L¹ = {l1Dist}</text>
              
              <rect x="0" y="12" width="12" height="4" fill="#3b82f6" rx="2" />
              <text x="18" y="17" fontSize="9" fill="#94a3b8">L² = {l2Dist.toFixed(1)}</text>
              
              <rect x="0" y="24" width="12" height="4" fill="#a855f7" rx="2" />
              <text x="18" y="29" fontSize="9" fill="#94a3b8">L∞ = {lInfDist}</text>
            </g>
          </svg>
        </div>

        {/* Right: Question & Answer */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-2">{currentScenario.title}</div>
            <p className="text-slate-200 mb-3">{currentScenario.question}</p>
            <p className="text-slate-400 text-sm italic">{currentScenario.hint}</p>
          </div>

          {!showAnswer ? (
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => handleGuess('l1')}
                className="py-3 px-2 bg-amber-500/20 hover:bg-amber-500/40 border border-amber-500/50 rounded-lg text-amber-300 font-bold transition">
                {l1Dist}
              </button>
              <button onClick={() => handleGuess('l2')}
                className="py-3 px-2 bg-blue-500/20 hover:bg-blue-500/40 border border-blue-500/50 rounded-lg text-blue-300 font-bold transition">
                {l2Dist.toFixed(1)}
              </button>
              <button onClick={() => handleGuess('linf')}
                className="py-3 px-2 bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/50 rounded-lg text-purple-300 font-bold transition">
                {lInfDist}
              </button>
            </div>
          ) : (
            <div className={`rounded-xl p-4 ${userGuess === currentScenario.correct ? 'bg-emerald-500/20 border border-emerald-500/50' : 'bg-rose-500/20 border border-rose-500/50'}`}>
              <div className="font-bold mb-1">
                {userGuess === currentScenario.correct ? '✅ 正确！' : '❌ 不对哦~'}
              </div>
              <div className="text-lg font-bold text-white mb-2">{currentScenario.answer}</div>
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
                  🎉 完成！再玩一次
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
        <div className="mt-6 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-amber-300 mb-2">💡 发现了吗？</div>
          <p className="text-slate-200">
            <strong>同一段路，三种「距离」：7、5、4</strong>——完全不一样！<br/>
            不同场景需要不同的度量方式，这就是为什么我们需要学习<strong className="text-amber-300">「范数」</strong>。
          </p>
        </div>
      )}
    </div>
  );
}
