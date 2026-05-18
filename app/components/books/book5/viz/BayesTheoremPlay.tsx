'use client';
import { useState, useMemo } from 'react';

export default function BayesTheoremPlay() {
  // Adjustable probabilities for visualization
  const [priorA, setPriorA] = useState(0.3); // Pr(A)
  const [likelihoodBA, setLikelihoodBA] = useState(0.7); // Pr(B|A)
  const [priorB, setPriorB] = useState(0.4); // Pr(B)

  // Calculate derived probabilities
  const jointAB = priorA * likelihoodBA; // Pr(A∩B) = Pr(B|A) * Pr(A)
  const posteriorAB = jointAB / priorB; // Pr(A|B) = Pr(A∩B) / Pr(B)
  
  // Ensure valid probability (0-1)
  const validPosterior = Math.min(1, Math.max(0, posteriorAB));
  const isValid = jointAB <= priorB && priorB > 0;

  // SVG dimensions for Venn diagram
  const width = 300, height = 200;
  
  // Calculate circle sizes based on probabilities
  const maxR = 70;
  const rA = Math.sqrt(priorA) * maxR;
  const rB = Math.sqrt(priorB) * maxR;
  
  const cx1 = 110, cy = 100, cx2 = 190;

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 贝叶斯定理可视化</h3>
        <p className="text-sm text-slate-500">理解先验、似然、后验之间的关系</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">调整概率值</div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>先验 Pr(A)</span>
                  <span className="font-mono">{priorA.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={0.95}
                  step={0.05}
                  value={priorA}
                  onChange={(e) => setPriorA(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>
              
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>似然 Pr(B|A)</span>
                  <span className="font-mono">{likelihoodBA.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={0.95}
                  step={0.05}
                  value={likelihoodBA}
                  onChange={(e) => setLikelihoodBA(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>边缘 Pr(B)</span>
                  <span className="font-mono">{priorB.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={0.95}
                  step={0.05}
                  value={priorB}
                  onChange={(e) => setPriorB(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Result */}
          <div className={`rounded-lg p-4 ${isValid ? 'bg-violet-100' : 'bg-red-100'}`}>
            <div className="text-sm font-medium text-violet-800 mb-2">后验概率</div>
            <div className={`text-2xl font-mono font-bold ${isValid ? 'text-violet-700' : 'text-red-600'}`}>
              Pr(A|B) = {isValid ? validPosterior.toFixed(3) : '无效'}
            </div>
            {!isValid && (
              <div className="text-xs text-red-600 mt-1">
                Pr(A∩B) 不能大于 Pr(B)
              </div>
            )}
          </div>

          {/* Formula */}
          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">贝叶斯公式</div>
            <div className="text-xs text-violet-700 font-mono text-center">
              Pr(A|B) = Pr(B|A)×Pr(A) / Pr(B)
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Venn Diagram */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              概率关系图解
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-sm mx-auto">
              <rect x={10} y={10} width={width - 20} height={height - 20} fill="#fafafa" stroke="#e2e8f0" rx={8} />
              <text x={25} y={30} fontSize="12" fill="#64748b">Ω (=1)</text>

              {/* Circle A */}
              <circle cx={cx1} cy={cy} r={rA} fill="#6366f1" fillOpacity={0.3} stroke="#6366f1" strokeWidth={2} />
              
              {/* Circle B */}
              <circle cx={cx2} cy={cy} r={rB} fill="#f59e0b" fillOpacity={0.3} stroke="#f59e0b" strokeWidth={2} />
              
              {/* Intersection highlight */}
              {isValid && (
                <circle cx={(cx1 + cx2) / 2} cy={cy} r={Math.sqrt(jointAB) * maxR * 0.8} fill="#8b5cf6" fillOpacity={0.5} />
              )}

              {/* Labels */}
              <text x={cx1 - 30} y={cy - rA - 10} fontSize="12" fill="#6366f1" fontWeight="bold">A</text>
              <text x={cx1 - 35} y={cy - rA + 5} fontSize="10" fill="#6366f1">Pr={priorA.toFixed(2)}</text>
              
              <text x={cx2 + 10} y={cy - rB - 10} fontSize="12" fill="#f59e0b" fontWeight="bold">B</text>
              <text x={cx2 + 5} y={cy - rB + 5} fontSize="10" fill="#f59e0b">Pr={priorB.toFixed(2)}</text>

              {isValid && (
                <>
                  <text x={(cx1 + cx2) / 2 - 15} y={cy - 5} fontSize="10" fill="#8b5cf6" fontWeight="bold">A∩B</text>
                  <text x={(cx1 + cx2) / 2 - 20} y={cy + 10} fontSize="9" fill="#8b5cf6">{jointAB.toFixed(3)}</text>
                </>
              )}
            </svg>
          </div>

          {/* Calculation breakdown */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">计算步骤</div>
            
            <div className="space-y-2 font-mono text-sm">
              <div className="bg-indigo-50 rounded p-2 flex justify-between">
                <span className="text-indigo-700">① 先验 Pr(A)</span>
                <span className="text-indigo-600">{priorA.toFixed(2)}</span>
              </div>
              <div className="bg-amber-50 rounded p-2 flex justify-between">
                <span className="text-amber-700">② 似然 Pr(B|A)</span>
                <span className="text-amber-600">{likelihoodBA.toFixed(2)}</span>
              </div>
              <div className="bg-purple-50 rounded p-2 flex justify-between">
                <span className="text-purple-700">③ 联合 Pr(A∩B) = ①×②</span>
                <span className="text-purple-600">{jointAB.toFixed(3)}</span>
              </div>
              <div className="bg-emerald-50 rounded p-2 flex justify-between">
                <span className="text-emerald-700">④ 边缘 Pr(B)</span>
                <span className="text-emerald-600">{priorB.toFixed(2)}</span>
              </div>
              <div className={`rounded p-2 flex justify-between ${isValid ? 'bg-violet-100' : 'bg-red-50'}`}>
                <span className={isValid ? 'text-violet-700' : 'text-red-700'}>⑤ 后验 Pr(A|B) = ③÷④</span>
                <span className={`font-bold ${isValid ? 'text-violet-600' : 'text-red-600'}`}>
                  {isValid ? validPosterior.toFixed(3) : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          {/* Interpretation */}
          <div className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-lg p-3 text-sm">
            <strong className="text-violet-800">理解：</strong>
            <span className="text-violet-700">
              {isValid 
                ? `观测到 B 发生后，A 发生的概率从 ${(priorA * 100).toFixed(0)}% ${validPosterior > priorA ? '上升' : '下降'}到 ${(validPosterior * 100).toFixed(1)}%`
                : '请调整参数使 Pr(A∩B) ≤ Pr(B)'
              }
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>贝叶斯定理</strong>将<strong className="text-indigo-600">先验概率</strong> Pr(A) 
        通过<strong className="text-amber-600">似然</strong> Pr(B|A) 和<strong className="text-emerald-600">证据</strong> Pr(B) 
        更新为<strong className="text-violet-600">后验概率</strong> Pr(A|B)。这是机器学习的核心思想之一！
      </div>
    </div>
  );
}
