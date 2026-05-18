'use client';
import { useState } from 'react';

export default function WhyVectorSpacePlay() {
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore');
  const [c1, setC1] = useState(1);
  const [c2, setC2] = useState(0.5);
  const [quizStep, setQuizStep] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userChoice, setUserChoice] = useState<number | null>(null);

  // Base vectors
  const v1 = { x: 2, y: 1 };
  const v2 = { x: 1, y: 2 };
  // Dependent vector (v3 = v1 + v2)
  const v3 = { x: 3, y: 3 };
  
  // Linear combination result
  const result = { x: c1 * v1.x + c2 * v2.x, y: c1 * v1.y + c2 * v2.y };

  const scale = 30;
  const cx = 150, cy = 150;

  const quizQuestions = [
    {
      title: '🎨 场景一：调色板',
      question: '你有红色 [255,0,0] 和蓝色 [0,0,255]。能调出绿色 [0,255,0] 吗？',
      options: ['能，绿色 = 红色 + 蓝色', '不能，绿色不在红蓝的线性组合中', '能，只要系数够大'],
      correct: 1,
      explanation: '红蓝的线性组合只能得到红蓝之间的颜色（紫色系），绿色「不在这个空间里」！需要第三个基色。'
    },
    {
      title: '📊 场景二：数据特征',
      question: '数据集有3个特征：身高、体重、BMI。BMI = 体重/身高²。建模需要保留几个特征？',
      options: ['3个都要', '2个就够（BMI是冗余的）', '1个就够'],
      correct: 1,
      explanation: 'BMI 可以由身高和体重计算出来，它是「线性相关」的！保留2个独立特征即可，这就是「基」的概念。'
    },
    {
      title: '🚀 场景三：机器人手臂',
      question: '2D平面上的机器人手臂只能沿 [1,0] 方向移动。它能到达点 (3, 2) 吗？',
      options: ['能，走3步再走2步', '不能，只能到达 x 轴上的点', '能，走斜线'],
      correct: 1,
      explanation: '一个向量的线性组合只能张成一条直线！要到达整个平面，需要两个「线性无关」的向量。'
    }
  ];

  const currentQ = quizQuestions[quizStep];

  const handleChoice = (idx: number) => {
    setUserChoice(idx);
    setShowAnswer(true);
  };

  const nextQuiz = () => {
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
      setShowAnswer(false);
      setUserChoice(null);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-purple-500/20 rounded-full text-purple-300 text-sm mb-2">
          🎮 向量空间：能到达哪里？
        </div>
        <h3 className="text-xl font-bold">线性组合的边界</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setMode('explore')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'explore' ? 'bg-purple-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🔬 探索模式
        </button>
        <button onClick={() => setMode('quiz')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'quiz' ? 'bg-purple-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🎯 挑战模式
        </button>
      </div>

      {mode === 'explore' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Interactive visualization */}
          <div className="bg-slate-800/50 rounded-xl p-4">
            <svg viewBox="0 0 300 300" className="w-full">
              {/* Grid */}
              {[-4,-3,-2,-1,0,1,2,3,4].map(i => (
                <g key={i}>
                  <line x1={cx + i * scale} y1="0" x2={cx + i * scale} y2="300" stroke="#334155" strokeWidth="0.5" />
                  <line x1="0" y1={cy - i * scale} x2="300" y2={cy - i * scale} stroke="#334155" strokeWidth="0.5" />
                </g>
              ))}
              
              {/* Axes */}
              <line x1="0" y1={cy} x2="300" y2={cy} stroke="#64748b" strokeWidth="1" />
              <line x1={cx} y1="0" x2={cx} y2="300" stroke="#64748b" strokeWidth="1" />

              {/* Span region (parallelogram) */}
              <polygon 
                points={`${cx},${cy} ${cx + 4*v1.x*scale},${cy - 4*v1.y*scale} ${cx + 4*(v1.x+v2.x)*scale},${cy - 4*(v1.y+v2.y)*scale} ${cx + 4*v2.x*scale},${cy - 4*v2.y*scale}`}
                fill="#8b5cf620" stroke="none"
              />
              <polygon 
                points={`${cx},${cy} ${cx - 4*v1.x*scale},${cy + 4*v1.y*scale} ${cx - 4*(v1.x+v2.x)*scale},${cy + 4*(v1.y+v2.y)*scale} ${cx - 4*v2.x*scale},${cy + 4*v2.y*scale}`}
                fill="#8b5cf620" stroke="none"
              />

              {/* Base vector v1 */}
              <line x1={cx} y1={cy} x2={cx + v1.x * scale} y2={cy - v1.y * scale}
                stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowVS1)" />
              <text x={cx + v1.x * scale + 10} y={cy - v1.y * scale} fontSize="12" fill="#3b82f6" fontWeight="bold">v₁</text>

              {/* Base vector v2 */}
              <line x1={cx} y1={cy} x2={cx + v2.x * scale} y2={cy - v2.y * scale}
                stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowVS2)" />
              <text x={cx + v2.x * scale + 10} y={cy - v2.y * scale} fontSize="12" fill="#10b981" fontWeight="bold">v₂</text>

              {/* Result vector */}
              <line x1={cx} y1={cy} x2={cx + result.x * scale} y2={cy - result.y * scale}
                stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowVS3)" />
              <circle cx={cx + result.x * scale} cy={cy - result.y * scale} r="5" fill="#f59e0b" />

              {/* Dashed lines showing construction */}
              <line x1={cx} y1={cy} x2={cx + c1 * v1.x * scale} y2={cy - c1 * v1.y * scale}
                stroke="#3b82f6" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
              <line x1={cx + c1 * v1.x * scale} y1={cy - c1 * v1.y * scale} 
                x2={cx + result.x * scale} y2={cy - result.y * scale}
                stroke="#10b981" strokeWidth="1" strokeDasharray="4" opacity="0.5" />

              <defs>
                <marker id="arrowVS1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
                </marker>
                <marker id="arrowVS2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
                </marker>
                <marker id="arrowVS3" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Labels */}
              <text x="20" y="20" fontSize="10" fill="#8b5cf6">紫色区域 = Span(v₁, v₂)</text>
              <text x="20" y="35" fontSize="10" fill="#94a3b8">线性组合能到达的所有点</text>
            </svg>
          </div>

          {/* Right: Controls */}
          <div className="space-y-4">
            <div className="bg-slate-700/50 rounded-xl p-4">
              <div className="text-amber-300 font-bold mb-3">🎛️ 调节系数，探索空间</div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-blue-400">c₁ (v₁ 的系数)</span>
                    <span className="font-mono">{c1.toFixed(1)}</span>
                  </div>
                  <input type="range" min="-2" max="2" step="0.1" value={c1}
                    onChange={e => setC1(Number(e.target.value))}
                    className="w-full accent-blue-500" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-emerald-400">c₂ (v₂ 的系数)</span>
                    <span className="font-mono">{c2.toFixed(1)}</span>
                  </div>
                  <input type="range" min="-2" max="2" step="0.1" value={c2}
                    onChange={e => setC2(Number(e.target.value))}
                    className="w-full accent-emerald-500" />
                </div>
              </div>

              <div className="mt-4 p-3 bg-slate-800 rounded-lg font-mono text-sm">
                <span className="text-amber-400">{c1.toFixed(1)}</span>
                <span className="text-blue-400">·v₁</span> + 
                <span className="text-amber-400"> {c2.toFixed(1)}</span>
                <span className="text-emerald-400">·v₂</span> = 
                <span className="text-amber-400"> [{result.x.toFixed(1)}, {result.y.toFixed(1)}]</span>
              </div>
            </div>

            <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-4">
              <div className="font-bold text-purple-300 mb-2">💡 你发现了吗？</div>
              <p className="text-sm text-slate-300">
                无论 c₁、c₂ 怎么调，结果向量<strong>只能在紫色区域内</strong>移动！<br/><br/>
                这个紫色区域就是 <strong>Span(v₁, v₂)</strong> —— v₁ 和 v₂ 的线性组合能「张成」的空间。
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Quiz Mode */
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-2">{currentQ.title}</div>
            <p className="text-slate-200">{currentQ.question}</p>
          </div>

          {!showAnswer ? (
            <div className="space-y-2">
              {currentQ.options.map((opt, i) => (
                <button key={i} onClick={() => handleChoice(i)}
                  className="w-full py-3 px-4 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600 rounded-lg text-left transition">
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className={`rounded-xl p-4 ${userChoice === currentQ.correct ? 'bg-emerald-500/20 border border-emerald-500/50' : 'bg-rose-500/20 border border-rose-500/50'}`}>
                <div className="font-bold mb-1">
                  {userChoice === currentQ.correct ? '✅ 正确！' : '❌ 再想想~'}
                </div>
                <p className="text-sm text-slate-300">{currentQ.explanation}</p>
              </div>

              {quizStep < quizQuestions.length - 1 ? (
                <button onClick={nextQuiz}
                  className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 rounded-lg font-bold transition">
                  下一题 →
                </button>
              ) : (
                <button onClick={() => { setQuizStep(0); setShowAnswer(false); setUserChoice(null); }}
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 rounded-lg font-bold transition">
                  🎉 完成！再来一次
                </button>
              )}
            </>
          )}

          <div className="flex justify-center gap-2">
            {quizQuestions.map((_, i) => (
              <div key={i} className={`w-3 h-3 rounded-full ${i === quizStep ? 'bg-cyan-400' : i < quizStep ? 'bg-emerald-400' : 'bg-slate-600'}`} />
            ))}
          </div>
        </div>
      )}

      {/* Final insight */}
      {mode === 'quiz' && quizStep === quizQuestions.length - 1 && showAnswer && (
        <div className="mt-6 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-purple-300 mb-2">💡 向量空间的核心问题</div>
          <p className="text-slate-200">
            <strong>线性组合能到达哪里？</strong>（Span）<br/>
            <strong>最少需要几个向量？</strong>（基）<br/>
            <strong>这些向量有冗余吗？</strong>（线性无关）
          </p>
        </div>
      )}
    </div>
  );
}
