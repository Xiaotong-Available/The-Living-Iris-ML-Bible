'use client';
import { useState } from 'react';

export default function CovMatrixPlay() {
  const [dataType, setDataType] = useState<'positive' | 'negative' | 'uncorrelated'>('positive');

  // Pre-defined covariance matrices for different correlation patterns
  const covMatrices = {
    positive: {
      matrix: [[1.0, 0.8], [0.8, 1.0]],
      desc: 'X↑ 时 Y 也倾向 ↑',
      color: '#10b981'
    },
    negative: {
      matrix: [[1.0, -0.7], [-0.7, 1.0]],
      desc: 'X↑ 时 Y 倾向 ↓',
      color: '#ef4444'
    },
    uncorrelated: {
      matrix: [[1.5, 0.1], [0.1, 0.8]],
      desc: 'X 与 Y 几乎独立',
      color: '#64748b'
    }
  };

  const current = covMatrices[dataType];
  const cov = current.matrix;

  // Eigenvalue decomposition for visualization
  const a = cov[0][0], b = cov[0][1], d = cov[1][1];
  const trace = a + d;
  const det = a * d - b * b;
  const disc = Math.sqrt(Math.max(0, trace * trace / 4 - det));
  const lambda1 = trace / 2 + disc;
  const lambda2 = trace / 2 - disc;

  // Eigenvector angle
  const angle = b !== 0 ? Math.atan2(lambda1 - a, b) : 0;

  const scale = 60;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 协方差矩阵</h3>
        <p className="text-sm text-slate-500">Σ = (1/n) X̃ᵀX̃ — 特征间的相关结构</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">相关类型</div>
            <div className="flex gap-2">
              <button onClick={() => setDataType('positive')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  dataType === 'positive' ? 'bg-emerald-500 text-white' : 'bg-slate-100'
                }`}>正相关</button>
              <button onClick={() => setDataType('negative')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  dataType === 'negative' ? 'bg-rose-500 text-white' : 'bg-slate-100'
                }`}>负相关</button>
              <button onClick={() => setDataType('uncorrelated')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  dataType === 'uncorrelated' ? 'bg-slate-500 text-white' : 'bg-slate-100'
                }`}>无相关</button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">协方差矩阵 Σ</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-2 gap-2 text-center font-mono">
                  <div className="w-16 h-12 flex items-center justify-center bg-indigo-100 rounded text-sm">
                    {cov[0][0].toFixed(2)}
                  </div>
                  <div className={`w-16 h-12 flex items-center justify-center rounded text-sm ${
                    cov[0][1] > 0.1 ? 'bg-emerald-100' : cov[0][1] < -0.1 ? 'bg-rose-100' : 'bg-slate-100'
                  }`}>
                    {cov[0][1].toFixed(2)}
                  </div>
                  <div className={`w-16 h-12 flex items-center justify-center rounded text-sm ${
                    cov[1][0] > 0.1 ? 'bg-emerald-100' : cov[1][0] < -0.1 ? 'bg-rose-100' : 'bg-slate-100'
                  }`}>
                    {cov[1][0].toFixed(2)}
                  </div>
                  <div className="w-16 h-12 flex items-center justify-center bg-indigo-100 rounded text-sm">
                    {cov[1][1].toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              对角线 = 方差，非对角线 = 协方差
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="text-xs text-indigo-600">特征值 λ₁</div>
              <div className="text-lg font-bold text-indigo-700">{lambda1.toFixed(3)}</div>
            </div>
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="text-xs text-indigo-600">特征值 λ₂</div>
              <div className="text-lg font-bold text-indigo-700">{lambda2.toFixed(3)}</div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: current.color + '20', borderLeft: `4px solid ${current.color}` }}>
            <div className="text-sm font-bold" style={{ color: current.color }}>{current.desc}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">协方差矩阵性质</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> 对称: Σᵀ = Σ
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> 半正定: λᵢ ≥ 0
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> 对角线为方差 (≥0)
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">数据分布椭圆 (1σ)</div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCM" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCM)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Covariance ellipse */}
            <ellipse cx={cx} cy={cy}
              rx={Math.sqrt(lambda1) * scale}
              ry={Math.sqrt(lambda2) * scale}
              fill={current.color + '30'}
              stroke={current.color}
              strokeWidth="2"
              transform={`rotate(${-angle * 180 / Math.PI} ${cx} ${cy})`} />

            {/* Principal axes */}
            <line x1={cx} y1={cy}
              x2={cx + Math.cos(angle) * Math.sqrt(lambda1) * scale}
              y2={cy - Math.sin(angle) * Math.sqrt(lambda1) * scale}
              stroke="#ef4444" strokeWidth="2" />
            <line x1={cx} y1={cy}
              x2={cx + Math.cos(angle + Math.PI/2) * Math.sqrt(lambda2) * scale}
              y2={cy - Math.sin(angle + Math.PI/2) * Math.sqrt(lambda2) * scale}
              stroke="#3b82f6" strokeWidth="2" />

            {/* Center */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Labels */}
            <text x="270" y={cy - 5} fontSize="10" fill="#64748b">X</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">Y</text>
            <text x={cx + Math.cos(angle) * Math.sqrt(lambda1) * scale + 10}
              y={cy - Math.sin(angle) * Math.sqrt(lambda1) * scale}
              fontSize="10" fill="#ef4444">√λ₁</text>
            <text x={cx + Math.cos(angle + Math.PI/2) * Math.sqrt(lambda2) * scale + 10}
              y={cy - Math.sin(angle + Math.PI/2) * Math.sqrt(lambda2) * scale}
              fontSize="10" fill="#3b82f6">√λ₂</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            椭圆轴方向 = 特征向量，轴长 = √特征值
          </div>

          <div className="mt-4 bg-slate-50 rounded p-3">
            <div className="text-sm font-medium text-slate-700 mb-1">PCA 预览</div>
            <div className="text-xs text-slate-600">
              主成分方向就是协方差矩阵的特征向量，方差最大的方向对应最大特征值。
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心联系</strong>：协方差矩阵的特征分解给出数据的主方向（PCA），这是降维的数学基础。
      </div>
    </div>
  );
}
