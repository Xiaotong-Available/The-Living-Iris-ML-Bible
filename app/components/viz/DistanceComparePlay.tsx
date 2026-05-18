'use client';
import { useState } from 'react';

export default function DistanceComparePlay() {
  const [targetX, setTargetX] = useState(4);
  const [targetY, setTargetY] = useState(3);

  // Distances from origin
  const l1Dist = Math.abs(targetX) + Math.abs(targetY);
  const l2Dist = Math.sqrt(targetX ** 2 + targetY ** 2);
  const lInfDist = Math.max(Math.abs(targetX), Math.abs(targetY));

  // Generate paths
  const generateManhattanPaths = () => {
    // Multiple possible paths
    return [
      // Path 1: right then up
      `M 0 0 L ${targetX} 0 L ${targetX} ${targetY}`,
      // Path 2: up then right
      `M 0 0 L 0 ${targetY} L ${targetX} ${targetY}`,
      // Path 3: staircase
      `M 0 0 L ${targetX / 2} 0 L ${targetX / 2} ${targetY} L ${targetX} ${targetY}`,
    ];
  };

  const [pathIndex, setPathIndex] = useState(0);
  const manhattanPaths = generateManhattanPaths();

  const scale = 35;
  const ox = 80, oy = 220;

  const toScreen = (x: number, y: number) => ({
    x: ox + x * scale,
    y: oy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 三种距离对比</h3>
        <p className="text-sm text-slate-500">同一目标点，不同的"距离"</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">目标点坐标</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-slate-500 mb-1">x = {targetX}</div>
                <input type="range" min="1" max="6" step="1" value={targetX}
                  onChange={(e) => setTargetX(parseInt(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">y = {targetY}</div>
                <input type="range" min="1" max="5" step="1" value={targetY}
                  onChange={(e) => setTargetY(parseInt(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-amber-50 rounded-lg p-3 text-center border-2 border-amber-200">
              <div className="text-xs text-amber-600">曼哈顿 L¹</div>
              <div className="text-2xl font-bold text-amber-700">{l1Dist}</div>
              <div className="text-xs text-slate-500">|x|+|y|</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 text-center border-2 border-blue-200">
              <div className="text-xs text-blue-600">欧氏 L²</div>
              <div className="text-2xl font-bold text-blue-700">{l2Dist.toFixed(2)}</div>
              <div className="text-xs text-slate-500">√(x²+y²)</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 text-center border-2 border-purple-200">
              <div className="text-xs text-purple-600">切比雪夫 L∞</div>
              <div className="text-2xl font-bold text-purple-700">{lInfDist}</div>
              <div className="text-xs text-slate-500">max(|x|,|y|)</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">曼哈顿路径选择</div>
            <div className="flex gap-2">
              {['右→上', '上→右', '阶梯'].map((label, i) => (
                <button key={i}
                  onClick={() => setPathIndex(i)}
                  className={`flex-1 py-2 rounded text-xs ${
                    pathIndex === i ? 'bg-amber-500 text-white' : 'bg-slate-100'
                  }`}>
                  {label}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-500 mt-2 text-center">
              所有路径长度都是 {l1Dist}（只能横走或竖走）
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">应用场景</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div><span className="text-amber-600 font-bold">L¹</span>：城市街区、出租车费用、稀疏正则化</div>
              <div><span className="text-blue-600 font-bold">L²</span>：直线距离、物理世界、Ridge 正则化</div>
              <div><span className="text-purple-600 font-bold">L∞</span>：棋盘距离、瓶颈问题、最坏情况</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 280" className="w-full">
            <defs>
              <pattern id="gridDC" width="35" height="35" patternUnits="userSpaceOnUse">
                <path d="M 35 0 L 0 0 0 35" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="280" fill="url(#gridDC)" />

            {/* City blocks */}
            {Array.from({ length: 7 }).map((_, i) =>
              Array.from({ length: 6 }).map((_, j) => (
                <rect key={`${i}-${j}`}
                  x={ox + i * scale - scale / 2 + 2}
                  y={oy - (j + 1) * scale + 2}
                  width={scale - 4} height={scale - 4}
                  fill="#f1f5f9" rx="2" />
              ))
            )}

            {/* Manhattan path */}
            <path d={manhattanPaths[pathIndex].split(' ').map((cmd) => {
              if (cmd === 'M' || cmd === 'L') return cmd;
              const parts = cmd.split(' ');
              if (parts.length === 1) {
                const val = parseFloat(parts[0]);
                return isNaN(val) ? cmd : cmd;
              }
              return cmd;
            }).join(' ').replace(/(\d+\.?\d*)\s+(\d+\.?\d*)/g, (_, x, y) => {
              const pt = toScreen(parseFloat(x), parseFloat(y));
              return `${pt.x} ${pt.y}`;
            })}
              fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />

            {/* Euclidean path */}
            <line x1={ox} y1={oy}
              x2={toScreen(targetX, targetY).x}
              y2={toScreen(targetX, targetY).y}
              stroke="#3b82f6" strokeWidth="3" strokeDasharray="6 3" />

            {/* Chebyshev square */}
            <rect x={ox - lInfDist * scale}
              y={oy - lInfDist * scale}
              width={lInfDist * scale * 2}
              height={lInfDist * scale * 2}
              fill="none" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="4 2" opacity="0.5" />

            {/* Origin */}
            <circle cx={ox} cy={oy} r="8" fill="#374151" stroke="white" strokeWidth="2" />
            <text x={ox - 15} y={oy + 20} fontSize="11" fill="#374151" fontWeight="bold">O</text>

            {/* Target point */}
            <circle cx={toScreen(targetX, targetY).x}
              cy={toScreen(targetX, targetY).y}
              r="10" fill="#ef4444" stroke="white" strokeWidth="3" />
            <text x={toScreen(targetX, targetY).x + 15}
              y={toScreen(targetX, targetY).y + 5}
              fontSize="12" fill="#ef4444" fontWeight="bold">
              ({targetX},{targetY})
            </text>

            {/* Legend */}
            <g transform="translate(180, 20)">
              <line x1="0" y1="0" x2="20" y2="0" stroke="#f59e0b" strokeWidth="3" />
              <text x="25" y="4" fontSize="10" fill="#64748b">曼哈顿 = {l1Dist}</text>
              
              <line x1="0" y1="15" x2="20" y2="15" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
              <text x="25" y="19" fontSize="10" fill="#64748b">欧氏 = {l2Dist.toFixed(2)}</text>
              
              <line x1="0" y1="30" x2="20" y2="30" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="3 2" />
              <text x="25" y="34" fontSize="10" fill="#64748b">切比雪夫 = {lInfDist}</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>记忆口诀</strong>：曼哈顿走街区（横竖），欧氏走直线，切比雪夫走棋盘（斜向也算一步）。
      </div>
    </div>
  );
}
