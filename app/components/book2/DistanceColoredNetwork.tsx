'use client';

import React, { useState, useMemo } from 'react';

type ShapeType = 'square' | 'circle';

export default function DistanceColoredNetwork() {
  const [shapeType, setShapeType] = useState<ShapeType>('square');
  const [numPoints, setNumPoints] = useState(30);

  const { points, lines } = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    
    if (shapeType === 'square') {
      // 单位正方形内随机点 + 4个角点
      for (let i = 0; i < numPoints; i++) {
        pts.push({
          x: Math.random(),
          y: Math.random()
        });
      }
      pts.push({ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 });
    } else {
      // 单位圆盘内随机点
      for (let i = 0; i < numPoints; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const r = Math.sqrt(Math.random());
        pts.push({
          x: 0.5 + 0.5 * r * Math.cos(angle),
          y: 0.5 + 0.5 * r * Math.sin(angle)
        });
      }
    }

    // 计算所有点对的距离
    const lns: { x1: number; y1: number; x2: number; y2: number; distance: number }[] = [];
    let maxDist = 0;
    
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        maxDist = Math.max(maxDist, dist);
        
        lns.push({
          x1: pts[i].x,
          y1: pts[i].y,
          x2: pts[j].x,
          y2: pts[j].y,
          distance: dist
        });
      }
    }

    // 归一化距离
    const maxPossibleDist = shapeType === 'square' ? Math.sqrt(2) : 1;
    lns.forEach(line => {
      line.distance = line.distance / maxPossibleDist;
    });

    return { points: pts, lines: lns };
  }, [shapeType, numPoints]);

  const getLineColor = (normalizedDistance: number) => {
    // RdYlBu colormap: 蓝(近) -> 黄 -> 红(远)
    if (normalizedDistance < 0.5) {
      const t = normalizedDistance * 2;
      const r = Math.floor(69 + t * (255 - 69));
      const g = Math.floor(117 + t * (255 - 117));
      const b = Math.floor(180 + t * (0 - 180));
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      const t = (normalizedDistance - 0.5) * 2;
      const r = Math.floor(255 + t * (215 - 255));
      const g = Math.floor(255 + t * (48 - 255));
      const b = Math.floor(0 + t * (39 - 0));
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎨 根据距离渲染连线</h3>
        <p className="text-slate-600 text-sm">
          用颜色编码两点间的欧氏距离：蓝色(近) → 黄色(中) → 红色(远)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">形状区域</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShapeType('square')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  shapeType === 'square'
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                正方形
              </button>
              <button
                onClick={() => setShapeType('circle')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  shapeType === 'circle'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                圆盘
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              点数量: {numPoints}
            </label>
            <input
              type="range"
              min="10"
              max="50"
              value={numPoints}
              onChange={(e) => setNumPoints(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="p-3 bg-blue-50 rounded">
            <p className="text-xs text-blue-800">
              <strong>统计信息</strong><br/>
              总点数: {points.length}<br/>
              总连线数: {lines.length}<br/>
              连线密度: {(lines.length / (points.length * (points.length - 1) / 2) * 100).toFixed(0)}%
            </p>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-pink-50 to-fuchsia-50 rounded-lg">
          <h4 className="text-sm font-semibold text-pink-900 mb-2">颜色编码规则</h4>
          <div className="text-xs text-pink-700 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-3 rounded" style={{background: getLineColor(0)}}></div>
              <span>近距离 (d ≈ 0)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-3 rounded" style={{background: getLineColor(0.5)}}></div>
              <span>中等距离 (d ≈ 0.5)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-3 rounded" style={{background: getLineColor(1)}}></div>
              <span>远距离 (d ≈ 1)</span>
            </div>
            <p className="text-xs mt-2">
              距离归一化到[0,1]，正方形最大距离√2，圆盘最大距离1。
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 背景边界 */}
          {shapeType === 'square' ? (
            <rect x="0" y="0" width="400" height="400" fill="none" stroke="#ddd" strokeWidth="1" />
          ) : (
            <circle cx="200" cy="200" r="200" fill="none" stroke="#ddd" strokeWidth="1" />
          )}

          {/* 连线（先绘制，在底层） */}
          {lines.map((line, idx) => (
            <line
              key={`line-${idx}`}
              x1={line.x1 * 400}
              y1={line.y1 * 400}
              x2={line.x2 * 400}
              y2={line.y2 * 400}
              stroke={getLineColor(line.distance)}
              strokeWidth="0.5"
              opacity="0.3"
            />
          ))}

          {/* 点（后绘制，在顶层） */}
          {points.map((point, idx) => (
            <circle
              key={`point-${idx}`}
              cx={point.x * 400}
              cy={point.y * 400}
              r="2"
              fill="#1e293b"
            />
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔍 视觉模式</h4>
          <p className="text-sm text-blue-800">
            近距离点对（蓝色连线）形成密集区域，
            远距离点对（红色连线）跨越整个空间。
            颜色分布揭示点的聚类结构。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">📊 应用场景</h4>
          <p className="text-sm text-cyan-800">
            网络可视化、社交网络分析、
            相似度矩阵可视化、聚类结果展示。
            直观展示关系强度。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
          <h4 className="font-semibold text-teal-900 mb-2">⚡ 复杂度</h4>
          <p className="text-sm text-teal-800">
            n个点产生C(n,2) = n(n-1)/2条连线。
            30个点产生435条连线。
            连线数随点数二次增长。
          </p>
        </div>
      </div>
    </div>
  );
}
