'use client';
import { useState, useMemo } from 'react';

export default function SpanExplorer() {
  const [v1, setV1] = useState({ x: 2, y: 1 });
  const [v2, setV2] = useState({ x: 1, y: 2 });
  const [showSpan, setShowSpan] = useState(true);

  // Check if vectors are linearly dependent (collinear in 2D)
  const det = v1.x * v2.y - v1.y * v2.x;
  const isCollinear = Math.abs(det) < 0.01;

  const scale = 35;
  const cx = 200, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Generate span visualization points
  const spanPoints = useMemo(() => {
    const points: string[] = [];
    if (isCollinear) {
      // Line through origin
      const len = 6;
      const norm = Math.sqrt(v1.x * v1.x + v1.y * v1.y);
      if (norm > 0) {
        const dx = v1.x / norm * len;
        const dy = v1.y / norm * len;
        const p1 = toScreen(-dx, -dy);
        const p2 = toScreen(dx, dy);
        return `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;
      }
      return '';
    }
    // Full plane - show as large rectangle
    return null;
  }, [v1, v2, isCollinear]);

  const drawArrow = (from: { x: number; y: number }, to: { x: number; y: number }, color: string) => {
    const p1 = toScreen(from.x, from.y);
    const p2 = toScreen(to.x, to.y);
    const angle = Math.atan2(p1.y - p2.y, p1.x - p2.x);
    const headLen = 10;
    
    return (
      <g>
        <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={color} strokeWidth={3} />
        <polygon
          points={`${p2.x},${p2.y} ${p2.x + headLen * Math.cos(angle - 0.4)},${p2.y + headLen * Math.sin(angle - 0.4)} ${p2.x + headLen * Math.cos(angle + 0.4)},${p2.y + headLen * Math.sin(angle + 0.4)}`}
          fill={color}
        />
      </g>
    );
  };

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Span 探索器</h3>
        <p className="text-sm text-slate-500">调整两个向量，观察它们的张成（Span）覆盖哪些区域</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-rose-500"></div>
              <span className="font-medium text-slate-700">v₁ = ({v1.x.toFixed(1)}, {v1.y.toFixed(1)})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-3" max="3" step="0.1" value={v1.x}
                  onChange={(e) => setV1({ ...v1, x: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-3" max="3" step="0.1" value={v1.y}
                  onChange={(e) => setV1({ ...v1, y: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500" />
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-blue-500"></div>
              <span className="font-medium text-slate-700">v₂ = ({v2.x.toFixed(1)}, {v2.y.toFixed(1)})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-3" max="3" step="0.1" value={v2.x}
                  onChange={(e) => setV2({ ...v2, x: parseFloat(e.target.value) })}
                  className="w-full accent-blue-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-3" max="3" step="0.1" value={v2.y}
                  onChange={(e) => setV2({ ...v2, y: parseFloat(e.target.value) })}
                  className="w-full accent-blue-500" />
              </label>
            </div>
          </div>

          {/* Span result */}
          <div className={`rounded-lg p-4 ${isCollinear ? 'bg-amber-100' : 'bg-emerald-100'}`}>
            <div className={`text-sm font-medium ${isCollinear ? 'text-amber-700' : 'text-emerald-700'} mb-2`}>
              {isCollinear ? '⚠️ 线性相关' : '✅ 线性无关'}
            </div>
            <div className={`text-2xl font-bold ${isCollinear ? 'text-amber-800' : 'text-emerald-800'}`}>
              span(v₁, v₂) = {isCollinear ? '一条直线' : 'ℝ² (整个平面)'}
            </div>
            <div className={`text-xs mt-2 ${isCollinear ? 'text-amber-600' : 'text-emerald-600'}`}>
              维度 = {isCollinear ? '1' : '2'}
            </div>
          </div>

          {/* Quick presets */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">快速预设</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => { setV1({ x: 1, y: 0 }); setV2({ x: 0, y: 1 }); }}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                标准基
              </button>
              <button onClick={() => { setV1({ x: 2, y: 1 }); setV2({ x: 4, y: 2 }); }}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                共线
              </button>
              <button onClick={() => { setV1({ x: 2, y: 1 }); setV2({ x: 1, y: 2 }); }}
                className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                不共线
              </button>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 400 360" className="w-full">
            <defs>
              <pattern id="gridSpan" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>

            {/* Span visualization */}
            {showSpan && (
              isCollinear ? (
                <path d={spanPoints || ''} stroke="#a855f7" strokeWidth="8" opacity="0.3" strokeLinecap="round" />
              ) : (
                <rect x="0" y="0" width="400" height="360" fill="#a855f7" opacity="0.1" />
              )
            )}

            <rect width="400" height="360" fill="url(#gridSpan)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="380" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />
            <text x="375" y={cy - 8} fontSize="12" fill="#94a3b8">x</text>
            <text x={cx + 8} y="30" fontSize="12" fill="#94a3b8">y</text>

            {/* Vectors */}
            {drawArrow({ x: 0, y: 0 }, v1, '#ef4444')}
            {drawArrow({ x: 0, y: 0 }, v2, '#3b82f6')}

            {/* Labels */}
            <text x={toScreen(v1.x, v1.y).x + 8} y={toScreen(v1.x, v1.y).y - 5} fontSize="14" fill="#ef4444" fontWeight="600">v₁</text>
            <text x={toScreen(v2.x, v2.y).x + 8} y={toScreen(v2.x, v2.y).y - 5} fontSize="14" fill="#3b82f6" fontWeight="600">v₂</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 理解</strong>：紫色区域就是 span(v₁, v₂)。如果两向量不共线，它们的线性组合能覆盖整个平面；如果共线，只能覆盖一条直线。
      </div>
    </div>
  );
}
