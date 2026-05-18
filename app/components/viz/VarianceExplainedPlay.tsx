'use client';
import { useState } from 'react';

export default function VarianceExplainedPlay() {
  const [numComponents, setNumComponents] = useState(3);

  // Simulated eigenvalues (sorted descending)
  const eigenvalues = [4.5, 2.1, 1.2, 0.6, 0.3, 0.15, 0.1, 0.05];
  const total = eigenvalues.reduce((a, b) => a + b, 0);
  
  // Explained variance ratio
  const explainedRatio = eigenvalues.map(v => v / total);
  
  // Cumulative explained variance
  const cumulative: number[] = [];
  explainedRatio.reduce((acc, v, i) => {
    cumulative[i] = acc + v;
    return cumulative[i];
  }, 0);

  // Selected components info
  const selectedVariance = cumulative[numComponents - 1];
  const lostVariance = 1 - selectedVariance;

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 方差解释率</h3>
        <p className="text-sm text-slate-500">选择保留多少主成分</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              保留主成分数: {numComponents}
            </div>
            <input type="range" min="1" max={eigenvalues.length} step="1" value={numComponents}
              onChange={(e) => setNumComponents(parseInt(e.target.value))}
              className="w-full accent-emerald-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>1</span>
              <span>{eigenvalues.length} (全部)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-100 rounded-lg p-3">
              <div className="text-xs text-emerald-600">保留方差</div>
              <div className="text-2xl font-bold text-emerald-700">
                {(selectedVariance * 100).toFixed(1)}%
              </div>
            </div>
            <div className="bg-rose-50 rounded-lg p-3">
              <div className="text-xs text-rose-600">丢失方差</div>
              <div className="text-2xl font-bold text-rose-700">
                {(lostVariance * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特征值</div>
            <div className="flex flex-wrap gap-1">
              {eigenvalues.map((v, i) => (
                <div key={i} 
                  className={`px-2 py-1 text-xs rounded font-mono ${
                    i < numComponents ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'
                  }`}>
                  λ{i + 1}={v}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">常用阈值</div>
            <div className="space-y-1 text-xs">
              <div className={`p-2 rounded ${selectedVariance >= 0.95 ? 'bg-emerald-100' : 'bg-slate-50'}`}>
                <span className="font-bold">95%</span>: 高保真，适合精确任务
              </div>
              <div className={`p-2 rounded ${selectedVariance >= 0.9 && selectedVariance < 0.95 ? 'bg-emerald-100' : 'bg-slate-50'}`}>
                <span className="font-bold">90%</span>: 常用阈值
              </div>
              <div className={`p-2 rounded ${selectedVariance >= 0.8 && selectedVariance < 0.9 ? 'bg-amber-100' : 'bg-slate-50'}`}>
                <span className="font-bold">80%</span>: 可视化足够
              </div>
            </div>
          </div>

          <div className={`rounded-lg p-3 ${selectedVariance >= 0.9 ? 'bg-emerald-100' : selectedVariance >= 0.8 ? 'bg-amber-100' : 'bg-rose-100'}`}>
            <div className={`text-sm font-medium ${selectedVariance >= 0.9 ? 'text-emerald-700' : selectedVariance >= 0.8 ? 'text-amber-700' : 'text-rose-700'}`}>
              {selectedVariance >= 0.95 && '✓ 优秀：保留了绝大部分信息'}
              {selectedVariance >= 0.9 && selectedVariance < 0.95 && '✓ 良好：信息损失可接受'}
              {selectedVariance >= 0.8 && selectedVariance < 0.9 && '⚠ 一般：有明显信息损失'}
              {selectedVariance < 0.8 && '⚠ 较差：损失过多信息'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">方差解释率图</div>
          <svg viewBox="0 0 300 280" className="w-full">
            <defs>
              <pattern id="gridVE" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="280" fill="url(#gridVE)" />

            {/* Axes */}
            <line x1="50" y1="230" x2="280" y2="230" stroke="#94a3b8" strokeWidth="1" />
            <line x1="50" y1="230" x2="50" y2="30" stroke="#94a3b8" strokeWidth="1" />

            {/* Y-axis labels */}
            <text x="40" y="35" fontSize="9" fill="#64748b" textAnchor="end">100%</text>
            <text x="40" y="130" fontSize="9" fill="#64748b" textAnchor="end">50%</text>
            <text x="40" y="230" fontSize="9" fill="#64748b" textAnchor="end">0%</text>

            {/* Bars - individual variance */}
            {explainedRatio.map((v, i) => {
              const barWidth = 25;
              const x = 55 + i * 28;
              const height = v * 180;
              return (
                <g key={i}>
                  <rect x={x} y={230 - height} width={barWidth} height={height}
                    fill={i < numComponents ? '#10b981' : '#d1d5db'} rx="2" />
                  <text x={x + barWidth / 2} y="245" fontSize="8" fill="#64748b" textAnchor="middle">
                    PC{i + 1}
                  </text>
                </g>
              );
            })}

            {/* Cumulative line */}
            <polyline
              points={cumulative.map((v, i) => `${68 + i * 28},${230 - v * 180}`).join(' ')}
              fill="none" stroke="#3b82f6" strokeWidth="2" />
            {cumulative.map((v, i) => (
              <circle key={`dot-${i}`}
                cx={68 + i * 28} cy={230 - v * 180}
                r="4" fill="#3b82f6" stroke="white" strokeWidth="1" />
            ))}

            {/* Threshold line at selected components */}
            <line x1={55 + numComponents * 28} y1="30"
              x2={55 + numComponents * 28} y2="230"
              stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />

            {/* Threshold label */}
            <text x={55 + numComponents * 28} y="25" fontSize="9" fill="#ef4444" textAnchor="middle">
              k={numComponents}
            </text>

            {/* Legend */}
            <g transform="translate(180, 15)">
              <rect x="0" y="0" width="12" height="12" fill="#10b981" rx="2" />
              <text x="16" y="10" fontSize="9" fill="#64748b">各PC方差</text>
              <line x1="0" y1="20" x2="12" y2="20" stroke="#3b82f6" strokeWidth="2" />
              <circle cx="6" cy="20" r="3" fill="#3b82f6" />
              <text x="16" y="24" fontSize="9" fill="#64748b">累积方差</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>肘部法则</strong>：选择累积方差曲线开始变平缓的点，通常保留 90-95% 方差即可。
      </div>
    </div>
  );
}
