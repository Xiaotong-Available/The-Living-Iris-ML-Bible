'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function PointToLineDistanceDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showFormula, setShowFormula] = useState(true);
  const [showPerpendicular, setShowPerpendicular] = useState(true);
  const [showComponents, setShowComponents] = useState(true);

  const pointA = { x: -4, y: 6, label: 'A' };
  const lineParams = { a: 1, b: -2, c: -4 };

  const totalSteps = 100;

  const calculateFootPoint = (a: number, b: number, c: number, x_A: number, y_A: number) => {
    const x_H = (b * (b * x_A - a * y_A) - a * c) / (a * a + b * b);
    const y_H = (a * (-b * x_A + a * y_A) - b * c) / (a * a + b * b);
    const distance = Math.abs(a * x_A + b * y_A + c) / Math.sqrt(a * a + b * b);
    return { x_H, y_H, distance };
  };

  const { x_H, y_H, distance } = calculateFootPoint(lineParams.a, lineParams.b, lineParams.c, pointA.x, pointA.y);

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

  const renderVisualization = () => {
    const scale = 40;
    const offsetX = 300;
    const offsetY = 300;

    const progress = currentStep / totalSteps;

    const pA = { x: offsetX + pointA.x * scale, y: offsetY - pointA.y * scale };
    const pH = { x: offsetX + x_H * scale, y: offsetY - y_H * scale };

    const linePoints: { x: number; y: number }[] = [];
    for (let x = -8; x <= 8; x += 0.5) {
      const y = -(lineParams.a / lineParams.b) * x - (lineParams.c / lineParams.b);
      if (y >= -8 && y <= 8) {
        linePoints.push({ x: offsetX + x * scale, y: offsetY - y * scale });
      }
    }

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
          <marker id="arrowhead-ptl" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#374151" />
          </marker>
        </defs>
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-ptl)" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-ptl)" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">y</text>

        {/* Line */}
        {progress > 0.1 && linePoints.length > 1 && (
          <motion.path
            d={`M ${linePoints[0].x},${linePoints[0].y} ${linePoints.map(p => `L ${p.x},${p.y}`).join(' ')}`}
            stroke="#3B82F6"
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: Math.min((progress - 0.1) / 0.3, 1) }}
          />
        )}

        {/* Point A */}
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
              A ({pointA.x}, {pointA.y})
            </text>
          </>
        )}

        {/* Perpendicular line */}
        {showPerpendicular && progress > 0.4 && (
          <motion.line
            x1={pA.x}
            y1={pA.y}
            x2={pH.x}
            y2={pH.y}
            stroke="#10B981"
            strokeWidth="2"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: Math.min((progress - 0.4) / 0.3, 1) }}
          />
        )}

        {/* Foot point H */}
        {progress > 0.5 && (
          <>
            <motion.circle
              cx={pH.x}
              cy={pH.y}
              r="7"
              fill="#8B5CF6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
            <text x={pH.x} y={pH.y + 25} fontSize="14" fontWeight="bold" fill="#8B5CF6" textAnchor="middle">
              H ({x_H.toFixed(2)}, {y_H.toFixed(2)})
            </text>
          </>
        )}

        {/* Distance components */}
        {showComponents && progress > 0.6 && (
          <>
            <motion.line
              x1={pA.x}
              y1={pA.y}
              x2={pH.x}
              y2={pA.y}
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="3,3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
            />
            <motion.line
              x1={pH.x}
              y1={pA.y}
              x2={pH.x}
              y2={pH.y}
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="3,3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
            />
          </>
        )}

        {/* Distance label */}
        {progress > 0.7 && (
          <text
            x={(pA.x + pH.x) / 2 + 20}
            y={(pA.y + pH.y) / 2}
            fontSize="14"
            fontWeight="bold"
            fill="#10B981"
          >
            d = {distance.toFixed(2)}
          </text>
        )}

        {/* Right angle marker */}
        {showPerpendicular && progress > 0.8 && (
          <motion.rect
            x={pH.x - 8}
            y={pH.y - 8}
            width="16"
            height="16"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
          />
        )}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">点到直线的距离</h3>
        <p className="text-slate-600">
          动画展示如何计算点到直线的垂直距离
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderVisualization()}
          </div>
        </div>

        <div className="space-y-4">
          {showFormula && (
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3">距离公式</h4>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-3 rounded">
                  <div className="font-semibold text-blue-700 mb-2">直线方程:</div>
                  <div className="font-mono text-sm">
                    {lineParams.a}x + ({lineParams.b})y + ({lineParams.c}) = 0
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-semibold text-green-700 mb-2">距离公式:</div>
                  <div className="font-mono text-xs mb-2">
                    d = |ax₀ + by₀ + c| / √(a² + b²)
                  </div>
                  <div className="font-mono text-xs text-slate-600">
                    = |{lineParams.a}×({pointA.x}) + ({lineParams.b})×{pointA.y} + ({lineParams.c})| / √({lineParams.a}² + ({lineParams.b})²)
                  </div>
                  <div className="text-lg font-bold text-green-700 mt-2">
                    = {distance.toFixed(2)}
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-semibold text-purple-700 mb-2">垂足坐标:</div>
                  <div className="font-mono text-xs text-slate-700">
                    H = ({x_H.toFixed(2)}, {y_H.toFixed(2)})
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showFormula}
                  onChange={(e) => setShowFormula(e.target.checked)}
                  className="rounded"
                />
                显示公式
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showPerpendicular}
                  onChange={(e) => setShowPerpendicular(e.target.checked)}
                  className="rounded"
                />
                显示垂线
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
        <h4 className="font-semibold text-purple-900 mb-2">💡 几何意义</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>最短距离</strong>：点到直线的最短距离是沿着垂直方向</p>
          <p>• <strong>垂足H</strong>：是直线上距离点A最近的点</p>
          <p>• <strong>垂直关系</strong>：AH ⊥ 直线，形成直角</p>
          <p>• <strong>应用</strong>：计算点到平面的距离、误差分析、最优化问题</p>
        </div>
      </div>
    </div>
  );
}
