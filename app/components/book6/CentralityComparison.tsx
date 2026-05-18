'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type CentralityType = 'degree' | 'betweenness' | 'closeness';

interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
}

interface Edge {
  from: number;
  to: number;
}

export default function CentralityComparison() {
  const [selectedCentrality, setSelectedCentrality] = useState<CentralityType>('degree');

  // 简化的空手道俱乐部图
  const nodes: Node[] = [
    { id: 0, x: 250, y: 200, label: '0' },
    { id: 1, x: 350, y: 150, label: '1' },
    { id: 2, x: 400, y: 220, label: '2' },
    { id: 3, x: 450, y: 200, label: '3' },
    { id: 33, x: 300, y: 280, label: '33' },
    { id: 32, x: 400, y: 300, label: '32' },
    { id: 8, x: 150, y: 250, label: '8' },
    { id: 13, x: 500, y: 280, label: '13' },
    { id: 5, x: 200, y: 150, label: '5' },
    { id: 6, x: 250, y: 100, label: '6' },
  ];

  const edges: Edge[] = [
    { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 },
    { from: 0, to: 33 }, { from: 0, to: 8 }, { from: 0, to: 5 },
    { from: 1, to: 2 }, { from: 1, to: 3 },
    { from: 2, to: 3 }, { from: 2, to: 32 }, { from: 2, to: 33 },
    { from: 3, to: 32 }, { from: 3, to: 13 },
    { from: 32, to: 33 },
    { from: 5, to: 6 },
  ];

  // 计算度中心性
  const degreeCentrality = useMemo(() => {
    const degrees = new Map<number, number>();
    nodes.forEach(node => degrees.set(node.id, 0));
    
    edges.forEach(edge => {
      degrees.set(edge.from, (degrees.get(edge.from) || 0) + 1);
      degrees.set(edge.to, (degrees.get(edge.to) || 0) + 1);
    });

    const n = nodes.length;
    const normalized = new Map<number, number>();
    degrees.forEach((deg, id) => {
      normalized.set(id, deg / (n - 1));
    });
    
    return normalized;
  }, []);

  // BFS计算距离
  const calculateDistances = (from: number): Map<number, number> => {
    const distances = new Map<number, number>();
    const queue: number[] = [from];
    distances.set(from, 0);

    while (queue.length > 0) {
      const current = queue.shift()!;
      const currentDist = distances.get(current)!;

      edges.forEach(edge => {
        let neighbor: number | null = null;
        if (edge.from === current) neighbor = edge.to;
        else if (edge.to === current) neighbor = edge.from;

        if (neighbor !== null && !distances.has(neighbor)) {
          distances.set(neighbor, currentDist + 1);
          queue.push(neighbor);
        }
      });
    }

    return distances;
  };

  // 计算介数中心性（简化版）
  const betweennessCentrality = useMemo(() => {
    const betweenness = new Map<number, number>();
    nodes.forEach(node => betweenness.set(node.id, 0));

    // 对所有节点对计算最短路径
    nodes.forEach(source => {
      nodes.forEach(target => {
        if (source.id === target.id) return;
        
        // BFS找所有最短路径
        const distances = calculateDistances(source.id);
        const targetDist = distances.get(target.id);
        if (targetDist === undefined) return;

        // 简化：只计算经过每个节点的路径
        nodes.forEach(via => {
          if (via.id === source.id || via.id === target.id) return;
          const d1 = distances.get(via.id);
          const d2 = calculateDistances(via.id).get(target.id);
          if (d1 !== undefined && d2 !== undefined && d1 + d2 === targetDist) {
            betweenness.set(via.id, (betweenness.get(via.id) || 0) + 1);
          }
        });
      });
    });

    // 归一化
    const n = nodes.length;
    const normalized = new Map<number, number>();
    betweenness.forEach((value, id) => {
      normalized.set(id, value / ((n - 1) * (n - 2)));
    });

    return normalized;
  }, []);

  // 计算紧密中心性
  const closenessCentrality = useMemo(() => {
    const closeness = new Map<number, number>();
    
    nodes.forEach(node => {
      const distances = calculateDistances(node.id);
      const sum = Array.from(distances.values()).reduce((a, b) => a + b, 0);
      const k = distances.size;
      if (sum > 0) {
        closeness.set(node.id, (k - 1) / sum);
      } else {
        closeness.set(node.id, 0);
      }
    });

    return closeness;
  }, []);

  const getCurrentCentrality = () => {
    switch (selectedCentrality) {
      case 'degree': return degreeCentrality;
      case 'betweenness': return betweennessCentrality;
      case 'closeness': return closenessCentrality;
    }
  };

  const centrality = getCurrentCentrality();
  const maxValue = Math.max(...Array.from(centrality.values()));
  const minValue = Math.min(...Array.from(centrality.values()));

  const getNodeColor = (nodeId: number) => {
    const value = centrality.get(nodeId) || 0;
    const normalized = (value - minValue) / (maxValue - minValue || 1);
    // viridis色阶近似
    if (normalized > 0.75) return '#fde724';
    if (normalized > 0.5) return '#5ec962';
    if (normalized > 0.25) return '#3b528b';
    return '#440154';
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          中心性度量对比
        </h3>
        <p className="text-indigo-100 text-sm">
          三种中心性指标的可视化对比
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          {(['degree', 'betweenness', 'closeness'] as CentralityType[]).map(type => (
            <motion.button
              key={type}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCentrality(type)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedCentrality === type
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {type === 'degree' && '度中心性'}
              {type === 'betweenness' && '介数中心性'}
              {type === 'closeness' && '紧密中心性'}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <svg width="100%" height="400" viewBox="0 0 600 400" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map((edge, idx) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;
                return (
                  <line
                    key={idx}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="#cbd5e1"
                    strokeWidth={2}
                  />
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={20}
                    fill={getNodeColor(node.id)}
                    stroke="white"
                    strokeWidth={2}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    className="text-sm font-bold fill-white"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-4 p-4 bg-gradient-to-r from-purple-900 via-indigo-800 to-blue-600 rounded-lg">
              <div className="text-white text-xs font-semibold mb-2">色阶：低 → 高</div>
              <div className="h-4 rounded" style={{
                background: 'linear-gradient(to right, #440154, #3b528b, #5ec962, #fde724)'
              }}></div>
            </div>
          </div>

          <div className="space-y-4">
            {selectedCentrality === 'degree' && (
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
                <h4 className="font-bold text-blue-800 mb-4">度中心性 (Degree)</h4>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-blue-700 mb-2">定义</div>
                    <div className="text-xs space-y-1">
                      <div>节点的<strong>度数</strong>衡量其中心性</div>
                      <div>归一化公式: deg(a) / (n-1)</div>
                      <div>度数越高，节点越重要</div>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-green-700 mb-2">适用场景</div>
                    <div className="text-xs space-y-1">
                      <div>• 社交网络：朋友最多的人</div>
                      <div>• 交通网络：连接最多的枢纽</div>
                      <div>• 直观易懂，计算简单</div>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-purple-700 mb-2">NetworkX</div>
                    <div className="text-xs font-mono">
                      nx.degree_centrality(G)
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedCentrality === 'betweenness' && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <h4 className="font-bold text-green-800 mb-4">介数中心性 (Betweenness)</h4>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-green-700 mb-2">定义</div>
                    <div className="text-xs space-y-1">
                      <div>节点在<strong>最短路径</strong>上的出现次数</div>
                      <div>衡量节点作为"桥梁"的程度</div>
                      <div>控制信息流的能力</div>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-blue-700 mb-2">适用场景</div>
                    <div className="text-xs space-y-1">
                      <div>• 识别瓶颈节点</div>
                      <div>• 信息传播控制点</div>
                      <div>• 网络流量分析</div>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-purple-700 mb-2">NetworkX</div>
                    <div className="text-xs font-mono">
                      nx.betweenness_centrality(G)
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedCentrality === 'closeness' && (
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
                <h4 className="font-bold text-orange-800 mb-4">紧密中心性 (Closeness)</h4>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-orange-700 mb-2">定义</div>
                    <div className="text-xs space-y-1">
                      <div><strong>平均最短距离</strong>的倒数</div>
                      <div>公式: (k-1) / Σd(a,v)</div>
                      <div>距离所有节点平均越近越中心</div>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-blue-700 mb-2">适用场景</div>
                    <div className="text-xs space-y-1">
                      <div>• 快速传播信息的节点</div>
                      <div>• 物流配送中心</div>
                      <div>• 影响力评估</div>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-purple-700 mb-2">NetworkX</div>
                    <div className="text-xs font-mono">
                      nx.closeness_centrality(G)
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border border-slate-200">
              <h4 className="font-bold text-slate-800 mb-4">节点排名 (Top 5)</h4>
              <div className="space-y-2 text-sm">
                {Array.from(centrality.entries())
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 5)
                  .map(([id, value], idx) => (
                    <div key={id} className="flex items-center justify-between p-2 bg-white rounded border">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-500">#{idx + 1}</span>
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: getNodeColor(id) }}
                        />
                        <span className="font-semibold">节点 {nodes.find(n => n.id === id)?.label}</span>
                      </div>
                      <span className="font-mono text-slate-600">
                        {value.toFixed(3)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
