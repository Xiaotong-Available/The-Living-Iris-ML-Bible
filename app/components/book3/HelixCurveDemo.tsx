'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function HelixCurveDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(-135);
  const [elevation, setElevation] = useState(30);
  const [speed, setSpeed] = useState(1);
  const [showTrail, setShowTrail] = useState(true);
  const [showProjection, setShowProjection] = useState(true);

  const totalSteps = 200;
  const maxT = 8 * Math.PI;

  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 50 / speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed]);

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
    
    const scale = 20;
    const offsetX = 300;
    const offsetY = 300;

    const rotatedX = x * Math.cos(azimuthRad) - y * Math.sin(azimuthRad);
    const rotatedY = x * Math.sin(azimuthRad) + y * Math.cos(azimuthRad);
    const rotatedZ = z;

    const tiltedY = rotatedY * Math.cos(elevRad) - rotatedZ * Math.sin(elevRad);
    const tiltedZ = rotatedY * Math.sin(elevRad) + rotatedZ * Math.cos(elevRad);

    const projectedX = offsetX + rotatedX * scale;
    const projectedY = offsetY - tiltedZ * scale;

    return { x: projectedX, y: projectedY, depth: tiltedY };
  };

  const generateHelixCurve = () => {
    const points: { x: number; y: number; t: number; depth: number }[] = [];
    
    const numPoints = Math.floor((currentStep / totalSteps) * 200);

    for (let i = 0; i <= numPoints; i++) {
      const t = (i / 200) * maxT;
      const x = Math.cos(t);
      const y = Math.sin(t);
      const z = t;

      const projected = project3DTo2D(x, y, z);
      points.push({ x: projected.x, y: projected.y, t, depth: projected.depth });
    }

    if (points.length < 2) return null;

    const segments: React.ReactElement[] = [];

    for (let i = 0; i < points.length - 1; i++) {
      const colorValue = Math.floor((points[i].t / maxT) * 255);
      const color = `rgb(${59 + colorValue * 0.3}, ${130 + colorValue * 0.2}, ${246 - colorValue * 0.3})`;
      
      segments.push(
        <line
          key={`helix-segment-${i}`}
          x1={points[i].x}
          y1={points[i].y}
          x2={points[i + 1].x}
          y2={points[i + 1].y}
          stroke={color}
          strokeWidth="3"
          opacity={0.8}
        />
      );
    }

    if (points.length > 0) {
      const current = points[points.length - 1];
      segments.push(
        <motion.circle
          key="current-point"
          cx={current.x}
          cy={current.y}
          r="6"
          fill="#EF4444"
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      );
    }

    return segments;
  };

  const generateProjections = () => {
    if (!showProjection || currentStep === 0) return null;

    const projections: React.ReactElement[] = [];
    const t = (currentStep / totalSteps) * maxT;
    const x = Math.cos(t);
    const y = Math.sin(t);
    const z = t;

    const current = project3DTo2D(x, y, z);
    const xyProj = project3DTo2D(x, y, 0);
    const xzProj = project3DTo2D(x, 0, z);
    const yzProj = project3DTo2D(0, y, z);

    projections.push(
      <line
        key="proj-xy"
        x1={current.x}
        y1={current.y}
        x2={xyProj.x}
        y2={xyProj.y}
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="3,3"
      />,
      <circle
        key="proj-xy-point"
        cx={xyProj.x}
        cy={xyProj.y}
        r="3"
        fill="#94A3B8"
      />
    );

    return projections;
  };

  const renderAxes = () => {
    const origin = project3DTo2D(0, 0, 0);
    const xAxis = project3DTo2D(2, 0, 0);
    const yAxis = project3DTo2D(0, 2, 0);
    const zAxis = project3DTo2D(0, 0, maxT);

    return (
      <g>
        <defs>
          <marker id="arrowhead-helix" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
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
          opacity="0.5"
          markerEnd="url(#arrowhead-helix)" 
        />
        <line 
          x1={origin.x} 
          y1={origin.y} 
          x2={yAxis.x} 
          y2={yAxis.y} 
          stroke="#10B981" 
          strokeWidth="2" 
          opacity="0.5"
          markerEnd="url(#arrowhead-helix)" 
        />
        <line 
          x1={origin.x} 
          y1={origin.y} 
          x2={zAxis.x} 
          y2={zAxis.y} 
          stroke="#3B82F6" 
          strokeWidth="2" 
          opacity="0.5"
          markerEnd="url(#arrowhead-helix)" 
        />
        
        <text x={xAxis.x + 10} y={xAxis.y + 5} fill="#EF4444" fontSize="12" fontWeight="bold">x₁</text>
        <text x={yAxis.x + 10} y={yAxis.y + 5} fill="#10B981" fontSize="12" fontWeight="bold">x₂</text>
        <text x={zAxis.x + 5} y={zAxis.y - 10} fill="#3B82F6" fontSize="12" fontWeight="bold">x₃</text>
      </g>
    );
  };

  const currentT = (currentStep / totalSteps) * maxT;
  const currentX = Math.cos(currentT);
  const currentY = Math.sin(currentT);
  const currentZ = currentT;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">三维螺旋线</h3>
        <p className="text-slate-600">
          观察参数方程定义的三维螺旋线的形成过程
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <svg width="600" height="600" className="mx-auto">
              {renderAxes()}
              {showProjection && generateProjections()}
              {showTrail && generateHelixCurve()}
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">参数方程</h4>
            <div className="bg-white p-3 rounded font-mono text-sm space-y-1">
              <div className="text-red-600">x₁(t) = cos(t)</div>
              <div className="text-green-600">x₂(t) = sin(t)</div>
              <div className="text-blue-600">x₃(t) = t</div>
              <div className="text-slate-600 text-xs mt-2">t ∈ [0, 8π]</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">当前位置</h4>
            <div className="text-sm space-y-1 font-mono">
              <div className="bg-white p-2 rounded">
                <span className="text-slate-600">t = </span>
                <span className="text-purple-700 font-bold">{currentT.toFixed(2)}</span>
              </div>
              <div className="bg-white p-2 rounded">
                <span className="text-red-600">x₁ = {currentX.toFixed(3)}</span>
              </div>
              <div className="bg-white p-2 rounded">
                <span className="text-green-600">x₂ = {currentY.toFixed(3)}</span>
              </div>
              <div className="bg-white p-2 rounded">
                <span className="text-blue-600">x₃ = {currentZ.toFixed(3)}</span>
              </div>
            </div>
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
                  进度: {Math.round((currentStep / totalSteps) * 100)}%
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
                  速度: {speed}x
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0.5x</span>
                  <span>3x</span>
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
                    checked={showTrail}
                    onChange={(e) => setShowTrail(e.target.checked)}
                    className="rounded"
                  />
                  显示轨迹
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={showProjection}
                    onChange={(e) => setShowProjection(e.target.checked)}
                    className="rounded"
                  />
                  显示投影
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">💡 几何特性</h4>
        <div className="text-sm text-orange-800 space-y-1">
          <p>• <strong>螺旋上升</strong>：在xy平面投影为圆，沿z轴方向均匀上升</p>
          <p>• <strong>周期性</strong>：x₁和x₂都是周期函数，周期为2π</p>
          <p>• <strong>螺距</strong>：每转一圈，z轴方向上升2π个单位</p>
          <p>• <strong>应用</strong>：弹簧、DNA双螺旋、螺旋楼梯等自然界和工程中的螺旋结构</p>
        </div>
      </div>
    </div>
  );
}
