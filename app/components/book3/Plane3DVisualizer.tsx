'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type PlaneType = 'z_const' | 'z_y' | 'z_x' | 'z_xy' | 'y_const' | 'xy_const' | 'x_const';

interface PlaneData {
  type: PlaneType;
  equation: string;
  description: string;
  color: string;
}

const planes: PlaneData[] = [
  { type: 'z_const', equation: 'z - 2 = 0', description: '水平平面：z = 2', color: '#3B82F6' },
  { type: 'z_y', equation: 'z - y = 0', description: '倾斜平面：z = y', color: '#10B981' },
  { type: 'z_x', equation: 'x - z = 0', description: '倾斜平面：z = x', color: '#F59E0B' },
  { type: 'z_xy', equation: 'x + y - z = 0', description: '倾斜平面：z = x + y', color: '#8B5CF6' },
  { type: 'y_const', equation: 'y - 2 = 0', description: '垂直平面：y = 2', color: '#EF4444' },
  { type: 'xy_const', equation: 'x + y - 2 = 0', description: '垂直平面：y = 2 - x', color: '#EC4899' },
  { type: 'x_const', equation: 'x + 2 = 0', description: '垂直平面：x = -2', color: '#06B6D4' },
];

export default function Plane3DVisualizer() {
  const [selectedPlane, setSelectedPlane] = useState<PlaneType>('z_const');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(45);
  const [showGrid, setShowGrid] = useState(true);
  const [showAxes, setShowAxes] = useState(true);

  const currentPlane = planes.find(p => p.type === selectedPlane) || planes[0];

  useEffect(() => {
    if (isPlaying && progress < 100) {
      const timer = setTimeout(() => {
        setProgress(prev => Math.min(prev + 2, 100));
      }, 50);
      return () => clearTimeout(timer);
    } else if (progress >= 100) {
      setIsPlaying(false);
    }
  }, [isPlaying, progress]);

  const handleReset = () => {
    setProgress(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (progress >= 100) {
      setProgress(0);
    }
    setIsPlaying(!isPlaying);
  };

  const generatePlanePoints = (type: PlaneType, progressValue: number) => {
    const points: { x: number; y: number; z: number }[] = [];
    const gridSize = 8;
    const step = 0.5;
    const maxProgress = progressValue / 100;

    for (let i = 0; i <= gridSize; i++) {
      if (i / gridSize > maxProgress) break;
      
      for (let j = 0; j <= gridSize; j++) {
        const x = -2 + i * step;
        const y = -2 + j * step;
        let z = 0;

        switch (type) {
          case 'z_const':
            z = 2;
            break;
          case 'z_y':
            z = y;
            break;
          case 'z_x':
            z = x;
            break;
          case 'z_xy':
            z = x + y;
            break;
          case 'y_const':
            z = -2 + j * step;
            break;
          case 'xy_const':
            z = -2 + j * step;
            break;
          case 'x_const':
            z = -2 + j * step;
            break;
        }
        points.push({ x, y, z });
      }
    }
    return points;
  };

  const project3DTo2D = (x: number, y: number, z: number) => {
    const angle = (rotationAngle * Math.PI) / 180;
    const scale = 40;
    const offsetX = 300;
    const offsetY = 250;

    const rotatedX = x * Math.cos(angle) - y * Math.sin(angle);
    const rotatedY = x * Math.sin(angle) + y * Math.cos(angle);

    const projectedX = offsetX + rotatedX * scale;
    const projectedY = offsetY - (z * scale * 0.7 + rotatedY * scale * 0.5);

    return { x: projectedX, y: projectedY };
  };

  const renderGridLines = () => {
    if (!showGrid) return null;
    
    const lines: React.ReactElement[] = [];
    const range = 4;
    const step = 1;

    for (let i = -range; i <= range; i += step) {
      const p1 = project3DTo2D(i, -range, 0);
      const p2 = project3DTo2D(i, range, 0);
      lines.push(
        <line
          key={`grid-x-${i}`}
          x1={p1.x}
          y1={p1.y}
          x2={p2.x}
          y2={p2.y}
          stroke="#E5E7EB"
          strokeWidth="0.5"
        />
      );

      const p3 = project3DTo2D(-range, i, 0);
      const p4 = project3DTo2D(range, i, 0);
      lines.push(
        <line
          key={`grid-y-${i}`}
          x1={p3.x}
          y1={p3.y}
          x2={p4.x}
          y2={p4.y}
          stroke="#E5E7EB"
          strokeWidth="0.5"
        />
      );
    }
    return lines;
  };

  const renderAxes = () => {
    if (!showAxes) return null;

    const origin = project3DTo2D(0, 0, 0);
    const xAxis = project3DTo2D(4, 0, 0);
    const yAxis = project3DTo2D(0, 4, 0);
    const zAxis = project3DTo2D(0, 0, 4);

    return (
      <g>
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#374151" />
          </marker>
        </defs>
        
        <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#EF4444" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#10B981" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#3B82F6" strokeWidth="2" markerEnd="url(#arrowhead)" />
        
        <text x={xAxis.x + 10} y={xAxis.y} fill="#EF4444" fontSize="14" fontWeight="bold">x</text>
        <text x={yAxis.x + 10} y={yAxis.y} fill="#10B981" fontSize="14" fontWeight="bold">y</text>
        <text x={zAxis.x} y={zAxis.y - 10} fill="#3B82F6" fontSize="14" fontWeight="bold">z</text>
      </g>
    );
  };

  const renderPlane = () => {
    const points = generatePlanePoints(selectedPlane, progress);
    if (points.length === 0) return null;

    const gridSize = 9;
    const patches: React.ReactElement[] = [];

    for (let i = 0; i < points.length - gridSize - 1; i++) {
      if ((i + 1) % gridSize === 0) continue;

      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + gridSize + 1];
      const p4 = points[i + gridSize];

      let vertices: { x: number; y: number; z: number }[] = [];
      
      if (selectedPlane === 'y_const') {
        vertices = [
          { x: p1.x, y: 2, z: p1.z },
          { x: p2.x, y: 2, z: p2.z },
          { x: p3.x, y: 2, z: p3.z },
          { x: p4.x, y: 2, z: p4.z },
        ];
      } else if (selectedPlane === 'xy_const') {
        vertices = [
          { x: p1.x, y: 2 - p1.x, z: p1.z },
          { x: p2.x, y: 2 - p2.x, z: p2.z },
          { x: p3.x, y: 2 - p3.x, z: p3.z },
          { x: p4.x, y: 2 - p4.x, z: p4.z },
        ];
      } else if (selectedPlane === 'x_const') {
        vertices = [
          { x: -2, y: p1.y, z: p1.z },
          { x: -2, y: p2.y, z: p2.z },
          { x: -2, y: p3.y, z: p3.z },
          { x: -2, y: p4.y, z: p4.z },
        ];
      } else {
        vertices = [p1, p2, p3, p4];
      }

      const projected = vertices.map(v => project3DTo2D(v.x, v.y, v.z));
      const pathData = `M ${projected[0].x},${projected[0].y} L ${projected[1].x},${projected[1].y} L ${projected[2].x},${projected[2].y} L ${projected[3].x},${projected[3].y} Z`;

      patches.push(
        <motion.path
          key={`patch-${i}`}
          d={pathData}
          fill={currentPlane.color}
          fillOpacity={0.6}
          stroke={currentPlane.color}
          strokeWidth="1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      );
    }

    return patches;
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">三维空间平面可视化</h3>
        <p className="text-slate-600">
          观察不同类型的平面在三维空间中的位置和方向
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <svg width="600" height="500" className="mx-auto">
              {renderGridLines()}
              {renderAxes()}
              {renderPlane()}
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-2">当前平面</h4>
            <div className="text-sm space-y-1">
              <div className="font-mono text-lg" style={{ color: currentPlane.color }}>
                {currentPlane.equation}
              </div>
              <div className="text-slate-600">{currentPlane.description}</div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">选择平面类型</h4>
            <div className="space-y-2">
              {planes.map((plane) => (
                <button
                  key={plane.type}
                  onClick={() => {
                    setSelectedPlane(plane.type);
                    handleReset();
                  }}
                  className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                    selectedPlane === plane.type
                      ? 'bg-blue-100 border-2 border-blue-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-mono text-xs" style={{ color: plane.color }}>
                    {plane.equation}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">控制面板</h4>
            
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlayPause}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded font-semibold transition-all"
                >
                  {isPlaying ? '⏸ 暂停' : progress >= 100 ? '🔄 重播' : '▶ 播放'}
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded font-semibold transition-all"
                >
                  重置
                </button>
              </div>

              <div>
                <label className="text-sm text-slate-600 mb-1 block">
                  绘制进度: {progress}%
                </label>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-slate-600 mb-1 block">
                  旋转角度: {rotationAngle}°
                </label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={rotationAngle}
                  onChange={(e) => setRotationAngle(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.target.checked)}
                    className="rounded"
                  />
                  显示网格
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={showAxes}
                    onChange={(e) => setShowAxes(e.target.checked)}
                    className="rounded"
                  />
                  显示坐标轴
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">💡 知识要点</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>水平平面</strong>：z = 常数，平行于xy平面</p>
          <p>• <strong>垂直平面</strong>：x = 常数 或 y = 常数，垂直于xy平面</p>
          <p>• <strong>倾斜平面</strong>：z = ax + by + c，在三个方向都有分量</p>
          <p>• 平面方程的一般形式：Ax + By + Cz + D = 0</p>
        </div>
      </div>
    </div>
  );
}
