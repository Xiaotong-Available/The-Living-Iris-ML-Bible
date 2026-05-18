'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WeightedEdge {
  from: string;
  to: string;
  weight: number;
}

export default function WeightedGraphVisualizer() {
  const [edges, setEdges] = useState<WeightedEdge[]>([
    { from: 'a', to: 'b', weight: 10 },
    { from: 'b', to: 'c', weight: 20 },
    { from: 'b', to: 'd', weight: 30 },
    { from: 'c', to: 'd', weight: 40 },
    { from: 'c', to: 'a', weight: 50 }
  ]);

  const [showGuide, setShowGuide] = useState(false);
  const [showWeights, setShowWeights] = useState(true);
  const [colorMode, setColorMode] = useState<'weight' | 'uniform'>('weight');

  const nodes = [
    { id: 'a', x: 200, y: 100 },
    { id: 'b', x: 100, y: 250 },
    { id: 'c', x: 300, y: 250 },
    { id: 'd', x: 200, y: 400 }
  ];

  const updateWeight = (from: string, to: string, newWeight: number) => {
    setEdges(edges.map(e =>
      (e.from === from && e.to === to) || (e.from === to && e.to === from)
        ? { ...e, weight: newWeight }
        : e
    ));
  };

  const minWeight = Math.min(...edges.map(e => e.weight));
  const maxWeight = Math.max(...edges.map(e => e.weight));

  const getEdgeColor = (weight: number) => {
    const normalized = (weight - minWeight) / (maxWeight - minWeight);
    const hue = 240 - normalized * 60; // 从蓝色(240)到红色(180)到黄色(60)
    return `hsl(${hue}, 80%, 50%)`;
  };

  const getEdgeWidth = (weight: number) => {
    const normalized = (weight - minWeight) / (maxWeight - minWeight);
    return 2 + normalized * 6; // 2-8像素
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-pink-200 overflow-hidden">
      <div className="bg-gradient-to-r from-pink-500 to-rose-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          有权图：边带权重的图
        </h3>
        <p className="text-pink-100 text-sm">
          用边的权重表示距离、成本、时间等
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center flex-wrap gap-3">
          <div className="flex gap-3 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowWeights(!showWeights)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                showWeights
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {showWeights ? '✓' : '✗'} 显示权重
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setColorMode(prev => prev === 'weight' ? 'uniform' : 'weight')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                colorMode === 'weight'
                  ? 'bg-gradient-to-r from-blue-500 to-yellow-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {colorMode === 'weight' ? '🎨 按权重着色' : '⚪ 统一颜色'}
            </motion.button>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowGuide(!showGuide)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            <span>💡</span>
            {showGuide ? '隐藏' : '引导'}
          </motion.button>
        </div>

        <AnimatePresence>
          {showGuide && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-5 border-2 border-pink-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  ⚖️
                </motion.span>
                <div>
                  <h4 className="font-bold text-pink-800 mb-2">有权图的应用</h4>
                  <ul className="text-sm text-pink-700 space-y-1">
                    <li>• <strong>交通网络：</strong>权重表示距离、时间或费用</li>
                    <li>• <strong>社交网络：</strong>权重表示关系强度或互动频率</li>
                    <li>• <strong>通信网络：</strong>权重表示带宽或延迟</li>
                    <li>• <strong>最短路径：</strong>Dijkstra算法、Floyd-Warshall算法</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">有权图可视化</h4>
            <svg width="400" height="500" className="mx-auto">
              <AnimatePresence>
                {edges.map((edge, idx) => {
                  const fromNode = nodes.find(n => n.id === edge.from)!;
                  const toNode = nodes.find(n => n.id === edge.to)!;
                  
                  const midX = (fromNode.x + toNode.x) / 2;
                  const midY = (fromNode.y + toNode.y) / 2;

                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <motion.line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke={colorMode === 'weight' ? getEdgeColor(edge.weight) : '#3b82f6'}
                        strokeWidth={colorMode === 'weight' ? getEdgeWidth(edge.weight) : 3}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.8 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                      />
                      
                      {showWeights && (
                        <motion.g
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          transition={{ delay: 0.3 + idx * 0.1 }}
                        >
                          <rect
                            x={midX - 15}
                            y={midY - 12}
                            width={30}
                            height={24}
                            fill="white"
                            stroke={colorMode === 'weight' ? getEdgeColor(edge.weight) : '#3b82f6'}
                            strokeWidth={2}
                            rx={4}
                          />
                          <text
                            x={midX}
                            y={midY + 5}
                            textAnchor="middle"
                            className="text-sm font-bold"
                            fill={colorMode === 'weight' ? getEdgeColor(edge.weight) : '#1e40af'}
                          >
                            {edge.weight}
                          </text>
                        </motion.g>
                      )}
                    </g>
                  );
                })}
              </AnimatePresence>

              {nodes.map((node, idx) => (
                <motion.g
                  key={node.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.1, type: 'spring' }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={30}
                    fill="#fecaca"
                    stroke="#dc2626"
                    strokeWidth={3}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    className="text-lg font-bold fill-red-700"
                  >
                    {node.id}
                  </text>
                </motion.g>
              ))}
            </svg>

            {colorMode === 'weight' && (
              <div className="mt-4 bg-white rounded-lg p-3 border border-slate-200">
                <div className="text-xs font-semibold text-slate-700 mb-2 text-center">权重颜色映射</div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-600">低</span>
                  <div className="flex-1 h-4 rounded" style={{
                    background: 'linear-gradient(to right, hsl(240, 80%, 50%), hsl(180, 80%, 50%), hsl(60, 80%, 50%))'
                  }}></div>
                  <span className="text-xs text-slate-600">高</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>{minWeight}</span>
                  <span>{maxWeight}</span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">权重调整</h4>

            <div className="space-y-4">
              {edges.map((edge) => (
                <div key={`${edge.from}-${edge.to}`} className="bg-white rounded-lg p-4 border border-purple-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-purple-700">
                      边 {edge.from}{edge.to}
                    </span>
                    <span className="text-2xl font-bold text-purple-600">
                      {edge.weight}
                    </span>
                  </div>
                  
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={edge.weight}
                    onChange={(e) => updateWeight(edge.from, edge.to, parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      accentColor: colorMode === 'weight' ? getEdgeColor(edge.weight) : '#8b5cf6'
                    }}
                  />
                  
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>5</span>
                    <span>100</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-white rounded-lg p-4 border-2 border-pink-400">
              <div className="text-sm font-semibold text-pink-700 mb-2">图的统计</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">总权重：</span>
                  <span className="font-bold text-pink-700">
                    {edges.reduce((sum, e) => sum + e.weight, 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">平均权重：</span>
                  <span className="font-bold text-pink-700">
                    {(edges.reduce((sum, e) => sum + e.weight, 0) / edges.length).toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">最小权重：</span>
                  <span className="font-bold text-pink-700">{minWeight}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">最大权重：</span>
                  <span className="font-bold text-pink-700">{maxWeight}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 有权图定义</h4>
            <div className="text-xs text-slate-700 space-y-3">
              <div>
                有权图 G = (V, E, w)，其中：
              </div>
              <div className="bg-white rounded p-3 border border-blue-200 space-y-1">
                <div>• V：节点集合</div>
                <div>• E：边集合</div>
                <div>• w: E → ℝ：权重函数</div>
              </div>

              <div className="mt-3">
                每条边 e ∈ E 都有一个权重 w(e)，表示：
              </div>
              <div className="space-y-1 ml-2">
                <div>- 距离（地理/网络）</div>
                <div>- 成本（金钱/时间）</div>
                <div>- 容量（流量/带宽）</div>
                <div>- 强度（关系/相似度）</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 经典算法</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-green-200">
                <div className="font-semibold text-green-700 mb-1">最短路径：</div>
                <div>• Dijkstra：单源最短路径</div>
                <div>• Floyd-Warshall：所有节点对</div>
                <div>• Bellman-Ford：允许负权重</div>
              </div>

              <div className="bg-white rounded p-3 border border-emerald-200">
                <div className="font-semibold text-emerald-700 mb-1">最小生成树：</div>
                <div>• Kruskal：边按权重排序</div>
                <div>• Prim：从任意节点开始</div>
              </div>

              <div className="bg-white rounded p-3 border border-teal-200">
                <div className="font-semibold text-teal-700 mb-1">网络流：</div>
                <div>• Ford-Fulkerson：最大流</div>
                <div>• 最小费用最大流</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🏆 实际应用</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>导航系统：</strong>计算最短路径（Google Maps）</div>
              <div>• <strong>社交推荐：</strong>基于关系强度推荐好友</div>
              <div>• <strong>物流优化：</strong>最小化运输成本</div>
              <div>• <strong>通信网络：</strong>优化数据传输路径</div>
              <div>• <strong>项目管理：</strong>关键路径法（CPM）</div>
              <div>• <strong>金融：</strong>投资组合优化</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🔬 NetworkX 操作</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-purple-200 font-mono text-xs">
                G.add_edge('a', 'b', weight=10)
              </div>
              <div className="text-slate-500">添加带权重的边</div>

              <div className="bg-white rounded p-2 border border-purple-200 font-mono text-xs">
                G['a']['b']['weight']
              </div>
              <div className="text-slate-500">获取边的权重</div>

              <div className="bg-white rounded p-2 border border-purple-200 font-mono text-xs">
                nx.get_edge_attributes(G, 'weight')
              </div>
              <div className="text-slate-500">获取所有边的权重字典</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">互动提示</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>调整权重：</strong>拖动滑块改变边的权重，观察颜色和粗细变化</div>
                <div>• <strong>切换显示：</strong>打开/关闭权重标签，切换颜色模式</div>
                <div>• <strong>可视化编码：</strong>权重越大，颜色越暖（黄→红），线条越粗</div>
                <div>• <strong>应用思考：</strong>想象这是交通网络，权重表示通行时间</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
