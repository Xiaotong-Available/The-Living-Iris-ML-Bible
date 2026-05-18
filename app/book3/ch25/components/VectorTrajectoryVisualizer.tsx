'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function VectorTrajectoryVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [showNormalized, setShowNormalized] = useState(true);
  const [selectedInitialIndex, setSelectedInitialIndex] = useState(5);

  const T = [[0.7, 0.2], [0.3, 0.8]];
  
  // 11个等间隔的初始状态
  const initialStates = useMemo(() => 
    Array.from({ length: 11 }, (_, i) => {
      const val = i / 10;
      return [val, 1 - val];
    }),
    []
  );

  const maxSteps = 12;
  const colors = useMemo(() => {
    const rainbow = (i: number, total: number) => {
      const hue = (i / total) * 360;
      return `hsl(${hue}, 70%, 50%)`;
    };
    return Array.from({ length: maxSteps + 1 }, (_, i) => rainbow(i, maxSteps));
  }, []);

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
    initialStates.map(init => computeTrajectory(init)),
    [initialStates]
  );

  const normalize = (vec: number[]) => {
    const len = Math.sqrt(vec[0] * vec[0] + vec[1] * vec[1]);
    return [vec[0] / len, vec[1] / len];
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

  const svgSize = 500;
  const center = svgSize / 2;
  const scale = 180;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">二维空间向量轨迹</h3>
        <p className="text-sm text-slate-600">
          观察状态向量在二维空间中如何演化并收敛到稳态方向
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
                </g>
              ))}

              {/* 坐标轴 */}
              <line
                x1={center}
                y1={50}
                x2={center}
                y2={svgSize - 50}
                stroke="#334155"
                strokeWidth={2}
              />
              <line
                x1={50}
                y1={center}
                x2={svgSize - 50}
                y2={center}
                stroke="#334155"
                strokeWidth={2}
              />

              {/* 单位圆 */}
              <circle
                cx={center}
                cy={center}
                r={scale}
                fill="none"
                stroke="#64748B"
                strokeWidth={2}
                strokeDasharray="5,5"
              />

              {/* 对角线 y = 1-x */}
              <line
                x1={center - scale}
                y1={center - scale}
                x2={center + scale}
                y2={center + scale}
                stroke="#94A3B8"
                strokeWidth={1}
                strokeDasharray="5,5"
              />

              {/* 绘制所有轨迹的向量 */}
              {allTrajectories.map((trajectory, trajIdx) => (
                <g key={trajIdx}>
                  {trajectory.slice(0, currentStep + 1).map((state, stepIdx) => {
                    const vec = showNormalized ? normalize(state) : state;
                    const endX = center + vec[0] * scale;
                    const endY = center - vec[1] * scale;

                    return (
                      <g key={stepIdx}>
                        {/* 向量箭头 */}
                        <motion.line
                          x1={center}
                          y1={center}
                          x2={endX}
                          y2={endY}
                          stroke={colors[stepIdx]}
                          strokeWidth={trajIdx === selectedInitialIndex ? 3 : 1.5}
                          opacity={trajIdx === selectedInitialIndex ? 1 : 0.3}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                        
                        {/* 箭头头部 */}
                        {trajIdx === selectedInitialIndex && (
                          <motion.circle
                            cx={endX}
                            cy={endY}
                            r={4}
                            fill={colors[stepIdx]}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              ))}

              {/* 轴标签 */}
              <text
                x={svgSize - 30}
                y={center + 20}
                className="text-sm fill-slate-700 font-semibold"
              >
                π₁
              </text>
              <text
                x={center - 30}
                y={30}
                className="text-sm fill-slate-700 font-semibold"
              >
                π₂
              </text>

              {/* 图例：时间步 */}
              <g transform={`translate(${svgSize - 80}, 30)`}>
                <text className="text-xs fill-slate-600 font-semibold" y={0}>时间步</text>
                <text className="text-xs fill-slate-600" y={15}>0 → {maxSteps}</text>
                <rect
                  x={0}
                  y={20}
                  width={60}
                  height={10}
                  fill="url(#rainbow-gradient)"
                  rx={2}
                />
              </g>

              {/* 定义彩虹渐变 */}
              <defs>
                <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  {colors.map((color, i) => (
                    <stop key={i} offset={`${(i / (colors.length - 1)) * 100}%`} stopColor={color} />
                  ))}
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* 初始状态选择 */}
          <div className="bg-slate-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">选择初始状态进行高亮</h4>
            <div className="flex gap-2 flex-wrap">
              {initialStates.map((state, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedInitialIndex(idx)}
                  className={`px-3 py-1 rounded text-xs font-mono transition-all ${
                    selectedInitialIndex === idx
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : 'bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  [{state[0].toFixed(1)}, {state[1].toFixed(1)}]
                </button>
              ))}
            </div>
          </div>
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
                  className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-all"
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
                  <span className="text-xs text-slate-600">时间步</span>
                  <span className="text-xs font-mono text-indigo-700">
                    {currentStep} / {maxSteps}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full"
                    style={{
                      background: `linear-gradient(to right, ${colors.slice(0, Math.ceil((currentStep / maxSteps) * colors.length)).join(', ')})`
                    }}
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

              <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showNormalized}
                  onChange={(e) => setShowNormalized(e.target.checked)}
                  className="rounded"
                />
                显示归一化向量（单位圆）
              </label>
            </div>
          </div>

          {/* 当前向量信息 */}
          <div className="bg-blue-50 p-5 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3 text-sm">
              📊 高亮向量 (步骤 {currentStep})
            </h4>
            {currentStep >= 0 && (
              <div className="space-y-3">
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">原始向量</div>
                  <div className="font-mono text-sm font-bold">
                    [{allTrajectories[selectedInitialIndex][currentStep][0].toFixed(4)},
                     {allTrajectories[selectedInitialIndex][currentStep][1].toFixed(4)}]
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">向量模长</div>
                  <div className="font-mono text-sm font-bold text-blue-700">
                    {Math.sqrt(
                      allTrajectories[selectedInitialIndex][currentStep][0] ** 2 +
                      allTrajectories[selectedInitialIndex][currentStep][1] ** 2
                    ).toFixed(4)}
                  </div>
                </div>
                {showNormalized && (
                  <div className="bg-white p-3 rounded">
                    <div className="text-xs text-slate-600 mb-1">归一化后</div>
                    <div className="font-mono text-sm font-bold text-purple-700">
                      {normalize(allTrajectories[selectedInitialIndex][currentStep]).map(v => v.toFixed(4)).join(', ')}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 几何解释 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3 text-sm">🎨 几何特性</h4>
            <ul className="text-xs text-slate-700 space-y-2">
              <li>
                <strong>向量方向：</strong>
                <span className="block mt-1 text-slate-600">
                  表示两个状态的概率组合，始终位于第一象限
                </span>
              </li>
              <li>
                <strong>向量长度：</strong>
                <span className="block mt-1 text-slate-600">
                  原始向量长度为√(π₁² + π₂²)，归一化后为1
                </span>
              </li>
              <li>
                <strong>收敛方向：</strong>
                <span className="block mt-1 text-slate-600">
                  所有向量最终指向稳态向量的方向（约40°角）
                </span>
              </li>
              <li>
                <strong>颜色渐变：</strong>
                <span className="block mt-1 text-slate-600">
                  彩虹色表示时间进程，从红（初始）到紫（稳态）
                </span>
              </li>
            </ul>
          </div>

          {/* 数学解释 */}
          <div className="bg-amber-50 p-4 rounded-lg">
            <h4 className="font-semibold text-amber-900 mb-2 text-sm">🔬 数学本质</h4>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• 转移矩阵T是线性变换算子</li>
              <li>• 稳态向量是特征值λ=1的特征向量</li>
              <li>• 其他特征值|λ|&lt;1导致收敛</li>
              <li>• 归一化后所有向量落在单位圆上</li>
              <li>• 对角线y=1-x表示等概率线</li>
            </ul>
          </div>

          {/* 探索提示 */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2 text-sm">💡 探索提示</h4>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• 观察11条轨迹如何从不同起点出发</li>
              <li>• 切换归一化模式看向量长度变化</li>
              <li>• 选择不同初始状态进行高亮对比</li>
              <li>• 注意颜色变化揭示时间维度</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
