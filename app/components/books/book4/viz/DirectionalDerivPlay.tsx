'use client';
import { useState } from 'react';

export default function DirectionalDerivPlay() {
  const [angle, setAngle] = useState(45);
  const [point, setPoint] = useState({ x: 1, y: 1 });

  // Function f(x,y) = x² + y²
  const grad = { x: 2 * point.x, y: 2 * point.y };
  const gradMag = Math.sqrt(grad.x ** 2 + grad.y ** 2);

  // Direction unit vector
  const rad = angle * Math.PI / 180;
  const u = { x: Math.cos(rad), y: Math.sin(rad) };

  // Directional derivative: D_u f = ∇f · u
  const dirDeriv = grad.x * u.x + grad.y * u.y;

  // Angle between gradient and direction
  const gradAngle = Math.atan2(grad.y, grad.x) * 180 / Math.PI;
  const angleDiff = angle - gradAngle;

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Special angles
  const specialAngles = [
    { angle: gradAngle, label: '最大(∇f方向)', color: '#ef4444' },
    { angle: gradAngle + 180, label: '最小(-∇f方向)', color: '#3b82f6' },
    { angle: gradAngle + 90, label: '零(等值线)', color: '#10b981' },
    { angle: gradAngle - 90, label: '零(等值线)', color: '#10b981' }
  ];

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 方向导数探索器</h3>
        <p className="text-sm text-slate-500">D_u f = ∇f · u = |∇f| cos(θ)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* Direction control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">方向角 θ = {angle}°</div>
            <input type="range" min="0" max="360" value={angle}
              onChange={(e) => setAngle(parseInt(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-amber-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0°</span>
              <span>90°</span>
              <span>180°</span>
              <span>270°</span>
              <span>360°</span>
            </div>
          </div>

          {/* Quick buttons */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特殊方向</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setAngle(Math.round(gradAngle + 360) % 360)}
                className="px-3 py-1 text-xs bg-rose-100 text-rose-700 rounded-full">
                最大 (∇f)
              </button>
              <button onClick={() => setAngle(Math.round(gradAngle + 180 + 360) % 360)}
                className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                最小 (-∇f)
              </button>
              <button onClick={() => setAngle(Math.round(gradAngle + 90 + 360) % 360)}
                className="px-3 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full">
                零 (⊥∇f)
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">梯度模 |∇f|</div>
              <div className="text-xl font-bold text-slate-700">{gradMag.toFixed(2)}</div>
            </div>
            <div className={`rounded-lg p-3 shadow-sm ${
              dirDeriv > 0.1 ? 'bg-rose-50' : dirDeriv < -0.1 ? 'bg-blue-50' : 'bg-emerald-50'
            }`}>
              <div className="text-xs text-slate-500">方向导数 D_u f</div>
              <div className={`text-xl font-bold ${
                dirDeriv > 0.1 ? 'text-rose-600' : dirDeriv < -0.1 ? 'text-blue-600' : 'text-emerald-600'
              }`}>
                {dirDeriv.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-400 to-yellow-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-1">公式验证</div>
            <div className="font-mono text-sm">
              D_u f = |∇f| · cos(θ)
            </div>
            <div className="font-mono text-sm mt-1">
              = {gradMag.toFixed(2)} × cos({(angleDiff).toFixed(0)}°) = {dirDeriv.toFixed(2)}
            </div>
          </div>

          <div className={`rounded-lg p-3 text-sm ${
            dirDeriv > 0.1 ? 'bg-rose-100 text-rose-700' :
            dirDeriv < -0.1 ? 'bg-blue-100 text-blue-700' :
            'bg-emerald-100 text-emerald-700'
          }`}>
            {dirDeriv > 0.1 && '↗ 函数值沿此方向增加'}
            {dirDeriv < -0.1 && '↘ 函数值沿此方向减少'}
            {Math.abs(dirDeriv) <= 0.1 && '→ 沿等值线方向，函数值不变'}
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridDD" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowDir" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
              </marker>
              <marker id="arrowGradD" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridDD)" />

            {/* Contour circles */}
            {[1, 2, 3, 4].map(r => (
              <circle key={r} cx={cx} cy={cy} r={r * scale / 2}
                fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.3" />
            ))}

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Point */}
            <circle cx={toScreen(point.x, point.y).x} cy={toScreen(point.x, point.y).y}
              r="6" fill="#374151" stroke="white" strokeWidth="2" />

            {/* Gradient vector */}
            {gradMag > 0.1 && (
              <line
                x1={toScreen(point.x, point.y).x}
                y1={toScreen(point.x, point.y).y}
                x2={toScreen(point.x + grad.x / gradMag, point.y + grad.y / gradMag).x}
                y2={toScreen(point.x + grad.x / gradMag, point.y + grad.y / gradMag).y}
                stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowGradD)" />
            )}

            {/* Direction vector */}
            <line
              x1={toScreen(point.x, point.y).x}
              y1={toScreen(point.x, point.y).y}
              x2={toScreen(point.x + u.x * 1.2, point.y + u.y * 1.2).x}
              y2={toScreen(point.x + u.x * 1.2, point.y + u.y * 1.2).y}
              stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowDir)" />

            {/* Angle arc */}
            <path
              d={`M ${toScreen(point.x + 0.3, point.y).x} ${toScreen(point.x + 0.3, point.y).y} 
                  A 15 15 0 0 ${angle > gradAngle ? 0 : 1} 
                  ${toScreen(point.x + 0.3 * Math.cos(rad), point.y + 0.3 * Math.sin(rad)).x} 
                  ${toScreen(point.x + 0.3 * Math.cos(rad), point.y + 0.3 * Math.sin(rad)).y}`}
              fill="none" stroke="#64748b" strokeWidth="1" />

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Legend */}
            <g transform="translate(200, 260)">
              <line x1="0" y1="5" x2="20" y2="5" stroke="#ef4444" strokeWidth="2" />
              <text x="25" y="8" fontSize="9" fill="#64748b">∇f</text>
              <line x1="0" y1="20" x2="20" y2="20" stroke="#f59e0b" strokeWidth="2" />
              <text x="25" y="23" fontSize="9" fill="#64748b">u</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>方向导数</strong>：沿梯度方向最大，沿负梯度方向最小，垂直于梯度时为零。
      </div>
    </div>
  );
}
