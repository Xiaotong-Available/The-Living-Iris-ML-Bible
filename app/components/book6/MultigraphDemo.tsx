'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Edge {
  from: string;
  to: string;
  id: number;
}

export default function MultigraphDemo() {
  const [edges, setEdges] = useState<Edge[]>([
    { from: 'a', to: 'b', id: 1 },
    { from: 'a', to: 'b', id: 2 },
    { from: 'a', to: 'c', id: 3 },
    { from: 'a', to: 'c', id: 4 },
    { from: 'a', to: 'd', id: 5 },
    { from: 'b', to: 'd', id: 6 },
    { from: 'c', to: 'd', id: 7 }
  ]);

  const [showGuide, setShowGuide] = useState(false);

  const nodes = [
    { id: 'a', x: 120, y: 200 },
    { id: 'b', x: 280, y: 100 },
    { id: 'c', x: 340, y: 280 },
    { id: 'd', x: 220, y: 340 }
  ];

  const addParallelEdge = (from: string, to: string) => {
    const newId = Math.max(...edges.map(e => e.id), 0) + 1;
    setEdges([...edges, { from, to, id: newId }]);
  };

  const removeEdge = (id: number) => {
    setEdges(edges.filter(e => e.id !== id));
  };

  const getParallelEdges = (from: string, to: string) => {
    return edges.filter(
      e => (e.from === from && e.to === to) || (e.from === to && e.to === from)
    );
  };

  const getEdgeCount = (from: string, to: string) => {
    return getParallelEdges(from, to).length;
  };

  const getNodeDegree = (nodeId: string) => {
    return edges.filter(e => e.from === nodeId || e.to === nodeId).length;
  };

  const renderParallelEdge = (edge: Edge, index: number, total: number) => {
    const fromNode = nodes.find(n => n.id === edge.from)!;
    const toNode = nodes.find(n => n.id === edge.to)!;

    if (total === 1) {
      return (
        <motion.line
          key={edge.id}
          x1={fromNode.x}
          y1={fromNode.y}
          x2={toNode.x}
          y2={toNode.y}
          stroke="#3b82f6"
          strokeWidth={2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          exit={{ pathLength: 0 }}
          transition={{ duration: 0.5 }}
        />
      );
    }

    const midX = (fromNode.x + toNode.x) / 2;
    const midY = (fromNode.y + toNode.y) / 2;
    
    const dx = toNode.x - fromNode.x;
    const dy = toNode.y - fromNode.y;
    const perpX = -dy;
    const perpY = dx;
    const length = Math.sqrt(perpX * perpX + perpY * perpY);
    const normX = perpX / length;
    const normY = perpY / length;

    const offset = (index - (total - 1) / 2) * 25;
    const ctrlX = midX + normX * offset;
    const ctrlY = midY + normY * offset;

    const pathData = `M ${fromNode.x} ${fromNode.y} Q ${ctrlX} ${ctrlY} ${toNode.x} ${toNode.y}`;

    return (
      <motion.path
        key={edge.id}
        d={pathData}
        fill="none"
        stroke="#3b82f6"
        strokeWidth={2}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        exit={{ pathLength: 0, opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          多图：允许平行边的图
        </h3>
        <p className="text-orange-100 text-sm">
          两节点间可以有多条边
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            点击边对按钮添加平行边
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
              className="mb-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  🔀
                </motion.span>
                <div>
                  <h4 className="font-bold text-orange-800 mb-2">多图与平行边</h4>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• <strong>简单图：</strong>任意两节点间最多1条边，无自环</li>
                    <li>• <strong>多图：</strong>允许平行边（重边），同一对节点间可有多条边</li>
                    <li>• <strong>应用：</strong>七桥问题、多条交通路线、网络流</li>
                    <li>• <strong>度数：</strong>每条平行边都计入度数</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">多图可视化</h4>
            <svg width="400" height="400" className="mx-auto">
              <AnimatePresence>
                {edges.map((edge) => {
                  const parallelEdges = getParallelEdges(edge.from, edge.to);
                  const index = parallelEdges.findIndex(e => e.id === edge.id);
                  return renderParallelEdge(edge, index, parallelEdges.length);
                })}
              </AnimatePresence>

              {nodes.map((node) => {
                const degree = getNodeDegree(node.id);
                return (
                  <g key={node.id}>
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={35}
                      fill="#e0f2fe"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      className="text-lg font-bold fill-blue-700"
                    >
                      {node.id}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 55}
                      textAnchor="middle"
                      className="text-xs font-semibold fill-slate-600"
                    >
                      度: {degree}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">边的管理</h4>

            <div className="space-y-3">
              {[
                { from: 'a', to: 'b', label: 'a-b' },
                { from: 'a', to: 'c', label: 'a-c' },
                { from: 'a', to: 'd', label: 'a-d' },
                { from: 'b', to: 'd', label: 'b-d' },
                { from: 'c', to: 'd', label: 'c-d' }
              ].map(pair => {
                const count = getEdgeCount(pair.from, pair.to);
                const edgesList = getParallelEdges(pair.from, pair.to);

                return (
                  <div key={pair.label} className="bg-white rounded-lg p-3 border border-purple-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-purple-700">{pair.label}</span>
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => addParallelEdge(pair.from, pair.to)}
                          className="px-2 py-1 bg-green-500 text-white rounded text-xs font-bold"
                        >
                          +
                        </motion.button>
                        {count > 0 && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeEdge(edgesList[edgesList.length - 1].id)}
                            className="px-2 py-1 bg-red-500 text-white rounded text-xs font-bold"
                          >
                            -
                          </motion.button>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <motion.div
                          className="bg-purple-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(count * 20, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-purple-700 w-8">{count}条</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 bg-white rounded-lg p-4 border-2 border-orange-400">
              <div className="text-sm font-semibold text-orange-700 mb-2">图的统计</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">总边数：</span>
                  <span className="font-bold text-orange-700">{edges.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">平行边对数：</span>
                  <span className="font-bold text-orange-700">
                    {[
                      ['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'd'], ['c', 'd']
                    ].filter(([from, to]) => getEdgeCount(from, to) > 1).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📊 简单图 vs 多图</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-blue-200">
                <div className="font-semibold text-blue-700 mb-2">简单图（Simple Graph）：</div>
                <div>• 任意两节点间最多1条边</div>
                <div>• 不允许自环</div>
                <div>• 最大边数：n(n-1)/2</div>
              </div>

              <div className="bg-white rounded p-3 border border-orange-200">
                <div className="font-semibold text-orange-700 mb-2">多图（Multigraph）：</div>
                <div>• 允许平行边（重边）</div>
                <div>• 可以有自环</div>
                <div>• 边数无上限</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🌉 七桥问题</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>七桥问题是多图的经典例子：</div>
              <div className="bg-white rounded p-3 border border-green-200">
                <div>• 4个陆地区域 = 4个节点</div>
                <div>• 7座桥 = 7条边</div>
                <div>• 某些区域间有多座桥 = 平行边</div>
                <div className="mt-2 pt-2 border-t border-green-200">
                  <strong>欧拉路径问题：</strong>
                  <div className="ml-2 mt-1">
                    - 一笔画遍历所有边
                    - 每条边恰好经过一次
                    - 平行边视为不同的边
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">互动提示</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>添加平行边：</strong>点击 + 按钮，观察曲线如何展开</div>
                <div>• <strong>移除边：</strong>点击 - 按钮，最后一条边会消失</div>
                <div>• <strong>度数变化：</strong>平行边的每一条都计入节点度数</div>
                <div>• <strong>应用场景：</strong>多条公交线路、并行网络连接、重复关系</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
