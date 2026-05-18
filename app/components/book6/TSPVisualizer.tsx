'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Algorithm = 'greedy' | '2opt' | 'comparison';
type AnimationState = 'idle' | 'running' | 'paused' | 'completed';

interface City {
  id: number;
  x: number;
  y: number;
  name: string;
}

interface Candidate {
  city: number;
  distance: number;
}

interface Step {
  tour: number[];
  current: number;
  candidates: Candidate[];
  choice: number;
}

export default function TSPVisualizer() {
  const [numCities, setNumCities] = useState(8);
  const [algorithm, setAlgorithm] = useState<Algorithm>('greedy');
  const [animationState, setAnimationState] = useState<AnimationState>('idle');
  const [currentStep, setCurrentStep] = useState(0);
  const [showGuide, setShowGuide] = useState(false);

  const cities = useMemo<City[]>(() => {
    // 使用不规则分布，让贪心算法产生交叉路径
    const positions8 = [
      { x: 100, y: 150 },   // A - 左上
      { x: 200, y: 100 },   // B - 中上
      { x: 400, y: 150 },   // C - 右上
      { x: 450, y: 250 },   // D - 右中
      { x: 380, y: 400 },   // E - 右下
      { x: 200, y: 450 },   // F - 中下
      { x: 80, y: 380 },    // G - 左下
      { x: 120, y: 250 }    // H - 左中
    ];

    const positions6 = [
      { x: 120, y: 150 },
      { x: 300, y: 100 },
      { x: 420, y: 250 },
      { x: 350, y: 400 },
      { x: 150, y: 420 },
      { x: 100, y: 280 }
    ];

    const positions4 = [
      { x: 150, y: 150 },
      { x: 350, y: 150 },
      { x: 350, y: 350 },
      { x: 150, y: 350 }
    ];

    let positions = positions8;
    if (numCities <= 4) positions = positions4;
    else if (numCities <= 6) positions = positions6;
    
    // 如果需要更多城市，在现有基础上插入
    if (numCities > 8) {
      const extras = numCities - 8;
      for (let i = 0; i < extras; i++) {
        const angle = (i / extras) * 2 * Math.PI;
        positions.push({
          x: 250 + 120 * Math.cos(angle),
          y: 250 + 120 * Math.sin(angle)
        });
      }
    }

    return positions.slice(0, numCities).map((pos, i) => ({
      id: i,
      x: pos.x,
      y: pos.y,
      name: String.fromCharCode(65 + i)
    }));
  }, [numCities]);

  const calculateDistance = (city1: City, city2: City) => {
    return Math.sqrt(Math.pow(city2.x - city1.x, 2) + Math.pow(city2.y - city1.y, 2));
  };

  const calculateTourDistance = (tour: number[]) => {
    let total = 0;
    for (let i = 0; i < tour.length - 1; i++) {
      total += calculateDistance(cities[tour[i]], cities[tour[i + 1]]);
    }
    return total;
  };

  // 贪心算法（最近邻）
  const greedyTour = useMemo(() => {
    const visited = new Set<number>([0]);
    const tour = [0];
    let current = 0;

    while (visited.size < numCities) {
      let nearest = -1;
      let minDist = Infinity;

      for (let i = 0; i < numCities; i++) {
        if (!visited.has(i)) {
          const dist = calculateDistance(cities[current], cities[i]);
          if (dist < minDist) {
            minDist = dist;
            nearest = i;
          }
        }
      }

      if (nearest !== -1) {
        visited.add(nearest);
        tour.push(nearest);
        current = nearest;
      }
    }
    tour.push(0);
    return tour;
  }, [cities, numCities]);

  // 2-opt优化
  const twoOptTour = useMemo(() => {
    let tour = [...greedyTour];
    let improved = true;

    while (improved) {
      improved = false;
      for (let i = 1; i < tour.length - 2; i++) {
        for (let j = i + 1; j < tour.length - 1; j++) {
          const oldDist = 
            calculateDistance(cities[tour[i - 1]], cities[tour[i]]) +
            calculateDistance(cities[tour[j]], cities[tour[j + 1]]);
          
          const newDist =
            calculateDistance(cities[tour[i - 1]], cities[tour[j]]) +
            calculateDistance(cities[tour[i]], cities[tour[j + 1]]);

          if (newDist < oldDist) {
            // 反转i到j之间的子路径
            const reversed = tour.slice(i, j + 1).reverse();
            tour = [...tour.slice(0, i), ...reversed, ...tour.slice(j + 1)];
            improved = true;
          }
        }
      }
    }
    return tour;
  }, [greedyTour, cities]);

  const greedyDistance = calculateTourDistance(greedyTour);
  const optimizedDistance = calculateTourDistance(twoOptTour);
  const improvement = ((greedyDistance - optimizedDistance) / greedyDistance * 100).toFixed(1);

  // 贪心算法动画步骤
  const greedySteps = useMemo(() => {
    const steps: Step[] = [];
    const visited = new Set<number>([0]);
    const tour = [0];
    let current = 0;

    steps.push({ tour: [...tour], current, candidates: [], choice: -1 });

    while (visited.size < numCities) {
      const candidates: Candidate[] = [];
      let nearest = -1;
      let minDist = Infinity;

      for (let i = 0; i < numCities; i++) {
        if (!visited.has(i)) {
          const dist = calculateDistance(cities[current], cities[i]);
          candidates.push({ city: i, distance: dist });
          if (dist < minDist) {
            minDist = dist;
            nearest = i;
          }
        }
      }

      if (nearest !== -1) {
        visited.add(nearest);
        tour.push(nearest);
        steps.push({ tour: [...tour], current: nearest, candidates, choice: nearest });
        current = nearest;
      }
    }

    tour.push(0);
    steps.push({ tour: [...tour], current: 0, candidates: [], choice: -1 });
    return steps;
  }, [cities, numCities]);

  useEffect(() => {
    if (animationState === 'running' && algorithm === 'greedy') {
      if (currentStep < greedySteps.length - 1) {
        const timer = setTimeout(() => {
          setCurrentStep(currentStep + 1);
        }, 1000);
        return () => clearTimeout(timer);
      } else {
        setAnimationState('completed');
      }
    }
  }, [animationState, currentStep, greedySteps.length, algorithm]);

  const startAnimation = () => {
    setCurrentStep(0);
    setAnimationState('running');
  };

  const resetAnimation = () => {
    setCurrentStep(0);
    setAnimationState('idle');
  };

  const renderTour = (tour: number[], color: string, showLabels: boolean = true) => {
    return (
      <>
        {tour.slice(0, -1).map((cityIdx, i) => {
          const city1 = cities[cityIdx];
          const city2 = cities[tour[i + 1]];
          return (
            <line
              key={`edge-${i}`}
              x1={city1.x}
              y1={city1.y}
              x2={city2.x}
              y2={city2.y}
              stroke={color}
              strokeWidth={3}
            />
          );
        })}
        {cities.map((city, idx) => (
          <g key={`city-${idx}`}>
            <circle
              cx={city.x}
              cy={city.y}
              r={20}
              fill={idx === 0 ? '#10b981' : color}
              stroke="white"
              strokeWidth={3}
            />
            {showLabels && (
              <text
                x={city.x}
                y={city.y + 5}
                textAnchor="middle"
                className="text-sm font-bold fill-white"
              >
                {city.name}
              </text>
            )}
          </g>
        ))}
      </>
    );
  };

  const currentStepData = algorithm === 'greedy' && animationState !== 'idle' 
    ? greedySteps[currentStep] 
    : null;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          旅行商问题可视化
        </h3>
        <p className="text-orange-100 text-sm">
          算法探索与优化过程
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            观察不同算法的探索过程
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowGuide(!showGuide)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            <span>💡</span>
            {showGuide ? '隐藏' : '引导'}
          </motion.button>
        </div>

        <AnimatePresence>
          {showGuide && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">🧠</span>
                <div>
                  <h4 className="font-bold text-orange-800 mb-2">算法策略</h4>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• <strong>贪心算法：</strong>每步选最近城市（快但不一定最优）</li>
                    <li>• <strong>2-opt优化：</strong>交换边改进路线（局部搜索）</li>
                    <li>• <strong>对比模式：</strong>观察不同策略的效果差异</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-6 flex gap-3">
          <button
            onClick={() => { setAlgorithm('greedy'); resetAnimation(); }}
            className={`flex-1 px-4 py-2 rounded-lg font-semibold ${
              algorithm === 'greedy' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            贪心算法
          </button>
          <button
            onClick={() => { setAlgorithm('2opt'); resetAnimation(); }}
            className={`flex-1 px-4 py-2 rounded-lg font-semibold ${
              algorithm === '2opt' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            2-opt优化
          </button>
          <button
            onClick={() => { setAlgorithm('comparison'); resetAnimation(); }}
            className={`flex-1 px-4 py-2 rounded-lg font-semibold ${
              algorithm === 'comparison' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            算法对比
          </button>
        </div>

        {algorithm === 'greedy' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-semibold text-slate-800">贪心算法（最近邻）</h4>
                <div className="flex gap-2">
                  <button
                    onClick={startAnimation}
                    disabled={animationState === 'running'}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-semibold hover:bg-green-600 disabled:opacity-50"
                  >
                    {animationState === 'idle' ? '开始' : animationState === 'completed' ? '重新开始' : '运行中...'}
                  </button>
                  <button
                    onClick={resetAnimation}
                    className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-300"
                  >
                    重置
                  </button>
                </div>
              </div>

              <svg width="500" height="500" className="bg-white rounded-lg border border-slate-200">
                {animationState === 'idle' ? (
                  renderTour(greedyTour, '#f97316')
                ) : currentStepData ? (
                  <>
                    {/* 已完成的路径 */}
                    {currentStepData.tour.slice(0, -1).map((cityIdx, i) => {
                      if (i < currentStepData.tour.length - 2) {
                        const city1 = cities[cityIdx];
                        const city2 = cities[currentStepData.tour[i + 1]];
                        return (
                          <line
                            key={`done-${i}`}
                            x1={city1.x}
                            y1={city1.y}
                            x2={city2.x}
                            y2={city2.y}
                            stroke="#10b981"
                            strokeWidth={3}
                          />
                        );
                      }
                      return null;
                    })}

                    {/* 候选连接 */}
                    {currentStepData.candidates.map((candidate, idx) => {
                      const fromCity = cities[currentStepData.current];
                      const toCity = cities[candidate.city];
                      const isChosen = candidate.city === currentStepData.choice;
                      return (
                        <motion.line
                          key={`candidate-${idx}`}
                          x1={fromCity.x}
                          y1={fromCity.y}
                          x2={toCity.x}
                          y2={toCity.y}
                          stroke={isChosen ? '#f97316' : '#94a3b8'}
                          strokeWidth={isChosen ? 3 : 1}
                          strokeDasharray={isChosen ? '0' : '4,4'}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: isChosen ? 1 : 0.3 }}
                        />
                      );
                    })}

                    {/* 城市节点 */}
                    {cities.map((city, idx) => {
                      const isVisited = currentStepData.tour.includes(idx);
                      const isCurrent = idx === currentStepData.current;
                      const isCandidate = currentStepData.candidates.some(c => c.city === idx);
                      
                      return (
                        <g key={`city-${idx}`}>
                          <motion.circle
                            cx={city.x}
                            cy={city.y}
                            r={20}
                            fill={idx === 0 ? '#10b981' : isCurrent ? '#f97316' : isVisited ? '#94a3b8' : 'white'}
                            stroke={isCandidate ? '#f97316' : '#cbd5e1'}
                            strokeWidth={isCandidate ? 3 : 2}
                            animate={{ scale: isCurrent ? 1.2 : 1 }}
                          />
                          <text
                            x={city.x}
                            y={city.y + 5}
                            textAnchor="middle"
                            className={`text-sm font-bold ${isVisited || idx === 0 ? 'fill-white' : 'fill-slate-700'}`}
                          >
                            {city.name}
                          </text>
                        </g>
                      );
                    })}
                  </>
                ) : null}
              </svg>

              {currentStepData && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm">
                    <div className="font-semibold text-blue-800 mb-2">
                      步骤 {currentStep + 1}/{greedySteps.length}
                    </div>
                    {currentStepData.candidates.length > 0 && (
                      <div className="text-blue-700">
                        从 <strong>{cities[currentStepData.current].name}</strong> 考虑 {currentStepData.candidates.length} 个候选城市：
                        <div className="mt-2 space-y-1">
                          {currentStepData.candidates.map(c => (
                            <div key={c.city} className={c.city === currentStepData.choice ? 'font-bold text-orange-600' : ''}>
                              • {cities[c.city].name}: {c.distance.toFixed(1)}
                              {c.city === currentStepData.choice && ' ← 选择最近'}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-4 text-center text-sm text-slate-600">
                贪心距离: {greedyDistance.toFixed(1)}
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-semibold text-orange-800 mb-4">算法说明</h4>
              
              <div className="space-y-4 text-sm text-slate-700">
                <div className="bg-white rounded p-4 border">
                  <div className="font-semibold text-orange-700 mb-2">策略</div>
                  <div className="text-xs space-y-1">
                    <div>1. 从起点开始</div>
                    <div>2. 每次选择<strong>最近的未访问城市</strong></div>
                    <div>3. 重复直到所有城市访问完</div>
                    <div>4. 返回起点</div>
                  </div>
                </div>

                <div className="bg-white rounded p-4 border">
                  <div className="font-semibold text-blue-700 mb-2">优点</div>
                  <div className="text-xs space-y-1">
                    <div>• 简单直观</div>
                    <div>• 时间复杂度 O(n²)</div>
                    <div>• 总能得到一个解</div>
                  </div>
                </div>

                <div className="bg-white rounded p-4 border">
                  <div className="font-semibold text-red-700 mb-2">缺点</div>
                  <div className="text-xs space-y-1">
                    <div>• 容易陷入<strong>局部最优</strong></div>
                    <div>• 最后可能需要长距离回到起点</div>
                    <div>• 结果依赖起点选择</div>
                    <div>• 一般比最优解差15-25%</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-yellow-50 rounded border border-yellow-200">
                <div className="text-xs text-yellow-800">
                  <strong>贪心失败的原因：</strong>
                  每步只看当前最优，忽略了全局影响。最后几步可能被迫走很远的距离。
                </div>
              </div>
            </div>
          </div>
        )}

        {algorithm === '2opt' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-slate-800 mb-4">2-opt局部优化</h4>
              
              <svg width="500" height="500" className="bg-white rounded-lg border border-slate-200">
                {renderTour(twoOptTour, '#8b5cf6')}
              </svg>

              <div className="mt-4 grid grid-cols-2 gap-4 text-center text-sm">
                <div className="bg-orange-50 rounded p-3 border border-orange-200">
                  <div className="text-orange-600 font-semibold">贪心初始</div>
                  <div className="text-2xl font-bold text-orange-700">{greedyDistance.toFixed(1)}</div>
                </div>
                <div className="bg-purple-50 rounded p-3 border border-purple-200">
                  <div className="text-purple-600 font-semibold">2-opt优化</div>
                  <div className="text-2xl font-bold text-purple-700">{optimizedDistance.toFixed(1)}</div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <div className="inline-block bg-green-50 rounded-lg px-4 py-2 border border-green-200">
                  <div className="text-sm text-green-700">
                    改进 <strong className="text-lg">{improvement}%</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-4">2-opt原理</h4>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="bg-white rounded p-4 border">
                  <div className="font-semibold text-purple-700 mb-2">边交换策略</div>
                  <div className="text-xs space-y-2">
                    <div>1. 选择路径中的两条边</div>
                    <div>2. 断开这两条边</div>
                    <div>3. 重新连接（反转中间部分）</div>
                    <div>4. 如果距离更短，保留新路径</div>
                    <div>5. 重复直到无法改进</div>
                  </div>
                </div>

                <div className="bg-white rounded p-4 border">
                  <div className="font-semibold text-blue-700 mb-2">为什么有效</div>
                  <div className="text-xs space-y-1">
                    <div>• 消除<strong>路径交叉</strong></div>
                    <div>• 贪心算法常产生交叉</div>
                    <div>• 交叉必然不是最优</div>
                  </div>
                </div>

                <div className="bg-white rounded p-4 border">
                  <div className="font-semibold text-green-700 mb-2">复杂度</div>
                  <div className="text-xs space-y-1">
                    <div>• 单次迭代: O(n²)</div>
                    <div>• 迭代次数不确定</div>
                    <div>• 实践中很快收敛</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {algorithm === 'comparison' && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-4 text-center">算法对比</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border rounded-xl p-4">
                <div className="text-center mb-2">
                  <span className="font-semibold text-orange-600">贪心算法</span>
                </div>
                <svg width="100%" height="400" viewBox="0 0 500 500" className="bg-white rounded-lg">
                  {renderTour(greedyTour, '#f97316', false)}
                </svg>
                <div className="mt-2 text-center">
                  <div className="text-sm text-slate-600">距离</div>
                  <div className="text-xl font-bold text-orange-600">{greedyDistance.toFixed(1)}</div>
                  <div className="text-xs text-slate-500 mt-1">快速但不够优</div>
                </div>
              </div>

              <div className="border rounded-xl p-4">
                <div className="text-center mb-2">
                  <span className="font-semibold text-purple-600">2-opt优化</span>
                </div>
                <svg width="100%" height="400" viewBox="0 0 500 500" className="bg-white rounded-lg">
                  {renderTour(twoOptTour, '#8b5cf6', false)}
                </svg>
                <div className="mt-2 text-center">
                  <div className="text-sm text-slate-600">距离</div>
                  <div className="text-xl font-bold text-purple-600">{optimizedDistance.toFixed(1)}</div>
                  <div className="text-xs text-slate-500 mt-1">改进 {improvement}%</div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">策略对比</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-blue-100">
                    <tr>
                      <th className="p-3 text-left">算法</th>
                      <th className="p-3">时间复杂度</th>
                      <th className="p-3">解质量</th>
                      <th className="p-3">适用场景</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr className="border-b">
                      <td className="p-3 font-semibold">贪心（最近邻）</td>
                      <td className="p-3 text-center">O(n²)</td>
                      <td className="p-3 text-center">⭐⭐</td>
                      <td className="p-3 text-xs">快速初始解</td>
                    </tr>
                    <tr className="border-b bg-slate-50">
                      <td className="p-3 font-semibold">2-opt优化</td>
                      <td className="p-3 text-center">O(n²) × 迭代</td>
                      <td className="p-3 text-center">⭐⭐⭐⭐</td>
                      <td className="p-3 text-xs">局部搜索改进</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-semibold">暴力枚举</td>
                      <td className="p-3 text-center">O(n!)</td>
                      <td className="p-3 text-center">⭐⭐⭐⭐⭐</td>
                      <td className="p-3 text-xs">小规模精确解</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">Christofides</td>
                      <td className="p-3 text-center">O(n³)</td>
                      <td className="p-3 text-center">⭐⭐⭐⭐</td>
                      <td className="p-3 text-xs">保证1.5倍最优</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-slate-800">城市数量: {numCities}</h4>
            <div className="text-sm text-slate-600">
              可能路线: <strong className="text-orange-600">{factorial(numCities - 1) / 2}</strong>
            </div>
          </div>
          
          <input
            type="range"
            min={4}
            max={12}
            value={numCities}
            onChange={(e) => {
              setNumCities(parseInt(e.target.value));
              resetAnimation();
            }}
            className="w-full"
          />
          
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>4城市</span>
            <span>12城市</span>
          </div>

          <div className="mt-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded border border-yellow-200">
            <div className="text-sm text-yellow-800">
              <div className="font-semibold mb-2">组合爆炸 💥</div>
              <div className="text-xs space-y-1">
                <div>• 4城市: 3条路线（可枚举）</div>
                <div>• 8城市: 2,520条路线（勉强可枚举）</div>
                <div>• 12城市: 19,958,400条路线（暴力不可行）</div>
                <div>• 20城市: 60,822,550,204,416,000条路线 😱</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function factorial(n: number): number {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
