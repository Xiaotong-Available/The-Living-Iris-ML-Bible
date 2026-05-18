'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type AnimationStep = 'distance' | 'square' | 'gaussian';

const DistanceToKernelAnimation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [gamma, setGamma] = useState(1.0);
  const [highlightCell, setHighlightCell] = useState<[number, number] | null>(null);

  const points = [
    { id: 0, x: 1.2, y: 0.8, color: '#3b82f6' },
    { id: 1, x: 2.5, y: 1.5, color: '#10b981' },
    { id: 2, x: 1.8, y: 2.3, color: '#f59e0b' },
    { id: 3, x: 3.0, y: 2.0, color: '#ef4444' }
  ];

  const steps = [
    { phase: 'distance', desc: '步骤1：计算欧氏距离' },
    { phase: 'square', desc: '步骤2：平方得距离²' },
    { phase: 'gaussian', desc: '步骤3：应用高斯核函数' }
  ];

  const totalSteps = points.length * points.length;

  const calculateDistance = (i: number, j: number) => {
    const dx = points[i].x - points[j].x;
    const dy = points[i].y - points[j].y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const calculateDistanceSquared = (i: number, j: number) => {
    const dx = points[i].x - points[j].x;
    const dy = points[i].y - points[j].y;
    return dx * dx + dy * dy;
  };

  const calculateGaussian = (distSquared: number) => {
    return Math.exp(-gamma * distSquared);
  };

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed, totalSteps]);

  useEffect(() => {
    const i = Math.floor(currentStep / points.length);
    const j = currentStep % points.length;
    setHighlightCell([i, j]);
  }, [currentStep, points.length]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setHighlightCell(null);
  };

  const getCurrentPhase = (): AnimationStep => {
    const progress = currentStep / totalSteps;
    if (progress < 0.33) return 'distance';
    if (progress < 0.66) return 'square';
    return 'gaussian';
  };

  const currentPhase = getCurrentPhase();
  const i = highlightCell ? highlightCell[0] : 0;
  const j = highlightCell ? highlightCell[1] : 0;

  const dist = calculateDistance(i, j);
  const distSq = calculateDistanceSquared(i, j);
  const gaussian = calculateGaussian(distSq);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔄</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">距离→核矩阵计算过程</h3>
            <p className="text-slate-500">图5-7：逐步动画演示</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {isPlaying ? '⏸ 暂停' : '▶ 播放'}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              🔄 重置
            </button>
            <div className="text-sm text-slate-700">
              进度: {currentStep + 1} / {totalSteps}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="text-sm text-slate-700">
              速度: {speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-24"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="text-sm font-semibold text-blue-700 mb-2">
            {steps[Math.floor(currentStep / (totalSteps / 3))].desc}
          </div>
          <div className="text-xs text-slate-600">
            当前计算: 点 {i} → 点 {j}
          </div>
        </div>

        {currentPhase === 'distance' && highlightCell && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded-r-lg"
          >
            <div className="text-sm font-mono">
              d({i},{j}) = √[(x{i} - x{j})² + (y{i} - y{j})²]
            </div>
            <div className="text-lg font-bold text-blue-700 mt-2">
              = {dist.toFixed(3)}
            </div>
          </motion.div>
        )}

        {currentPhase === 'square' && highlightCell && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded-r-lg"
          >
            <div className="text-sm font-mono">
              d²({i},{j}) = {dist.toFixed(3)}² = {distSq.toFixed(3)}
            </div>
          </motion.div>
        )}

        {currentPhase === 'gaussian' && highlightCell && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-50 border-l-4 border-green-500 p-3 rounded-r-lg"
          >
            <div className="text-sm font-mono">
              K({i},{j}) = exp(-γ × {distSq.toFixed(3)})
            </div>
            <div className="text-sm font-mono mt-1">
              = exp(-{gamma} × {distSq.toFixed(3)})
            </div>
            <div className="text-lg font-bold text-green-700 mt-2">
              = {gaussian.toFixed(4)}
            </div>
          </motion.div>
        )}

        <div className="mt-4">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            γ (gamma): {gamma.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={gamma}
            onChange={(e) => setGamma(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            {currentPhase === 'distance' && '图5：散点图与欧氏距离'}
            {currentPhase === 'square' && '图6：距离平方矩阵'}
            {currentPhase === 'gaussian' && '图7：高斯核矩阵'}
          </h4>
          
          <svg width="100%" height="280" viewBox="0 0 400 280">
            <rect x="20" y="20" width="240" height="240" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            
            {points.map((p1, idx1) =>
              points.map((p2, idx2) => {
                if (idx1 >= idx2) return null;
                const isHighlight = highlightCell && 
                  ((highlightCell[0] === idx1 && highlightCell[1] === idx2) ||
                   (highlightCell[0] === idx2 && highlightCell[1] === idx1));
                return (
                  <line
                    key={`${idx1}-${idx2}`}
                    x1={20 + p1.x * 60}
                    y1={20 + p1.y * 60}
                    x2={20 + p2.x * 60}
                    y2={20 + p2.y * 60}
                    stroke={isHighlight ? '#ef4444' : '#cbd5e1'}
                    strokeWidth={isHighlight ? 2 : 1}
                    strokeDasharray={isHighlight ? '0' : '3,3'}
                  />
                );
              })
            )}
            
            {points.map((p, idx) => (
              <g key={idx}>
                <motion.circle
                  cx={20 + p.x * 60}
                  cy={20 + p.y * 60}
                  r={highlightCell && (highlightCell[0] === idx || highlightCell[1] === idx) ? 8 : 6}
                  fill={p.color}
                  stroke="white"
                  strokeWidth="2"
                  animate={{
                    scale: highlightCell && (highlightCell[0] === idx || highlightCell[1] === idx) ? 1.3 : 1
                  }}
                />
                <text
                  x={20 + p.x * 60}
                  y={20 + p.y * 60 - 15}
                  textAnchor="middle"
                  className="text-xs font-bold"
                  fill={p.color}
                >
                  x{idx}
                </text>
              </g>
            ))}

            {highlightCell && currentPhase === 'distance' && (
              <motion.text
                x="270"
                y="140"
                className="text-xs fill-red-600 font-bold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                d = {dist.toFixed(2)}
              </motion.text>
            )}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            矩阵热图（4×4）
          </h4>
          
          <svg width="100%" height="280" viewBox="0 0 300 280">
            {points.map((_, i) =>
              points.map((_, j) => {
                let value = 0;
                if (currentPhase === 'distance') {
                  value = calculateDistance(i, j) / 3;
                } else if (currentPhase === 'square') {
                  value = calculateDistanceSquared(i, j) / 9;
                } else {
                  value = calculateGaussian(calculateDistanceSquared(i, j));
                }
                
                const isHighlight = highlightCell && highlightCell[0] === i && highlightCell[1] === j;
                const isFilled = currentStep >= i * points.length + j;
                
                const color = isFilled
                  ? (currentPhase === 'distance' ? `rgba(59, 130, 246, ${value})` :
                     currentPhase === 'square' ? `rgba(147, 51, 234, ${value})` :
                     `rgba(16, 185, 129, ${value})`)
                  : '#f1f5f9';
                
                return (
                  <g key={`${i}-${j}`}>
                    <motion.rect
                      x={30 + j * 60}
                      y={30 + i * 60}
                      width={55}
                      height={55}
                      fill={color}
                      stroke={isHighlight ? '#ef4444' : '#cbd5e1'}
                      strokeWidth={isHighlight ? 3 : 1}
                      animate={{
                        scale: isHighlight ? 1.1 : 1
                      }}
                    />
                    {isFilled && (
                      <text
                        x={30 + j * 60 + 27.5}
                        y={30 + i * 60 + 32}
                        textAnchor="middle"
                        className="text-xs font-mono"
                        fill={value > 0.5 ? 'white' : 'black'}
                      >
                        {value.toFixed(2)}
                      </text>
                    )}
                  </g>
                );
              })
            )}
            
            {points.map((_, idx) => (
              <g key={`label-${idx}`}>
                <text x={57.5 + idx * 60} y="20" textAnchor="middle" className="text-xs fill-slate-600">
                  {idx}
                </text>
                <text x="15" y={57.5 + idx * 60} textAnchor="middle" className="text-xs fill-slate-600">
                  {idx}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-4 rounded-r-lg">
        <p className="text-sm text-green-900">
          <strong>🎯 过程揭示：</strong>
          (1) 从散点图计算所有点对的欧氏距离；
          (2) 平方得到距离²矩阵（避免开方运算）；
          (3) 应用高斯核κ(xⁱ,xʲ)=exp(-γ·||xⁱ-xʲ||²)，将距离转换为相似度。
          γ越大，核函数衰减越快，只有非常近的点才相似。
        </p>
      </div>
    </div>
  );
};

export default DistanceToKernelAnimation;
