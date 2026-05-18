'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StateVectorTransition() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [showCalculation, setShowCalculation] = useState(false);

  const T = [[0.7, 0.2], [0.3, 0.8]];
  const initialState = [0.6, 0.4];

  // 计算多步转移
  const computeStates = (steps: number) => {
    const states = [initialState];
    let currentState = [...initialState];
    
    for (let i = 0; i < steps; i++) {
      const newState = [
        T[0][0] * currentState[0] + T[0][1] * currentState[1],
        T[1][0] * currentState[0] + T[1][1] * currentState[1]
      ];
      states.push(newState);
      currentState = newState;
    }
    
    return states;
  };

  const maxSteps = 8;
  const allStates = computeStates(maxSteps);

  useEffect(() => {
    if (isPlaying && currentStep < maxSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1000 / animationSpeed);
      return () => clearTimeout(timer);
    } else if (currentStep >= maxSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, animationSpeed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const cellSize = 60;
  const spacing = 10;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">状态向量转移动画</h3>
        <p className="text-sm text-slate-600">
          观察转移矩阵如何将状态向量从 π<sub>{currentStep}</sub> 转换到 π<sub>{currentStep + 1}</sub>
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* 矩阵可视化 */}
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-5 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3 text-sm">转移矩阵 T</h4>
            <svg width="160" height="160" className="mx-auto">
              {T.map((row, i) => row.map((val, j) => (
                <g key={`${i}-${j}`}>
                  <rect
                    x={j * (cellSize + spacing) + 20}
                    y={i * (cellSize + spacing) + 20}
                    width={cellSize}
                    height={cellSize}
                    fill={`rgba(139, 92, 246, ${val})`}
                    stroke="#7C3AED"
                    strokeWidth={2}
                    rx={4}
                  />
                  <text
                    x={j * (cellSize + spacing) + 20 + cellSize / 2}
                    y={i * (cellSize + spacing) + 20 + cellSize / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-white font-bold text-lg"
                  >
                    {val.toFixed(1)}
                  </text>
                </g>
              )))}
            </svg>
          </div>

          {/* 当前状态向量 */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-5 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3 text-sm">
              当前状态 π<sub>{currentStep}</sub>
            </h4>
            <svg width="120" height="160" className="mx-auto">
              {allStates[currentStep].map((val, i) => (
                <g key={i}>
                  <motion.rect
                    x={20}
                    y={i * (cellSize + spacing) + 20}
                    width={cellSize}
                    height={cellSize}
                    fill={`rgba(59, 130, 246, ${val})`}
                    stroke="#3B82F6"
                    strokeWidth={2}
                    rx={4}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  />
                  <text
                    x={20 + cellSize / 2}
                    y={i * (cellSize + spacing) + 20 + cellSize / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-white font-bold text-base"
                  >
                    {val.toFixed(3)}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* 下一状态向量 */}
          <AnimatePresence>
            {currentStep < maxSteps && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-lg"
              >
                <h4 className="font-semibold text-green-900 mb-3 text-sm">
                  下一状态 π<sub>{currentStep + 1}</sub>
                </h4>
                <svg width="120" height="160" className="mx-auto">
                  {allStates[currentStep + 1].map((val, i) => (
                    <g key={i}>
                      <motion.rect
                        x={20}
                        y={i * (cellSize + spacing) + 20}
                        width={cellSize}
                        height={cellSize}
                        fill={`rgba(16, 185, 129, ${val})`}
                        stroke="#10B981"
                        strokeWidth={2}
                        rx={4}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.1 + 0.3 }}
                      />
                      <text
                        x={20 + cellSize / 2}
                        y={i * (cellSize + spacing) + 20 + cellSize / 2}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-white font-bold text-base"
                      >
                        {val.toFixed(3)}
                      </text>
                    </g>
                  ))}
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-4">
          {/* 控制面板 */}
          <div className="bg-slate-50 p-5 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">⚙️ 控制面板</h4>
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={currentStep >= maxSteps}
                  className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-all"
                >
                  {isPlaying ? '⏸ 暂停' : '▶ 播放'}
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all"
                >
                  🔄 重置
                </button>
              </div>

              <div className="bg-white p-3 rounded">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-slate-600">步骤进度</span>
                  <span className="text-xs font-mono text-purple-700">
                    {currentStep} / {maxSteps}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentStep / maxSteps) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-medium text-slate-700">播放速度</label>
                  <span className="text-xs text-slate-600">{animationSpeed}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={animationSpeed}
                  onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* 计算过程 */}
          <div className="bg-amber-50 rounded-lg overflow-hidden">
            <button
              onClick={() => setShowCalculation(!showCalculation)}
              className="w-full p-4 text-left font-semibold text-amber-900 hover:bg-amber-100 transition-all flex items-center justify-between"
            >
              <span>📐 计算详情</span>
              <span className="text-sm">{showCalculation ? '▼' : '▶'}</span>
            </button>

            <AnimatePresence>
              {showCalculation && currentStep < maxSteps && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 pb-4"
                >
                  <div className="bg-white p-4 rounded space-y-2 text-sm">
                    <div className="font-semibold text-slate-800">
                      π<sub>{currentStep + 1}</sub> = T · π<sub>{currentStep}</sub>
                    </div>
                    
                    <div className="font-mono text-xs text-slate-600 space-y-1">
                      <div>π₁ = {T[0][0]} × {allStates[currentStep][0].toFixed(3)} + {T[0][1]} × {allStates[currentStep][1].toFixed(3)}</div>
                      <div className="ml-6">= {allStates[currentStep + 1][0].toFixed(3)}</div>
                      
                      <div className="mt-2">π₂ = {T[1][0]} × {allStates[currentStep][0].toFixed(3)} + {T[1][1]} × {allStates[currentStep][1].toFixed(3)}</div>
                      <div className="ml-6">= {allStates[currentStep + 1][1].toFixed(3)}</div>
                    </div>

                    <div className="text-xs text-slate-500 pt-2 border-t">
                      验证概率和: {(allStates[currentStep + 1][0] + allStates[currentStep + 1][1]).toFixed(3)} = 1.000
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 演化历史 */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-5 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">📊 状态演化历史</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {allStates.slice(0, currentStep + 1).map((state, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`flex items-center gap-3 p-2 rounded ${
                    idx === currentStep ? 'bg-purple-100 border-2 border-purple-400' : 'bg-white'
                  }`}
                >
                  <span className="text-xs font-semibold text-slate-600 w-8">
                    π<sub>{idx}</sub>:
                  </span>
                  <div className="flex-1 flex gap-2">
                    <div className="flex-1 bg-slate-200 rounded-full h-4 overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${state[0] * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono w-12">{state[0].toFixed(2)}</span>
                  </div>
                  <div className="flex-1 flex gap-2">
                    <div className="flex-1 bg-slate-200 rounded-full h-4 overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{ width: `${state[1] * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono w-12">{state[1].toFixed(2)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 关键观察 */}
          <div className="bg-indigo-50 p-4 rounded-lg">
            <h4 className="font-semibold text-indigo-900 mb-2 text-sm">💡 关键观察</h4>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• 状态向量的和始终保持为 1（概率守恒）</li>
              <li>• 每次转移都是线性变换：π' = T·π</li>
              <li>• 多步转移等价于矩阵幂：π<sub>n</sub> = T<sup>n</sup>·π<sub>0</sub></li>
              <li>• 观察状态如何逐渐接近稳态分布</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
