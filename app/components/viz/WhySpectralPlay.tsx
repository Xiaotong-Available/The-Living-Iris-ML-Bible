'use client';
import { useState, useEffect } from 'react';

export default function WhySpectralPlay() {
  const [mode, setMode] = useState<'spectral' | 'power' | 'function'>('spectral');
  const [component, setComponent] = useState(0); // 0: both, 1: first, 2: second
  const [power, setPower] = useState(1);
  const [funcType, setFuncType] = useState<'exp' | 'sqrt' | 'inv'>('exp');
  const [t, setT] = useState(0.5);

  // Symmetric matrix A with eigenvalues λ1=3, λ2=1
  // Eigenvectors: v1=[1,1]/√2, v2=[1,-1]/√2
  const lambda1 = 3, lambda2 = 1;
  const v1 = { x: 1 / Math.sqrt(2), y: 1 / Math.sqrt(2) };
  const v2 = { x: 1 / Math.sqrt(2), y: -1 / Math.sqrt(2) };

  // Outer products v1*v1^T and v2*v2^T
  const P1 = [[v1.x * v1.x, v1.x * v1.y], [v1.y * v1.x, v1.y * v1.y]];
  const P2 = [[v2.x * v2.x, v2.x * v2.y], [v2.y * v2.x, v2.y * v2.y]];

  // Full matrix A = λ1*P1 + λ2*P2
  const A = [
    [lambda1 * P1[0][0] + lambda2 * P2[0][0], lambda1 * P1[0][1] + lambda2 * P2[0][1]],
    [lambda1 * P1[1][0] + lambda2 * P2[1][0], lambda1 * P1[1][1] + lambda2 * P2[1][1]]
  ];

  // Power of eigenvalues
  const lambda1Power = Math.pow(lambda1, power);
  const lambda2Power = Math.pow(lambda2, power);

  // Function of eigenvalues
  const applyFunc = (lam: number): number => {
    switch (funcType) {
      case 'exp': return Math.exp(lam * t);
      case 'sqrt': return Math.sqrt(Math.abs(lam));
      case 'inv': return lam !== 0 ? 1 / lam : 0;
      default: return lam;
    }
  };

  const scale = 40;
  const cx = 150, cy = 120;

  // Visualize transformed unit circle
  const circlePoints = Array.from({ length: 36 }, (_, i) => {
    const theta = (i / 36) * 2 * Math.PI;
    return { x: Math.cos(theta), y: Math.sin(theta) };
  });

  // Apply matrix based on mode
  const getMatrix = () => {
    if (mode === 'power') {
      return [
        [lambda1Power * P1[0][0] + lambda2Power * P2[0][0], lambda1Power * P1[0][1] + lambda2Power * P2[0][1]],
        [lambda1Power * P1[1][0] + lambda2Power * P2[1][0], lambda1Power * P1[1][1] + lambda2Power * P2[1][1]]
      ];
    } else if (mode === 'function') {
      const f1 = applyFunc(lambda1), f2 = applyFunc(lambda2);
      return [
        [f1 * P1[0][0] + f2 * P2[0][0], f1 * P1[0][1] + f2 * P2[0][1]],
        [f1 * P1[1][0] + f2 * P2[1][0], f1 * P1[1][1] + f2 * P2[1][1]]
      ];
    }
    return A;
  };

  const currentMatrix = getMatrix();

  const transformPoint = (p: { x: number; y: number }) => ({
    x: currentMatrix[0][0] * p.x + currentMatrix[0][1] * p.y,
    y: currentMatrix[1][0] * p.x + currentMatrix[1][1] * p.y
  });

  const transformedCircle = circlePoints.map(transformPoint);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-indigo-500/20 rounded-full text-indigo-300 text-sm mb-2">
          🎮 谱分解：矩阵的积木
        </div>
        <h3 className="text-xl font-bold">A = λ₁q₁q₁ᵀ + λ₂q₂q₂ᵀ</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        <button onClick={() => setMode('spectral')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'spectral' ? 'bg-indigo-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🧩 谱分解
        </button>
        <button onClick={() => setMode('power')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'power' ? 'bg-indigo-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ⚡ 矩阵幂
        </button>
        <button onClick={() => setMode('function')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'function' ? 'bg-indigo-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🔮 矩阵函数
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 240" className="w-full">
            {/* Grid */}
            {[-3,-2,-1,0,1,2,3].map(i => (
              <g key={i}>
                <line x1={cx + i * scale} y1="20" x2={cx + i * scale} y2="220" stroke="#334155" strokeWidth="0.5" />
                <line x1="20" y1={cy - i * scale} x2="280" y2={cy - i * scale} stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}
            
            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#64748b" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="220" stroke="#64748b" strokeWidth="1" />

            {/* Original unit circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="4" />

            {/* Transformed ellipse */}
            <polygon
              points={transformedCircle.map(p => `${cx + p.x * scale},${cy - p.y * scale}`).join(' ')}
              fill="#8b5cf620" stroke="#8b5cf6" strokeWidth="2"
            />

            {/* Eigenvectors */}
            <line x1={cx} y1={cy} x2={cx + v1.x * scale * 2} y2={cy - v1.y * scale * 2}
              stroke="#f59e0b" strokeWidth="2" strokeDasharray="4" />
            <line x1={cx} y1={cy} x2={cx + v2.x * scale * 2} y2={cy - v2.y * scale * 2}
              stroke="#06b6d4" strokeWidth="2" strokeDasharray="4" />

            {/* Transformed eigenvectors */}
            {mode === 'spectral' && (
              <>
                <line x1={cx} y1={cy} 
                  x2={cx + v1.x * scale * (component === 2 ? 0 : lambda1)} 
                  y2={cy - v1.y * scale * (component === 2 ? 0 : lambda1)}
                  stroke="#f59e0b" strokeWidth="3" />
                <line x1={cx} y1={cy} 
                  x2={cx + v2.x * scale * (component === 1 ? 0 : lambda2)} 
                  y2={cy - v2.y * scale * (component === 1 ? 0 : lambda2)}
                  stroke="#06b6d4" strokeWidth="3" />
              </>
            )}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="3" fill="white" />

            {/* Labels */}
            <text x="250" y="50" fontSize="10" fill="#f59e0b">λ₁={mode === 'power' ? lambda1Power.toFixed(1) : mode === 'function' ? applyFunc(lambda1).toFixed(2) : lambda1}</text>
            <text x="250" y="70" fontSize="10" fill="#06b6d4">λ₂={mode === 'power' ? lambda2Power.toFixed(1) : mode === 'function' ? applyFunc(lambda2).toFixed(2) : lambda2}</text>
          </svg>
        </div>

        {/* Right: Controls & Explanation */}
        <div className="space-y-4">
          {mode === 'spectral' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">🧩 谱分解：拆成投影矩阵</div>
                <div className="text-center font-mono text-sm mb-4">
                  A = <span className="text-amber-400">3</span>·P₁ + <span className="text-cyan-400">1</span>·P₂
                </div>
                <div className="flex justify-center gap-2">
                  <button onClick={() => setComponent(0)}
                    className={`px-3 py-2 rounded-lg text-sm ${component === 0 ? 'bg-indigo-500' : 'bg-slate-600'}`}>
                    全部
                  </button>
                  <button onClick={() => setComponent(1)}
                    className={`px-3 py-2 rounded-lg text-sm ${component === 1 ? 'bg-amber-500' : 'bg-slate-600'}`}>
                    λ₁=3
                  </button>
                  <button onClick={() => setComponent(2)}
                    className={`px-3 py-2 rounded-lg text-sm ${component === 2 ? 'bg-cyan-500' : 'bg-slate-600'}`}>
                    λ₂=1
                  </button>
                </div>
              </div>
              <div className="bg-indigo-500/20 border border-indigo-500/30 rounded-xl p-4">
                <div className="font-bold text-indigo-300 mb-2">💡 核心思想</div>
                <p className="text-sm text-slate-300">
                  每个对称矩阵都可以拆成<strong>秩-1投影矩阵的加权和</strong>！<br/>
                  权重 = 特征值，投影方向 = 特征向量
                </p>
              </div>
            </>
          )}

          {mode === 'power' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">⚡ 矩阵幂：Aⁿ = QΛⁿQᵀ</div>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>幂次 n</span>
                    <span className="font-mono">{power}</span>
                  </div>
                  <input type="range" min="1" max="5" value={power}
                    onChange={e => setPower(Number(e.target.value))}
                    className="w-full accent-indigo-500" />
                </div>
                <div className="text-center font-mono text-sm">
                  λ₁ⁿ = <span className="text-amber-400">{lambda1Power.toFixed(1)}</span>，
                  λ₂ⁿ = <span className="text-cyan-400">{lambda2Power.toFixed(1)}</span>
                </div>
              </div>
              <div className="bg-amber-500/20 border border-amber-500/30 rounded-xl p-4">
                <div className="font-bold text-amber-300 mb-2">💡 长期行为</div>
                <p className="text-sm text-slate-300">
                  n 增大时，3ⁿ 远大于 1ⁿ<br/>
                  <strong>主特征值决定长期行为</strong>！<br/>
                  矩阵幂 → 主特征方向拉伸
                </p>
              </div>
            </>
          )}

          {mode === 'function' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">🔮 矩阵函数：f(A) = Qf(Λ)Qᵀ</div>
                <div className="flex gap-2 mb-4">
                  <button onClick={() => setFuncType('exp')}
                    className={`flex-1 py-2 rounded-lg text-sm ${funcType === 'exp' ? 'bg-indigo-500' : 'bg-slate-600'}`}>
                    eᵗᴬ
                  </button>
                  <button onClick={() => setFuncType('sqrt')}
                    className={`flex-1 py-2 rounded-lg text-sm ${funcType === 'sqrt' ? 'bg-indigo-500' : 'bg-slate-600'}`}>
                    √A
                  </button>
                  <button onClick={() => setFuncType('inv')}
                    className={`flex-1 py-2 rounded-lg text-sm ${funcType === 'inv' ? 'bg-indigo-500' : 'bg-slate-600'}`}>
                    A⁻¹
                  </button>
                </div>
                {funcType === 'exp' && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>时间 t</span>
                      <span className="font-mono">{t.toFixed(1)}</span>
                    </div>
                    <input type="range" min="0" max="1" step="0.1" value={t}
                      onChange={e => setT(Number(e.target.value))}
                      className="w-full accent-indigo-500" />
                  </div>
                )}
                <div className="text-center font-mono text-sm">
                  f(λ₁) = <span className="text-amber-400">{applyFunc(lambda1).toFixed(2)}</span>，
                  f(λ₂) = <span className="text-cyan-400">{applyFunc(lambda2).toFixed(2)}</span>
                </div>
              </div>
              <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-4">
                <div className="font-bold text-purple-300 mb-2">💡 任意函数扩展到矩阵</div>
                <p className="text-sm text-slate-300">
                  对每个特征值应用函数，再组合回去！<br/>
                  这是矩阵指数（微分方程解）的理论基础。
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-indigo-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🧩</div>
          <div className="font-bold text-indigo-300">谱分解</div>
          <div className="text-xs text-slate-400">A = Σ λᵢqᵢqᵢᵀ</div>
        </div>
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">⚡</div>
          <div className="font-bold text-amber-300">矩阵幂</div>
          <div className="text-xs text-slate-400">Aⁿ = QΛⁿQᵀ</div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔮</div>
          <div className="font-bold text-purple-300">矩阵函数</div>
          <div className="text-xs text-slate-400">f(A) = Qf(Λ)Qᵀ</div>
        </div>
      </div>
    </div>
  );
}
