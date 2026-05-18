'use client';
import { useState } from 'react';

export default function L1L2RegularizationPlay() {
  const [regType, setRegType] = useState<'L1' | 'L2'>('L1');
  const [lambda, setLambda] = useState(1);

  // Contour of loss function (simplified as ellipse centered at optimal point)
  const optimalW = { x: 3, y: 2 };
  
  const scale = 30;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Generate L1 constraint (diamond)
  const l1Points = [
    { x: lambda, y: 0 },
    { x: 0, y: lambda },
    { x: -lambda, y: 0 },
    { x: 0, y: -lambda },
  ];

  // Generate L2 constraint (circle)
  const l2Points = Array.from({ length: 60 }, (_, i) => {
    const t = (i / 60) * 2 * Math.PI;
    return { x: lambda * Math.cos(t), y: lambda * Math.sin(t) };
  });

  // Solution point (intersection of constraint and loss contour)
  // Simplified: for L1 solution tends to be on axis, for L2 it's on the circle
  const l1Solution = lambda > Math.abs(optimalW.x) ? { x: optimalW.x, y: 0 } :
                     lambda > Math.abs(optimalW.y) ? { x: 0, y: optimalW.y } :
                     { x: lambda, y: 0 };
  
  const l2Scale = lambda / Math.sqrt(optimalW.x ** 2 + optimalW.y ** 2);
  const l2Solution = {
    x: optimalW.x * Math.min(l2Scale, 1),
    y: optimalW.y * Math.min(l2Scale, 1)
  };

  const solution = regType === 'L1' ? l1Solution : l2Solution;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 L¹ vs L² 正则化</h3>
        <p className="text-sm text-slate-500">为什么 L¹ 产生稀疏解？</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">正则化类型</div>
            <div className="flex gap-2">
              <button onClick={() => setRegType('L1')}
                className={`flex-1 py-3 rounded-lg font-medium transition ${
                  regType === 'L1' ? 'bg-amber-500 text-white' : 'bg-slate-100'
                }`}>
                L¹ (Lasso)
              </button>
              <button onClick={() => setRegType('L2')}
                className={`flex-1 py-3 rounded-lg font-medium transition ${
                  regType === 'L2' ? 'bg-blue-500 text-white' : 'bg-slate-100'
                }`}>
                L² (Ridge)
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">
              约束强度 λ = {lambda.toFixed(1)}
            </div>
            <input type="range" min="0.5" max="4" step="0.5" value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className={`w-full ${regType === 'L1' ? 'accent-amber-500' : 'accent-blue-500'}`} />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>强约束</span>
              <span>弱约束</span>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${regType === 'L1' ? 'bg-amber-100' : 'bg-blue-100'}`}>
            <div className="text-sm font-medium mb-2" style={{ color: regType === 'L1' ? '#b45309' : '#1d4ed8' }}>
              {regType === 'L1' ? 'Lasso 正则化' : 'Ridge 正则化'}
            </div>
            <div className="font-mono text-sm bg-white/50 rounded p-2">
              <div>min L(w) + λ·‖w‖{regType === 'L1' ? '₁' : '₂²'}</div>
              <div className="text-xs text-slate-500 mt-1">
                {regType === 'L1' ? '惩罚项 = |w₁| + |w₂|' : '惩罚项 = w₁² + w₂²'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">解的位置</div>
            <div className="font-mono text-sm">
              w* = [{solution.x.toFixed(2)}, {solution.y.toFixed(2)}]ᵀ
            </div>
            {regType === 'L1' && (solution.x === 0 || solution.y === 0) && (
              <div className="text-xs text-amber-600 mt-1">
                ⭐ 稀疏解！有分量为 0
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">几何解释</div>
            <div className="text-xs text-slate-600">
              {regType === 'L1' ? (
                <>
                  L¹ 约束是<strong>菱形</strong>，顶点在坐标轴上。
                  优化时，等高线更容易碰到顶点，导致某些权重 = 0。
                </>
              ) : (
                <>
                  L² 约束是<strong>圆形</strong>，没有尖角。
                  优化时，解通常不在坐标轴上，权重整体变小但不为 0。
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridReg" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridReg)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />
            <text x="270" y={cy - 5} fontSize="10" fill="#64748b">w₁</text>
            <text x={cx + 5} y="30" fontSize="10" fill="#64748b">w₂</text>

            {/* Loss contours (ellipses centered at optimal) */}
            {[1, 2, 3, 4].map((r) => (
              <ellipse key={r}
                cx={toScreen(optimalW.x, optimalW.y).x}
                cy={toScreen(optimalW.x, optimalW.y).y}
                rx={r * 20} ry={r * 15}
                fill="none" stroke="#94a3b8" strokeWidth="1" opacity={0.5} />
            ))}
            
            {/* Optimal point (no regularization) */}
            <circle cx={toScreen(optimalW.x, optimalW.y).x}
              cy={toScreen(optimalW.x, optimalW.y).y}
              r="5" fill="#64748b" />
            <text x={toScreen(optimalW.x, optimalW.y).x + 8}
              y={toScreen(optimalW.x, optimalW.y).y - 5}
              fontSize="10" fill="#64748b">ŵ (无正则化)</text>

            {/* Constraint region */}
            {regType === 'L1' ? (
              <path d={`M ${l1Points.map((p, i) => 
                `${i === 0 ? '' : 'L'} ${toScreen(p.x, p.y).x} ${toScreen(p.x, p.y).y}`
              ).join(' ')} Z`}
                fill="#f59e0b20" stroke="#f59e0b" strokeWidth="3" />
            ) : (
              <path d={`M ${l2Points.map((p, i) => 
                `${i === 0 ? '' : 'L'} ${toScreen(p.x, p.y).x} ${toScreen(p.x, p.y).y}`
              ).join(' ')} Z`}
                fill="#3b82f620" stroke="#3b82f6" strokeWidth="3" />
            )}

            {/* Solution point */}
            <circle cx={toScreen(solution.x, solution.y).x}
              cy={toScreen(solution.x, solution.y).y}
              r="8" fill={regType === 'L1' ? '#f59e0b' : '#3b82f6'}
              stroke="white" strokeWidth="3" />
            <text x={toScreen(solution.x, solution.y).x + 12}
              y={toScreen(solution.x, solution.y).y + 5}
              fontSize="11" fill={regType === 'L1' ? '#b45309' : '#1d4ed8'} fontWeight="bold">
              w*
            </text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Legend */}
            <g transform="translate(20, 20)">
              <circle cx="5" cy="5" r="4" fill="#64748b" />
              <text x="15" y="9" fontSize="9" fill="#64748b">损失等高线</text>
              
              <rect x="0" y="18" width="10" height="10" rx="2"
                fill={regType === 'L1' ? '#f59e0b40' : '#3b82f640'}
                stroke={regType === 'L1' ? '#f59e0b' : '#3b82f6'} strokeWidth="1" />
              <text x="15" y="26" fontSize="9" fill="#64748b">
                {regType === 'L1' ? 'L¹ 约束（菱形）' : 'L² 约束（圆形）'}
              </text>
            </g>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            解 = 损失等高线与约束区域的切点
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用选择</strong>：需要特征选择用 L¹（Lasso），只需防过拟合用 L²（Ridge）。
      </div>
    </div>
  );
}
