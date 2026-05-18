'use client';
import { useState } from 'react';

export default function WhyLagrangePlay() {
  const [constraintRadius, setConstraintRadius] = useState(1.5);
  const [showSolution, setShowSolution] = useState(false);
  const [mode, setMode] = useState<'intuition' | 'tangent'>('intuition');

  // Function: f(x,y) = x + y (linear - maximize sum)
  // Constraint: g(x,y) = x² + y² = r² (circle)
  // Solution: x = y = r/√2
  
  const r = constraintRadius;
  const optimalX = r / Math.sqrt(2);
  const optimalY = r / Math.sqrt(2);
  const optimalValue = optimalX + optimalY;

  const scale = 50;
  const cx = 150, cy = 150;

  // Level curves of f(x,y) = x + y = c
  const levelCurves = [-2, -1, 0, 1, 1.5, 2, 2.5];

  // Gradient of f at optimal point
  const gradF = { x: 1, y: 1 }; // ∇f = [1, 1]
  // Gradient of g at optimal point
  const gradG = { x: 2 * optimalX, y: 2 * optimalY }; // ∇g = [2x, 2y]

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-violet-500/20 rounded-full text-violet-300 text-sm mb-2">
          🎮 带约束的优化问题
        </div>
        <h3 className="text-xl font-bold">在圆上找 x + y 最大的点</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setMode('intuition')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'intuition' ? 'bg-violet-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          💡 直观理解
        </button>
        <button onClick={() => setMode('tangent')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'tangent' ? 'bg-violet-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📐 切线条件
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 300" className="w-full">
            {/* Background */}
            <rect x="0" y="0" width="300" height="300" fill="#1e293b" rx="8" />
            
            {/* Level curves of f(x,y) = x + y = c */}
            {levelCurves.map((c, i) => {
              // Line x + y = c → y = c - x
              const x1 = -3, y1 = c - x1;
              const x2 = 3, y2 = c - x2;
              const isOptimal = Math.abs(c - optimalValue) < 0.2;
              return (
                <line key={i}
                  x1={cx + x1 * scale} y1={cy - y1 * scale}
                  x2={cx + x2 * scale} y2={cy - y2 * scale}
                  stroke={isOptimal && showSolution ? '#f59e0b' : `hsl(${200 + c * 30}, 60%, 50%)`}
                  strokeWidth={isOptimal && showSolution ? 2 : 1}
                  opacity={0.6}
                />
              );
            })}

            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#475569" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#475569" strokeWidth="1" />
            <text x="265" y={cy - 5} fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="35" fontSize="10" fill="#64748b">y</text>

            {/* Constraint circle */}
            <circle cx={cx} cy={cy} r={r * scale}
              fill="none" stroke="#8b5cf6" strokeWidth="3" />

            {/* Optimal point */}
            {showSolution && (
              <>
                <circle cx={cx + optimalX * scale} cy={cy - optimalY * scale}
                  r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
                
                {/* Gradient arrows at optimal point */}
                {mode === 'tangent' && (
                  <>
                    {/* ∇f */}
                    <line 
                      x1={cx + optimalX * scale} y1={cy - optimalY * scale}
                      x2={cx + optimalX * scale + gradF.x * 30} 
                      y2={cy - optimalY * scale - gradF.y * 30}
                      stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowLF)" />
                    <text x={cx + optimalX * scale + gradF.x * 35} y={cy - optimalY * scale - gradF.y * 35}
                      fontSize="10" fill="#10b981">∇f</text>
                    
                    {/* ∇g */}
                    <line 
                      x1={cx + optimalX * scale} y1={cy - optimalY * scale}
                      x2={cx + optimalX * scale + gradG.x * 15} 
                      y2={cy - optimalY * scale - gradG.y * 15}
                      stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowLG)" />
                    <text x={cx + optimalX * scale + gradG.x * 18} y={cy - optimalY * scale - gradG.y * 18}
                      fontSize="10" fill="#ef4444">∇g</text>
                  </>
                )}

                {/* Opposite optimal point (minimum) */}
                <circle cx={cx - optimalX * scale} cy={cy + optimalY * scale}
                  r="6" fill="#64748b" stroke="white" strokeWidth="1" />
              </>
            )}

            <defs>
              <marker id="arrowLF" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowLG" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#ef4444" />
              </marker>
            </defs>

            {/* Labels */}
            <text x="20" y="25" fontSize="10" fill="#94a3b8">最大化 f(x,y) = x + y</text>
            <text x="20" y="40" fontSize="10" fill="#8b5cf6">约束 x² + y² = {(r*r).toFixed(2)}</text>
            {showSolution && (
              <text x="20" y="280" fontSize="10" fill="#f59e0b">
                最优点 ({optimalX.toFixed(2)}, {optimalY.toFixed(2)}), f = {optimalValue.toFixed(2)}
              </text>
            )}
          </svg>
        </div>

        {/* Right: Controls & Explanation */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">🎯 问题设定</div>
            <div className="text-sm text-slate-300 space-y-2 mb-4">
              <p><strong>目标</strong>：最大化 f(x,y) = x + y</p>
              <p><strong>约束</strong>：x² + y² = r²（点必须在圆上）</p>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>约束圆半径 r</span>
                <span className="font-mono">{constraintRadius.toFixed(1)}</span>
              </div>
              <input type="range" min="0.5" max="2" step="0.1" value={constraintRadius}
                onChange={e => setConstraintRadius(Number(e.target.value))}
                className="w-full accent-violet-500" />
            </div>

            <button onClick={() => setShowSolution(!showSolution)}
              className={`w-full py-2 rounded-lg font-medium transition ${showSolution ? 'bg-amber-500' : 'bg-violet-500 hover:bg-violet-400'}`}>
              {showSolution ? '🎉 最优解已显示' : '👀 显示最优解'}
            </button>
          </div>

          {mode === 'intuition' ? (
            <div className="bg-violet-500/20 border border-violet-500/30 rounded-xl p-4">
              <div className="font-bold text-violet-300 mb-2">💡 直观理解</div>
              <p className="text-sm text-slate-300">
                斜线是 x + y = c 的等高线。<br/>
                <strong>往右上移动</strong>，c 增大。<br/>
                最优点 = 等高线<strong>刚好与圆相切</strong>的地方！<br/>
                再往右上就会离开圆（违反约束）。
              </p>
            </div>
          ) : (
            <div className="bg-violet-500/20 border border-violet-500/30 rounded-xl p-4">
              <div className="font-bold text-violet-300 mb-2">📐 拉格朗日条件</div>
              <p className="text-sm text-slate-300">
                在最优点，<strong>∇f 和 ∇g 平行</strong>！<br/>
                即 ∇f = λ·∇g（存在乘子 λ）<br/><br/>
                因为如果不平行，沿约束曲线还能改进 f。
              </p>
            </div>
          )}

          {showSolution && (
            <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl p-4">
              <div className="font-bold text-emerald-300 mb-2">✅ 验证</div>
              <div className="text-sm text-slate-300 font-mono space-y-1">
                <div>∇f = [1, 1]</div>
                <div>∇g = [2x, 2y] = [{(2*optimalX).toFixed(2)}, {(2*optimalY).toFixed(2)}]</div>
                <div>∇f = λ·∇g → λ = {(1/(2*optimalX)).toFixed(2)}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-violet-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🎯</div>
          <div className="font-bold text-violet-300">目标函数</div>
          <div className="text-xs text-slate-400">max f(x) s.t. g(x)=0</div>
        </div>
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔗</div>
          <div className="font-bold text-amber-300">拉格朗日条件</div>
          <div className="text-xs text-slate-400">∇f = λ·∇g</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📐</div>
          <div className="font-bold text-emerald-300">几何意义</div>
          <div className="text-xs text-slate-400">等高线与约束相切</div>
        </div>
      </div>
    </div>
  );
}
