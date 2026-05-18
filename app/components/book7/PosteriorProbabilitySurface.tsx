'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PosteriorProbabilitySurface: React.FC = () => {
  const [selectedCluster, setSelectedCluster] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [rotate3D, setRotate3D] = useState(false);

  const clusters = [
    { id: 1, color: '#3b82f6', label: 'C₁', mu: [5.5, 3.0] },
    { id: 2, color: '#10b981', label: 'C₂', mu: [6.5, 2.8] },
    { id: 3, color: '#f59e0b', label: 'C₃', mu: [5.0, 3.5] }
  ];

  const gridSize = 30;
  const gridPoints: Array<{x: number, y: number, posteriors: number[]}> = [];
  
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const x = 4 + (i / (gridSize - 1)) * 3;
      const y = 2 + (j / (gridSize - 1)) * 2;
      
      const probs = clusters.map(cluster => {
        const dx = x - cluster.mu[0];
        const dy = y - cluster.mu[1];
        const dist = Math.sqrt(dx * dx + dy * dy);
        return Math.exp(-dist * dist / 0.5);
      });
      
      const sum = probs.reduce((a, b) => a + b, 0);
      const posteriors = probs.map(p => p / sum);
      
      gridPoints.push({ x, y, posteriors });
    }
  }

  const getColor = (posteriors: number[]) => {
    const maxIdx = posteriors.indexOf(Math.max(...posteriors));
    return clusters[maxIdx].color;
  };

  const getZ = (posterior: number) => posterior * 150;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📈</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">后验概率曲面</h3>
            <p className="text-slate-500">可视化贝叶斯决策边界</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-indigo-50 to-violet-50 rounded-xl p-6 border-2 border-indigo-200">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              选择簇查看后验概率
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setSelectedCluster(null);
                  setShowAll(true);
                }}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  showAll ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600'
                }`}
              >
                全部
              </button>
              {clusters.map((cluster) => (
                <button
                  key={cluster.id}
                  onClick={() => {
                    setSelectedCluster(cluster.id);
                    setShowAll(false);
                  }}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    selectedCluster === cluster.id
                      ? 'text-white shadow-lg'
                      : 'bg-white text-slate-600'
                  }`}
                  style={{
                    backgroundColor: selectedCluster === cluster.id ? cluster.color : undefined
                  }}
                >
                  {cluster.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={rotate3D}
                onChange={(e) => setRotate3D(e.target.checked)}
                className="w-4 h-4"
              />
              3D旋转视角
            </label>
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 text-xs text-slate-700">
          <strong>贝叶斯定理：</strong>
          p(Cₖ|x) = [p(Cₖ) · f(x|Cₖ)] / Σⱼ[p(Cⱼ) · f(x|Cⱼ)]
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">
            {showAll ? '决策区域划分' : selectedCluster ? `簇${clusters[selectedCluster-1].label}的后验概率` : '选择一个簇'}
          </h4>
          
          <svg width="100%" height="500" viewBox="0 0 500 500">
            <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="grad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="grad3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {showAll && (
              <g>
                {gridPoints.map((point, idx) => {
                  const maxPosterior = Math.max(...point.posteriors);
                  const maxIdx = point.posteriors.indexOf(maxPosterior);
                  
                  return (
                    <rect
                      key={idx}
                      x={50 + ((point.x - 4) / 3) * 400}
                      y={50 + (1 - (point.y - 2) / 2) * 400}
                      width={400 / gridSize}
                      height={400 / gridSize}
                      fill={clusters[maxIdx].color}
                      opacity={maxPosterior * 0.6}
                    />
                  );
                })}
              </g>
            )}

            {!showAll && selectedCluster && (
              <g>
                {gridPoints.map((point, idx) => {
                  const posterior = point.posteriors[selectedCluster - 1];
                  
                  return (
                    <rect
                      key={idx}
                      x={50 + ((point.x - 4) / 3) * 400}
                      y={50 + (1 - (point.y - 2) / 2) * 400}
                      width={400 / gridSize}
                      height={400 / gridSize}
                      fill={clusters[selectedCluster - 1].color}
                      opacity={posterior * 0.8}
                    />
                  );
                })}

                {[0.2, 0.4, 0.6, 0.8].map((level) => {
                  const contourPoints: Array<{x: number, y: number}> = [];
                  gridPoints.forEach(point => {
                    const posterior = point.posteriors[selectedCluster - 1];
                    if (Math.abs(posterior - level) < 0.05) {
                      contourPoints.push({
                        x: 50 + ((point.x - 4) / 3) * 400,
                        y: 50 + (1 - (point.y - 2) / 2) * 400
                      });
                    }
                  });

                  return (
                    <g key={level}>
                      {contourPoints.map((p, i) => (
                        <circle
                          key={i}
                          cx={p.x}
                          cy={p.y}
                          r="1.5"
                          fill={clusters[selectedCluster - 1].color}
                        />
                      ))}
                    </g>
                  );
                })}
              </g>
            )}

            {clusters.map((cluster) => {
              const cx = 50 + ((cluster.mu[0] - 4) / 3) * 400;
              const cy = 50 + (1 - (cluster.mu[1] - 2) / 2) * 400;
              
              return (
                <g key={cluster.id}>
                  <motion.circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill={cluster.color}
                    stroke="white"
                    strokeWidth="3"
                    initial={{ scale: 0 }}
                    animate={{ 
                      scale: selectedCluster === cluster.id ? [1, 1.3, 1] : 1
                    }}
                    transition={{ 
                      duration: 0.6,
                      repeat: selectedCluster === cluster.id ? Infinity : 0
                    }}
                  />
                  <text
                    x={cx}
                    y={cy - 15}
                    textAnchor="middle"
                    className="text-xs font-bold"
                    fill={cluster.color}
                  >
                    μ{cluster.id}
                  </text>
                </g>
              );
            })}

            <line x1="50" y1="450" x2="450" y2="450" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="450" stroke="#cbd5e1" strokeWidth="2" />
            
            <text x="250" y="480" textAnchor="middle" className="text-sm fill-slate-700">
              x₁
            </text>
            <text x="20" y="250" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90 20 250)">
              x₂
            </text>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">贝叶斯决策规则</h4>
          
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
              <h5 className="text-sm font-semibold text-blue-800 mb-3">🎯 决策准则</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div className="bg-white p-3 rounded">
                  <strong>最大后验概率 (MAP)：</strong><br/>
                  ŷ = argmax<sub>k</sub> p(C<sub>k</sub>|x)
                </div>
                <p className="text-slate-600">
                  将样本x分配到后验概率最大的簇。
                  比较p(C₁|x)、p(C₂|x)、p(C₃|x)，选最大者。
                </p>
              </div>
            </div>

            {clusters.map((cluster) => (
              <motion.div
                key={cluster.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: selectedCluster === cluster.id || showAll || !selectedCluster ? 1 : 0.4,
                  x: 0
                }}
                className="rounded-lg p-4 border-2"
                style={{ 
                  borderColor: cluster.color,
                  backgroundColor: `${cluster.color}10`
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold" style={{ color: cluster.color }}>
                    簇 {cluster.label}
                  </span>
                  {selectedCluster === cluster.id && (
                    <span className="text-xs bg-white px-2 py-1 rounded">
                      ✓ 已选中
                    </span>
                  )}
                </div>
                
                <div className="text-xs text-slate-700 space-y-2">
                  <div className="bg-white p-2 rounded">
                    <strong>质心：</strong> μ{cluster.id} = ({cluster.mu[0]}, {cluster.mu[1]})
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>后验概率：</strong><br/>
                    p(C{cluster.id}|x) = [α{cluster.id} · N(x|μ{cluster.id}, Σ{cluster.id})] / f(x)
                  </div>
                  <div className="bg-white p-2 rounded text-slate-600">
                    • α{cluster.id} = 先验概率<br/>
                    • N(x|μ{cluster.id}, Σ{cluster.id}) = 似然函数<br/>
                    • f(x) = 证据因子（归一化）
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <h5 className="text-sm font-semibold text-green-800 mb-3">🔍 决策边界</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div className="bg-white p-2 rounded">
                  <strong>定义：</strong><br/>
                  p(C<sub>i</sub>|x) = p(C<sub>j</sub>|x) 的点集
                </div>
                <div>
                  • 边界上的点对两个簇的后验概率相等
                </div>
                <div>
                  • 不同协方差类型产生不同边界形状
                </div>
                <div>
                  • 边界随EM迭代不断调整
                </div>
              </div>
            </div>

            {showAll && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-purple-50 rounded-lg p-4 border border-purple-200"
              >
                <h5 className="text-sm font-semibold text-purple-800 mb-3">✨ 软聚类特性</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>
                    <strong>每个样本都有对所有簇的后验概率：</strong>
                  </div>
                  <div className="bg-white p-2 rounded">
                    p(C₁|x) + p(C₂|x) + p(C₃|x) = 1
                  </div>
                  <div>
                    • 不是非黑即白的硬分类
                  </div>
                  <div>
                    • 可以设置阈值做软聚类
                  </div>
                  <div>
                    • 提供分类的不确定性信息
                  </div>
                </div>
              </motion.div>
            )}

            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
              <h5 className="text-sm font-semibold text-amber-800 mb-3">💡 与K-Means对比</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>
                  <strong className="text-amber-700">K-Means：</strong><br/>
                  硬分类，只看到距离最近的质心
                </div>
                <div>
                  <strong className="text-purple-700">GMM：</strong><br/>
                  软分类，计算对所有簇的概率
                </div>
                <div className="bg-white p-2 rounded">
                  GMM提供更丰富的信息，可用于密度估计、异常检测等任务
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-violet-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>📈 后验概率的意义：</strong>
          后验概率p(Cₖ|x)表示"在观测到样本x的情况下，x属于簇Cₖ的概率"。
          它综合了先验知识p(Cₖ)和数据证据f(x|Cₖ)。
          后验概率高的区域形成各簇的"势力范围"，边界处概率相等。
          EM算法不断更新参数θ，使后验概率分布更准确地反映数据的真实结构。
        </p>
      </div>
    </div>
  );
};

export default PosteriorProbabilitySurface;
