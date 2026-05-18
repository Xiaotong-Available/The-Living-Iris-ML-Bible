'use client';
import { useState } from 'react';

export default function VariancePlay() {
  const [spread, setSpread] = useState(1);

  // Generate points with controlled spread
  const basePoints = [0.5, 1.2, 2.0, 2.8, 3.5];
  const mean = basePoints.reduce((a, b) => a + b, 0) / basePoints.length;
  
  // Scale points around mean
  const points = basePoints.map(x => mean + (x - mean) * spread);
  const n = points.length;
  
  // Calculate variance
  const newMean = points.reduce((a, b) => a + b, 0) / n;
  const variance = points.reduce((s, x) => s + (x - newMean) ** 2, 0) / n;
  const stdDev = Math.sqrt(variance);

  const scale = 60;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 方差与标准差</h3>
        <p className="text-sm text-slate-500">σ² = (1/n) Σᵢ (xᵢ - μ)² — 数据的离散程度</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              数据分散程度: {spread.toFixed(1)}x
            </div>
            <input type="range" min="0.2" max="2" step="0.1" value={spread}
              onChange={(e) => setSpread(parseFloat(e.target.value))}
              className="w-full accent-amber-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>集中</span>
              <span>分散</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-xs text-amber-600">方差 σ²</div>
              <div className="text-2xl font-bold text-amber-700">{variance.toFixed(3)}</div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-3">
              <div className="text-xs text-yellow-600">标准差 σ</div>
              <div className="text-2xl font-bold text-yellow-700">{stdDev.toFixed(3)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">计算过程</div>
            <div className="font-mono text-xs text-slate-600 bg-slate-50 rounded p-2 space-y-1">
              <div>μ = {newMean.toFixed(2)}</div>
              <div>σ² = Σ(xᵢ - μ)² / n</div>
              <div className="text-amber-600">   = {variance.toFixed(3)}</div>
              <div>σ = √σ² = {stdDev.toFixed(3)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">几何意义</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 方差 = 点到均值的平方距离的平均</div>
              <div>• 标准差 = 方差的平方根，单位与数据相同</div>
              <div>• 方差越大，数据越分散</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">向量范数视角</div>
            <div className="font-mono text-sm text-center bg-slate-50 rounded p-2">
              σ² = ‖x̃‖² / n
            </div>
            <div className="text-xs text-slate-500 text-center mt-1">
              x̃ = 中心化数据
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 280" className="w-full">
            <defs>
              <pattern id="gridVP" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="280" fill="url(#gridVP)" />

            {/* Number line */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#94a3b8" strokeWidth="2" />
            
            {/* Ticks */}
            {[0, 1, 2, 3, 4].map(i => (
              <g key={i}>
                <line x1={30 + i * 60} y1={cy - 5} x2={30 + i * 60} y2={cy + 5} stroke="#94a3b8" strokeWidth="1" />
                <text x={30 + i * 60} y={cy + 20} fontSize="10" fill="#64748b" textAnchor="middle">{i}</text>
              </g>
            ))}

            {/* Mean line */}
            <line x1={30 + newMean * 60} y1={cy - 60} x2={30 + newMean * 60} y2={cy + 40}
              stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" />
            <text x={30 + newMean * 60} y={cy - 70} fontSize="11" fill="#ef4444" textAnchor="middle" fontWeight="600">
              μ = {newMean.toFixed(2)}
            </text>

            {/* Standard deviation range */}
            <rect x={30 + (newMean - stdDev) * 60} y={cy - 40}
              width={stdDev * 2 * 60} height="30"
              fill="#fbbf24" opacity="0.3" rx="4" />
            <line x1={30 + (newMean - stdDev) * 60} y1={cy - 40}
              x2={30 + (newMean - stdDev) * 60} y2={cy - 10}
              stroke="#f59e0b" strokeWidth="2" />
            <line x1={30 + (newMean + stdDev) * 60} y1={cy - 40}
              x2={30 + (newMean + stdDev) * 60} y2={cy - 10}
              stroke="#f59e0b" strokeWidth="2" />
            <text x={30 + newMean * 60} y={cy - 45} fontSize="9" fill="#f59e0b" textAnchor="middle">
              ±σ
            </text>

            {/* Deviation lines */}
            {points.map((x, i) => (
              <line key={`dev-${i}`}
                x1={30 + x * 60} y1={cy}
                x2={30 + newMean * 60} y2={cy}
                stroke="#3b82f6" strokeWidth="2" opacity="0.4" />
            ))}

            {/* Data points */}
            {points.map((x, i) => (
              <circle key={i} cx={30 + x * 60} cy={cy}
                r="8" fill="#3b82f6" stroke="white" strokeWidth="2" />
            ))}

            {/* Squared deviations visualization */}
            <g transform="translate(0, 80)">
              <text x="150" y={cy} fontSize="10" fill="#64748b" textAnchor="middle">
                各点到均值的偏差
              </text>
              {points.map((x, i) => {
                const dev = Math.abs(x - newMean);
                return (
                  <rect key={`sq-${i}`}
                    x={40 + i * 50} y={cy + 15}
                    width={dev * 30} height="15"
                    fill="#3b82f6" opacity="0.6" rx="2" />
                );
              })}
            </g>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            黄色区域 = μ ± σ 范围（约68%数据）
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>统计意义</strong>：对于正态分布，约68%数据在 μ±σ 内，95%在 μ±2σ 内，99.7%在 μ±3σ 内。
      </div>
    </div>
  );
}
