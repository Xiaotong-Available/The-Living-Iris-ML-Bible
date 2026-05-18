'use client';
import { useState } from 'react';

export default function ConditionNumberPlay() {
  const [lambda1, setLambda1] = useState(4);
  const [lambda2, setLambda2] = useState(1);

  // Condition number κ = λ_max / λ_min
  const lambdaMax = Math.max(lambda1, lambda2);
  const lambdaMin = Math.min(lambda1, lambda2);
  const kappa = lambdaMin > 0.01 ? lambdaMax / lambdaMin : Infinity;

  // Shape of ellipse (level curves)
  const aspectRatio = lambdaMin > 0.01 ? Math.sqrt(lambdaMax / lambdaMin) : 10;

  // Convergence rate for gradient descent
  const convergenceRate = kappa < Infinity ? ((kappa - 1) / (kappa + 1)) : 1;

  let conditionDesc = '';
  let conditionColor = '';
  if (kappa < 2) {
    conditionDesc = '良态问题';
    conditionColor = '#10b981';
  } else if (kappa < 10) {
    conditionDesc = '中等条件';
    conditionColor = '#f59e0b';
  } else if (kappa < 100) {
    conditionDesc = '病态问题';
    conditionColor = '#ef4444';
  } else {
    conditionDesc = '严重病态';
    conditionColor = '#7f1d1d';
  }

  const scale = 30;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 条件数与收敛速度</h3>
        <p className="text-sm text-slate-500">κ = λ_max / λ_min 决定优化难度</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">特征值设置</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>λ₁ = {lambda1.toFixed(1)}</span>
                </div>
                <input type="range" min="0.5" max="10" step="0.1" value={lambda1}
                  onChange={(e) => setLambda1(parseFloat(e.target.value))}
                  className="w-full accent-orange-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>λ₂ = {lambda2.toFixed(1)}</span>
                </div>
                <input type="range" min="0.1" max="5" step="0.1" value={lambda2}
                  onChange={(e) => setLambda2(parseFloat(e.target.value))}
                  className="w-full accent-orange-500" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-400 to-amber-400 rounded-lg p-4 text-white">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm opacity-90">条件数 κ</div>
                <div className="text-3xl font-bold">
                  {kappa < 1000 ? kappa.toFixed(1) : '∞'}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-90">状态</div>
                <div className="text-lg font-medium">{conditionDesc}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">长短轴比</div>
              <div className="text-xl font-bold text-orange-600">{aspectRatio.toFixed(1)}:1</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">收敛因子</div>
              <div className="text-xl font-bold text-orange-600">{convergenceRate.toFixed(3)}</div>
              <div className="text-xs text-slate-400">(κ-1)/(κ+1)</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">收敛分析</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 梯度下降误差: O(((κ-1)/(κ+1))^k)</div>
              <div>• κ=1: 一步收敛（圆形等高线）</div>
              <div>• κ大: 需要更多迭代（椭圆很扁）</div>
              <div>• 预处理可减小有效条件数</div>
            </div>
          </div>

          <div className="rounded-lg p-3" style={{ backgroundColor: conditionColor + '20', borderLeft: `4px solid ${conditionColor}` }}>
            <div className="text-sm font-medium" style={{ color: conditionColor }}>
              {kappa < 10 
                ? '✓ 梯度下降收敛快'
                : '⚠ 考虑使用牛顿法或预处理'
              }
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">等高线形状（条件数可视化）</div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCN" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCN)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Elliptic level curves showing condition number effect */}
            {[0.5, 1, 1.5, 2, 2.5].map((level, i) => {
              const rx = level * scale * Math.sqrt(1 / lambdaMin);
              const ry = level * scale * Math.sqrt(1 / lambdaMax);
              return (
                <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
                  fill="none" stroke={conditionColor} strokeWidth="2" opacity={0.3 + i * 0.15} />
              );
            })}

            {/* Gradient descent path simulation */}
            {kappa < 20 && (
              <path d={`M ${cx + 80} ${cy + 20} 
                Q ${cx + 40} ${cy - 30} ${cx + 15} ${cy + 10}
                Q ${cx + 5} ${cy - 5} ${cx + 2} ${cy + 1}`}
                fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowCN)" />
            )}

            <defs>
              <marker id="arrowCN" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
              </marker>
            </defs>

            {/* Minimum point */}
            <circle cx={cx} cy={cy} r="6" fill={conditionColor} stroke="white" strokeWidth="2" />

            {/* Axes labels with eigenvalue info */}
            <text x="265" y={cy - 5} fontSize="10" fill="#64748b">x (λ={lambdaMin.toFixed(1)})</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">y (λ={lambdaMax.toFixed(1)})</text>

            {/* Condition number display */}
            <text x={cx} y="280" fontSize="12" fill={conditionColor} textAnchor="middle" fontWeight="600">
              κ = {kappa.toFixed(1)}
            </text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            椭圆越扁 → 条件数越大 → 收敛越慢
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>优化提示</strong>：条件数决定迭代次数。κ=1 是理想情况，κ {'>'} 100 需要预处理或二阶方法。
      </div>
    </div>
  );
}
