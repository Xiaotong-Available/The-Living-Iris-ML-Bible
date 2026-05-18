'use client';
import { useState } from 'react';

export default function MeanCentroidPlay() {
  const [showCentroid, setShowCentroid] = useState(true);
  const [showProjection, setShowProjection] = useState(false);

  // Sample 2D data points
  const points = [
    { x: 2, y: 3 },
    { x: 3, y: 4 },
    { x: 4, y: 3.5 },
    { x: 2.5, y: 2.5 },
    { x: 3.5, y: 3 },
  ];

  // Calculate mean (centroid)
  const n = points.length;
  const mean = {
    x: points.reduce((s, p) => s + p.x, 0) / n,
    y: points.reduce((s, p) => s + p.y, 0) / n
  };

  const scale = 50;
  const cx = 150, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + (x - 3) * scale,
    y: cy - (y - 3) * scale
  });

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 均值与质心</h3>
        <p className="text-sm text-slate-500">μ = (1/n) Σᵢ x⁽ⁱ⁾ — 数据的"重心"</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">可视化选项</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showCentroid} onChange={(e) => setShowCentroid(e.target.checked)}
                  className="accent-blue-500" />
                <span className="text-sm">显示质心</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showProjection} onChange={(e) => setShowProjection(e.target.checked)}
                  className="accent-blue-500" />
                <span className="text-sm">显示到质心的连线</span>
              </label>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-700 mb-2">计算过程</div>
            <div className="font-mono text-xs text-slate-600 space-y-1">
              <div>μₓ = ({points.map(p => p.x).join(' + ')}) / {n}</div>
              <div className="text-blue-600 font-bold">   = {mean.x.toFixed(2)}</div>
              <div>μᵧ = ({points.map(p => p.y).join(' + ')}) / {n}</div>
              <div className="text-blue-600 font-bold">   = {mean.y.toFixed(2)}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">质心 μ</div>
              <div className="text-lg font-bold text-blue-600">
                ({mean.x.toFixed(2)}, {mean.y.toFixed(2)})
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">样本数 n</div>
              <div className="text-lg font-bold text-slate-700">{n}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵表示</div>
            <div className="font-mono text-sm text-center bg-slate-50 rounded p-2">
              μ = (1/n) Xᵀ1ₙ
            </div>
            <div className="text-xs text-slate-500 text-center mt-1">
              1ₙ = [1, 1, ..., 1]ᵀ 是全1向量
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">几何意义</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 质心是所有点的"平衡点"</div>
              <div>• 各点到质心的向量之和为零</div>
              <div>• 质心最小化到所有点的距离平方和</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 280" className="w-full">
            <defs>
              <pattern id="gridMC" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="280" fill="url(#gridMC)" />

            {/* Axes */}
            <line x1="50" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1="50" y1="30" x2="50" y2="250" stroke="#94a3b8" strokeWidth="1" />

            {/* Lines to centroid */}
            {showProjection && showCentroid && points.map((p, i) => (
              <line key={`line-${i}`}
                x1={toScreen(p.x, p.y).x} y1={toScreen(p.x, p.y).y}
                x2={toScreen(mean.x, mean.y).x} y2={toScreen(mean.x, mean.y).y}
                stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />
            ))}

            {/* Data points */}
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                  r="8" fill="#3b82f6" stroke="white" strokeWidth="2" />
                <text x={toScreen(p.x, p.y).x + 12} y={toScreen(p.x, p.y).y + 4}
                  fontSize="10" fill="#64748b">x⁽{i+1}⁾</text>
              </g>
            ))}

            {/* Centroid */}
            {showCentroid && (
              <g>
                <circle cx={toScreen(mean.x, mean.y).x} cy={toScreen(mean.x, mean.y).y}
                  r="10" fill="#ef4444" stroke="white" strokeWidth="3" />
                <text x={toScreen(mean.x, mean.y).x + 15} y={toScreen(mean.x, mean.y).y + 4}
                  fontSize="12" fill="#ef4444" fontWeight="600">μ</text>
              </g>
            )}

            {/* Axis labels */}
            <text x="270" y={cy + 20} fontSize="12" fill="#64748b">x₁</text>
            <text x="35" y="40" fontSize="12" fill="#64748b">x₂</text>
          </svg>
          <div className="flex justify-center gap-4 mt-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-slate-500">数据点</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-slate-500">质心</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用</strong>：K-Means 聚类中，每个簇的中心就是该簇所有点的质心。
      </div>
    </div>
  );
}
