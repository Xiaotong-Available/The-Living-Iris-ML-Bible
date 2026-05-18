'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type ViewMode = 'correlation' | 'projection' | 'scatter' | 'pairs';

const IrisCCAExplorer: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('correlation');
  const [showSpecies, setShowSpecies] = useState(false);

  const generateIrisData = () => {
    const data: Array<{ s1: number; t1: number; species: string; color: string }> = [];
    for (let i = 0; i < 50; i++) {
      data.push({
        s1: -1.5 + Math.random() * 0.5,
        t1: -1.2 + Math.random() * 0.4,
        species: 'Setosa',
        color: '#3b82f6'
      });
    }
    for (let i = 0; i < 50; i++) {
      data.push({
        s1: -0.2 + Math.random() * 0.8,
        t1: -0.1 + Math.random() * 0.6,
        species: 'Versicolor',
        color: '#10b981'
      });
    }
    for (let i = 0; i < 50; i++) {
      data.push({
        s1: 0.8 + Math.random() * 0.9,
        t1: 0.6 + Math.random() * 0.7,
        species: 'Virginica',
        color: '#f59e0b'
      });
    }
    return data;
  };

  const irisData = generateIrisData();

  const correlationMatrix = [
    [1.00, -0.12, 0.87, 0.82],
    [-0.12, 1.00, -0.43, -0.37],
    [0.87, -0.43, 1.00, 0.96],
    [0.82, -0.37, 0.96, 1.00]
  ];

  const features = ['Sepal length', 'Sepal width', 'Petal length', 'Petal width'];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🌸</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">鸢尾花数据CCA分析</h3>
            <p className="text-slate-500">探索花萼与花瓣的整体相关性</p>
          </div>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-4 gap-3">
        {[
          { id: 'correlation', label: '相关性矩阵', icon: '📊' },
          { id: 'projection', label: '投影向量', icon: '📐' },
          { id: 'scatter', label: 'S₁ vs T₁', icon: '🎯' },
          { id: 'pairs', label: '成对散点图', icon: '🔲' }
        ].map((view) => (
          <button
            key={view.id}
            onClick={() => setViewMode(view.id as ViewMode)}
            className={`px-4 py-3 rounded-lg font-semibold transition-all ${
              viewMode === view.id
                ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <div className="text-xl mb-1">{view.icon}</div>
            <div className="text-xs">{view.label}</div>
          </button>
        ))}
      </div>

      {viewMode === 'correlation' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 border-2 border-pink-200">
            <h4 className="text-lg font-bold text-pink-800 mb-4">鸢尾花4个特征的相关性系数矩阵</h4>
            
            <svg width="100%" height="380" viewBox="0 0 600 380">
              {correlationMatrix.map((row, i) =>
                row.map((val, j) => {
                  const isSepalSepal = i < 2 && j < 2;
                  const isPetalPetal = i >= 2 && j >= 2;
                  const isCross = (i < 2 && j >= 2) || (i >= 2 && j < 2);
                  
                  const absVal = Math.abs(val);
                  let color;
                  if (val > 0.8) color = `rgba(239, 68, 68, ${absVal})`;
                  else if (val > 0.5) color = `rgba(251, 146, 60, ${absVal})`;
                  else if (val > 0.2) color = `rgba(251, 191, 36, ${absVal})`;
                  else if (val > -0.2) color = `rgba(203, 213, 225, ${absVal})`;
                  else color = `rgba(59, 130, 246, ${absVal})`;
                  
                  return (
                    <g key={`${i}-${j}`}>
                      <motion.rect
                        x={150 + j * 90}
                        y={60 + i * 70}
                        width="85"
                        height="65"
                        fill={color}
                        stroke={isCross ? '#f59e0b' : '#cbd5e1'}
                        strokeWidth={isCross ? 3 : 1}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: (i * 4 + j) * 0.05 }}
                      />
                      <text
                        x={192.5 + j * 90}
                        y={97 + i * 70}
                        textAnchor="middle"
                        className="text-sm font-bold"
                        fill={absVal > 0.5 ? 'white' : 'black'}
                      >
                        {val.toFixed(2)}
                      </text>
                    </g>
                  );
                })
              )}
              
              {features.map((label, i) => (
                <g key={`label-${i}`}>
                  <text
                    x={192.5 + i * 90}
                    y="45"
                    textAnchor="middle"
                    className="text-xs fill-slate-700 font-semibold"
                  >
                    {label.split(' ')[0]}
                  </text>
                  <text
                    x={192.5 + i * 90}
                    y="57"
                    textAnchor="middle"
                    className="text-xs fill-slate-700 font-semibold"
                  >
                    {label.split(' ')[1]}
                  </text>
                  
                  <text
                    x="125"
                    y={97 + i * 70}
                    textAnchor="end"
                    className="text-xs fill-slate-700 font-semibold"
                  >
                    {label}
                  </text>
                </g>
              ))}

              <rect x="150" y="60" width="175" height="135" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,3" />
              <text x="237" y="210" textAnchor="middle" className="text-xs fill-blue-700 font-semibold">
                花萼 ΣXX
              </text>

              <rect x="330" y="200" width="175" height="135" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="5,3" />
              <text x="417" y="350" textAnchor="middle" className="text-xs fill-green-700 font-semibold">
                花瓣 ΣYY
              </text>

              <rect x="330" y="60" width="175" height="135" fill="none" stroke="#f59e0b" strokeWidth="3" />
              <text x="417" y="35" textAnchor="middle" className="text-xs fill-amber-700 font-bold">
                花萼↔花瓣 ΣXY
              </text>
            </svg>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-500">
            <p className="text-sm text-amber-900">
              <strong>📊 关键发现：</strong>
              花萼长度与花瓣长度的相关系数为0.87，是花萼和花瓣之间最强的单一特征相关性。
              但CCA不满足于此，它寻找花萼(长度、宽度)的最佳组合与花瓣(长度、宽度)的最佳组合，
              使得两个组合的相关性更高 (0.94)！
            </p>
          </div>
        </motion.div>
      )}

      {viewMode === 'projection' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
              <h4 className="text-lg font-bold text-blue-800 mb-4">花萼投影向量 U</h4>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-semibold text-blue-700 mb-2">u₁ (第一投影向量)</div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 text-right text-xs text-slate-600">Sepal length:</div>
                      <div className="flex-1 bg-white rounded px-3 py-2 font-mono text-sm">0.92</div>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-24 text-right text-xs text-slate-600">Sepal width:</div>
                      <div className="flex-1 bg-white rounded px-3 py-2 font-mono text-sm">-0.39</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-blue-700 mb-2">u₂ (第二投影向量)</div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 text-right text-xs text-slate-600">Sepal length:</div>
                      <div className="flex-1 bg-white rounded px-3 py-2 font-mono text-sm">0.46</div>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-24 text-right text-xs text-slate-600">Sepal width:</div>
                      <div className="flex-1 bg-white rounded px-3 py-2 font-mono text-sm">0.89</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-3 text-xs text-slate-700">
                s₁ = 0.92×(Sepal length) - 0.39×(Sepal width)
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-green-200">
              <h4 className="text-lg font-bold text-green-800 mb-4">花瓣投影向量 V</h4>
              
              <div className="bg-green-50 rounded-lg p-4 mb-4">
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">v₁ (第一投影向量)</div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 text-right text-xs text-slate-600">Petal length:</div>
                      <div className="flex-1 bg-white rounded px-3 py-2 font-mono text-sm">0.94</div>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-24 text-right text-xs text-slate-600">Petal width:</div>
                      <div className="flex-1 bg-white rounded px-3 py-2 font-mono text-sm">-0.33</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">v₂ (第二投影向量)</div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 text-right text-xs text-slate-600">Petal length:</div>
                      <div className="flex-1 bg-white rounded px-3 py-2 font-mono text-sm">-1.45</div>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-24 text-right text-xs text-slate-600">Petal width:</div>
                      <div className="flex-1 bg-white rounded px-3 py-2 font-mono text-sm">1.57</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 text-xs text-slate-700">
                t₁ = 0.94×(Petal length) - 0.33×(Petal width)
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-500">
            <p className="text-sm text-indigo-900">
              <strong>🎯 解读：</strong>
              s₁主要由花萼长度主导(0.92)，花萼宽度贡献较小(-0.39)；
              t₁主要由花瓣长度主导(0.94)，花瓣宽度贡献较小(-0.33)。
              这两个线性组合的相关系数达到0.94，远高于任何单一特征对的相关性！
            </p>
          </div>
        </motion.div>
      )}

      {viewMode === 'scatter' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4 mb-4">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={showSpecies}
                onChange={(e) => setShowSpecies(e.target.checked)}
                className="w-4 h-4"
              />
              显示鸢尾花品种
            </label>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-bold text-slate-700 mb-4">
              第一对典型变量散点图: S₁ vs T₁
            </h4>
            
            <svg width="100%" height="450" viewBox="-50 -50 600 500">
              <rect x="0" y="0" width="500" height="400" fill="#f8fafc" />
              
              <line x1="0" y1="200" x2="500" y2="200" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="250" y1="0" x2="250" y2="400" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />

              {irisData.map((d, i) => (
                <motion.circle
                  key={i}
                  cx={250 + d.s1 * 100}
                  cy={200 - d.t1 * 100}
                  r="4"
                  fill={showSpecies ? d.color : '#8b5cf6'}
                  opacity="0.7"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.005 }}
                />
              ))}

              <text x="250" y="430" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
                S₁ (花萼综合得分)
              </text>
              <text x="-10" y="200" textAnchor="middle" className="text-sm fill-slate-700 font-semibold" transform="rotate(-90 -10 200)">
                T₁ (花瓣综合得分)
              </text>

              <text x="20" y="30" className="text-sm fill-slate-700 font-semibold">
                相关系数 ρ₁ = 0.94
              </text>

              {showSpecies && (
                <g transform="translate(380, 30)">
                  <rect x="0" y="0" width="100" height="85" fill="white" stroke="#cbd5e1" strokeWidth="1" rx="4" />
                  {['Setosa', 'Versicolor', 'Virginica'].map((species, i) => (
                    <g key={species} transform={`translate(10, ${15 + i * 25})`}>
                      <circle cx="5" cy="5" r="4" fill={['#3b82f6', '#10b981', '#f59e0b'][i]} />
                      <text x="15" y="9" className="text-xs fill-slate-700">{species}</text>
                    </g>
                  ))}
                </g>
              )}
            </svg>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
            <p className="text-sm text-purple-900">
              <strong>✨ 观察：</strong>
              S₁和T₁呈现强正相关关系 (0.94)。打开品种标注可以看到，三个品种在这两个典型变量上也有清晰的分离。
              Setosa在左下角，Virginica在右上角，Versicolor居中。
              这说明CCA不仅找到了花萼和花瓣的最大相关性，还间接揭示了品种差异。
            </p>
          </div>
        </motion.div>
      )}

      {viewMode === 'pairs' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-bold text-slate-700 mb-4">
              CCA结果成对散点图矩阵
            </h4>
            
            <svg width="100%" height="500" viewBox="0 0 550 550">
              {['S₁', 'S₂', 'T₁', 'T₂'].map((labelY, i) =>
                ['S₁', 'S₂', 'T₁', 'T₂'].map((labelX, j) => {
                  const x0 = 50 + j * 120;
                  const y0 = 50 + i * 120;
                  
                  if (i === j) {
                    return (
                      <g key={`${i}-${j}`}>
                        <rect x={x0} y={y0} width="100" height="100" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
                        <text x={x0 + 50} y={y0 + 55} textAnchor="middle" className="text-sm font-bold fill-slate-700">
                          {labelY}
                        </text>
                      </g>
                    );
                  }
                  
                  const corr = (i === 0 && j === 2) || (i === 2 && j === 0) ? 0.94 :
                               (i === 1 && j === 3) || (i === 3 && j === 1) ? 0.12 :
                               0.00;
                  
                  return (
                    <g key={`${i}-${j}`}>
                      <rect x={x0} y={y0} width="100" height="100" fill="white" stroke="#cbd5e1" strokeWidth="1" />
                      {[...Array(20)].map((_, k) => {
                        const angle = Math.random() * Math.PI * 2;
                        const r = Math.random() * 40;
                        const px = x0 + 50 + r * Math.cos(angle) * (1 + corr);
                        const py = y0 + 50 + r * Math.sin(angle) * (1 - corr * 0.5);
                        return (
                          <circle
                            key={k}
                            cx={px}
                            cy={py}
                            r="2"
                            fill={corr > 0.5 ? '#10b981' : corr > 0 ? '#3b82f6' : '#94a3b8'}
                            opacity="0.6"
                          />
                        );
                      })}
                      {corr !== 0 && (
                        <text
                          x={x0 + 50}
                          y={y0 + 15}
                          textAnchor="middle"
                          className="text-xs font-semibold"
                          fill={corr > 0.5 ? '#10b981' : '#3b82f6'}
                        >
                          {corr.toFixed(2)}
                        </text>
                      )}
                    </g>
                  );
                })
              )}
            </svg>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
              <div className="text-sm font-semibold text-green-700 mb-2">强相关 (ρ≈0.94)</div>
              <div className="text-xs text-slate-700">
                S₁ ↔ T₁：第一对典型变量，相关性最大
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
              <div className="text-sm font-semibold text-blue-700 mb-2">弱相关 (ρ≈0.12)</div>
              <div className="text-xs text-slate-700">
                S₂ ↔ T₂：第二对典型变量，相关性较弱
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 border-2 border-slate-200">
              <div className="text-sm font-semibold text-slate-700 mb-2">零相关 (ρ=0)</div>
              <div className="text-xs text-slate-700">
                其他配对：约束条件保证不同对之间不相关
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <div className="mt-6 bg-gradient-to-r from-pink-50 to-rose-50 border-l-4 border-pink-500 p-4 rounded-r-lg">
        <p className="text-sm text-pink-900">
          <strong>🌸 鸢尾花CCA总结：</strong>
          通过CCA，我们将花萼的2个特征和花瓣的2个特征各自压缩成1个综合得分(S₁和T₁)，
          这两个得分的相关性达到0.94，远超任何单一特征对。这揭示了花萼和花瓣的"整体"关系，
          而非"局部"关系。这种整体关系对理解鸢尾花的生物学特征和品种分类都有重要意义。
        </p>
      </div>
    </div>
  );
};

export default IrisCCAExplorer;
