'use client';
import { useState } from 'react';

export default function SVDApplicationPlay() {
  const [k, setK] = useState(2);

  // SVD applications overview
  const apps = [
    { name: '图像压缩', icon: '🖼️', desc: '保留前k个奇异值重构图像' },
    { name: '推荐系统', icon: '⭐', desc: '用户-物品矩阵的低秩近似' },
    { name: '文本分析', icon: '📝', desc: 'LSA/LSI 潜在语义分析' },
    { name: '去噪', icon: '🔇', desc: '丢弃小奇异值（噪声）' },
  ];

  // Simulated singular values
  const singularValues = [10, 6, 3, 1.5, 0.8, 0.4, 0.2, 0.1];
  const total = singularValues.reduce((a, b) => a + b * b, 0);
  
  const kept = singularValues.slice(0, k);
  const keptEnergy = kept.reduce((a, b) => a + b * b, 0);
  const energyRatio = keptEnergy / total;

  // Compression ratio (simplified)
  const m = 100, n = 80;
  const original = m * n;
  const compressed = k * (m + n + 1);
  const compressionRatio = compressed / original;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 SVD 应用场景</h3>
        <p className="text-sm text-slate-500">A ≈ UₖΣₖVₖᵀ — 低秩近似的威力</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              保留奇异值数 k = {k}
            </div>
            <input type="range" min="1" max={singularValues.length} step="1" value={k}
              onChange={(e) => setK(parseInt(e.target.value))}
              className="w-full accent-cyan-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>1</span>
              <span>{singularValues.length} (全部)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-cyan-100 rounded-lg p-3">
              <div className="text-xs text-cyan-600">能量保留</div>
              <div className="text-2xl font-bold text-cyan-700">{(energyRatio * 100).toFixed(1)}%</div>
            </div>
            <div className="bg-emerald-100 rounded-lg p-3">
              <div className="text-xs text-emerald-600">压缩比</div>
              <div className="text-2xl font-bold text-emerald-700">{(compressionRatio * 100).toFixed(1)}%</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">奇异值分布</div>
            <div className="flex items-end gap-1 h-16">
              {singularValues.map((s, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className={`w-full rounded-t ${i < k ? 'bg-cyan-400' : 'bg-slate-200'}`}
                    style={{ height: `${s / singularValues[0] * 100}%` }} />
                  <div className="text-xs text-slate-400 mt-1">σ{i + 1}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">主要应用</div>
            <div className="grid grid-cols-2 gap-2">
              {apps.map((app, i) => (
                <div key={i} className="bg-slate-50 rounded p-2">
                  <div className="text-lg">{app.icon}</div>
                  <div className="text-xs font-medium text-slate-700">{app.name}</div>
                  <div className="text-xs text-slate-500">{app.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-cyan-50 rounded-lg p-3">
            <div className="text-sm font-medium text-cyan-700">低秩近似定理</div>
            <div className="text-xs text-cyan-600 mt-1">
              Aₖ = UₖΣₖVₖᵀ 是秩为 k 的最佳近似（Frobenius 范数）
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">SVD 分解结构</div>
          <svg viewBox="0 0 280 300" className="w-full">
            <defs>
              <pattern id="gridSVDA" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="300" fill="url(#gridSVDA)" />

            {/* Original matrix A */}
            <g transform="translate(20, 30)">
              <text x="30" y="-5" fontSize="10" fill="#64748b" textAnchor="middle">A (m×n)</text>
              <rect x="0" y="0" width="60" height="80" fill="#3b82f620" stroke="#3b82f6" strokeWidth="2" rx="4" />
            </g>

            {/* Equals */}
            <text x="95" y="75" fontSize="16" fill="#64748b">=</text>

            {/* U matrix */}
            <g transform="translate(110, 30)">
              <text x="20" y="-5" fontSize="10" fill="#64748b" textAnchor="middle">Uₖ</text>
              <rect x="0" y="0" width="40" height="80" fill="#10b98120" stroke="#10b981" strokeWidth="2" rx="4" />
              {/* Highlight k columns */}
              <rect x="0" y="0" width={40 * k / singularValues.length} height="80" fill="#10b98140" rx="4" />
            </g>

            {/* Sigma matrix */}
            <g transform="translate(155, 30)">
              <text x="20" y="-5" fontSize="10" fill="#64748b" textAnchor="middle">Σₖ</text>
              <rect x="0" y="0" width="40" height="40" fill="#f59e0b20" stroke="#f59e0b" strokeWidth="2" rx="4" />
              {/* Diagonal elements */}
              {Array.from({ length: Math.min(k, 4) }, (_, i) => (
                <circle key={i} cx={10 + i * 10} cy={10 + i * 10} r="4" fill="#f59e0b" />
              ))}
            </g>

            {/* V^T matrix */}
            <g transform="translate(200, 30)">
              <text x="30" y="-5" fontSize="10" fill="#64748b" textAnchor="middle">Vₖᵀ</text>
              <rect x="0" y="0" width="60" height="40" fill="#8b5cf620" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              {/* Highlight k rows */}
              <rect x="0" y="0" width="60" height={40 * k / singularValues.length} fill="#8b5cf640" rx="4" />
            </g>

            {/* Storage comparison */}
            <g transform="translate(20, 140)">
              <text x="120" y="0" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="600">存储对比</text>
              
              <rect x="20" y="15" width="200" height="25" fill="#3b82f620" stroke="#3b82f6" rx="4" />
              <text x="120" y="32" fontSize="10" fill="#3b82f6" textAnchor="middle">原始: {m}×{n} = {original}</text>
              
              <rect x="20" y="50" width={200 * compressionRatio} height="25" fill="#10b98140" stroke="#10b981" rx="4" />
              <text x="20 + ${200 * compressionRatio / 2}" y="67" fontSize="10" fill="#10b981" textAnchor="middle">
                压缩: k({m}+{n}+1) = {compressed}
              </text>
            </g>

            {/* Quality indicator */}
            <g transform="translate(20, 220)">
              <text x="120" y="0" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="600">近似质量</text>
              
              <rect x="20" y="15" width="200" height="20" fill="#e2e8f0" rx="10" />
              <rect x="20" y="15" width={200 * energyRatio} height="20" fill="#06b6d4" rx="10" />
              <text x="120" y="30" fontSize="10" fill="white" textAnchor="middle" fontWeight="bold">
                {(energyRatio * 100).toFixed(0)}% 能量
              </text>
              
              <text x="20" y="50" fontSize="9" fill="#64748b">0%</text>
              <text x="220" y="50" fontSize="9" fill="#64748b">100%</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心思想</strong>：大部分"能量"集中在前几个奇异值，丢弃小奇异值实现压缩/去噪。
      </div>
    </div>
  );
}
