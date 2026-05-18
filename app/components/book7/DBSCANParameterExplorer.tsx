'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Point {
  x: number;
  y: number;
  cluster: number;
  type: 'core' | 'border' | 'noise';
}

const DBSCANParameterExplorer: React.FC = () => {
  const [eps, setEps] = useState(1.2);
  const [minPts, setMinPts] = useState(3);
  const [dataset, setDataset] = useState<'mixed' | 'dense' | 'sparse'>('mixed');

  const generateDataset = (type: string): Point[] => {
    const points: Point[] = [];
    
    if (type === 'mixed') {
      // Dense cluster
      for (let i = 0; i < 12; i++) {
        points.push({
          x: 2 + Math.random() * 2,
          y: 2 + Math.random() * 2,
          cluster: -1,
          type: 'noise'
        });
      }
      // Sparse cluster
      for (let i = 0; i < 8; i++) {
        points.push({
          x: 6 + Math.random() * 3,
          y: 6 + Math.random() * 3,
          cluster: -1,
          type: 'noise'
        });
      }
      // Some noise
      for (let i = 0; i < 4; i++) {
        points.push({
          x: 1 + Math.random() * 8,
          y: 1 + Math.random() * 8,
          cluster: -1,
          type: 'noise'
        });
      }
    } else if (type === 'dense') {
      for (let i = 0; i < 20; i++) {
        points.push({
          x: 3 + Math.random() * 4,
          y: 3 + Math.random() * 4,
          cluster: -1,
          type: 'noise'
        });
      }
    } else {
      for (let i = 0; i < 15; i++) {
        points.push({
          x: 1 + Math.random() * 8,
          y: 1 + Math.random() * 8,
          cluster: -1,
          type: 'noise'
        });
      }
    }
    
    return points;
  };

  const [points, setPoints] = useState<Point[]>(generateDataset('mixed'));

  const runDBSCAN = (pts: Point[], eps: number, minPts: number): Point[] => {
    const result = pts.map(p => ({ ...p, cluster: -1, type: 'noise' as 'core' | 'border' | 'noise' }));
    let clusterId = 0;

    const getNeighbors = (point: Point): number[] => {
      return result
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => {
          const dist = Math.sqrt((p.x - point.x) ** 2 + (p.y - point.y) ** 2);
          return dist <= eps && (p.x !== point.x || p.y !== point.y);
        })
        .map(({ idx }) => idx);
    };

    result.forEach((point, idx) => {
      if (point.cluster !== -1) return;

      const neighbors = getNeighbors(point);
      
      if (neighbors.length < minPts - 1) {
        point.type = 'noise';
        return;
      }

      point.cluster = clusterId;
      point.type = 'core';

      const seeds = [...neighbors];
      let i = 0;

      while (i < seeds.length) {
        const nIdx = seeds[i];
        const neighbor = result[nIdx];

        if (neighbor.type === 'noise') {
          neighbor.type = 'border';
          neighbor.cluster = clusterId;
        }

        if (neighbor.cluster === -1) {
          neighbor.cluster = clusterId;
          const nNeighbors = getNeighbors(neighbor);

          if (nNeighbors.length >= minPts - 1) {
            neighbor.type = 'core';
            nNeighbors.forEach(nnIdx => {
              if (!seeds.includes(nnIdx)) {
                seeds.push(nnIdx);
              }
            });
          } else {
            neighbor.type = 'border';
          }
        }

        i++;
      }

      clusterId++;
    });

    return result;
  };

  const clusteredPoints = runDBSCAN(points, eps, minPts);
  const numClusters = Math.max(...clusteredPoints.map(p => p.cluster)) + 1;
  const numNoise = clusteredPoints.filter(p => p.type === 'noise').length;
  const numCore = clusteredPoints.filter(p => p.type === 'core').length;
  const numBorder = clusteredPoints.filter(p => p.type === 'border').length;

  const getPointColor = (point: Point): string => {
    if (point.type === 'noise') return '#ef4444';
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6'];
    return colors[point.cluster % colors.length];
  };

  const handleDatasetChange = (newDataset: 'mixed' | 'dense' | 'sparse') => {
    setDataset(newDataset);
    setPoints(generateDataset(newDataset));
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎛️</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">参数影响探索</h3>
            <p className="text-slate-500">调整eps和minPts，观察对聚类结果的影响</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold text-slate-800">聚类结果</h4>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-1 bg-blue-600 text-white rounded-full">
                  {numClusters}个簇
                </span>
                <span className="px-2 py-1 bg-green-600 text-white rounded-full">
                  核心:{numCore}
                </span>
                <span className="px-2 py-1 bg-cyan-600 text-white rounded-full">
                  边界:{numBorder}
                </span>
                <span className="px-2 py-1 bg-red-600 text-white rounded-full">
                  噪声:{numNoise}
                </span>
              </div>
            </div>

            <svg width="100%" height="400" viewBox="0 0 500 500" className="bg-slate-50 rounded-lg">
              <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

              {[0, 2, 4, 6, 8, 10].map((val) => (
                <g key={val}>
                  <line x1="50" y1={450 - val * 40} x2="450" y2={450 - val * 40} stroke="#e2e8f0" strokeWidth="1" />
                  <line x1={50 + val * 40} y1="50" x2={50 + val * 40} y2="450" stroke="#e2e8f0" strokeWidth="1" />
                  <text x="40" y={450 - val * 40 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
                  <text x={50 + val * 40} y="470" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
                </g>
              ))}

              <line x1="50" y1="450" x2="450" y2="450" stroke="#475569" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="450" stroke="#475569" strokeWidth="2" />

              {clusteredPoints.map((point, idx) => {
                const color = getPointColor(point);
                const size = point.type === 'core' ? 10 : point.type === 'border' ? 8 : 6;
                
                return (
                  <motion.circle
                    key={idx}
                    cx={50 + point.x * 40}
                    cy={450 - point.y * 40}
                    r={size}
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.01 }}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border-2 border-pink-200">
            <h4 className="text-sm font-bold text-pink-900 mb-3">参数控制</h4>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-slate-700 font-semibold">
                    eps（邻域半径）
                  </label>
                  <span className="text-sm font-mono bg-white px-2 py-1 rounded border border-slate-300">
                    {eps.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="3"
                  step="0.1"
                  value={eps}
                  onChange={(e) => setEps(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>小</span>
                  <span>大</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-slate-700 font-semibold">
                    minPts（最小点数）
                  </label>
                  <span className="text-sm font-mono bg-white px-2 py-1 rounded border border-slate-300">
                    {minPts}
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="8"
                  step="1"
                  value={minPts}
                  onChange={(e) => setMinPts(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>宽松</span>
                  <span>严格</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <h4 className="text-sm font-bold text-slate-800 mb-3">数据集选择</h4>
            <div className="space-y-2">
              {[
                { value: 'mixed', label: '混合密度', desc: '不同密度的簇' },
                { value: 'dense', label: '高密度', desc: '紧密聚集的点' },
                { value: 'sparse', label: '低密度', desc: '分散的点' }
              ].map(({ value, label, desc }) => (
                <button
                  key={value}
                  onClick={() => handleDatasetChange(value as any)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                    dataset === value
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <div className="font-semibold text-sm">{label}</div>
                  <div className="text-xs opacity-80">{desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border-l-4 border-blue-500">
            <h4 className="text-sm font-bold text-blue-900 mb-2">当前状态分析</h4>
            <div className="text-xs text-blue-800 space-y-1">
              {eps < 0.8 && (
                <div>⚠️ eps太小：大部分点可能被标记为噪声</div>
              )}
              {eps > 2.5 && (
                <div>⚠️ eps太大：不同的簇可能被合并</div>
              )}
              {minPts > 6 && (
                <div>⚠️ minPts太大：小簇可能被忽略</div>
              )}
              {minPts < 3 && (
                <div>⚠️ minPts太小：噪声点可能被误认为簇</div>
              )}
              {numNoise > clusteredPoints.length * 0.3 && (
                <div>📊 噪声点过多：考虑增大eps或减小minPts</div>
              )}
              {numClusters === 1 && clusteredPoints.length > 10 && (
                <div>📊 只有一个簇：考虑减小eps或增大minPts</div>
              )}
              {numClusters > 5 && (
                <div>📊 簇过多：考虑增大eps或minPts</div>
              )}
              {numNoise === 0 && numClusters > 0 && (
                <div>✅ 所有点都被聚类，可能eps过大</div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg border-l-4 border-red-500">
          <h5 className="text-sm font-semibold text-red-900 mb-2">eps过小的影响</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 邻域覆盖范围小</div>
            <div>• 很多点无法达到minPts阈值</div>
            <div>• 大量点被标记为噪声</div>
            <div>• 簇被过度分割或无法形成</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">eps适中的影响</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 邻域大小合理</div>
            <div>• 能够识别真实的簇结构</div>
            <div>• 噪声点被正确识别</div>
            <div>• 簇之间有清晰的边界</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h5 className="text-sm font-semibold text-blue-900 mb-2">eps过大的影响</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 邻域覆盖范围过大</div>
            <div>• 几乎所有点都成为核心点</div>
            <div>• 不同的簇被合并</div>
            <div>• 失去细粒度的簇结构</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">minPts过小的影响</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 密度阈值太低</div>
            <div>• 噪声点可能形成簇</div>
            <div>• 抗噪能力降低</div>
            <div>• 产生很多小而不稳定的簇</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border-l-4 border-amber-500">
          <h5 className="text-sm font-semibold text-amber-900 mb-2">minPts适中的影响</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 密度阈值合理</div>
            <div>• 簇结构稳定</div>
            <div>• 能够有效排除噪声</div>
            <div>• 经验值：2×维度数</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg border-l-4 border-rose-500">
          <h5 className="text-sm font-semibold text-rose-900 mb-2">minPts过大的影响</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 密度阈值太高</div>
            <div>• 小簇完全被忽略</div>
            <div>• 只有大的密集簇被识别</div>
            <div>• 边界点大量增加</div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-pink-50 to-purple-50 border-l-4 border-pink-500 p-4 rounded-r-lg">
        <p className="text-sm text-pink-900">
          <strong>🎛️ 参数调优建议：</strong>
          使用<strong>K-距离图</strong>找到eps的合理值（曲线肘部）；
          minPts通常设为<strong>2×数据维度</strong>（2D数据建议4）；
          在实际应用中，需要<strong>多次实验</strong>不同的参数组合，
          结合<strong>领域知识</strong>和<strong>可视化结果</strong>进行调整。
        </p>
      </div>
    </div>
  );
};

export default DBSCANParameterExplorer;
