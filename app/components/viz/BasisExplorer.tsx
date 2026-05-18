'use client';
import { useState } from 'react';

export default function BasisExplorer() {
  const [basis, setBasis] = useState([
    { x: 1, y: 0 },
    { x: 0, y: 1 }
  ]);
  const [targetPoint, setTargetPoint] = useState({ x: 3, y: 2 });

  const b1 = basis[0], b2 = basis[1];
  
  // Calculate determinant
  const det = b1.x * b2.y - b1.y * b2.x;
  const isBasis = Math.abs(det) > 0.01;

  // Calculate coordinates in the new basis (if it's a valid basis)
  let coords = { a1: 0, a2: 0 };
  if (isBasis) {
    // Solve: a1*b1 + a2*b2 = target
    // Using Cramer's rule
    coords = {
      a1: (targetPoint.x * b2.y - targetPoint.y * b2.x) / det,
      a2: (b1.x * targetPoint.y - b1.y * targetPoint.x) / det
    };
  }

  const scale = 40;
  const cx = 200, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const drawArrow = (to: { x: number; y: number }, color: string, dashed: boolean = false) => {
    const p = toScreen(to.x, to.y);
    const origin = toScreen(0, 0);
    const angle = Math.atan2(-to.y, to.x);
    const headLen = 8;
    
    return (
      <g>
        <line x1={origin.x} y1={origin.y} x2={p.x} y2={p.y} 
          stroke={color} strokeWidth={dashed ? 2 : 3} 
          strokeDasharray={dashed ? "5 3" : "none"} />
        <polygon
          points={`${p.x},${p.y} ${p.x - headLen * Math.cos(angle - 0.4)},${p.y + headLen * Math.sin(angle - 0.4)} ${p.x - headLen * Math.cos(angle + 0.4)},${p.y + headLen * Math.sin(angle + 0.4)}`}
          fill={color}
        />
      </g>
    );
  };

  // Draw parallelogram grid based on basis
  const gridLines = [];
  if (isBasis) {
    for (let i = -3; i <= 3; i++) {
      // Lines parallel to b1
      const start1 = { x: -4 * b1.x + i * b2.x, y: -4 * b1.y + i * b2.y };
      const end1 = { x: 4 * b1.x + i * b2.x, y: 4 * b1.y + i * b2.y };
      gridLines.push({ start: start1, end: end1, key: `h${i}` });
      
      // Lines parallel to b2
      const start2 = { x: i * b1.x - 4 * b2.x, y: i * b1.y - 4 * b2.y };
      const end2 = { x: i * b1.x + 4 * b2.x, y: i * b1.y + 4 * b2.y };
      gridLines.push({ start: start2, end: end2, key: `v${i}` });
    }
  }

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 基与坐标探索器</h3>
        <p className="text-sm text-slate-500">改变基向量，观察坐标系如何变化，以及同一点的坐标如何改变</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Basis vectors */}
          {[0, 1].map(idx => (
            <div key={idx} className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: idx === 0 ? '#ef4444' : '#3b82f6' }}></div>
                <span className="font-medium text-slate-700">
                  基向量 e{idx + 1}′ = ({basis[idx].x.toFixed(1)}, {basis[idx].y.toFixed(1)})
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs text-slate-500">
                  x: <input type="range" min="-2" max="2" step="0.1" value={basis[idx].x}
                    onChange={(e) => {
                      const newBasis = [...basis];
                      newBasis[idx] = { ...newBasis[idx], x: parseFloat(e.target.value) };
                      setBasis(newBasis);
                    }}
                    className="w-full" style={{ accentColor: idx === 0 ? '#ef4444' : '#3b82f6' }} />
                </label>
                <label className="text-xs text-slate-500">
                  y: <input type="range" min="-2" max="2" step="0.1" value={basis[idx].y}
                    onChange={(e) => {
                      const newBasis = [...basis];
                      newBasis[idx] = { ...newBasis[idx], y: parseFloat(e.target.value) };
                      setBasis(newBasis);
                    }}
                    className="w-full" style={{ accentColor: idx === 0 ? '#ef4444' : '#3b82f6' }} />
                </label>
              </div>
            </div>
          ))}

          {/* Target point */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-emerald-500"></div>
              <span className="font-medium text-slate-700">
                目标点 P（标准坐标）= ({targetPoint.x.toFixed(1)}, {targetPoint.y.toFixed(1)})
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-4" max="4" step="0.1" value={targetPoint.x}
                  onChange={(e) => setTargetPoint({ ...targetPoint, x: parseFloat(e.target.value) })}
                  className="w-full accent-emerald-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-4" max="4" step="0.1" value={targetPoint.y}
                  onChange={(e) => setTargetPoint({ ...targetPoint, y: parseFloat(e.target.value) })}
                  className="w-full accent-emerald-500" />
              </label>
            </div>
          </div>

          {/* Coordinates result */}
          <div className={`rounded-lg p-4 ${isBasis ? 'bg-emerald-100' : 'bg-red-100'}`}>
            {isBasis ? (
              <>
                <div className="text-sm text-emerald-700 mb-2">✅ 有效基（det = {det.toFixed(2)} ≠ 0）</div>
                <div className="text-lg font-bold text-emerald-800">
                  P 在新基下的坐标：({coords.a1.toFixed(2)}, {coords.a2.toFixed(2)})
                </div>
                <div className="text-xs text-emerald-600 mt-2 font-mono">
                  P = {coords.a1.toFixed(2)}·e₁′ + {coords.a2.toFixed(2)}·e₂′
                </div>
              </>
            ) : (
              <>
                <div className="text-sm text-red-700 mb-2">❌ 无效基（det = 0）</div>
                <div className="text-lg font-bold text-red-800">向量线性相关，无法构成基</div>
              </>
            )}
          </div>

          {/* Presets */}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setBasis([{ x: 1, y: 0 }, { x: 0, y: 1 }])}
              className="px-3 py-1.5 text-xs bg-white hover:bg-slate-50 rounded-full shadow-sm transition">
              标准基
            </button>
            <button onClick={() => setBasis([{ x: 1, y: 1 }, { x: -1, y: 1 }])}
              className="px-3 py-1.5 text-xs bg-white hover:bg-slate-50 rounded-full shadow-sm transition">
              旋转45°
            </button>
            <button onClick={() => setBasis([{ x: 2, y: 0 }, { x: 0, y: 1 }])}
              className="px-3 py-1.5 text-xs bg-white hover:bg-slate-50 rounded-full shadow-sm transition">
              拉伸基
            </button>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 400 360" className="w-full">
            {/* New basis grid */}
            {isBasis && gridLines.map(line => {
              const s = toScreen(line.start.x, line.start.y);
              const e = toScreen(line.end.x, line.end.y);
              return (
                <line key={line.key} x1={s.x} y1={s.y} x2={e.x} y2={e.y}
                  stroke="#fbbf24" strokeWidth="1" opacity="0.3" />
              );
            })}

            {/* Standard grid (faint) */}
            <defs>
              <pattern id="gridBasis" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="400" height="360" fill="url(#gridBasis)" />

            {/* Standard axes (gray) */}
            <line x1="20" y1={cy} x2="380" y2={cy} stroke="#d1d5db" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#d1d5db" strokeWidth="1" />

            {/* Decomposition lines */}
            {isBasis && (
              <g opacity="0.5">
                <line 
                  x1={toScreen(0, 0).x} y1={toScreen(0, 0).y}
                  x2={toScreen(coords.a1 * b1.x, coords.a1 * b1.y).x} 
                  y2={toScreen(coords.a1 * b1.x, coords.a1 * b1.y).y}
                  stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                <line 
                  x1={toScreen(coords.a1 * b1.x, coords.a1 * b1.y).x} 
                  y1={toScreen(coords.a1 * b1.x, coords.a1 * b1.y).y}
                  x2={toScreen(targetPoint.x, targetPoint.y).x} 
                  y2={toScreen(targetPoint.x, targetPoint.y).y}
                  stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
              </g>
            )}

            {/* Basis vectors */}
            {drawArrow(b1, '#ef4444')}
            {drawArrow(b2, '#3b82f6')}

            {/* Target point */}
            <circle cx={toScreen(targetPoint.x, targetPoint.y).x} 
              cy={toScreen(targetPoint.x, targetPoint.y).y} 
              r="8" fill="#10b981" stroke="white" strokeWidth="2" />

            {/* Labels */}
            <text x={toScreen(b1.x, b1.y).x + 10} y={toScreen(b1.x, b1.y).y - 5} 
              fontSize="13" fill="#ef4444" fontWeight="600">e₁′</text>
            <text x={toScreen(b2.x, b2.y).x + 10} y={toScreen(b2.x, b2.y).y - 5} 
              fontSize="13" fill="#3b82f6" fontWeight="600">e₂′</text>
            <text x={toScreen(targetPoint.x, targetPoint.y).x + 12} 
              y={toScreen(targetPoint.x, targetPoint.y).y - 5} 
              fontSize="13" fill="#10b981" fontWeight="600">P</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 核心理解</strong>：同一个点在不同基下有不同的坐标。基决定了"度量衡"。
        黄色网格是新基定义的坐标系，虚线显示了点 P 如何分解为基向量的线性组合。
      </div>
    </div>
  );
}
