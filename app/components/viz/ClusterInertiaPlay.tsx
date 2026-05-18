'use client';
import { useState } from 'react';

export default function ClusterInertiaPlay() {
  const [k, setK] = useState(2);

  // Sample 2D data with natural clusters
  const allPoints = [
    // Cluster 1 (top-left)
    { x: 1.5, y: 4, cluster: 0 },
    { x: 2, y: 4.5, cluster: 0 },
    { x: 1.8, y: 3.8, cluster: 0 },
    { x: 2.2, y: 4.2, cluster: 0 },
    // Cluster 2 (bottom-right)
    { x: 4, y: 1.5, cluster: 1 },
    { x: 4.5, y: 2, cluster: 1 },
    { x: 4.2, y: 1.8, cluster: 1 },
    { x: 3.8, y: 2.2, cluster: 1 },
    // Cluster 3 (middle)
    { x: 3, y: 3, cluster: 2 },
    { x: 3.2, y: 3.2, cluster: 2 },
    { x: 2.8, y: 2.8, cluster: 2 },
    { x: 3.1, y: 2.9, cluster: 2 },
  ];

  // Assign clusters based on k
  const assignClusters = () => {
    if (k === 1) {
      return allPoints.map(p => ({ ...p, cluster: 0 }));
    } else if (k === 2) {
      return allPoints.map(p => {
        if (p.x < 2.5 && p.y > 3) return { ...p, cluster: 0 };
        return { ...p, cluster: 1 };
      });
    } else {
      return allPoints;
    }
  };

  const points = assignClusters();

  // Calculate centroids
  const calculateCentroids = () => {
    const centroids = [];
    for (let c = 0; c < k; c++) {
      const clusterPoints = points.filter(p => p.cluster === c);
      if (clusterPoints.length > 0) {
        const cx = clusterPoints.reduce((s, p) => s + p.x, 0) / clusterPoints.length;
        const cy = clusterPoints.reduce((s, p) => s + p.y, 0) / clusterPoints.length;
        centroids.push({ x: cx, y: cy });
      }
    }
    return centroids;
  };

  const centroids = calculateCentroids();

  // Calculate inertia (within-cluster sum of squares)
  const calculateInertia = () => {
    let inertia = 0;
    for (let c = 0; c < k; c++) {
      const clusterPoints = points.filter(p => p.cluster === c);
      const centroid = centroids[c];
      if (centroid) {
        inertia += clusterPoints.reduce((s, p) => 
          s + (p.x - centroid.x) ** 2 + (p.y - centroid.y) ** 2, 0);
      }
    }
    return inertia;
  };

  const inertia = calculateInertia();

  const clusterColors = ['#3b82f6', '#10b981', '#f59e0b'];
  
  const scale = 50;

  const toScreen = (x: number, y: number) => ({
    x: 30 + x * scale,
    y: 280 - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 簇惯性与质心</h3>
        <p className="text-sm text-slate-500">Inertia = Σᵢ ‖xᵢ - μ_cluster‖² — 簇内紧密度</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">聚类数 K = {k}</div>
            <input type="range" min="1" max="3" step="1" value={k}
              onChange={(e) => setK(parseInt(e.target.value))}
              className="w-full accent-sky-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>1</span>
              <span>2</span>
              <span>3</span>
            </div>
          </div>

          <div className="bg-sky-100 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs text-sky-600">簇惯性 (Inertia)</div>
                <div className="text-2xl font-bold text-sky-700">{inertia.toFixed(2)}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500">K = {k}</div>
                <div className="text-sm text-slate-600">
                  {k === 1 && '全部数据一个簇'}
                  {k === 2 && '分成两个簇'}
                  {k === 3 && '自然的三个簇'}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">各簇质心</div>
            <div className="space-y-1">
              {centroids.map((c, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: clusterColors[i] }}></div>
                  <span>簇 {i + 1}: ({c.x.toFixed(2)}, {c.y.toFixed(2)})</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">惯性的意义</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 惯性 = 各点到所属质心的距离平方和</div>
              <div>• K 增大 → 惯性减小</div>
              <div>• K = n 时惯性 = 0（每点一个簇）</div>
              <div>• 用肘部法则选择最优 K</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">肘部法则</div>
            <div className="flex items-end gap-2 h-16">
              <div className="flex-1 bg-sky-400 rounded-t" style={{ height: `${100}%` }}>
                <div className="text-xs text-white text-center pt-1">K=1</div>
              </div>
              <div className="flex-1 bg-sky-400 rounded-t" style={{ height: `${40}%` }}>
                <div className="text-xs text-white text-center pt-1">K=2</div>
              </div>
              <div className="flex-1 bg-sky-400 rounded-t" style={{ height: `${15}%` }}>
                <div className="text-xs text-white text-center pt-1">K=3</div>
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-1">
              在"肘部"处惯性下降变缓
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCI" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCI)" />

            {/* Axes */}
            <line x1="30" y1="280" x2="280" y2="280" stroke="#94a3b8" strokeWidth="1" />
            <line x1="30" y1="280" x2="30" y2="30" stroke="#94a3b8" strokeWidth="1" />

            {/* Lines from points to centroids */}
            {points.map((p, i) => {
              const centroid = centroids[p.cluster];
              if (!centroid) return null;
              return (
                <line key={`line-${i}`}
                  x1={toScreen(p.x, p.y).x}
                  y1={toScreen(p.x, p.y).y}
                  x2={toScreen(centroid.x, centroid.y).x}
                  y2={toScreen(centroid.x, centroid.y).y}
                  stroke={clusterColors[p.cluster]}
                  strokeWidth="1"
                  strokeDasharray="3 2"
                  opacity="0.5" />
              );
            })}

            {/* Data points */}
            {points.map((p, i) => (
              <circle key={i}
                cx={toScreen(p.x, p.y).x}
                cy={toScreen(p.x, p.y).y}
                r="6"
                fill={clusterColors[p.cluster]}
                stroke="white"
                strokeWidth="2" />
            ))}

            {/* Centroids */}
            {centroids.map((c, i) => (
              <g key={`centroid-${i}`}>
                <circle cx={toScreen(c.x, c.y).x} cy={toScreen(c.x, c.y).y}
                  r="10" fill={clusterColors[i]} stroke="white" strokeWidth="3" />
                <text x={toScreen(c.x, c.y).x} y={toScreen(c.x, c.y).y + 4}
                  fontSize="10" fill="white" textAnchor="middle" fontWeight="bold">μ</text>
              </g>
            ))}

            <text x="270" y="295" fontSize="10" fill="#64748b">X</text>
            <text x="15" y="40" fontSize="10" fill="#64748b">Y</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            虚线长度的平方和 = 惯性
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>K-Means 目标</strong>：最小化惯性，即找到使簇内距离平方和最小的质心位置。
      </div>
    </div>
  );
}
