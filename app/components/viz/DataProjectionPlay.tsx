'use client';
import { useState, useMemo } from 'react';

export default function DataProjectionPlay() {
  const [angle, setAngle] = useState(45);
  const [showProjections, setShowProjections] = useState(true);

  // Generate some 2D data points
  const dataPoints = useMemo(() => [
    { x: 2, y: 3 }, { x: 3, y: 4 }, { x: 1.5, y: 2 },
    { x: 4, y: 3.5 }, { x: 2.5, y: 4.5 }, { x: 3.5, y: 2.5 },
    { x: 1, y: 3 }, { x: 4.5, y: 4 }, { x: 2, y: 1.5 }
  ], []);

  // Direction vector (unit)
  const rad = angle * Math.PI / 180;
  const v = { x: Math.cos(rad), y: Math.sin(rad) };

  // Project each point onto direction v
  const projections = dataPoints.map(p => {
    const scalar = p.x * v.x + p.y * v.y; // z = x · v (标量投影)
    return {
      original: p,
      scalar,
      projected: { x: scalar * v.x, y: scalar * v.y } // 向量投影
    };
  });

  // Statistics
  const scalars = projections.map(p => p.scalar);
  const mean = scalars.reduce((a, b) => a + b, 0) / scalars.length;
  const variance = scalars.reduce((a, b) => a + (b - mean) ** 2, 0) / scalars.length;

  const scale = 50;
  const cx = 180, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 数据投影探索器</h3>
        <p className="text-sm text-slate-500">调整投影方向，观察数据点如何投影到一维</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">投影方向 θ = {angle}°</div>
            <input type="range" min="0" max="180" value={angle}
              onChange={(e) => setAngle(parseInt(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0° (水平)</span>
              <span>90° (垂直)</span>
              <span>180°</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">单位方向向量</div>
            <div className="font-mono text-lg text-indigo-600">
              v = ({v.x.toFixed(3)}, {v.y.toFixed(3)})
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-gradient-to-r from-indigo-400 to-blue-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-2">投影统计</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs opacity-75">均值</div>
                <div className="text-xl font-bold">{mean.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-xs opacity-75">方差</div>
                <div className="text-xl font-bold">{variance.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* Toggle */}
          <button
            onClick={() => setShowProjections(!showProjections)}
            className={`w-full py-2 rounded-lg font-medium transition ${
              showProjections ? 'bg-indigo-500 text-white' : 'bg-white text-slate-600 shadow-sm'
            }`}>
            {showProjections ? '🔗 显示投影连线' : '👁 显示投影连线'}
          </button>

          {/* Quick presets */}
          <div className="flex gap-2">
            <button onClick={() => setAngle(0)}
              className="flex-1 px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
              水平 (0°)
            </button>
            <button onClick={() => setAngle(45)}
              className="flex-1 px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
              对角 (45°)
            </button>
            <button onClick={() => setAngle(90)}
              className="flex-1 px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
              垂直 (90°)
            </button>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 360 360" className="w-full">
            <defs>
              <pattern id="gridDP" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="360" height="360" fill="url(#gridDP)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Projection line (extended) */}
            <line
              x1={toScreen(-5 * v.x, -5 * v.y).x} y1={toScreen(-5 * v.x, -5 * v.y).y}
              x2={toScreen(8 * v.x, 8 * v.y).x} y2={toScreen(8 * v.x, 8 * v.y).y}
              stroke="#6366f1" strokeWidth="3" opacity="0.3" />

            {/* Direction vector */}
            <line x1={cx} y1={cy} x2={toScreen(v.x, v.y).x} y2={toScreen(v.x, v.y).y}
              stroke="#6366f1" strokeWidth="3" />
            <circle cx={toScreen(v.x, v.y).x} cy={toScreen(v.x, v.y).y} r="5" fill="#6366f1" />
            <text x={toScreen(v.x, v.y).x + 10} y={toScreen(v.x, v.y).y - 5}
              fontSize="12" fill="#6366f1" fontWeight="600">v</text>

            {/* Projection lines and points */}
            {projections.map((p, i) => {
              const orig = toScreen(p.original.x, p.original.y);
              const proj = toScreen(p.projected.x, p.projected.y);
              return (
                <g key={i}>
                  {showProjections && (
                    <line x1={orig.x} y1={orig.y} x2={proj.x} y2={proj.y}
                      stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" opacity="0.6" />
                  )}
                  <circle cx={proj.x} cy={proj.y} r="4" fill="#6366f1" opacity="0.8" />
                  <circle cx={orig.x} cy={orig.y} r="6" fill="#f59e0b" stroke="white" strokeWidth="1.5" />
                </g>
              );
            })}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Legend */}
            <g transform="translate(260, 300)">
              <rect width="90" height="50" fill="white" fillOpacity="0.95" rx="5" stroke="#e2e8f0" />
              <circle cx="15" cy="15" r="4" fill="#f59e0b" />
              <text x="25" y="18" fontSize="10" fill="#64748b">原数据</text>
              <circle cx="15" cy="35" r="3" fill="#6366f1" />
              <text x="25" y="38" fontSize="10" fill="#64748b">投影点</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 理解</strong>：z = x·v 是标量投影（降维），告诉我们数据点在 v 方向上的位置。
        方差越大，说明数据在该方向上的"展开度"越大，信息保留越多（PCA 的核心思想）。
      </div>
    </div>
  );
}
