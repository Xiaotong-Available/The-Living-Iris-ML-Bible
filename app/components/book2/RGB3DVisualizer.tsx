'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const RGB3DVisualizer = () => {
  const [viewMode, setViewMode] = useState<'all' | 'bright' | 'dark' | 'sparse'>('bright');
  const [elevation, setElevation] = useState(34);
  const [azimuth, setAzimuth] = useState(38);
  const [resolution, setResolution] = useState<25 | 51 | 101>(51);

  const generateCubeColors = (res: number) => {
    const colors: [number, number, number][] = [];
    for (let i = 0; i < res; i++) {
      for (let j = 0; j < res; j++) {
        for (let k = 0; k < res; k++) {
          const r = i / (res - 1);
          const g = j / (res - 1);
          const b = k / (res - 1);
          colors.push([r, g, b]);
        }
      }
    }
    return colors;
  };

  const filterColors = (colors: [number, number, number][], mode: string) => {
    if (mode === 'all') return colors;
    if (mode === 'bright') {
      return colors.filter(([r, g, b]) => r === 1 || g === 1 || b === 1);
    }
    if (mode === 'dark') {
      return colors.filter(([r, g, b]) => r === 0 || g === 0 || b === 0);
    }
    return colors;
  };

  const allColors = generateCubeColors(resolution);
  const displayColors = filterColors(allColors, viewMode);

  const width = 450;
  const height = 450;
  const centerX = width / 2;
  const centerY = height / 2;
  const scale = 160;

  const project3D = (x: number, y: number, z: number) => {
    const elevRad = (elevation * Math.PI) / 180;
    const azimRad = (azimuth * Math.PI) / 180;

    const cosElev = Math.cos(elevRad);
    const sinElev = Math.sin(elevRad);
    const cosAzim = Math.cos(azimRad);
    const sinAzim = Math.sin(azimRad);

    const x1 = x * cosAzim - y * sinAzim;
    const y1 = x * sinAzim + y * cosAzim;
    const z1 = z;

    const x2 = x1;
    const y2 = y1 * cosElev - z1 * sinElev;

    return {
      x: centerX + x2 * scale,
      y: centerY - y2 * scale,
      depth: y1 * sinElev + z1 * cosElev,
    };
  };

  const projectedPoints = displayColors
    .map((color) => ({
      color,
      ...project3D(color[0], color[1], color[2]),
    }))
    .sort((a, b) => a.depth - b.depth);

  const rgbToHex = (r: number, g: number, b: number) => {
    const toHex = (n: number) => {
      const hex = Math.round(n * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  const cornerLines = [
    [[1, 1, 1], [1, 1, 0]],
    [[1, 1, 1], [1, 0, 1]],
    [[1, 1, 1], [0, 1, 1]],
  ];

  const modes = [
    { id: 'bright', name: '鲜亮三面', desc: '至少有一个通道为1', count: 3 * resolution * resolution - 3 * resolution + 1 },
    { id: 'dark', name: '暗淡三面', desc: '至少有一个通道为0', count: 3 * resolution * resolution - 3 * resolution + 1 },
    { id: 'sparse', name: '稀疏采样', desc: '完整立方体散点', count: resolution ** 3 },
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>5.2 RGB三维散点图</CardTitle>
        <p className="text-sm text-slate-600">
          在三维空间中展示RGB色彩立方体的结构
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
              <defs>
                <marker
                  id="arrowhead3d"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 8 3, 0 6" fill="#666" />
                </marker>
              </defs>

              {/* 坐标轴 */}
              {/* X轴 (红) */}
              <line
                x1={project3D(0, 0, 0).x}
                y1={project3D(0, 0, 0).y}
                x2={project3D(1.2, 0, 0).x}
                y2={project3D(1.2, 0, 0).y}
                stroke="#ef4444"
                strokeWidth="2"
                markerEnd="url(#arrowhead3d)"
              />
              <text
                x={project3D(1.3, 0, 0).x}
                y={project3D(1.3, 0, 0).y}
                fontSize="14"
                fontWeight="bold"
                fill="#ef4444"
              >
                R
              </text>

              {/* Y轴 (绿) */}
              <line
                x1={project3D(0, 0, 0).x}
                y1={project3D(0, 0, 0).y}
                x2={project3D(0, 1.2, 0).x}
                y2={project3D(0, 1.2, 0).y}
                stroke="#22c55e"
                strokeWidth="2"
                markerEnd="url(#arrowhead3d)"
              />
              <text
                x={project3D(0, 1.3, 0).x}
                y={project3D(0, 1.3, 0).y}
                fontSize="14"
                fontWeight="bold"
                fill="#22c55e"
              >
                G
              </text>

              {/* Z轴 (蓝) */}
              <line
                x1={project3D(0, 0, 0).x}
                y1={project3D(0, 0, 0).y}
                x2={project3D(0, 0, 1.2).x}
                y2={project3D(0, 0, 1.2).y}
                stroke="#3b82f6"
                strokeWidth="2"
                markerEnd="url(#arrowhead3d)"
              />
              <text
                x={project3D(0, 0, 1.3).x}
                y={project3D(0, 0, 1.3).y}
                fontSize="14"
                fontWeight="bold"
                fill="#3b82f6"
              >
                B
              </text>

              {/* 辅助线 */}
              {cornerLines.map((line, i) => {
                const p1 = project3D(line[0][0], line[0][1], line[0][2]);
                const p2 = project3D(line[1][0], line[1][1], line[1][2]);
                return (
                  <line
                    key={i}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="#333"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                );
              })}

              {/* 散点 */}
              {projectedPoints.map((point, i) => (
                <circle
                  key={i}
                  cx={point.x}
                  cy={point.y}
                  r={resolution > 50 ? 1 : 1.5}
                  fill={rgbToHex(point.color[0], point.color[1], point.color[2])}
                  opacity={1}
                />
              ))}

              {/* 信息显示 */}
              <g>
                <rect x="10" y="10" width="150" height="70" fill="white" fillOpacity="0.9" stroke="#ddd" rx="4" />
                <text x="20" y="30" fontSize="11" fill="#666">
                  Elevation: {elevation}°
                </text>
                <text x="20" y="48" fontSize="11" fill="#666">
                  Azimuth: {azimuth}°
                </text>
                <text x="20" y="66" fontSize="11" fill="#666">
                  点数: {projectedPoints.length}
                </text>
              </g>
            </svg>
          </div>

          {/* 控制面板 */}
          <div className="space-y-4">
            {/* 显示模式 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">显示模式</h4>
              <div className="space-y-2">
                {modes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setViewMode(mode.id as any)}
                    className={`w-full px-4 py-3 rounded-lg font-medium transition-colors text-left ${
                      viewMode === mode.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="font-bold">{mode.name}</div>
                    <div className={`text-xs ${viewMode === mode.id ? 'text-blue-100' : 'text-slate-500'}`}>
                      {mode.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 分辨率 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">分辨率: {resolution}×{resolution}×{resolution}</h4>
              <div className="flex gap-2">
                {[25, 51, 101].map((res) => (
                  <button
                    key={res}
                    onClick={() => setResolution(res as any)}
                    className={`flex-1 px-3 py-2 text-sm rounded-lg font-medium transition-colors ${
                      resolution === res
                        ? 'bg-green-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500">
                总点数: {resolution}³ = {resolution ** 3} 个
              </p>
            </div>

            {/* 视角控制 */}
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-sm font-semibold">Elevation</label>
                  <span className="text-sm text-slate-600">{elevation}°</span>
                </div>
                <input
                  type="range"
                  min="-90"
                  max="90"
                  value={elevation}
                  onChange={(e) => setElevation(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-sm font-semibold">Azimuth</label>
                  <span className="text-sm text-slate-600">{azimuth}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={azimuth}
                  onChange={(e) => setAzimuth(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* 预设视角 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">预设视角</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: '默认', elev: 34, azim: 38 },
                  { name: '正面', elev: 0, azim: 0 },
                  { name: '俯视', elev: 90, azim: 0 },
                  { name: '等轴测', elev: 35.264, azim: 45 },
                ].map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => {
                      setElevation(preset.elev);
                      setAzimuth(preset.azim);
                    }}
                    className="px-3 py-2 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 说明 */}
            <div className="p-4 bg-purple-50 rounded-lg text-sm">
              <h4 className="font-semibold text-purple-900 mb-2">🔍 观察要点</h4>
              <ul className="space-y-1 text-purple-800">
                <li>• <strong>鲜亮三面</strong>：R=1, G=1, B=1的平面</li>
                <li>• <strong>暗淡三面</strong>：R=0, G=0, B=0的平面</li>
                <li>• <strong>(0,0,0)</strong>：黑色，立方体原点</li>
                <li>• <strong>(1,1,1)</strong>：白色，立方体顶点</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 技术说明 */}
        <div className="mt-6 p-4 bg-slate-50 rounded-lg text-sm">
          <h4 className="font-semibold text-slate-800 mb-2">💻 技术实现</h4>
          <div className="space-y-2 text-slate-700">
            <div>
              <strong>三维网格生成：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                xx1, xx2, xx3 = np.meshgrid(x1, x2, x3)
              </code>
            </div>
            <div>
              <strong>面具筛选（鲜亮）：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                colors_bright = colors_all[np.any(colors_all == 1, axis=1)]
              </code>
            </div>
            <div>
              <strong>面具筛选（暗淡）：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                colors_dark = colors_all[np.any(colors_all == 0, axis=1)]
              </code>
            </div>
            <div>
              <strong>正交投影：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                ax.set_proj_type(&apos;ortho&apos;)
              </code>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RGB3DVisualizer;
