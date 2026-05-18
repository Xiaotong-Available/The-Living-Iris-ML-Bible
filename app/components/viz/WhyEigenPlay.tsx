'use client';
import { useState, useEffect } from 'react';

export default function WhyEigenPlay() {
  const [mode, setMode] = useState<'transform' | 'power'>('transform');
  const [iteration, setIteration] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [angle, setAngle] = useState(30);

  // Matrix A (has eigenvalues 2 and 0.5)
  const A = [[1.5, 0.5], [0.5, 1.5]];
  
  // Eigenvectors
  const e1 = { x: 1 / Math.sqrt(2), y: 1 / Math.sqrt(2) };  // eigenvalue 2
  const e2 = { x: 1 / Math.sqrt(2), y: -1 / Math.sqrt(2) }; // eigenvalue 0.5

  // Regular vector (not eigenvector)
  const rad = (angle * Math.PI) / 180;
  const v = { x: Math.cos(rad), y: Math.sin(rad) };

  // Apply matrix transformation
  const transform = (vec: { x: number; y: number }) => ({
    x: A[0][0] * vec.x + A[0][1] * vec.y,
    y: A[1][0] * vec.x + A[1][1] * vec.y
  });

  // Power iteration
  const [powerVec, setPowerVec] = useState({ x: 0.6, y: 0.8 });
  
  useEffect(() => {
    if (mode === 'power' && isAnimating && iteration < 10) {
      const timer = setTimeout(() => {
        const newVec = transform(powerVec);
        const norm = Math.sqrt(newVec.x ** 2 + newVec.y ** 2);
        setPowerVec({ x: newVec.x / norm, y: newVec.y / norm });
        setIteration(i => i + 1);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [mode, isAnimating, iteration, powerVec]);

  const resetPower = () => {
    setPowerVec({ x: 0.6, y: 0.8 });
    setIteration(0);
    setIsAnimating(false);
  };

  const scale = 80;
  const cx = 150, cy = 120;

  // Check if current vector is close to eigenvector
  const transformed = transform(v);
  const transformedNorm = Math.sqrt(transformed.x ** 2 + transformed.y ** 2);
  const isEigen1 = Math.abs(angle - 45) < 5;
  const isEigen2 = Math.abs(angle - 315) < 5 || Math.abs(angle - (-45)) < 5;
  const isEigenvector = isEigen1 || isEigen2;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-purple-500/20 rounded-full text-purple-300 text-sm mb-2">
          🎮 特征值：矩阵的 DNA
        </div>
        <h3 className="text-xl font-bold">哪些向量在变换下方向不变？</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => { setMode('transform'); resetPower(); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'transform' ? 'bg-purple-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🔄 变换探索
        </button>
        <button onClick={() => { setMode('power'); resetPower(); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'power' ? 'bg-purple-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ⚡ 幂迭代
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 240" className="w-full">
            {/* Grid */}
            {[-2,-1,0,1,2].map(i => (
              <g key={i}>
                <line x1={cx + i * scale} y1="20" x2={cx + i * scale} y2="220" stroke="#334155" strokeWidth="0.5" />
                <line x1="20" y1={cy - i * scale} x2="280" y2={cy - i * scale} stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}
            
            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#64748b" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="220" stroke="#64748b" strokeWidth="1" />

            {mode === 'transform' ? (
              <>
                {/* Eigenvector directions (dashed) */}
                <line x1={cx - 100} y1={cy + 100} x2={cx + 100} y2={cy - 100}
                  stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
                <line x1={cx - 100} y1={cy - 100} x2={cx + 100} y2={cy + 100}
                  stroke="#06b6d4" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
                
                {/* Original vector */}
                <line x1={cx} y1={cy} x2={cx + v.x * scale} y2={cy - v.y * scale}
                  stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowE1)" />
                <circle cx={cx + v.x * scale} cy={cy - v.y * scale} r="4" fill="#3b82f6" />
                
                {/* Transformed vector */}
                <line x1={cx} y1={cy} x2={cx + transformed.x * scale * 0.6} y2={cy - transformed.y * scale * 0.6}
                  stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowE2)" />
                <circle cx={cx + transformed.x * scale * 0.6} cy={cy - transformed.y * scale * 0.6} r="4" fill="#f59e0b" />

                {/* Labels */}
                <text x={cx + v.x * scale + 10} y={cy - v.y * scale} fontSize="12" fill="#3b82f6" fontWeight="bold">v</text>
                <text x={cx + transformed.x * scale * 0.6 + 10} y={cy - transformed.y * scale * 0.6} fontSize="12" fill="#f59e0b" fontWeight="bold">Av</text>

                {/* Eigenvector labels */}
                <text x="240" y="50" fontSize="10" fill="#8b5cf6">e₁ (λ=2)</text>
                <text x="240" y="200" fontSize="10" fill="#06b6d4">e₂ (λ=0.5)</text>
              </>
            ) : (
              <>
                {/* Dominant eigenvector direction */}
                <line x1={cx - 100} y1={cy + 100} x2={cx + 100} y2={cy - 100}
                  stroke="#8b5cf6" strokeWidth="2" strokeDasharray="4" />
                
                {/* Current power iteration vector */}
                <line x1={cx} y1={cy} x2={cx + powerVec.x * scale} y2={cy - powerVec.y * scale}
                  stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowE3)" />
                <circle cx={cx + powerVec.x * scale} cy={cy - powerVec.y * scale} r="5" fill="#10b981" />

                {/* Trail of previous positions */}
                {iteration > 0 && (
                  <text x="20" y="30" fontSize="10" fill="#94a3b8">
                    迭代 {iteration} 次
                  </text>
                )}

                <text x={cx + powerVec.x * scale + 10} y={cy - powerVec.y * scale} fontSize="12" fill="#10b981" fontWeight="bold">
                  x{iteration > 0 ? `(${iteration})` : '₀'}
                </text>
                <text x="200" y="50" fontSize="10" fill="#8b5cf6">主特征向量</text>
              </>
            )}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="3" fill="white" />

            <defs>
              <marker id="arrowE1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowE2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
              <marker id="arrowE3" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Right: Controls & Explanation */}
        <div className="space-y-4">
          {mode === 'transform' ? (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">🎯 找到特征向量！</div>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>向量角度</span>
                    <span className="font-mono">{angle}°</span>
                  </div>
                  <input type="range" min="0" max="360" value={angle}
                    onChange={e => setAngle(Number(e.target.value))}
                    className="w-full accent-purple-500" />
                </div>
                <div className="text-sm text-slate-300">
                  旋转向量 v，观察变换后的 Av。<br/>
                  当 <strong>v 和 Av 方向相同</strong>时，v 就是特征向量！
                </div>
              </div>

              <div className={`rounded-xl p-4 transition ${
                isEigenvector 
                  ? 'bg-emerald-500/20 border border-emerald-500/30' 
                  : 'bg-slate-700/50'
              }`}>
                {isEigenvector ? (
                  <>
                    <div className="font-bold text-emerald-300 mb-2">🎉 找到特征向量！</div>
                    <p className="text-sm text-slate-300">
                      v 和 Av 方向相同！<br/>
                      Av = <strong className="text-amber-400">{isEigen1 ? '2' : '0.5'}</strong> × v<br/>
                      特征值 λ = {isEigen1 ? '2（拉伸）' : '0.5（压缩）'}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="font-bold text-slate-300 mb-2">💡 继续找...</div>
                    <p className="text-sm text-slate-400">
                      v 和 Av 方向不同，v 不是特征向量。<br/>
                      试试 45° 或 315° 附近！
                    </p>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">⚡ 幂迭代法</div>
                <p className="text-sm text-slate-300 mb-3">
                  反复乘以 A 并归一化，向量会<strong>自动收敛到主特征向量</strong>！
                </p>
                <div className="flex gap-2">
                  <button onClick={() => setIsAnimating(true)}
                    disabled={isAnimating || iteration >= 10}
                    className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-600 rounded-lg font-medium transition">
                    {iteration >= 10 ? '已收敛' : isAnimating ? '迭代中...' : '开始迭代'}
                  </button>
                  <button onClick={resetPower}
                    className="px-4 py-2 bg-slate-600 hover:bg-slate-500 rounded-lg transition">
                    重置
                  </button>
                </div>
              </div>

              <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-4">
                <div className="font-bold text-purple-300 mb-2">💡 为什么会收敛？</div>
                <p className="text-sm text-slate-300">
                  A 有两个特征值：λ₁=2 和 λ₂=0.5<br/>
                  反复乘以 A，λ₁ 的分量增长最快（2ⁿ vs 0.5ⁿ）<br/>
                  最终向量被 <strong>主特征向量</strong> 主导！
                </p>
              </div>
            </>
          )}

          <div className="bg-amber-500/20 border border-amber-500/30 rounded-xl p-4">
            <div className="font-bold text-amber-300 mb-2">🌟 特征值的应用</div>
            <ul className="text-sm text-slate-300 space-y-1">
              <li>• <strong>PageRank</strong>：主特征向量 = 网页重要性</li>
              <li>• <strong>PCA</strong>：特征向量 = 主成分方向</li>
              <li>• <strong>振动分析</strong>：特征值 = 固有频率</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom insight */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🎯</div>
          <div className="font-bold text-blue-300">Av = λv</div>
          <div className="text-xs text-slate-400">方向不变，只缩放</div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">⚡</div>
          <div className="font-bold text-purple-300">幂迭代</div>
          <div className="text-xs text-slate-400">收敛到主特征向量</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔮</div>
          <div className="font-bold text-emerald-300">A = QΛQᵀ</div>
          <div className="text-xs text-slate-400">对称矩阵可对角化</div>
        </div>
      </div>
    </div>
  );
}
