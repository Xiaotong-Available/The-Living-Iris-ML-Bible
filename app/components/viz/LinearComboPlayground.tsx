'use client';
import { useState, useEffect } from 'react';

export default function LinearComboPlayground() {
  const [v1, setV1] = useState({ x: 2, y: 0 });
  const [v2, setV2] = useState({ x: 0, y: 2 });
  const [a1, setA1] = useState(1);
  const [a2, setA2] = useState(1);
  const [showTrail, setShowTrail] = useState(false);
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);

  const result = {
    x: a1 * v1.x + a2 * v2.x,
    y: a1 * v1.y + a2 * v2.y
  };

  useEffect(() => {
    if (showTrail) {
      setTrail(prev => [...prev.slice(-50), result]);
    }
  }, [a1, a2, showTrail]);

  const scale = 30;
  const cx = 200, cy = 200;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const drawArrow = (from: { x: number; y: number }, to: { x: number; y: number }, color: string, width: number = 2) => {
    const p1 = toScreen(from.x, from.y);
    const p2 = toScreen(to.x, to.y);
    const angle = Math.atan2(p1.y - p2.y, p1.x - p2.x);
    const headLen = 10;
    
    return (
      <g>
        <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={color} strokeWidth={width} />
        <polygon
          points={`${p2.x},${p2.y} ${p2.x + headLen * Math.cos(angle - 0.4)},${p2.y + headLen * Math.sin(angle - 0.4)} ${p2.x + headLen * Math.cos(angle + 0.4)},${p2.y + headLen * Math.sin(angle + 0.4)}`}
          fill={color}
        />
      </g>
    );
  };

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 线性组合探索器</h3>
        <p className="text-sm text-slate-500">调整系数 α₁ 和 α₂，观察线性组合 α₁v₁ + α₂v₂ 如何变化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Vector v1 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-rose-500"></div>
              <span className="font-medium text-slate-700">向量 v₁ = ({v1.x}, {v1.y})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-3" max="3" step="0.5" value={v1.x}
                  onChange={(e) => setV1({ ...v1, x: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-3" max="3" step="0.5" value={v1.y}
                  onChange={(e) => setV1({ ...v1, y: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500" />
              </label>
            </div>
          </div>

          {/* Vector v2 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-blue-500"></div>
              <span className="font-medium text-slate-700">向量 v₂ = ({v2.x}, {v2.y})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-3" max="3" step="0.5" value={v2.x}
                  onChange={(e) => setV2({ ...v2, x: parseFloat(e.target.value) })}
                  className="w-full accent-blue-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-3" max="3" step="0.5" value={v2.y}
                  onChange={(e) => setV2({ ...v2, y: parseFloat(e.target.value) })}
                  className="w-full accent-blue-500" />
              </label>
            </div>
          </div>

          {/* Coefficients */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">线性组合系数</div>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <span className="w-20 text-rose-600 font-mono">α₁ = {a1.toFixed(1)}</span>
                <input type="range" min="-2" max="2" step="0.1" value={a1}
                  onChange={(e) => setA1(parseFloat(e.target.value))}
                  className="flex-1 accent-rose-500" />
              </label>
              <label className="flex items-center gap-3">
                <span className="w-20 text-blue-600 font-mono">α₂ = {a2.toFixed(1)}</span>
                <input type="range" min="-2" max="2" step="0.1" value={a2}
                  onChange={(e) => setA2(parseFloat(e.target.value))}
                  className="flex-1 accent-blue-500" />
              </label>
            </div>
          </div>

          {/* Result */}
          <div className="bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-1">结果向量</div>
            <div className="text-lg font-mono">
              {a1.toFixed(1)}·({v1.x}, {v1.y}) + {a2.toFixed(1)}·({v2.x}, {v2.y}) = 
              <span className="font-bold"> ({result.x.toFixed(1)}, {result.y.toFixed(1)})</span>
            </div>
          </div>

          {/* Trail toggle */}
          <button
            onClick={() => { setShowTrail(!showTrail); if (!showTrail) setTrail([]); }}
            className={`w-full py-2 rounded-lg font-medium transition ${
              showTrail ? 'bg-purple-500 text-white' : 'bg-white text-slate-600 shadow-sm'
            }`}>
            {showTrail ? '🎨 轨迹显示中' : '👁 显示轨迹'}
          </button>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 400 400" className="w-full">
            {/* Grid */}
            <defs>
              <pattern id="gridLC" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="400" height="400" fill="url(#gridLC)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="380" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="380" stroke="#94a3b8" strokeWidth="1" />

            {/* Trail */}
            {showTrail && trail.map((p, i) => (
              <circle key={i} cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                r="3" fill={`rgba(16, 185, 129, ${0.3 + 0.7 * i / trail.length})`} />
            ))}

            {/* Scaled vectors (faded) */}
            {drawArrow({ x: 0, y: 0 }, { x: a1 * v1.x, y: a1 * v1.y }, '#fca5a5', 1.5)}
            {drawArrow({ x: a1 * v1.x, y: a1 * v1.y }, result, '#93c5fd', 1.5)}

            {/* Original vectors */}
            {drawArrow({ x: 0, y: 0 }, v1, '#ef4444', 3)}
            {drawArrow({ x: 0, y: 0 }, v2, '#3b82f6', 3)}

            {/* Result vector */}
            {drawArrow({ x: 0, y: 0 }, result, '#10b981', 4)}

            {/* Labels */}
            <text x={toScreen(v1.x, v1.y).x + 10} y={toScreen(v1.x, v1.y).y} fontSize="12" fill="#ef4444" fontWeight="600">v₁</text>
            <text x={toScreen(v2.x, v2.y).x + 10} y={toScreen(v2.x, v2.y).y} fontSize="12" fill="#3b82f6" fontWeight="600">v₂</text>
            <text x={toScreen(result.x, result.y).x + 10} y={toScreen(result.x, result.y).y - 5} fontSize="12" fill="#10b981" fontWeight="600">
              α₁v₁+α₂v₂
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 探索</strong>：尝试让 α₁ 和 α₂ 同时变化，打开轨迹模式，观察结果向量能覆盖哪些区域（这就是 Span！）
      </div>
    </div>
  );
}
