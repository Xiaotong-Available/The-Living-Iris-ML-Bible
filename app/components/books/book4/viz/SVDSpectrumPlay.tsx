'use client';
import { useState } from 'react';

export default function SVDSpectrumPlay() {
  const [matrixType, setMatrixType] = useState<'smooth' | 'sharp' | 'noise'>('smooth');

  const spectrums = {
    smooth: { sigmas: [10, 6, 3, 1.5, 0.8, 0.3], name: '平滑衰减', desc: '信号为主' },
    sharp: { sigmas: [10, 1, 0.5, 0.2, 0.1, 0.05], name: '快速衰减', desc: '低秩结构' },
    noise: { sigmas: [5, 4.5, 4, 3.5, 3, 2.5], name: '平坦谱', desc: '噪声/满秩' }
  };

  const { sigmas, name, desc } = spectrums[matrixType];
  const maxSigma = Math.max(...sigmas);

  // Energy calculations
  const totalEnergy = sigmas.reduce((s, v) => s + v * v, 0);
  const cumulativeEnergy = sigmas.map((_, i) =>
    sigmas.slice(0, i + 1).reduce((s, v) => s + v * v, 0) / totalEnergy * 100
  );

  // Condition number
  const conditionNumber = sigmas[0] / sigmas[sigmas.length - 1];

  // Frobenius norm
  const froNorm = Math.sqrt(totalEnergy);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 奇异值谱分析</h3>
        <p className="text-sm text-slate-500">谱的形状揭示矩阵的内在结构</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* Matrix type selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">谱类型</div>
            <div className="flex gap-2">
              {Object.entries(spectrums).map(([key, { name }]) => (
                <button key={key} onClick={() => setMatrixType(key as any)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                    matrixType === key ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {name}
                </button>
              ))}
            </div>
            <div className="mt-2 text-xs text-slate-500 text-center">{desc}</div>
          </div>

          {/* Key metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">Frobenius 范数</div>
              <div className="text-xl font-bold text-indigo-600">{froNorm.toFixed(2)}</div>
              <div className="text-xs text-slate-400">= sqrt(Σσi²)</div>
            </div>
            <div className={`rounded-lg p-3 shadow-sm ${conditionNumber > 50 ? 'bg-red-50' : 'bg-white'}`}>
              <div className="text-xs text-slate-500">条件数 κ</div>
              <div className={`text-xl font-bold ${conditionNumber > 50 ? 'text-red-600' : 'text-indigo-600'}`}>
                {conditionNumber.toFixed(1)}
              </div>
              <div className="text-xs text-slate-400">= σ1/σn</div>
            </div>
          </div>

          {/* Energy table */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">累积能量</div>
            <div className="space-y-1">
              {sigmas.map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className="w-8 text-slate-500">σ{i+1}</span>
                  <span className="w-12 font-mono">{s.toFixed(1)}</span>
                  <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 transition-all"
                      style={{ width: `${cumulativeEnergy[i]}%` }} />
                  </div>
                  <span className="w-12 text-right text-indigo-600">{cumulativeEnergy[i].toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-lg p-3 ${conditionNumber > 50 ? 'bg-red-100' : 'bg-emerald-100'}`}>
            <div className={`text-sm font-medium ${conditionNumber > 50 ? 'text-red-700' : 'text-emerald-700'}`}>
              {conditionNumber > 50 ? '⚠️ 病态矩阵' : '✓ 良态矩阵'}
            </div>
            <div className={`text-xs ${conditionNumber > 50 ? 'text-red-600' : 'text-emerald-600'}`}>
              {conditionNumber > 50 ? '条件数大，数值不稳定' : '条件数适中，数值稳定'}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">奇异值谱</div>
          <svg viewBox="0 0 300 200" className="w-full">
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a5b4fc" />
              </linearGradient>
            </defs>

            {/* Axes */}
            <line x1="40" y1="160" x2="280" y2="160" stroke="#94a3b8" strokeWidth="1" />
            <line x1="40" y1="20" x2="40" y2="160" stroke="#94a3b8" strokeWidth="1" />

            {/* Bars */}
            {sigmas.map((s, i) => {
              const barHeight = (s / maxSigma) * 120;
              const barWidth = 30;
              const x = 50 + i * 40;
              return (
                <g key={i}>
                  <rect x={x} y={160 - barHeight} width={barWidth} height={barHeight}
                    fill="url(#barGrad)" rx="3" />
                  <text x={x + barWidth / 2} y="175" fontSize="10" fill="#64748b" textAnchor="middle">
                    σ{i + 1}
                  </text>
                  <text x={x + barWidth / 2} y={155 - barHeight} fontSize="9" fill="#6366f1" textAnchor="middle">
                    {s.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {/* Y axis label */}
            <text x="15" y="90" fontSize="10" fill="#64748b" transform="rotate(-90, 15, 90)">奇异值</text>
          </svg>

          {/* Energy pie concept */}
          <div className="mt-4 border-t pt-4">
            <div className="text-sm text-slate-600 text-center mb-2">能量分布</div>
            <div className="flex justify-center gap-1">
              {sigmas.map((s, i) => {
                const energyPct = (s * s / totalEnergy) * 100;
                return (
                  <div key={i} className="text-center">
                    <div className="w-8 bg-indigo-100 rounded-full overflow-hidden" style={{ height: 60 }}>
                      <div className="w-full bg-indigo-500 transition-all"
                        style={{ height: `${energyPct}%`, marginTop: `${100 - energyPct}%` }} />
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{energyPct.toFixed(0)}%</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>谱分析</strong>：快速衰减的谱表示低秩结构（可压缩），平坦谱表示满秩/噪声（难压缩）。
        条件数 κ = σ1/σn 衡量数值稳定性，越大越病态。
      </div>
    </div>
  );
}
