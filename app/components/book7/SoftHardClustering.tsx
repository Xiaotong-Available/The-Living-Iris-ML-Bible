'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
  posteriors: [number, number];
  id: number;
}

const SoftHardClustering: React.FC = () => {
  const [clusteringType, setClusteringType] = useState<'hard' | 'soft'>('hard');
  const [softThreshold, setSoftThreshold] = useState(0.3);
  const [sortBy, setSortBy] = useState<'membership' | 'none'>('none');

  const generateData = (): DataPoint[] => {
    const points: DataPoint[] = [];
    let id = 0;

    [[0.3, 0.6], [0.7, 0.4]].forEach(([cx, cy]) => {
      for (let i = 0; i < 225; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const r = Math.random() * 0.15 + Math.random() * 0.05;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        
        const d1 = Math.sqrt((x - 0.3) ** 2 + (y - 0.6) ** 2);
        const d2 = Math.sqrt((x - 0.7) ** 2 + (y - 0.4) ** 2);
        
        const p1 = Math.exp(-d1 * d1 / 0.05);
        const p2 = Math.exp(-d2 * d2 / 0.05);
        const sum = p1 + p2;
        
        points.push({
          x,
          y,
          posteriors: [p1 / sum, p2 / sum],
          id: id++
        });
      }
    });
    
    return points;
  };

  const data = generateData();

  const sortedData = sortBy === 'membership' 
    ? [...data].sort((a, b) => a.posteriors[0] - b.posteriors[0])
    : data;

  const getClusterLabel = (posteriors: [number, number]): 'C1' | 'C2' | 'uncertain' => {
    if (clusteringType === 'hard') {
      return posteriors[0] > posteriors[1] ? 'C1' : 'C2';
    } else {
      if (posteriors[0] > 0.5 + softThreshold) return 'C1';
      if (posteriors[1] > 0.5 + softThreshold) return 'C2';
      return 'uncertain';
    }
  };

  const clusterCounts = {
    C1: sortedData.filter(d => getClusterLabel(d.posteriors) === 'C1').length,
    C2: sortedData.filter(d => getClusterLabel(d.posteriors) === 'C2').length,
    uncertain: sortedData.filter(d => getClusterLabel(d.posteriors) === 'uncertain').length
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎭</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">软聚类 vs 硬聚类</h3>
            <p className="text-slate-500">决策边界与不确定性区域</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-violet-50 to-fuchsia-50 rounded-xl p-6 border-2 border-violet-200">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              聚类模式
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setClusteringType('hard')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  clusteringType === 'hard'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                硬聚类
              </button>
              <button
                onClick={() => setClusteringType('soft')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  clusteringType === 'soft'
                    ? 'bg-violet-600 text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                软聚类
              </button>
            </div>
          </div>

          {clusteringType === 'soft' && (
            <div>
              <label className="text-sm text-slate-700 font-semibold mb-2 block">
                不确定性阈值: ±{softThreshold.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="0.4"
                step="0.05"
                value={softThreshold}
                onChange={(e) => setSoftThreshold(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-600 mt-1">
                决策带范围: [{(0.5 - softThreshold).toFixed(2)}, {(0.5 + softThreshold).toFixed(2)}]
              </div>
            </div>
          )}

          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              成员值排序
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy('none')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
                  sortBy === 'none'
                    ? 'bg-slate-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                无序
              </button>
              <button
                onClick={() => setSortBy('membership')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
                  sortBy === 'membership'
                    ? 'bg-slate-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                按p(C₁|x)排序
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-blue-100 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-blue-700">{clusterCounts.C1}</div>
            <div className="text-xs text-blue-600">C₁簇样本</div>
          </div>
          {clusteringType === 'soft' && (
            <div className="bg-slate-100 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-slate-700">{clusterCounts.uncertain}</div>
              <div className="text-xs text-slate-600">不确定区域</div>
            </div>
          )}
          <div className="bg-green-100 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-green-700">{clusterCounts.C2}</div>
            <div className="text-xs text-green-600">C₂簇样本</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">
            散点图可视化
          </h4>
          
          <svg width="100%" height="500" viewBox="0 0 500 500">
            <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

            <line x1="50" y1="450" x2="450" y2="450" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="450" stroke="#cbd5e1" strokeWidth="2" />

            <text x="250" y="480" textAnchor="middle" className="text-sm fill-slate-700">
              x₁
            </text>
            <text x="20" y="250" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90 20 250)">
              x₂
            </text>

            {clusteringType === 'soft' && (
              <g>
                <rect
                  x="50"
                  y="50"
                  width="400"
                  height="400"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
                <text x="250" y="30" textAnchor="middle" className="text-xs fill-slate-500">
                  决策带: p(C|x) ∈ [{(0.5 - softThreshold).toFixed(1)}, {(0.5 + softThreshold).toFixed(1)}]
                </text>
              </g>
            )}

            {sortedData.map((point, idx) => {
              const label = getClusterLabel(point.posteriors);
              let color, strokeColor, strokeWidth;
              
              if (label === 'C1') {
                color = '#3b82f6';
                strokeColor = 'none';
                strokeWidth = 0;
              } else if (label === 'C2') {
                color = '#10b981';
                strokeColor = 'none';
                strokeWidth = 0;
              } else {
                color = '#94a3b8';
                strokeColor = '#475569';
                strokeWidth = 2;
              }

              return (
                <motion.circle
                  key={point.id}
                  cx={50 + point.x * 400}
                  cy={450 - point.y * 400}
                  r={label === 'uncertain' ? "5" : "3"}
                  fill={color}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  opacity={label === 'uncertain' ? 0.8 : 0.6}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.001 }}
                />
              );
            })}

            <circle cx={50 + 0.3 * 400} cy={450 - 0.6 * 400} r="8" fill="#3b82f6" stroke="white" strokeWidth="3" />
            <text x={50 + 0.3 * 400} y={450 - 0.6 * 400 - 15} textAnchor="middle" className="text-sm font-bold fill-blue-700">
              μ₁
            </text>

            <circle cx={50 + 0.7 * 400} cy={450 - 0.4 * 400} r="8" fill="#10b981" stroke="white" strokeWidth="3" />
            <text x={50 + 0.7 * 400} y={450 - 0.4 * 400 - 15} textAnchor="middle" className="text-sm font-bold fill-green-700">
              μ₂
            </text>

            {clusteringType === 'hard' && (
              <line
                x1="50"
                y1="450 - 0.5 * 400"
                x2="450"
                y2="450 - 0.5 * 400"
                stroke="#8b5cf6"
                strokeWidth="3"
                strokeDasharray="8,4"
              />
            )}

            {clusteringType === 'soft' && (
              <>
                <line
                  x1="50"
                  y1={450 - (0.5 + softThreshold) * 400}
                  x2="450"
                  y2={450 - (0.5 + softThreshold) * 400}
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />
                <line
                  x1="50"
                  y1={450 - (0.5 - softThreshold) * 400}
                  x2="450"
                  y2={450 - (0.5 - softThreshold) * 400}
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />
                <rect
                  x="50"
                  y={450 - (0.5 + softThreshold) * 400}
                  width="400"
                  height={softThreshold * 2 * 400}
                  fill="#8b5cf6"
                  opacity="0.1"
                />
              </>
            )}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">
            成员值分布
          </h4>
          
          <svg width="100%" height="500" viewBox="0 0 500 500">
            <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

            <line x1="50" y1="450" x2="450" y2="450" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="450" stroke="#cbd5e1" strokeWidth="2" />

            <text x="250" y="480" textAnchor="middle" className="text-sm fill-slate-700">
              样本索引（按p(C₁|x)排序）
            </text>
            <text x="20" y="250" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90 20 250)">
              p(C₁|x)
            </text>

            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
              <g key={val}>
                <line
                  x1="45"
                  y1={450 - val * 400}
                  x2="50"
                  y2={450 - val * 400}
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <text
                  x="40"
                  y={450 - val * 400 + 4}
                  textAnchor="end"
                  className="text-xs fill-slate-600"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

            <line
              x1="50"
              y1="250"
              x2="450"
              y2="250"
              stroke="#8b5cf6"
              strokeWidth="2"
              strokeDasharray="8,4"
            />
            <text x="460" y="254" className="text-xs fill-purple-700">
              0.5
            </text>

            {clusteringType === 'soft' && (
              <>
                <line
                  x1="50"
                  y1={450 - (0.5 + softThreshold) * 400}
                  x2="450"
                  y2={450 - (0.5 + softThreshold) * 400}
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />
                <line
                  x1="50"
                  y1={450 - (0.5 - softThreshold) * 400}
                  x2="450"
                  y2={450 - (0.5 - softThreshold) * 400}
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />
                <rect
                  x="50"
                  y={450 - (0.5 + softThreshold) * 400}
                  width="400"
                  height={softThreshold * 2 * 400}
                  fill="#f59e0b"
                  opacity="0.1"
                />
              </>
            )}

            {sortedData.map((point, idx) => {
              const label = getClusterLabel(point.posteriors);
              const x = 50 + (idx / sortedData.length) * 400;
              const y = 450 - point.posteriors[0] * 400;
              
              let color;
              if (label === 'C1') color = '#3b82f6';
              else if (label === 'C2') color = '#10b981';
              else color = '#94a3b8';

              return (
                <motion.circle
                  key={point.id}
                  cx={x}
                  cy={y}
                  r="2"
                  fill={color}
                  opacity="0.6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.001 }}
                />
              );
            })}
          </svg>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h5 className="text-sm font-semibold text-blue-800 mb-3">🔵 硬聚类 (Hard Clustering)</h5>
          <div className="text-xs text-slate-700 space-y-2">
            <div className="bg-white p-3 rounded">
              <strong>决策规则：</strong><br/>
              argmax<sub>k</sub> p(C<sub>k</sub>|x)
            </div>
            <div>• 每个样本明确分配到一个簇</div>
            <div>• 决策边界清晰：p(C₁|x) = 0.5</div>
            <div>• 类似K-Means的硬分类</div>
            <div>• 不保留不确定性信息</div>
            <div className="bg-white p-2 rounded mt-2">
              <strong className="text-blue-700">适用场景：</strong><br/>
              需要明确分类标签的应用
            </div>
          </div>
        </div>

        <div className="bg-violet-50 rounded-lg p-4 border border-violet-200">
          <h5 className="text-sm font-semibold text-violet-800 mb-3">🟣 软聚类 (Soft Clustering)</h5>
          <div className="text-xs text-slate-700 space-y-2">
            <div className="bg-white p-3 rounded">
              <strong>决策规则：</strong><br/>
              if p(C<sub>k</sub>|x) &gt; threshold: assign to C<sub>k</sub><br/>
              else: uncertain
            </div>
            <div>• 设置不确定性缓冲带</div>
            <div>• 保留分类不确定性信息</div>
            <div>• 决策带宽度可调节</div>
            <div>• 更符合真实数据的模糊性</div>
            <div className="bg-white p-2 rounded mt-2">
              <strong className="text-violet-700">适用场景：</strong><br/>
              异常检测、主动学习、置信度要求高的应用
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-violet-50 to-fuchsia-50 border-l-4 border-violet-500 p-4 rounded-r-lg">
        <p className="text-sm text-violet-900">
          <strong>🎭 软聚类的优势：</strong>
          GMM天然支持软聚类，因为它输出的是后验概率p(Cₖ|x)而非硬标签。
          当后验概率接近0.5时，说明样本在两簇的边界附近，分类不确定性高。
          软聚类通过设置阈值（如[0.3, 0.7]），将这部分样本标记为"不确定"，
          避免强行分类带来的错误。这在医疗诊断、金融风控等对错误敏感的领域特别重要。
          不确定区域的样本可以人工审核或收集更多特征后再决策。
        </p>
      </div>
    </div>
  );
};

export default SoftHardClustering;
