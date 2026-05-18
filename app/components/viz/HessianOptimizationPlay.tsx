'use client';
import { useState } from 'react';

export default function HessianOptimizationPlay() {
  const [funcType, setFuncType] = useState<'convex' | 'concave' | 'saddle'>('convex');

  const functions = {
    convex: {
      name: '凸函数',
      formula: 'f(x,y) = x² + y²',
      hessian: [[2, 0], [0, 2]],
      eigenvalues: [2, 2],
      criticalType: '严格极小点',
      gradient: '∇f = [2x, 2y]',
      condition: 'Hessian 正定',
      color: '#10b981'
    },
    concave: {
      name: '凹函数',
      formula: 'f(x,y) = -x² - y²',
      hessian: [[-2, 0], [0, -2]],
      eigenvalues: [-2, -2],
      criticalType: '严格极大点',
      gradient: '∇f = [-2x, -2y]',
      condition: 'Hessian 负定',
      color: '#ef4444'
    },
    saddle: {
      name: '鞍点函数',
      formula: 'f(x,y) = x² - y²',
      hessian: [[2, 0], [0, -2]],
      eigenvalues: [2, -2],
      criticalType: '鞍点',
      gradient: '∇f = [2x, -2y]',
      condition: 'Hessian 不定',
      color: '#f59e0b'
    }
  };

  const current = functions[funcType];

  const scale = 40;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Hessian 与优化</h3>
        <p className="text-sm text-slate-500">二阶条件判断极值点类型</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">函数类型</div>
            <div className="flex gap-2">
              {Object.entries(functions).map(([key, val]) => (
                <button key={key} onClick={() => setFuncType(key as any)}
                  className={`flex-1 py-2 text-xs rounded-lg font-medium transition`}
                  style={{
                    backgroundColor: funcType === key ? val.color : '#f1f5f9',
                    color: funcType === key ? 'white' : '#64748b'
                  }}>
                  {val.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: current.color + '15', borderLeft: `4px solid ${current.color}` }}>
            <div className="font-mono text-lg" style={{ color: current.color }}>{current.formula}</div>
            <div className="text-sm text-slate-600 mt-1">{current.gradient}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">Hessian 矩阵 H</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-2 gap-2 text-center font-mono">
                  {current.hessian.map((row, i) => 
                    row.map((val, j) => (
                      <div key={`${i}-${j}`} 
                        className={`w-12 h-10 flex items-center justify-center rounded ${
                          val > 0 ? 'bg-emerald-100' : val < 0 ? 'bg-rose-100' : 'bg-slate-100'
                        }`}>
                        {val}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {current.eigenvalues.map((l, i) => (
              <div key={i} className={`rounded-lg p-3 ${l > 0 ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                <div className="text-xs text-slate-500">λ{i + 1}</div>
                <div className={`text-xl font-bold ${l > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{l}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">二阶充分条件</div>
            <div className="space-y-2 text-xs">
              <div className={`p-2 rounded flex items-center gap-2 ${funcType === 'convex' ? 'ring-2 ring-emerald-400' : ''} bg-emerald-50`}>
                <span className="text-emerald-600">✓</span>
                <span>∇f = 0 且 H 正定 → <strong>极小点</strong></span>
              </div>
              <div className={`p-2 rounded flex items-center gap-2 ${funcType === 'concave' ? 'ring-2 ring-rose-400' : ''} bg-rose-50`}>
                <span className="text-rose-600">✓</span>
                <span>∇f = 0 且 H 负定 → <strong>极大点</strong></span>
              </div>
              <div className={`p-2 rounded flex items-center gap-2 ${funcType === 'saddle' ? 'ring-2 ring-amber-400' : ''} bg-amber-50`}>
                <span className="text-amber-600">✓</span>
                <span>∇f = 0 且 H 不定 → <strong>鞍点</strong></span>
              </div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: current.color + '30' }}>
            <div className="text-sm font-bold" style={{ color: current.color }}>结论: {current.criticalType}</div>
            <div className="text-xs text-slate-600 mt-1">{current.condition}</div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">临界点邻域行为</div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridHO" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridHO)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Level curves */}
            {funcType === 'convex' && (
              [0.4, 0.7, 1, 1.4].map((r, i) => (
                <circle key={i} cx={cx} cy={cy} r={r * 60}
                  fill="none" stroke={current.color} strokeWidth="2" opacity={0.3 + i * 0.2} />
              ))
            )}

            {funcType === 'concave' && (
              [0.4, 0.7, 1, 1.4].map((r, i) => (
                <circle key={i} cx={cx} cy={cy} r={r * 60}
                  fill="none" stroke={current.color} strokeWidth="2" opacity={0.3 + i * 0.2} />
              ))
            )}

            {funcType === 'saddle' && (
              <>
                <line x1={cx - 100} y1={cy - 100} x2={cx + 100} y2={cy + 100}
                  stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
                <line x1={cx - 100} y1={cy + 100} x2={cx + 100} y2={cy - 100}
                  stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
                <path d={`M ${cx + 25} ${cy - 90} Q ${cx + 18} ${cy} ${cx + 25} ${cy + 90}`}
                  fill="none" stroke={current.color} strokeWidth="2" />
                <path d={`M ${cx - 25} ${cy - 90} Q ${cx - 18} ${cy} ${cx - 25} ${cy + 90}`}
                  fill="none" stroke={current.color} strokeWidth="2" />
              </>
            )}

            {/* Gradient arrows */}
            {funcType === 'convex' && (
              <>
                <line x1={cx + 60} y1={cy} x2={cx + 30} y2={cy} stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowB)" />
                <line x1={cx - 60} y1={cy} x2={cx - 30} y2={cy} stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowB)" />
                <line x1={cx} y1={cy - 60} x2={cx} y2={cy - 30} stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowB)" />
                <line x1={cx} y1={cy + 60} x2={cx} y2={cy + 30} stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowB)" />
              </>
            )}

            {funcType === 'concave' && (
              <>
                <line x1={cx + 30} y1={cy} x2={cx + 60} y2={cy} stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowB)" />
                <line x1={cx - 30} y1={cy} x2={cx - 60} y2={cy} stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowB)" />
                <line x1={cx} y1={cy - 30} x2={cx} y2={cy - 60} stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowB)" />
                <line x1={cx} y1={cy + 30} x2={cx} y2={cy + 60} stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowB)" />
              </>
            )}

            <defs>
              <marker id="arrowB" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
              </marker>
            </defs>

            {/* Critical point */}
            <circle cx={cx} cy={cy} r="8" fill={current.color} stroke="white" strokeWidth="3" />

            {/* Label */}
            <text x={cx} y={cy + 25} fontSize="11" fill={current.color} textAnchor="middle" fontWeight="600">
              {current.criticalType}
            </text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            蓝色箭头 = 负梯度方向（下降方向）
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>优化核心</strong>：一阶条件（∇f=0）找临界点，二阶条件（Hessian正定性）判断类型。
      </div>
    </div>
  );
}
