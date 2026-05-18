'use client';
import { useState } from 'react';

export default function PointToPlaneDistance() {
  const [point, setPoint] = useState({ x: 2, y: 2 });
  const [w1, setW1] = useState(1);
  const [w2, setW2] = useState(1);
  const [b, setB] = useState(-1);

  // Hyperplane: w1*x + w2*y + b = 0
  const normW = Math.sqrt(w1 * w1 + w2 * w2);
  
  // Signed distance: (w·p + b) / ||w||
  const signedDist = normW > 0 ? (w1 * point.x + w2 * point.y + b) / normW : 0;
  const absDist = Math.abs(signedDist);

  // Projection onto hyperplane
  const proj = normW > 0 ? {
    x: point.x - signedDist * w1 / normW,
    y: point.y - signedDist * w2 / normW
  } : point;

  // Line endpoints
  const getLinePoints = () => {
    if (Math.abs(w2) > Math.abs(w1)) {
      const x1 = -3, x2 = 3;
      return { x1, y1: -(w1 * x1 + b) / w2, x2, y2: -(w1 * x2 + b) / w2 };
    } else {
      const y1 = -3, y2 = 3;
      return { x1: -(w2 * y1 + b) / w1, y1, x2: -(w2 * y2 + b) / w1, y2 };
    }
  };

  const line = (w1 !== 0 || w2 !== 0) ? getLinePoints() : null;

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 点到超平面距离</h3>
        <p className="text-sm text-slate-500">d = |w·x + b| / ||w||</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">点的位置</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-xs text-slate-500">x = {point.x.toFixed(1)}</span>
                <input type="range" min="-2.5" max="2.5" step="0.1" value={point.x}
                  onChange={(e) => setPoint({ ...point, x: parseFloat(e.target.value) })}
                  className="w-full accent-violet-500" />
              </div>
              <div>
                <span className="text-xs text-slate-500">y = {point.y.toFixed(1)}</span>
                <input type="range" min="-2.5" max="2.5" step="0.1" value={point.y}
                  onChange={(e) => setPoint({ ...point, y: parseFloat(e.target.value) })}
                  className="w-full accent-violet-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-lg p-3 ${signedDist > 0 ? 'bg-emerald-50' : 'bg-rose-50'}`}>
              <div className="text-xs text-slate-500">符号距离</div>
              <div className={`text-xl font-bold ${signedDist > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {signedDist.toFixed(3)}
              </div>
              <div className="text-xs text-slate-400">
                {signedDist > 0 ? '正侧' : signedDist < 0 ? '负侧' : '在超平面上'}
              </div>
            </div>
            <div className="bg-violet-50 rounded-lg p-3">
              <div className="text-xs text-violet-600">绝对距离</div>
              <div className="text-xl font-bold text-violet-700">{absDist.toFixed(3)}</div>
              <div className="text-xs text-violet-500">= |w·x+b|/||w||</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">投影点</div>
            <div className="font-mono text-sm text-center bg-slate-50 rounded p-2">
              x̂ = ({proj.x.toFixed(2)}, {proj.y.toFixed(2)})
            </div>
            <div className="text-xs text-slate-500 text-center mt-1">
              x̂ = x - [(w·x+b)/||w||²]·w
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">距离公式推导</div>
            <div className="text-xs font-mono text-slate-600 bg-slate-50 rounded p-2 space-y-1">
              <div>w·x + b = {w1}×{point.x.toFixed(1)} + {w2}×{point.y.toFixed(1)} + {b}</div>
              <div>       = {(w1 * point.x + w2 * point.y + b).toFixed(2)}</div>
              <div>||w|| = {normW.toFixed(2)}</div>
              <div className="text-violet-600">d = {(w1 * point.x + w2 * point.y + b).toFixed(2)} / {normW.toFixed(2)} = {signedDist.toFixed(3)}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridPD" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridPD)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Hyperplane */}
            {line && (
              <line
                x1={toScreen(line.x1, line.y1).x} y1={toScreen(line.x1, line.y1).y}
                x2={toScreen(line.x2, line.y2).x} y2={toScreen(line.x2, line.y2).y}
                stroke="#8b5cf6" strokeWidth="3" />
            )}

            {/* Distance line (perpendicular) */}
            <line
              x1={toScreen(point.x, point.y).x} y1={toScreen(point.x, point.y).y}
              x2={toScreen(proj.x, proj.y).x} y2={toScreen(proj.x, proj.y).y}
              stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" />

            {/* Projection point */}
            <circle cx={toScreen(proj.x, proj.y).x} cy={toScreen(proj.x, proj.y).y}
              r="5" fill="#f59e0b" stroke="white" strokeWidth="2" />

            {/* Original point */}
            <circle cx={toScreen(point.x, point.y).x} cy={toScreen(point.x, point.y).y}
              r="8" fill={signedDist > 0 ? '#10b981' : '#ef4444'} stroke="white" strokeWidth="2" />

            {/* Right angle marker */}
            {normW > 0 && (
              <rect
                x={toScreen(proj.x, proj.y).x - 5}
                y={toScreen(proj.x, proj.y).y - 5}
                width="10" height="10"
                fill="none" stroke="#64748b" strokeWidth="1"
                transform={`rotate(${Math.atan2(-w1, w2) * 180 / Math.PI} ${toScreen(proj.x, proj.y).x} ${toScreen(proj.x, proj.y).y})`} />
            )}

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Distance label */}
            <text
              x={(toScreen(point.x, point.y).x + toScreen(proj.x, proj.y).x) / 2 + 10}
              y={(toScreen(point.x, point.y).y + toScreen(proj.x, proj.y).y) / 2}
              fontSize="11" fill="#f59e0b" fontWeight="600">
              d={absDist.toFixed(2)}
            </text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            橙色虚线 = 最短距离（垂直于超平面）
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何意义</strong>：点到超平面的最短距离沿法向量方向，投影点是超平面上离原点最近的点。
      </div>
    </div>
  );
}
