'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MarkovChainWalker() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [currentState, setCurrentState] = useState(0);
  const [visitHistory, setVisitHistory] = useState<number[]>([0]);
  const [stateCount, setStateCount] = useState<Map<number, number>>(new Map([[0, 1], [1, 0]]));

  const T = [[0.7, 0.2], [0.3, 0.8]];
  const maxSteps = 20;

  const statePositions = [
    { x: 150, y: 200, label: '状态 1', color: '#3B82F6' },
    { x: 450, y: 200, label: '状态 2', color: '#10B981' }
  ];

  const simulateNextState = (current: number): number => {
    const rand = Math.random();
    const cumulativeProbs: number[] = [];
    let sum = 0;
    for (let i = 0; i < T[current].length; i++) {
      sum += T[current][i];
      cumulativeProbs.push(sum);
    }
    
    for (let i = 0; i < cumulativeProbs.length; i++) {
      if (rand < cumulativeProbs[i]) return i;
    }
    return T[current].length - 1;
  };

  useEffect(() => {
    if (isPlaying && currentStep < maxSteps) {
      const timer = setTimeout(() => {
        const nextState = simulateNextState(currentState);
        setCurrentState(nextState);
        setVisitHistory(prev => [...prev, nextState]);
        setStateCount(prev => {
          const newMap = new Map(prev);
          newMap.set(nextState, (newMap.get(nextState) || 0) + 1);
          return newMap;
        });
        setCurrentStep(prev => prev + 1);
      }, 800 / animationSpeed);
      return () => clearTimeout(timer);
    } else if (currentStep >= maxSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, currentState, animationSpeed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setCurrentState(0);
    setVisitHistory([0]);
    setStateCount(new Map([[0, 1], [1, 0]]));
  };

  const estimatedDistribution = useMemo(() => {
    const total = currentStep + 1;
    return [
      (stateCount.get(0) || 0) / total,
      (stateCount.get(1) || 0) / total
    ];
  }, [stateCount, currentStep]);

  const theoreticalSteadyState = [0.4, 0.6];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">马尔可夫链状态跳转动画</h3>
        <p className="text-sm text-slate-600">
          观察系统在状态空间中随机跳转，统计分布逐渐收敛到稳态
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 状态图可视化 */}
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg">
          <svg width={600} height={400}>
            {/* 转移边 */}
            {/* 自环：状态1 -> 状态1 */}
            <path
              d="M 150 160 Q 100 120 150 140"
              fill="none"
              stroke="#94A3B8"
              strokeWidth={T[0][0] * 10}
              markerEnd="url(#arrowhead)"
            />
            <text x={110} y={125} className="text-xs fill-slate-600">
              {T[0][0]}
            </text>

            {/* 状态1 -> 状态2 */}
            <motion.line
              x1={180}
              y1={180}
              x2={420}
              y2={180}
              stroke={currentStep > 0 && visitHistory[currentStep] !== visitHistory[currentStep - 1] && visitHistory[currentStep - 1] === 0 ? '#F59E0B' : '#94A3B8'}
              strokeWidth={currentStep > 0 && visitHistory[currentStep] !== visitHistory[currentStep - 1] && visitHistory[currentStep - 1] === 0 ? 8 : T[0][1] * 10}
              markerEnd="url(#arrowhead)"
              animate={{
                strokeWidth: currentStep > 0 && visitHistory[currentStep] !== visitHistory[currentStep - 1] && visitHistory[currentStep - 1] === 0 ? [T[0][1] * 10, 8, T[0][1] * 10] : T[0][1] * 10
              }}
              transition={{ duration: 0.5 }}
            />
            <text x={290} y={170} className="text-xs fill-slate-600">
              {T[0][1]}
            </text>

            {/* 状态2 -> 状态1 */}
            <motion.line
              x1={420}
              y1={220}
              x2={180}
              y2={220}
              stroke={currentStep > 0 && visitHistory[currentStep] !== visitHistory[currentStep - 1] && visitHistory[currentStep - 1] === 1 ? '#F59E0B' : '#94A3B8'}
              strokeWidth={currentStep > 0 && visitHistory[currentStep] !== visitHistory[currentStep - 1] && visitHistory[currentStep - 1] === 1 ? 8 : T[1][0] * 10}
              markerEnd="url(#arrowhead)"
              animate={{
                strokeWidth: currentStep > 0 && visitHistory[currentStep] !== visitHistory[currentStep - 1] && visitHistory[currentStep - 1] === 1 ? [T[1][0] * 10, 8, T[1][0] * 10] : T[1][0] * 10
              }}
              transition={{ duration: 0.5 }}
            />
            <text x={290} y={240} className="text-xs fill-slate-600">
              {T[1][0]}
            </text>

            {/* 自环：状态2 -> 状态2 */}
            <path
              d="M 450 240 Q 500 280 450 260"
              fill="none"
              stroke="#94A3B8"
              strokeWidth={T[1][1] * 10}
              markerEnd="url(#arrowhead)"
            />
            <text x={485} y={275} className="text-xs fill-slate-600">
              {T[1][1]}
            </text>

            {/* 状态节点 */}
            {statePositions.map((pos, idx) => (
              <g key={idx}>
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r={currentState === idx ? 50 : 40}
                  fill={pos.color}
                  stroke={currentState === idx ? '#FBBF24' : '#64748B'}
                  strokeWidth={currentState === idx ? 6 : 3}
                  animate={{
                    r: currentState === idx ? 50 : 40,
                    strokeWidth: currentState === idx ? 6 : 3
                  }}
                  transition={{ duration: 0.3, type: 'spring' }}
                />
                
                {/* 访问次数标注 */}
                {(stateCount.get(idx) || 0) > 1 && (
                  <motion.g
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <circle
                      cx={pos.x + 35}
                      cy={pos.y - 35}
                      r={18}
                      fill="#EF4444"
                      stroke="white"
                      strokeWidth={2}
                    />
                    <text
                      x={pos.x + 35}
                      y={pos.y - 35}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-white font-bold text-sm"
                    >
                      {stateCount.get(idx)}
                    </text>
                  </motion.g>
                )}

                {/* 标签 */}
                <text
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-white font-bold text-lg"
                >
                  {idx + 1}
                </text>
                <text
                  x={pos.x}
                  y={pos.y + 70}
                  textAnchor="middle"
                  className="text-sm font-semibold fill-slate-700"
                >
                  {pos.label}
                </text>
              </g>
            ))}

            {/* 粒子动画：表示当前跳转 */}
            <AnimatePresence>
              {currentStep > 0 && visitHistory[currentStep] !== visitHistory[currentStep - 1] && (
                <motion.circle
                  cx={statePositions[visitHistory[currentStep - 1]].x}
                  cy={statePositions[visitHistory[currentStep - 1]].y}
                  r={10}
                  fill="#FBBF24"
                  initial={{ 
                    cx: statePositions[visitHistory[currentStep - 1]].x,
                    cy: statePositions[visitHistory[currentStep - 1]].y
                  }}
                  animate={{ 
                    cx: statePositions[visitHistory[currentStep]].x,
                    cy: statePositions[visitHistory[currentStep]].y
                  }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </AnimatePresence>

            {/* 箭头定义 */}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill="#64748B" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* 统计和信息面板 */}
        <div className="space-y-4">
          {/* 控制面板 */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-5 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3">⚙️ 控制面板</h4>
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={currentStep >= maxSteps}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-all"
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
                  <span className="text-xs text-slate-600">跳转次数</span>
                  <span className="text-xs font-mono text-blue-700">
                    {currentStep} / {maxSteps}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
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

          {/* 访问历史 */}
          <div className="bg-purple-50 p-5 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3 text-sm">📜 访问历史</h4>
            <div className="bg-white p-3 rounded font-mono text-sm">
              {visitHistory.slice(-10).map((state, idx) => (
                <span 
                  key={idx} 
                  className={`inline-block px-2 py-1 m-0.5 rounded ${
                    state === 0 ? 'bg-blue-100 text-blue-900' : 'bg-green-100 text-green-900'
                  }`}
                >
                  {state + 1}
                </span>
              ))}
              {visitHistory.length > 10 && (
                <span className="text-slate-400 ml-2">...</span>
              )}
            </div>
            <div className="mt-2 text-xs text-slate-600">
              最近10次跳转（共{visitHistory.length}次）
            </div>
          </div>

          {/* 分布对比 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-3 text-sm">📊 分布对比</h4>
            
            <div className="space-y-3">
              {/* 当前统计分布 */}
              <div className="bg-white p-3 rounded">
                <div className="text-xs text-slate-600 mb-2">当前统计分布</div>
                {estimatedDistribution.map((prob, idx) => (
                  <div key={idx} className="mb-2">
                    <div className="flex justify-between text-xs mb-1">
                      <span>状态 {idx + 1}</span>
                      <span className="font-mono font-bold">{prob.toFixed(3)}</span>
                    </div>
                    <div className="w-full h-4 bg-slate-200 rounded overflow-hidden">
                      <motion.div
                        className={`h-full ${idx === 0 ? 'bg-blue-500' : 'bg-green-500'}`}
                        animate={{ width: `${prob * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* 理论稳态分布 */}
              <div className="bg-white p-3 rounded">
                <div className="text-xs text-slate-600 mb-2">理论稳态分布</div>
                {theoreticalSteadyState.map((prob, idx) => (
                  <div key={idx} className="mb-2">
                    <div className="flex justify-between text-xs mb-1">
                      <span>状态 {idx + 1}</span>
                      <span className="font-mono font-bold">{prob.toFixed(3)}</span>
                    </div>
                    <div className="w-full h-4 bg-slate-200 rounded overflow-hidden">
                      <div
                        className={`h-full ${idx === 0 ? 'bg-blue-400' : 'bg-green-400'}`}
                        style={{ width: `${prob * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* 误差 */}
              <div className="bg-amber-50 p-2 rounded">
                <div className="text-xs text-amber-900">
                  <strong>当前误差：</strong>
                  {Math.abs(estimatedDistribution[0] - theoreticalSteadyState[0]).toFixed(4)}
                </div>
              </div>
            </div>
          </div>

          {/* 关键洞察 */}
          <div className="bg-indigo-50 p-4 rounded-lg">
            <h4 className="font-semibold text-indigo-900 mb-2 text-sm">💡 关键洞察</h4>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• 每次跳转根据<strong>转移概率</strong>随机选择</li>
              <li>• 边的粗细表示转移概率大小</li>
              <li>• 红色数字显示每个状态被访问次数</li>
              <li>• 统计分布会逐渐收敛到稳态分布</li>
              <li>• 跳转次数越多，误差越小（大数定律）</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
