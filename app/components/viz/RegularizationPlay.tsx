'use client';
import { useState } from 'react';

export default function RegularizationPlay() {
  const [lambda, setLambda] = useState(0);

  // Original matrix A (singular/semi-definite)
  // A = [[1, 1], [1, 1]] has eigenvalues 0 and 2
  const a = [[1, 1], [1, 1]];
  
  // Regularized: A + λI
  const aReg = [[1 + lambda, 1], [1, 1 + lambda]];
  
  // Eigenvalues of regularized matrix
  const trace = aReg[0][0] + aReg[1][1];
  const det = aReg[0][0] * aReg[1][1] - aReg[0][1] * aReg[1][0];
  const disc = Math.sqrt(Math.max(0, trace * trace - 4 * det));
  const eigVal1 = (trace + disc) / 2;
  const eigVal2 = (trace - disc) / 2;
  
  // Condition number
  const condNum = eigVal2 > 0.001 ? eigVal1 / eigVal2 : Infinity;

  // Status
  let status = '';
  let statusColor = '';
  if (lambda < 0.01) {
    status = '奇异（不可逆）';
    statusColor = '#ef4444';
  } else if (lambda < 0.5) {
    status = '病态（条件数大）';
    statusColor = '#f59e0b';
  } else {
    status = '良态（稳定）';
    statusColor = '#10b981';
  }

  const scale = 50;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 正则化与正定性</h3>
        <p className="text-sm text-slate-500">A + λI 将半正定变为正定</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              正则化参数 λ = {lambda.toFixed(2)}
            </div>
            <input type="range" min="0" max="2" step="0.01" value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-orange-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0 (无正则)</span>
              <span>1</span>
              <span>2 (强正则)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">原矩阵 A</div>
              <div className="flex justify-center mt-1">
                <div className="border-l border-r border-slate-400 px-1 text-xs font-mono">
                  <div className="flex gap-1">
                    <span className="w-6 text-center">1</span>
                    <span className="w-6 text-center">1</span>
                  </div>
                  <div className="flex gap-1">
                    <span className="w-6 text-center">1</span>
                    <span className="w-6 text-center">1</span>
                  </div>
                </div>
              </div>
              <div className="text-xs text-red-500 text-center mt-1">det=0, 奇异</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">正则化 A+λI</div>
              <div className="flex justify-center mt-1">
                <div className="border-l border-r border-slate-400 px-1 text-xs font-mono">
                  <div className="flex gap-1">
                    <span className="w-8 text-center bg-orange-100 rounded">{(1+lambda).toFixed(1)}</span>
                    <span className="w-8 text-center">1</span>
                  </div>
                  <div className="flex gap-1">
                    <span className="w-8 text-center">1</span>
                    <span className="w-8 text-center bg-orange-100 rounded">{(1+lambda).toFixed(1)}</span>
                  </div>
                </div>
              </div>
              <div className="text-xs text-emerald-500 text-center mt-1">
                det={det.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-lg p-3 ${eigVal2 > 0.01 ? 'bg-emerald-50' : 'bg-red-50'}`}>
              <div className="text-xs text-slate-500">最小特征值</div>
              <div className={`text-xl font-bold ${eigVal2 > 0.01 ? 'text-emerald-600' : 'text-red-600'}`}>
                {eigVal2.toFixed(3)}
              </div>
              <div className="text-xs text-slate-400">原始: 0</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-500">条件数 κ</div>
              <div className="text-xl font-bold text-slate-700">
                {condNum < 1000 ? condNum.toFixed(1) : '∞'}
              </div>
              <div className="text-xs text-slate-400">λ↑ → κ↓</div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: statusColor + '20', borderLeft: `4px solid ${statusColor}` }}>
            <div className="text-lg font-bold" style={{ color: statusColor }}>{status}</div>
            <div className="text-xs text-slate-600 mt-1">
              {lambda < 0.01 && '最小特征值=0，矩阵不可逆'}
              {lambda >= 0.01 && lambda < 0.5 && '可逆但数值不稳定，需要更大 λ'}
              {lambda >= 0.5 && '所有特征值充分远离0，数值稳定'}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">应用场景</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• <strong>岭回归</strong>: (XᵀX + λI)⁻¹Xᵀy</div>
              <div>• <strong>协方差估计</strong>: Σ + λI</div>
              <div>• <strong>数值稳定</strong>: 避免除以接近0的特征值</div>
              <div>• <strong>过拟合</strong>: 大λ收缩参数向0</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">特征值谱变化</div>
          <svg viewBox="0 0 300 250" className="w-full">
            <defs>
              <pattern id="gridRG" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="250" fill="url(#gridRG)" />

            {/* Axes */}
            <line x1="50" y1="200" x2="280" y2="200" stroke="#94a3b8" strokeWidth="1" />
            <line x1="50" y1="200" x2="50" y2="30" stroke="#94a3b8" strokeWidth="1" />

            {/* Zero line */}
            <line x1="50" y1="200" x2="280" y2="200" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />
            <text x="30" y="205" fontSize="10" fill="#ef4444">0</text>

            {/* Eigenvalue bars */}
            <g>
              {/* Original eigenvalues */}
              <rect x="80" y={200 - 0} width="30" height="2" fill="#94a3b8" />
              <rect x="80" y={200 - 80} width="30" height="8" fill="#94a3b8" />
              <text x="95" y="220" fontSize="9" fill="#64748b" textAnchor="middle">原始</text>

              {/* Regularized eigenvalues */}
              <rect x="150" y={200 - eigVal2 * 40} width="30" height="8" 
                fill={eigVal2 > 0.01 ? '#10b981' : '#ef4444'} />
              <rect x="150" y={200 - eigVal1 * 40} width="30" height="8" fill="#10b981" />
              <text x="165" y="220" fontSize="9" fill="#64748b" textAnchor="middle">+λI</text>

              {/* Labels */}
              <text x="115" y={200 - 0 - 5} fontSize="9" fill="#64748b">λ₂=0</text>
              <text x="115" y={200 - 80 - 5} fontSize="9" fill="#64748b">λ₁=2</text>
              <text x="185" y={200 - eigVal2 * 40 - 5} fontSize="9" fill="#10b981">
                λ₂={eigVal2.toFixed(1)}
              </text>
              <text x="185" y={200 - eigVal1 * 40 - 5} fontSize="9" fill="#10b981">
                λ₁={eigVal1.toFixed(1)}
              </text>
            </g>

            {/* Arrow showing shift */}
            {lambda > 0 && (
              <path d={`M 125 ${200 - 5} L 145 ${200 - eigVal2 * 40}`}
                fill="none" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowRG)" />
            )}

            <defs>
              <marker id="arrowRG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            <text x="165" y="25" fontSize="12" fill="#64748b" textAnchor="middle">
              λ + {lambda.toFixed(1)} = 正移位
            </text>
          </svg>

          <div className="mt-4 text-center">
            <div className="text-sm text-slate-600 mb-2">等高线变化</div>
            <div className="flex justify-center gap-4">
              <div className="text-center">
                <svg viewBox="0 0 80 80" className="w-16 h-16">
                  <line x1="10" y1="10" x2="70" y2="70" stroke="#ef4444" strokeWidth="3" />
                  <text x="40" y="75" fontSize="8" fill="#64748b" textAnchor="middle">λ=0</text>
                </svg>
                <div className="text-xs text-red-500">退化为直线</div>
              </div>
              <div className="text-center">
                <svg viewBox="0 0 80 80" className="w-16 h-16">
                  <ellipse cx="40" cy="40" rx="30" ry="10" fill="none" stroke="#10b981" strokeWidth="2"
                    transform="rotate(-45 40 40)" />
                  <text x="40" y="75" fontSize="8" fill="#64748b" textAnchor="middle">λ{'>'} 0</text>
                </svg>
                <div className="text-xs text-emerald-500">恢复为椭圆</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心原理</strong>：A+λI 将所有特征值增加 λ，使半正定变正定，奇异变可逆，病态变良态。
      </div>
    </div>
  );
}
