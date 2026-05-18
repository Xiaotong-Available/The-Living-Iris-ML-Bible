'use client';

import React, { useState } from 'react';

export default function ConvexHullVisualizer() {
  const [pointCount, setPointCount] = useState(20);
  const [showHull, setShowHull] = useState(true);
  
  // 生成随机点
  const generatePoints = (count: number) => {
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i < count; i++) {
      points.push({
        x: Math.random() * 8 + 1,
        y: Math.random() * 8 + 1
      });
    }
    return points;
  };

  const [points] = useState(() => generatePoints(pointCount));

  // 计算凸包（Graham扫描算法）
  const computeConvexHull = (pts: { x: number; y: number }[]) => {
    if (pts.length < 3) return pts;

    // 找到最下方的点
    let lowest = pts[0];
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].y < lowest.y || (pts[i].y === lowest.y && pts[i].x < lowest.x)) {
        lowest = pts[i];
      }
    }

    // 按极角排序
    const sorted = [...pts].sort((a, b) => {
      if (a === lowest) return -1;
      if (b === lowest) return 1;
      const angle1 = Math.atan2(a.y - lowest.y, a.x - lowest.x);
      const angle2 = Math.atan2(b.y - lowest.y, b.x - lowest.x);
      return angle1 - angle2;
    });

    // Graham扫描
    const hull: { x: number; y: number }[] = [sorted[0], sorted[1]];
    
    for (let i = 2; i < sorted.length; i++) {
      while (hull.length >= 2) {
        const p2 = hull[hull.length - 1];
        const p1 = hull[hull.length - 2];
        const cross = (p2.x - p1.x) * (sorted[i].y - p1.y) - (p2.y - p1.y) * (sorted[i].x - p1.x);
        if (cross <= 0) {
          hull.pop();
        } else {
          break;
        }
      }
      hull.push(sorted[i]);
    }

    return hull;
  };

  const hull = computeConvexHull(points);

  const toSVG = (point: { x: number; y: number }) => ({
    x: (point.x / 10) * 400 + 50,
    y: 450 - (point.y / 10) * 400
  });

  return (
    <div className="w-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-green-800 mb-2">
          7.3 散点包络线：ConvexHull凸包可视化
        </h3>
        <p className="text-sm text-green-600">计算并显示散点集合的凸包边界</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              点数：{pointCount}
            </label>
            <input
              type="range"
              min="5"
              max="50"
              value={pointCount}
              onChange={(e) => setPointCount(Number(e.target.value))}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>5</span>
              <span>50</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showHull}
                onChange={(e) => setShowHull(e.target.checked)}
                className="w-4 h-4 text-green-600"
              />
              <span className="text-sm font-semibold text-slate-700">显示凸包</span>
            </label>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              🔄 重新生成
            </button>
          </div>
        </div>
      </div>

      {/* 散点图和凸包 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="500" viewBox="0 0 500 500" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="50" y1="450" x2="450" y2="450" stroke="#94a3b8" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="450" stroke="#94a3b8" strokeWidth="2" />
          
          {/* 刻度 */}
          {[0, 2, 4, 6, 8, 10].map((val) => (
            <g key={`x-${val}`}>
              <line x1={50 + (val / 10) * 400} y1="450" x2={50 + (val / 10) * 400} y2="455" stroke="#94a3b8" strokeWidth="1" />
              <text x={50 + (val / 10) * 400} y="470" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
            </g>
          ))}
          {[0, 2, 4, 6, 8, 10].map((val) => (
            <g key={`y-${val}`}>
              <line x1="45" y1={450 - (val / 10) * 400} x2="50" y2={450 - (val / 10) * 400} stroke="#94a3b8" strokeWidth="1" />
              <text x="35" y={450 - (val / 10) * 400 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
            </g>
          ))}

          {/* 凸包多边形 */}
          {showHull && hull.length >= 3 && (
            <>
              {/* 填充 */}
              <polygon
                points={hull.map(p => {
                  const svg = toSVG(p);
                  return `${svg.x},${svg.y}`;
                }).join(' ')}
                fill="#10b981"
                opacity="0.1"
              />
              {/* 边界线 */}
              <polyline
                points={hull.map(p => {
                  const svg = toSVG(p);
                  return `${svg.x},${svg.y}`;
                }).join(' ') + ',' + (() => {
                  const svg = toSVG(hull[0]);
                  return `${svg.x},${svg.y}`;
                })()}
                stroke="#10b981"
                strokeWidth="3"
                fill="none"
                strokeLinejoin="round"
              />
            </>
          )}

          {/* 散点 */}
          {points.map((point, idx) => {
            const svgPoint = toSVG(point);
            const isHullVertex = hull.some(h => h.x === point.x && h.y === point.y);
            return (
              <circle
                key={idx}
                cx={svgPoint.x}
                cy={svgPoint.y}
                r={isHullVertex ? 6 : 4}
                fill={isHullVertex ? '#ef4444' : '#3b82f6'}
                opacity="0.8"
                stroke={isHullVertex ? '#dc2626' : 'none'}
                strokeWidth={isHullVertex ? 2 : 0}
                className="transition-all"
              >
                <title>{`(${point.x.toFixed(2)}, ${point.y.toFixed(2)})${isHullVertex ? '\n凸包顶点' : ''}`}</title>
              </circle>
            );
          })}

          {/* 图例 */}
          <g transform="translate(350, 70)">
            <rect x="0" y="0" width="130" height="80" fill="white" stroke="#e2e8f0" strokeWidth="1" rx="4" />
            <circle cx="15" cy="25" r="4" fill="#3b82f6" opacity="0.8" />
            <text x="25" y="29" className="text-xs fill-slate-700">内部点</text>
            <circle cx="15" cy="50" r="6" fill="#ef4444" opacity="0.8" stroke="#dc2626" strokeWidth="2" />
            <text x="25" y="54" className="text-xs fill-slate-700">凸包顶点</text>
          </g>
        </svg>
      </div>

      {/* 统计信息 */}
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
          <div className="text-sm text-blue-600 mb-1">总点数</div>
          <div className="text-2xl font-bold text-blue-700">{points.length}</div>
        </div>
        <div className="bg-white rounded-lg p-4 border-2 border-red-200">
          <div className="text-sm text-red-600 mb-1">凸包顶点数</div>
          <div className="text-2xl font-bold text-red-700">{hull.length}</div>
        </div>
        <div className="bg-white rounded-lg p-4 border-2 border-green-200">
          <div className="text-sm text-green-600 mb-1">内部点数</div>
          <div className="text-2xl font-bold text-green-700">{points.length - hull.length}</div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码（使用scipy）：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`from scipy.spatial import ConvexHull
import numpy as np
import matplotlib.pyplot as plt

# 生成随机点
points = np.random.rand(${pointCount}, 2) * 8 + 1

# 计算凸包
hull = ConvexHull(points)

# 绘制散点和凸包
plt.scatter(points[:, 0], points[:, 1], c='blue', alpha=0.6)
for simplex in hull.simplices:
    plt.plot(points[simplex, 0], points[simplex, 1], 'g-', lw=2)
plt.scatter(points[hull.vertices, 0], points[hull.vertices, 1], 
            c='red', s=100, marker='o')
plt.title('Convex Hull')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3">
        <div className="text-sm text-green-800">
          <strong>💡 凸包（Convex Hull）：</strong><br/>
          • 包含所有点的最小凸多边形<br/>
          • 红色点是凸包的顶点（在边界上）<br/>
          • 蓝色点是内部点（被凸包包围）<br/>
          • 使用Graham扫描算法计算，时间复杂度O(n log n)
        </div>
      </div>
    </div>
  );
}
