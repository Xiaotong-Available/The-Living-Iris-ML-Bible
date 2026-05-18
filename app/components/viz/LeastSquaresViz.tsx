'use client';
import { useState } from 'react';

export default function LeastSquaresViz() {
  const [points, setPoints] = useState([
    { x: 1, y: 2 },
    { x: 2, y: 2.5 },
    { x: 3, y: 4 },
    { x: 4, y: 3.5 },
    { x: 5, y: 5 }
  ]);

  // Least squares linear regression: y = ax + b
  const n = points.length;
  const sumX = points.reduce((s, p) => s + p.x, 0);
  const sumY = points.reduce((s, p) => s + p.y, 0);
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0);
  const sumX2 = points.reduce((s, p) => s + p.x * p.x, 0);

  const a = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const b = (sumY - a * sumX) / n;

  // Calculate residuals
  const residuals = points.map(p => ({
    x: p.x,
    y: p.y,
    predicted: a * p.x + b,
    error: p.y - (a * p.x + b)
  }));

  const sse = residuals.reduce((s, r) => s + r.error ** 2, 0);
  const sst = points.reduce((s, p) => s + (p.y - sumY / n) ** 2, 0);
  const r2 = sst > 0 ? 1 - sse / sst : 1;

  const scale = 40;
  const ox = 60, oy = 280;

  const toScreen = (x: number, y: number) => ({
    x: ox + x * scale,
    y: oy - y * scale
  });

  const updatePoint = (idx: number, key: 'x' | 'y', value: number) => {
    const newPoints = [...points];
    newPoints[idx] = { ...newPoints[idx], [key]: value };
    setPoints(newPoints);
  };

  return (
    <div className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 最小二乘法可视化</h3>
        <p className="text-sm text-slate-500">最小二乘本质是投影：找到使误差平方和最小的拟合线</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls & Info */}
        <div className="space-y-4">
          {/* Points editor */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">数据点（可编辑 y 值）</div>
            <div className="space-y-2">
              {points.map((p, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 w-16">点{i + 1}: x={p.x}</span>
                  <input type="range" min="0" max="6" step="0.1" value={p.y}
                    onChange={(e) => updatePoint(i, 'y', parseFloat(e.target.value))}
                    className="flex-1 accent-rose-500" />
                  <span className="text-xs text-slate-600 w-12">y={p.y.toFixed(1)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fit result */}
          <div className="bg-gradient-to-r from-rose-400 to-orange-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-2">最佳拟合直线</div>
            <div className="text-xl font-bold font-mono">
              y = {a.toFixed(3)}x + {b.toFixed(3)}
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-rose-50 rounded-lg p-3 text-center">
                <div className="text-xs text-rose-600">误差平方和 SSE</div>
                <div className="text-lg font-bold text-rose-700">{sse.toFixed(3)}</div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3 text-center">
                <div className="text-xs text-emerald-600">R² 决定系数</div>
                <div className="text-lg font-bold text-emerald-700">{(r2 * 100).toFixed(1)}%</div>
              </div>
            </div>
          </div>

          {/* Residuals */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">残差（误差）</div>
            <div className="flex gap-1 items-end h-16">
              {residuals.map((r, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div 
                    className={`w-full ${r.error >= 0 ? 'bg-rose-400' : 'bg-blue-400'} rounded-t`}
                    style={{ height: `${Math.abs(r.error) * 15}px` }}
                  />
                  <div className="text-xs text-slate-500 mt-1">{r.error.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Matrix formulation */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵形式</div>
            <div className="text-xs font-mono bg-slate-50 rounded p-3 text-slate-600">
              <div>最小化 ‖Ax - b‖²</div>
              <div className="mt-1">解: x̂ = (AᵀA)⁻¹Aᵀb</div>
              <div className="mt-1 text-slate-500">本质：b 投影到 A 的列空间</div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 360 320" className="w-full">
            {/* Grid */}
            <defs>
              <pattern id="gridLS" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect x={ox} y="40" width="280" height="260" fill="url(#gridLS)" />

            {/* Axes */}
            <line x1={ox} y1={oy} x2={ox + 280} y2={oy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={ox} y1={oy} x2={ox} y2="40" stroke="#94a3b8" strokeWidth="1" />
            
            {/* Axis labels */}
            <text x={ox + 270} y={oy + 20} fontSize="12" fill="#64748b">x</text>
            <text x={ox - 15} y="50" fontSize="12" fill="#64748b">y</text>

            {/* Fitted line */}
            <line
              x1={toScreen(0, b).x} y1={toScreen(0, b).y}
              x2={toScreen(6, a * 6 + b).x} y2={toScreen(6, a * 6 + b).y}
              stroke="#f97316" strokeWidth="2" />

            {/* Residual lines and points */}
            {residuals.map((r, i) => {
              const dataPoint = toScreen(r.x, r.y);
              const fitPoint = toScreen(r.x, r.predicted);
              return (
                <g key={i}>
                  {/* Residual line */}
                  <line x1={dataPoint.x} y1={dataPoint.y} x2={fitPoint.x} y2={fitPoint.y}
                    stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
                  {/* Residual square (small visual) */}
                  <rect
                    x={fitPoint.x}
                    y={Math.min(dataPoint.y, fitPoint.y)}
                    width={Math.abs(r.error) * scale * 0.3}
                    height={Math.abs(dataPoint.y - fitPoint.y)}
                    fill="#ef444420" stroke="#ef4444" strokeWidth="0.5"
                  />
                  {/* Predicted point on line */}
                  <circle cx={fitPoint.x} cy={fitPoint.y} r="3" fill="#f97316" />
                  {/* Data point */}
                  <circle cx={dataPoint.x} cy={dataPoint.y} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                </g>
              );
            })}

            {/* Legend */}
            <g transform="translate(240, 60)">
              <rect width="100" height="60" fill="white" fillOpacity="0.95" rx="5" stroke="#e2e8f0" />
              <circle cx="15" cy="15" r="4" fill="#3b82f6" />
              <text x="25" y="18" fontSize="10" fill="#64748b">数据点</text>
              <line x1="10" y1="32" x2="30" y2="32" stroke="#f97316" strokeWidth="2" />
              <text x="35" y="35" fontSize="10" fill="#64748b">拟合线</text>
              <line x1="10" y1="48" x2="30" y2="48" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
              <text x="35" y="51" fontSize="10" fill="#64748b">残差</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 投影视角</strong>：最小二乘解 x̂ 使得 Ax̂ 是 b 在 A 列空间上的投影。
        残差 e = b - Ax̂ 垂直于列空间，这就是为什么误差平方和最小。
      </div>
    </div>
  );
}
