'use client';
import { useState } from 'react';

export default function ConicPolarPlay() {
  const [e, setE] = useState(0.6);
  const [p, setP] = useState(2);

  // Polar form: r = ep / (1 - e*cos(θ)) or r = ep / (1 + e*cos(θ))
  // e < 1: ellipse, e = 1: parabola, e > 1: hyperbola
  // p = semi-latus rectum

  let conicType = '';
  if (e < 0.99) conicType = '椭圆';
  else if (e <= 1.01) conicType = '抛物线';
  else conicType = '双曲线';

  const scale = 25;
  const cx = 150, cy = 150;

  // Generate curve points in polar coordinates
  const generatePoints = () => {
    const points: { x: number; y: number }[] = [];
    const step = 0.02;
    
    for (let theta = 0; theta < 2 * Math.PI; theta += step) {
      const denom = 1 + e * Math.cos(theta);
      if (Math.abs(denom) < 0.1) continue; // Skip asymptotes
      
      const r = (e * p) / denom;
      if (r < 0 || r > 8) continue; // Limit range
      
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      points.push({ x, y });
    }
    return points;
  };

  const points = generatePoints();

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Create path from points
  const pathD = points.length > 0 
    ? `M ${points.map(pt => `${toScreen(pt.x, pt.y).x},${toScreen(pt.x, pt.y).y}`).join(' L ')}`
    : '';

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 极坐标形式</h3>
        <p className="text-sm text-slate-500">r = ep / (1 + e·cosθ)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">极坐标参数</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>离心率 e = {e.toFixed(2)}</span>
                  <span className={e < 1 ? 'text-emerald-600' : e > 1 ? 'text-rose-600' : 'text-amber-600'}>
                    {conicType}
                  </span>
                </div>
                <input type="range" min="0.1" max="1.8" step="0.01" value={e}
                  onChange={(ev) => setE(parseFloat(ev.target.value))}
                  className="w-full accent-orange-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>半正焦弦 p = {p.toFixed(1)}</span>
                </div>
                <input type="range" min="0.5" max="4" step="0.1" value={p}
                  onChange={(ev) => setP(parseFloat(ev.target.value))}
                  className="w-full accent-orange-500" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-400 to-amber-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90">极坐标方程</div>
            <div className="text-lg font-mono mt-1">
              r = {(e * p).toFixed(2)} / (1 + {e.toFixed(2)}·cosθ)
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">焦点在原点</div>
              <div className="text-sm font-medium text-slate-700">F = (0, 0)</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">准线距离</div>
              <div className="text-sm font-medium text-slate-700">d = p/e = {(p/e).toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">极坐标优势</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 焦点作为原点，方程简洁</div>
              <div>• 统一表示三种圆锥曲线</div>
              <div>• 开普勒定律的自然表述</div>
              <div>• 天体力学的标准形式</div>
            </div>
          </div>

          <div className="bg-orange-50 rounded-lg p-3">
            <div className="text-sm font-medium text-orange-700">开普勒第一定律</div>
            <div className="text-xs text-orange-600 mt-1">
              行星轨道是以太阳为焦点的椭圆
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCP" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCP)" />

            {/* Polar grid circles */}
            {[1, 2, 3, 4].map(r => (
              <circle key={r} cx={cx} cy={cy} r={r * scale}
                fill="none" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2 2" />
            ))}

            {/* Polar grid rays */}
            {[0, 30, 60, 90, 120, 150].map(angle => (
              <line key={angle}
                x1={cx - 120 * Math.cos(angle * Math.PI / 180)}
                y1={cy + 120 * Math.sin(angle * Math.PI / 180)}
                x2={cx + 120 * Math.cos(angle * Math.PI / 180)}
                y2={cy - 120 * Math.sin(angle * Math.PI / 180)}
                stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2 2" />
            ))}

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Conic curve */}
            {pathD && (
              <path d={pathD} fill="none" stroke="#f59e0b" strokeWidth="3" />
            )}

            {/* Focus at origin */}
            <circle cx={cx} cy={cy} r="6" fill="#ef4444" stroke="white" strokeWidth="2" />
            <text x={cx + 10} y={cy - 8} fontSize="10" fill="#ef4444" fontWeight="600">F</text>

            {/* Directrix (for e < 2) */}
            {e < 2 && (
              <>
                <line x1={toScreen(-p/e, -4).x} y1={toScreen(-p/e, -4).y}
                  x2={toScreen(-p/e, 4).x} y2={toScreen(-p/e, 4).y}
                  stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 3" />
                <text x={toScreen(-p/e - 0.3, 3).x} y={toScreen(-p/e - 0.3, 3).y}
                  fontSize="10" fill="#3b82f6">准线</text>
              </>
            )}

            {/* Sample radius vector */}
            {points.length > 10 && (
              <>
                <line x1={cx} y1={cy}
                  x2={toScreen(points[10].x, points[10].y).x}
                  y2={toScreen(points[10].x, points[10].y).y}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" />
                <circle cx={toScreen(points[10].x, points[10].y).x}
                  cy={toScreen(points[10].x, points[10].y).y}
                  r="4" fill="#f59e0b" />
                <text x={toScreen(points[10].x/2, points[10].y/2 + 0.5).x}
                  y={toScreen(points[10].x/2, points[10].y/2 + 0.5).y}
                  fontSize="10" fill="#f59e0b">r</text>
              </>
            )}
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            极坐标网格，焦点在原点
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>统一公式</strong>：r = ep/(1±e·cosθ) 用离心率 e 统一描述椭圆、抛物线、双曲线。
      </div>
    </div>
  );
}
