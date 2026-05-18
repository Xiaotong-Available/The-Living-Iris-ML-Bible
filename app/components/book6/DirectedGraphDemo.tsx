'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type AnimalState = 'chicken' | 'rabbit';
type CityNode = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';

export default function DirectedGraphDemo() {
  const [activeTab, setActiveTab] = useState<'animal' | 'city'>('animal');
  const [animalState, setAnimalState] = useState<AnimalState>('chicken');
  const [showMatrixMultiply, setShowMatrixMultiply] = useState(false);
  const [selectedCity, setSelectedCity] = useState<CityNode>('a');

  // 鸡兔互变的邻接矩阵（行归一化，每行和=1）
  const A_animal = [
    [0.7, 0.3],
    [0.2, 0.8],
  ];

  // 转移矩阵（列归一化，每列和=1）
  const T_animal = [
    [0.7, 0.2],
    [0.3, 0.8],
  ];

  // 状态向量（行向量形式）
  const getStateVector = (state: AnimalState): number[] => {
    return state === 'chicken' ? [1, 0] : [0, 1];
  };

  // 行向量 × 矩阵
  const rowVectorMultiply = (vec: number[], mat: number[][]): number[] => {
    return mat[0].map((_, j) => vec.reduce((sum, val, i) => sum + val * mat[i][j], 0));
  };

  const currentVector = getStateVector(animalState);
  const nextVector = rowVectorMultiply(currentVector, A_animal);

  // 航班网络
  const cityPositions: Record<CityNode, { x: number; y: number }> = {
    a: { x: 200, y: 250 },
    b: { x: 400, y: 150 },
    c: { x: 450, y: 300 },
    d: { x: 400, y: 450 },
    e: { x: 200, y: 450 },
    f: { x: 150, y: 150 },
  };

  // 有向图的邻接矩阵
  const A_city = [
    [0, 0, 1, 0, 0, 1],
    [1, 0, 0, 0, 1, 0],
    [0, 1, 0, 1, 0, 0],
    [1, 0, 0, 0, 1, 0],
    [0, 0, 1, 0, 0, 1],
    [0, 1, 1, 0, 0, 0],
  ];

  // 计算出度
  const outDegrees = A_city.map(row => row.reduce((sum, val) => sum + val, 0));

  // 转移矩阵（每行归一化）
  const T_city = A_city.map((row, i) => row.map(val => outDegrees[i] > 0 ? val / outDegrees[i] : 0));

  const cityNames: CityNode[] = ['a', 'b', 'c', 'd', 'e', 'f'];
  const cityIndex = { a: 0, b: 1, c: 2, d: 3, e: 4, f: 5 };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-amber-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          20.3 转移矩阵：有向图
        </h3>
        <p className="text-orange-100 text-sm">
          非对称邻接矩阵 + 状态转移动画
        </p>
      </div>

      <div className="p-6">
        {/* Tab切换 */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setActiveTab('animal')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'animal'
                ? 'bg-orange-500 text-white shadow-lg scale-105'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            🐔🐰 鸡兔互变
          </button>
          <button
            onClick={() => setActiveTab('city')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'city'
                ? 'bg-orange-500 text-white shadow-lg scale-105'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            ✈️ 航班网络
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'animal' && (
            <motion.div
              key="animal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* 核心概念 */}
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-200">
                <h4 className="font-bold text-orange-800 mb-4">核心关系：A = T^T</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded border">
                    <div className="font-semibold text-orange-700 mb-2">邻接矩阵 A（行归一化）</div>
                    <div className="font-mono text-sm mb-2">
                      [0.7  0.3]<br />
                      [0.2  0.8]
                    </div>
                    <div className="text-xs text-slate-600">
                      每行和 = 1<br />
                      A[i][j] = 从状态i到状态j的概率
                    </div>
                  </div>
                  <div className="p-4 bg-white rounded border">
                    <div className="font-semibold text-green-700 mb-2">转移矩阵 T（列归一化）</div>
                    <div className="font-mono text-sm mb-2">
                      [0.7  0.2]<br />
                      [0.3  0.8]
                    </div>
                    <div className="text-xs text-slate-600">
                      每列和 = 1<br />
                      T = A^T（转置关系）
                    </div>
                  </div>
                </div>
              </div>

              {/* 有向图 */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">有向图可视化</h4>
                  <svg width="100%" height="300" viewBox="0 0 400 300" className="bg-slate-50 rounded-lg border">
                    <defs>
                      <marker id="arrow-chicken" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                      </marker>
                    </defs>

                    {/* 自环 - 鸡 */}
                    <path
                      d="M 100 100 Q 60 60 75 90"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3"
                      markerEnd="url(#arrow-chicken)"
                    />
                    <text x="50" y="70" className="text-xs font-bold fill-green-700">0.7</text>

                    {/* 自环 - 兔 */}
                    <path
                      d="M 300 100 Q 340 60 325 90"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="3"
                      markerEnd="url(#arrow-chicken)"
                    />
                    <text x="340" y="70" className="text-xs font-bold fill-orange-700">0.8</text>

                    {/* 鸡 → 兔 */}
                    <path
                      d="M 125 90 Q 200 50 275 90"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="3"
                      markerEnd="url(#arrow-chicken)"
                    />
                    <text x="200" y="45" className="text-xs font-bold fill-blue-700">0.3</text>

                    {/* 兔 → 鸡 */}
                    <path
                      d="M 275 110 Q 200 150 125 110"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="3"
                      markerEnd="url(#arrow-chicken)"
                    />
                    <text x="200" y="165" className="text-xs font-bold fill-purple-700">0.2</text>

                    {/* 节点 */}
                    <circle cx="100" cy="100" r="40" fill="#10b981" stroke="white" strokeWidth="3" />
                    <text x="100" y="110" textAnchor="middle" className="text-3xl">🐔</text>
                    <text x="100" y="160" textAnchor="middle" className="text-sm font-bold fill-slate-700">Chicken</text>

                    <circle cx="300" cy="100" r="40" fill="#f59e0b" stroke="white" strokeWidth="3" />
                    <text x="300" y="110" textAnchor="middle" className="text-3xl">🐰</text>
                    <text x="300" y="160" textAnchor="middle" className="text-sm font-bold fill-slate-700">Rabbit</text>
                  </svg>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">状态选择</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setAnimalState('chicken')}
                      className={`p-6 rounded-xl border-2 transition-all ${
                        animalState === 'chicken'
                          ? 'bg-green-100 border-green-500 scale-105'
                          : 'bg-white border-slate-200 hover:border-green-300'
                      }`}
                    >
                      <div className="text-4xl mb-2">🐔</div>
                      <div className="font-bold">鸡</div>
                    </button>
                    <button
                      onClick={() => setAnimalState('rabbit')}
                      className={`p-6 rounded-xl border-2 transition-all ${
                        animalState === 'rabbit'
                          ? 'bg-orange-100 border-orange-500 scale-105'
                          : 'bg-white border-slate-200 hover:border-orange-300'
                      }`}
                    >
                      <div className="text-4xl mb-2">🐰</div>
                      <div className="font-bold">兔</div>
                    </button>
                  </div>

                  <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-sm font-semibold text-blue-800 mb-2">当前状态向量</div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-lg">x = [{currentVector.join(', ')}]</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 矩阵乘法动画 */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-purple-800">状态转移：矩阵-向量乘法</h4>
                  <button
                    onClick={() => setShowMatrixMultiply(!showMatrixMultiply)}
                    className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors text-sm"
                  >
                    {showMatrixMultiply ? '隐藏' : '显示'}详细计算
                  </button>
                </div>

                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-xs text-slate-600 mb-2">当前状态</div>
                    <motion.div
                      className="p-4 bg-white rounded-lg border-2 border-blue-300"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <div className="font-mono font-bold text-blue-700">
                        [{currentVector.join(', ')}]
                      </div>
                    </motion.div>
                  </div>

                  <div className="text-3xl">×</div>

                  <div className="text-center">
                    <div className="text-xs text-slate-600 mb-2">邻接矩阵 A</div>
                    <div className="p-4 bg-white rounded-lg border-2 border-green-300">
                      <div className="font-mono text-sm">
                        [0.7  0.3]<br />
                        [0.2  0.8]
                      </div>
                    </div>
                  </div>

                  <div className="text-3xl">=</div>

                  <div className="text-center">
                    <div className="text-xs text-slate-600 mb-2">下一状态</div>
                    <motion.div
                      className="p-4 bg-white rounded-lg border-2 border-orange-300"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                    >
                      <div className="font-mono font-bold text-orange-700">
                        [{nextVector.map(v => v.toFixed(1)).join(', ')}]
                      </div>
                    </motion.div>
                  </div>
                </div>

                {showMatrixMultiply && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-white rounded-lg border"
                  >
                    <div className="text-sm text-slate-700 space-y-2">
                      <div className="font-semibold text-purple-700">计算过程：</div>
                      <div className="font-mono text-xs space-y-1">
                        <div>P(鸡) = {currentVector[0]} × 0.7 + {currentVector[1]} × 0.2 = {nextVector[0].toFixed(1)}</div>
                        <div>P(兔) = {currentVector[0]} × 0.3 + {currentVector[1]} × 0.8 = {nextVector[1].toFixed(1)}</div>
                      </div>
                      <div className="mt-3 p-3 bg-purple-50 rounded text-xs">
                        <strong>解释：</strong>
                        {animalState === 'chicken' 
                          ? '从鸡状态出发，有70%留在鸡，30%变成兔' 
                          : '从兔状态出发，有20%变成鸡，80%留在兔'}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'city' && (
            <motion.div
              key="city"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* 说明 */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
                <h4 className="font-bold text-blue-800 mb-4">航班网络：有向图的转移矩阵</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>将无向图的每条边改为两条反向的有向边，就得到有向图。</p>
                  <p>假设从每个城市出发，乘坐各航班的<strong>机会均等</strong>，可以计算转移矩阵。</p>
                </div>
              </div>

              {/* 城市选择 */}
              <div>
                <h4 className="font-semibold text-slate-800 mb-4">选择起飞城市</h4>
                <div className="grid grid-cols-6 gap-3">
                  {cityNames.map(city => (
                    <button
                      key={city}
                      onClick={() => setSelectedCity(city)}
                      className={`p-4 rounded-lg border-2 font-bold transition-all ${
                        selectedCity === city
                          ? 'bg-blue-100 border-blue-500 scale-110'
                          : 'bg-white border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      {city.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* 有向图可视化 */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">
                    从城市 <span className="text-blue-600 text-xl">{selectedCity.toUpperCase()}</span> 出发的航班
                  </h4>
                  <svg width="100%" height="500" viewBox="0 0 600 600" className="bg-slate-50 rounded-lg border">
                    <defs>
                      <marker id="arrow-city" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                      </marker>
                      <marker id="arrow-city-highlight" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                      </marker>
                    </defs>

                    {/* 绘制所有边 */}
                    {cityNames.map((from, i) =>
                      cityNames.map((to, j) => {
                        if (A_city[i][j] === 0) return null;
                        
                        const fromPos = cityPositions[from];
                        const toPos = cityPositions[to];
                        const isHighlight = from === selectedCity;
                        
                        const dx = toPos.x - fromPos.x;
                        const dy = toPos.y - fromPos.y;
                        const len = Math.sqrt(dx * dx + dy * dy);
                        const ux = dx / len;
                        const uy = dy / len;
                        
                        return (
                          <g key={`${from}-${to}`}>
                            <line
                              x1={fromPos.x + ux * 30}
                              y1={fromPos.y + uy * 30}
                              x2={toPos.x - ux * 30}
                              y2={toPos.y - uy * 30}
                              stroke={isHighlight ? '#10b981' : '#cbd5e1'}
                              strokeWidth={isHighlight ? '4' : '2'}
                              markerEnd={isHighlight ? 'url(#arrow-city-highlight)' : 'url(#arrow-city)'}
                            />
                            {isHighlight && (
                              <text
                                x={(fromPos.x + toPos.x) / 2}
                                y={(fromPos.y + toPos.y) / 2}
                                textAnchor="middle"
                                className="text-xs font-bold fill-green-700"
                              >
                                {T_city[i][j].toFixed(2)}
                              </text>
                            )}
                          </g>
                        );
                      })
                    )}

                    {/* 绘制节点 */}
                    {cityNames.map(city => {
                      const pos = cityPositions[city];
                      const isSelected = city === selectedCity;
                      
                      return (
                        <g key={city}>
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r="25"
                            fill={isSelected ? '#10b981' : '#94a3b8'}
                            stroke="white"
                            strokeWidth="3"
                          />
                          <text
                            x={pos.x}
                            y={pos.y + 6}
                            textAnchor="middle"
                            className="text-lg font-bold fill-white"
                          >
                            {city}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">转移概率</h4>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-semibold text-blue-800 mb-2">
                        从 {selectedCity} 出发的航班数：{outDegrees[cityIndex[selectedCity]]}
                      </div>
                      <div className="text-xs text-slate-600">
                        机会均等 → 每条航线概率 = 1/{outDegrees[cityIndex[selectedCity]]} = {(1/outDegrees[cityIndex[selectedCity]]).toFixed(2)}
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded-lg border">
                      <div className="text-sm font-semibold text-slate-700 mb-3">转移概率分布</div>
                      <div className="space-y-2">
                        {cityNames.map((to, j) => {
                          const prob = T_city[cityIndex[selectedCity]][j];
                          if (prob === 0) return null;
                          
                          return (
                            <div key={to} className="flex items-center gap-3">
                              <div className="w-16 font-mono text-sm">
                                {selectedCity} → {to}:
                              </div>
                              <div className="flex-1 bg-slate-100 rounded-full h-6 relative overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${prob * 100}%` }}
                                  transition={{ duration: 0.5 }}
                                  className="h-full bg-green-500"
                                />
                                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                                  {prob.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                      <div className="text-sm font-semibold text-purple-800 mb-2">矩阵第 {selectedCity} 行</div>
                      <div className="font-mono text-xs">
                        T[{selectedCity}][ ] = [{T_city[cityIndex[selectedCity]].map(v => v.toFixed(2)).join(', ')}]
                      </div>
                      <div className="text-xs text-slate-600 mt-2">
                        行和 = {T_city[cityIndex[selectedCity]].reduce((s, v) => s + v, 0).toFixed(2)}（验证归一化）
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 转移矩阵 */}
              <div>
                <h4 className="font-semibold text-slate-800 mb-4">完整转移矩阵（行归一化）</h4>
                <div className="bg-slate-50 rounded-lg border p-4 overflow-x-auto">
                  <div className="grid grid-cols-7 gap-1 text-center text-xs min-w-max">
                    <div></div>
                    {cityNames.map(city => (
                      <div key={city} className="font-bold text-slate-700 w-16">{city}</div>
                    ))}
                    
                    {T_city.map((row, i) => (
                      <React.Fragment key={i}>
                        <div className="font-bold text-slate-700 flex items-center">{cityNames[i]}</div>
                        {row.map((val, j) => (
                          <div
                            key={j}
                            className={`aspect-square flex items-center justify-center font-bold rounded text-[10px] ${
                              i === cityIndex[selectedCity]
                                ? 'bg-blue-500 text-white'
                                : val > 0
                                  ? 'bg-green-200 text-green-800'
                                  : 'bg-slate-200 text-slate-400'
                            }`}
                          >
                            {val > 0 ? val.toFixed(2) : '0'}
                          </div>
                        ))}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="mt-3 text-xs text-slate-600 text-center">
                  每行和 = 1（行归一化）
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 关键洞察 */}
        <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
          <h4 className="font-bold text-indigo-800 mb-4">🎯 关键洞察</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <div>
                  <strong>有向图 ≠ 对称矩阵</strong><br />
                  <span className="text-xs text-slate-600">邻接矩阵通常不对称</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <div>
                  <strong>A = T^T</strong><br />
                  <span className="text-xs text-slate-600">邻接矩阵是转移矩阵的转置</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <div>
                  <strong>状态转移方向</strong><br />
                  <span className="text-xs text-slate-600">行向量乘法 vs 列向量乘法</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <div>
                  <strong>等概率假设</strong><br />
                  <span className="text-xs text-slate-600">出度归一化 → 机会均等</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
