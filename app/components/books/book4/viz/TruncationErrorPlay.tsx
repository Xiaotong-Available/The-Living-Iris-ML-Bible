'use client';
import { useState } from 'react';

export default function TruncationErrorPlay() {
  const [truncateAt, setTruncateAt] = useState(3);

  // Example singular values
  const sigmas = [8, 5, 3, 1.5, 0.8, 0.4];
  const n = sigmas.length;

  // Total energy
  const totalEnergy = sigmas.reduce((s, v) => s + v * v, 0);

  // Truncation error in different norms
  const truncatedSigmas = sigmas.slice(truncateAt);
  const errorFro = Math.sqrt(truncatedSigmas.reduce((s, v) => s + v * v, 0));
  const error2Norm = truncateAt < n ? sigmas[truncateAt] : 0;

  // Energy retained
  const retainedEnergy = sigmas.slice(0, truncateAt).reduce((s, v) => s + v * v, 0);
  const energyRatio = (retainedEnergy / totalEnergy) * 100;

  // Compression ratio (conceptual)
  const compressionRatio = truncateAt > 0 ? (n / truncateAt) : Infinity;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 截断误差分析</h3>
        <p className="text-sm text-slate-500">Eckart-Young 定理：截断 SVD 是最佳低秩近似</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">截断位置 k = {truncateAt}</div>
            <input type="range" min="0" max={n} value={truncateAt}
              onChange={(e) => setTruncateAt(parseInt(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-rose-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0 (零矩阵)</span>
              <span>{n} (完整)</span>
            </div>
          </div>

          {/* Error metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">2-范数误差</div>
              <div className="text-xl font-bold text-rose-600">{error2Norm.toFixed(2)}</div>
              <div className="text-xs text-slate-400">= σ_{truncateAt + 1}</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">Frobenius 误差</div>
              <div className="text-xl font-bold text-rose-600">{errorFro.toFixed(2)}</div>
              <div className="text-xs text-slate-400">= sqrt(Σσi² for i {'>'} k)</div>
            </div>
          </div>

          {/* Energy and compression */}
          <div className="bg-gradient-to-r from-rose-400 to-orange-400 rounded-lg p-4 text-white">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs opacity-80">能量保留</div>
                <div className="text-2xl font-bold">{energyRatio.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-xs opacity-80">压缩比</div>
                <div className="text-2xl font-bold">{truncateAt > 0 ? compressionRatio.toFixed(1) : '∞'}x</div>
              </div>
            </div>
            <div className="mt-2 h-2 bg-white/30 rounded-full overflow-hidden">
              <div className="h-full bg-white transition-all" style={{ width: `${energyRatio}%` }} />
            </div>
          </div>

          {/* Formula */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">Eckart-Young 定理</div>
            <div className="text-xs text-slate-600 space-y-1 font-mono bg-slate-50 rounded p-2">
              <div>min ||A - B||_F = ||A - A_k||_F</div>
              <div className="text-slate-400">其中 rank(B) = k</div>
              <div className="mt-2">截断 SVD 给出最优解！</div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">奇异值保留/截断</div>
          <svg viewBox="0 0 300 180" className="w-full">
            {/* Bars */}
            {sigmas.map((s, i) => {
              const barHeight = (s / sigmas[0]) * 100;
              const barWidth = 35;
              const x = 30 + i * 45;
              const isKept = i < truncateAt;

              return (
                <g key={i}>
                  <rect x={x} y={130 - barHeight} width={barWidth} height={barHeight}
                    fill={isKept ? '#10b981' : '#ef4444'}
                    opacity={isKept ? 1 : 0.4}
                    rx="3" />
                  <text x={x + barWidth / 2} y="145" fontSize="10" fill="#64748b" textAnchor="middle">
                    σ{i + 1}
                  </text>
                  <text x={x + barWidth / 2} y={125 - barHeight} fontSize="9"
                    fill={isKept ? '#10b981' : '#ef4444'} textAnchor="middle">
                    {s.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {/* Truncation line */}
            {truncateAt > 0 && truncateAt < n && (
              <line x1={30 + truncateAt * 45 - 5} y1="20" x2={30 + truncateAt * 45 - 5} y2="135"
                stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" />
            )}

            {/* Legend */}
            <g transform="translate(200, 155)">
              <rect x="0" y="0" width="12" height="12" fill="#10b981" rx="2" />
              <text x="16" y="10" fontSize="9" fill="#64748b">保留</text>
              <rect x="50" y="0" width="12" height="12" fill="#ef4444" opacity="0.4" rx="2" />
              <text x="66" y="10" fontSize="9" fill="#64748b">截断</text>
            </g>
          </svg>

          {/* Tradeoff visualization */}
          <div className="mt-4 border-t pt-4">
            <div className="text-xs text-slate-500 text-center mb-2">精度 vs 压缩 权衡</div>
            <div className="relative h-8 bg-gradient-to-r from-emerald-200 via-amber-200 to-rose-200 rounded-full">
              <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow border-2 border-slate-400 transition-all"
                style={{ left: `calc(${(truncateAt / n) * 100}% - 8px)` }} />
              <div className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-emerald-700">压缩</div>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-rose-700">精度</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用场景</strong>：图像压缩保留前 k 个奇异值，去噪舍弃小奇异值，
        推荐系统用低秩近似填补缺失值。选择 k 需要权衡精度和压缩/去噪效果。
      </div>
    </div>
  );
}
