'use client';
import { useState } from 'react';

export default function HalfSpacePlay() {
  const [w1, setW1] = useState(1);
  const [w2, setW2] = useState(0);
  const [b, setB] = useState(-1);

  // Hyperplane: w1*x + w2*y + b = 0
  // Half-spaces: w1*x + w2*y + b > 0 (positive) and < 0 (negative)
  
  const normW = Math.sqrt(w1 * w1 + w2 * w2);

  // Distance from origin to hyperplane: |b| / ||w||
  const distToOrigin = normW > 0 ? Math.abs(b) / normW : 0;
  const originSide = b > 0 ? '正侧' : b < 0 ? '负侧' : '在超平面上';

  // Line endpoints
  const getLinePoints = () => {
    if (Math.abs(w2) > Math.abs(w1)) {
      const x1 = -3, x2 = 3;
      return { x1, y1: -(w1 * x1 + b) / w2, x2, y2: -(w1 * x2 + b) / w2 };
    } else if (Math.abs(w1) > 0) {
      const y1 = -3, y2 = 3;
      return { x1: -(w2 * y1 + b) / w1, y1, x2: -(w2 * y2 + b) / w1, y2 };
    }
    return null;
  };

  const line = getLinePoints();

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Generate half-space fill polygon
  const getHalfSpacePolygon = (positive: boolean) => {
    if (!line) return '';
    const { x1, y1, x2, y2 } = line;
    
    // Normal direction
    const nx = w1 / normW;
    const ny = w2 / normW;
    
    const offset = positive ? 10 : -10;
    const corners = [
      toScreen(x1 + offset * nx, y1 + offset * ny),
      toScreen(x2 + offset * nx, y2 + offset * ny),
    ];
    
    // Add corner points based on direction
    if (positive) {
      return `${corners[0].x},${corners[0].y} ${corners[1].x},${corners[1].y} ${nx > 0 ? 300 : 0},${ny > 0 ? 0 : 300} ${nx > 0 ? 300 : 0},${ny > 0 ? 300 : 0}`;
    }
    return '';
  };

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 半空间与超平面</h3>
        <p className="text-sm text-slate-500">超平面将空间分成两个半空间</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">超平面参数</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">w₁={w1}</span>
                <input type="range" min="-2" max="2" step="0.1" value={w1}
                  onChange={(e) => setW1(parseFloat(e.target.value))}
                  className="flex-1 accent-cyan-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">w₂={w2}</span>
                <input type="range" min="-2" max="2" step="0.1" value={w2}
                  onChange={(e) => setW2(parseFloat(e.target.value))}
                  className="flex-1 accent-cyan-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">b={b}</span>
                <input type="range" min="-3" max="3" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="flex-1 accent-cyan-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3 border-l-4 border-emerald-500">
              <div className="text-xs text-emerald-600 font-medium">正半空间 H⁺</div>
              <div className="font-mono text-sm">w·x + b {'>'} 0</div>
            </div>
            <div className="bg-rose-50 rounded-lg p-3 border-l-4 border-rose-500">
              <div className="text-xs text-rose-600 font-medium">负半空间 H⁻</div>
              <div className="font-mono text-sm">w·x + b {'<'} 0</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">原点位置</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">到超平面距离：</span>
                <span className="font-bold">{distToOrigin.toFixed(2)}</span>
              </div>
              <div className={`rounded p-2 ${b > 0 ? 'bg-emerald-50' : b < 0 ? 'bg-rose-50' : 'bg-slate-50'}`}>
                <span className="text-slate-500">所在侧：</span>
                <span className="font-bold">{originSide}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">几何性质</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 法向量 w = ({w1}, {w2}) 指向正半空间</div>
              <div>• b {'>'} 0：原点在正侧；b {'<'} 0：原点在负侧</div>
              <div>• 超平面到原点距离 = |b|/||w||</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridHS" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <linearGradient id="posGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="negGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <rect width="300" height="300" fill="url(#gridHS)" />

            {/* Half-space coloring */}
            {line && normW > 0 && (
              <>
                {/* Positive half-space */}
                <clipPath id="posClip">
                  <polygon points={`
                    ${toScreen(line.x1, line.y1).x},${toScreen(line.x1, line.y1).y}
                    ${toScreen(line.x2, line.y2).x},${toScreen(line.x2, line.y2).y}
                    ${w1 > 0 ? 300 : w1 < 0 ? 0 : (w2 > 0 ? 150 : 150)},${w2 > 0 ? 0 : w2 < 0 ? 300 : (w1 > 0 ? 0 : 300)}
                    ${w1 > 0 ? 300 : w1 < 0 ? 0 : (w2 > 0 ? 150 : 150)},${w2 > 0 ? 300 : w2 < 0 ? 0 : (w1 > 0 ? 0 : 300)}
                  `} />
                </clipPath>
                <rect width="300" height="300" fill="#10b98130" clipPath="url(#posClip)" />
              </>
            )}

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Hyperplane */}
            {line && (
              <line
                x1={toScreen(line.x1, line.y1).x} y1={toScreen(line.x1, line.y1).y}
                x2={toScreen(line.x2, line.y2).x} y2={toScreen(line.x2, line.y2).y}
                stroke="#0ea5e9" strokeWidth="3" />
            )}

            {/* Normal vector */}
            {normW > 0 && (
              <line x1={cx} y1={cy}
                x2={toScreen(w1 / normW * 1.5, w2 / normW * 1.5).x}
                y2={toScreen(w1 / normW * 1.5, w2 / normW * 1.5).y}
                stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowHS)" />
            )}
            <defs>
              <marker id="arrowHS" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Origin marker */}
            <circle cx={cx} cy={cy} r="6" 
              fill={b > 0 ? '#10b981' : b < 0 ? '#ef4444' : '#64748b'} 
              stroke="white" strokeWidth="2" />
            <text x={cx + 10} y={cy - 10} fontSize="10" fill="#64748b">O</text>

            {/* Labels */}
            {normW > 0 && (
              <>
                <text x={toScreen(w1 / normW * 2, w2 / normW * 2).x}
                  y={toScreen(w1 / normW * 2, w2 / normW * 2).y}
                  fontSize="10" fill="#10b981" fontWeight="600">H⁺</text>
                <text x={toScreen(-w1 / normW * 2, -w2 / normW * 2).x}
                  y={toScreen(-w1 / normW * 2, -w2 / normW * 2).y}
                  fontSize="10" fill="#ef4444" fontWeight="600">H⁻</text>
              </>
            )}
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            绿色区域=正半空间，橙色箭头=法向量
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用</strong>：半空间是线性规划、SVM、感知机等算法的基本几何结构。
      </div>
    </div>
  );
}
