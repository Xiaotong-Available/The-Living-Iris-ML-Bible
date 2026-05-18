'use client';
import { useState } from 'react';

export default function DeterminantAreaViz() {
  const [v1, setV1] = useState({ x: 1, y: 0 });
  const [v2, setV2] = useState({ x: 0, y: 1 });

  const det = v1.x * v2.y - v1.y * v2.x;
  const area = Math.abs(det);

  const scale = 60;
  const cx = 180, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Parallelogram vertices
  const p0 = toScreen(0, 0);
  const p1 = toScreen(v1.x, v1.y);
  const p2 = toScreen(v1.x + v2.x, v1.y + v2.y);
  const p3 = toScreen(v2.x, v2.y);

  const parallelogramPath = `M ${p0.x} ${p0.y} L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z`;

  // Unit square for comparison
  const unitSquare = `M ${cx} ${cy} L ${cx + scale} ${cy} L ${cx + scale} ${cy - scale} L ${cx} ${cy - scale} Z`;

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 行列式与面积</h3>
        <p className="text-sm text-slate-500">拖动列向量，观察行列式如何决定平行四边形的面积</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-rose-500"></div>
              <span className="font-medium text-slate-700">列向量 v₁ = ({v1.x.toFixed(1)}, {v1.y.toFixed(1)})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-2" max="2" step="0.1" value={v1.x}
                  onChange={(e) => setV1({ ...v1, x: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-2" max="2" step="0.1" value={v1.y}
                  onChange={(e) => setV1({ ...v1, y: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500" />
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-blue-500"></div>
              <span className="font-medium text-slate-700">列向量 v₂ = ({v2.x.toFixed(1)}, {v2.y.toFixed(1)})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-2" max="2" step="0.1" value={v2.x}
                  onChange={(e) => setV2({ ...v2, x: parseFloat(e.target.value) })}
                  className="w-full accent-blue-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-2" max="2" step="0.1" value={v2.y}
                  onChange={(e) => setV2({ ...v2, y: parseFloat(e.target.value) })}
                  className="w-full accent-blue-500" />
              </label>
            </div>
          </div>

          {/* Determinant result */}
          <div className={`rounded-lg p-5 ${det > 0 ? 'bg-emerald-100' : det < 0 ? 'bg-amber-100' : 'bg-red-100'}`}>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-xs text-slate-500 mb-1">行列式 det</div>
                <div className={`text-3xl font-bold ${det > 0 ? 'text-emerald-700' : det < 0 ? 'text-amber-700' : 'text-red-700'}`}>
                  {det.toFixed(2)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-slate-500 mb-1">平行四边形面积</div>
                <div className="text-3xl font-bold text-slate-700">
                  {area.toFixed(2)}
                </div>
              </div>
            </div>
            <div className="mt-3 text-sm text-center">
              {det > 0 && <span className="text-emerald-700">✅ det {'>'} 0: 保持方向（逆时针）</span>}
              {det < 0 && <span className="text-amber-700">🔄 det {'<'} 0: 翻转方向（顺时针）</span>}
              {Math.abs(det) < 0.01 && <span className="text-red-700">⚠️ det = 0: 向量共线，面积为0</span>}
            </div>
          </div>

          {/* Formula */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">计算公式</div>
            <div className="font-mono text-sm bg-slate-50 p-3 rounded text-center">
              det = v₁ₓ·v₂ᵧ - v₁ᵧ·v₂ₓ<br />
              = {v1.x.toFixed(1)}×{v2.y.toFixed(1)} - {v1.y.toFixed(1)}×{v2.x.toFixed(1)}<br />
              = {(v1.x * v2.y).toFixed(2)} - {(v1.y * v2.x).toFixed(2)} = <strong>{det.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 360 360" className="w-full">
            <defs>
              <pattern id="gridDA" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#ef4444" />
              </marker>
              <marker id="arrowB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
            </defs>
            <rect width="360" height="360" fill="url(#gridDA)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit square (reference) */}
            <path d={unitSquare} fill="#94a3b810" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
            <text x={cx + scale / 2} y={cy - scale / 2} fontSize="10" fill="#94a3b8" textAnchor="middle">单位正方形</text>

            {/* Parallelogram */}
            <path d={parallelogramPath}
              fill={det >= 0 ? '#10b98130' : '#f59e0b30'}
              stroke={det >= 0 ? '#10b981' : '#f59e0b'}
              strokeWidth="2" />

            {/* Vectors */}
            <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowR)" />
            <line x1={p0.x} y1={p0.y} x2={p3.x} y2={p3.y} stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowB)" />

            {/* Labels */}
            <text x={p1.x + 8} y={p1.y} fontSize="14" fill="#ef4444" fontWeight="600">v₁</text>
            <text x={p3.x + 8} y={p3.y} fontSize="14" fill="#3b82f6" fontWeight="600">v₂</text>

            {/* Area label */}
            <text x={(p0.x + p1.x + p2.x + p3.x) / 4} y={(p0.y + p1.y + p2.y + p3.y) / 4}
              fontSize="16" fill={det >= 0 ? '#059669' : '#d97706'} fontWeight="bold" textAnchor="middle">
              {area.toFixed(2)}
            </text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 几何意义</strong>：2×2 矩阵的行列式 = 列向量围成的平行四边形面积（带符号）。
        det {'>'} 0 表示 v₂ 在 v₁ 逆时针方向；det {'<'} 0 表示顺时针；det = 0 表示共线（面积为0）。
      </div>
    </div>
  );
}
