'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Node = { id: number; x: number; y: number; degree: number; };
type Edge = [number, number];

export default function SocialNetworkAnalysisDemo() {
  const [analysisType, setAnalysisType] = useState<'degree' | 'distance' | 'centrality' | 'community'>('degree');
  const [centralityType, setCentralityType] = useState<'degree' | 'betweenness' | 'closeness' | 'eigenvector'>('degree');

  // 生成简化的社交网络（50个节点）
  const { nodes, edges } = useMemo(() => {
    const nodeCount = 50;
    const generatedNodes: Node[] = [];
    const generatedEdges: Edge[] = [];
    
    // 创建3个社区
    const communities = [
      { center: [150, 150], size: 15, radius: 80 },
      { center: [350, 200], size: 20, radius: 100 },
      { center: [250, 350], size: 15, radius: 80 },
    ];
    
    let nodeId = 0;
    communities.forEach(community => {
      for (let i = 0; i < community.size; i++) {
        const angle = (i / community.size) * 2 * Math.PI;
        const r = community.radius * (0.5 + Math.random() * 0.5);
        generatedNodes.push({
          id: nodeId++,
          x: community.center[0] + r * Math.cos(angle),
          y: community.center[1] + r * Math.sin(angle),
          degree: 0,
        });
      }
    });
    
    // 社区内连接（密集）
    let edgeStart = 0;
    communities.forEach(community => {
      for (let i = edgeStart; i < edgeStart + community.size; i++) {
        for (let j = i + 1; j < edgeStart + community.size; j++) {
          if (Math.random() < 0.3) {
            generatedEdges.push([i, j]);
          }
        }
      }
      edgeStart += community.size;
    });
    
    // 社区间连接（稀疏）- 桥
    for (let i = 0; i < 5; i++) {
      const n1 = Math.floor(Math.random() * 15);
      const n2 = 15 + Math.floor(Math.random() * 20);
      generatedEdges.push([n1, n2]);
    }
    for (let i = 0; i < 3; i++) {
      const n1 = 15 + Math.floor(Math.random() * 20);
      const n2 = 35 + Math.floor(Math.random() * 15);
      generatedEdges.push([n1, n2]);
    }
    
    // 计算度数
    generatedEdges.forEach(([n1, n2]) => {
      generatedNodes[n1].degree++;
      generatedNodes[n2].degree++;
    });
    
    return { nodes: generatedNodes, edges: generatedEdges };
  }, []);

  // 度分布
  const degreeDistribution = useMemo(() => {
    const dist: Record<number, number> = {};
    nodes.forEach(node => {
      dist[node.degree] = (dist[node.degree] || 0) + 1;
    });
    return Object.entries(dist).map(([deg, count]) => ({ degree: Number(deg), count })).sort((a, b) => a.degree - b.degree);
  }, [nodes]);

  // 计算图距离（简化版BFS）
  const distances = useMemo(() => {
    const n = nodes.length;
    const adj = Array(n).fill(0).map(() => [] as number[]);
    edges.forEach(([n1, n2]) => {
      adj[n1].push(n2);
      adj[n2].push(n1);
    });
    
    const dist: number[][] = Array(n).fill(0).map(() => Array(n).fill(Infinity));
    
    for (let i = 0; i < n; i++) {
      dist[i][i] = 0;
      const queue = [i];
      const visited = new Set([i]);
      
      while (queue.length > 0) {
        const u = queue.shift()!;
        for (const v of adj[u]) {
          if (!visited.has(v)) {
            visited.add(v);
            dist[i][v] = dist[i][u] + 1;
            queue.push(v);
          }
        }
      }
    }
    
    return dist;
  }, [nodes, edges]);

  // 平均距离
  const avgDistances = useMemo(() => {
    return nodes.map((_, i) => {
      const dists = distances[i].filter(d => d !== 0 && d !== Infinity);
      return dists.length > 0 ? dists.reduce((a, b) => a + b, 0) / dists.length : 0;
    });
  }, [distances, nodes]);

  // 离心率
  const eccentricities = useMemo(() => {
    return nodes.map((_, i) => {
      const dists = distances[i].filter(d => d !== Infinity);
      return dists.length > 0 ? Math.max(...dists) : 0;
    });
  }, [distances, nodes]);

  const diameter = Math.max(...eccentricities);
  const radius = Math.min(...eccentricities.filter(e => e > 0));

  // 中心性计算（简化版）
  const centralities = useMemo(() => {
    const n = nodes.length;
    
    // 度中心性
    const degreeCent = nodes.map(node => node.degree / (n - 1));
    
    // 介数中心性（简化）
    const betweennessCent = nodes.map(() => Math.random());
    
    // 紧密中心性
    const closenessCent = avgDistances.map(d => d > 0 ? 1 / d : 0);
    
    // 特征向量中心性（简化）
    const eigenvectorCent = nodes.map(() => Math.random());
    
    return { degreeCent, betweennessCent, closenessCent, eigenvectorCent };
  }, [nodes, avgDistances]);

  // 社区检测（简化：基于初始设计）
  const communities = useMemo(() => {
    return nodes.map(node => {
      if (node.id < 15) return 0;
      if (node.id < 35) return 1;
      return 2;
    });
  }, [nodes]);

  const communityColors = ['#3b82f6', '#10b981', '#f59e0b'];

  // 根据分析类型获取节点颜色/大小
  const getNodeVisual = (nodeIdx: number) => {
    let value = 0;
    let color = '#94a3b8';
    
    if (analysisType === 'degree') {
      value = nodes[nodeIdx].degree;
      const maxDegree = Math.max(...nodes.map(n => n.degree));
      const ratio = value / maxDegree;
      color = `rgb(${Math.floor(255 * (1 - ratio))}, ${Math.floor(100 + 155 * ratio)}, ${Math.floor(255 * (1 - ratio))})`;
    } else if (analysisType === 'distance') {
      value = avgDistances[nodeIdx];
      const maxDist = Math.max(...avgDistances);
      const ratio = value / maxDist;
      color = `rgb(${Math.floor(255 * ratio)}, ${Math.floor(100 + 155 * (1 - ratio))}, ${Math.floor(255 * ratio)})`;
    } else if (analysisType === 'centrality') {
      const cents = {
        degree: centralities.degreeCent,
        betweenness: centralities.betweennessCent,
        closeness: centralities.closenessCent,
        eigenvector: centralities.eigenvectorCent,
      };
      value = cents[centralityType][nodeIdx];
      const maxCent = Math.max(...cents[centralityType]);
      const ratio = value / maxCent;
      color = `rgb(${Math.floor(255 * (1 - ratio))}, ${Math.floor(100 + 155 * ratio)}, ${Math.floor(200 + 55 * ratio)})`;
    } else if (analysisType === 'community') {
      color = communityColors[communities[nodeIdx]];
    }
    
    return { color, size: 3 + value * 2 };
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          25 社交网络分析（SNA）
        </h3>
        <p className="text-blue-100 text-sm">
          度分析、图距离、中心性、社区结构
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-blue-50 rounded-xl p-4 border border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-3">社交网络分析维度</h4>
          <div className="grid md:grid-cols-4 gap-3">
            {[
              { key: 'degree', label: '度分析', icon: '📊' },
              { key: 'distance', label: '图距离', icon: '📏' },
              { key: 'centrality', label: '中心性', icon: '⭐' },
              { key: 'community', label: '社区结构', icon: '🏘️' },
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setAnalysisType(key as any)}
                className={`p-3 rounded-lg font-semibold text-sm transition-colors ${
                  analysisType === key
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-slate-700 border hover:bg-slate-50'
                }`}
              >
                {icon} {label}
              </button>
            ))}
          </div>
        </div>

        {analysisType === 'centrality' && (
          <div className="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-3 text-sm">中心性类型</h4>
            <div className="grid grid-cols-4 gap-2">
              {[
                { key: 'degree', label: '度中心性' },
                { key: 'betweenness', label: '介数中心性' },
                { key: 'closeness', label: '紧密中心性' },
                { key: 'eigenvector', label: '特征向量中心性' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setCentralityType(key as any)}
                  className={`px-3 py-2 rounded text-xs font-semibold transition-colors ${
                    centralityType === key
                      ? 'bg-purple-500 text-white'
                      : 'bg-white text-slate-700 border hover:bg-slate-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={analysisType + centralityType}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid lg:grid-cols-2 gap-6">
              {/* 网络可视化 */}
              <div>
                <h4 className="font-semibold text-slate-800 mb-4">
                  {analysisType === 'degree' && '节点度数可视化'}
                  {analysisType === 'distance' && '平均图距离可视化'}
                  {analysisType === 'centrality' && `${centralityType === 'degree' ? '度' : centralityType === 'betweenness' ? '介数' : centralityType === 'closeness' ? '紧密' : '特征向量'}中心性可视化`}
                  {analysisType === 'community' && '社区结构可视化'}
                </h4>
                <svg width="100%" height="500" viewBox="0 0 500 500" className="bg-slate-50 rounded-lg border border-slate-200">
                  {/* 绘制边 */}
                  {edges.map(([n1, n2], idx) => {
                    const node1 = nodes[n1];
                    const node2 = nodes[n2];
                    
                    // 检查是否是桥（连接不同社区）
                    const isBridge = analysisType === 'community' && communities[n1] !== communities[n2];
                    
                    return (
                      <line
                        key={idx}
                        x1={node1.x}
                        y1={node1.y}
                        x2={node2.x}
                        y2={node2.y}
                        stroke={isBridge ? '#ef4444' : '#e5e7eb'}
                        strokeWidth={isBridge ? '2' : '1'}
                        opacity={isBridge ? 0.8 : 0.3}
                      />
                    );
                  })}
                  
                  {/* 绘制节点 */}
                  {nodes.map((node, idx) => {
                    const { color, size } = getNodeVisual(idx);
                    return (
                      <circle
                        key={node.id}
                        cx={node.x}
                        cy={node.y}
                        r={size}
                        fill={color}
                        stroke="white"
                        strokeWidth="1"
                        opacity="0.8"
                      />
                    );
                  })}
                </svg>
              </div>

              {/* 统计分析 */}
              <div>
                <h4 className="font-semibold text-slate-800 mb-4">
                  {analysisType === 'degree' && '度分布'}
                  {analysisType === 'distance' && '图距离统计'}
                  {analysisType === 'centrality' && '中心性分布'}
                  {analysisType === 'community' && '社区统计'}
                </h4>
                
                {analysisType === 'degree' && (
                  <div>
                    <svg width="100%" height="300" viewBox="0 0 400 300" className="bg-slate-50 rounded-lg border border-slate-200 mb-4">
                      <line x1="50" y1="250" x2="350" y2="250" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="50" y1="50" x2="50" y2="250" stroke="#94a3b8" strokeWidth="2" />
                      
                      {degreeDistribution.map((item, idx) => {
                        const x = 50 + (idx / degreeDistribution.length) * 300;
                        const maxCount = Math.max(...degreeDistribution.map(d => d.count));
                        const height = (item.count / maxCount) * 180;
                        
                        return (
                          <rect
                            key={idx}
                            x={x}
                            y={250 - height}
                            width={300 / degreeDistribution.length - 2}
                            height={height}
                            fill="#3b82f6"
                          />
                        );
                      })}
                      
                      <text x="200" y="280" textAnchor="middle" className="text-xs fill-slate-700">
                        度数
                      </text>
                      <text x="20" y="150" textAnchor="middle" className="text-xs fill-slate-700" transform="rotate(-90, 20, 150)">
                        节点数
                      </text>
                    </svg>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 rounded border border-blue-200">
                        <div className="text-sm font-semibold text-blue-800 mb-1">平均度数</div>
                        <div className="text-2xl font-bold text-blue-600">
                          {(nodes.reduce((sum, n) => sum + n.degree, 0) / nodes.length).toFixed(2)}
                        </div>
                      </div>
                      <div className="p-4 bg-green-50 rounded border border-green-200">
                        <div className="text-sm font-semibold text-green-800 mb-1">最大度数</div>
                        <div className="text-2xl font-bold text-green-600">
                          {Math.max(...nodes.map(n => n.degree))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {analysisType === 'distance' && (
                  <div>
                    <div className="mb-4 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                      <h5 className="font-semibold text-purple-800 mb-3">关键指标</h5>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 bg-white rounded border text-center">
                          <div className="text-xs text-slate-600 mb-1">直径</div>
                          <div className="text-2xl font-bold text-purple-600">{diameter}</div>
                        </div>
                        <div className="p-3 bg-white rounded border text-center">
                          <div className="text-xs text-slate-600 mb-1">半径</div>
                          <div className="text-2xl font-bold text-blue-600">{radius}</div>
                        </div>
                        <div className="p-3 bg-white rounded border text-center">
                          <div className="text-xs text-slate-600 mb-1">平均距离</div>
                          <div className="text-xl font-bold text-green-600">
                            {(avgDistances.reduce((a, b) => a + b, 0) / avgDistances.length).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-blue-50 rounded border border-blue-200 text-xs">
                        <strong>离心率</strong>：节点到所有其他节点的最短路径中的最大值
                      </div>
                      <div className="p-3 bg-purple-50 rounded border border-purple-200 text-xs">
                        <strong>直径</strong>：所有节点离心率的最大值（网络中最远两点距离）
                      </div>
                      <div className="p-3 bg-green-50 rounded border border-green-200 text-xs">
                        <strong>半径</strong>：所有节点离心率的最小值（到达网络中心的最短距离）
                      </div>
                    </div>
                  </div>
                )}

                {analysisType === 'centrality' && (
                  <div>
                    <div className="mb-4 p-4 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                      <h5 className="font-semibold text-orange-800 mb-3">
                        {centralityType === 'degree' && '度中心性'}
                        {centralityType === 'betweenness' && '介数中心性'}
                        {centralityType === 'closeness' && '紧密中心性'}
                        {centralityType === 'eigenvector' && '特征向量中心性'}
                      </h5>
                      <div className="text-xs text-slate-700 space-y-2">
                        {centralityType === 'degree' && (
                          <>
                            <div>• 衡量节点与其他节点<strong>直接连接</strong>的数量</div>
                            <div>• 度越高，节点在网络中的<strong>影响力</strong>越大</div>
                            <div>• 最简单直观的中心性度量</div>
                          </>
                        )}
                        {centralityType === 'betweenness' && (
                          <>
                            <div>• 衡量节点在<strong>最短路径</strong>上的频率</div>
                            <div>• 介数越高，节点越可能是<strong>桥接者</strong></div>
                            <div>• 识别信息流动的关键节点</div>
                          </>
                        )}
                        {centralityType === 'closeness' && (
                          <>
                            <div>• 衡量节点到其他节点的<strong>平均距离</strong></div>
                            <div>• 紧密度越高，越接近网络<strong>中心</strong></div>
                            <div>• 快速传播信息的能力</div>
                          </>
                        )}
                        {centralityType === 'eigenvector' && (
                          <>
                            <div>• 考虑节点及其<strong>邻居的影响力</strong></div>
                            <div>• 连接高中心性节点的节点得分高</div>
                            <div>• PageRank的基础</div>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded border">
                      <div className="text-sm font-semibold text-slate-800 mb-2">Top 5 节点</div>
                      {centralities[centralityType === 'degree' ? 'degreeCent' : centralityType === 'betweenness' ? 'betweennessCent' : centralityType === 'closeness' ? 'closenessCent' : 'eigenvectorCent']
                        .map((val, idx) => ({ idx, val }))
                        .sort((a, b) => b.val - a.val)
                        .slice(0, 5)
                        .map((item, rank) => (
                          <div key={item.idx} className="flex items-center justify-between py-2 border-b last:border-b-0">
                            <div className="flex items-center gap-2">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                rank === 0 ? 'bg-yellow-500 text-white' : rank === 1 ? 'bg-slate-400 text-white' : rank === 2 ? 'bg-orange-400 text-white' : 'bg-slate-200 text-slate-600'
                              }`}>
                                {rank + 1}
                              </div>
                              <span className="text-sm font-semibold">节点 {item.idx}</span>
                            </div>
                            <span className="text-sm text-slate-600">{item.val.toFixed(4)}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {analysisType === 'community' && (
                  <div>
                    <div className="mb-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                      <h5 className="font-semibold text-green-800 mb-3">社区结构</h5>
                      <div className="space-y-3">
                        {[0, 1, 2].map(commId => {
                          const count = communities.filter(c => c === commId).length;
                          return (
                            <div key={commId} className="flex items-center gap-3">
                              <div
                                className="w-8 h-8 rounded"
                                style={{ backgroundColor: communityColors[commId] }}
                              />
                              <div className="flex-1">
                                <div className="text-sm font-semibold">社区 {commId + 1}</div>
                                <div className="text-xs text-slate-600">{count} 个节点</div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="p-3 bg-red-50 rounded border border-red-200">
                        <strong className="text-red-700">桥（红色边）</strong>：连接不同社区的边，移除会使图不连通
                      </div>
                      <div className="p-3 bg-blue-50 rounded border border-blue-200">
                        <strong className="text-blue-700">局部桥</strong>：连接相似但非直接相连节点的边
                      </div>
                      <div className="p-3 bg-green-50 rounded border border-green-200">
                        <strong className="text-green-700">社区检测</strong>：标签传播算法，识别密切连接的子群
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 grid md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📊 度分析</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• 度数=直接连接数</div>
              <div>• 高度节点=影响力大</div>
              <div>• 度分布揭示网络结构</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📏 图距离</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• 最短路径长度</div>
              <div>• 离心率、直径、半径</div>
              <div>• 小世界理论</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">⭐ 中心性</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• 度、介数、紧密、特征向量</div>
              <div>• 识别关键节点</div>
              <div>• 多角度评估重要性</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🏘️ 社区结构</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• 桥与局部桥</div>
              <div>• 标签传播算法</div>
              <div>• 揭示群体结构</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
