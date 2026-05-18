'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SphereSurfaceDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(-125);
  const [elevation, setElevation] = useState(30);
  const [showWireframe, setShowWireframe] = useState(true);
  const [showEquation, setShowEquation] = useState(true);

  const totalSteps = 30;

  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 100);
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

  const project3DTo2D = (x: number, y: number, z: number) => {
    const azimuthRad = (rotationAngle * Math.PI) / 180;
    const elevRad = (elevation * Math.PI) / 180;
    
    const scale = 120;
    const offsetX = 300;
    const offsetY = 250;

    const rotatedX = x * Math.cos(azimuthRad) - y * Math.sin(azimuthRad);
    const rotatedY = x * Math.sin(azimuthRad) + y * Math.cos(azimuthRad);
    const rotatedZ = z;

    const tiltedY = rotatedY * Math.cos(elevRad) - rotatedZ * Math.sin(elevRad);
    const tiltedZ = rotatedY * Math.sin(elevRad) + rotatedZ * Math.cos(elevRad);

    const projectedX = offsetX + rotatedX * scale;
    const projectedY = offsetY - tiltedZ * scale;

    return { x: projectedX, y: projectedY, depth: tiltedY };
  };

  const generateSphereLines = () => {
    const lines: React.ReactElement[] = [];
    const meridians = 16;
    const parallels = 16;
    const radius = 1;

    const visibleMeridians = Math.floor(meridians * (currentStep / totalSteps));
    const visibleParallels = Math.floor(parallels * (currentStep / totalSteps));

    for (let m = 0; m < visibleMeridians; m++) {
      const phi = (m / meridians) * 2 * Math.PI;
      const points: { x: number; y: number; depth: number }[] = [];

      for (let p = 0; p <= parallels; p++) {
        const theta = (p / parallels) * Math.PI;
        const x = radius * Math.sin(theta) * Math.cos(phi);
        const y = radius * Math.sin(theta) * Math.sin(phi);
        const z = radius * Math.cos(theta);

        const projected = project3DTo2D(x, y, z);
        points.push(projected);
      }

      for (let i = 0; i < points.length - 1; i++) {
        const opacity = 0.3 + (points[i].depth + 1) * 0.35;
        lines.push(
          <motion.line
            key={`meridian-${m}-${i}`}
            x1={points[i].x}
            y1={points[i].y}
            x2={points[i + 1].x}
            y2={points[i + 1].y}
            stroke="#3B82F6"
            strokeWidth="1.5"
            opacity={opacity}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: opacity }}
            transition={{ duration: 0.5 }}
          />
        );
      }
    }

    for (let p = 1; p < visibleParallels; p++) {
      const theta = (p / parallels) * Math.PI;
      const points: { x: number; y: number; depth: number }[] = [];

      for (let m = 0; m <= meridians; m++) {
        const phi = (m / meridians) * 2 * Math.PI;
        const x = radius * Math.sin(theta) * Math.cos(phi);
        const y = radius * Math.sin(theta) * Math.sin(phi);
        const z = radius * Math.cos(theta);

        const projected = project3DTo2D(x, y, z);
        points.push(projected);
      }

      for (let i = 0; i < points.length - 1; i++) {
        const opacity = 0.3 + (points[i].depth + 1) * 0.35;
        lines.push(
          <motion.line
            key={`parallel-${p}-${i}`}
            x1={points[i].x}
            y1={points[i].y}
            x2={points[i + 1].x}
            y2={points[i + 1].y}
            stroke="#10B981"
            strokeWidth="1.5"
            opacity={opacity}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: opacity }}
            transition={{ duration: 0.5 }}
          />
        );
      }
    }

    return lines;
  };

  const renderAxes = () => {
    const origin = project3DTo2D(0, 0, 0);
    const xAxis = project3DTo2D(1.5, 0, 0);
    const yAxis = project3DTo2D(0, 1.5, 0);
    const zAxis = project3DTo2D(0, 0, 1.5);

    return (
      <g>
        <defs>
          <marker id="arrowhead-sphere" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#6B7280" />
          </marker>
        </defs>
        
        <line 
          x1={origin.x} 
          y1={origin.y} 
          x2={xAxis.x} 
          y2={xAxis.y} 
          stroke="#EF4444" 
          strokeWidth="2" 
          opacity="0.7"
          markerEnd="url(#arrowhead-sphere)" 
        />
        <line 
          x1={origin.x} 
          y1={origin.y} 
          x2={yAxis.x} 
          y2={yAxis.y} 
          stroke="#10B981" 
          strokeWidth="2" 
          opacity="0.7"
          markerEnd="url(#arrowhead-sphere)" 
        />
        <line 
          x1={origin.x} 
          y1={origin.y} 
          x2={zAxis.x} 
          y2={zAxis.y} 
          stroke="#3B82F6" 
          strokeWidth="2" 
          opacity="0.7"
          markerEnd="url(#arrowhead-sphere)" 
        />
        
        <text x={xAxis.x + 10} y={xAxis.y + 5} fill="#EF4444" fontSize="14" fontWeight="bold">x₁</text>
        <text x={yAxis.x + 10} y={yAxis.y + 5} fill="#10B981" fontSize="14" fontWeight="bold">x₂</text>
        <text x={zAxis.x + 5} y={zAxis.y - 10} fill="#3B82F6" fontSize="14" fontWeight="bold">x₃</text>
      </g>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">单位球面</h3>
        <p className="text-slate-600">
          动画展示三维空间中的单位球面结构
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <svg width="600" height="500" className="mx-auto">
              {renderAxes()}
              {showWireframe && generateSphereLines()}
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          {showEquation && (
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3">球面方程</h4>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-blue-700 mb-1">x₁² + x₂² + x₃² = 1</div>
                  <div className="text-xs text-slate-600">笛卡尔坐标形式</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-green-700 text-xs mb-2">参数方程：</div>
                  <div className="font-mono text-xs text-slate-700 space-y-1">
                    <div>x₁ = sin(θ)cos(φ)</div>
                    <div>x₂ = sin(θ)sin(φ)</div>
                    <div>x₃ = cos(θ)</div>
                  </div>
                  <div className="text-xs text-slate-600 mt-2">
                    θ ∈ [0, π], φ ∈ [0, 2π]
                  </div>
                </div>
              </div>
            </div>
          )}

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
                  绘制进度: {Math.round((currentStep / totalSteps) * 100)}%
                </label>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-slate-600 mb-1 block">
                  方位角: {rotationAngle}°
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
                <label className="text-sm text-slate-600 mb-1 block">
                  仰角: {elevation}°
                </label>
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={elevation}
                  onChange={(e) => setElevation(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={showWireframe}
                    onChange={(e) => setShowWireframe(e.target.checked)}
                    className="rounded"
                  />
                  显示网格
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={showEquation}
                    onChange={(e) => setShowEquation(e.target.checked)}
                    className="rounded"
                  />
                  显示方程
                </label>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">球面网格</h4>
            <div className="text-sm text-purple-800 space-y-1">
              <p className="flex items-center gap-2">
                <span className="w-4 h-0.5 bg-blue-500"></span>
                <strong className="text-blue-700">经线</strong>：固定φ，θ变化
              </p>
              <p className="flex items-center gap-2">
                <span className="w-4 h-0.5 bg-green-500"></span>
                <strong className="text-green-700">纬线</strong>：固定θ，φ变化
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">💡 知识要点</h4>
        <div className="text-sm text-orange-800 space-y-1">
          <p>• <strong>单位球面</strong>：到原点距离为1的所有点构成的曲面</p>
          <p>• <strong>球坐标系</strong>：用极角θ和方位角φ表示球面上的点</p>
          <p>• <strong>对称性</strong>：球面关于原点和所有坐标轴都是对称的</p>
          <p>• <strong>高维推广</strong>：n维单位球面方程为 x₁² + x₂² + ... + xₙ² = 1</p>
        </div>
      </div>
    </div>
  );
}
