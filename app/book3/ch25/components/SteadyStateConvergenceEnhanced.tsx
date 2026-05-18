'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SteadyStateConvergenceEnhanced() {
  const [selectedInitial, setSelectedInitial] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [showAllTrajectories, setShowAllTrajectories] = useState(false);
  const [showParticles, setShowParticles] = useState(true);

  const T = [[0.7, 0.2], [0.3, 0.8]];
  
  const initialStates = useMemo(() => [
    { state: [1.0, 0.0], label: '[1, 0]', color: '#EF4444' },
    { state: [0.8, 0.2], label: '[0.8, 0.2]', color: '#F59E0B' },
    { state: [0.6, 0.4], label: '[0.6, 0.4]', color: '#10B981' },
    { state: [0.5, 0.5], label: '[0.5, 0.5]', color: '#3B82F6' },
    { state: [0.4, 0.6], label: '[0.4, 0.6]', color: '#8B5CF6' },
    { state: [0.2, 0.8], label: '[0.2, 0.8]', color: '#EC4899' },
    { state: [0.0, 1.0], label: '[0, 1]', color: '#6366F1' },
  ], []);

  const maxSteps = 15;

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

  const computeDistance = (state: number[], steady: number[]) => {
    return Math.sqrt(
      Math.pow(state[0] - steady[0], 2) + 
      Math.pow(state[1] - steady[1], 2)
    );
  };

  useEffect(() => {
    if (isPlaying && currentStep < maxSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 600 / animationSpeed);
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
    <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-indigo-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">稳态收敛动画：粒子追踪</h3>
        <p className="text-sm text-slate-600">
          观察粒子沿轨迹运动，从不同初始位置收敛到唯一的稳态点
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
              <motion.g
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
              >
                <circle
                  cx={margin + steadyState[0] * plotWidth}
                  cy={svgHeight - margin - steadyState[1] * plotHeight}
                  r={12}
                  fill="#7C3AED"
                  stroke="white"
                  strokeWidth={3}
                />
                <circle
                  cx={margin + steadyState[0] * plotWidth}
                  cy={svgHeight - margin - steadyState[1] * plotHeight}
                  r={18}
                  fill="none"
                  stroke="#7C3AED"
                  strokeWidth={2}
                  strokeDasharray="3,3"
                  opacity={0.5}
                >
                  <animate
                    attributeName="r"
                    values="18;25;18"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.5;0.1;0.5"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text
                  x={margin + steadyState[0] * plotWidth + 20}
                  y={svgHeight - margin - steadyState[1] * plotHeight - 15}
                  className="text-xs fill-purple-700 font-bold"
                >
                  稳态
                </text>
                <text
                  x={margin + steadyState[0] * plotWidth + 20}
                  y={svgHeight - margin - steadyState[1] * plotHeight}
                  className="text-xs fill-purple-600"
                >
                  [{steadyState[0].toFixed(2)}, {steadyState[1].toFixed(2)}]
                </text>
              </motion.g>

              {/* 显示所有轨迹或单个轨迹 */}
              {showAllTrajectories ? (
                allTrajectories.map((traj, idx) => (
                  <g key={idx}>
                    {/* 完整轨迹路径（淡化） */}
                    {traj.trajectory.slice(0, maxSteps + 1).map((state, i) => {
                      if (i === 0) return null;
                      const prevState = traj.trajectory[i - 1];
                      return (
                        <line
                          key={i}
                          x1={margin + prevState[0] * plotWidth}
                          y1={svgHeight - margin - prevState[1] * plotHeight}
                          x2={margin + state[0] * plotWidth}
                          y2={svgHeight - margin - state[1] * plotHeight}
                          stroke={traj.color}
                          strokeWidth={1}
                          opacity={0.2}
                        />
                      );
                    })}
                    
                    {/* 已走过的轨迹（加粗） */}
                    {traj.trajectory.slice(0, currentStep + 1).map((state, i) => {
                      if (i === 0) return null;
                      const prevState = traj.trajectory[i - 1];
                      return (
                        <motion.line
                          key={`walked-${i}`}
                          x1={margin + prevState[0] * plotWidth}
                          y1={svgHeight - margin - prevState[1] * plotHeight}
                          x2={margin + state[0] * plotWidth}
                          y2={svgHeight - margin - state[1] * plotHeight}
                          stroke={traj.color}
                          strokeWidth={2.5}
                          opacity={0.7}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      );
                    })}
                    
                    {/* 粒子 */}
                    {showParticles && currentStep > 0 && currentStep <= maxSteps && (
                      <motion.g
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <circle
                          cx={margin + traj.trajectory[currentStep][0] * plotWidth}
                          cy={svgHeight - margin - traj.trajectory[currentStep][1] * plotHeight}
                          r={6}
                          fill={traj.color}
                          stroke="white"
                          strokeWidth={2}
                        />
                        <circle
                          cx={margin + traj.trajectory[currentStep][0] * plotWidth}
                          cy={svgHeight - margin - traj.trajectory[currentStep][1] * plotHeight}
                          r={6}
                          fill={traj.color}
                          opacity={0.5}
                        >
                          <animate
                            attributeName="r"
                            values="6;12;6"
                            dur="0.8s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.5;0;0.5"
                            dur="0.8s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      </motion.g>
                    )}

                    {/* 起点标记 */}
                    <circle
                      cx={margin + traj.state[0] * plotWidth}
                      cy={svgHeight - margin - traj.state[1] * plotHeight}
                      r={4}
                      fill={traj.color}
                      stroke="white"
                      strokeWidth={2}
                      opacity={0.6}
                    />
                  </g>
                ))
              ) : (
                <g>
                  {/* 完整轨迹路径（淡化） */}
                  {allTrajectories[selectedInitial].trajectory.slice(0, maxSteps + 1).map((state, i) => {
                    if (i === 0) return null;
                    const prevState = allTrajectories[selectedInitial].trajectory[i - 1];
                    return (
                      <line
                        key={i}
                        x1={margin + prevState[0] * plotWidth}
                        y1={svgHeight - margin - prevState[1] * plotHeight}
                        x2={margin + state[0] * plotWidth}
                        y2={svgHeight - margin - state[1] * plotHeight}
                        stroke={allTrajectories[selectedInitial].color}
                        strokeWidth={1.5}
                        opacity={0.2}
                        strokeDasharray="2,2"
                      />
                    );
                  })}
                  
                  {/* 已走过的轨迹 */}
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
                        strokeWidth={4}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    );
                  })}
                  
                  {/* 粒子 */}
                  {showParticles && currentStep > 0 && currentStep <= maxSteps && (
                    <motion.g
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <circle
                        cx={margin + allTrajectories[selectedInitial].trajectory[currentStep][0] * plotWidth}
                        cy={svgHeight - margin - allTrajectories[selectedInitial].trajectory[currentStep][1] * plotHeight}
                        r={8}
                        fill={allTrajectories[selectedInitial].color}
                        stroke="white"
                        strokeWidth={3}
                      />
                      <circle
                        cx={margin + allTrajectories[selectedInitial].trajectory[currentStep][0] * plotWidth}
                        cy={svgHeight - margin - allTrajectories[selectedInitial].trajectory[currentStep][1] * plotHeight}
                        r={8}
                        fill={allTrajectories[selectedInitial].color}
                        opacity={0.6}
                      >
                        <animate
                          attributeName="r"
                          values="8;16;8"
                          dur="0.8s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.6;0;0.6"
                          dur="0.8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </motion.g>
                  )}

                  {/* 起点标记 */}
                  <circle
                    cx={margin + allTrajectories[selectedInitial].state[0] * plotWidth}
                    cy={svgHeight - margin - allTrajectories[selectedInitial].state[1] * plotHeight}
                    r={6}
                    fill={allTrajectories[selectedInitial].color}
                    stroke="white"
                    strokeWidth={3}
                    opacity={0.8}
                  />
                  <text
                    x={margin + allTrajectories[selectedInitial].state[0] * plotWidth}
                    y={svgHeight - margin - allTrajectories[selectedInitial].state[1] * plotHeight - 15}
                    textAnchor="middle"
                    className="text-xs font-bold"
                    fill={allTrajectories[selectedInitial].color}
                  >
                    起点
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* 模式切换 */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowAllTrajectories(!showAllTrajectories)}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                showAllTrajectories
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {showAllTrajectories ? '✓ 显示全部轨迹' : '显示单条轨迹'}
            </button>
            <button
              onClick={() => setShowParticles(!showParticles)}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                showParticles
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {showParticles ? '✓ 显示粒子' : '隐藏粒子'}
            </button>
          </div>

          {/* 初始状态选择 */}
          {!showAllTrajectories && (
            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3 text-sm">选择初始状态</h4>
              <div className="grid grid-cols-4 gap-2">
                {initialStates.map((init, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedInitial(idx)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      selectedInitial === idx
                        ? 'ring-2 ring-offset-2 scale-105'
                        : 'hover:scale-105'
                    }`}
                    style={{
                      backgroundColor: selectedInitial === idx ? init.color : `${init.color}40`,
                      color: selectedInitial === idx ? 'white' : init.color
                    }}
                  >
                    {init.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 控制和信息面板 */}
        <div className="space-y-4">
          {/* 控制面板 */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-5 rounded-lg">
            <h4 className="font-semibold text-indigo-900 mb-3">⚙️ 控制面板</h4>
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={currentStep >= maxSteps}
                  className="flex-1 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-all"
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
                  <span className="text-xs font-mono text-indigo-700">
                    {currentStep} / {maxSteps}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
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
          {currentStep > 0 && !showAllTrajectories && (
            <div className="bg-blue-50 p-5 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-3 text-sm">📍 当前状态</h4>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">位置坐标</div>
                  <div className="font-mono font-bold text-blue-700">
                    [{allTrajectories[selectedInitial].trajectory[currentStep][0].toFixed(4)}, 
                     {allTrajectories[selectedInitial].trajectory[currentStep][1].toFixed(4)}]
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">到稳态的距离</div>
                  <div className="font-mono font-bold text-purple-700">
                    {computeDistance(
                      allTrajectories[selectedInitial].trajectory[currentStep],
                      steadyState
                    ).toFixed(6)}
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">收敛速度估计</div>
                  <div className="text-xs text-slate-700">
                    {currentStep > 1 ? (
                      <>距离缩小了 {(
                        (1 - computeDistance(
                          allTrajectories[selectedInitial].trajectory[currentStep],
                          steadyState
                        ) / computeDistance(
                          allTrajectories[selectedInitial].trajectory[currentStep - 1],
                          steadyState
                        )) * 100
                      ).toFixed(1)}%</>
                    ) : '计算中...'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 关键洞察 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3 text-sm">💡 关键洞察</h4>
            <ul className="text-xs text-slate-700 space-y-2">
              <li>• <strong>唯一稳态</strong>：所有初始状态都收敛到同一点</li>
              <li>• <strong>指数收敛</strong>：距离以几何级数递减</li>
              <li>• <strong>特征值</strong>：收敛速度由第二大特征值决定</li>
              <li>• <strong>物理意义</strong>：长期来看，系统忘记初始条件</li>
              <li>• <strong>不可逆</strong>：不同起点到达同一终点，信息损失</li>
            </ul>
          </div>

          {/* 数学解释 */}
          <div className="bg-amber-50 p-5 rounded-lg">
            <h4 className="font-semibold text-amber-900 mb-3 text-sm">📐 数学解释</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>稳态方程：</strong> T · π* = π*</p>
              <p className="font-mono bg-white p-2 rounded">
                π* = [0.40, 0.60]
              </p>
              <p><strong>收敛定理：</strong></p>
              <p>如果T不可约且非周期，则：</p>
              <p className="font-mono bg-white p-2 rounded">
                lim(n→∞) Tⁿ · π₀ = π*
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
