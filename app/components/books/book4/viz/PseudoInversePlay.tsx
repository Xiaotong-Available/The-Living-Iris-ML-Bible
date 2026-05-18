'use client';
import { useState } from 'react';

export default function PseudoInversePlay() {
  const [threshold, setThreshold] = useState(0.1);

  // Example matrix with singular values
  const sigmas = [4, 2, 0.5, 0.05];
  const n = sigmas.length;

  // Pseudo-inverse singular values: 1/σ if σ > threshold, else 0
  const sigmasInv = sigmas.map(s => s > threshold ? 1 / s : 0);

  // Count effective rank
  const effectiveRank = sigmas.filter(s => s > threshold).length;

  // Condition number of pseudo-inverse
  const activeSigmas = sigmas.filter(s => s > threshold);
  const condNumber = activeSigmas.length > 0
    ? activeSigmas[0] / activeSigmas[activeSigmas.length - 1]
    : Infinity;

  const cellSize = 50;

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 伪逆与数值稳定性</h3>
        <p className="text-sm text-slate-500">A+ = V Σ+ U^T，小奇异值的倒数会放大噪声</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              截断阈值 ε = {threshold.toFixed(2)}
            </div>
            <input type="range" min="0.01" max="1" step="0.01" value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-emerald-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.01 (激进)</span>
              <span>1.0 (保守)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">有效秩</div>
              <div className="text-xl font-bold text-emerald-600">{effectiveRank} / {n}</div>
            </div>
            <div className={`rounded-lg p-3 shadow-sm ${condNumber > 100 ? 'bg-red-50' : 'bg-white'}`}>
              <div className="text-xs text-slate-500">条件数</div>
              <div className={`text-xl font-bold ${condNumber > 100 ? 'text-red-600' : 'text-emerald-600'}`}>
                {condNumber < 1000 ? condNumber.toFixed(1) : '∞'}
              </div>
            </div>
          </div>

          {/* Sigma and Sigma+ comparison */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">Σ vs Σ+</div>
            <div className="space-y-2">
              {sigmas.map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className="w-8 text-slate-500">σ{i+1}</span>
                  <div className="w-16 text-right font-mono">{s.toFixed(2)}</div>
                  <span className="text-slate-400">→</span>
                  <div className={`w-20 text-right font-mono ${s <= threshold ? 'text-red-500' : 'text-emerald-600'}`}>
                    {sigmasInv[i].toFixed(2)}
                  </div>
                  {s <= threshold && <span className="text-red-500 text-xs">截断</span>}
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-lg p-4 ${threshold < 0.1 ? 'bg-amber-100' : 'bg-emerald-100'}`}>
            <div className={`text-sm font-medium ${threshold < 0.1 ? 'text-amber-700' : 'text-emerald-700'}`}>
              {threshold < 0.1 ? '⚠️ 阈值较小' : '✓ 阈值适中'}
            </div>
            <div className={`text-xs ${threshold < 0.1 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {threshold < 0.1
                ? '小奇异值的倒数很大，可能放大噪声'
                : '截断小奇异值，提高数值稳定性'
              }
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">奇异值与其倒数</div>
          <svg viewBox="0 0 300 200" className="w-full">
            {/* Threshold line */}
            <line x1="40" y1={180 - threshold * 150} x2="280" y2={180 - threshold * 150}
              stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />
            <text x="285" y={180 - threshold * 150 + 4} fontSize="9" fill="#ef4444">ε</text>

            {/* Original sigmas */}
            {sigmas.map((s, i) => {
              const x = 60 + i * 60;
              const h = Math.min(s / 5 * 150, 150);
              const isActive = s > threshold;
              return (
                <g key={`orig-${i}`}>
                  <rect x={x} y={180 - h} width={20} height={h}
                    fill={isActive ? '#10b981' : '#ef4444'}
                    opacity={isActive ? 0.8 : 0.3}
                    rx="2" />
                  <text x={x + 10} y="195" fontSize="9" fill="#64748b" textAnchor="middle">
                    σ{i+1}
                  </text>
                </g>
              );
            })}

            {/* Inverse sigmas (scaled) */}
            {sigmasInv.map((s, i) => {
              const x = 60 + i * 60 + 22;
              const h = Math.min(s * 30, 150);
              const isActive = sigmas[i] > threshold;
              return (
                <g key={`inv-${i}`}>
                  <rect x={x} y={180 - h} width={20} height={h}
                    fill={isActive ? '#3b82f6' : '#94a3b8'}
                    opacity={isActive ? 0.8 : 0.2}
                    rx="2" />
                </g>
              );
            })}

            {/* Legend */}
            <g transform="translate(40, 10)">
              <rect x="0" y="0" width="12" height="12" fill="#10b981" rx="2" />
              <text x="16" y="10" fontSize="9" fill="#64748b">σ</text>
              <rect x="50" y="0" width="12" height="12" fill="#3b82f6" rx="2" />
              <text x="66" y="10" fontSize="9" fill="#64748b">1/σ (scaled)</text>
            </g>
          </svg>

          <div className="mt-4 border-t pt-3">
            <div className="text-xs text-slate-600 text-center">
              伪逆公式：<span className="font-mono">A+ = V · Σ+ · U^T</span>
            </div>
            <div className="text-xs text-slate-500 text-center mt-1">
              Σ+ 对角线 = 1/σi（若 σi {'>'} ε）或 0（若 σi ≤ ε）
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>数值稳定性</strong>：小奇异值 σ 的倒数 1/σ 很大，会放大输入噪声。
        截断伪逆（设小于 ε 的奇异值倒数为 0）可以提高稳定性，代价是解不精确。
      </div>
    </div>
  );
}
