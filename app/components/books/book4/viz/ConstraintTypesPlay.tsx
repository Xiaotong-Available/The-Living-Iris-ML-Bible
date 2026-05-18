'use client';
import { useState } from 'react';

export default function ConstraintTypesPlay() {
  const [constraintType, setConstraintType] = useState<'equality' | 'inequality' | 'both'>('equality');

  const constraints = {
    equality: {
      name: '等式约束',
      symbol: 'g(x) = 0',
      example: 'x² + y² = 1',
      feasible: '曲线',
      method: '拉格朗日乘子法',
      color: '#3b82f6'
    },
    inequality: {
      name: '不等式约束',
      symbol: 'h(x) ≤ 0',
      example: 'x + y ≤ 2',
      feasible: '区域',
      method: 'KKT 条件',
      color: '#10b981'
    },
    both: {
      name: '混合约束',
      symbol: 'g=0, h≤0',
      example: '圆上且在半平面内',
      feasible: '弧段',
      method: 'KKT + 拉格朗日',
      color: '#f59e0b'
    }
  };

  const c = constraints[constraintType];

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 约束类型对比</h3>
        <p className="text-sm text-slate-500">等式、不等式及混合约束的可行域</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">约束类型</div>
            <div className="flex gap-2">
              {Object.entries(constraints).map(([key, val]) => (
                <button key={key} onClick={() => setConstraintType(key as any)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition`}
                  style={{ 
                    backgroundColor: constraintType === key ? val.color : '#f1f5f9',
                    color: constraintType === key ? 'white' : '#64748b'
                  }}>
                  {val.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm" style={{ borderLeft: `4px solid ${c.color}` }}>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-slate-500">约束形式</div>
                <div className="font-mono font-bold" style={{ color: c.color }}>{c.symbol}</div>
              </div>
              <div>
                <div className="text-slate-500">示例</div>
                <div className="font-mono">{c.example}</div>
              </div>
              <div>
                <div className="text-slate-500">可行域</div>
                <div className="font-bold">{c.feasible}</div>
              </div>
              <div>
                <div className="text-slate-500">求解方法</div>
                <div className="font-bold">{c.method}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">优化问题形式</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-3 space-y-1">
              <div>min f(x)</div>
              {constraintType === 'equality' && <div className="text-blue-600">s.t. g(x) = 0</div>}
              {constraintType === 'inequality' && <div className="text-emerald-600">s.t. h(x) ≤ 0</div>}
              {constraintType === 'both' && (
                <>
                  <div className="text-blue-600">s.t. g(x) = 0</div>
                  <div className="text-emerald-600">    h(x) ≤ 0</div>
                </>
              )}
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: c.color + '15' }}>
            <div className="text-sm font-medium" style={{ color: c.color }}>
              {constraintType === 'equality' && '等式约束将搜索空间限制在曲线/曲面上'}
              {constraintType === 'inequality' && '不等式约束定义一个可行区域，最优可能在边界或内部'}
              {constraintType === 'both' && '混合约束的可行域是区域与曲线的交集'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCT" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCT)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Equality constraint: circle */}
            {(constraintType === 'equality' || constraintType === 'both') && (
              <circle cx={cx} cy={cy} r={scale * 1.5}
                fill="none" stroke="#3b82f6" strokeWidth="3" />
            )}

            {/* Inequality constraint: half-plane */}
            {(constraintType === 'inequality' || constraintType === 'both') && (
              <>
                <polygon 
                  points={`20,20 ${toScreen(2.5, 0).x},20 20,${toScreen(0, 2.5).y}`}
                  fill="#10b98130" />
                <line x1={toScreen(2.5, 0).x} y1="20" x2="20" y2={toScreen(0, 2.5).y}
                  stroke="#10b981" strokeWidth="2" />
              </>
            )}

            {/* Feasible points/region highlight */}
            {constraintType === 'equality' && (
              <circle cx={toScreen(-1.06, 1.06).x} cy={toScreen(-1.06, 1.06).y}
                r="8" fill="#3b82f6" stroke="white" strokeWidth="2" />
            )}
            {constraintType === 'inequality' && (
              <circle cx={toScreen(0.5, 0.5).x} cy={toScreen(0.5, 0.5).y}
                r="8" fill="#10b981" stroke="white" strokeWidth="2" />
            )}
            {constraintType === 'both' && (
              <>
                <path d={`M ${toScreen(0, 1.5).x} ${toScreen(0, 1.5).y} 
                  A ${scale * 1.5} ${scale * 1.5} 0 0 0 ${toScreen(1.5, 0).x} ${toScreen(1.5, 0).y}`}
                  fill="none" stroke="#f59e0b" strokeWidth="4" />
                <circle cx={toScreen(1.06, 1.06).x} cy={toScreen(1.06, 1.06).y}
                  r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
              </>
            )}

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Labels */}
            {constraintType === 'equality' && (
              <text x={toScreen(1.2, 1.2).x} y={toScreen(1.2, 1.2).y} fontSize="10" fill="#3b82f6">g(x)=0</text>
            )}
            {constraintType === 'inequality' && (
              <text x={toScreen(0.3, 1.5).x} y={toScreen(0.3, 1.5).y} fontSize="10" fill="#10b981">h(x)≤0</text>
            )}
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {constraintType === 'equality' && '可行域是圆周（一维曲线）'}
            {constraintType === 'inequality' && '可行域是三角区域（二维）'}
            {constraintType === 'both' && '可行域是圆弧（一维曲线段）'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>关键区别</strong>：等式约束降低维度，不等式约束划分区域。最优点可能在约束边界上，也可能在内部。
      </div>
    </div>
  );
}
