'use client';
import { useState } from 'react';

export default function OrthoBasisExplorer() {
  const [basisType, setBasisType] = useState<'standard' | 'orthogonal' | 'non-orthogonal'>('standard');
  const [targetPoint, setTargetPoint] = useState({ x: 3, y: 2 });

  const bases: Record<string, { u1: { x: number; y: number }; u2: { x: number; y: number }; name: string }> = {
    standard: { u1: { x: 1, y: 0 }, u2: { x: 0, y: 1 }, name: '标准正交基' },
    orthogonal: { u1: { x: 0.707, y: 0.707 }, u2: { x: -0.707, y: 0.707 }, name: '旋转45°正交基' },
    'non-orthogonal': { u1: { x: 1, y: 0.5 }, u2: { x: 0, y: 1 }, name: '非正交基' }
  };

  const { u1, u2, name } = bases[basisType];

  // Check orthogonality
  const dotU1U2 = u1.x * u2.x + u1.y * u2.y;
  const isOrthogonal = Math.abs(dotU1U2) < 0.01;

  // Check if unit vectors
  const len1 = Math.sqrt(u1.x ** 2 + u1.y ** 2);
  const len2 = Math.sqrt(u2.x ** 2 + u2.y ** 2);
  const isOrthonormal = isOrthogonal && Math.abs(len1 - 1) < 0.01 && Math.abs(len2 - 1) < 0.01;

  // Calculate coordinates
  // For orthonormal basis: simply dot product
  // For general basis: solve linear system
  const det = u1.x * u2.y - u1.y * u2.x;
  const c1 = det !== 0 ? (targetPoint.x * u2.y - targetPoint.y * u2.x) / det : 0;
  const c2 = det !== 0 ? (u1.x * targetPoint.y - u1.y * targetPoint.x) / det : 0;

  // For orthonormal, can also use dot product (should give same result)
  const c1_dot = targetPoint.x * u1.x + targetPoint.y * u1.y;
  const c2_dot = targetPoint.x * u2.x + targetPoint.y * u2.y;

  const scale = 50;
  const cx = 180, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const drawArrow = (to: { x: number; y: number }, color: string, width: number = 3) => {
    const p = toScreen(to.x, to.y);
    const origin = toScreen(0, 0);
    const angle = Math.atan2(-to.y, to.x);
    const headLen = 8;
    
    return (
      <g>
        <line x1={origin.x} y1={origin.y} x2={p.x} y2={p.y} stroke={color} strokeWidth={width} />
        <polygon
          points={`${p.x},${p.y} ${p.x - headLen * Math.cos(angle - 0.4)},${p.y + headLen * Math.sin(angle - 0.4)} ${p.x - headLen * Math.cos(angle + 0.4)},${p.y + headLen * Math.sin(angle + 0.4)}`}
          fill={color}
        />
      </g>
    );
  };

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 正交基与坐标</h3>
        <p className="text-sm text-slate-500">比较正交基和非正交基下的坐标计算</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Basis selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择基类型</div>
            <div className="flex gap-2">
              {Object.entries(bases).map(([key, { name }]) => (
                <button key={key}
                  onClick={() => setBasisType(key as any)}
                  className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition ${
                    basisType === key ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Target point */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-purple-500"></div>
              <span className="font-medium text-slate-700">目标点 p = ({targetPoint.x.toFixed(1)}, {targetPoint.y.toFixed(1)})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-3" max="3" step="0.1" value={targetPoint.x}
                  onChange={(e) => setTargetPoint({ ...targetPoint, x: parseFloat(e.target.value) })}
                  className="w-full accent-purple-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-3" max="3" step="0.1" value={targetPoint.y}
                  onChange={(e) => setTargetPoint({ ...targetPoint, y: parseFloat(e.target.value) })}
                  className="w-full accent-purple-500" />
              </label>
            </div>
          </div>

          {/* Basis properties */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">基向量性质</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`rounded p-2 ${isOrthogonal ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                u₁ · u₂ = {dotU1U2.toFixed(3)}
                {isOrthogonal ? ' ✓正交' : ' ✗不正交'}
              </div>
              <div className={`rounded p-2 ${isOrthonormal ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                {isOrthonormal ? '✓ 标准正交' : '非标准正交'}
              </div>
            </div>
          </div>

          {/* Coordinates */}
          <div className="bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-2">在基 (u₁, u₂) 下的坐标</div>
            <div className="text-2xl font-bold font-mono">
              ({c1.toFixed(2)}, {c2.toFixed(2)})
            </div>
            <div className="text-xs mt-2 opacity-80">
              p = {c1.toFixed(2)}·u₁ + {c2.toFixed(2)}·u₂
            </div>
          </div>

          {/* Calculation method */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">坐标计算方法</div>
            {isOrthonormal ? (
              <div className="text-xs bg-emerald-50 rounded p-3 text-emerald-700">
                <div className="font-medium mb-1">✨ 正交基简化公式</div>
                <div className="font-mono">c₁ = p · u₁ = {c1_dot.toFixed(2)}</div>
                <div className="font-mono">c₂ = p · u₂ = {c2_dot.toFixed(2)}</div>
              </div>
            ) : (
              <div className="text-xs bg-slate-50 rounded p-3 text-slate-600">
                <div className="font-medium mb-1">需解线性方程组</div>
                <div className="font-mono">[u₁ u₂][c₁; c₂] = p</div>
                <div className="font-mono">用 Cramer 法则或矩阵求逆</div>
              </div>
            )}
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 360 360" className="w-full">
            <defs>
              <pattern id="gridOB" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="360" height="360" fill="url(#gridOB)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Decomposition lines */}
            <line
              x1={toScreen(0, 0).x} y1={toScreen(0, 0).y}
              x2={toScreen(c1 * u1.x, c1 * u1.y).x} y2={toScreen(c1 * u1.x, c1 * u1.y).y}
              stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" opacity="0.7" />
            <line
              x1={toScreen(c1 * u1.x, c1 * u1.y).x} y1={toScreen(c1 * u1.x, c1 * u1.y).y}
              x2={toScreen(targetPoint.x, targetPoint.y).x} y2={toScreen(targetPoint.x, targetPoint.y).y}
              stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" opacity="0.7" />

            {/* Basis vectors */}
            {drawArrow(u1, '#ef4444', 3)}
            {drawArrow(u2, '#3b82f6', 3)}

            {/* Target point */}
            <circle cx={toScreen(targetPoint.x, targetPoint.y).x} cy={toScreen(targetPoint.x, targetPoint.y).y}
              r="8" fill="#a855f7" stroke="white" strokeWidth="2" />

            {/* Labels */}
            <text x={toScreen(u1.x, u1.y).x + 10} y={toScreen(u1.x, u1.y).y - 5}
              fontSize="14" fill="#ef4444" fontWeight="600">u₁</text>
            <text x={toScreen(u2.x, u2.y).x + 10} y={toScreen(u2.x, u2.y).y - 5}
              fontSize="14" fill="#3b82f6" fontWeight="600">u₂</text>
            <text x={toScreen(targetPoint.x, targetPoint.y).x + 12} y={toScreen(targetPoint.x, targetPoint.y).y - 5}
              fontSize="14" fill="#a855f7" fontWeight="600">p</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Orthogonality indicator */}
            {isOrthogonal && (
              <rect x={cx - 6} y={cy - 6} width="6" height="6"
                fill="none" stroke="#10b981" strokeWidth="1.5" />
            )}
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 正交基优势</strong>：在正交基下，坐标可以直接通过点积计算（c = p·u），无需解方程组。
        这是傅里叶分析、PCA 等方法高效的核心原因。
      </div>
    </div>
  );
}
