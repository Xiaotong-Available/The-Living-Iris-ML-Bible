'use client';
import { useState } from 'react';

export default function ConicDegeneratePlay() {
  const [caseType, setCaseType] = useState<'point' | 'lines' | 'parallel' | 'empty'>('point');

  const cases = {
    point: {
      name: '单点',
      equation: 'x² + y² = 0',
      description: '只有原点 (0,0) 满足',
      condition: '椭圆退化：常数项为0',
      color: '#10b981'
    },
    lines: {
      name: '两条相交直线',
      equation: 'x² - y² = 0 即 (x-y)(x+y) = 0',
      description: 'y = x 和 y = -x 两条直线',
      condition: '双曲线退化：常数项为0',
      color: '#f59e0b'
    },
    parallel: {
      name: '两条平行直线',
      equation: 'x² - 1 = 0 即 (x-1)(x+1) = 0',
      description: 'x = 1 和 x = -1',
      condition: '抛物线退化',
      color: '#3b82f6'
    },
    empty: {
      name: '空集',
      equation: 'x² + y² + 1 = 0',
      description: '无实数解',
      condition: '虚椭圆：右侧为负',
      color: '#94a3b8'
    }
  };

  const current = cases[caseType];

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 退化圆锥曲线</h3>
        <p className="text-sm text-slate-500">特殊参数导致的边界情况</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">退化类型</div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(cases).map(([key, val]) => (
                <button key={key} onClick={() => setCaseType(key as any)}
                  className={`py-2 text-xs rounded-lg font-medium transition ${
                    caseType === key ? 'text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                  style={{ backgroundColor: caseType === key ? val.color : undefined }}>
                  {val.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: current.color + '15', borderLeft: `4px solid ${current.color}` }}>
            <div className="text-lg font-bold" style={{ color: current.color }}>{current.name}</div>
            <div className="font-mono text-sm mt-2 bg-white/50 rounded p-2">
              {current.equation}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">几何描述</div>
            <div className="text-sm text-slate-600">{current.description}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">退化条件</div>
            <div className="text-sm text-slate-600">{current.condition}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">判断方法</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>1. 计算矩阵 M 的行列式</div>
              <div>2. det(M) = 0 时曲线退化</div>
              <div>3. 进一步分析子式确定退化类型</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCD2" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCD2)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Draw based on case type */}
            {caseType === 'point' && (
              <circle cx={cx} cy={cy} r="8" fill={current.color} stroke="white" strokeWidth="2" />
            )}

            {caseType === 'lines' && (
              <>
                <line x1={toScreen(-2.5, -2.5).x} y1={toScreen(-2.5, -2.5).y}
                  x2={toScreen(2.5, 2.5).x} y2={toScreen(2.5, 2.5).y}
                  stroke={current.color} strokeWidth="3" />
                <line x1={toScreen(-2.5, 2.5).x} y1={toScreen(-2.5, 2.5).y}
                  x2={toScreen(2.5, -2.5).x} y2={toScreen(2.5, -2.5).y}
                  stroke={current.color} strokeWidth="3" />
                <text x={toScreen(2, 2.3).x} y={toScreen(2, 2.3).y} fontSize="10" fill={current.color}>y=x</text>
                <text x={toScreen(2, -2.3).x} y={toScreen(2, -2.3).y} fontSize="10" fill={current.color}>y=-x</text>
              </>
            )}

            {caseType === 'parallel' && (
              <>
                <line x1={toScreen(1, -2.5).x} y1={toScreen(1, -2.5).y}
                  x2={toScreen(1, 2.5).x} y2={toScreen(1, 2.5).y}
                  stroke={current.color} strokeWidth="3" />
                <line x1={toScreen(-1, -2.5).x} y1={toScreen(-1, -2.5).y}
                  x2={toScreen(-1, 2.5).x} y2={toScreen(-1, 2.5).y}
                  stroke={current.color} strokeWidth="3" />
                <text x={toScreen(1.2, 2).x} y={toScreen(1.2, 2).y} fontSize="10" fill={current.color}>x=1</text>
                <text x={toScreen(-1.5, 2).x} y={toScreen(-1.5, 2).y} fontSize="10" fill={current.color}>x=-1</text>
              </>
            )}

            {caseType === 'empty' && (
              <>
                <text x={cx} y={cy} fontSize="40" fill={current.color} textAnchor="middle" dominantBaseline="middle">∅</text>
                <text x={cx} y={cy + 40} fontSize="12" fill={current.color} textAnchor="middle">无实数解</text>
              </>
            )}

            {caseType !== 'empty' && (
              <circle cx={cx} cy={cy} r="3" fill="#374151" />
            )}
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {caseType === 'point' && '椭圆退化为一点'}
            {caseType === 'lines' && '双曲线退化为渐近线'}
            {caseType === 'parallel' && '抛物线退化为平行线'}
            {caseType === 'empty' && '虚曲线，无图像'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>识别技巧</strong>：当 Ax² + Bxy + Cy² + Dx + Ey + F = 0 能因式分解为两个一次式的乘积时，曲线退化。
      </div>
    </div>
  );
}
