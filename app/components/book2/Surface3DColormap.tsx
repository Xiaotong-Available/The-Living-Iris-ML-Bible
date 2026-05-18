'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const Surface3DColormap = () => {
  const [colormap, setColormap] = useState('RdYlBu_r');
  const [viewAngle, setViewAngle] = useState({ azim: -135, elev: 30 });
  const [showWireframe, setShowWireframe] = useState(false);

  const colormaps = ['RdYlBu_r', 'RdYlBu', 'viridis', 'plasma', 'coolwarm', 'jet'];

  // 生成peaks函数的数据点
  const generatePeaksData = () => {
    const resolution = 50;
    const data = [];
    for (let i = 0; i < resolution; i++) {
      const x = -3 + (6 * i) / (resolution - 1);
      for (let j = 0; j < resolution; j++) {
        const y = -3 + (6 * j) / (resolution - 1);
        const z = 3 * Math.pow(1 - x, 2) * Math.exp(-(x * x) - Math.pow(y + 1, 2))
          - 10 * (x / 5 - Math.pow(x, 3) - Math.pow(y, 5)) * Math.exp(-x * x - y * y)
          - (1 / 3) * Math.exp(-Math.pow(x + 1, 2) - y * y);
        data.push({ x, y, z });
      }
    }
    return data;
  };

  const data = useMemo(() => generatePeaksData(), []);

  // 简化的3D投影
  const project = (x: number, y: number, z: number) => {
    const azimRad = (viewAngle.azim * Math.PI) / 180;
    const elevRad = (viewAngle.elev * Math.PI) / 180;
    const x1 = x * Math.cos(azimRad) - y * Math.sin(azimRad);
    const y1 = x * Math.sin(azimRad) + y * Math.cos(azimRad);
    const y2 = y1 * Math.cos(elevRad) - z * Math.sin(elevRad);
    return { x: 250 + x1 * 40, y: 250 - y2 * 40 };
  };

  const getColorForZ = (z: number, min: number, max: number) => {
    const normalized = (z - min) / (max - min);
    const colorMaps: Record<string, string[]> = {
      'RdYlBu_r': ['#313695', '#74add1', '#ffffbf', '#fdae61', '#a50026'],
      'RdYlBu': ['#a50026', '#fdae61', '#ffffbf', '#74add1', '#313695'],
      'viridis': ['#440154', '#31688e', '#35b779', '#fde724'],
      'plasma': ['#0d0887', '#b12a90', '#f2844b', '#f0f921'],
      'coolwarm': ['#3b4cc0', '#dddddd', '#b40426'],
      'jet': ['#000080', '#00ffff', '#ffff00', '#ff0000'],
    };
    const colors = colorMaps[colormap] || colorMaps['viridis'];
    const index = Math.min(Math.floor(normalized * colors.length), colors.length - 1);
    return colors[Math.max(0, index)];
  };

  const zMin = Math.min(...data.map(d => d.z));
  const zMax = Math.max(...data.map(d => d.z));

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>6.2 三维曲面色谱（3D Surface Colormap）</CardTitle>
        <p className="text-sm text-slate-600">
          使用色谱为peaks函数的三维曲面着色
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <svg width={500} height={500} className="border border-slate-200 rounded-lg bg-white">
              {data.map((point, i) => {
                const proj = project(point.x, point.y, point.z);
                const color = getColorForZ(point.z, zMin, zMax);
                return (
                  <circle
                    key={i}
                    cx={proj.x}
                    cy={proj.y}
                    r={showWireframe ? 1 : 2}
                    fill={color}
                    stroke={showWireframe ? color : 'none'}
                  />
                );
              })}
            </svg>

            <div className="p-4 bg-blue-50 rounded-lg text-sm">
              <h4 className="font-semibold text-blue-900 mb-2">📐 Peaks 函数</h4>
              <code className="text-xs text-blue-800 block bg-blue-100 p-2 rounded">
                f(x,y) = 3(1-x)²exp(-x²-(y+1)²)<br/>
                - 10(x/5-x³-y⁵)exp(-x²-y²)<br/>
                - (1/3)exp(-(x+1)²-y²)
              </code>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-sm mb-2">色谱选择</h4>
              <div className="grid grid-cols-2 gap-2">
                {colormaps.map(cm => (
                  <button
                    key={cm}
                    onClick={() => setColormap(cm)}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      colormap === cm ? 'bg-blue-500 text-white' : 'bg-slate-100 hover:bg-slate-200'
                    }`}
                  >
                    {cm}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold">Azimuth</span>
                <span className="text-sm">{viewAngle.azim}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                value={viewAngle.azim}
                onChange={(e) => setViewAngle({ ...viewAngle, azim: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold">Elevation</span>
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

            <button
              onClick={() => setShowWireframe(!showWireframe)}
              className="w-full px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg"
            >
              {showWireframe ? '显示曲面' : '显示网格'}
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Surface3DColormap;
