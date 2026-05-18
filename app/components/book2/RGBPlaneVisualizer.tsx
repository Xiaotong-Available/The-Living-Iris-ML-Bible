'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const RGBPlaneVisualizer = () => {
  const [selectedPlane, setSelectedPlane] = useState<'RG' | 'RB' | 'GB'>('GB');
  const [fixedValue, setFixedValue] = useState<0 | 1>(0);

  const generatePlaneColors = (plane: string, fixed: number) => {
    const numPoints = 21;
    const colors: [number, number, number][] = [];
    const positions: { x: number; y: number }[] = [];

    for (let i = 0; i < numPoints; i++) {
      for (let j = 0; j < numPoints; j++) {
        const val1 = i / (numPoints - 1);
        const val2 = j / (numPoints - 1);

        let rgb: [number, number, number];
        if (plane === 'GB') {
          rgb = [fixed, val1, val2];
        } else if (plane === 'RB') {
          rgb = [val1, fixed, val2];
        } else {
          rgb = [val1, val2, fixed];
        }

        colors.push(rgb);
        positions.push({ x: val1, y: val2 });
      }
    }

    return { colors, positions };
  };

  const { colors, positions } = generatePlaneColors(selectedPlane, fixedValue);

  const width = 400;
  const height = 400;
  const padding = 40;

  const scaleX = (val: number) => padding + val * (width - 2 * padding);
  const scaleY = (val: number) => height - padding - val * (height - 2 * padding);

  const rgbToHex = (r: number, g: number, b: number) => {
    const toHex = (n: number) => {
      const hex = Math.round(n * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  const getAxisLabels = () => {
    if (selectedPlane === 'GB') return { x: 'Green', y: 'Blue', fixed: 'Red' };
    if (selectedPlane === 'RB') return { x: 'Red', y: 'Blue', fixed: 'Green' };
    return { x: 'Red', y: 'Green', fixed: 'Blue' };
  };

  const labels = getAxisLabels();

  const planes = [
    { id: 'GB', name: '蓝绿平面', fixed: 'R' },
    { id: 'RB', name: '红蓝平面', fixed: 'G' },
    { id: 'RG', name: '红绿平面', fixed: 'B' },
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>5.1 RGB平面散点图</CardTitle>
        <p className="text-sm text-slate-600">
          通过固定一个颜色通道，展示其他两个通道的色彩分布
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-white">
              {/* 网格 */}
              {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((tick) => (
                <g key={tick}>
                  <line
                    x1={scaleX(tick)}
                    y1={padding}
                    x2={scaleX(tick)}
                    y2={height - padding}
                    stroke="#cccccc"
                    strokeWidth="0.5"
                  />
                  <line
                    x1={padding}
                    y1={scaleY(tick)}
                    x2={width - padding}
                    y2={scaleY(tick)}
                    stroke="#cccccc"
                    strokeWidth="0.5"
                  />
                </g>
              ))}

              {/* 散点 */}
              {colors.map((color, i) => (
                <circle
                  key={i}
                  cx={scaleX(positions[i].x)}
                  cy={scaleY(positions[i].y)}
                  r={4}
                  fill={rgbToHex(color[0], color[1], color[2])}
                />
              ))}

              {/* 坐标轴 */}
              <line
                x1={padding}
                y1={height - padding}
                x2={width - padding}
                y2={height - padding}
                stroke="#000"
                strokeWidth="2"
              />
              <line
                x1={padding}
                y1={padding}
                x2={padding}
                y2={height - padding}
                stroke="#000"
                strokeWidth="2"
              />

              {/* 刻度标签 */}
              {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((tick) => (
                <g key={`label-${tick}`}>
                  <text
                    x={scaleX(tick)}
                    y={height - padding + 20}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#666"
                  >
                    {tick.toFixed(1)}
                  </text>
                  <text
                    x={padding - 20}
                    y={scaleY(tick)}
                    textAnchor="middle"
                    alignmentBaseline="middle"
                    fontSize="10"
                    fill="#666"
                  >
                    {tick.toFixed(1)}
                  </text>
                </g>
              ))}

              {/* 轴标签 */}
              <text
                x={width / 2}
                y={height - 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#000"
              >
                {labels.x}
              </text>
              <text
                x={10}
                y={height / 2}
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#000"
                transform={`rotate(-90, 10, ${height / 2})`}
              >
                {labels.y}
              </text>
            </svg>

            {/* 当前配置显示 */}
            <div className="mt-4 p-3 bg-slate-50 rounded-lg text-sm">
              <div className="font-semibold text-slate-700 mb-1">当前平面配置</div>
              <div className="text-slate-600">
                {labels.fixed} = {fixedValue === 0 ? '0 (黑)' : '1 (白)'} · 
                {labels.x} 和 {labels.y} 变化范围 [0, 1]
              </div>
            </div>
          </div>

          {/* 控制面板 */}
          <div className="space-y-6">
            {/* 平面选择 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">选择平面</h4>
              <div className="grid grid-cols-1 gap-2">
                {planes.map((plane) => (
                  <button
                    key={plane.id}
                    onClick={() => setSelectedPlane(plane.id as any)}
                    className={`px-4 py-3 rounded-lg font-medium transition-colors text-left ${
                      selectedPlane === plane.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="font-bold">{plane.name}</div>
                    <div className={`text-xs ${selectedPlane === plane.id ? 'text-blue-100' : 'text-slate-500'}`}>
                      固定 {plane.fixed} = {fixedValue}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 固定通道值 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">固定通道值</h4>
              <div className="flex gap-2">
                <button
                  onClick={() => setFixedValue(0)}
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
                    fixedValue === 0
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <div className="font-bold">0</div>
                  <div className={`text-xs ${fixedValue === 0 ? 'text-slate-300' : 'text-slate-500'}`}>
                    无 {labels.fixed} 分量
                  </div>
                </button>
                <button
                  onClick={() => setFixedValue(1)}
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
                    fixedValue === 1
                      ? 'bg-white text-slate-800 border-2 border-slate-300'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <div className="font-bold">1</div>
                  <div className={`text-xs ${fixedValue === 1 ? 'text-slate-600' : 'text-slate-500'}`}>
                    全 {labels.fixed} 分量
                  </div>
                </button>
              </div>
            </div>

            {/* 色彩示例 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">色彩示例</h4>
              <div className="grid grid-cols-5 gap-2">
                {[[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5]].map(([v1, v2], i) => {
                  let rgb: [number, number, number];
                  if (selectedPlane === 'GB') rgb = [fixedValue, v1, v2];
                  else if (selectedPlane === 'RB') rgb = [v1, fixedValue, v2];
                  else rgb = [v1, v2, fixedValue];

                  return (
                    <div key={i} className="text-center">
                      <div
                        className="w-full h-12 rounded border border-slate-300"
                        style={{ backgroundColor: rgbToHex(rgb[0], rgb[1], rgb[2]) }}
                      />
                      <div className="text-xs text-slate-600 mt-1">
                        ({v1.toFixed(1)}, {v2.toFixed(1)})
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 说明 */}
            <div className="p-4 bg-blue-50 rounded-lg text-sm">
              <h4 className="font-semibold text-blue-900 mb-2">💡 原理说明</h4>
              <ul className="space-y-1 text-blue-800">
                <li>• RGB色彩空间是<strong>三维立方体</strong> [0,1]³</li>
                <li>• 固定一个通道，可得到<strong>二维平面</strong></li>
                <li>• 立方体有6个面：3个鲜亮面（含1）+ 3个暗淡面（含0）</li>
                <li>• 切换固定值可观察同一平面的不同明度</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 数学原理 */}
        <div className="mt-6 p-4 bg-slate-50 rounded-lg text-sm">
          <h4 className="font-semibold text-slate-800 mb-2">📐 数学原理</h4>
          <div className="space-y-2 text-slate-700">
            <div>
              <strong>RGB立方体：</strong> 
              <code className="mx-1 bg-slate-200 px-2 py-0.5 rounded">C = {'{'} (r, g, b) | 0 ≤ r, g, b ≤ 1 {'}'}</code>
            </div>
            <div>
              <strong>平面切片：</strong>
              <ul className="ml-4 mt-1 space-y-1">
                <li>• R=0 或 R=1 → 蓝绿平面（G-B平面）</li>
                <li>• G=0 或 G=1 → 红蓝平面（R-B平面）</li>
                <li>• B=0 或 B=1 → 红绿平面（R-G平面）</li>
              </ul>
            </div>
            <div>
              <strong>数据生成：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                xx, yy = np.meshgrid(linspace(0,1,21), linspace(0,1,21))
              </code>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RGBPlaneVisualizer;
