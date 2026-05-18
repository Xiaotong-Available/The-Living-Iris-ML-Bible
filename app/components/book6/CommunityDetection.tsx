'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
  community?: number;
}

interface Edge {
  from: number;
  to: number;
}

export default function CommunityDetection() {
  const [showCommunities, setShowCommunities] = useState(true);

  // 空手道俱乐部图的节点和边
  const rawNodes: Omit<Node, 'community'>[] = [
    // 社区 0 (Mr. Hi's faction)
    { id: 0, x: 200, y: 200, label: '0' },
    { id: 1, x: 300, y: 150, label: '1' },
    { id: 2, x: 350, y: 200, label: '2' },
    { id: 3, x: 400, y: 180, label: '3' },
    { id: 4, x: 250, y: 250, label: '4' },
    { id: 5, x: 200, y: 150, label: '5' },
    { id: 6, x: 250, y: 100, label: '6' },
    { id: 7, x: 350, y: 120, label: '7' },
    { id: 8, x: 150, y: 250, label: '8' },
    { id: 10, x: 220, y: 300, label: '10' },
    { id: 11, x: 300, y: 320, label: '11' },
    { id: 12, x: 180, y: 180, label: '12' },
    { id: 13, x: 420, y: 250, label: '13' },
    { id: 17, x: 380, y: 300, label: '17' },
    { id: 19, x: 250, y: 320, label: '19' },
    { id: 21, x: 200, y: 350, label: '21' },
    // 社区 1 (Officer's faction)
    { id: 9, x: 500, y: 200, label: '9' },
    { id: 14, x: 450, y: 280, label: '14' },
    { id: 15, x: 520, y: 250, label: '15' },
    { id: 16, x: 480, y: 180, label: '16' },
    { id: 18, x: 550, y: 220, label: '18' },
    { id: 20, x: 500, y: 300, label: '20' },
    { id: 22, x: 550, y: 280, label: '22' },
    { id: 23, x: 600, y: 240, label: '23' },
    { id: 24, x: 420, y: 350, label: '24' },
    { id: 25, x: 480, y: 320, label: '25' },
    { id: 26, x: 530, y: 320, label: '26' },
    { id: 27, x: 580, y: 300, label: '27' },
    { id: 28, x: 450, y: 350, label: '28' },
    { id: 29, x: 520, y: 350, label: '29' },
    { id: 30, x: 480, y: 380, label: '30' },
    { id: 31, x: 550, y: 350, label: '31' },
    { id: 32, x: 400, y: 300, label: '32' },
    { id: 33, x: 300, y: 280, label: '33' },
  ];

  // 社区分配（基于真实空手道俱乐部数据）
  const communityAssignment = new Map<number, number>([
    [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0],
    [8, 0], [10, 0], [11, 0], [12, 0], [13, 0], [17, 0], [19, 0], [21, 0],
    [9, 1], [14, 1], [15, 1], [16, 1], [18, 1], [20, 1], [22, 1], [23, 1],
    [24, 1], [25, 1], [26, 1], [27, 1], [28, 1], [29, 1], [30, 1], [31, 1],
    [32, 1], [33, 0],
  ]);

  const nodes: Node[] = rawNodes.map(node => ({
    ...node,
    community: communityAssignment.get(node.id) || 0,
  }));

  const edges: Edge[] = [
    { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 0, to: 4 },
    { from: 0, to: 5 }, { from: 0, to: 6 }, { from: 0, to: 7 }, { from: 0, to: 8 },
    { from: 0, to: 10 }, { from: 0, to: 11 }, { from: 0, to: 12 }, { from: 0, to: 13 },
    { from: 0, to: 17 }, { from: 0, to: 19 }, { from: 0, to: 21 }, { from: 0, to: 31 },
    { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 1, to: 7 }, { from: 1, to: 13 },
    { from: 1, to: 17 }, { from: 1, to: 19 }, { from: 1, to: 21 },
    { from: 2, to: 3 }, { from: 2, to: 7 }, { from: 2, to: 8 }, { from: 2, to: 9 },
    { from: 2, to: 13 }, { from: 2, to: 27 }, { from: 2, to: 28 }, { from: 2, to: 32 },
    { from: 3, to: 7 }, { from: 3, to: 12 }, { from: 3, to: 13 },
    { from: 4, to: 6 }, { from: 4, to: 10 },
    { from: 5, to: 6 }, { from: 5, to: 10 }, { from: 5, to: 16 },
    { from: 6, to: 16 },
    { from: 8, to: 30 }, { from: 8, to: 32 }, { from: 8, to: 33 },
    { from: 9, to: 33 },
    { from: 13, to: 33 },
    { from: 14, to: 32 }, { from: 14, to: 33 },
    { from: 15, to: 32 }, { from: 15, to: 33 },
    { from: 18, to: 32 }, { from: 18, to: 33 },
    { from: 19, to: 33 },
    { from: 20, to: 32 }, { from: 20, to: 33 },
    { from: 22, to: 32 }, { from: 22, to: 33 },
    { from: 23, to: 25 }, { from: 23, to: 27 }, { from: 23, to: 29 }, { from: 23, to: 32 }, { from: 23, to: 33 },
    { from: 24, to: 25 }, { from: 24, to: 27 }, { from: 24, to: 31 },
    { from: 25, to: 31 },
    { from: 26, to: 29 }, { from: 26, to: 33 },
    { from: 27, to: 33 },
    { from: 28, to: 31 }, { from: 28, to: 33 },
    { from: 29, to: 32 }, { from: 29, to: 33 },
    { from: 30, to: 32 }, { from: 30, to: 33 },
    { from: 31, to: 32 }, { from: 31, to: 33 },
    { from: 32, to: 33 },
  ];

  const communityColors = ['#3b82f6', '#f59e0b'];
  const getCommunityStats = () => {
    const stats = new Map<number, number>();
    nodes.forEach(node => {
      const comm = node.community!;
      stats.set(comm, (stats.get(comm) || 0) + 1);
    });
    return stats;
  };

  const stats = getCommunityStats();

  // 计算模块度（简化版）
  const calculateModularity = () => {
    const m = edges.length;
    let Q = 0;
    
    edges.forEach(edge => {
      const node1 = nodes.find(n => n.id === edge.from)!;
      const node2 = nodes.find(n => n.id === edge.to)!;
      
      if (node1.community === node2.community) {
        Q += 1;
      }
    });
    
    return (Q / m).toFixed(3);
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-pink-200 overflow-hidden">
      <div className="bg-gradient-to-r from-pink-500 to-rose-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          社区检测
        </h3>
        <p className="text-pink-100 text-sm">
          空手道俱乐部的社群划分
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            基于图结构的社区发现
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCommunities(!showCommunities)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              showCommunities
                ? 'bg-pink-500 text-white'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {showCommunities ? '隐藏社区' : '显示社区'}
          </motion.button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <svg width="100%" height="500" viewBox="0 0 700 500" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map((edge, idx) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;
                const isCrossCommunity = showCommunities && fromNode.community !== toNode.community;
                return (
                  <line
                    key={idx}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={isCrossCommunity ? '#ef4444' : '#cbd5e1'}
                    strokeWidth={isCrossCommunity ? 2 : 1}
                    opacity={isCrossCommunity ? 0.8 : 0.4}
                  />
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={12}
                    fill={showCommunities ? communityColors[node.community!] : '#64748b'}
                    stroke="white"
                    strokeWidth={2}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    className="text-xs font-bold fill-white pointer-events-none"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-4 flex gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                <span>社区 0 (Mr. Hi)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                <span>社区 1 (Officer)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-red-500"></div>
                <span>跨社区边</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border border-pink-200">
              <h4 className="font-bold text-pink-800 mb-4">社区统计</h4>
              
              <div className="space-y-3 text-sm">
                {Array.from(stats.entries()).map(([commId, count]) => (
                  <div key={commId} className="p-3 bg-white rounded border">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: communityColors[commId] }}
                        />
                        <span className="font-semibold">社区 {commId}</span>
                      </div>
                      <span className="text-lg font-bold text-slate-700">{count} 节点</span>
                    </div>
                    <div className="text-xs text-slate-600">
                      {commId === 0 ? 'Mr. Hi派系' : 'Officer派系'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">算法信息</h4>
              
              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">Girvan-Newman算法</div>
                  <div className="text-xs space-y-1">
                    <div>1. 计算所有边的介数中心性</div>
                    <div>2. 移除介数最高的边</div>
                    <div>3. 重复直到形成社区结构</div>
                    <div>4. 基于边介数的层次聚类</div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">模块度 (Modularity)</div>
                  <div className="text-xs space-y-1">
                    <div>衡量社区划分质量的指标</div>
                    <div className="font-mono text-lg text-center py-2">
                      Q ≈ {calculateModularity()}
                    </div>
                    <div>Q越大，社区结构越明显</div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">NetworkX</div>
                  <div className="text-xs font-mono space-y-1">
                    <div>nx.community.girvan_newman(G)</div>
                    <div>nx.community.modularity(G, communities)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
              <h4 className="font-bold text-yellow-800 mb-4">应用场景</h4>
              
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>社交网络：</strong>识别社群、兴趣小组</div>
                <div>• <strong>生物网络：</strong>蛋白质功能模块</div>
                <div>• <strong>网络安全：</strong>检测僵尸网络</div>
                <div>• <strong>推荐系统：</strong>用户分组</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-4 border border-rose-200">
              <div className="text-sm text-rose-800">
                <strong>历史背景：</strong>
                空手道俱乐部数据来自1970年代Wayne Zachary的研究，
                记录了一个空手道俱乐部因教练和管理员矛盾而分裂成两个派系的过程。
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
