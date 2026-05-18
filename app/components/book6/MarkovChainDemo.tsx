'use client';
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type WeatherState = 'sun' | 'cloud' | 'rain';

export default function MarkovChainDemo() {
  const [currentState, setCurrentState] = useState<WeatherState>('sun');
  const [iterations, setIterations] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [history, setHistory] = useState<WeatherState[]>(['sun']);
  const [showConvergence, setShowConvergence] = useState(false);

  // 转移矩阵（列归一化）
  const T = [
    [0.7, 0.45, 0.55],  // 到sun
    [0.25, 0.3, 0.3],   // 到cloud
    [0.05, 0.25, 0.15], // 到rain
  ];

  const stateNames: Record<WeatherState, string> = {
    sun: '晴天',
    cloud: '阴天',
    rain: '雨天',
  };

  const stateIndex: Record<WeatherState, number> = {
    sun: 0,
    cloud: 1,
    rain: 2,
  };

  // 状态向量
  const getStateVector = (state: WeatherState): number[] => {
    const vec = [0, 0, 0];
    vec[stateIndex[state]] = 1;
    return vec;
  };

  // 矩阵-向量乘法
  const matrixVectorMultiply = (matrix: number[][], vector: number[]): number[] => {
    return matrix.map(row => 
      row.reduce((sum, val, i) => sum + val * vector[i], 0)
    );
  };

  // 计算n步后的状态分布
  const computeStateDistribution = (initialState: WeatherState, steps: number): number[][] => {
    let currentVec = getStateVector(initialState);
    const distributions = [currentVec];
    
    for (let i = 0; i < steps; i++) {
      currentVec = matrixVectorMultiply(T, currentVec);
      distributions.push([...currentVec]);
    }
    
    return distributions;
  };

  // 根据概率随机选择下一个状态
  const chooseNextState = (probs: number[]): WeatherState => {
    const rand = Math.random();
    let cumsum = 0;
    
    for (let i = 0; i < probs.length; i++) {
      cumsum += probs[i];
      if (rand < cumsum) {
        return ['sun', 'cloud', 'rain'][i] as WeatherState;
      }
    }
    
    return 'sun';
  };

  // 动画转移
  const animateTransition = () => {
    setIsAnimating(true);
    const currentVec = getStateVector(currentState);
    const nextProbs = matrixVectorMultiply(T, currentVec);
    
    setTimeout(() => {
      const nextState = chooseNextState(nextProbs);
      setCurrentState(nextState);
      setHistory(prev => [...prev, nextState]);
      setIterations(prev => prev + 1);
      setIsAnimating(false);
    }, 600);
  };

  // 重置
  const reset = (initialState: WeatherState = 'sun') => {
    setCurrentState(initialState);
    setIterations(0);
    setHistory([initialState]);
    setShowConvergence(false);
  };

  // 计算稳态（理论值）
  const steadyState = useMemo(() => {
    // 通过迭代计算稳态
    let vec = [1/3, 1/3, 1/3];
    for (let i = 0; i < 100; i++) {
      vec = matrixVectorMultiply(T, vec);
    }
    return vec;
  }, []);

  // 当前状态的转移概率
  const currentProbs = useMemo(() => {
    const vec = getStateVector(currentState);
    return matrixVectorMultiply(T, vec);
  }, [currentState]);

  // 收敛曲线数据
  const convergenceData = useMemo(() => {
    if (!showConvergence) return null;
    return {
      sun: computeStateDistribution('sun', 10),
      cloud: computeStateDistribution('cloud', 10),
      rain: computeStateDistribution('rain', 10),
    };
  }, [showConvergence]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          20.4 马尔科夫链：天气预测
        </h3>
        <p className="text-purple-100 text-sm">
          无记忆性质 + 状态转移 + 稳态收敛
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-purple-50 rounded-xl p-4 border border-purple-200">
          <h4 className="font-semibold text-purple-800 mb-3">马尔科夫性质："无记忆"</h4>
          <div className="text-sm text-slate-700 space-y-2">
            <div className="p-3 bg-white rounded border">
              <div className="font-mono text-sm mb-2">
                P(X<sub>i+1</sub> | X<sub>i</sub>, X<sub>i-1</sub>, ..., X<sub>0</sub>) = P(X<sub>i+1</sub> | X<sub>i</sub>)
              </div>
              <div className="text-xs">
                下一状态只依赖于当前状态，与过去状态无关
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <span className="font-semibold text-slate-700">当前状态:</span>
              <div className="flex gap-2">
                {(['sun', 'cloud', 'rain'] as WeatherState[]).map(state => (
                  <button
                    key={state}
                    onClick={() => !isAnimating && reset(state)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      currentState === state
                        ? 'bg-purple-500 text-white'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {stateNames[state]}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-2xl font-bold text-purple-600">
              第 {iterations} 天
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={animateTransition}
              disabled={isAnimating}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 disabled:from-slate-300 disabled:to-slate-400 text-white rounded-lg font-semibold transition-colors disabled:cursor-not-allowed"
            >
              {isAnimating ? '转移中...' : '转移到下一天 →'}
            </button>
            <button
              onClick={() => reset()}
              className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
            >
              重置
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* 状态转移图 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">天气状态转移图</h4>
            <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
              <defs>
                {['sun', 'cloud', 'rain'].map(to => (
                  <marker
                    key={to}
                    id={`arrow-${to}`}
                    markerWidth="10"
                    markerHeight="10"
                    refX="8"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 10 3, 0 6" fill="#a855f7" />
                  </marker>
                ))}
              </defs>

              {/* 节点位置 */}
              {(() => {
                const positions = {
                  sun: { x: 200, y: 100 },
                  cloud: { x: 320, y: 250 },
                  rain: { x: 80, y: 250 },
                };

                return (
                  <>
                    {/* 绘制边 */}
                    {(['sun', 'cloud', 'rain'] as WeatherState[]).map(from => {
                      return (['sun', 'cloud', 'rain'] as WeatherState[]).map(to => {
                        const prob = T[stateIndex[to]][stateIndex[from]];
                        if (prob === 0) return null;

                        const fromPos = positions[from];
                        const toPos = positions[to];
                        
                        // 自环
                        if (from === to) {
                          const angle = from === 'sun' ? -90 : from === 'cloud' ? 30 : 150;
                          const rad = (angle * Math.PI) / 180;
                          const offset = 40;
                          const cx = fromPos.x + Math.cos(rad) * offset;
                          const cy = fromPos.y + Math.sin(rad) * offset;
                          
                          return (
                            <g key={`${from}-${to}`}>
                              <path
                                d={`M ${fromPos.x} ${fromPos.y} Q ${cx} ${cy} ${fromPos.x} ${fromPos.y}`}
                                fill="none"
                                stroke={currentState === from ? '#a855f7' : '#cbd5e1'}
                                strokeWidth={currentState === from ? '3' : '2'}
                                markerEnd={`url(#arrow-${to})`}
                              />
                              <text
                                x={cx}
                                y={cy}
                                textAnchor="middle"
                                className="text-xs font-bold fill-purple-700"
                              >
                                {prob.toFixed(2)}
                              </text>
                            </g>
                          );
                        }

                        // 直线边
                        const dx = toPos.x - fromPos.x;
                        const dy = toPos.y - fromPos.y;
                        const len = Math.sqrt(dx * dx + dy * dy);
                        const ux = dx / len;
                        const uy = dy / len;
                        
                        return (
                          <g key={`${from}-${to}`}>
                            <line
                              x1={fromPos.x + ux * 35}
                              y1={fromPos.y + uy * 35}
                              x2={toPos.x - ux * 35}
                              y2={toPos.y - uy * 35}
                              stroke={currentState === from ? '#a855f7' : '#cbd5e1'}
                              strokeWidth={currentState === from ? '3' : '2'}
                              markerEnd={`url(#arrow-${to})`}
                            />
                            <text
                              x={(fromPos.x + toPos.x) / 2}
                              y={(fromPos.y + toPos.y) / 2}
                              textAnchor="middle"
                              className="text-xs font-bold fill-purple-700"
                            >
                              {prob.toFixed(2)}
                            </text>
                          </g>
                        );
                      });
                    })}

                    {/* 绘制节点 */}
                    {(['sun', 'cloud', 'rain'] as WeatherState[]).map(state => {
                      const pos = positions[state];
                      const isCurrent = currentState === state;
                      
                      return (
                        <motion.g
                          key={state}
                          animate={{
                            scale: isCurrent ? [1, 1.1, 1] : 1,
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r="30"
                            fill={isCurrent ? '#a855f7' : '#94a3b8'}
                            stroke="white"
                            strokeWidth="3"
                          />
                          <text
                            x={pos.x}
                            y={pos.y + 5}
                            textAnchor="middle"
                            className="text-sm font-bold fill-white"
                          >
                            {state === 'sun' ? '☀️' : state === 'cloud' ? '☁️' : '🌧️'}
                          </text>
                        </motion.g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>

            <div className="mt-4 p-4 bg-purple-50 rounded border border-purple-200">
              <div className="text-sm text-slate-700">
                <div className="font-semibold mb-2">当前转移概率</div>
                <div className="space-y-1 text-xs">
                  {(['sun', 'cloud', 'rain'] as WeatherState[]).map((state, idx) => (
                    <div key={state} className="flex justify-between">
                      <span>{stateNames[currentState]} → {stateNames[state]}:</span>
                      <span className="font-bold">{currentProbs[idx].toFixed(3)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 转移矩阵和历史 */}
          <div className="min-w-0 space-y-4">
            <div>
              <h4 className="font-semibold text-slate-800 mb-4">转移矩阵 T</h4>
              <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                <div className="grid grid-cols-4 gap-1 text-center text-xs">
                  <div></div>
                  {['☀️', '☁️', '🌧️'].map((icon, idx) => (
                    <div key={idx} className="font-bold text-slate-700">{icon}</div>
                  ))}
                  
                  {T.map((row, i) => (
                    <React.Fragment key={i}>
                      <div className="font-bold text-slate-700 flex items-center text-xs">
                        {['☀️', '☁️', '🌧️'][i]}
                      </div>
                      {row.map((val, j) => (
                        <div
                          key={j}
                          className={`aspect-square flex items-center justify-center font-bold rounded text-[10px] ${
                            stateIndex[currentState] === j
                              ? 'bg-purple-500 text-white'
                              : 'bg-blue-200 text-blue-800'
                          }`}
                        >
                          {val.toFixed(2)}
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
                <div className="mt-3 text-xs text-slate-600">
                  每列和 = 1（列归一化）
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-800 mb-4">天气历史（最近20天）</h4>
              <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                <div className="flex flex-wrap gap-2">
                  {history.slice(-20).map((state, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className={`w-10 h-10 rounded flex items-center justify-center text-xl ${
                        state === 'sun' ? 'bg-yellow-200' : state === 'cloud' ? 'bg-gray-300' : 'bg-blue-200'
                      }`}
                    >
                      {state === 'sun' ? '☀️' : state === 'cloud' ? '☁️' : '🌧️'}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded border border-green-200">
              <div className="text-sm text-slate-700">
                <div className="font-semibold text-green-800 mb-2">稳态分布（理论值）</div>
                <div className="space-y-1 text-xs">
                  {(['sun', 'cloud', 'rain'] as WeatherState[]).map((state, idx) => (
                    <div key={state} className="flex justify-between">
                      <span>{stateNames[state]}:</span>
                      <span className="font-bold">{steadyState[idx].toFixed(3)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-xs text-slate-600">
                  无论初始状态如何，最终都会收敛到这个分布
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 稳态收敛可视化 */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-slate-800">稳态收敛演示</h4>
            <button
              onClick={() => setShowConvergence(!showConvergence)}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
            >
              {showConvergence ? '隐藏' : '显示'}收敛曲线
            </button>
          </div>

          <AnimatePresence>
            {showConvergence && convergenceData && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-6"
              >
                {(['sun', 'cloud', 'rain'] as WeatherState[]).map((initialState, idx) => {
                  const data = convergenceData[initialState];
                  
                  return (
                    <div key={initialState} className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                      <div className="text-sm font-semibold text-slate-700 mb-3">
                        初始状态：{stateNames[initialState]}
                      </div>
                      <svg width="100%" height="200" viewBox="0 0 600 200">
                        {/* 坐标轴 */}
                        <line x1="50" y1="150" x2="550" y2="150" stroke="#94a3b8" strokeWidth="2" />
                        <line x1="50" y1="20" x2="50" y2="150" stroke="#94a3b8" strokeWidth="2" />
                        
                        {/* 网格 */}
                        {[0, 0.25, 0.5, 0.75, 1].map(val => (
                          <g key={val}>
                            <line
                              x1="45"
                              y1={150 - val * 130}
                              x2="50"
                              y2={150 - val * 130}
                              stroke="#94a3b8"
                              strokeWidth="1"
                            />
                            <text
                              x="35"
                              y={150 - val * 130 + 4}
                              textAnchor="end"
                              className="text-xs fill-slate-600"
                            >
                              {val.toFixed(2)}
                            </text>
                          </g>
                        ))}
                        
                        {/* 曲线 */}
                        {[0, 1, 2].map(stateIdx => {
                          const points = data.map((dist, i) => ({
                            x: 50 + (i / 10) * 500,
                            y: 150 - dist[stateIdx] * 130,
                          }));
                          
                          const path = points.map((p, i) => 
                            `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
                          ).join(' ');
                          
                          const colors = ['#eab308', '#94a3b8', '#3b82f6'];
                          
                          return (
                            <path
                              key={stateIdx}
                              d={path}
                              fill="none"
                              stroke={colors[stateIdx]}
                              strokeWidth="2"
                            />
                          );
                        })}
                        
                        {/* 稳态线 */}
                        {[0, 1, 2].map(stateIdx => {
                          const y = 150 - steadyState[stateIdx] * 130;
                          const colors = ['#eab308', '#94a3b8', '#3b82f6'];
                          
                          return (
                            <line
                              key={stateIdx}
                              x1="50"
                              y1={y}
                              x2="550"
                              y2={y}
                              stroke={colors[stateIdx]}
                              strokeWidth="1"
                              strokeDasharray="4"
                              opacity="0.5"
                            />
                          );
                        })}
                        
                        {/* 图例 */}
                        <g transform="translate(400, 30)">
                          {['☀️晴', '☁️阴', '🌧️雨'].map((label, i) => (
                            <g key={i} transform={`translate(0, ${i * 20})`}>
                              <line
                                x1="0"
                                y1="0"
                                x2="20"
                                y2="0"
                                stroke={['#eab308', '#94a3b8', '#3b82f6'][i]}
                                strokeWidth="2"
                              />
                              <text x="25" y="4" className="text-xs fill-slate-700">
                                {label}
                              </text>
                            </g>
                          ))}
                        </g>
                        
                        <text x="300" y="180" textAnchor="middle" className="text-sm fill-slate-600">
                          迭代次数
                        </text>
                        <text x="20" y="100" textAnchor="middle" className="text-sm fill-slate-600" transform="rotate(-90, 20, 100)">
                          概率
                        </text>
                      </svg>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">不可约性</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>从任何状态都可以到达任何其他状态</div>
              <div className="p-3 bg-white rounded border text-xs">
                天气系统满足不可约性：<br/>
                晴→阴→雨→晴 都有正概率
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">非周期性</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>返回同一状态不需要固定步数</div>
              <div className="p-3 bg-white rounded border text-xs">
                天气系统满足非周期性：<br/>
                存在自环（晴→晴）
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">正常返</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>从任何状态出发，期望返回时间有限</div>
              <div className="p-3 bg-white rounded border text-xs">
                天气系统满足正常返：<br/>
                所有状态都会被反复访问
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
