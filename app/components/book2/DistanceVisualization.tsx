'use client';

import React, { useState, useMemo } from 'react';

type ConnectionMode = 'origin' | 'centroid' | 'cluster-centroid' | 'all-pairs' | 
  'horizontal' | 'vertical' | 'projection-y' | 'projection-x' | 'orthogonal';

export default function DistanceVisualization() {
  const [connectionMode, setConnectionMode] = useState<ConnectionMode>('origin');
  
  // 生成模拟数据（类似鸢尾花数据分布）
  const data = useMemo(() => {
    const points: { x: number; y: number; cluster: number }[] = [];
    // 3个簇
    const clusters = [
      { cx: 5, cy: 3.5, n: 20 },
      { cx: 6, cy: 2.8, n: 20 },
      { cx: 6.5, cy: 3, n: 20 }
    ];
    
    clusters.forEach((cluster, clusterIdx) => {
      for (let i = 0; i < cluster.n; i++) {
        points.push({
          x: cluster.cx + (Math.random() - 0.5) * 1.5,
          y: cluster.cy + (Math.random() - 0.5) * 0.8,
          cluster: clusterIdx
        });
      }
    });
    return points;
  }, []);

  const { lines, referencePoints } = useMemo(() => {
    const scale = 50;
    const offsetX = 0;
    const offsetY = 300;
    
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    const refs: { x: number; y: number; label?: string }[] = [];

    const centroid = {
      x: data.reduce((sum, p) => sum + p.x, 0) / data.length,
      y: data.reduce((sum, p) => sum + p.y, 0) / data.length
    };

    if (connectionMode === 'origin') {
      data.forEach(p => {
        lines.push({
          x1: offsetX,
          y1: offsetY,
          x2: p.x * scale + offsetX,
          y2: offsetY - p.y * scale
        });
      });
      refs.push({ x: offsetX, y: offsetY, label: 'O' });
    } else if (connectionMode === 'centroid') {
      data.forEach(p => {
        lines.push({
          x1: centroid.x * scale + offsetX,
          y1: offsetY - centroid.y * scale,
          x2: p.x * scale + offsetX,
          y2: offsetY - p.y * scale
        });
      });
      refs.push({ x: centroid.x * scale + offsetX, y: offsetY - centroid.y * scale, label: 'μ' });
    } else if (connectionMode === 'cluster-centroid') {
      const clusterCentroids = [0, 1, 2].map(c => {
        const clusterPoints = data.filter(p => p.cluster === c);
        return {
          x: clusterPoints.reduce((sum, p) => sum + p.x, 0) / clusterPoints.length,
          y: clusterPoints.reduce((sum, p) => sum + p.y, 0) / clusterPoints.length,
          cluster: c
        };
      });
      
      data.forEach(p => {
        const centroid = clusterCentroids[p.cluster];
        lines.push({
          x1: centroid.x * scale + offsetX,
          y1: offsetY - centroid.y * scale,
          x2: p.x * scale + offsetX,
          y2: offsetY - p.y * scale
        });
      });
      
      clusterCentroids.forEach(c => {
        refs.push({ x: c.x * scale + offsetX, y: offsetY - c.y * scale });
      });
    } else if (connectionMode === 'all-pairs') {
      for (let i = 0; i < data.length; i++) {
        for (let j = i + 1; j < data.length; j++) {
          lines.push({
            x1: data[i].x * scale + offsetX,
            y1: offsetY - data[i].y * scale,
            x2: data[j].x * scale + offsetX,
            y2: offsetY - data[j].y * scale
          });
        }
      }
    } else if (connectionMode === 'horizontal') {
      data.forEach(p => {
        lines.push({
          x1: p.x * scale + offsetX,
          y1: offsetY,
          x2: p.x * scale + offsetX,
          y2: offsetY - p.y * scale
        });
        refs.push({ x: p.x * scale + offsetX, y: offsetY });
      });
    } else if (connectionMode === 'vertical') {
      data.forEach(p => {
        lines.push({
          x1: offsetX,
          y1: offsetY - p.y * scale,
          x2: p.x * scale + offsetX,
          y2: offsetY - p.y * scale
        });
        refs.push({ x: offsetX, y: offsetY - p.y * scale });
      });
    } else if (connectionMode === 'projection-y') {
      const slope = 0.3;
      const intercept = 1;
      data.forEach(p => {
        const projY = slope * p.x + intercept;
        lines.push({
          x1: p.x * scale + offsetX,
          y1: offsetY - projY * scale,
          x2: p.x * scale + offsetX,
          y2: offsetY - p.y * scale
        });
        refs.push({ x: p.x * scale + offsetX, y: offsetY - projY * scale });
      });
    } else if (connectionMode === 'projection-x') {
      const slope = 2;
      const intercept = 1;
      data.forEach(p => {
        const projX = (p.y - intercept) / slope;
        lines.push({
          x1: projX * scale + offsetX,
          y1: offsetY - p.y * scale,
          x2: p.x * scale + offsetX,
          y2: offsetY - p.y * scale
        });
        refs.push({ x: projX * scale + offsetX, y: offsetY - p.y * scale });
      });
    } else if (connectionMode === 'orthogonal') {
      const theta = 15 * Math.PI / 180;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);
      data.forEach(p => {
        const proj = p.x * cos + p.y * sin;
        const projX = proj * cos;
        const projY = proj * sin;
        lines.push({
          x1: projX * scale + offsetX,
          y1: offsetY - projY * scale,
          x2: p.x * scale + offsetX,
          y2: offsetY - p.y * scale
        });
        refs.push({ x: projX * scale + offsetX, y: offsetY - projY * scale });
      });
    }

    return { lines, referencePoints: refs };
  }, [data, connectionMode]);

  const clusterColors = ['#1f77b4', '#ff7f0e', '#2ca02c'];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📏 平面两点连线</h3>
        <p className="text-slate-600 text-sm">
          通过连线可视化数据点之间的关系、距离和投影
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">连线模式</label>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => setConnectionMode('origin')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'origin' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                原点
              </button>
              <button onClick={() => setConnectionMode('centroid')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'centroid' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>
                质心
              </button>
              <button onClick={() => setConnectionMode('cluster-centroid')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'cluster-centroid' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                簇质心
              </button>
              <button onClick={() => setConnectionMode('all-pairs')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'all-pairs' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>
                两两连线
              </button>
              <button onClick={() => setConnectionMode('horizontal')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'horizontal' ? 'bg-cyan-500 text-white' : 'bg-cyan-100 text-cyan-700'}`}>
                水平
              </button>
              <button onClick={() => setConnectionMode('vertical')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'vertical' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                竖直
              </button>
              <button onClick={() => setConnectionMode('projection-y')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'projection-y' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>
                沿y投影
              </button>
              <button onClick={() => setConnectionMode('projection-x')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'projection-x' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'}`}>
                沿x投影
              </button>
              <button onClick={() => setConnectionMode('orthogonal')} className={`px-2 py-1.5 rounded text-xs ${connectionMode === 'orthogonal' ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-700'}`}>
                正交投影
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">当前模式说明</h4>
          <div className="text-xs text-blue-700">
            {connectionMode === 'origin' && <p>所有点与原点(0,0)连线，展示径向距离</p>}
            {connectionMode === 'centroid' && <p>所有点与数据质心连线，展示偏离中心的距离</p>}
            {connectionMode === 'cluster-centroid' && <p>每个点与所属簇的质心连线，展示簇内距离</p>}
            {connectionMode === 'all-pairs' && <p>任意两点之间连线，形成完全图，C(n,2)条边</p>}
            {connectionMode === 'horizontal' && <p>垂直投影到x轴，展示x坐标差异</p>}
            {connectionMode === 'vertical' && <p>水平投影到y轴，展示y坐标差异</p>}
            {connectionMode === 'projection-y' && <p>沿y方向朝直线y=0.3x+1投影</p>}
            {connectionMode === 'projection-x' && <p>沿x方向朝直线y=2x+1投影</p>}
            {connectionMode === 'orthogonal' && <p>正交投影到过原点θ=15°的直线</p>}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="300" viewBox="0 0 400 300" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="0" y1="300" x2="400" y2="300" stroke="#333" strokeWidth="1" />
          <line x1="0" y1="0" x2="0" y2="300" stroke="#333" strokeWidth="1" />
          
          {/* 连线 */}
          {lines.map((line, idx) => (
            <line
              key={`line-${idx}`}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#ccc"
              strokeWidth="0.5"
              opacity="0.6"
            />
          ))}
          
          {/* 参考点 */}
          {referencePoints.map((ref, idx) => (
            <g key={`ref-${idx}`}>
              <circle cx={ref.x} cy={ref.y} r="2" fill="#dc2626" />
              {ref.label && (
                <text x={ref.x + 5} y={ref.y - 5} fontSize="10" fill="#dc2626" fontWeight="bold">
                  {ref.label}
                </text>
              )}
            </g>
          ))}
          
          {/* 数据点 */}
          {data.map((p, idx) => {
            const scale = 50;
            return (
              <circle
                key={`point-${idx}`}
                cx={p.x * scale}
                cy={300 - p.y * scale}
                r="3"
                fill={clusterColors[p.cluster]}
                opacity="0.7"
              />
            );
          })}
        </svg>
      </div>

      <div className="text-xs text-center text-slate-500 mb-4">
        共{data.length}个数据点 | {lines.length}条连线
      </div>
    </div>
  );
}
