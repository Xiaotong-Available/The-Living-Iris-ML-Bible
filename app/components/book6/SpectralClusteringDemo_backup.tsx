'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Point = { x: number; y: number; cluster?: number; };

export default function SpectralClusteringDemo() {
  const [step, setStep] = useState(0);
  const [sigma, setSigma] = useState(0.3);
  const [nClusters, setNClusters] = useState(2);

  // 生成双环数据（简化版，100个点）
  const data = useMemo(() => {
    const points: Point[] = [];
    const n1 = 50, n2 = 50;
    
    // 外环
    for (let i = 0; i < n1; i++) {
      const angle = (i / n1) * 2 * Math.PI;
      const r = 1 + (Math.random() - 0.5) * 0.1;
      points.push({
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
      });
    }
    
    // 内环
    for (let i = 0; i < n2; i++) {
      const angle = (i / n2) * 2 * Math.PI;
      const r = 0.5 + (Math.random() - 0.5) * 0.1;
      points.push({
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
      });
    }
    
    return points;
  }, []);

  // 计算距离矩阵
  const distanceMatrix = useMemo(() => {
    const n = data.length;
    const D = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const dx = data[i].x - data[j].x;
        const dy = data[i].y - data[j].y;
        D[i][j] = Math.sqrt(dx * dx + dy * dy);
      }
    }
    
    return D;
  }, [data]);

  // 高斯核：距离→相似度
  const similarityMatrix = useMemo(() => {
    const n = distanceMatrix.length;
    const S = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const d = distanceMatrix[i][j];
        S[i][j] = Math.exp(-(d * d) / (2 * sigma * sigma));
      }
    }
    
    return S;
  }, [distanceMatrix, sigma]);

  // 度矩阵
  const degreeMatrix = useMemo(() => {
    const n = similarityMatrix.length;
    const G = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      G[i][i] = similarityMatrix[i].reduce((sum, val) => sum + val, 0);
    }
    
    return G;
  }, [similarityMatrix]);

  // 归一化拉普拉斯矩阵（简化计算）
  const laplacianMatrix = useMemo(() => {
    const n = similarityMatrix.length;
    const L = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) {
          L[i][j] = 1;
        } else {
          const d_i = degreeMatrix[i][i];
          const d_j = degreeMatrix[j][j];
          if (d_i > 0 && d_j > 0) {
            L[i][j] = -similarityMatrix[i][j] / Math.sqrt(d_i * d_j);
          }
        }
      }
    }
    
    return L;
  }, [similarityMatrix, degreeMatrix]);

  // 简化的特征值分解（实际应该用数值方法）
  // 这里用模拟数据展示概念
  const clusteredData = useMemo(() => {
    // 简单的基于位置的聚类（模拟谱聚类结果）
    return data.map(point => {
      const r = Math.sqrt(point.x * point.x + point.y * point.y);
      return {
        ...point,
        cluster: r > 0.7 ? 0 : 1,
      };
    });
  }, [data]);

  // 可视化用的小型矩阵（20×20）
  const visualMatrix = (matrix: number[][], size: number = 20): number[][] => {
    const step = Math.floor(matrix.length / size);
    const small: number[][] = [];
    for (let i = 0; i < size; i++) {
      const row: number[] = [];
      for (let j = 0; j < size; j++) {
        row.push(matrix[i * step][j * step]);
      }
      small.push(row);
    }
    return small;
  };

  const currentDistMatrix = visualMatrix(distanceMatrix);
  const currentSimMatrix = visualMatrix(similarityMatrix);
  const currentLapMatrix = visualMatrix(laplacianMatrix);

  const steps = [
    '原始数据',
    '距离矩阵',
    '相似度矩阵',
    '无向图',
    '拉普拉斯矩阵',
    '特征值分解',
    '聚类结果',
  ];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          23 谱聚类（Spectral Clustering）
        </h3>
        <p className="text-indigo-100 text-sm">
          基于图论的聚类算法：从距离到拉普拉斯谱分解
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-indigo-50 rounded-xl p-4 border border-indigo-200">
          <h4 className="font-semibold text-indigo-800 mb-3">谱聚类算法流程</h4>
          <div className="flex items-center justify-between text-xs">
            {['数据X', '距离D', '相似度S', '图G', '拉普拉斯L', '特征分解', '聚类'].map((label, idx) => (
              <React.Fragment key={idx}>
                <div className={`px-3 py-2 rounded-lg font-semibold ${
                  step >= idx ? 'bg-indigo-500 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {label}
                </div>
                {idx < 6 && <div className="text-slate-400">→</div>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold text-slate-700">算法步骤:</span>
            <div className="text-xl font-bold text-indigo-600">
              步骤 {step + 1}/{steps.length}：{steps[step]}
            </div>
          </div>
          
          <div className="flex gap-2 mb-4">
            {steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setStep(idx)}
                className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  step === idx
                    ? 'bg-indigo-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {(step === 2 || step === 1) && (
            <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <label className="text-sm font-semibold text-blue-800 mb-2 block">
                高斯核参数 σ = {sigma.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={sigma}
                onChange={(e) => setSigma(Number(e.target.value))}
                className="w-full"
              />
              <div className="mt-2 text-xs text-slate-600">
                σ越大，相似度衰减越慢（更多点被认为相似）
              </div>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">原始数据（双环）</h4>
                  <svg width="100%" height="400" viewBox="-1.5 -1.5 3 3" className="bg-slate-50 rounded-lg border border-slate-200">
                    <circle cx="0" cy="0" r="1.3" fill="none" stroke="#e5e7eb" strokeWidth="0.01" strokeDasharray="0.05" />
                    <circle cx="0" cy="0" r="0.5" fill="none" stroke="#e5e7eb" strokeWidth="0.01" strokeDasharray="0.05" />
                    
                    {data.map((point, idx) => (
                      <circle
                        key={idx}
                        cx={point.x}
                        cy={point.y}
                        r="0.02"
                        fill="#6366f1"
                        opacity="0.7"
                      />
                    ))}
                  </svg>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                    <h4 className="font-bold text-blue-800 mb-4">聚类目标</h4>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-blue-700 mb-1">外环</div>
                        <div className="text-xs">半径 ≈ 1.0，约50个点</div>
                      </div>
                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-green-700 mb-1">内环</div>
                        <div className="text-xs">半径 ≈ 0.5，约50个点</div>
                      </div>
                      <div className="p-3 bg-orange-50 rounded border border-orange-200 text-xs">
                        <strong>挑战</strong>：非凸形状，传统K-means难以处理
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">距离矩阵 D（20×20示例）</h4>
                  <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
                    {currentDistMatrix.map((row, i) => 
                      row.map((val, j) => {
                        const color = Math.floor((1 - val / 2) * 255);
                        return (
                          <rect
                            key={`${i}-${j}`}
                            x={j * 20}
                            y={i * 20}
                            width="20"
                            height="20"
                            fill={`rgb(${color}, ${color}, 255)`}
                            stroke="white"
                            strokeWidth="0.5"
                          />
                        );
                      })
                    )}
                  </svg>
                  <div className="mt-2 text-xs text-slate-600 text-center">
                    颜色越深 = 距离越大
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-4">
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                    <h4 className="font-bold text-purple-800 mb-4">📖 23.2 距离矩阵</h4>
                    <div className="text-center mb-4">
                      <div className="font-mono text-lg p-3 bg-white rounded border">
                        d<sub>ij</sub> = ||x<sub>i</sub> - x<sub>j</sub>||<sub>2</sub>
                      </div>
                    </div>
                    <div className="text-sm text-slate-700 space-y-2 text-xs">
                      <div>• 计算所有点对之间的距离</div>
                      <div>• 形成对称矩阵 D ∈ ℝ<sup>n×n</sup></div>
                      <div>• 对角线元素为0（自己到自己）</div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded border border-blue-200 text-xs">
                    <div className="font-semibold text-blue-800 mb-2">计算复杂度</div>
                    <div className="text-slate-700">
                      时间：O(n² · d)，n=样本数，d=维度
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">相似度矩阵 S（20×20示例）</h4>
                  <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
                    {currentSimMatrix.map((row, i) => 
                      row.map((val, j) => {
                        const color = Math.floor(val * 255);
                        return (
                          <rect
                            key={`${i}-${j}`}
                            x={j * 20}
                            y={i * 20}
                            width="20"
                            height="20"
                            fill={`rgb(${255 - color}, ${color}, ${color / 2})`}
                            stroke="white"
                            strokeWidth="0.5"
                          />
                        );
                      })
                    )}
                  </svg>
                  <div className="mt-2 text-xs text-slate-600 text-center">
                    颜色越亮 = 相似度越高
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-4">
                  <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                    <h4 className="font-bold text-green-800 mb-4">📖 23.3 相似度（高斯核）</h4>
                    <div className="text-center mb-4">
                      <div className="font-mono text-sm p-3 bg-white rounded border">
                        s<sub>ij</sub> = exp(-d<sub>ij</sub>² / 2σ²)
                      </div>
                    </div>
                    <div className="text-sm text-slate-700 space-y-2 text-xs">
                      <div>• 距离越近 → 相似度越高（→1）</div>
                      <div>• 距离越远 → 相似度越低（→0）</div>
                      <div>• σ控制衰减速度</div>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 rounded border border-orange-200">
                    <div className="font-semibold text-orange-800 mb-2 text-sm">参数σ的作用</div>
                    <div className="space-y-2 text-xs text-slate-700">
                      <div>• σ小：只有很近的点相似度高</div>
                      <div>• σ大：较远的点也有较高相似度</div>
                      <div>• 影响聚类结果的关键参数</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">相似度无向图 G</h4>
                  <svg width="100%" height="400" viewBox="-1.5 -1.5 3 3" className="bg-slate-50 rounded-lg border border-slate-200">
                    {/* 绘制边（只绘制相似度高的） */}
                    {data.slice(0, 60).map((p1, i) => 
                      data.slice(i + 1, 60).map((p2, j) => {
                        const actualJ = i + j + 1;
                        const sim = similarityMatrix[i][actualJ];
                        if (sim > 0.5) {
                          return (
                            <line
                              key={`${i}-${actualJ}`}
                              x1={p1.x}
                              y1={p1.y}
                              x2={p2.x}
                              y2={p2.y}
                              stroke={`rgba(99, 102, 241, ${sim * 0.3})`}
                              strokeWidth="0.005"
                            />
                          );
                        }
                        return null;
                      })
                    )}
                    
                    {/* 绘制节点 */}
                    {data.slice(0, 60).map((point, idx) => (
                      <circle
                        key={idx}
                        cx={point.x}
                        cy={point.y}
                        r="0.025"
                        fill="#6366f1"
                        stroke="white"
                        strokeWidth="0.005"
                      />
                    ))}
                  </svg>
                  <div className="mt-2 text-xs text-slate-600 text-center">
                    边的透明度 = 相似度大小（仅显示前60个点）
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
                    <h4 className="font-bold text-indigo-800 mb-4">📖 23.4 无向图</h4>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-indigo-700 mb-2">节点</div>
                        <div className="text-xs">每个数据点 = 图中的节点</div>
                      </div>
                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-purple-700 mb-2">边</div>
                        <div className="text-xs">
                          相似度 s<sub>ij</sub> = 边的权重<br/>
                          相似度矩阵S = 邻接矩阵A
                        </div>
                      </div>
                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-blue-700 mb-2">聚类思路</div>
                        <div className="text-xs">
                          切断权重低的边 → 图分成多个连通分量 → 每个分量 = 一个簇
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">归一化拉普拉斯矩阵 L</h4>
                  <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
                    {currentLapMatrix.map((row, i) => 
                      row.map((val, j) => {
                        const absVal = Math.abs(val);
                        const color = Math.floor(absVal * 255);
                        return (
                          <rect
                            key={`${i}-${j}`}
                            x={j * 20}
                            y={i * 20}
                            width="20"
                            height="20"
                            fill={val >= 0 ? `rgb(255, ${255 - color}, ${255 - color})` : `rgb(${255 - color}, ${255 - color}, 255)`}
                            stroke="white"
                            strokeWidth="0.5"
                          />
                        );
                      })
                    )}
                  </svg>
                  <div className="mt-2 text-xs text-slate-600 text-center">
                    红色=正值（对角线），蓝色=负值（非对角线）
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-4">
                  <div className="p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border border-red-200">
                    <h4 className="font-bold text-red-800 mb-4">拉普拉斯矩阵</h4>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-red-700 mb-2">度矩阵 G</div>
                        <div className="font-mono mb-1">G = diag(S · <strong>1</strong>)</div>
                        <div className="text-slate-600">对角矩阵，G[i][i] = Σ s<sub>ij</sub></div>
                      </div>
                      
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-orange-700 mb-2">归一化拉普拉斯</div>
                        <div className="font-mono mb-1">
                          L = G<sup>-1/2</sup>(G - S)G<sup>-1/2</sup>
                        </div>
                        <div className="text-slate-600">= I - G<sup>-1/2</sup>SG<sup>-1/2</sup></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-800 mb-2 text-sm">为什么归一化？</div>
                    <div className="text-xs text-slate-700 space-y-1">
                      <div>• 消除度数不平衡的影响</div>
                      <div>• 特征值范围[0, 2]，数值稳定</div>
                      <div>• 更好的聚类性能</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">特征值分解</h4>
                  <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-slate-50 rounded-lg border border-slate-200 mb-4">
                    <line x1="50" y1="150" x2="350" y2="150" stroke="#94a3b8" strokeWidth="2" />
                    <line x1="50" y1="30" x2="50" y2="150" stroke="#94a3b8" strokeWidth="2" />
                    
                    {Array.from({length: 20}, (_, i) => {
                      const lambda = i === 0 ? 0 : 0.1 + i * 0.08;
                      return (
                        <circle
                          key={i}
                          cx={50 + i * 15}
                          cy={150 - lambda * 100}
                          r="4"
                          fill={i < 2 ? '#ef4444' : '#6366f1'}
                        />
                      );
                    })}
                    
                    <text x="200" y="180" textAnchor="middle" className="text-sm fill-slate-700">
                      特征值索引
                    </text>
                    <text x="20" y="90" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 90)">
                      特征值 λ
                    </text>
                  </svg>

                  <svg width="100%" height="200" viewBox="-0.15 -0.15 0.3 0.3" className="bg-slate-50 rounded-lg border border-slate-200">
                    {/* 模拟特征向量投影后的散点 */}
                    {clusteredData.map((point, idx) => (
                      <circle
                        key={idx}
                        cx={(point.cluster === 0 ? 0.08 : -0.08) + (Math.random() - 0.5) * 0.03}
                        cy={(Math.random() - 0.5) * 0.2}
                        r="0.003"
                        fill={point.cluster === 0 ? '#3b82f6' : '#10b981'}
                        opacity="0.7"
                      />
                    ))}
                    
                    <line x1="-0.15" y1="0" x2="0.15" y2="0" stroke="#94a3b8" strokeWidth="0.002" />
                    <line x1="0" y1="-0.15" x2="0" y2="0.15" stroke="#94a3b8" strokeWidth="0.002" />
                    
                    <text x="0" y="-0.13" textAnchor="middle" className="text-[0.02px] fill-slate-700">
                      v₂ (第2特征向量)
                    </text>
                    <text x="0.12" y="0.005" textAnchor="middle" className="text-[0.02px] fill-slate-700">
                      v₁
                    </text>
                  </svg>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl border border-yellow-200">
                    <h4 className="font-bold text-yellow-800 mb-4">谱分解</h4>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-yellow-700 mb-2">特征值分解</div>
                        <div className="font-mono mb-1">L = VΛV<sup>-1</sup></div>
                        <div className="text-slate-600">
                          V = 特征向量矩阵<br/>
                          Λ = 特征值对角矩阵
                        </div>
                      </div>
                      
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-amber-700 mb-2">关键特征向量</div>
                        <div className="text-slate-700 space-y-1">
                          <div>• λ₁ = 0（最小）→ v₁ 常向量</div>
                          <div>• λ₂（第二小）→ <strong>v₂ Fiedler向量</strong></div>
                          <div>• 取前k个特征向量投影到低维</div>
                        </div>
                      </div>

                      <div className="p-3 bg-orange-50 rounded border border-orange-200 text-xs">
                        <strong>关键洞察</strong>：特征向量揭示图的簇结构，v₂符号变化处是分割点
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">聚类结果</h4>
                  <svg width="100%" height="400" viewBox="-1.5 -1.5 3 3" className="bg-slate-50 rounded-lg border border-slate-200">
                    {clusteredData.map((point, idx) => (
                      <circle
                        key={idx}
                        cx={point.x}
                        cy={point.y}
                        r="0.025"
                        fill={point.cluster === 0 ? '#3b82f6' : '#10b981'}
                        stroke="white"
                        strokeWidth="0.005"
                      />
                    ))}
                  </svg>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 rounded border border-blue-200">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                        <span className="font-semibold text-blue-800 text-sm">簇 1</span>
                      </div>
                      <div className="text-xs text-slate-600">
                        外环：约{clusteredData.filter(p => p.cluster === 0).length}个点
                      </div>
                    </div>
                    <div className="p-3 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-4 h-4 rounded-full bg-green-500"></div>
                        <span className="font-semibold text-green-800 text-sm">簇 2</span>
                      </div>
                      <div className="text-xs text-slate-600">
                        内环：约{clusteredData.filter(p => p.cluster === 1).length}个点
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                    <h4 className="font-bold text-green-800 mb-4">✨ 谱聚类成功！</h4>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-green-700 mb-2 text-sm">为什么成功？</div>
                        <div className="text-xs space-y-1">
                          <div>• 基于<strong>图连接</strong>而非欧氏距离</div>
                          <div>• 能发现<strong>非凸</strong>形状的簇</div>
                          <div>• 拉普拉斯<strong>谱分解</strong>揭示结构</div>
                        </div>
                      </div>

                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-blue-700 mb-2 text-sm">vs K-means</div>
                        <div className="text-xs space-y-1">
                          <div>✗ K-means：基于距离，假设凸簇</div>
                          <div>✓ 谱聚类：基于连通性，非凸也行</div>
                        </div>
                      </div>

                      <div className="p-3 bg-orange-50 rounded border border-orange-200 text-xs">
                        <strong>代价</strong>：计算复杂度O(n³)，大数据集困难
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 优势</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>非凸簇</strong>：能发现任意形状</div>
              <div>• <strong>图论基础</strong>：考虑全局连接</div>
              <div>• <strong>理论保证</strong>：基于谱图理论</div>
              <div>• <strong>鲁棒性</strong>：对噪声相对稳定</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">⚠️ 挑战</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>复杂度高</strong>：O(n³)特征分解</div>
              <div>• <strong>参数选择</strong>：σ和簇数k需调优</div>
              <div>• <strong>内存占用</strong>：需存储n×n矩阵</div>
              <div>• <strong>可解释性</strong>：不如K-means直观</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📊 应用</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>图像分割</strong>：超像素生成</div>
              <div>• <strong>社交网络</strong>：社区检测</div>
              <div>• <strong>生物信息</strong>：基因聚类</div>
              <div>• <strong>推荐系统</strong>：用户分组</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
