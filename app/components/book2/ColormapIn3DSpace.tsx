'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const ColormapIn3DSpace = () => {
  const [selectedCmap, setSelectedCmap] = useState('RdYlBu');
  const [spaceType, setSpaceType] = useState<'RGB' | 'HSV'>('RGB');
  const [viewAngle, setViewAngle] = useState({ azim: 38, elev: 34 });

  const cmaps = ['RdYlBu', 'viridis', 'Blues', 'rainbow', 'jet', 'hsv'];

  // 生成色谱的颜色点
  const generateColormapPoints = (cmapName: string, count: number = 200) => {
    const colorDefs: Record<string, string[]> = {
      'RdYlBu': ['#a50026', '#d73027', '#f46d43', '#fdae61', '#fee090', '#ffffbf', '#e0f3f8', '#abd9e9', '#74add1', '#4575b4', '#313695'],
      'viridis': ['#440154', '#482475', '#414487', '#2a788e', '#21918c', '#44bf70', '#7ad151', '#fde724'],
      'Blues': ['#f7fbff', '#deebf7', '#9ecae1', '#4292c6', '#08519c', '#08306b'],
      'rainbow': ['#9400d3', '#0000ff', '#00ff00', '#ffff00', '#ff7f00', '#ff0000'],
      'jet': ['#000080', '#0000ff', '#00ffff', '#ffff00', '#ff0000', '#800000'],
      'hsv': ['#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ff0000'],
    };

    const colors = colorDefs[cmapName] || colorDefs['viridis'];
    const points: { r: number; g: number; b: number; color: string }[] = [];

    colors.forEach(color => {
      const r = parseInt(color.slice(1, 3), 16) / 255;
      const g = parseInt(color.slice(3, 5), 16) / 255;
      const b = parseInt(color.slice(5, 7), 16) / 255;
      points.push({ r, g, b, color });
    });

    return points;
  };

  const points = generateColormapPoints(selectedCmap);

  // 3D投影
  const project = (x: number, y: number, z: number, angle: { azim: number; elev: number }) => {
    const azimRad = (angle.azim * Math.PI) / 180;
    const elevRad = (angle.elev * Math.PI) / 180;
    const x1 = x * Math.cos(azimRad) - y * Math.sin(azimRad);
    const y1 = x * Math.sin(azimRad) + y * Math.cos(azimRad);
    const y2 = y1 * Math.cos(elevRad) - z * Math.sin(elevRad);
    return { x: 200 + x1 * 180, y: 200 - y2 * 180 };
  };

  // RGB或HSV转换
  const getCoords = (point: { r: number; g: number; b: number }) => {
    if (spaceType === 'RGB') {
      return { x: point.r, y: point.g, z: point.b };
    } else {
      // 简化的HSV转换
      const max = Math.max(point.r, point.g, point.b);
      const min = Math.min(point.r, point.g, point.b);
      const delta = max - min;
      let h = 0;
      if (delta !== 0) {
        if (max === point.r) h = ((point.g - point.b) / delta) % 6;
        else if (max === point.g) h = (point.b - point.r) / delta + 2;
        else h = (point.r - point.g) / delta + 4;
      }
      h = h * 60 / 360;
      if (h < 0) h += 1;
      const s = max === 0 ? 0 : delta / max;
      const v = max;
      // 柱坐标转直角坐标
      return { x: s * Math.cos(h * 2 * Math.PI), y: s * Math.sin(h * 2 * Math.PI), z: v };
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>6.4 & 6.5 色谱在色彩空间中的位置</CardTitle>
        <p className="text-sm text-slate-600">
          可视化色谱在RGB立方体和HSV圆柱中的轨迹
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <svg width={400} height={400} className="border border-slate-200 rounded-lg bg-white">
              {/* 坐标轴 */}
              <line x1={project(0,0,0,viewAngle).x} y1={project(0,0,0,viewAngle).y}
                    x2={project(1.2,0,0,viewAngle).x} y2={project(1.2,0,0,viewAngle).y}
                    stroke="#ef4444" strokeWidth="2" />
              <line x1={project(0,0,0,viewAngle).x} y1={project(0,0,0,viewAngle).y}
                    x2={project(0,1.2,0,viewAngle).x} y2={project(0,1.2,0,viewAngle).y}
                    stroke="#22c55e" strokeWidth="2" />
              <line x1={project(0,0,0,viewAngle).x} y1={project(0,0,0,viewAngle).y}
                    x2={project(0,0,1.2,viewAngle).x} y2={project(0,0,1.2,viewAngle).y}
                    stroke="#3b82f6" strokeWidth="2" />

              {/* 色谱轨迹 */}
              {points.map((point, i) => {
                const coords = getCoords(point);
                const proj = project(coords.x, coords.y, coords.z, viewAngle);
                return (
                  <circle
                    key={i}
                    cx={proj.x}
                    cy={proj.y}
                    r={3}
                    fill={point.color}
                  />
                );
              })}

              {/* 轴标签 */}
              <text x={project(1.3,0,0,viewAngle).x} y={project(1.3,0,0,viewAngle).y} 
                    fill="#ef4444" fontWeight="bold">
                {spaceType === 'RGB' ? 'R' : 'x'}
              </text>
              <text x={project(0,1.3,0,viewAngle).x} y={project(0,1.3,0,viewAngle).y} 
                    fill="#22c55e" fontWeight="bold">
                {spaceType === 'RGB' ? 'G' : 'y'}
              </text>
              <text x={project(0,0,1.3,viewAngle).x} y={project(0,0,1.3,viewAngle).y} 
                    fill="#3b82f6" fontWeight="bold">
                {spaceType === 'RGB' ? 'B' : 'V'}
              </text>
            </svg>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              <button
                onClick={() => setSpaceType('RGB')}
                className={`flex-1 px-4 py-2 rounded-lg ${
                  spaceType === 'RGB' ? 'bg-red-500 text-white' : 'bg-slate-100'
                }`}
              >
                RGB空间
              </button>
              <button
                onClick={() => setSpaceType('HSV')}
                className={`flex-1 px-4 py-2 rounded-lg ${
                  spaceType === 'HSV' ? 'bg-purple-500 text-white' : 'bg-slate-100'
                }`}
              >
                HSV空间
              </button>
            </div>

            <div>
              <h4 className="font-semibold text-sm mb-2">色谱选择</h4>
              <div className="grid grid-cols-3 gap-2">
                {cmaps.map(cm => (
                  <button
                    key={cm}
                    onClick={() => setSelectedCmap(cm)}
                    className={`px-2 py-2 rounded text-xs ${
                      selectedCmap === cm ? 'bg-blue-500 text-white' : 'bg-slate-100'
                    }`}
                  >
                    {cm}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Azimuth</span>
                <span className="text-sm">{viewAngle.azim}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={viewAngle.azim}
                onChange={(e) => setViewAngle({ ...viewAngle, azim: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Elevation</span>
                <span className="text-sm">{viewAngle.elev}°</span>
              </div>
              <input
                type="range"
                min="-90"
                max="90"
                value={viewAngle.elev}
                onChange={(e) => setViewAngle({ ...viewAngle, elev: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>

            <div className="p-4 bg-indigo-50 rounded-lg text-sm">
              <h4 className="font-semibold text-indigo-900 mb-2">🔍 观察要点</h4>
              <ul className="space-y-1 text-indigo-800 text-xs">
                <li>• <strong>RGB空间</strong>：色谱是立方体内的曲线轨迹</li>
                <li>• <strong>HSV空间</strong>：色谱在圆柱坐标中展示</li>
                <li>• 不同色谱有不同的空间特性和感知均匀性</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ColormapIn3DSpace;
