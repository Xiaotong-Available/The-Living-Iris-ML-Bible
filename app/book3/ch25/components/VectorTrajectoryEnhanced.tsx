'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VectorTrajectoryEnhanced() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [showNormalized, setShowNormalized] = useState(false);
  const [selectedInitialIndex, setSelectedInitialIndex] = useState(5);
  const [showAllVectors, setShowAllVectors] = useState(false);
  const [showAnimatedTransition, setShowAnimatedTransition] = useState(true);

  const T = [[0.7, 0.2], [0.3, 0.8]];
  
  const initialStates = useMemo(() => 
    Array.from({ length: 11 }, (_, i) => {
      const val = i / 10;
      return [val, 1 - val];
    }),
    []
  );

  const maxSteps = 15;
  const colors = useMemo(() => {
    const rainbow = (i: number, total: number) => {
      const hue = (i / total) * 360;
      return `hsl(${hue}, 70%, 55%)`;
    };
    return Array.from({ length: maxSteps + 1 }, (_, i) => rainbow(i, maxSteps));
  }, []);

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
    initialStates.map(init => computeTrajectory(init)),
    [initialStates]
  );

  const normalize = (vec: number[]) => {
    const len = Math.sqrt(vec[0] * vec[0] + vec[1] * vec[1]);
    return len > 0 ? [vec[0] / len, vec[1] / len] : [0, 0];
  };

  const getVectorAngle = (vec: number[]) => {
    return Math.atan2(vec[1], vec[0]) * (180 / Math.PI);
  };

  const getVectorLength = (vec: number[]) => {
    return Math.sqrt(vec[0] * vec[0] + vec[1] * vec[1]);
  };

  useEffect(() => {
    if (isPlaying && currentStep < maxSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 700 / animationSpeed);
      return () => clearTimeout(timer);
    } else if (currentStep >= maxSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, animationSpeed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const svgSize = 500;
  const center = svgSize / 2;
  const scale = 180;

  const steadyState = allTrajectories[0][maxSteps];
  const steadyAngle = getVectorAngle(steadyState);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-cyan-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">二维空间向量变形动画</h3>
        <p className="text-sm text-slate-600">
          观察向量如何在连续变换中旋转和缩放，最终收敛到稳态方向
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 主可视化区域 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg">
            <svg width={svgSize} height={svgSize}>
              {/* 背景网格 */}
              {[-1, -0.5, 0, 0.5, 1].map(val => (
                <g key={val}>
                  <line
                    x1={center + val * scale}
                    y1={50}
                    x2={center + val * scale}
                    y2={svgSize - 50}
                    stroke="#E2E8F0"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                  />
                  <line
                    x1={50}
                    y1={center - val * scale}
                    x2={svgSize - 50}
                    y2={center - val * scale}
                    stroke="#E2E8F0"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                  />
                  {val !== 0 && (
                    <>
                      <text
                        x={center + val * scale}
                        y={center + 20}
                        textAnchor="middle"
                        className="text-xs fill-slate-500"
                      >
                        {val.toFixed(1)}
                      </text>
                      <text
                        x={center - 25}
                        y={center - val * scale + 5}
                        textAnchor="end"
                        className="text-xs fill-slate-500"
                      >
                        {val.toFixed(1)}
                      </text>
                    </>
                  )}
                </g>
              ))}

              {/* 坐标轴 */}
              <line
                x1={50}
                y1={center}
                x2={svgSize - 50}
                y2={center}
                stroke="#475569"
                strokeWidth={2}
                markerEnd="url(#arrowhead)"
              />
              <line
                x1={center}
                y1={svgSize - 50}
                x2={center}
                y2={50}
                stroke="#475569"
                strokeWidth={2}
                markerEnd="url(#arrowhead)"
              />

              <text
                x={svgSize - 35}
                y={center - 10}
                className="text-sm fill-slate-700 font-semibold"
              >
                π₁
              </text>
              <text
                x={center + 10}
                y={65}
                className="text-sm fill-slate-700 font-semibold"
              >
                π₂
              </text>

              {/* 单位圆 */}
              {showNormalized && (
                <circle
                  cx={center}
                  cy={center}
                  r={scale}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth={1.5}
                  strokeDasharray="5,5"
                  opacity={0.5}
                />
              )}

              {/* 稳态方向参考线 */}
              <line
                x1={center}
                y1={center}
                x2={center + (showNormalized ? normalize(steadyState)[0] : steadyState[0]) * scale}
                y2={center - (showNormalized ? normalize(steadyState)[1] : steadyState[1]) * scale}
                stroke="#7C3AED"
                strokeWidth={2}
                strokeDasharray="8,4"
                opacity={0.4}
              />
              <text
                x={center + (showNormalized ? normalize(steadyState)[0] : steadyState[0]) * scale + 15}
                y={center - (showNormalized ? normalize(steadyState)[1] : steadyState[1]) * scale - 10}
                className="text-xs fill-purple-700 font-bold"
              >
                稳态方向
              </text>

              {/* 向量显示 */}
              {showAllVectors ? (
                allTrajectories.map((traj, trajIdx) => {
                  const vec = traj[currentStep];
                  const displayVec = showNormalized ? normalize(vec) : vec;
                  const prevVec = currentStep > 0 ? traj[currentStep - 1] : vec;
                  const prevDisplayVec = showNormalized ? normalize(prevVec) : prevVec;

                  return (
                    <g key={trajIdx}>
                      {/* 向量箭头 */}
                      {showAnimatedTransition && currentStep > 0 ? (
                        <motion.line
                          x1={center}
                          y1={center}
                          x2={center + displayVec[0] * scale}
                          y2={center - displayVec[1] * scale}
                          stroke={colors[currentStep]}
                          strokeWidth={2}
                          opacity={0.6}
                          markerEnd="url(#vectorhead)"
                          initial={{
                            x2: center + prevDisplayVec[0] * scale,
                            y2: center - prevDisplayVec[1] * scale
                          }}
                          animate={{
                            x2: center + displayVec[0] * scale,
                            y2: center - displayVec[1] * scale
                          }}
                          transition={{ duration: 0.5, ease: 'easeInOut' }}
                        />
                      ) : (
                        <line
                          x1={center}
                          y1={center}
                          x2={center + displayVec[0] * scale}
                          y2={center - displayVec[1] * scale}
                          stroke={colors[currentStep]}
                          strokeWidth={2}
                          opacity={0.6}
                          markerEnd="url(#vectorhead)"
                        />
                      )}

                      {/* 向量端点 */}
                      <motion.circle
                        cx={center + displayVec[0] * scale}
                        cy={center - displayVec[1] * scale}
                        r={3}
                        fill={colors[currentStep]}
                        initial={showAnimatedTransition && currentStep > 0 ? {
                          cx: center + prevDisplayVec[0] * scale,
                          cy: center - prevDisplayVec[1] * scale
                        } : undefined}
                        animate={{
                          cx: center + displayVec[0] * scale,
                          cy: center - displayVec[1] * scale
                        }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                      />
                    </g>
                  );
                })
              ) : (
                <g>
                  {/* 单条轨迹的历史向量（淡化） */}
                  {Array.from({ length: currentStep + 1 }, (_, stepIdx) => {
                    const vec = allTrajectories[selectedInitialIndex][stepIdx];
                    const displayVec = showNormalized ? normalize(vec) : vec;
                    return (
                      <line
                        key={stepIdx}
                        x1={center}
                        y1={center}
                        x2={center + displayVec[0] * scale}
                        y2={center - displayVec[1] * scale}
                        stroke={colors[stepIdx]}
                        strokeWidth={1.5}
                        opacity={0.2}
                        markerEnd="url(#vectorhead-light)"
                      />
                    );
                  })}

                  {/* 当前向量（高亮） */}
                  {currentStep >= 0 && (() => {
                    const vec = allTrajectories[selectedInitialIndex][currentStep];
                    const displayVec = showNormalized ? normalize(vec) : vec;
                    const prevVec = currentStep > 0 ? allTrajectories[selectedInitialIndex][currentStep - 1] : vec;
                    const prevDisplayVec = showNormalized ? normalize(prevVec) : prevVec;

                    return (
                      <g>
                        {/* 向量箭头 */}
                        {showAnimatedTransition && currentStep > 0 ? (
                          <motion.line
                            x1={center}
                            y1={center}
                            x2={center + displayVec[0] * scale}
                            y2={center - displayVec[1] * scale}
                            stroke={colors[currentStep]}
                            strokeWidth={5}
                            markerEnd="url(#vectorhead-highlight)"
                            initial={{
                              x2: center + prevDisplayVec[0] * scale,
                              y2: center - prevDisplayVec[1] * scale
                            }}
                            animate={{
                              x2: center + displayVec[0] * scale,
                              y2: center - displayVec[1] * scale
                            }}
                            transition={{ duration: 0.5, ease: 'easeInOut' }}
                          />
                        ) : (
                          <line
                            x1={center}
                            y1={center}
                            x2={center + displayVec[0] * scale}
                            y2={center - displayVec[1] * scale}
                            stroke={colors[currentStep]}
                            strokeWidth={5}
                            markerEnd="url(#vectorhead-highlight)"
                          />
                        )}

                        {/* 向量端点发光效果 */}
                        <motion.g
                          initial={showAnimatedTransition && currentStep > 0 ? {
                            x: prevDisplayVec[0] * scale,
                            y: -prevDisplayVec[1] * scale
                          } : { x: displayVec[0] * scale, y: -displayVec[1] * scale }}
                          animate={{
                            x: displayVec[0] * scale,
                            y: -displayVec[1] * scale
                          }}
                          transition={{ duration: 0.5, ease: 'easeInOut' }}
                        >
                          <circle
                            cx={center}
                            cy={center}
                            r={8}
                            fill={colors[currentStep]}
                            stroke="white"
                            strokeWidth={3}
                          />
                          <circle
                            cx={center}
                            cy={center}
                            r={8}
                            fill={colors[currentStep]}
                            opacity={0.5}
                          >
                            <animate
                              attributeName="r"
                              values="8;15;8"
                              dur="1s"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="opacity"
                              values="0.5;0;0.5"
                              dur="1s"
                              repeatCount="indefinite"
                            />
                          </circle>
                        </motion.g>

                        {/* 向量标签 */}
                        <motion.text
                          x={center + displayVec[0] * scale + 15}
                          y={center - displayVec[1] * scale}
                          className="text-xs font-bold"
                          fill={colors[currentStep]}
                          initial={showAnimatedTransition && currentStep > 0 ? {
                            x: center + prevDisplayVec[0] * scale + 15,
                            y: center - prevDisplayVec[1] * scale
                          } : undefined}
                          animate={{
                            x: center + displayVec[0] * scale + 15,
                            y: center - displayVec[1] * scale
                          }}
                          transition={{ duration: 0.5, ease: 'easeInOut' }}
                        >
                          步骤 {currentStep}
                        </motion.text>
                      </g>
                    );
                  })()}
                </g>
              )}

              {/* 箭头标记定义 */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#475569" />
                </marker>
                <marker
                  id="vectorhead"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 8 3, 0 6" fill="currentColor" />
                </marker>
                <marker
                  id="vectorhead-light"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="2.5"
                  orient="auto"
                >
                  <polygon points="0 0, 6 2.5, 0 5" fill="currentColor" opacity="0.3" />
                </marker>
                <marker
                  id="vectorhead-highlight"
                  markerWidth="12"
                  markerHeight="12"
                  refX="10"
                  refY="4"
                  orient="auto"
                >
                  <polygon points="0 0, 12 4, 0 8" fill="currentColor" />
                </marker>
              </defs>
            </svg>
          </div>

          {/* 可视化选项 */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setShowNormalized(!showNormalized)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                showNormalized
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {showNormalized ? '✓ 归一化' : '原始长度'}
            </button>
            <button
              onClick={() => setShowAllVectors(!showAllVectors)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                showAllVectors
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {showAllVectors ? '✓ 全部向量' : '单条轨迹'}
            </button>
            <button
              onClick={() => setShowAnimatedTransition(!showAnimatedTransition)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all col-span-2 ${
                showAnimatedTransition
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {showAnimatedTransition ? '✓ 平滑变形' : '瞬间跳转'}
            </button>
          </div>

          {/* 初始状态选择 */}
          {!showAllVectors && (
            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3 text-sm">选择初始向量</h4>
              <div className="grid grid-cols-6 gap-2">
                {initialStates.map((init, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedInitialIndex(idx)}
                    className={`px-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                      selectedInitialIndex === idx
                        ? 'bg-cyan-600 text-white scale-110'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {idx === 0 ? '[1,0]' : idx === 10 ? '[0,1]' : idx === 5 ? '[0.5,0.5]' : `${idx}`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 控制和信息面板 */}
        <div className="space-y-4">
          {/* 控制面板 */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-5 rounded-lg">
            <h4 className="font-semibold text-cyan-900 mb-3">⚙️ 控制面板</h4>
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={currentStep >= maxSteps}
                  className="flex-1 px-4 py-3 bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-all"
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
                  <span className="text-xs text-slate-600">演化步骤</span>
                  <span className="text-xs font-mono text-cyan-700">
                    {currentStep} / {maxSteps}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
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

          {/* 当前向量信息 */}
          {!showAllVectors && (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-3 text-sm">📊 当前向量信息</h4>
              {(() => {
                const vec = allTrajectories[selectedInitialIndex][currentStep];
                const normVec = normalize(vec);
                const angle = getVectorAngle(vec);
                const length = getVectorLength(vec);
                const angleDiff = Math.abs(angle - steadyAngle);

                return (
                  <div className="space-y-2 text-xs">
                    <div className="bg-white p-3 rounded">
                      <div className="text-slate-600 mb-1">原始坐标</div>
                      <div className="font-mono font-bold text-purple-700">
                        [{vec[0].toFixed(4)}, {vec[1].toFixed(4)}]
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <div className="text-slate-600 mb-1">归一化坐标</div>
                      <div className="font-mono font-bold text-blue-700">
                        [{normVec[0].toFixed(4)}, {normVec[1].toFixed(4)}]
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <div className="text-slate-600 mb-1">向量长度</div>
                      <div className="font-mono font-bold text-green-700">
                        {length.toFixed(6)}
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <div className="text-slate-600 mb-1">方向角度</div>
                      <div className="font-mono font-bold text-orange-700">
                        {angle.toFixed(2)}° (与稳态差: {angleDiff.toFixed(2)}°)
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* 关键洞察 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-3 text-sm">💡 关键洞察</h4>
            <ul className="text-xs text-slate-700 space-y-2">
              <li>• <strong>方向收敛</strong>：所有向量最终指向同一方向</li>
              <li>• <strong>长度变化</strong>：未归一化时长度逐渐增大或减小</li>
              <li>• <strong>旋转动画</strong>：观察向量如何平滑旋转到稳态</li>
              <li>• <strong>缩放动画</strong>：向量长度连续变化过程</li>
              <li>• <strong>几何意义</strong>：线性变换的几何本质是旋转+缩放</li>
            </ul>
          </div>

          {/* 数学解释 */}
          <div className="bg-amber-50 p-5 rounded-lg">
            <h4 className="font-semibold text-amber-900 mb-3 text-sm">📐 数学解释</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>线性变换：</strong></p>
              <p className="font-mono bg-white p-2 rounded">
                v' = T · v
              </p>
              <p><strong>特征向量：</strong></p>
              <p>稳态方向是最大特征值对应的特征向量</p>
              <p className="font-mono bg-white p-2 rounded">
                T · v_steady = λ_max · v_steady
              </p>
              <p><strong>几何意义：</strong></p>
              <p>• 旋转：向量方向变化<br/>
              • 缩放：向量长度变化<br/>
              • 收敛：多次迭代后锁定稳态方向</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
