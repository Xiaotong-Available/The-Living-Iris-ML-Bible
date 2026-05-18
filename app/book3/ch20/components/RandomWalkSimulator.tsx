'use client';

import React, { useState, useEffect, useRef } from 'react';

const RandomWalkSimulator: React.FC = () => {
  const [numPaths, setNumPaths] = useState(50);
  const [steps, setSteps] = useState(100);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [paths, setPaths] = useState<number[][]>([]);
  const animationRef = useRef<number | null>(null);

  const generatePaths = () => {
    const newPaths: number[][] = [];
    for (let i = 0; i < numPaths; i++) {
      const path: number[] = [0];
      let position = 0;
      for (let j = 1; j <= steps; j++) {
        position += (Math.random() - 0.5) * 2;
        path.push(position);
      }
      newPaths.push(path);
    }
    setPaths(newPaths);
    setCurrentStep(0);
  };

  useEffect(() => {
    generatePaths();
  }, [numPaths, steps]);

  const startAnimation = () => {
    setIsAnimating(true);
    setCurrentStep(0);
  };

  const stopAnimation = () => {
    setIsAnimating(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  useEffect(() => {
    if (isAnimating && currentStep < steps) {
      const timeout = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 30);
      return () => clearTimeout(timeout);
    } else if (currentStep >= steps) {
      setIsAnimating(false);
    }
  }, [isAnimating, currentStep, steps]);

  const finalPositions = paths.map(path => path[currentStep] || path[path.length - 1]);
  
  const bins: { [key: number]: number } = {};
  const binSize = 2;
  finalPositions.forEach(pos => {
    const bin = Math.floor(pos / binSize) * binSize;
    bins[bin] = (bins[bin] || 0) + 1;
  });
  
  const maxCount = Math.max(...Object.values(bins), 1);
  const minPos = Math.min(...finalPositions);
  const maxPos = Math.max(...finalPositions);

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6 rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">随机漫步模拟器</h3>
        <p className="text-slate-600">观察多条随机路径的演化过程，以及终点位置的分布规律</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            路径数量: {numPaths}
          </label>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={numPaths}
            onChange={(e) => {
              setNumPaths(parseInt(e.target.value));
              stopAnimation();
            }}
            className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
            disabled={isAnimating}
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>10</span>
            <span>200</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            步数: {steps}
          </label>
          <input
            type="range"
            min="50"
            max="200"
            step="10"
            value={steps}
            onChange={(e) => {
              setSteps(parseInt(e.target.value));
              stopAnimation();
            }}
            className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
            disabled={isAnimating}
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>50</span>
            <span>200</span>
          </div>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={startAnimation}
          disabled={isAnimating}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            isAnimating
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 shadow-lg'
          }`}
        >
          ▶ 开始动画
        </button>
        
        <button
          onClick={stopAnimation}
          disabled={!isAnimating}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            !isAnimating
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 shadow-lg'
          }`}
        >
          ⏸ 暂停
        </button>

        <button
          onClick={generatePaths}
          disabled={isAnimating}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            isAnimating
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 shadow-lg'
          }`}
        >
          🔄 重新生成
        </button>

        <div className="ml-auto bg-white px-4 py-3 rounded-lg shadow-sm">
          <div className="text-xs text-slate-600">当前步数</div>
          <div className="text-2xl font-bold text-indigo-700">{currentStep}/{steps}</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-4 rounded-lg shadow-sm">
          <h4 className="font-semibold text-slate-800 mb-3">随机漫步路径</h4>
          <svg viewBox="0 0 1000 400" className="w-full h-auto border border-slate-200 rounded">
            <g transform="translate(50, 200)">
              <line x1="0" y1="0" x2="900" y2="0" stroke="#e2e8f0" strokeWidth="2" />
              <line x1="0" y1="-150" x2="900" y2="-150" stroke="#fca5a5" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
              <line x1="0" y1="150" x2="900" y2="150" stroke="#fca5a5" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />

              <text x="450" y="30" className="text-xs fill-slate-600" textAnchor="middle">
                步数
              </text>
              <text x="-20" y="0" className="text-xs fill-slate-600" textAnchor="end">
                位置
              </text>

              {paths.map((path, pathIdx) => {
                const pathData = path.slice(0, currentStep + 1);
                const points = pathData.map((pos, step) => {
                  const x = (step / steps) * 880;
                  const y = Math.max(-145, Math.min(145, pos * 1.5));
                  return `${x},${y}`;
                }).join(' ');

                return (
                  <polyline
                    key={pathIdx}
                    points={points}
                    fill="none"
                    stroke={pathIdx === 0 ? '#ef4444' : '#3b82f6'}
                    strokeWidth={pathIdx === 0 ? '2.5' : '1'}
                    opacity={pathIdx === 0 ? '0.9' : '0.15'}
                    className="transition-all duration-100"
                  />
                );
              })}

              {currentStep === steps && paths.length > 0 && (
                <line
                  x1="900"
                  y1="-150"
                  x2="900"
                  y2="150"
                  stroke="#10b981"
                  strokeWidth="3"
                />
              )}
            </g>
          </svg>
          <p className="text-xs text-slate-600 mt-2 text-center">
            红色路径为高亮示例路径，蓝色为其他路径
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h4 className="font-semibold text-slate-800 mb-3">终点位置分布</h4>
          <svg viewBox="0 0 300 400" className="w-full h-auto border border-slate-200 rounded">
            <g transform="translate(150, 200)">
              <line x1="-120" y1="-150" x2="-120" y2="150" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="-120" y1="0" x2="130" y2="0" stroke="#cbd5e1" strokeWidth="2" />

              <text x="0" y="175" className="text-xs fill-slate-600" textAnchor="middle">
                频数
              </text>
              <text x="-135" y="0" className="text-xs fill-slate-600" textAnchor="middle" transform="rotate(-90, -135, 0)">
                位置
              </text>

              {Object.entries(bins).sort((a, b) => parseFloat(a[0]) - parseFloat(b[0])).map(([bin, count]) => {
                const binNum = parseFloat(bin);
                const y = Math.max(-145, Math.min(145, binNum * 1.5));
                const width = (count / maxCount) * 230;
                
                return (
                  <g key={bin}>
                    <rect
                      x="-120"
                      y={y - 2}
                      width={width}
                      height="4"
                      fill="#8b5cf6"
                      stroke="#7c3aed"
                      strokeWidth="0.5"
                      opacity="0.7"
                    />
                    {count > maxCount * 0.3 && (
                      <text
                        x={-120 + width + 5}
                        y={y + 2}
                        className="text-xs fill-purple-700 font-semibold"
                      >
                        {count}
                      </text>
                    )}
                  </g>
                );
              })}

              <line
                x1="-120"
                y1="0"
                x2="130"
                y2="0"
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              <text
                x="130"
                y="-5"
                className="text-xs fill-red-600 font-semibold"
              >
                μ=0
              </text>

              {currentStep === steps && (
                <path
                  d={(() => {
                    const normalPoints: string[] = [];
                    const mean = 0;
                    const std = Math.sqrt(steps / 2);
                    for (let pos = minPos; pos <= maxPos; pos += 0.5) {
                      const y = Math.max(-145, Math.min(145, pos * 1.5));
                      const normalValue = (1 / (std * Math.sqrt(2 * Math.PI))) * 
                                         Math.exp(-Math.pow(pos - mean, 2) / (2 * std * std));
                      const x = -120 + (normalValue / (1 / (std * Math.sqrt(2 * Math.PI)))) * 150;
                      normalPoints.push(`${x},${y}`);
                    }
                    return 'M ' + normalPoints.join(' L ');
                  })()}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                  opacity="0.8"
                />
              )}
            </g>
          </svg>
          <p className="text-xs text-slate-600 mt-2 text-center">
            {currentStep === steps && <span className="text-green-600 font-semibold">绿色虚线为理论高斯分布</span>}
          </p>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
        <h4 className="font-semibold text-slate-800 mb-2">✨ 观察现象</h4>
        <ul className="text-sm text-slate-700 space-y-1">
          <li>• <strong>随机性</strong>：单条路径的走向完全随机，难以预测</li>
          <li>• <strong>涌现规律</strong>：大量路径的终点位置呈现钟形分布</li>
          <li>• <strong>中心极限定理</strong>：随机漫步的终点位置趋向正态分布</li>
          <li>• <strong>对称性</strong>：分布关于起点（y=0）对称</li>
          <li>• <strong>步数影响</strong>：步数越多，分布越分散，方差 = 步数/2</li>
        </ul>
      </div>
    </div>
  );
};

export default RandomWalkSimulator;
