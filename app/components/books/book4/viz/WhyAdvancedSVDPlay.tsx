'use client';
import { useState } from 'react';

export default function WhyAdvancedSVDPlay() {
  const [mode, setMode] = useState<'spectrum' | 'condition' | 'pseudoinv'>('spectrum');
  const [noiseLevel, setNoiseLevel] = useState(0);
  const [truncateAt, setTruncateAt] = useState(5);

  // Singular values (fast decay vs slow decay)
  const fastDecay = [100, 10, 1, 0.1, 0.01, 0.001];
  const slowDecay = [100, 80, 60, 40, 20, 10];

  const [decayType, setDecayType] = useState<'fast' | 'slow'>('fast');
  const singularValues = decayType === 'fast' ? fastDecay : slowDecay;

  // Condition number
  const conditionNumber = singularValues[0] / singularValues[singularValues.length - 1];

  // Energy retained
  const totalEnergy = singularValues.reduce((a, b) => a + b * b, 0);
  const keptEnergy = singularValues.slice(0, truncateAt).reduce((a, b) => a + b * b, 0);
  const energyPercent = (keptEnergy / totalEnergy * 100).toFixed(1);

  // Pseudo-inverse amplification
  const invSingularValues = singularValues.map(s => s > 0.001 ? 1 / s : 0);
  const maxAmp = Math.max(...invSingularValues);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-rose-500/20 rounded-full text-rose-300 text-sm mb-2">
          🎮 SVD 的数值特性
        </div>
        <h3 className="text-xl font-bold">奇异值谱揭示矩阵的秘密</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        <button onClick={() => setMode('spectrum')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'spectrum' ? 'bg-rose-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📊 奇异值谱
        </button>
        <button onClick={() => setMode('condition')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'condition' ? 'bg-rose-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ⚠️ 条件数
        </button>
        <button onClick={() => setMode('pseudoinv')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'pseudoinv' ? 'bg-rose-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🔄 伪逆
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-4">
          {mode === 'spectrum' && (
            <div>
              <div className="flex justify-center gap-2 mb-4">
                <button onClick={() => setDecayType('fast')}
                  className={`px-3 py-1 rounded text-sm ${decayType === 'fast' ? 'bg-rose-500' : 'bg-slate-600'}`}>
                  快速衰减
                </button>
                <button onClick={() => setDecayType('slow')}
                  className={`px-3 py-1 rounded text-sm ${decayType === 'slow' ? 'bg-rose-500' : 'bg-slate-600'}`}>
                  缓慢衰减
                </button>
              </div>

              <svg viewBox="0 0 280 180" className="w-full">
                {/* Axes */}
                <line x1="40" y1="150" x2="260" y2="150" stroke="#64748b" strokeWidth="1" />
                <line x1="40" y1="150" x2="40" y2="20" stroke="#64748b" strokeWidth="1" />

                {/* Y axis label */}
                <text x="15" y="85" fontSize="10" fill="#94a3b8" transform="rotate(-90, 15, 85)">log(σ)</text>

                {/* Bars */}
                {singularValues.map((sv, i) => {
                  const barHeight = Math.log10(sv + 1) / Math.log10(101) * 120;
                  const x = 50 + i * 35;
                  const isKept = i < truncateAt;
                  return (
                    <g key={i}>
                      <rect
                        x={x} y={150 - barHeight}
                        width="25" height={barHeight}
                        fill={isKept ? '#f43f5e' : '#475569'}
                        rx="2"
                      />
                      <text x={x + 12} y="165" fontSize="9" fill="#94a3b8" textAnchor="middle">
                        σ{i + 1}
                      </text>
                      <text x={x + 12} y={145 - barHeight} fontSize="8" fill={isKept ? '#fda4af' : '#64748b'} textAnchor="middle">
                        {sv >= 1 ? sv.toFixed(0) : sv.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                {/* Truncation line */}
                {truncateAt < 6 && (
                  <line
                    x1={50 + truncateAt * 35 - 5} y1="20"
                    x2={50 + truncateAt * 35 - 5} y2="155"
                    stroke="#fbbf24" strokeWidth="2" strokeDasharray="4"
                  />
                )}
              </svg>

              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>截断位置</span>
                  <span className="font-mono">保留 {truncateAt} 个</span>
                </div>
                <input type="range" min="1" max="6" value={truncateAt}
                  onChange={e => setTruncateAt(Number(e.target.value))}
                  className="w-full accent-rose-500" />
              </div>
            </div>
          )}

          {mode === 'condition' && (
            <div className="text-center">
              <div className="text-6xl font-bold mb-4" style={{
                color: conditionNumber > 1000 ? '#ef4444' : conditionNumber > 100 ? '#f59e0b' : '#10b981'
              }}>
                κ = {conditionNumber >= 1000 ? conditionNumber.toExponential(1) : conditionNumber.toFixed(0)}
              </div>

              <div className="flex justify-center gap-2 mb-6">
                <button onClick={() => setDecayType('fast')}
                  className={`px-3 py-1 rounded text-sm ${decayType === 'fast' ? 'bg-rose-500' : 'bg-slate-600'}`}>
                  病态矩阵
                </button>
                <button onClick={() => setDecayType('slow')}
                  className={`px-3 py-1 rounded text-sm ${decayType === 'slow' ? 'bg-rose-500' : 'bg-slate-600'}`}>
                  良态矩阵
                </button>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="text-sm text-slate-300 mb-2">
                  条件数 κ = σ_max / σ_min
                </div>
                <div className="flex justify-center gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-rose-400 font-bold">{singularValues[0]}</div>
                    <div className="text-xs text-slate-400">σ_max</div>
                  </div>
                  <div className="text-2xl text-slate-500">/</div>
                  <div className="text-center">
                    <div className="text-cyan-400 font-bold">{singularValues[5]}</div>
                    <div className="text-xs text-slate-400">σ_min</div>
                  </div>
                </div>
              </div>

              {/* Noise amplification demo */}
              <div className="mt-4 bg-slate-700/50 rounded-lg p-4">
                <div className="text-xs text-slate-400 mb-2">输入噪声放大</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-4 bg-blue-500 rounded" style={{ opacity: 0.5 + noiseLevel * 0.5 }}>
                    <div className="text-xs text-center text-white">输入 ε</div>
                  </div>
                  <span className="text-xl">→</span>
                  <div className="flex-1 h-4 bg-red-500 rounded"
                    style={{ transform: `scaleY(${1 + Math.log10(conditionNumber) * noiseLevel})` }}>
                    <div className="text-xs text-center text-white">输出 κ·ε</div>
                  </div>
                </div>
                <input type="range" min="0" max="1" step="0.1" value={noiseLevel}
                  onChange={e => setNoiseLevel(Number(e.target.value))}
                  className="w-full mt-2 accent-rose-500" />
              </div>
            </div>
          )}

          {mode === 'pseudoinv' && (
            <div>
              <svg viewBox="0 0 280 180" className="w-full">
                {/* Original singular values */}
                <text x="140" y="15" fontSize="10" fill="#94a3b8" textAnchor="middle">σᵢ → 1/σᵢ</text>

                {/* Left side: σ */}
                <g transform="translate(20, 30)">
                  <text x="50" y="0" fontSize="9" fill="#3b82f6" textAnchor="middle">奇异值 σ</text>
                  {singularValues.slice(0, 4).map((sv, i) => {
                    const barHeight = Math.log10(sv + 1) / Math.log10(101) * 80;
                    return (
                      <rect key={i} x={i * 25 + 10} y={100 - barHeight} width="20" height={barHeight}
                        fill="#3b82f6" rx="2" />
                    );
                  })}
                </g>

                {/* Arrow */}
                <text x="140" y="90" fontSize="20" fill="#f59e0b">→</text>

                {/* Right side: 1/σ */}
                <g transform="translate(150, 30)">
                  <text x="50" y="0" fontSize="9" fill="#ef4444" textAnchor="middle">伪逆 1/σ</text>
                  {invSingularValues.slice(0, 4).map((inv, i) => {
                    const barHeight = Math.min(inv / maxAmp * 80, 80);
                    return (
                      <rect key={i} x={i * 25 + 10} y={100 - barHeight} width="20" height={barHeight}
                        fill="#ef4444" rx="2" />
                    );
                  })}
                </g>

                {/* Warning for small σ */}
                <text x="140" y="160" fontSize="9" fill="#fbbf24" textAnchor="middle">
                  小 σ 的倒数很大 → 放大噪声！
                </text>
              </svg>

              <div className="bg-amber-500/20 border border-amber-500/30 rounded-lg p-3 mt-2">
                <div className="text-sm text-amber-300 font-bold mb-1">截断伪逆</div>
                <div className="text-xs text-slate-300">
                  舍弃小奇异值 → 稳定但有偏差<br />
                  保留小奇异值 → 精确但放大噪声
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Explanation */}
        <div className="space-y-4">
          {mode === 'spectrum' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">📊 奇异值谱分析</div>
                <div className="text-sm text-slate-300 space-y-2">
                  <p><strong>快速衰减</strong>：少数奇异值占主导，压缩效果好</p>
                  <p><strong>缓慢衰减</strong>：信息分散，需要更多奇异值</p>
                </div>
              </div>
              <div className="bg-rose-500/20 border border-rose-500/30 rounded-xl p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-rose-400">{energyPercent}%</div>
                  <div className="text-sm text-slate-300">能量保留</div>
                </div>
              </div>
            </>
          )}

          {mode === 'condition' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">⚠️ 条件数的含义</div>
                <div className="text-sm text-slate-300 space-y-2">
                  <p><strong>κ ≈ 1</strong>：良态，数值稳定</p>
                  <p><strong>κ 大于 100</strong>：病态，误差放大</p>
                  <p><strong>κ = ∞</strong>：奇异，不可逆</p>
                </div>
              </div>
              <div className={`rounded-xl p-4 ${conditionNumber > 1000 ? 'bg-red-500/20 border border-red-500/30' : 'bg-emerald-500/20 border border-emerald-500/30'}`}>
                <div className="font-bold mb-2">
                  {conditionNumber > 1000 ? '⚠️ 病态矩阵！' : '✅ 良态矩阵'}
                </div>
                <p className="text-sm text-slate-300">
                  {conditionNumber > 1000
                    ? '小的输入误差会被放大 10^5 倍！'
                    : '数值计算稳定可靠。'}
                </p>
              </div>
            </>
          )}

          {mode === 'pseudoinv' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">🔄 Moore-Penrose 伪逆</div>
                <div className="text-sm text-slate-300 space-y-2">
                  <p>A⁺ = VΣ⁺Uᵀ</p>
                  <p>Σ⁺ = diag(1/σ₁, 1/σ₂, ...)</p>
                  <p>最小二乘解：x = A⁺b</p>
                </div>
              </div>
              <div className="bg-rose-500/20 border border-rose-500/30 rounded-xl p-4">
                <div className="font-bold text-rose-300 mb-2">💡 正则化</div>
                <p className="text-sm text-slate-300">
                  Tikhonov：σᵢ → σᵢ/(σᵢ² + λ)<br />
                  避免小奇异值的倒数爆炸！
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-rose-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📊</div>
          <div className="font-bold text-rose-300">谱衰减</div>
          <div className="text-xs text-slate-400">决定可压缩性</div>
        </div>
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">⚠️</div>
          <div className="font-bold text-amber-300">条件数</div>
          <div className="text-xs text-slate-400">决定稳定性</div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔄</div>
          <div className="font-bold text-purple-300">截断伪逆</div>
          <div className="text-xs text-slate-400">平衡精度与稳定</div>
        </div>
      </div>
    </div>
  );
}
