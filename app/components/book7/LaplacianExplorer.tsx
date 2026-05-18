'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type LaplacianType = 'unnormalized' | 'symmetric' | 'randomwalk';

interface Point {
  id: number;
  x: number;
  y: number;
}

const LaplacianExplorer: React.FC = () => {
  const [laplacianType, setLaplacianType] = useState<LaplacianType>('symmetric');
  const [showMatrix, setShowMatrix] = useState(false);
  const [selectedNode, setSelectedNode] = useState<number | null>(null);

  const generateSimpleGraph = (): { points: Point[], edges: Array<[number, number]> } => {
    const points: Point[] = [
      { id: 0, x: 2, y: 4 },
      { id: 1, x: 4, y: 4 },
      { id: 2, x: 3, y: 2.5 },
      { id: 3, x: 5.5, y: 4 },
      { id: 4, x: 7, y: 4 },
      { id: 5, x: 6, y: 2.5 }
    ];
    
    const edges: Array<[number, number]> = [
      [0, 1], [1, 2], [0, 2],
      [1, 3], [3, 4], [4, 5], [3, 5]
    ];
    
    return { points, edges };
  };

  const { points, edges } = generateSimpleGraph();

  const computeWeights = (): number[][] => {
    const n = points.length;
    const W: number[][] = Array(n).fill(0).map(() => Array(n).fill(0));
    
    edges.forEach(([i, j]) => {
      const dist = Math.sqrt(
        (points[i].x - points[j].x) ** 2 + 
        (points[i].y - points[j].y) ** 2
      );
      const weight = Math.exp(-dist * dist / 2);
      W[i][j] = weight;
      W[j][i] = weight;
    });
    
    return W;
  };

  const computeDegree = (W: number[][]): number[] => {
    return W.map(row => row.reduce((sum, val) => sum + val, 0));
  };

  const computeLaplacianMatrix = (): { L: number[][], D: number[], W: number[][] } => {
    const n = points.length;
    const W = computeWeights();
    const D = computeDegree(W);
    const L: number[][] = Array(n).fill(0).map(() => Array(n).fill(0));
    
    if (laplacianType === 'unnormalized') {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (i === j) {
            L[i][j] = D[i];
          } else {
            L[i][j] = -W[i][j];
          }
        }
      }
    } else if (laplacianType === 'symmetric') {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (i === j) {
            L[i][j] = 1;
          } else if (D[i] > 0 && D[j] > 0) {
            L[i][j] = -W[i][j] / Math.sqrt(D[i] * D[j]);
          }
        }
      }
    } else {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (i === j) {
            L[i][j] = 1;
          } else if (D[i] > 0) {
            L[i][j] = -W[i][j] / D[i];
          }
        }
      }
    }
    
    return { L, D, W };
  };

  const { L, D, W } = computeLaplacianMatrix();

  const getDegree = (nodeId: number): number => {
    return D[nodeId];
  };

  const getNeighbors = (nodeId: number): number[] => {
    return edges
      .filter(([i, j]) => i === nodeId || j === nodeId)
      .map(([i, j]) => i === nodeId ? j : i);
  };

  const neighbors = selectedNode !== null ? getNeighbors(selectedNode) : [];

  const laplacianTypes: { value: LaplacianType; label: string; icon: string }[] = [
    { value: 'unnormalized', label: '非归一化', icon: '📊' },
    { value: 'symmetric', label: '对称归一化', icon: '⚖️' },
    { value: 'randomwalk', label: '随机游走', icon: '🎲' }
  ];

  const formatNumber = (num: number): string => {
    if (Math.abs(num) < 0.001) return '0';
    return num.toFixed(2);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔢</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">拉普拉斯矩阵探索</h3>
            <p className="text-slate-500">比较三种拉普拉斯矩阵的构造和性质</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200 mb-4">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold text-slate-800">图结构</h4>
              <button
                onClick={() => setShowMatrix(!showMatrix)}
                className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                  showMatrix
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {showMatrix ? '隐藏矩阵' : '显示矩阵'}
              </button>
            </div>

            <svg width="100%" height="350" viewBox="0 0 500 350" className="bg-slate-50 rounded-lg">
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
                </marker>
                <filter id="glow4">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              <rect x="0" y="0" width="500" height="350" fill="#f8fafc" />

              {edges.map(([i, j], idx) => {
                const p1 = points[i];
                const p2 = points[j];
                const isHighlighted = selectedNode !== null && (i === selectedNode || j === selectedNode);
                const weight = W[i][j];
                
                return (
                  <motion.line
                    key={`edge-${i}-${j}`}
                    x1={50 + p1.x * 50}
                    y1={300 - p1.y * 50}
                    x2={50 + p2.x * 50}
                    y2={300 - p2.y * 50}
                    stroke={isHighlighted ? '#8b5cf6' : '#cbd5e1'}
                    strokeWidth={isHighlighted ? 4 : weight * 4}
                    opacity={isHighlighted ? 0.8 : 0.5}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: isHighlighted ? 0.8 : 0.5 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                  />
                );
              })}

              {points.map((point) => {
                const isSelected = point.id === selectedNode;
                const isNeighbor = neighbors.includes(point.id);
                const degree = getDegree(point.id);
                const size = isSelected ? 20 : 16;
                const color = isSelected ? '#8b5cf6' : 
                             isNeighbor ? '#a855f7' : 
                             '#3b82f6';
                
                return (
                  <g key={point.id}>
                    <motion.circle
                      cx={50 + point.x * 50}
                      cy={300 - point.y * 50}
                      r={size}
                      fill={color}
                      stroke="white"
                      strokeWidth="3"
                      initial={{ scale: 0 }}
                      animate={{ 
                        scale: isSelected ? [1, 1.15, 1] : 1 
                      }}
                      transition={{ 
                        scale: { duration: 0.6, repeat: isSelected ? Infinity : 0 }
                      }}
                      filter={isSelected ? "url(#glow4)" : undefined}
                      onMouseEnter={() => setSelectedNode(point.id)}
                      onMouseLeave={() => setSelectedNode(null)}
                      style={{ cursor: 'pointer' }}
                    />
                    <text
                      x={50 + point.x * 50}
                      y={300 - point.y * 50 + 5}
                      textAnchor="middle"
                      className="text-sm fill-white font-bold pointer-events-none"
                    >
                      {point.id}
                    </text>
                    <text
                      x={50 + point.x * 50}
                      y={300 - point.y * 50 - 25}
                      textAnchor="middle"
                      className="text-xs fill-slate-600 font-semibold"
                    >
                      d={degree.toFixed(1)}
                    </text>
                  </g>
                );
              })}
            </svg>

            {selectedNode !== null && (
              <div className="mt-4 p-3 bg-indigo-50 rounded-lg border-l-4 border-indigo-500">
                <div className="text-sm">
                  <strong className="text-indigo-900">节点 {selectedNode}：</strong>
                  <span className="text-slate-700 ml-2">
                    度数 = {getDegree(selectedNode).toFixed(2)}，
                    邻居 = [{neighbors.join(', ')}]
                  </span>
                </div>
              </div>
            )}
          </div>

          {showMatrix && (
            <motion.div 
              className="bg-white rounded-xl p-4 border-2 border-slate-200"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h4 className="text-sm font-semibold text-slate-800 mb-3">
                拉普拉斯矩阵 L ({laplacianTypes.find(t => t.value === laplacianType)?.label})
              </h4>
              <div className="overflow-x-auto">
                <table className="text-xs border-collapse">
                  <tbody>
                    {L.map((row, i) => (
                      <tr key={i}>
                        {row.map((val, j) => (
                          <td 
                            key={j} 
                            className={`p-2 text-center font-mono border border-slate-200 ${
                              i === j ? 'bg-indigo-50 font-bold' : 
                              val !== 0 ? 'bg-purple-50' : 'bg-white'
                            }`}
                          >
                            {formatNumber(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-2 text-xs text-slate-600">
                <span className="inline-block w-3 h-3 bg-indigo-50 border border-slate-200 mr-1"></span>
                对角线元素
                <span className="inline-block w-3 h-3 bg-purple-50 border border-slate-200 ml-3 mr-1"></span>
                非零非对角元素
              </div>
            </motion.div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
            <h4 className="text-sm font-bold text-indigo-900 mb-3">拉普拉斯类型</h4>
            <div className="space-y-2">
              {laplacianTypes.map(({ value, label, icon }) => (
                <button
                  key={value}
                  onClick={() => setLaplacianType(value)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                    laplacianType === value
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  <span className="mr-2">{icon}</span>
                  <span className="text-sm font-semibold">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {laplacianType === 'unnormalized' && (
            <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
              <h4 className="text-sm font-bold text-slate-800 mb-2">非归一化 L</h4>
              <div className="text-xs text-slate-700 space-y-2">
                <div className="font-mono bg-slate-50 p-2 rounded">
                  L = D - W
                </div>
                <div><strong>定义：</strong></div>
                <div>• L[i,i] = d(i)（节点度数）</div>
                <div>• L[i,j] = -w(i,j)（i≠j时）</div>
                <div className="pt-2"><strong>性质：</strong></div>
                <div>• 半正定矩阵</div>
                <div>• L·1 = 0（常向量是特征向量）</div>
                <div>• f<sup>T</sup>Lf = ½Σ wij(fi-fj)²</div>
                <div className="pt-2"><strong>缺点：</strong></div>
                <div>• 偏向大度数节点</div>
                <div>• 不同图难以比较</div>
              </div>
            </div>
          )}

          {laplacianType === 'symmetric' && (
            <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
              <h4 className="text-sm font-bold text-slate-800 mb-2">对称归一化 L<sub>sym</sub></h4>
              <div className="text-xs text-slate-700 space-y-2">
                <div className="font-mono bg-slate-50 p-2 rounded text-[10px]">
                  L<sub>sym</sub> = D<sup>-1/2</sup>LD<sup>-1/2</sup>
                  <br/>= I - D<sup>-1/2</sup>WD<sup>-1/2</sup>
                </div>
                <div><strong>定义：</strong></div>
                <div>• L[i,i] = 1</div>
                <div>• L[i,j] = -w(i,j)/√(d(i)d(j))</div>
                <div className="pt-2"><strong>性质：</strong></div>
                <div>• 对称矩阵，特征向量正交</div>
                <div>• 特征值范围：[0, 2]</div>
                <div>• Normalized Cut的松弛解</div>
                <div className="pt-2"><strong>优点：</strong></div>
                <div>• 平衡不同大小的簇</div>
                <div>• 理论性质最好</div>
                <div>• <strong>谱聚类首选</strong></div>
              </div>
            </div>
          )}

          {laplacianType === 'randomwalk' && (
            <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
              <h4 className="text-sm font-bold text-slate-800 mb-2">随机游走 L<sub>rw</sub></h4>
              <div className="text-xs text-slate-700 space-y-2">
                <div className="font-mono bg-slate-50 p-2 rounded text-[10px]">
                  L<sub>rw</sub> = D<sup>-1</sup>L
                  <br/>= I - D<sup>-1</sup>W
                </div>
                <div><strong>定义：</strong></div>
                <div>• L[i,i] = 1</div>
                <div>• L[i,j] = -w(i,j)/d(i)</div>
                <div className="pt-2"><strong>性质：</strong></div>
                <div>• 与L<sub>sym</sub>有相同特征值</div>
                <div>• P = D<sup>-1</sup>W是转移矩阵</div>
                <div>• L<sub>rw</sub> = I - P</div>
                <div className="pt-2"><strong>解释：</strong></div>
                <div>• 图上随机游走的视角</div>
                <div>• P[i,j]是从i到j的转移概率</div>
                <div>• 特征向量编码稳态分布</div>
                <div className="pt-2"><strong>应用：</strong></div>
                <div>• PageRank算法</div>
                <div>• 马尔可夫链分析</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h5 className="text-sm font-semibold text-blue-900 mb-2">🔍 关键性质对比</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div><strong>对称性：</strong></div>
            <div>• L: ✅ 对称</div>
            <div>• L<sub>sym</sub>: ✅ 对称</div>
            <div>• L<sub>rw</sub>: ❌ 非对称</div>
            <div className="pt-2"><strong>特征值范围：</strong></div>
            <div>• L: [0, ∞)</div>
            <div>• L<sub>sym</sub>, L<sub>rw</sub>: [0, 2]</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">📐 特征向量关系</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>设λ, v是L<sub>sym</sub>的特征对：</div>
            <div className="font-mono bg-white p-1 rounded my-1">
              L<sub>sym</sub>v = λv
            </div>
            <div>则λ, u=D<sup>1/2</sup>v是L的特征对：</div>
            <div className="font-mono bg-white p-1 rounded my-1">
              Lu = λu
            </div>
            <div>且λ, w=D<sup>-1/2</sup>v是L<sub>rw</sub>的特征对：</div>
            <div className="font-mono bg-white p-1 rounded my-1">
              L<sub>rw</sub>w = λw
            </div>
            <div className="pt-1 text-purple-700">
              三种拉普拉斯有相同的特征值！
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">✨ 使用建议</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div><strong>L（非归一化）：</strong></div>
            <div>• 理论研究</div>
            <div>• 小规模图</div>
            <div><strong>L<sub>sym</sub>（对称归一化）：</strong></div>
            <div>• <strong className="text-green-700">谱聚类标准选择</strong></div>
            <div>• 图像分割</div>
            <div>• 社区检测</div>
            <div><strong>L<sub>rw</sub>（随机游走）：</strong></div>
            <div>• 随机游走分析</div>
            <div>• PageRank相关任务</div>
            <div>• 马尔可夫过程</div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>💡 核心洞察：</strong>
          三种拉普拉斯矩阵有<strong className="text-purple-700">相同的特征值</strong>，但特征向量不同。
          <strong className="text-indigo-700">对称归一化拉普拉斯L<sub>sym</sub></strong>因其良好的理论性质
          （对称、归一化、平衡簇大小）成为谱聚类的标准选择。
          它将图切割问题转化为特征分解问题，优雅地连接了<strong>离散优化</strong>和<strong>连续优化</strong>。
          鼠标悬停节点可查看其度数和邻居。
        </p>
      </div>
    </div>
  );
};

export default LaplacianExplorer;
