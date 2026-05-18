'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type DemoType = 'rho-k' | 'tangent-rect';

export default function ConicParameterDemo() {
  const [demoType, setDemoType] = useState<DemoType>('rho-k');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showAxes, setShowAxes] = useState(true);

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

  const generateEllipsePath = (params: { a: number; b: number; k: number } | { m: number; n: number; rho: number }) => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;

    for (let i = 0; i <= numPoints; i++) {
      const theta = (i / numPoints) * 2 * Math.PI;
      
      if ('k' in params) {
        // x²/a² + y²/b² - 2k(x/a)(y/b) = 1
        const { a, b, k } = params;
        const x = a * Math.cos(theta);
        const y = b * Math.sin(theta);
        
        // Approximate solution
        const factor = Math.sqrt(1 + k * Math.sin(2 * theta));
        points.push({ x: x / factor, y: y / factor });
      } else {
        // (x/m)² - 2ρ(x/m)(y/n) + (y/n)² = 1 - ρ²
        const { m, n, rho } = params;
        const denom = 1 - rho * rho;
        
        if (denom > 0) {
          const x = m * Math.cos(theta) * Math.sqrt(denom);
          const y = n * Math.sin(theta) * Math.sqrt(denom);
          points.push({ x, y });
        }
      }
    }

    return points;
  };

  const renderRhoKDemo = () => {
    const scale = 80;
    const offsetX = 300;
    const offsetY = 300;

    const progress = currentStep / totalSteps;
    const numCurves = 21;
    const visibleCurves = Math.floor(numCurves * progress);

    const a = 2;
    const b = 1;

    return (
      <svg width="600" height="600" className="mx-auto">
        {showAxes && (
          <>
            <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" />
            <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" />
          </>
        )}

        {[...Array(visibleCurves)].map((_, i) => {
          const k = (i / (numCurves - 1)) * (-2);
          const hue = 240 - (i / numCurves) * 240;
          const color = `hsl(${hue}, 70%, 50%)`;
          
          const points = generateEllipsePath({ a, b, k });
          
          if (points.length < 2) return null;

          return (
            <motion.path
              key={`curve-${i}`}
              d={`M ${points.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`}
              stroke={color}
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              transition={{ duration: 0.5 }}
            />
          );
        })}
      </svg>
    );
  };

  const renderTangentRectDemo = () => {
    const scale = 80;
    const offsetX = 300;
    const offsetY = 300;

    const progress = currentStep / totalSteps;
    const numCurves = 20;
    const visibleCurves = Math.floor(numCurves * progress);

    const m = 1;
    const n = 1.5;

    return (
      <svg width="600" height="600" className="mx-auto">
        {showAxes && (
          <>
            <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" />
            <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" />
          </>
        )}

        {/* Rectangle */}
        <rect
          x={offsetX - m * scale}
          y={offsetY - n * scale}
          width={2 * m * scale}
          height={2 * n * scale}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeDasharray="5,5"
        />

        {[...Array(visibleCurves)].map((_, i) => {
          const rho = -0.95 + (i / (numCurves - 1)) * 0.95;
          const hue = 240 - (i / numCurves) * 240;
          const color = `hsl(${hue}, 70%, 50%)`;
          
          const points = generateEllipsePath({ m, n, rho });
          
          if (points.length < 2) return null;

          return (
            <motion.path
              key={`curve-${i}`}
              d={`M ${points.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`}
              stroke={color}
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              transition={{ duration: 0.5 }}
            />
          );
        })}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">圆锥曲线参数变化</h3>
        <p className="text-slate-600">
          展示参数对椭圆形状的影响
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {demoType === 'rho-k' ? renderRhoKDemo() : renderTangentRectDemo()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">演示类型</h4>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setDemoType('rho-k');
                  handleReset();
                }}
                className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                  demoType === 'rho-k'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-white text-slate-700 hover:bg-blue-50'
                }`}
              >
                <div className="font-semibold mb-1">参数k变化</div>
                <div className="text-xs opacity-90">
                  x²/a² + y²/b² - 2k(x/a)(y/b) = 1
                </div>
              </button>
              <button
                onClick={() => {
                  setDemoType('tangent-rect');
                  handleReset();
                }}
                className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                  demoType === 'tangent-rect'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-white text-slate-700 hover:bg-blue-50'
                }`}
              >
                <div className="font-semibold mb-1">与矩形相切</div>
                <div className="text-xs opacity-90">
                  参数ρ ∈ [-0.95, 0]
                </div>
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">当前参数</h4>
            <div className="space-y-2 text-sm">
              {demoType === 'rho-k' ? (
                <div className="bg-slate-50 p-3 rounded">
                  <div className="font-mono text-xs text-slate-700 mb-2">
                    a = 2, b = 1
                  </div>
                  <div className="font-mono text-xs text-slate-700">
                    k ∈ [0, -2]
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 p-3 rounded">
                  <div className="font-mono text-xs text-slate-700 mb-2">
                    m = 1, n = 1.5
                  </div>
                  <div className="font-mono text-xs text-slate-700">
                    ρ ∈ [-0.95, 0]
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={showAxes}
                onChange={(e) => setShowAxes(e.target.checked)}
                className="rounded"
              />
              显示坐标轴
            </label>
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

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">📐 几何意义</h4>
        <div className="text-sm text-orange-800 space-y-1">
          <p>• <strong>参数k</strong>：控制椭圆的倾斜和旋转程度</p>
          <p>• <strong>参数ρ</strong>：控制椭圆与矩形的相切关系</p>
          <p>• <strong>颜色渐变</strong>：红→黄→蓝表示参数从小到大</p>
        </div>
      </div>
    </div>
  );
}
