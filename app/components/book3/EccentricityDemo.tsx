'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function EccentricityDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showAxes, setShowAxes] = useState(true);
  const [showLabels, setShowLabels] = useState(true);

  const totalSteps = 100;
  const numCurves = 31;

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

  const generateEllipsePath = (e: number) => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;

    for (let i = 0; i <= numPoints; i++) {
      const theta = (i / numPoints) * 2 * Math.PI;
      
      // Parametric form derived from: y² - (e²-1)x² - 2x = 0
      const a = e * e - 1;
      const r = 1 / (1 + Math.sqrt(Math.abs(a)) * Math.cos(theta));
      
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);

      if (Math.abs(x) < 4 && Math.abs(y) < 4) {
        points.push({ x, y });
      }
    }

    return points;
  };

  const renderVisualization = () => {
    const scale = 80;
    const offsetX = 300;
    const offsetY = 300;

    const progress = currentStep / totalSteps;
    const visibleCurves = Math.floor(numCurves * progress);

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Axes */}
        {showAxes && (
          <>
            <defs>
              <marker id="arrowhead-ecc" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#374151" />
              </marker>
            </defs>
            <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-ecc)" />
            <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-ecc)" />
            <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
            <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">y</text>
          </>
        )}

        {/* Ellipses */}
        {[...Array(visibleCurves)].map((_, i) => {
          const e = (i / (numCurves - 1)) * 3;
          const hue = 240 - (i / numCurves) * 240;
          const color = `hsl(${hue}, 70%, 50%)`;
          
          const points = generateEllipsePath(e);
          
          if (points.length < 2) return null;

          return (
            <g key={`curve-${i}`}>
              <motion.path
                d={`M ${points.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`}
                stroke={color}
                strokeWidth="1.5"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{ duration: 0.5 }}
              />
              {showLabels && i === visibleCurves - 1 && progress > 0.1 && (
                <text
                  x={offsetX + 150}
                  y={offsetY - 100}
                  fontSize="12"
                  fill={color}
                  fontWeight="bold"
                >
                  e = {e.toFixed(2)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">离心率渐变动画</h3>
        <p className="text-slate-600">
          展示参数e从0到3变化时椭圆形状的演变
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderVisualization()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前状态</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-3 rounded">
                <div className="font-semibold text-blue-700 mb-1">椭圆方程:</div>
                <div className="font-mono text-xs text-slate-700">
                  y² - (e²-1)x² - 2x = 0
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="font-semibold text-green-700 mb-1">参数范围:</div>
                <div className="text-xs text-slate-700">
                  e ∈ [0, 3], 共{numCurves}条曲线
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="font-semibold text-purple-700 mb-1">颜色映射:</div>
                <div className="text-xs text-slate-700">
                  红色→黄色→蓝色渐变
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <div className="space-y-2 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showAxes}
                  onChange={(e) => setShowAxes(e.target.checked)}
                  className="rounded"
                />
                显示坐标轴
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showLabels}
                  onChange={(e) => setShowLabels(e.target.checked)}
                  className="rounded"
                />
                显示参数标签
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
        <h4 className="font-semibold text-purple-900 mb-2">💡 离心率含义</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>离心率e</strong>：描述圆锥曲线偏离圆形的程度</p>
          <p>• <strong>e = 0</strong>：圆形</p>
          <p>• <strong>0 {'<'} e {'<'} 1</strong>：椭圆</p>
          <p>• <strong>e = 1</strong>：抛物线</p>
          <p>• <strong>e {'>'} 1</strong>：双曲线</p>
        </div>
      </div>
    </div>
  );
}
