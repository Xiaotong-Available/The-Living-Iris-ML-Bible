'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SteadyStateConvergence() {
  const [selectedInitial, setSelectedInitial] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [showAllTrajectories, setShowAllTrajectories] = useState(false);

  const T = [[0.7, 0.2], [0.3, 0.8]];
  
  // 多个初始状态
  const initialStates = useMemo(() => [
    { state: [1.0, 0.0], label: '[1, 0]', color: '#EF4444' },
    { state: [0.8, 0.2], label: '[0.8, 0.2]', color: '#F59E0B' },
    { state: [0.6, 0.4], label: '[0.6, 0.4]', color: '#10B981' },
    { state: [0.5, 0.5], label: '[0.5, 0.5]', color: '#3B82F6' },
    { state: [0.4, 0.6], label: '[0.4, 0.6]', color: '#8B5CF6' },
    { state: [0.2, 0.8], label: '[0.2, 0.8]', color: '#EC4899' },
    { state: [0.0, 1.0], label: '[0, 1]', color: '#6366F1' },
  ], []);

  const maxSteps = 12;

  // 计算演化轨迹
  const computeTrajectory = (initial: number[]) => {
    const trajectory = [initial];
    let current = [...initial];
    
    for (let i = 0; i < maxSteps; i++) {
      const next = [
        T[0][0] * current[0] + T[0][1] * current[1],
        T[1][0] * current[0] + T[1][1] * current[1]
      ];
      trajectory.push(next);
      current = next;
    }
    
    return trajectory;
  };

  const allTrajectories = useMemo(() => 
    initialStates.map(init => ({
      ...init,
      trajectory: computeTrajectory(init.state)
    })),
    [initialStates]
  );

  const steadyState = allTrajectories[0].trajectory[maxSteps];

  useEffect(() => {
    if (isPlaying && currentStep < maxSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 800 / animationSpeed);
      return () => clearTimeout(timer);
    } else if (currentStep >= maxSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, animationSpeed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const svgWidth = 500;
  const svgHeight = 400;
  const margin = 50;
  const plotWidth = svgWidth - 2 * margin;
  const plotHeight = svgHeight - 2 * margin;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">稳态收敛动画</h3>
        <p className="text-sm text-slate-600">
          观察不同初始状态如何收敛到相同的稳态向量
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 可视化区域 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg">
            <svg width={svgWidth} height={svgHeight} className="mx-auto">
              {/* 坐标轴 */}
              <line
                x1={margin}
                y1={svgHeight - margin}
                x2={svgWidth - margin}
                y2={svgHeight - margin}
                stroke="#64748B"
                strokeWidth={2}
              />
              <line
                x1={margin}
                y1={margin}
                x2={margin}
                y2={svgHeight - margin}
                stroke="#64748B"
                strokeWidth={2}
              />

              {/* 网格线 */}
              {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(val => {
                const x = margin + val * plotWidth;
                const y = svgHeight - margin - val * plotHeight;
                return (
                  <g key={val}>
                    <line
                      x1={x}
                      y1={svgHeight - margin}
                      x2={x}
                      y2={margin}
                      stroke="#E2E8F0"
                      strokeWidth={1}
                      strokeDasharray="3,3"
                    />
                    <line
                      x1={margin}
                      y1={y}
                      x2={svgWidth - margin}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth={1}
                      strokeDasharray="3,3"
                    />
                    <text
                      x={x}
                      y={svgHeight - margin + 20}
                      textAnchor="middle"
                      className="text-xs fill-slate-600"
                    >
                      {val.toFixed(1)}
                    </text>
                    <text
                      x={margin - 20}
                      y={y}
                      textAnchor="end"
                      dominantBaseline="middle"
                      className="text-xs fill-slate-600"
                    >
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* 轴标签 */}
              <text
                x={svgWidth / 2}
                y={svgHeight - 10}
                textAnchor="middle"
                className="text-sm fill-slate-700 font-semibold"
              >
                π₁ (状态1概率)
              </text>
              <text
                x={20}
                y={svgHeight / 2}
                textAnchor="middle"
                transform={`rotate(-90, 20, ${svgHeight / 2})`}
                className="text-sm fill-slate-700 font-semibold"
              >
                π₂ (状态2概率)
              </text>

              {/* 稳态向量标记 */}
              <motion.circle
                cx={margin + steadyState[0] * plotWidth}
                cy={svgHeight - margin - steadyState[1] * plotHeight}
                r={8}
                fill="#7C3AED"
                stroke="white"
                strokeWidth={3}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              />
              <text
                x={margin + steadyState[0] * plotWidth + 15}
                y={svgHeight - margin - steadyState[1] * plotHeight - 10}
                className="text-xs fill-purple-700 font-bold"
              >
                稳态
              </text>

              {/* 显示所有轨迹或单个轨迹 */}
              {showAllTrajectories ? (
                allTrajectories.map((traj, idx) => (
                  <g key={idx}>
                    {traj.trajectory.slice(0, currentStep + 1).map((state, i) => {
                      if (i === 0) return null;
                      const prevState = traj.trajectory[i - 1];
                      return (
                        <motion.line
                          key={i}
                          x1={margin + prevState[0] * plotWidth}
                          y1={svgHeight - margin - prevState[1] * plotHeight}
                          x2={margin + state[0] * plotWidth}
                          y2={svgHeight - margin - state[1] * plotHeight}
                          stroke={traj.color}
                          strokeWidth={2}
                          opacity={0.6}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      );
                    })}
                    {currentStep > 0 && (
                      <motion.circle
                        cx={margin + traj.trajectory[currentStep][0] * plotWidth}
                        cy={svgHeight - margin - traj.trajectory[currentStep][1] * plotHeight}
                        r={4}
                        fill={traj.color}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      />
                    )}
                  </g>
                ))
              ) : (
                <g>
                  {allTrajectories[selectedInitial].trajectory.slice(0, currentStep + 1).map((state, i) => {
                    if (i === 0) return null;
                    const prevState = allTrajectories[selectedInitial].trajectory[i - 1];
                    return (
                      <motion.line
                        key={i}
                        x1={margin + prevState[0] * plotWidth}
                        y1={svgHeight - margin - prevState[1] * plotHeight}
                        x2={margin + state[0] * plotWidth}
                        y2={svgHeight - margin - state[1] * plotHeight}
                        stroke={allTrajectories[selectedInitial].color}
                        strokeWidth={3}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    );
                  })}
                  {currentStep > 0 && (
                    <motion.circle
                      cx={margin + allTrajectories[selectedInitial].trajectory[currentStep][0] * plotWidth}
                      cy={svgHeight - margin - allTrajectories[selectedInitial].trajectory[currentStep][1] * plotHeight}
                      r={6}
                      fill={allTrajectories[selectedInitial].color}
                      stroke="white"
                      strokeWidth={2}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    />
                  )}
                </g>
              )}
            </svg>
          </div>

          {/* 初始状态选择 */}
          <div className="bg-slate-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">选择初始状态</h4>
            <div className="grid grid-cols-4 gap-2">
              {initialStates.map((init, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedInitial(idx);
                    setCurrentStep(0);
                    setIsPlaying(false);
                  }}
                  className={`p-2 rounded text-xs font-semibold transition-all ${
                    selectedInitial === idx
                      ? 'ring-2 ring-offset-2'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: init.color,
                    color: 'white'
                  }}
                >
                  {init.label}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAllTrajectories}
                  onChange={(e) => setShowAllTrajectories(e.target.checked)}
                  className="rounded"
                />
                显示所有轨迹
              </label>
            </div>
          </div>
        </div>

        {/* 控制和信息面板 */}
        <div className="space-y-4">
          {/* 控制面板 */}
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-5 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3">⚙️ 控制面板</h4>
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
                  <span className="text-xs text-slate-600">迭代步数</span>
                  <span className="text-xs font-mono text-purple-700">
                    {currentStep} / {maxSteps}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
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

          {/* 当前状态信息 */}
          <div className="bg-blue-50 p-5 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3 text-sm">
              📊 当前状态 (步骤 {currentStep})
            </h4>
            {currentStep > 0 ? (
              <div className="space-y-3">
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">状态向量</div>
                  <div className="font-mono text-sm font-bold">
                    [{allTrajectories[selectedInitial].trajectory[currentStep][0].toFixed(4)}, 
                     {allTrajectories[selectedInitial].trajectory[currentStep][1].toFixed(4)}]
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">与稳态的距离</div>
                  <div className="font-mono text-sm font-bold text-purple-700">
                    {Math.sqrt(
                      Math.pow(allTrajectories[selectedInitial].trajectory[currentStep][0] - steadyState[0], 2) +
                      Math.pow(allTrajectories[selectedInitial].trajectory[currentStep][1] - steadyState[1], 2)
                    ).toFixed(6)}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-sm text-slate-600">点击播放开始观察收敛过程</div>
            )}
          </div>

          {/* 稳态信息 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3 text-sm">🎯 稳态向量</h4>
            <div className="bg-white p-4 rounded space-y-2">
              <div className="font-mono text-base font-bold text-center">
                π<sub>∞</sub> = [{steadyState[0].toFixed(4)}, {steadyState[1].toFixed(4)}]
              </div>
              <div className="text-xs text-slate-600 text-center">
                满足条件: T · π<sub>∞</sub> = π<sub>∞</sub>
              </div>
              <div className="flex gap-2 mt-3">
                <div className="flex-1">
                  <div className="text-xs text-slate-600 mb-1">状态1</div>
                  <div className="bg-blue-100 h-8 rounded flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-900">
                      {(steadyState[0] * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-xs text-slate-600 mb-1">状态2</div>
                  <div className="bg-green-100 h-8 rounded flex items-center justify-center">
                    <span className="text-sm font-bold text-green-900">
                      {(steadyState[1] * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键洞察 */}
          <div className="bg-amber-50 p-4 rounded-lg">
            <h4 className="font-semibold text-amber-900 mb-2 text-sm">💡 关键洞察</h4>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• 所有初始状态最终收敛到相同稳态</li>
              <li>• 收敛速度呈指数衰减</li>
              <li>• 稳态是转移矩阵特征值为1的特征向量</li>
              <li>• 满足不可约和非周期条件保证收敛</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
