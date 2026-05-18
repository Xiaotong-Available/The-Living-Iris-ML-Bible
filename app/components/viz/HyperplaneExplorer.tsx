'use client';
import { useState } from 'react';

export default function HyperplaneExplorer() {
  const [w1, setW1] = useState(1);
  const [w2, setW2] = useState(1);
  const [b, setB] = useState(0);

  // Hyperplane: w1*x + w2*y + b = 0
  // Normal vector: (w1, w2)
  const normW = Math.sqrt(w1 * w1 + w2 * w2);
  const unitNormal = normW > 0 ? { x: w1 / normW, y: w2 / normW } : { x: 0, y: 0 };

  // Line endpoints for drawing
  const getLinePoints = () => {
    if (Math.abs(w2) > Math.abs(w1)) {
      // More horizontal, use x endpoints
      const x1 = -3, x2 = 3;
      const y1 = -(w1 * x1 + b) / w2;
      const y2 = -(w1 * x2 + b) / w2;
      return { x1, y1, x2, y2 };
    } else {
      // More vertical, use y endpoints
      const y1 = -3, y2 = 3;
      const x1 = -(w2 * y1 + b) / w1;
      const x2 = -(w2 * y2 + b) / w1;
      return { x1, y1, x2, y2 };
    }
  };

  const line = w1 !== 0 || w2 !== 0 ? getLinePoints() : null;

  // Sample points to show classification
  const points = [
    { x: 1, y: 1 }, { x: -1, y: 1 }, { x: 1, y: -1 }, { x: -1, y: -1 },
    { x: 2, y: 0 }, { x: 0, y: 2 }, { x: -2, y: 0 }, { x: 0, y: -2 }
  ];

  const classify = (x: number, y: number) => w1 * x + w2 * y + b;

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 超平面探索器</h3>
        <p className="text-sm text-slate-500">w·x + b = 0，法向量决定方向</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">超平面参数</div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-12 text-xs text-slate-500">w₁ = {w1}</span>
                <input type="range" min="-2" max="2" step="0.1" value={w1}
                  onChange={(e) => setW1(parseFloat(e.target.value))}
                  className="flex-1 accent-sky-500" />
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12 text-xs text-slate-500">w₂ = {w2}</span>
                <input type="range" min="-2" max="2" step="0.1" value={w2}
                  onChange={(e) => setW2(parseFloat(e.target.value))}
                  className="flex-1 accent-sky-500" />
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12 text-xs text-slate-500">b = {b}</span>
                <input type="range" min="-3" max="3" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="flex-1 accent-sky-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">方程</div>
            <div className="font-mono text-lg text-sky-600 text-center">
              {w1.toFixed(1)}x + {w2.toFixed(1)}y + {b.toFixed(1)} = 0
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-sky-50 rounded-lg p-3">
              <div className="text-xs text-sky-600">法向量 w</div>
              <div className="font-mono text-sm">({w1.toFixed(1)}, {w2.toFixed(1)})</div>
            </div>
            <div className="bg-sky-50 rounded-lg p-3">
              <div className="text-xs text-sky-600">||w||</div>
              <div className="font-mono text-sm">{normW.toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">分类规则</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-emerald-50 rounded p-2 text-emerald-700">
                w·x + b {'>'} 0 → 正侧
              </div>
              <div className="bg-rose-50 rounded p-2 text-rose-700">
                w·x + b {'<'} 0 → 负侧
              </div>
            </div>
          </div>

          <div className="bg-slate-100 rounded-lg p-3 text-xs text-slate-600">
            <strong>提示</strong>：调节 b 平移超平面，调节 w 旋转超平面
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridHE" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridHE)" />

            {/* Half-space coloring */}
            {line && (
              <>
                <clipPath id="positive">
                  <path d={`M 0 0 L 300 0 L 300 300 L 0 300 Z`} />
                </clipPath>
              </>
            )}

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Hyperplane line */}
            {line && (
              <line
                x1={toScreen(line.x1, line.y1).x} y1={toScreen(line.x1, line.y1).y}
                x2={toScreen(line.x2, line.y2).x} y2={toScreen(line.x2, line.y2).y}
                stroke="#0ea5e9" strokeWidth="3" />
            )}

            {/* Normal vector from origin */}
            {normW > 0 && (
              <>
                <line x1={cx} y1={cy}
                  x2={toScreen(unitNormal.x * 1.5, unitNormal.y * 1.5).x}
                  y2={toScreen(unitNormal.x * 1.5, unitNormal.y * 1.5).y}
                  stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowN)" />
                <defs>
                  <marker id="arrowN" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
                  </marker>
                </defs>
              </>
            )}

            {/* Sample points */}
            {points.map((p, i) => {
              const val = classify(p.x, p.y);
              const color = val > 0.01 ? '#10b981' : val < -0.01 ? '#ef4444' : '#64748b';
              return (
                <circle key={i} cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                  r="6" fill={color} stroke="white" strokeWidth="1" />
              );
            })}

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Legend */}
            <g transform="translate(210, 260)">
              <circle cx="5" cy="5" r="5" fill="#10b981" />
              <text x="15" y="8" fontSize="9" fill="#64748b">正侧</text>
              <circle cx="50" cy="5" r="5" fill="#ef4444" />
              <text x="60" y="8" fontSize="9" fill="#64748b">负侧</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何意义</strong>：超平面将空间分成两半，法向量 w 指向正侧，b 控制超平面到原点的距离。
      </div>
    </div>
  );
}
