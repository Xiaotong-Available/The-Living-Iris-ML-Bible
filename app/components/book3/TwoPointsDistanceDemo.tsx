'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type DimensionType = '2D' | '3D';

export default function TwoPointsDistanceDemo() {
  const [dimension, setDimension] = useState<DimensionType>('2D');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showMidpoint, setShowMidpoint] = useState(true);
  const [showDistance, setShowDistance] = useState(true);
  const [showComponents, setShowComponents] = useState(true);

  // 2D points
  const pointA_2D = { x: -4, y: 6, label: 'A' };
  const pointB_2D = { x: 5, y: -6, label: 'B' };
  const midpoint_2D = { x: (pointA_2D.x + pointB_2D.x) / 2, y: (pointA_2D.y + pointB_2D.y) / 2 };
  const distance_2D = Math.sqrt(Math.pow(pointB_2D.x - pointA_2D.x, 2) + Math.pow(pointB_2D.y - pointA_2D.y, 2));

  // 3D points
  const pointA_3D = { x: -2, y: 3, z: 1, label: 'A' };
  const pointB_3D = { x: 3, y: -1, z: -3, label: 'B' };
  const distance_3D = Math.sqrt(
    Math.pow(pointB_3D.x - pointA_3D.x, 2) + 
    Math.pow(pointB_3D.y - pointA_3D.y, 2) + 
    Math.pow(pointB_3D.z - pointA_3D.z, 2)
  );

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
    const angle = (-135 * Math.PI) / 180;
    const scale = 40;
    const offsetX = 300;
    const offsetY = 250;

    const rotatedX = x * Math.cos(angle) - y * Math.sin(angle);
    const rotatedY = x * Math.sin(angle) + y * Math.cos(angle);

    const projectedX = offsetX + rotatedX * scale;
    const projectedY = offsetY - (z * scale * 0.7 + rotatedY * scale * 0.5);

    return { x: projectedX, y: projectedY };
  };

  const render2DView = () => {
    const scale = 40;
    const offsetX = 300;
    const offsetY = 300;

    const pA = { x: offsetX + pointA_2D.x * scale, y: offsetY - pointA_2D.y * scale };
    const pB = { x: offsetX + pointB_2D.x * scale, y: offsetY - pointB_2D.y * scale };
    const pM = { x: offsetX + midpoint_2D.x * scale, y: offsetY - midpoint_2D.y * scale };

    const progress = currentStep / totalSteps;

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
          <marker id="arrowhead-2d" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#374151" />
          </marker>
        </defs>
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-2d)" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-2d)" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">y</text>

        {/* Distance components */}
        {showComponents && progress > 0.2 && (
          <>
            <motion.line
              x1={pA.x}
              y1={pA.y}
              x2={pB.x}
              y2={pA.y}
              stroke="#94A3B8"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: Math.min((progress - 0.2) / 0.3, 1) }}
            />
            <motion.line
              x1={pB.x}
              y1={pA.y}
              x2={pB.x}
              y2={pB.y}
              stroke="#94A3B8"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: Math.min((progress - 0.3) / 0.3, 1) }}
            />
            {progress > 0.5 && (
              <>
                <text x={(pA.x + pB.x) / 2} y={pA.y - 10} fontSize="12" fill="#64748B" textAnchor="middle">
                  Δx = {(pointB_2D.x - pointA_2D.x).toFixed(1)}
                </text>
                <text x={pB.x + 20} y={(pA.y + pB.y) / 2} fontSize="12" fill="#64748B">
                  Δy = {(pointB_2D.y - pointA_2D.y).toFixed(1)}
                </text>
              </>
            )}
          </>
        )}

        {/* Line segment */}
        {showDistance && progress > 0.1 && (
          <motion.line
            x1={pA.x}
            y1={pA.y}
            x2={pB.x}
            y2={pB.y}
            stroke="#3B82F6"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: Math.min((progress - 0.1) / 0.4, 1) }}
          />
        )}

        {/* Points */}
        {progress > 0 && (
          <>
            <motion.circle
              cx={pA.x}
              cy={pA.y}
              r="8"
              fill="#EF4444"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
            <text x={pA.x} y={pA.y - 15} fontSize="14" fontWeight="bold" textAnchor="middle">
              A ({pointA_2D.x}, {pointA_2D.y})
            </text>

            <motion.circle
              cx={pB.x}
              cy={pB.y}
              r="8"
              fill="#10B981"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
            <text x={pB.x} y={pB.y + 25} fontSize="14" fontWeight="bold" textAnchor="middle">
              B ({pointB_2D.x}, {pointB_2D.y})
            </text>
          </>
        )}

        {/* Midpoint */}
        {showMidpoint && progress > 0.6 && (
          <>
            <motion.circle
              cx={pM.x}
              cy={pM.y}
              r="6"
              fill="#8B5CF6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
            <text x={pM.x} y={pM.y - 15} fontSize="14" fontWeight="bold" fill="#8B5CF6" textAnchor="middle">
              M ({midpoint_2D.x}, {midpoint_2D.y})
            </text>
          </>
        )}
      </svg>
    );
  };

  const render3DView = () => {
    const pA = project3DTo2D(pointA_3D.x, pointA_3D.y, pointA_3D.z);
    const pB = project3DTo2D(pointB_3D.x, pointB_3D.y, pointB_3D.z);
    const origin = project3DTo2D(0, 0, 0);
    const xAxis = project3DTo2D(4, 0, 0);
    const yAxis = project3DTo2D(0, 4, 0);
    const zAxis = project3DTo2D(0, 0, 4);

    const progress = currentStep / totalSteps;

    return (
      <svg width="600" height="500" className="mx-auto">
        {/* Axes */}
        <defs>
          <marker id="arrowhead-3d" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#6B7280" />
          </marker>
        </defs>
        <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#EF4444" strokeWidth="2" opacity="0.6" markerEnd="url(#arrowhead-3d)" />
        <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#10B981" strokeWidth="2" opacity="0.6" markerEnd="url(#arrowhead-3d)" />
        <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#3B82F6" strokeWidth="2" opacity="0.6" markerEnd="url(#arrowhead-3d)" />
        <text x={xAxis.x + 10} y={xAxis.y + 5} fill="#EF4444" fontSize="12" fontWeight="bold">x</text>
        <text x={yAxis.x + 10} y={yAxis.y + 5} fill="#10B981" fontSize="12" fontWeight="bold">y</text>
        <text x={zAxis.x + 5} y={zAxis.y - 10} fill="#3B82F6" fontSize="12" fontWeight="bold">z</text>

        {/* Line segment */}
        {showDistance && progress > 0.2 && (
          <motion.line
            x1={pA.x}
            y1={pA.y}
            x2={pB.x}
            y2={pB.y}
            stroke="#3B82F6"
            strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: Math.min((progress - 0.2) / 0.5, 1) }}
          />
        )}

        {/* Points */}
        {progress > 0 && (
          <>
            <motion.circle
              cx={pA.x}
              cy={pA.y}
              r="8"
              fill="#EF4444"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
            <text x={pA.x} y={pA.y - 15} fontSize="13" fontWeight="bold" textAnchor="middle">
              A ({pointA_3D.x}, {pointA_3D.y}, {pointA_3D.z})
            </text>

            <motion.circle
              cx={pB.x}
              cy={pB.y}
              r="8"
              fill="#10B981"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
            <text x={pB.x} y={pB.y + 25} fontSize="13" fontWeight="bold" textAnchor="middle">
              B ({pointB_3D.x}, {pointB_3D.y}, {pointB_3D.z})
            </text>
          </>
        )}
      </svg>
    );
  };

  const currentDistance = dimension === '2D' ? distance_2D : distance_3D;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">两点之间的距离</h3>
        <p className="text-slate-600">
          动画展示平面和空间中两点之间的距离计算
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {dimension === '2D' ? render2DView() : render3DView()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">距离公式</h4>
            {dimension === '2D' ? (
              <div className="space-y-2 text-sm">
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-blue-700 text-xs mb-2">
                    d = √[(x₂-x₁)² + (y₂-y₁)²]
                  </div>
                  <div className="text-xs text-slate-600">
                    = √[({pointB_2D.x}-({pointA_2D.x}))² + ({pointB_2D.y}-({pointA_2D.y}))²]
                  </div>
                  <div className="text-lg font-bold text-blue-700 mt-2">
                    = {currentDistance.toFixed(2)}
                  </div>
                </div>
                {showMidpoint && (
                  <div className="bg-white p-3 rounded">
                    <div className="font-semibold text-purple-700 mb-1">中点 M:</div>
                    <div className="font-mono text-xs text-slate-700">
                      x_M = (x₁+x₂)/2 = {midpoint_2D.x}
                    </div>
                    <div className="font-mono text-xs text-slate-700">
                      y_M = (y₁+y₂)/2 = {midpoint_2D.y}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2 text-sm">
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-blue-700 text-xs mb-2">
                    d = √[(x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²]
                  </div>
                  <div className="text-xs text-slate-600">
                    = √[{Math.pow(pointB_3D.x - pointA_3D.x, 2)} + {Math.pow(pointB_3D.y - pointA_3D.y, 2)} + {Math.pow(pointB_3D.z - pointA_3D.z, 2)}]
                  </div>
                  <div className="text-lg font-bold text-blue-700 mt-2">
                    = {currentDistance.toFixed(2)}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">维度选择</h4>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setDimension('2D');
                  handleReset();
                }}
                className={`flex-1 px-4 py-2 rounded font-semibold transition-all ${
                  dimension === '2D'
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                2D 平面
              </button>
              <button
                onClick={() => {
                  setDimension('3D');
                  handleReset();
                }}
                className={`flex-1 px-4 py-2 rounded font-semibold transition-all ${
                  dimension === '3D'
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                3D 空间
              </button>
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
                  进度: {currentStep}%
                </label>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                    style={{ width: `${currentStep}%` }}
                  />
                </div>
              </div>

              {dimension === '2D' && (
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={showMidpoint}
                      onChange={(e) => setShowMidpoint(e.target.checked)}
                      className="rounded"
                    />
                    显示中点
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={showComponents}
                      onChange={(e) => setShowComponents(e.target.checked)}
                      className="rounded"
                    />
                    显示分量
                  </label>
                </div>
              )}
              
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showDistance}
                  onChange={(e) => setShowDistance(e.target.checked)}
                  className="rounded"
                />
                显示距离线
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">💡 知识要点</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>欧几里得距离</strong>：平面或空间中两点之间的直线距离</p>
          <p>• <strong>中点公式</strong>：M = ((x₁+x₂)/2, (y₁+y₂)/2)</p>
          <p>• <strong>距离分解</strong>：距离可以分解为各坐标轴方向的分量</p>
          <p>• <strong>勾股定理推广</strong>：d² = Δx² + Δy² (+ Δz²)</p>
        </div>
      </div>
    </div>
  );
}
