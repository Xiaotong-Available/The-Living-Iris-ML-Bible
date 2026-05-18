'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function IntersectingPlanesDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(-135);
  const [showPlane1, setShowPlane1] = useState(true);
  const [showPlane2, setShowPlane2] = useState(true);
  const [showIntersection, setShowIntersection] = useState(true);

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

  const project3DTo2D = (x: number, y: number, z: number) => {
    const angle = (rotationAngle * Math.PI) / 180;
    const scale = 35;
    const offsetX = 300;
    const offsetY = 250;

    const rotatedX = x * Math.cos(angle) - y * Math.sin(angle);
    const rotatedY = x * Math.sin(angle) + y * Math.cos(angle);

    const projectedX = offsetX + rotatedX * scale;
    const projectedY = offsetY - (z * scale * 0.7 + rotatedY * scale * 0.5);

    return { x: projectedX, y: projectedY };
  };

  const generatePlaneGrid = (planeNum: number) => {
    const lines: React.ReactElement[] = [];
    const gridSize = 8;
    const step = 1;

    const progress = currentStep / totalSteps;

    for (let i = -gridSize / 2; i <= gridSize / 2; i += step) {
      if (Math.abs(i) / (gridSize / 2) > progress) continue;

      const points: { x: number; y: number }[] = [];
      for (let j = -gridSize / 2; j <= gridSize / 2; j += step) {
        const x = i;
        const y = j;
        let z = 0;

        if (planeNum === 1) {
          z = x + y;
        } else {
          z = 2 * x - y;
        }

        const projected = project3DTo2D(x, y, z);
        points.push(projected);
      }

      for (let k = 0; k < points.length - 1; k++) {
        lines.push(
          <line
            key={`p${planeNum}-line-${i}-${k}`}
            x1={points[k].x}
            y1={points[k].y}
            x2={points[k + 1].x}
            y2={points[k + 1].y}
            stroke={planeNum === 1 ? '#93C5FD' : '#FED7AA'}
            strokeWidth="1.5"
            opacity={0.8}
          />
        );
      }
    }

    for (let j = -gridSize / 2; j <= gridSize / 2; j += step) {
      if (Math.abs(j) / (gridSize / 2) > progress) continue;

      const points: { x: number; y: number }[] = [];
      for (let i = -gridSize / 2; i <= gridSize / 2; i += step) {
        const x = i;
        const y = j;
        let z = 0;

        if (planeNum === 1) {
          z = x + y;
        } else {
          z = 2 * x - y;
        }

        const projected = project3DTo2D(x, y, z);
        points.push(projected);
      }

      for (let k = 0; k < points.length - 1; k++) {
        lines.push(
          <line
            key={`p${planeNum}-line-v-${j}-${k}`}
            x1={points[k].x}
            y1={points[k].y}
            x2={points[k + 1].x}
            y2={points[k + 1].y}
            stroke={planeNum === 1 ? '#93C5FD' : '#FED7AA'}
            strokeWidth="1.5"
            opacity={0.8}
          />
        );
      }
    }

    return lines;
  };

  const generateIntersectionLine = () => {
    if (currentStep < totalSteps * 0.5) return null;

    const points: { x: number; y: number }[] = [];
    const tValues: number[] = [];
    
    for (let t = -4; t <= 4; t += 0.5) {
      tValues.push(t);
    }

    const intersectionProgress = Math.min((currentStep - totalSteps * 0.5) / (totalSteps * 0.5), 1);
    const visiblePoints = Math.floor(tValues.length * intersectionProgress);

    for (let i = 0; i < visiblePoints; i++) {
      const t = tValues[i];
      const x = t;
      const y = t;
      const z = x + y;

      const projected = project3DTo2D(x, y, z);
      points.push(projected);
    }

    if (points.length < 2) return null;

    const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ');

    return (
      <motion.path
        d={pathData}
        stroke="#10B981"
        strokeWidth="4"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1 }}
      />
    );
  };

  const renderAxes = () => {
    const origin = project3DTo2D(0, 0, 0);
    const xAxis = project3DTo2D(5, 0, 0);
    const yAxis = project3DTo2D(0, 5, 0);
    const zAxis = project3DTo2D(0, 0, 5);

    return (
      <g>
        <defs>
          <marker id="arrowhead-intersect" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#6B7280" />
          </marker>
        </defs>
        
        <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#EF4444" strokeWidth="2" opacity="0.6" markerEnd="url(#arrowhead-intersect)" />
        <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#10B981" strokeWidth="2" opacity="0.6" markerEnd="url(#arrowhead-intersect)" />
        <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#3B82F6" strokeWidth="2" opacity="0.6" markerEnd="url(#arrowhead-intersect)" />
        
        <text x={xAxis.x + 10} y={xAxis.y} fill="#EF4444" fontSize="12">x</text>
        <text x={yAxis.x + 10} y={yAxis.y} fill="#10B981" fontSize="12">y</text>
        <text x={zAxis.x} y={zAxis.y - 10} fill="#3B82F6" fontSize="12">z</text>
      </g>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">两个平面的相交</h3>
        <p className="text-slate-600">
          观察两个平面相交形成的交线
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <svg width="600" height="500" className="mx-auto">
              {renderAxes()}
              {showPlane1 && generatePlaneGrid(1)}
              {showPlane2 && generatePlaneGrid(2)}
              {showIntersection && generateIntersectionLine()}
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">平面方程</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                <div>
                  <div className="font-mono text-blue-700">z₁ = x + y</div>
                  <div className="text-xs text-slate-600">平面1</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                <div>
                  <div className="font-mono text-orange-700">z₂ = 2x - y</div>
                  <div className="text-xs text-slate-600">平面2</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div>
                  <div className="font-mono text-green-700">交线</div>
                  <div className="text-xs text-slate-600">z₁ - z₂ = 0</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showPlane1}
                  onChange={(e) => setShowPlane1(e.target.checked)}
                  className="rounded"
                />
                显示平面1 (蓝色)
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showPlane2}
                  onChange={(e) => setShowPlane2(e.target.checked)}
                  className="rounded"
                />
                显示平面2 (橙色)
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showIntersection}
                  onChange={(e) => setShowIntersection(e.target.checked)}
                  className="rounded"
                />
                显示交线 (绿色)
              </label>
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
                  进度: 步骤 {currentStep} / {totalSteps}
                </label>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all"
                    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-slate-600 mb-1 block">
                  视角旋转: {rotationAngle}°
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
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">交线方程推导</h4>
            <div className="text-xs text-green-800 space-y-1 font-mono">
              <p>z₁ - z₂ = 0</p>
              <p>(x + y) - (2x - y) = 0</p>
              <p>-x + 2y = 0</p>
              <p className="text-green-700 font-bold">∴ y = x/2</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">💡 几何意义</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• 两个不平行的平面必然相交于一条直线</p>
          <p>• 交线上的点同时满足两个平面的方程</p>
          <p>• 交线可以看作两个平面的"共同边界"</p>
          <p>• 交线方程可由两平面方程联立求解得到</p>
        </div>
      </div>
    </div>
  );
}
