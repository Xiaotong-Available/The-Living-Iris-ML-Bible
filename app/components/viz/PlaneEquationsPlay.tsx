'use client';
import { useState } from 'react';

export default function PlaneEquationsPlay() {
  const [eqType, setEqType] = useState<'implicit' | 'parametric' | 'normal'>('implicit');

  // Different representations of the same plane
  // Implicit: x + y + z = 3
  // Parametric: p = p0 + s*v1 + t*v2
  // Normal form: n·(p - p0) = 0

  const representations = {
    implicit: {
      name: '隐式方程',
      equation: 'ax + by + cz = d',
      example: 'x + y + z = 3',
      pros: ['简洁', '易判断点在哪侧', '易计算距离'],
      cons: ['不直接给出点的参数化']
    },
    parametric: {
      name: '参数方程',
      equation: 'p = p₀ + s·v₁ + t·v₂',
      example: 'p = (1,1,1) + s(1,-1,0) + t(1,0,-1)',
      pros: ['直接生成平面上的点', '便于绘图'],
      cons: ['需要基点和两个方向向量']
    },
    normal: {
      name: '法线方程',
      equation: 'n·(p - p₀) = 0',
      example: '(1,1,1)·(p - (1,1,1)) = 0',
      pros: ['几何意义清晰', '法向量明确'],
      cons: ['需要法向量和基点']
    }
  };

  const rep = representations[eqType];

  // 2D visualization showing equivalent forms
  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Line: x + y = 2 (2D analog)
  const linePoints = { x1: -1, y1: 3, x2: 3, y2: -1 };
  
  // Point on line and normal
  const p0 = { x: 1, y: 1 };
  const normal = { x: 1, y: 1 };
  const normLen = Math.sqrt(2);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 平面方程的三种形式</h3>
        <p className="text-sm text-slate-500">隐式、参数、法线 — 同一平面的不同表示</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">方程形式</div>
            <div className="flex gap-2">
              {Object.entries(representations).map(([key, { name }]) => (
                <button key={key} onClick={() => setEqType(key as any)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
                    eqType === key ? 'bg-indigo-500 text-white' : 'bg-slate-100'
                  }`}>{name}</button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm" style={{ borderLeft: '4px solid #6366f1' }}>
            <div className="text-sm font-medium text-indigo-700 mb-2">{rep.name}</div>
            <div className="font-mono text-lg text-center bg-indigo-50 rounded p-3 mb-2">
              {rep.equation}
            </div>
            <div className="text-xs text-slate-500 text-center">
              例：{rep.example}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-700 font-medium mb-1">优点</div>
              <ul className="text-xs text-emerald-600 space-y-0.5">
                {rep.pros.map((p, i) => <li key={i}>• {p}</li>)}
              </ul>
            </div>
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-xs text-amber-700 font-medium mb-1">缺点</div>
              <ul className="text-xs text-amber-600 space-y-0.5">
                {rep.cons.map((c, i) => <li key={i}>• {c}</li>)}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">转换关系</div>
            <div className="text-xs text-slate-600 space-y-1 font-mono bg-slate-50 rounded p-2">
              <div>隐式 → 法线：n = (a,b,c), d/||n|| = 到原点距离</div>
              <div>参数 → 隐式：n = v₁ × v₂, 代入 p₀</div>
              <div>法线 → 隐式：展开 n·p = n·p₀</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">2D 类比：直线 x + y = 2</div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridPE" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowPE" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridPE)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* The line */}
            <line
              x1={toScreen(linePoints.x1, linePoints.y1).x}
              y1={toScreen(linePoints.x1, linePoints.y1).y}
              x2={toScreen(linePoints.x2, linePoints.y2).x}
              y2={toScreen(linePoints.x2, linePoints.y2).y}
              stroke="#6366f1" strokeWidth="3" />

            {/* Based on equation type, show different elements */}
            {eqType === 'implicit' && (
              <>
                {/* Show distance to origin */}
                <line x1={cx} y1={cy}
                  x2={toScreen(1, 1).x} y2={toScreen(1, 1).y}
                  stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                <text x={toScreen(0.3, 0.7).x} y={toScreen(0.3, 0.7).y}
                  fontSize="10" fill="#ef4444">d/||n||</text>
              </>
            )}

            {eqType === 'parametric' && (
              <>
                {/* Show base point and direction vectors */}
                <circle cx={toScreen(p0.x, p0.y).x} cy={toScreen(p0.x, p0.y).y}
                  r="6" fill="#10b981" stroke="white" strokeWidth="2" />
                <line x1={toScreen(p0.x, p0.y).x} y1={toScreen(p0.x, p0.y).y}
                  x2={toScreen(p0.x + 1, p0.y - 1).x} y2={toScreen(p0.x + 1, p0.y - 1).y}
                  stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowPE)" />
                <text x={toScreen(p0.x + 0.3, p0.y - 0.3).x} y={toScreen(p0.x + 0.3, p0.y - 0.3).y}
                  fontSize="10" fill="#3b82f6">v</text>
                <text x={toScreen(p0.x - 0.3, p0.y + 0.3).x} y={toScreen(p0.x - 0.3, p0.y + 0.3).y}
                  fontSize="10" fill="#10b981">p₀</text>
              </>
            )}

            {eqType === 'normal' && (
              <>
                {/* Show normal vector */}
                <circle cx={toScreen(p0.x, p0.y).x} cy={toScreen(p0.x, p0.y).y}
                  r="6" fill="#10b981" stroke="white" strokeWidth="2" />
                <line x1={toScreen(p0.x, p0.y).x} y1={toScreen(p0.x, p0.y).y}
                  x2={toScreen(p0.x + normal.x / normLen, p0.y + normal.y / normLen).x}
                  y2={toScreen(p0.x + normal.x / normLen, p0.y + normal.y / normLen).y}
                  stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowPE)" />
                <text x={toScreen(p0.x + 0.8, p0.y + 0.8).x} y={toScreen(p0.x + 0.8, p0.y + 0.8).y}
                  fontSize="10" fill="#f59e0b" fontWeight="600">n</text>
              </>
            )}

            <circle cx={cx} cy={cy} r="3" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {eqType === 'implicit' && '隐式方程直接给出到原点的距离'}
            {eqType === 'parametric' && '参数方程：从 p₀ 沿 v 方向移动'}
            {eqType === 'normal' && '法线方程：n 垂直于平面'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>选择建议</strong>：判断位置用隐式，生成点用参数式，几何分析用法线式。
      </div>
    </div>
  );
}
