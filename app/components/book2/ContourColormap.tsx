'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const ContourColormap = () => {
  const [colormap, setColormap] = useState('RdYlBu_r');
  const [filled, setFilled] = useState(true);

  const colormaps = ['RdYlBu_r', 'Blues_r', 'rainbow', 'viridis'];

  const generateContourData = () => {
    const res = 100;
    const data = [];
    for (let i = 0; i < res; i++) {
      const x = -3 + (6 * i) / (res - 1);
      for (let j = 0; j < res; j++) {
        const y = -3 + (6 * j) / (res - 1);
        const z = 3 * Math.pow(1 - x, 2) * Math.exp(-(x * x) - Math.pow(y + 1, 2))
          - 10 * (x / 5 - Math.pow(x, 3) - Math.pow(y, 5)) * Math.exp(-x * x - y * y)
          - (1 / 3) * Math.exp(-Math.pow(x + 1, 2) - y * y);
        data.push({ x, y, z });
      }
    }
    return data;
  };

  const data = generateContourData();
  const zMin = Math.min(...data.map(d => d.z));
  const zMax = Math.max(...data.map(d => d.z));

  const getColor = (z: number) => {
    const normalized = (z - zMin) / (zMax - zMin);
    const maps: Record<string, string[]> = {
      'RdYlBu_r': ['#313695', '#74add1', '#ffffbf', '#fdae61', '#a50026'],
      'Blues_r': ['#08306b', '#2171b5', '#6baed6', '#c6dbef', '#f7fbff'],
      'rainbow': ['#9400d3', '#0000ff', '#00ff00', '#ffff00', '#ff7f00', '#ff0000'],
      'viridis': ['#440154', '#31688e', '#35b779', '#fde724'],
    };
    const colors = maps[colormap];
    const idx = Math.floor(normalized * (colors.length - 1));
    return colors[Math.max(0, Math.min(idx, colors.length - 1))];
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>6.3 等高线色谱（Contour Colormap）</CardTitle>
        <p className="text-sm text-slate-600">使用色谱绘制填充/非填充等高线</p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          <svg width={400} height={400} className="border border-slate-200 rounded-lg bg-white">
            {data.map((point, i) => {
              const x = ((point.x + 3) / 6) * 380 + 10;
              const y = 390 - ((point.y + 3) / 6) * 380;
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width={4}
                  height={4}
                  fill={filled ? getColor(point.z) : 'none'}
                  stroke={!filled ? getColor(point.z) : 'none'}
                  strokeWidth={0.5}
                />
              );
            })}
          </svg>

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-sm mb-2">色谱选择</h4>
              <div className="grid grid-cols-2 gap-2">
                {colormaps.map(cm => (
                  <button
                    key={cm}
                    onClick={() => setColormap(cm)}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      colormap === cm ? 'bg-purple-500 text-white' : 'bg-slate-100'
                    }`}
                  >
                    {cm}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setFilled(!filled)}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              {filled ? '非填充模式' : '填充模式'}
            </button>

            <div className="p-4 bg-green-50 rounded-lg text-sm">
              <h4 className="font-semibold text-green-900 mb-2">💡 使用场景</h4>
              <ul className="space-y-1 text-green-800 text-xs">
                <li>• <strong>填充等高线</strong>：contourf()，适合展示连续变化</li>
                <li>• <strong>非填充等高线</strong>：contour()，适合叠加到其他图上</li>
                <li>• 气象图、地形图、热力图常用此方式</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContourColormap;
