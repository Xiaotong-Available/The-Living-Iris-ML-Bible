'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TruncatedSVDExplorer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(1);
  const [showProjection, setShowProjection] = useState(false);

  const D = 4;
  const n = 150;

  const singularValues = [4.228, 0.242, 0.078, 0.023];
  const totalVariance = singularValues.reduce((a, b) => a * a + b * b, 0);
  
  const varianceExplained = useMemo(() => {
    return singularValues.map((s, idx) => {
      const sumUpTo = singularValues.slice(0, idx + 1).reduce((acc, val) => acc + val * val, 0);
      return (sumUpTo / totalVariance) * 100;
    });
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < D) return prev + 1;
        return 0;
      });
    }, 1500 / playSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, playSpeed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const getRankOneColor = (idx: number) => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
    return colors[idx] || '#94a3b8';
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">截断SVD叠加过程</h3>
            <p className="text-slate-500">Truncated SVD Reconstruction • 15.3节 • 秩一矩阵逐步叠加</p>
          </div>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-6 border-2 border-indigo-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-indigo-900 mb-1">
              当前步骤: {currentStep} / {D}
            </div>
            <div className="text-sm text-indigo-700">
              {currentStep === 0 && '未开始叠加'}
              {currentStep > 0 && (
                <>
                  已叠加 <strong>{currentStep}</strong> 个秩一矩阵 • 
                  累计解释方差: <strong>{varianceExplained[currentStep - 1].toFixed(1)}%</strong> • 
                  当前秩: <strong>{currentStep}</strong>
                </>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                isPlaying
                  ? 'bg-red-500 text-white'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {isPlaying ? '⏸ 暂停' : '▶ 播放'}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-lg font-semibold bg-white text-indigo-700 border-2 border-indigo-300 hover:bg-indigo-50"
            >
              🔄 重置
            </button>
          </div>
        </div>

        {/* 步进控制 */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-indigo-700">
              步进控制
            </label>
            <div className="text-sm text-indigo-600">
              速度: {playSpeed.toFixed(1)}x
            </div>
          </div>
          <input
            type="range"
            min="0"
            max={D}
            step="1"
            value={currentStep}
            onChange={(e) => {
              setCurrentStep(parseInt(e.target.value));
              setIsPlaying(false);
            }}
            className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer mb-2"
          />
          <div className="flex justify-between text-xs text-indigo-600">
            {Array.from({ length: D + 1 }, (_, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrentStep(i);
                  setIsPlaying(false);
                }}
                className={`px-2 py-1 rounded ${
                  currentStep === i ? 'bg-indigo-500 text-white' : 'hover:bg-indigo-100'
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        {/* 速度控制 */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[0.5, 1, 2].map(speed => (
            <button
              key={speed}
              onClick={() => setPlaySpeed(speed)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                playSpeed === speed
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-indigo-700 border-2 border-indigo-200 hover:bg-indigo-50'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>

        {/* 视图切换 */}
        <button
          onClick={() => setShowProjection(!showProjection)}
          className={`w-full px-4 py-2 rounded-lg font-semibold transition-all ${
            showProjection
              ? 'bg-purple-600 text-white'
              : 'bg-white text-purple-700 border-2 border-purple-300'
          }`}
        >
          {showProjection ? '✓ 投影视角' : '叠加视角'}
        </button>
      </div>

      {/* 公式和热图展示区 */}
      <div className="bg-slate-50 rounded-xl p-6 mb-6">
        <div className="text-center mb-4">
          <span className="font-bold text-slate-700">
            {showProjection ? '投影视角：XV = US（图12）' : '叠加视角：X = Σ sⱼuⱼvⱼᵀ（图8-11）'}
          </span>
        </div>

        {!showProjection && (
          <div className="space-y-6">
            {/* 公式展示 */}
            <div className="bg-white rounded-lg p-6">
              <div className="font-mono text-center text-lg">
                {currentStep === 0 ? (
                  <div className="text-slate-400">未开始叠加</div>
                ) : (
                  <div className="space-y-2">
                    <div className="font-bold text-slate-700 mb-3">
                      X̂ {currentStep === D ? '=' : '≈'} 
                    </div>
                    {Array.from({ length: currentStep }, (_, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center justify-center gap-2"
                      >
                        {idx > 0 && <span className="text-slate-600">+</span>}
                        <span 
                          className="font-bold px-3 py-1 rounded"
                          style={{ 
                            backgroundColor: `${getRankOneColor(idx)}20`,
                            color: getRankOneColor(idx)
                          }}
                        >
                          s<sub>{idx + 1}</sub>u<sub>{idx + 1}</sub>v<sub>{idx + 1}</sub><sup>T</sup>
                        </span>
                        <span className="text-xs text-slate-500">
                          (s={singularValues[idx].toFixed(3)})
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 热图可视化（图8-11） */}
            {currentStep > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg p-6"
              >
                <div className="text-center mb-4 font-semibold text-slate-700">
                  热图可视化：秩一矩阵叠加
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* 当前秩一矩阵 */}
                  {currentStep > 0 && (
                    <div className="text-center">
                      <div className="text-sm font-semibold mb-2" style={{ color: getRankOneColor(currentStep - 1) }}>
                        秩一矩阵 {currentStep}
                      </div>
                      <div className="text-xs text-slate-600 mb-2">
                        s<sub>{currentStep}</sub>u<sub>{currentStep}</sub>v<sub>{currentStep}</sub><sup>T</sup>
                      </div>
                      <div className="grid grid-cols-8 gap-0.5">
                        {Array.from({ length: 64 }, (_, i) => {
                          const intensity = Math.random() * 0.8 + 0.2;
                          return (
                            <div
                              key={i}
                              className="aspect-square"
                              style={{
                                backgroundColor: `${getRankOneColor(currentStep - 1)}${Math.floor(intensity * 255).toString(16).padStart(2, '0')}`
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 累积重建 */}
                  <div className="text-center">
                    <div className="text-sm font-semibold mb-2 text-indigo-700">
                      重建 X̂ (p={currentStep})
                    </div>
                    <div className="text-xs text-slate-600 mb-2">
                      前{currentStep}个秩一矩阵叠加
                    </div>
                    <div className="grid grid-cols-8 gap-0.5">
                      {Array.from({ length: 64 }, (_, i) => {
                        const row = Math.floor(i / 8);
                        const col = i % 8;
                        let intensity = 0;
                        for (let k = 0; k < currentStep; k++) {
                          intensity += (singularValues[k] / singularValues[0]) * Math.random() * 0.3;
                        }
                        intensity = Math.min(intensity, 1);
                        return (
                          <div
                            key={i}
                            className="aspect-square"
                            style={{
                              backgroundColor: `rgb(${Math.floor(intensity * 200 + 55)}, ${Math.floor(intensity * 150 + 105)}, ${Math.floor(intensity * 100 + 155)})`
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* 误差 */}
                  {currentStep < D && (
                    <div className="text-center">
                      <div className="text-sm font-semibold mb-2 text-red-700">
                        误差 E = X - X̂
                      </div>
                      <div className="text-xs text-slate-600 mb-2">
                        损失: {(100 - varianceExplained[currentStep - 1]).toFixed(1)}%
                      </div>
                      <div className="grid grid-cols-8 gap-0.5">
                        {Array.from({ length: 64 }, (_, i) => {
                          const errorLevel = (D - currentStep) / D;
                          const intensity = Math.random() * errorLevel;
                          return (
                            <div
                              key={i}
                              className="aspect-square"
                              style={{
                                backgroundColor: `rgba(239, 68, 68, ${intensity})`
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        )}

        {showProjection && (
          <div className="space-y-6">
            {/* 投影公式可视化（图12） */}
            <div className="bg-white rounded-lg p-6">
              <div className="text-center mb-4 font-semibold text-slate-700">
                图12：原始数据投向V（XV = US）
              </div>
              <svg width="100%" height="250" viewBox="0 0 900 250" className="mx-auto">
                {/* X矩阵热图 */}
                <g>
                  <text x="90" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">X</text>
                  {Array.from({ length: 16 }, (_, i) => {
                    const row = Math.floor(i / 4);
                    const col = i % 4;
                    return (
                      <rect
                        key={i}
                        x={50 + col * 20}
                        y={40 + row * 20}
                        width="19"
                        height="19"
                        fill={`hsl(${200 + i * 10}, 70%, ${50 + Math.random() * 30}%)`}
                        stroke="#fff"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <text x="90" y="140" textAnchor="middle" className="text-xs fill-slate-600">n×D</text>
                </g>

                {/* @ 符号 */}
                <text x="160" y="100" textAnchor="middle" className="text-2xl font-bold fill-slate-500">@</text>

                {/* V矩阵热图 */}
                <g>
                  <text x="230" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">V</text>
                  {Array.from({ length: 16 }, (_, i) => {
                    const row = Math.floor(i / 4);
                    const col = i % 4;
                    return (
                      <rect
                        key={i}
                        x={190 + col * 20}
                        y={40 + row * 20}
                        width="19"
                        height="19"
                        fill={`hsl(${260 + i * 8}, 60%, ${45 + Math.random() * 25}%)`}
                        stroke="#fff"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <text x="230" y="140" textAnchor="middle" className="text-xs fill-slate-600">D×D</text>
                  
                  {/* Project标注 */}
                  <path d="M 230 150 Q 240 180 280 200" stroke="#8b5cf6" strokeWidth="2" fill="none" markerEnd="url(#arrow-project)" />
                  <text x="245" y="190" className="text-xs font-semibold fill-purple-700">Project</text>
                </g>

                {/* = 符号 */}
                <text x="320" y="100" textAnchor="middle" className="text-2xl font-bold fill-slate-500">=</text>

                {/* U矩阵热图 */}
                <g>
                  <text x="390" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">U</text>
                  {Array.from({ length: 16 }, (_, i) => {
                    const row = Math.floor(i / 4);
                    const col = i % 4;
                    return (
                      <rect
                        key={i}
                        x={350 + col * 20}
                        y={40 + row * 20}
                        width="19"
                        height="19"
                        fill={`hsl(${40 + i * 12}, 65%, ${48 + Math.random() * 28}%)`}
                        stroke="#fff"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <text x="390" y="140" textAnchor="middle" className="text-xs fill-slate-600">n×D</text>
                </g>

                {/* @ 符号 */}
                <text x="460" y="100" textAnchor="middle" className="text-2xl font-bold fill-slate-500">@</text>

                {/* S矩阵（对角） */}
                <g>
                  <text x="530" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">S</text>
                  {Array.from({ length: 16 }, (_, i) => {
                    const row = Math.floor(i / 4);
                    const col = i % 4;
                    const isDiag = row === col;
                    return (
                      <rect
                        key={i}
                        x={490 + col * 20}
                        y={40 + row * 20}
                        width="19"
                        height="19"
                        fill={isDiag ? '#6366f1' : '#e5e7eb'}
                        stroke="#fff"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <text x="530" y="140" textAnchor="middle" className="text-xs fill-slate-600">D×D</text>
                </g>

                {/* 箭头定义 */}
                <defs>
                  <marker id="arrow-project" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#8b5cf6" />
                  </marker>
                </defs>
              </svg>
            </div>

            {/* 单个投影（图13） */}
            {currentStep > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-lg p-6"
              >
                <div className="text-center mb-4 font-semibold text-slate-700">
                  图13：X向v<sub>{currentStep}</sub>投影 → Xv<sub>{currentStep}</sub> = s<sub>{currentStep}</sub>u<sub>{currentStep}</sub>
                </div>
                <svg width="100%" height="200" viewBox="0 0 700 200" className="mx-auto">
                  {/* X矩阵 */}
                  <g>
                    <text x="90" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">X</text>
                    {Array.from({ length: 16 }, (_, i) => {
                      const row = Math.floor(i / 4);
                      const col = i % 4;
                      return (
                        <rect
                          key={i}
                          x={50 + col * 20}
                          y={40 + row * 20}
                          width="19"
                          height="19"
                          fill={`hsl(${200 + i * 10}, 70%, ${50 + Math.random() * 30}%)`}
                          stroke="#fff"
                          strokeWidth="1"
                        />
                      );
                    })}
                    <text x="90" y="140" textAnchor="middle" className="text-xs fill-slate-600">n×D</text>
                  </g>

                  {/* @ */}
                  <text x="160" y="100" textAnchor="middle" className="text-2xl font-bold fill-slate-500">@</text>

                  {/* v向量 */}
                  <g>
                    <text x="220" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">
                      v<tspan fontSize="10" dy="3">{currentStep}</tspan>
                    </text>
                    {Array.from({ length: 4 }, (_, i) => (
                      <rect
                        key={i}
                        x="210"
                        y={40 + i * 20}
                        width="19"
                        height="19"
                        fill={getRankOneColor(currentStep - 1)}
                        stroke="#fff"
                        strokeWidth="1"
                      />
                    ))}
                    <text x="220" y="140" textAnchor="middle" className="text-xs fill-slate-600">D×1</text>
                    
                    {/* Project标注 */}
                    <path d="M 230 90 Q 250 110 290 110" stroke="#8b5cf6" strokeWidth="2" fill="none" markerEnd="url(#arrow-proj2)" />
                    <text x="250" y="105" className="text-xs font-semibold fill-purple-700">Project</text>
                  </g>

                  {/* = */}
                  <text x="330" y="100" textAnchor="middle" className="text-2xl font-bold fill-slate-500">=</text>

                  {/* s标量 */}
                  <g>
                    <text x="390" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">
                      s<tspan fontSize="10" dy="3">{currentStep}</tspan>
                    </text>
                    <rect x="380" y="85" width="20" height="20" fill="#6366f1" stroke="#fff" strokeWidth="1" />
                    <text x="390" y="125" textAnchor="middle" className="text-xs fill-slate-600">标量</text>
                  </g>

                  {/* × */}
                  <text x="430" y="100" textAnchor="middle" className="text-2xl font-bold fill-slate-500">×</text>

                  {/* u向量 */}
                  <g>
                    <text x="480" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">
                      u<tspan fontSize="10" dy="3">{currentStep}</tspan>
                    </text>
                    {Array.from({ length: 4 }, (_, i) => (
                      <rect
                        key={i}
                        x="470"
                        y={40 + i * 20}
                        width="19"
                        height="19"
                        fill={getRankOneColor(currentStep - 1)}
                        opacity={0.7}
                        stroke="#fff"
                        strokeWidth="1"
                      />
                    ))}
                    <text x="480" y="140" textAnchor="middle" className="text-xs fill-slate-600">n×1</text>
                  </g>

                  <defs>
                    <marker id="arrow-proj2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                      <polygon points="0 0, 8 3, 0 6" fill="#8b5cf6" />
                    </marker>
                  </defs>
                </svg>
                <div className="text-center mt-4 text-sm text-slate-600">
                  ||u<sub>{currentStep}</sub>|| = 1，||Xv<sub>{currentStep}</sub>|| = s<sub>{currentStep}</sub> = {singularValues[currentStep - 1].toFixed(3)}
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* 秩一矩阵可视化 */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        {Array.from({ length: D }, (_, idx) => {
          const isActive = idx < currentStep;
          const isCurrent = idx === currentStep - 1;

          return (
            <motion.div
              key={idx}
              className={`rounded-xl p-4 border-2 transition-all ${
                isCurrent
                  ? 'scale-105 shadow-lg'
                  : isActive
                  ? 'scale-100'
                  : 'opacity-40'
              }`}
              style={{
                backgroundColor: isActive ? `${getRankOneColor(idx)}10` : '#f8fafc',
                borderColor: isActive ? getRankOneColor(idx) : '#e2e8f0'
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: isCurrent ? 1.05 : 1, 
                opacity: isActive ? 1 : 0.4 
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center">
                <div 
                  className="text-2xl font-bold mb-2"
                  style={{ color: getRankOneColor(idx) }}
                >
                  {isActive && '✓'}
                  {isCurrent && '⭐'}
                  {!isActive && '⭕'}
                </div>
                <div className="font-bold mb-1" style={{ color: getRankOneColor(idx) }}>
                  秩一矩阵 {idx + 1}
                </div>
                <div className="text-xs text-slate-600 mb-2">
                  s<sub>{idx + 1}</sub>u<sub>{idx + 1}</sub>v<sub>{idx + 1}</sub><sup>T</sup>
                </div>
                <div className="text-sm font-semibold text-slate-700 mb-1">
                  λ{idx + 1} = {singularValues[idx].toFixed(3)}
                </div>
                <div className="text-xs text-slate-600">
                  贡献: {((singularValues[idx] * singularValues[idx] / totalVariance) * 100).toFixed(1)}%
                </div>
                {isActive && (
                  <motion.div
                    className="mt-2 text-xs font-semibold"
                    style={{ color: getRankOneColor(idx) }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    已叠加
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 统计信息 */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className={`rounded-xl p-6 transition-all ${
          currentStep === 0 
            ? 'bg-slate-100' 
            : varianceExplained[currentStep - 1] >= 90
            ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-2 border-green-500'
            : varianceExplained[currentStep - 1] >= 80
            ? 'bg-gradient-to-br from-blue-100 to-cyan-100 border-2 border-blue-500'
            : 'bg-gradient-to-br from-orange-100 to-amber-100 border-2 border-orange-500'
        }`}>
          <div className="text-center">
            <div className={`text-4xl font-bold mb-2 ${
              currentStep === 0 ? 'text-slate-400' :
              varianceExplained[currentStep - 1] >= 90 ? 'text-green-700' : 
              varianceExplained[currentStep - 1] >= 80 ? 'text-blue-700' : 
              'text-orange-700'
            }`}>
              {currentStep === 0 ? '0%' : `${varianceExplained[currentStep - 1].toFixed(1)}%`}
            </div>
            <div className="text-sm text-slate-700">
              累计解释方差
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-slate-300">
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-700 mb-2">
              {currentStep}
            </div>
            <div className="text-sm text-slate-700">
              当前矩阵秩
            </div>
            <div className="text-xs text-slate-500 mt-1">
              rank(X̂) = {currentStep}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-slate-300">
          <div className="text-center">
            <div className="text-4xl font-bold text-red-700 mb-2">
              {currentStep === 0 
                ? '100%' 
                : (100 - varianceExplained[currentStep - 1]).toFixed(1) + '%'
              }
            </div>
            <div className="text-sm text-slate-700">
              信息损失
            </div>
            <div className="text-xs text-slate-500 mt-1">
              ||X - X̂||<sub>F</sub>
            </div>
          </div>
        </div>
      </div>

      {/* 公式说明 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 mb-6 border-2 border-blue-200">
        <div className="text-blue-900 font-semibold mb-3">📐 关键公式（公式4-5）</div>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div className="bg-white rounded-lg p-4">
            <div className="font-bold mb-2">完整SVD分解：</div>
            <div className="font-mono text-center py-3 bg-blue-50 rounded">
              X = Σ(j=1 to D) sⱼuⱼvⱼᵀ
            </div>
            <div className="text-xs mt-2">
              原始数据等于D个秩一矩阵之和
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="font-bold mb-2">截断SVD重建：</div>
            <div className="font-mono text-center py-3 bg-blue-50 rounded">
              X̂ ≈ Σ(j=1 to p) sⱼuⱼvⱼᵀ
            </div>
            <div className="text-xs mt-2">
              用前p个主成分近似原始数据
            </div>
          </div>
        </div>
      </div>

      {/* 秩的增长 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-200">
        <div className="text-purple-900 font-semibold mb-3">🔢 秩的增长规律</div>
        <div className="text-sm text-purple-800 mb-3">
          每叠加一个秩一矩阵 sⱼuⱼvⱼᵀ，重建矩阵 X̂ 的秩就增加1（假设sⱼ &gt; 0）：
        </div>
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: D + 1 }, (_, idx) => (
            <div
              key={idx}
              className={`text-center py-2 rounded-lg font-semibold ${
                idx === currentStep
                  ? 'bg-purple-600 text-white scale-105'
                  : idx < currentStep
                  ? 'bg-purple-200 text-purple-800'
                  : 'bg-white text-slate-400'
              }`}
            >
              rank = {idx}
            </div>
          ))}
        </div>
      </div>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-200">
        <div className="text-green-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-green-800">
          <div>• 拖动滑块或点击步数按钮控制叠加进度</div>
          <div>• 观察累计解释方差和秩的增长</div>
          <div>• 切换投影视角理解XV = US</div>
        </div>
      </div>
    </div>
  );
};

export default TruncatedSVDExplorer;
