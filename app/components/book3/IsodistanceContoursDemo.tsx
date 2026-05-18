'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type ViewMode = '3D' | '2D';

export default function IsodistanceContoursDemo() {
  const [viewMode, setViewMode] = useState<ViewMode>('2D');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(-135);
  const [showOrigin, setShowOrigin] = useState(true);

  const origin = { x: 0, y: 0 };
  const totalSteps = 100;

  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 30);
      return () => clearTimeout(timer);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (currentStep >= totalSteps) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  const calculateDistance = (x: number, y: number) => {
    return Math.sqrt((x - origin.x) ** 2 + (y - origin.y) ** 2);
  };

  const render2DView = () => {
    const scale = 50;
    const offsetX = 300;
    const offsetY = 300;

    const progress = currentStep / totalSteps;
    const maxLevel = 11;
    const visibleLevels = Math.floor(maxLevel * progress);

    const levels = [...Array(visibleLevels)].map((_, i) => i + 1);

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Grid */}
        {[...Array(17)].map((_, i) => {
          const pos = offsetX + (i - 8) * scale;
          return (
            <g key={`grid-${i}`}>
              <line x1={pos} y1={50} x2={pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={pos} x2={550} y2={pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Axes */}
        <defs>
          <marker id="arrowhead-iso" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#374151" />
          </marker>
        </defs>
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-iso)" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-iso)" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">y</text>

        {/* Isodistance circles */}
        {levels.map((level) => {
          const radius = level * scale;
          const hue = 240 - (level / maxLevel) * 240;
          const color = `hsl(${hue}, 70%, 50%)`;

          return (
            <motion.circle
              key={`circle-${level}`}
              cx={offsetX}
              cy={offsetY}
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth="2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.8 }}
              transition={{ duration: 0.5 }}
            />
          );
        })}

        {/* Distance labels */}
        {levels.map((level) => {
          const radius = level * scale;
          return (
            <text
              key={`label-${level}`}
              x={offsetX + radius + 10}
              y={offsetY + 5}
              fontSize="11"
              fontWeight="bold"
              fill="#64748B"
            >
              d={level}
            </text>
          );
        })}

        {/* Origin */}
        {showOrigin && (
          <>
            <circle cx={offsetX} cy={offsetY} r="6" fill="#EF4444" />
            <text x={offsetX} y={offsetY - 15} fontSize="14" fontWeight="bold" textAnchor="middle">
              O (0, 0)
            </text>
          </>
        )}
      </svg>
    );
  };

  const project3DTo2D = (x: number, y: number, z: number) => {
    const angle = (rotationAngle * Math.PI) / 180;
    const scale = 25;
    const offsetX = 300;
    const offsetY = 400;

    const rotatedX = x * Math.cos(angle) - y * Math.sin(angle);
    const rotatedY = x * Math.sin(angle) + y * Math.cos(angle);

    const projectedX = offsetX + rotatedX * scale;
    const projectedY = offsetY - (z * scale * 0.7 + rotatedY * scale * 0.5);

    return { x: projectedX, y: projectedY };
  };

  const render3DView = () => {
    const progress = currentStep / totalSteps;
    const gridSize = 16;
    const step = 0.5;

    const surfaces: React.ReactElement[] = [];

    for (let i = 0; i < gridSize; i++) {
      if (i / gridSize > progress) break;

      for (let j = 0; j < gridSize; j++) {
        const x1 = -8 + i * step;
        const y1 = -8 + j * step;
        const x2 = x1 + step;
        const y2 = y1 + step;

        const z1 = calculateDistance(x1, y1);
        const z2 = calculateDistance(x2, y1);
        const z3 = calculateDistance(x2, y2);
        const z4 = calculateDistance(x1, y2);

        const p1 = project3DTo2D(x1, y1, z1);
        const p2 = project3DTo2D(x2, y1, z2);
        const p3 = project3DTo2D(x2, y2, z3);
        const p4 = project3DTo2D(x1, y2, z4);

        const avgZ = (z1 + z2 + z3 + z4) / 4;
        const hue = 240 - (Math.min(avgZ, 11) / 11) * 240;
        const color = `hsl(${hue}, 70%, 60%)`;

        surfaces.push(
          <path
            key={`surface-${i}-${j}`}
            d={`M ${p1.x},${p1.y} L ${p2.x},${p2.y} L ${p3.x},${p3.y} L ${p4.x},${p4.y} Z`}
            fill={color}
            fillOpacity={0.7}
            stroke="#E2E8F0"
            strokeWidth="0.5"
          />
        );
      }
    }

    const origin = project3DTo2D(0, 0, 0);
    const xAxis = project3DTo2D(10, 0, 0);
    const yAxis = project3DTo2D(0, 10, 0);
    const zAxis = project3DTo2D(0, 0, 12);

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Axes */}
        <defs>
          <marker id="arrowhead-3d-iso" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#6B7280" />
          </marker>
        </defs>
        <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#EF4444" strokeWidth="2" opacity="0.7" markerEnd="url(#arrowhead-3d-iso)" />
        <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#10B981" strokeWidth="2" opacity="0.7" markerEnd="url(#arrowhead-3d-iso)" />
        <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#3B82F6" strokeWidth="2" opacity="0.7" markerEnd="url(#arrowhead-3d-iso)" />
        <text x={xAxis.x + 10} y={xAxis.y + 5} fill="#EF4444" fontSize="12" fontWeight="bold">x</text>
        <text x={yAxis.x + 10} y={yAxis.y + 5} fill="#10B981" fontSize="12" fontWeight="bold">y</text>
        <text x={zAxis.x + 5} y={zAxis.y - 10} fill="#3B82F6" fontSize="12" fontWeight="bold">f(x,y)</text>

        {/* Surface */}
        {surfaces}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">等距线：到原点的距离</h3>
        <p className="text-slate-600">
          展示平面上到原点距离相等的点形成的等距圆
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {viewMode === '2D' ? render2DView() : render3DView()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">距离函数</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-3 rounded">
                <div className="font-mono text-blue-700 text-sm mb-2">
                  f(x, y) = √(x² + y²)
                </div>
                <div className="text-xs text-slate-600">
                  平面上点(x, y)到原点的欧氏距离
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="font-semibold text-green-700 mb-2">等距线:</div>
                <div className="text-xs text-slate-700">
                  f(x, y) = r (常数)
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  形成以原点为中心的同心圆
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">视图模式</h4>
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => {
                  setViewMode('2D');
                  handleReset();
                }}
                className={`flex-1 px-3 py-2 rounded font-semibold transition-all ${
                  viewMode === '2D'
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                2D 等高线
              </button>
              <button
                onClick={() => {
                  setViewMode('3D');
                  handleReset();
                }}
                className={`flex-1 px-3 py-2 rounded font-semibold transition-all ${
                  viewMode === '3D'
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                3D 曲面
              </button>
            </div>

            {viewMode === '2D' && (
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showOrigin}
                  onChange={(e) => setShowOrigin(e.target.checked)}
                  className="rounded"
                />
                显示原点
              </label>
            )}

            {viewMode === '3D' && (
              <div>
                <label className="text-sm text-slate-600 mb-1 block">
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
            )}
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">动画控制</h4>
            
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlayPause}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded font-semibold transition-all"
                >
                  {isPlaying ? '⏸ 暂停' : currentStep >= totalSteps ? '🔄 重播' : '▶ 播放'}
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
                  进度: {currentStep}%
                </label>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                    style={{ width: `${currentStep}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">💡 几何性质</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>等距圆</strong>：到原点距离相等的点形成圆</p>
          <p>• <strong>径向对称</strong>：距离函数关于原点完全对称</p>
          <p>• <strong>圆锥曲面</strong>：3D视图中距离函数形成正圆锥</p>
          <p>• <strong>梯度方向</strong>：距离增长最快的方向是径向向外</p>
        </div>
      </div>
    </div>
  );
}
