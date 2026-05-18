'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const RGBSliceVisualizer = () => {
  const [sliceAxis, setSliceAxis] = useState<'R' | 'G' | 'B'>('R');
  const [sliceLevel, setSliceLevel] = useState(0.5);

  const generateSliceColors = (axis: string, level: number, resolution: number = 25) => {
    const colors: [number, number, number][] = [];
    const positions: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const val1 = i / (resolution - 1);
        const val2 = j / (resolution - 1);

        let rgb: [number, number, number];
        let pos: { x: number; y: number; z: number };

        if (axis === 'R') {
          rgb = [level, val1, val2];
          pos = { x: level, y: val1, z: val2 };
        } else if (axis === 'G') {
          rgb = [val1, level, val2];
          pos = { x: val1, y: level, z: val2 };
        } else {
          rgb = [val1, val2, level];
          pos = { x: val1, y: val2, z: level };
        }

        colors.push(rgb);
        positions.push(pos);
      }
    }

    return { colors, positions };
  };

  const sliceLevels = [0, 0.2, 0.4, 0.6, 0.8, 1.0];
  const width = 350;
  const height = 300;
  const centerX = width / 2;
  const centerY = height / 2;
  const scale = 120;

  const elevation = 34;
  const azimuth = 38;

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

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>5.3 RGB切片可视化（切豆腐）</CardTitle>
        <p className="text-sm text-slate-600">
          通过切片展示RGB色彩空间的内部结构
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            {/* 单个切片预览 */}
            <div className="mb-4">
              <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
                <defs>
                  <marker id="arrowSlice" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <polygon points="0 0, 6 3, 0 6" fill="#666" />
                  </marker>
                </defs>

                {/* 辅助线 */}
                {cornerLines.map((line, i) => {
                  const p1 = project3D(line[0][0], line[0][1], line[0][2]);
                  const p2 = project3D(line[1][0], line[1][1], line[1][2]);
                  return (
                    <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#333" strokeWidth="1" opacity="0.2" />
                  );
                })}

                {/* 坐标轴 */}
                <line
                  x1={project3D(0, 0, 0).x}
                  y1={project3D(0, 0, 0).y}
                  x2={project3D(1.1, 0, 0).x}
                  y2={project3D(1.1, 0, 0).y}
                  stroke="#ef4444"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowSlice)"
                />
                <line
                  x1={project3D(0, 0, 0).x}
                  y1={project3D(0, 0, 0).y}
                  x2={project3D(0, 1.1, 0).x}
                  y2={project3D(0, 1.1, 0).y}
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowSlice)"
                />
                <line
                  x1={project3D(0, 0, 0).x}
                  y1={project3D(0, 0, 0).y}
                  x2={project3D(0, 0, 1.1).x}
                  y2={project3D(0, 0, 1.1).y}
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowSlice)"
                />

                {/* 切片散点 */}
                {(() => {
                  const { colors, positions } = generateSliceColors(sliceAxis, sliceLevel, 25);
                  const projected = colors.map((color, i) => ({
                    color,
                    ...project3D(positions[i].x, positions[i].y, positions[i].z),
                  })).sort((a, b) => a.depth - b.depth);

                  return projected.map((point, i) => (
                    <circle
                      key={i}
                      cx={point.x}
                      cy={point.y}
                      r={2.5}
                      fill={rgbToHex(point.color[0], point.color[1], point.color[2])}
                    />
                  ));
                })()}

                {/* 信息标签 */}
                <rect x="10" y="10" width="140" height="50" fill="white" fillOpacity="0.9" stroke="#ddd" rx="4" />
                <text x="20" y="30" fontSize="12" fill="#666" fontWeight="bold">
                  {sliceAxis} = {sliceLevel.toFixed(2)}
                </text>
                <text x="20" y="48" fontSize="10" fill="#666">
                  切片位置: {(sliceLevel * 100).toFixed(0)}%
                </text>
              </svg>
            </div>

            {/* 所有切片小图 */}
            <div className="grid grid-cols-3 gap-2">
              {sliceLevels.map((level) => {
                const { colors, positions } = generateSliceColors(sliceAxis, level, 15);
                const miniWidth = 110;
                const miniHeight = 90;
                const miniCenterX = miniWidth / 2;
                const miniCenterY = miniHeight / 2;
                const miniScale = 35;

                const miniProject = (x: number, y: number, z: number) => {
                  const elevRad = (34 * Math.PI) / 180;
                  const azimRad = (38 * Math.PI) / 180;
                  const cosElev = Math.cos(elevRad);
                  const sinElev = Math.sin(elevRad);
                  const cosAzim = Math.cos(azimRad);
                  const sinAzim = Math.sin(azimRad);
                  const x1 = x * cosAzim - y * sinAzim;
                  const y1 = x * sinAzim + y * cosAzim;
                  const x2 = x1;
                  const y2 = y1 * cosElev - z * sinElev;
                  return {
                    x: miniCenterX + x2 * miniScale,
                    y: miniCenterY - y2 * miniScale,
                    depth: y1 * sinElev + z * cosElev,
                  };
                };

                const projected = colors.map((color, i) => ({
                  color,
                  ...miniProject(positions[i].x, positions[i].y, positions[i].z),
                })).sort((a, b) => a.depth - b.depth);

                return (
                  <div key={level} className="text-center">
                    <svg
                      width={miniWidth}
                      height={miniHeight}
                      className={`border rounded cursor-pointer transition-all ${
                        Math.abs(sliceLevel - level) < 0.01
                          ? 'border-blue-500 border-2'
                          : 'border-slate-200 hover:border-slate-400'
                      }`}
                      onClick={() => setSliceLevel(level)}
                    >
                      {projected.map((point, i) => (
                        <circle
                          key={i}
                          cx={point.x}
                          cy={point.y}
                          r={1.5}
                          fill={rgbToHex(point.color[0], point.color[1], point.color[2])}
                        />
                      ))}
                    </svg>
                    <div className="text-xs text-slate-600 mt-1">
                      {sliceAxis}={level.toFixed(1)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 控制面板 */}
          <div className="space-y-4">
            {/* 切片轴选择 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">切片方向</h4>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'R', name: '红色切片', color: 'red', desc: '固定R，G-B变化' },
                  { id: 'G', name: '绿色切片', color: 'green', desc: '固定G，R-B变化' },
                  { id: 'B', name: '蓝色切片', color: 'blue', desc: '固定B，R-G变化' },
                ].map((axis) => (
                  <button
                    key={axis.id}
                    onClick={() => setSliceAxis(axis.id as any)}
                    className={`px-3 py-3 rounded-lg font-medium transition-colors ${
                      sliceAxis === axis.id
                        ? axis.color === 'red'
                          ? 'bg-red-500 text-white'
                          : axis.color === 'green'
                          ? 'bg-green-500 text-white'
                          : 'bg-blue-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="font-bold">{axis.name}</div>
                    <div
                      className={`text-xs mt-1 ${
                        sliceAxis === axis.id
                          ? axis.color === 'red'
                            ? 'text-red-100'
                            : axis.color === 'green'
                            ? 'text-green-100'
                            : 'text-blue-100'
                          : 'text-slate-500'
                      }`}
                    >
                      {axis.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 切片位置滑块 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">切片位置</h4>
                <span className="text-sm font-mono text-slate-600">
                  {sliceAxis} = {sliceLevel.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={sliceLevel}
                onChange={(e) => setSliceLevel(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>0.00 (黑)</span>
                <span>0.50 (中)</span>
                <span>1.00 (白)</span>
              </div>
            </div>

            {/* 快速切片 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">快速切片</h4>
              <div className="grid grid-cols-6 gap-2">
                {sliceLevels.map((level) => (
                  <button
                    key={level}
                    onClick={() => setSliceLevel(level)}
                    className={`px-2 py-2 text-sm rounded-lg font-medium transition-colors ${
                      Math.abs(sliceLevel - level) < 0.01
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {level.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* 色彩预览 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">当前切片色彩预览</h4>
              <div className="grid grid-cols-5 gap-2">
                {[[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5]].map(([v1, v2], i) => {
                  let rgb: [number, number, number];
                  if (sliceAxis === 'R') rgb = [sliceLevel, v1, v2];
                  else if (sliceAxis === 'G') rgb = [v1, sliceLevel, v2];
                  else rgb = [v1, v2, sliceLevel];

                  return (
                    <div key={i} className="text-center">
                      <div
                        className="w-full h-10 rounded border border-slate-300"
                        style={{ backgroundColor: rgbToHex(rgb[0], rgb[1], rgb[2]) }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 说明 */}
            <div className="p-4 bg-orange-50 rounded-lg text-sm">
              <h4 className="font-semibold text-orange-900 mb-2">🔪 切豆腐原理</h4>
              <ul className="space-y-1 text-orange-800">
                <li>• 固定一个颜色通道，观察其他两个通道的变化</li>
                <li>• 6个切片层展示从0到1的渐变过程</li>
                <li>• 类似切豆腐，可以看到内部结构</li>
                <li>• 点击小图可快速切换到该切片</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 技术说明 */}
        <div className="mt-6 p-4 bg-slate-50 rounded-lg text-sm">
          <h4 className="font-semibold text-slate-800 mb-2">💻 实现原理</h4>
          <div className="space-y-2 text-slate-700">
            <div>
              <strong>切片生成：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                colors_one_facet = colors_all[colors_all[:,0] == 0]
              </code>
            </div>
            <div>
              <strong>赋值切片：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                colors_idx[:,0] = Red_level
              </code>
            </div>
            <div>
              <strong>多层可视化：</strong> 使用for循环生成6个切片层，每层固定通道值在[0, 0.2, 0.4, 0.6, 0.8, 1.0]
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RGBSliceVisualizer;
