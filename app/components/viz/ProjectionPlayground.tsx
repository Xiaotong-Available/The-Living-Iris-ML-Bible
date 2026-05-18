'use client';
import { useState } from 'react';

export default function ProjectionPlayground() {
  const [vector, setVector] = useState({ x: 3, y: 4 });
  const [direction, setDirection] = useState({ x: 1, y: 0 });

  // Normalize direction
  const dirLen = Math.sqrt(direction.x ** 2 + direction.y ** 2);
  const u = dirLen > 0 ? { x: direction.x / dirLen, y: direction.y / dirLen } : { x: 1, y: 0 };

  // Projection: proj_u(v) = (v·u)u
  const dotProduct = vector.x * u.x + vector.y * u.y;
  const projection = { x: dotProduct * u.x, y: dotProduct * u.y };
  
  // Error/residual: e = v - proj
  const error = { x: vector.x - projection.x, y: vector.y - projection.y };
  const errorLen = Math.sqrt(error.x ** 2 + error.y ** 2);

  const scale = 35;
  const cx = 200, cy = 180;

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
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 向量投影探索器</h3>
        <p className="text-sm text-slate-500">将向量 v 投影到方向 u 上，观察投影和误差分解</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-amber-500"></div>
              <span className="font-medium text-slate-700">原向量 v = ({vector.x.toFixed(1)}, {vector.y.toFixed(1)})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-4" max="4" step="0.1" value={vector.x}
                  onChange={(e) => setVector({ ...vector, x: parseFloat(e.target.value) })}
                  className="w-full accent-amber-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-4" max="4" step="0.1" value={vector.y}
                  onChange={(e) => setVector({ ...vector, y: parseFloat(e.target.value) })}
                  className="w-full accent-amber-500" />
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-slate-500"></div>
              <span className="font-medium text-slate-700">投影方向 u（自动归一化）</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-2" max="2" step="0.1" value={direction.x}
                  onChange={(e) => setDirection({ ...direction, x: parseFloat(e.target.value) })}
                  className="w-full accent-slate-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-2" max="2" step="0.1" value={direction.y}
                  onChange={(e) => setDirection({ ...direction, y: parseFloat(e.target.value) })}
                  className="w-full accent-slate-500" />
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600 mb-1">投影 proj<sub>u</sub>(v)</div>
              <div className="text-lg font-bold text-blue-700">
                ({projection.x.toFixed(2)}, {projection.y.toFixed(2)})
              </div>
            </div>
            <div className="bg-rose-50 rounded-lg p-3">
              <div className="text-xs text-rose-600 mb-1">误差 e = v - proj</div>
              <div className="text-lg font-bold text-rose-700">
                ({error.x.toFixed(2)}, {error.y.toFixed(2)})
              </div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">投影公式</div>
            <div className="font-mono text-xs bg-slate-50 p-3 rounded space-y-1">
              <div>proj<sub>u</sub>(v) = (v·u/‖u‖²)·u = (v·û)·û</div>
              <div className="text-slate-500">v·û = {dotProduct.toFixed(2)}</div>
              <div className="text-slate-500">‖e‖ = {errorLen.toFixed(2)}（最短距离）</div>
            </div>
          </div>

          {/* Orthogonality check */}
          <div className={`rounded-lg p-3 text-sm ${Math.abs(projection.x * error.x + projection.y * error.y) < 0.01 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
            proj · e = {(projection.x * error.x + projection.y * error.y).toFixed(4)} 
            {Math.abs(projection.x * error.x + projection.y * error.y) < 0.01 ? ' ≈ 0 ✓ 正交！' : ''}
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 400 360" className="w-full">
            <defs>
              <pattern id="gridProj" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="400" height="360" fill="url(#gridProj)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="380" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Direction line (extended) */}
            <line 
              x1={toScreen(-5 * u.x, -5 * u.y).x} y1={toScreen(-5 * u.x, -5 * u.y).y}
              x2={toScreen(5 * u.x, 5 * u.y).x} y2={toScreen(5 * u.x, 5 * u.y).y}
              stroke="#64748b" strokeWidth="2" strokeDasharray="5 5" opacity="0.5" />

            {/* Right angle marker */}
            {errorLen > 0.1 && (
              <rect
                x={toScreen(projection.x, projection.y).x - 8}
                y={toScreen(projection.x, projection.y).y - 8}
                width="8" height="8"
                fill="none" stroke="#10b981" strokeWidth="1.5"
                transform={`rotate(${Math.atan2(-u.y, u.x) * 180 / Math.PI}, ${toScreen(projection.x, projection.y).x}, ${toScreen(projection.x, projection.y).y})`}
              />
            )}

            {/* Error vector (from projection to vector) */}
            <line
              x1={toScreen(projection.x, projection.y).x} y1={toScreen(projection.x, projection.y).y}
              x2={toScreen(vector.x, vector.y).x} y2={toScreen(vector.x, vector.y).y}
              stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />

            {/* Projection vector */}
            {drawArrow(projection, '#3b82f6', 3)}

            {/* Original vector */}
            {drawArrow(vector, '#f59e0b', 3)}

            {/* Unit direction */}
            {drawArrow(u, '#64748b', 2)}

            {/* Labels */}
            <text x={toScreen(vector.x, vector.y).x + 10} y={toScreen(vector.x, vector.y).y - 5} 
              fontSize="14" fill="#f59e0b" fontWeight="600">v</text>
            <text x={toScreen(projection.x, projection.y).x + 10} y={toScreen(projection.x, projection.y).y + 15} 
              fontSize="14" fill="#3b82f6" fontWeight="600">proj</text>
            <text x={toScreen(u.x, u.y).x + 8} y={toScreen(u.x, u.y).y - 5} 
              fontSize="12" fill="#64748b" fontWeight="600">û</text>
            <text x={(toScreen(projection.x, projection.y).x + toScreen(vector.x, vector.y).x) / 2 + 8} 
              y={(toScreen(projection.x, projection.y).y + toScreen(vector.x, vector.y).y) / 2} 
              fontSize="12" fill="#ef4444" fontWeight="600">e</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 核心理解</strong>：投影 proj 是 v 在方向 u 上的"影子"，误差 e 是垂直于 u 的分量。
        v = proj + e，且 proj ⊥ e。投影是到直线的最近点。
      </div>
    </div>
  );
}
