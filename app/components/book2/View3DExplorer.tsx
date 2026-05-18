'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const View3DExplorer = () => {
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(45);
  const [autoRotate, setAutoRotate] = useState(false);

  React.useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setAzimuth((prev) => (prev + 2) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, [autoRotate]);

  const generateSurface = () => {
    const points: { x: number; y: number; z: number }[] = [];
    for (let i = -2; i <= 2; i += 0.3) {
      for (let j = -2; j <= 2; j += 0.3) {
        const x = i;
        const y = j;
        const r = Math.sqrt(x * x + y * y);
        const z = Math.sin(r * 2) * Math.exp(-r * 0.5);
        points.push({ x, y, z });
      }
    }
    return points;
  };

  const points = generateSurface();

  const width = 400;
  const height = 400;
  const centerX = width / 2;
  const centerY = height / 2;
  const scale = 60;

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

  const projectedPoints = points
    .map((p) => ({
      ...project3D(p.x, p.y, p.z),
      z: p.z,
    }))
    .sort((a, b) => a.depth - b.depth);

  const presets = [
    { name: '默认', elev: 30, azim: 45 },
    { name: '俯视', elev: 90, azim: 0 },
    { name: '侧视', elev: 0, azim: 90 },
    { name: '等轴测', elev: 35.264, azim: 45 },
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>4.6 三维视角探索器</CardTitle>
        <p className="text-sm text-slate-600">
          调整elevation和azimuth角度观察三维曲面
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
              {/* 坐标轴 */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#666" />
                </marker>
              </defs>

              {/* X轴 */}
              <line
                x1={project3D(-2.5, 0, -0.5).x}
                y1={project3D(-2.5, 0, -0.5).y}
                x2={project3D(2.5, 0, -0.5).x}
                y2={project3D(2.5, 0, -0.5).y}
                stroke="#ef4444"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text
                x={project3D(2.7, 0, -0.5).x}
                y={project3D(2.7, 0, -0.5).y}
                fontSize="14"
                fontWeight="bold"
                fill="#ef4444"
              >
                X
              </text>

              {/* Y轴 */}
              <line
                x1={project3D(0, -2.5, -0.5).x}
                y1={project3D(0, -2.5, -0.5).y}
                x2={project3D(0, 2.5, -0.5).x}
                y2={project3D(0, 2.5, -0.5).y}
                stroke="#22c55e"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text
                x={project3D(0, 2.7, -0.5).x}
                y={project3D(0, 2.7, -0.5).y}
                fontSize="14"
                fontWeight="bold"
                fill="#22c55e"
              >
                Y
              </text>

              {/* Z轴 */}
              <line
                x1={project3D(0, 0, -0.5).x}
                y1={project3D(0, 0, -0.5).y}
                x2={project3D(0, 0, 1.5).x}
                y2={project3D(0, 0, 1.5).y}
                stroke="#3b82f6"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text
                x={project3D(0, 0, 1.7).x}
                y={project3D(0, 0, 1.7).y}
                fontSize="14"
                fontWeight="bold"
                fill="#3b82f6"
              >
                Z
              </text>

              {/* 曲面点 */}
              {projectedPoints.map((p, i) => {
                const color = p.z > 0 ? '#3b82f6' : '#60a5fa';
                const radius = 2;
                return (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={radius}
                    fill={color}
                    opacity={0.6}
                  />
                );
              })}

              {/* 角度标注 */}
              <g>
                <rect x="10" y="10" width="120" height="50" fill="white" fillOpacity="0.9" stroke="#ddd" rx="4" />
                <text x="20" y="30" fontSize="12" fill="#666">
                  Elevation: {elevation.toFixed(0)}°
                </text>
                <text x="20" y="50" fontSize="12" fill="#666">
                  Azimuth: {azimuth.toFixed(0)}°
                </text>
              </g>
            </svg>

            {/* 预设视角按钮 */}
            <div className="mt-4 flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => {
                    setElevation(preset.elev);
                    setAzimuth(preset.azim);
                    setAutoRotate(false);
                  }}
                  className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* 控制面板 */}
          <div className="space-y-6">
            {/* Elevation控制 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">Elevation（仰角）</h4>
                <span className="text-sm font-mono text-slate-600">{elevation.toFixed(0)}°</span>
              </div>
              <input
                type="range"
                min="-90"
                max="90"
                value={elevation}
                onChange={(e) => {
                  setElevation(parseFloat(e.target.value));
                  setAutoRotate(false);
                }}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>-90°（底视）</span>
                <span>0°（水平）</span>
                <span>90°（俯视）</span>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                控制观察者相对于XY平面的垂直角度
              </p>
            </div>

            {/* Azimuth控制 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">Azimuth（方位角）</h4>
                <span className="text-sm font-mono text-slate-600">{azimuth.toFixed(0)}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={azimuth}
                onChange={(e) => {
                  setAzimuth(parseFloat(e.target.value));
                  setAutoRotate(false);
                }}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>0°</span>
                <span>180°</span>
                <span>360°</span>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                控制观察者围绕Z轴的旋转角度
              </p>
            </div>

            {/* 自动旋转 */}
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={autoRotate}
                  onChange={(e) => setAutoRotate(e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm font-semibold">自动旋转</span>
              </label>
            </div>

            {/* 快速调整按钮 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">快速调整</h4>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setElevation((e) => Math.min(90, e + 10));
                    setAutoRotate(false);
                  }}
                  className="px-3 py-2 text-sm bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-lg transition-colors"
                >
                  仰角 +10°
                </button>
                <button
                  onClick={() => {
                    setElevation((e) => Math.max(-90, e - 10));
                    setAutoRotate(false);
                  }}
                  className="px-3 py-2 text-sm bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-lg transition-colors"
                >
                  仰角 -10°
                </button>
                <button
                  onClick={() => {
                    setAzimuth((a) => (a + 45) % 360);
                    setAutoRotate(false);
                  }}
                  className="px-3 py-2 text-sm bg-green-100 hover:bg-green-200 text-green-800 rounded-lg transition-colors"
                >
                  方位 +45°
                </button>
                <button
                  onClick={() => {
                    setAzimuth((a) => (a - 45 + 360) % 360);
                    setAutoRotate(false);
                  }}
                  className="px-3 py-2 text-sm bg-green-100 hover:bg-green-200 text-green-800 rounded-lg transition-colors"
                >
                  方位 -45°
                </button>
              </div>
            </div>

            {/* 说明 */}
            <div className="p-4 bg-cyan-50 rounded-lg text-sm">
              <h4 className="font-semibold text-cyan-900 mb-2">📐 视角说明</h4>
              <ul className="space-y-1 text-cyan-800">
                <li>• <strong>Elevation</strong>：垂直视角（-90°到90°）</li>
                <li>• <strong>Azimuth</strong>：水平旋转角度（0°到360°）</li>
                <li>• <strong>等轴测</strong>：elev=35.264°, azim=45°</li>
                <li>• 试试自动旋转观察曲面的完整形状！</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 说明 */}
        <div className="mt-6 p-4 bg-violet-50 rounded-lg text-sm">
          <h4 className="font-semibold text-violet-900 mb-2">💡 关键概念</h4>
          <ul className="space-y-1 text-violet-800">
            <li>• <strong>view_init()</strong>：ax.view_init(elev=30, azim=45)</li>
            <li>• <strong>投影类型</strong>：ax.set_proj_type(&apos;ortho&apos;) 正交投影</li>
            <li>• <strong>视角矩阵</strong>：Matplotlib使用旋转矩阵计算3D到2D投影</li>
            <li>• <strong>原文对应</strong>：展示了13×13=169个视角组合（图4-6）</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default View3DExplorer;
