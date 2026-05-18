'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MatrixMultiplicationAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [highlightPhase, setHighlightPhase] = useState<'row' | 'col' | 'mult' | 'sum' | 'done'>('row');
  const [currentElement, setCurrentElement] = useState<{row: number, col: number} | null>(null);

  const T = [[0.7, 0.2], [0.3, 0.8]];
  const pi = [0.6, 0.4];

  const computeNextState = () => {
    return [
      T[0][0] * pi[0] + T[0][1] * pi[1],
      T[1][0] * pi[0] + T[1][1] * pi[1]
    ];
  };

  const nextState = computeNextState();

  const animationSequence = [
    { phase: 'row', row: 0, col: null, desc: '选择第1行计算 π\'₁' },
    { phase: 'mult', row: 0, col: 0, desc: `0.7 × 0.6 = ${(T[0][0] * pi[0]).toFixed(3)}` },
    { phase: 'mult', row: 0, col: 1, desc: `0.2 × 0.4 = ${(T[0][1] * pi[1]).toFixed(3)}` },
    { phase: 'sum', row: 0, col: null, desc: `π\'₁ = ${(T[0][0] * pi[0]).toFixed(3)} + ${(T[0][1] * pi[1]).toFixed(3)} = ${nextState[0].toFixed(3)}` },
    { phase: 'row', row: 1, col: null, desc: '选择第2行计算 π\'₂' },
    { phase: 'mult', row: 1, col: 0, desc: `0.3 × 0.6 = ${(T[1][0] * pi[0]).toFixed(3)}` },
    { phase: 'mult', row: 1, col: 1, desc: `0.3 × 0.4 = ${(T[1][1] * pi[1]).toFixed(3)}` },
    { phase: 'sum', row: 1, col: null, desc: `π\'₂ = ${(T[1][0] * pi[0]).toFixed(3)} + ${(T[1][1] * pi[1]).toFixed(3)} = ${nextState[1].toFixed(3)}` },
    { phase: 'done', row: null, col: null, desc: '矩阵乘法完成！' }
  ];

  const maxSteps = animationSequence.length;

  useEffect(() => {
    if (isPlaying && currentStep < maxSteps - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        const seq = animationSequence[currentStep + 1];
        setHighlightPhase(seq.phase as any);
        if (seq.row !== null && seq.col !== null) {
          setCurrentElement({ row: seq.row, col: seq.col });
        } else {
          setCurrentElement(null);
        }
      }, 1500 / animationSpeed);
      return () => clearTimeout(timer);
    } else if (currentStep >= maxSteps - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, animationSpeed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setHighlightPhase('row');
    setCurrentElement(null);
  };

  const cellSize = 70;
  const spacing = 15;

  const isHighlighted = (i: number, j: number) => {
    const seq = animationSequence[currentStep];
    if (seq.phase === 'row') return i === seq.row;
    if (seq.phase === 'mult' || seq.phase === 'sum') {
      if (seq.col !== null) return i === seq.row && j === seq.col;
      return i === seq.row;
    }
    return false;
  };

  const isVectorHighlighted = (idx: number) => {
    const seq = animationSequence[currentStep];
    if (seq.phase === 'mult' && seq.col !== null) return idx === seq.col;
    return false;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-purple-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">矩阵乘法动画：逐步计算过程</h3>
        <p className="text-sm text-slate-600">
          观察转移矩阵T与状态向量π的每个元素如何相乘并求和
        </p>
      </div>

      {/* 警告提示 */}
      <AnimatePresence>
        {currentStep > 0 && currentStep < maxSteps - 1 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-4 bg-blue-50 border-2 border-blue-400 rounded-lg p-4"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">💡</span>
              <span className="text-blue-900 font-semibold">{animationSequence[currentStep].desc}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 转移矩阵 T */}
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-5 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-3 text-sm">转移矩阵 T</h4>
          <svg width="200" height="200" className="mx-auto">
            {T.map((row, i) => row.map((val, j) => {
              const highlighted = isHighlighted(i, j);
              return (
                <g key={`${i}-${j}`}>
                  <motion.rect
                    x={j * (cellSize + spacing) + 20}
                    y={i * (cellSize + spacing) + 20}
                    width={cellSize}
                    height={cellSize}
                    fill={highlighted ? '#FCD34D' : `rgba(139, 92, 246, ${val})`}
                    stroke={highlighted ? '#F59E0B' : '#7C3AED'}
                    strokeWidth={highlighted ? 4 : 2}
                    rx={6}
                    animate={{
                      scale: highlighted ? 1.1 : 1,
                      fill: highlighted ? '#FCD34D' : `rgba(139, 92, 246, ${val})`
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <text
                    x={j * (cellSize + spacing) + 20 + cellSize / 2}
                    y={i * (cellSize + spacing) + 20 + cellSize / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={`font-bold text-xl ${highlighted ? 'fill-amber-900' : 'fill-white'}`}
                  >
                    {val.toFixed(1)}
                  </text>
                  
                  {/* 脉冲动画 */}
                  {highlighted && currentElement && currentElement.row === i && currentElement.col === j && (
                    <motion.circle
                      cx={j * (cellSize + spacing) + 20 + cellSize / 2}
                      cy={i * (cellSize + spacing) + 20 + cellSize / 2}
                      r={cellSize / 2 + 5}
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth={3}
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </g>
              );
            }))}
            
            {/* 矩阵标签 */}
            <text x="100" y="10" textAnchor="middle" className="text-sm font-bold fill-purple-900">
              T (2×2)
            </text>
          </svg>
        </div>

        {/* 乘号 */}
        <div className="flex items-center justify-center">
          <motion.div
            className="text-6xl font-bold text-slate-400"
            animate={{ scale: currentStep > 0 ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 0.5 }}
          >
            ×
          </motion.div>
        </div>

        {/* 状态向量 π */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-5 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-3 text-sm">状态向量 π</h4>
          <svg width="120" height="200" className="mx-auto">
            {pi.map((val, i) => {
              const highlighted = isVectorHighlighted(i);
              return (
                <g key={i}>
                  <motion.rect
                    x={20}
                    y={i * (cellSize + spacing) + 20}
                    width={cellSize}
                    height={cellSize}
                    fill={highlighted ? '#FCD34D' : `rgba(59, 130, 246, ${val})`}
                    stroke={highlighted ? '#F59E0B' : '#3B82F6'}
                    strokeWidth={highlighted ? 4 : 2}
                    rx={6}
                    animate={{
                      scale: highlighted ? 1.1 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <text
                    x={20 + cellSize / 2}
                    y={i * (cellSize + spacing) + 20 + cellSize / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={`font-bold text-xl ${highlighted ? 'fill-amber-900' : 'fill-white'}`}
                  >
                    {val.toFixed(1)}
                  </text>
                  
                  {highlighted && (
                    <motion.circle
                      cx={20 + cellSize / 2}
                      cy={i * (cellSize + spacing) + 20 + cellSize / 2}
                      r={cellSize / 2 + 5}
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth={3}
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </g>
              );
            })}
            
            <text x="55" y="10" textAnchor="middle" className="text-sm font-bold fill-blue-900">
              π (2×1)
            </text>
          </svg>
        </div>
      </div>

      {/* 等号和结果 */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="text-4xl font-bold text-slate-400">=</div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-3 text-sm text-center">结果向量 π'</h4>
          <svg width="120" height="200">
            {nextState.map((val, i) => {
              const seq = animationSequence[currentStep];
              const isComputed = seq.phase === 'sum' && seq.row === i || seq.phase === 'done' || (seq.row !== null && seq.row > i);
              return (
                <g key={i}>
                  <AnimatePresence>
                    {isComputed && (
                      <motion.g
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, type: 'spring' }}
                      >
                        <rect
                          x={20}
                          y={i * (cellSize + spacing) + 20}
                          width={cellSize}
                          height={cellSize}
                          fill={`rgba(16, 185, 129, ${val})`}
                          stroke="#10B981"
                          strokeWidth={2}
                          rx={6}
                        />
                        <text
                          x={20 + cellSize / 2}
                          y={i * (cellSize + spacing) + 20 + cellSize / 2}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-white font-bold text-xl"
                        >
                          {val.toFixed(2)}
                        </text>
                      </motion.g>
                    )}
                  </AnimatePresence>
                  
                  {!isComputed && (
                    <g>
                      <rect
                        x={20}
                        y={i * (cellSize + spacing) + 20}
                        width={cellSize}
                        height={cellSize}
                        fill="#F1F5F9"
                        stroke="#CBD5E1"
                        strokeWidth={2}
                        strokeDasharray="5,5"
                        rx={6}
                      />
                      <text
                        x={20 + cellSize / 2}
                        y={i * (cellSize + spacing) + 20 + cellSize / 2}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-slate-400 font-bold text-xl"
                      >
                        ?
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
            
            <text x="55" y="10" textAnchor="middle" className="text-sm font-bold fill-green-900">
              π' (2×1)
            </text>
          </svg>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="mt-6 bg-slate-50 p-5 rounded-lg">
        <h4 className="font-semibold text-slate-800 mb-3">⚙️ 控制面板</h4>
        <div className="space-y-3">
          <div className="flex gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={currentStep >= maxSteps - 1}
              className="flex-1 px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-all"
            >
              {isPlaying ? '⏸ 暂停' : '▶ 播放'}
            </button>
            <button
              onClick={handleReset}
              className="flex-1 px-4 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all"
            >
              🔄 重置
            </button>
          </div>

          <div className="bg-white p-3 rounded">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-slate-600">步骤进度</span>
              <span className="text-xs font-mono text-purple-700">
                {currentStep + 1} / {maxSteps}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                animate={{ width: `${((currentStep + 1) / maxSteps) * 100}%` }}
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
              max="2"
              step="0.5"
              value={animationSpeed}
              onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* 关键洞察 */}
      <div className="mt-4 bg-indigo-50 p-4 rounded-lg">
        <h4 className="font-semibold text-indigo-900 mb-2 text-sm">💡 矩阵乘法规则</h4>
        <ul className="text-xs text-slate-700 space-y-1">
          <li>• <strong>第i个元素</strong>：用矩阵T的第i行与向量π逐元素相乘再求和</li>
          <li>• <strong>点积运算</strong>：π'₁ = T[0,0]×π[0] + T[0,1]×π[1]</li>
          <li>• <strong>概率守恒</strong>：π'₁ + π'₂ = 1（转移矩阵每列和为1）</li>
          <li>• <strong>物理意义</strong>：每次计算是从旧状态按概率"流向"新状态</li>
        </ul>
      </div>
    </div>
  );
}
