'use client';

import React, { useState } from 'react';

export default function ConicSurfaceDemo() {
  const [rotationAngle, setRotationAngle] = useState(-30);
  const [elevationAngle, setElevationAngle] = useState(25);

  const generateConicSurface = () => {
    const points: Array<{ x1: number; x2: number; z: number }> = [];
    const numRadial = 20;
    const numCircular = 40;
    const maxRadius = 4;

    for (let i = 0; i <= numRadial; i++) {
      const r = (i / numRadial) * maxRadius;
      for (let j = 0; j <= numCircular; j++) {
        const theta = (j / numCircular) * 2 * Math.PI;
        const x1 = r * Math.cos(theta);
        const x2 = r * Math.sin(theta);
        const z = r; // f(x1, x2) = sqrt(x1^2 + x2^2) = r
        points.push({ x1, x2, z });
      }
    }

    return points;
  };

  const project3DTo2D = (x1: number, x2: number, z: number) => {
    const width = 600, height = 500;
    const scale = 50;
    
    // Rotation and elevation
    const angleRad = (rotationAngle * Math.PI) / 180;
    const elevRad = (elevationAngle * Math.PI) / 180;
    
    // Apply rotation around z-axis
    const x1_rot = x1 * Math.cos(angleRad) - x2 * Math.sin(angleRad);
    const x2_rot = x1 * Math.sin(angleRad) + x2 * Math.cos(angleRad);
    
    // Project to 2D
    const x = width / 2 + x1_rot * scale;
    const y = height / 2 - (x2_rot * Math.sin(elevRad) + z * Math.cos(elevRad)) * scale;
    
    return { x, y };
  };

  const renderConicSurface = () => {
    const width = 600, height = 500;
    const numRadial = 20;
    const numCircular = 40;
    const maxRadius = 4;
    
    const wireframes: React.ReactElement[] = [];
    const contours: React.ReactElement[] = [];

    // Draw radial lines
    for (let j = 0; j < numCircular; j++) {
      const theta = (j / numCircular) * 2 * Math.PI;
      const points: string[] = [];
      
      for (let i = 0; i <= numRadial; i++) {
        const r = (i / numRadial) * maxRadius;
        const x1 = r * Math.cos(theta);
        const x2 = r * Math.sin(theta);
        const z = r;
        const p = project3DTo2D(x1, x2, z);
        points.push(`${p.x},${p.y}`);
      }
      
      wireframes.push(
        <path
          key={`radial-${j}`}
          d={`M ${points.join(' L ')}`}
          stroke="#94A3B8"
          strokeWidth="0.5"
          fill="none"
        />
      );
    }

    // Draw circular lines with color
    for (let i = 1; i <= numRadial; i++) {
      const r = (i / numRadial) * maxRadius;
      const z = r;
      const points: string[] = [];
      
      for (let j = 0; j <= numCircular; j++) {
        const theta = (j / numCircular) * 2 * Math.PI;
        const x1 = r * Math.cos(theta);
        const x2 = r * Math.sin(theta);
        const p = project3DTo2D(x1, x2, z);
        points.push(`${p.x},${p.y}`);
      }
      
      // Color based on height
      const hue = 240 - (i / numRadial) * 240; // Blue to Red
      const color = `hsl(${hue}, 70%, 50%)`;
      
      wireframes.push(
        <path
          key={`circular-${i}`}
          d={`M ${points.join(' L ')}`}
          stroke={color}
          strokeWidth="1.5"
          fill="none"
        />
      );
    }

    return (
      <svg width={width} height={height} className="mx-auto bg-gradient-to-br from-slate-50 to-slate-100">
        {wireframes}
        {contours}
        
        {/* Axes */}
        <line x1={width/2} y1={height/2} x2={width/2 + 100} y2={height/2} stroke="#374151" strokeWidth="2" />
        <line x1={width/2} y1={height/2} x2={width/2 - 80} y2={height/2 + 40} stroke="#374151" strokeWidth="2" />
        <line x1={width/2} y1={height/2} x2={width/2} y2={height/2 - 150} stroke="#374151" strokeWidth="2" />
        
        <text x={width/2 + 110} y={height/2 + 5} fontSize="12" fontWeight="bold">x₁</text>
        <text x={width/2 - 90} y={height/2 + 50} fontSize="12" fontWeight="bold">x₂</text>
        <text x={width/2 + 10} y={height/2 - 155} fontSize="12" fontWeight="bold">f</text>
      </svg>
    );
  };

  const renderContourView = () => {
    const width = 600, height = 600;
    const scale = 60;
    const offsetX = width / 2;
    const offsetY = height / 2;
    const maxRadius = 4;
    const numLevels = 8;

    const circles: React.ReactElement[] = [];

    for (let i = 1; i <= numLevels; i++) {
      const r = (i / numLevels) * maxRadius;
      const hue = 240 - (i / numLevels) * 240;
      const color = `hsl(${hue}, 70%, 50%)`;
      
      circles.push(
        <circle
          key={`circle-${i}`}
          cx={offsetX}
          cy={offsetY}
          r={r * scale}
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
      );
      
      // Add label
      circles.push(
        <text
          key={`label-${i}`}
          x={offsetX + r * scale + 5}
          y={offsetY + 5}
          fontSize="10"
          fill={color}
          fontWeight="bold"
        >
          r = {r.toFixed(1)}
        </text>
      );
    }

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {[...Array(17)].map((_, i) => {
          const pos = offsetX + ((i - 8) * scale / 2);
          return (
            <g key={`grid-${i}`}>
              <line x1={pos} y1={50} x2={pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={pos} x2={550} y2={pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Axes */}
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x₁</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">x₂</text>

        {/* Concentric circles */}
        {circles}
      </svg>
    );
  };

  const [viewMode, setViewMode] = useState<'3d' | 'contour'>('3d');

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">圆锥面</h3>
        <p className="text-slate-600">
          径向对称的三维曲面 f(x₁, x₂) = √(x₁² + x₂²)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {viewMode === '3d' ? renderConicSurface() : renderContourView()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">函数定义</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-mono text-center text-orange-700 mb-2">
                f(x₁, x₂) = √(x₁² + x₂²)
              </div>
              <div className="text-xs text-slate-600 text-center">
                到原点的欧氏距离
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">视图模式</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('3d')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === '3d'
                    ? 'bg-orange-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                3D圆锥面
              </button>
              <button
                onClick={() => setViewMode('contour')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === 'contour'
                    ? 'bg-orange-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                等高线（同心圆）
              </button>
            </div>
          </div>

          {viewMode === '3d' && (
            <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
              <h4 className="font-semibold text-slate-800 mb-3">视角调节</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-600 mb-1 block">
                    旋转角度: {rotationAngle}°
                  </label>
                  <input
                    type="range"
                    min="-180"
                    max="180"
                    value={rotationAngle}
                    onChange={(e) => setRotationAngle(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600 mb-1 block">
                    仰角: {elevationAngle}°
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={elevationAngle}
                    onChange={(e) => setElevationAngle(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">几何特征</h4>
            <div className="space-y-2 text-xs text-slate-700">
              <p>• <strong>径向对称</strong>：函数值只依赖于到原点的距离</p>
              <p>• <strong>圆锥形</strong>：三维曲面呈圆锥状</p>
              <p>• <strong>等高线</strong>：在平面上是同心圆</p>
              <p>• <strong>线性增长</strong>：函数值随半径线性增长</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">🎯 圆锥面的应用</h4>
        <div className="grid md:grid-cols-2 gap-3 text-sm text-blue-800">
          <div>
            <p><strong>距离函数：</strong>表示点到原点的距离</p>
          </div>
          <div>
            <p><strong>物理场：</strong>描述径向对称的场分布</p>
          </div>
          <div>
            <p><strong>优化问题：</strong>L2范数正则化项</p>
          </div>
          <div>
            <p><strong>信号处理：</strong>径向基函数</p>
          </div>
        </div>
      </div>
    </div>
  );
}
