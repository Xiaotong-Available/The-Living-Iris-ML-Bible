'use client';
import { useState } from 'react';

export default function ProjectionMatrixViz() {
  const [direction, setDirection] = useState({ x: 1, y: 1 });

  // Normalize direction
  const len = Math.sqrt(direction.x ** 2 + direction.y ** 2);
  const u = len > 0 ? { x: direction.x / len, y: direction.y / len } : { x: 1, y: 0 };

  // Projection matrix P = uu^T (for unit vector)
  const P = [
    [u.x * u.x, u.x * u.y],
    [u.y * u.x, u.y * u.y]
  ];

  // Properties
  const det = P[0][0] * P[1][1] - P[0][1] * P[1][0];
  const trace = P[0][0] + P[1][1];
  
  // P^2 = P (idempotent check)
  const P2 = [
    [P[0][0]*P[0][0] + P[0][1]*P[1][0], P[0][0]*P[0][1] + P[0][1]*P[1][1]],
    [P[1][0]*P[0][0] + P[1][1]*P[1][0], P[1][0]*P[0][1] + P[1][1]*P[1][1]]
  ];

  // Test vector for visualization
  const testVectors = [
    { x: 2, y: 1 },
    { x: -1, y: 2 },
    { x: 1, y: -1 }
  ];

  const projectedVectors = testVectors.map(v => ({
    x: P[0][0] * v.x + P[0][1] * v.y,
    y: P[1][0] * v.x + P[1][1] * v.y
  }));

  const scale = 45;
  const cx = 180, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const colors = ['#f59e0b', '#3b82f6', '#10b981'];

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 投影矩阵探索器</h3>
        <p className="text-sm text-slate-500">观察投影矩阵 P = uuᵀ 的性质：对称、幂等</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls & Info */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">投影方向</div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x = {direction.x.toFixed(1)}
                <input type="range" min="-2" max="2" step="0.1" value={direction.x}
                  onChange={(e) => setDirection({ ...direction, x: parseFloat(e.target.value) })}
                  className="w-full accent-violet-500" />
              </label>
              <label className="text-xs text-slate-500">
                y = {direction.y.toFixed(1)}
                <input type="range" min="-2" max="2" step="0.1" value={direction.y}
                  onChange={(e) => setDirection({ ...direction, y: parseFloat(e.target.value) })}
                  className="w-full accent-violet-500" />
              </label>
            </div>
            <div className="text-xs text-slate-500 mt-2">
              单位向量 û = ({u.x.toFixed(3)}, {u.y.toFixed(3)})
            </div>
          </div>

          {/* Projection matrix display */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">投影矩阵 P = ûûᵀ</div>
            <div className="flex justify-center">
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-2 py-1">
                <div className="grid grid-cols-2 gap-2">
                  <div className="w-16 h-10 flex items-center justify-center bg-violet-50 rounded font-mono text-sm text-violet-700 font-semibold">
                    {P[0][0].toFixed(3)}
                  </div>
                  <div className="w-16 h-10 flex items-center justify-center bg-violet-50 rounded font-mono text-sm text-violet-700 font-semibold">
                    {P[0][1].toFixed(3)}
                  </div>
                  <div className="w-16 h-10 flex items-center justify-center bg-violet-50 rounded font-mono text-sm text-violet-700 font-semibold">
                    {P[1][0].toFixed(3)}
                  </div>
                  <div className="w-16 h-10 flex items-center justify-center bg-violet-50 rounded font-mono text-sm text-violet-700 font-semibold">
                    {P[1][1].toFixed(3)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Properties */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">投影矩阵性质</div>
            <div className="grid grid-cols-2 gap-2">
              <div className={`rounded-lg p-2 text-center ${Math.abs(P[0][1] - P[1][0]) < 0.001 ? 'bg-emerald-100' : 'bg-red-100'}`}>
                <div className="text-xs text-slate-500">对称性 Pᵀ = P</div>
                <div className={`font-bold ${Math.abs(P[0][1] - P[1][0]) < 0.001 ? 'text-emerald-700' : 'text-red-700'}`}>
                  {Math.abs(P[0][1] - P[1][0]) < 0.001 ? '✓ 对称' : '✗'}
                </div>
              </div>
              <div className={`rounded-lg p-2 text-center ${
                Math.abs(P2[0][0] - P[0][0]) < 0.001 && Math.abs(P2[1][1] - P[1][1]) < 0.001 ? 'bg-emerald-100' : 'bg-red-100'
              }`}>
                <div className="text-xs text-slate-500">幂等性 P² = P</div>
                <div className={`font-bold ${
                  Math.abs(P2[0][0] - P[0][0]) < 0.001 ? 'text-emerald-700' : 'text-red-700'
                }`}>
                  {Math.abs(P2[0][0] - P[0][0]) < 0.001 ? '✓ 幂等' : '✗'}
                </div>
              </div>
              <div className="rounded-lg p-2 text-center bg-slate-100">
                <div className="text-xs text-slate-500">行列式</div>
                <div className="font-bold text-slate-700">{det.toFixed(3)}</div>
              </div>
              <div className="rounded-lg p-2 text-center bg-slate-100">
                <div className="text-xs text-slate-500">迹 (=秩)</div>
                <div className="font-bold text-slate-700">{trace.toFixed(3)}</div>
              </div>
            </div>
          </div>

          {/* Key insight */}
          <div className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-700 mb-2">📐 投影矩阵特性</div>
            <div className="text-xs text-violet-600 space-y-1">
              <div>• <strong>对称</strong>：Pᵀ = P（正交投影）</div>
              <div>• <strong>幂等</strong>：P² = P（投影两次等于一次）</div>
              <div>• <strong>det = 0</strong>：投影是降维操作</div>
              <div>• <strong>tr = rank</strong>：迹等于投影空间维度</div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 360 360" className="w-full">
            <defs>
              <pattern id="gridPM" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="360" height="360" fill="url(#gridPM)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Projection line */}
            <line
              x1={toScreen(-4 * u.x, -4 * u.y).x} y1={toScreen(-4 * u.x, -4 * u.y).y}
              x2={toScreen(4 * u.x, 4 * u.y).x} y2={toScreen(4 * u.x, 4 * u.y).y}
              stroke="#8b5cf6" strokeWidth="3" opacity="0.3" />

            {/* Test vectors and their projections */}
            {testVectors.map((v, i) => {
              const pv = projectedVectors[i];
              const vo = toScreen(v.x, v.y);
              const po = toScreen(pv.x, pv.y);
              const origin = toScreen(0, 0);
              
              return (
                <g key={i}>
                  {/* Connection line */}
                  <line x1={vo.x} y1={vo.y} x2={po.x} y2={po.y}
                    stroke={colors[i]} strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
                  
                  {/* Original vector */}
                  <line x1={origin.x} y1={origin.y} x2={vo.x} y2={vo.y}
                    stroke={colors[i]} strokeWidth="2" opacity="0.5" />
                  <circle cx={vo.x} cy={vo.y} r="4" fill={colors[i]} opacity="0.5" />
                  
                  {/* Projected vector */}
                  <line x1={origin.x} y1={origin.y} x2={po.x} y2={po.y}
                    stroke={colors[i]} strokeWidth="3" />
                  <circle cx={po.x} cy={po.y} r="5" fill={colors[i]} stroke="white" strokeWidth="1" />
                </g>
              );
            })}

            {/* Direction unit vector */}
            <line x1={cx} y1={cy} x2={toScreen(u.x, u.y).x} y2={toScreen(u.x, u.y).y}
              stroke="#8b5cf6" strokeWidth="3" />
            <circle cx={toScreen(u.x, u.y).x} cy={toScreen(u.x, u.y).y} r="5" fill="#8b5cf6" />
            <text x={toScreen(u.x, u.y).x + 10} y={toScreen(u.x, u.y).y - 5}
              fontSize="12" fill="#8b5cf6" fontWeight="600">û</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Legend */}
            <g transform="translate(260, 300)">
              <rect width="90" height="50" fill="white" fillOpacity="0.9" rx="5" stroke="#e2e8f0" />
              <text x="10" y="15" fontSize="9" fill="#64748b">淡色 = 原向量</text>
              <text x="10" y="30" fontSize="9" fill="#64748b">深色 = Pv 投影</text>
              <text x="10" y="45" fontSize="9" fill="#64748b">虚线 = 误差</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 理解</strong>：投影矩阵将任意向量映射到投影线上。多次投影结果不变（P²v = Pv），
        这就是"幂等性"的几何含义。
      </div>
    </div>
  );
}
