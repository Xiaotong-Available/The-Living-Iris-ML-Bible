'use client';
import { useState } from 'react';

export default function QuadSurfacePlay() {
  const [surfaceType, setSurfaceType] = useState<'bowl' | 'saddle' | 'trough'>('bowl');

  const surfaces = {
    bowl: {
      name: '碗形（正定）',
      formula: 'z = x² + y²',
      lambdas: [1, 1],
      description: '两个特征值都为正，唯一极小点在原点',
      color: '#10b981'
    },
    saddle: {
      name: '鞍形（不定）',
      formula: 'z = x² - y²',
      lambdas: [1, -1],
      description: '特征值一正一负，原点是鞍点',
      color: '#f59e0b'
    },
    trough: {
      name: '槽形（半正定）',
      formula: 'z = x²',
      lambdas: [1, 0],
      description: '一个特征值为零，沿 y 方向平坦',
      color: '#3b82f6'
    }
  };

  const current = surfaces[surfaceType];

  // Generate surface visualization (side view)
  const scale = 30;
  const cx = 150, cy = 200;

  // Generate cross-section curves
  const generateCurve = (along: 'x' | 'y') => {
    const points: string[] = [];
    for (let t = -3; t <= 3; t += 0.2) {
      let z = 0;
      if (surfaceType === 'bowl') {
        z = t * t;
      } else if (surfaceType === 'saddle') {
        z = along === 'x' ? t * t : -t * t;
      } else {
        z = along === 'x' ? t * t : 0;
      }
      const x = cx + t * scale;
      const y = cy - z * scale * 0.3;
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 二次曲面形状</h3>
        <p className="text-sm text-slate-500">z = xᵀAx 的几何形态</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">曲面类型</div>
            <div className="flex gap-2">
              {Object.entries(surfaces).map(([key, val]) => (
                <button key={key} onClick={() => setSurfaceType(key as any)}
                  className={`flex-1 py-2 text-xs rounded-lg font-medium transition`}
                  style={{
                    backgroundColor: surfaceType === key ? val.color : '#f1f5f9',
                    color: surfaceType === key ? 'white' : '#64748b'
                  }}>
                  {val.name.split('（')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: current.color + '15', borderLeft: `4px solid ${current.color}` }}>
            <div className="text-lg font-bold" style={{ color: current.color }}>{current.name}</div>
            <div className="font-mono text-sm mt-2 bg-white/50 rounded p-2">{current.formula}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特征值</div>
            <div className="flex gap-4 justify-center">
              {current.lambdas.map((l, i) => (
                <div key={i} className={`px-4 py-2 rounded-lg ${l > 0 ? 'bg-emerald-100 text-emerald-700' : l < 0 ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'}`}>
                  <span className="text-xs">λ{i + 1} = </span>
                  <span className="font-bold">{l}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">几何描述</div>
            <div className="text-sm text-slate-600">{current.description}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">优化意义</div>
            <div className="text-xs text-slate-600 space-y-1">
              {surfaceType === 'bowl' && (
                <>
                  <div>• Hessian 正定 → 严格局部极小</div>
                  <div>• 梯度下降收敛到唯一最优</div>
                  <div>• 凸优化的理想情况</div>
                </>
              )}
              {surfaceType === 'saddle' && (
                <>
                  <div>• Hessian 不定 → 既非极大也非极小</div>
                  <div>• 梯度为零但不是极值点</div>
                  <div>• 神经网络训练的常见障碍</div>
                </>
              )}
              {surfaceType === 'trough' && (
                <>
                  <div>• Hessian 半正定 → 无穷多极小点</div>
                  <div>• 沿零特征值方向的解不唯一</div>
                  <div>• 需要正则化消除歧义</div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">曲面侧视图</div>
          <svg viewBox="0 0 300 250" className="w-full">
            <defs>
              <pattern id="gridQS" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="250" fill="url(#gridQS)" />

            {/* Ground plane */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />

            {/* X-direction curve */}
            <polyline points={generateCurve('x')}
              fill="none" stroke={current.color} strokeWidth="3" />

            {/* Y-direction curve (dashed) */}
            <polyline points={generateCurve('y')}
              fill="none" stroke={current.color} strokeWidth="2" strokeDasharray="5 3" opacity="0.7" />

            {/* Origin */}
            <circle cx={cx} cy={cy} r="5" fill={current.color} stroke="white" strokeWidth="2" />

            {/* Labels */}
            <text x="270" y={cy + 15} fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="30" fontSize="10" fill="#64748b">z</text>

            {/* Legend */}
            <g transform="translate(20, 20)">
              <line x1="0" y1="5" x2="20" y2="5" stroke={current.color} strokeWidth="3" />
              <text x="25" y="8" fontSize="9" fill="#64748b">沿 x 截面</text>
              <line x1="0" y1="20" x2="20" y2="20" stroke={current.color} strokeWidth="2" strokeDasharray="5 3" />
              <text x="25" y="23" fontSize="9" fill="#64748b">沿 y 截面</text>
            </g>

            {/* Critical point type */}
            <text x={cx} y={cy + 30} fontSize="12" fill={current.color} textAnchor="middle" fontWeight="600">
              {surfaceType === 'bowl' ? '极小点' : surfaceType === 'saddle' ? '鞍点' : '极小线'}
            </text>
          </svg>

          <div className="mt-4 text-center">
            <div className="text-sm text-slate-600">等高线视图</div>
            <svg viewBox="0 0 150 150" className="w-32 h-32 mx-auto mt-2">
              {surfaceType === 'bowl' && (
                [0.3, 0.6, 0.9].map((r, i) => (
                  <circle key={i} cx="75" cy="75" r={r * 60}
                    fill="none" stroke={current.color} strokeWidth="2" opacity={0.4 + i * 0.2} />
                ))
              )}
              {surfaceType === 'saddle' && (
                <>
                  <line x1="15" y1="15" x2="135" y2="135" stroke={current.color} strokeWidth="1" strokeDasharray="3 2" />
                  <line x1="15" y1="135" x2="135" y2="15" stroke={current.color} strokeWidth="1" strokeDasharray="3 2" />
                  <path d="M 35 20 Q 75 60 115 20" fill="none" stroke={current.color} strokeWidth="2" />
                  <path d="M 35 130 Q 75 90 115 130" fill="none" stroke={current.color} strokeWidth="2" />
                </>
              )}
              {surfaceType === 'trough' && (
                <>
                  <line x1="45" y1="15" x2="45" y2="135" stroke={current.color} strokeWidth="2" />
                  <line x1="75" y1="15" x2="75" y2="135" stroke={current.color} strokeWidth="2" />
                  <line x1="105" y1="15" x2="105" y2="135" stroke={current.color} strokeWidth="2" />
                </>
              )}
              <circle cx="75" cy="75" r="3" fill={current.color} />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>曲面与优化</strong>：正定=凸函数唯一极小，不定=鞍点需逃逸，半定=解不唯一需正则化。
      </div>
    </div>
  );
}
