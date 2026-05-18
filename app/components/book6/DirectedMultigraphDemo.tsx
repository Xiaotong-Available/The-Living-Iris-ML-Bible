'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DirectedEdge {
  from: string;
  to: string;
  id: number;
}

export default function DirectedMultigraphDemo() {
  const [edges, setEdges] = useState<DirectedEdge[]>([
    { from: 'b', to: 'a', id: 1 },
    { from: 'a', to: 'b', id: 2 },
    { from: 'c', to: 'b', id: 3 },
    { from: 'b', to: 'd', id: 4 },
    { from: 'd', to: 'c', id: 5 },
    { from: 'a', to: 'c', id: 6 },
    { from: 'c', to: 'a', id: 7 }
  ]);

  const [showGuide, setShowGuide] = useState(false);

  const nodes = [
    { id: 'a', x: 100, y: 300 },
    { id: 'b', x: 100, y: 100 },
    { id: 'c', x: 300, y: 100 },
    { id: 'd', x: 300, y: 300 }
  ];

  const addParallelEdge = (from: string, to: string) => {
    const newId = Math.max(...edges.map(e => e.id), 0) + 1;
    setEdges([...edges, { from, to, id: newId }]);
  };

  const removeEdge = (id: number) => {
    setEdges(edges.filter(e => e.id !== id));
  };

  const getParallelEdges = (from: string, to: string) => {
    return edges.filter(e => e.from === from && e.to === to);
  };

  const renderDirectedEdge = (edge: DirectedEdge, index: number, total: number) => {
    const fromNode = nodes.find(n => n.id === edge.from)!;
    const toNode = nodes.find(n => n.id === edge.to)!;

    const dx = toNode.x - fromNode.x;
    const dy = toNode.y - fromNode.y;
    const angle = Math.atan2(dy, dx);
    const arrowSize = 12;
    const nodeRadius = 30;

    if (total === 1) {
      const startX = fromNode.x + Math.cos(angle) * nodeRadius;
      const startY = fromNode.y + Math.sin(angle) * nodeRadius;
      const endX = toNode.x - Math.cos(angle) * nodeRadius;
      const endY = toNode.y - Math.sin(angle) * nodeRadius;

      const arrowPoints = `
        ${endX},${endY}
        ${endX - arrowSize * Math.cos(angle - Math.PI / 6)},${endY - arrowSize * Math.sin(angle - Math.PI / 6)}
        ${endX - arrowSize * Math.cos(angle + Math.PI / 6)},${endY - arrowSize * Math.sin(angle + Math.PI / 6)}
      `;

      return (
        <g key={edge.id}>
          <motion.line
            x1={startX}
            y1={startY}
            x2={endX}
            y2={endY}
            stroke="#3b82f6"
            strokeWidth={2}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            exit={{ pathLength: 0 }}
            transition={{ duration: 0.5 }}
          />
          <polygon points={arrowPoints} fill="#3b82f6" />
        </g>
      );
    }

    const midX = (fromNode.x + toNode.x) / 2;
    const midY = (fromNode.y + toNode.y) / 2;
    
    const perpX = -dy;
    const perpY = dx;
    const length = Math.sqrt(perpX * perpX + perpY * perpY);
    const normX = perpX / length;
    const normY = perpY / length;

    const offset = (index - (total - 1) / 2) * 20;
    const ctrlX = midX + normX * offset;
    const ctrlY = midY + normY * offset;

    const pathData = `M ${fromNode.x} ${fromNode.y} Q ${ctrlX} ${ctrlY} ${toNode.x} ${toNode.y}`;
    
    const pathLength = Math.sqrt(dx * dx + dy * dy);
    const t = 1 - nodeRadius / pathLength;
    const endX = (1 - t) * (1 - t) * fromNode.x + 2 * (1 - t) * t * ctrlX + t * t * toNode.x;
    const endY = (1 - t) * (1 - t) * fromNode.y + 2 * (1 - t) * t * ctrlY + t * t * toNode.y;
    
    const tdx = 2 * (1 - t) * (ctrlX - fromNode.x) + 2 * t * (toNode.x - ctrlX);
    const tdy = 2 * (1 - t) * (ctrlY - fromNode.y) + 2 * t * (toNode.y - ctrlY);
    const tangentAngle = Math.atan2(tdy, tdx);

    const arrowPoints = `
      ${endX},${endY}
      ${endX - arrowSize * Math.cos(tangentAngle - Math.PI / 6)},${endY - arrowSize * Math.sin(tangentAngle - Math.PI / 6)}
      ${endX - arrowSize * Math.cos(tangentAngle + Math.PI / 6)},${endY - arrowSize * Math.sin(tangentAngle + Math.PI / 6)}
    `;

    return (
      <g key={edge.id}>
        <motion.path
          d={pathData}
          fill="none"
          stroke="#3b82f6"
          strokeWidth={2}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          exit={{ pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
        <motion.polygon
          points={arrowPoints}
          fill="#3b82f6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      </g>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          有向多图：允许平行有向边
        </h3>
        <p className="text-orange-100 text-sm">
          同一对节点间可以有多条有向边
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            点击按钮添加平行有向边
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
                  animate={{ rotate: [0, 180, 360] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🔀
                </motion.span>
                <div>
                  <h4 className="font-bold text-orange-800 mb-2">有向多图特征</h4>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• <strong>平行有向边：</strong>a→b 和 a→b 可以同时存在</li>
                    <li>• <strong>双向边：</strong>a→b 和 b→a 是不同的边</li>
                    <li>• <strong>NetworkX：</strong>使用 MultiDiGraph() 创建</li>
                    <li>• <strong>应用：</strong>多条交通路线、多次交互</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">有向多图可视化</h4>
            <svg width="400" height="400" className="mx-auto">
              <AnimatePresence>
                {edges.map((edge) => {
                  const parallelEdges = getParallelEdges(edge.from, edge.to);
                  const index = parallelEdges.findIndex(e => e.id === edge.id);
                  return renderDirectedEdge(edge, index, parallelEdges.length);
                })}
              </AnimatePresence>

              {nodes.map((node) => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={30}
                    fill="#e0f2fe"
                    stroke="#3b82f6"
                    strokeWidth={3}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    className="text-lg font-bold fill-blue-700"
                  >
                    {node.id}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">边的管理</h4>

            <div className="space-y-3">
              {[
                { from: 'a', to: 'b', label: 'a → b' },
                { from: 'b', to: 'a', label: 'b → a' },
                { from: 'a', to: 'c', label: 'a → c' },
                { from: 'c', to: 'a', label: 'c → a' },
                { from: 'b', to: 'd', label: 'b → d' },
                { from: 'd', to: 'c', label: 'd → c' },
                { from: 'c', to: 'b', label: 'c → b' }
              ].map(pair => {
                const edgeList = getParallelEdges(pair.from, pair.to);
                const count = edgeList.length;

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
                            onClick={() => removeEdge(edgeList[edgeList.length - 1].id)}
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
                          animate={{ width: `${Math.min(count * 25, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-purple-700 w-8">{count}条</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 bg-white rounded-lg p-4 border-2 border-orange-400">
              <div className="text-sm font-semibold text-orange-700 mb-2">总统计</div>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-600">总边数：</span>
                  <span className="font-bold text-orange-700">{edges.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🔄 有向 vs 无向多图</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-blue-200">
                <div className="font-semibold text-blue-700 mb-2">无向多图（MultiGraph）：</div>
                <div>• (a,b) 和 (b,a) 是同一条边</div>
                <div>• 平行边：同一对节点的多条边</div>
              </div>

              <div className="bg-white rounded p-3 border border-cyan-200">
                <div className="font-semibold text-cyan-700 mb-2">有向多图（MultiDiGraph）：</div>
                <div>• (a,b) 和 (b,a) 是不同的边</div>
                <div>• 平行边：相同起点和终点的多条边</div>
                <div>• a→b 可以有多条</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">💻 NetworkX 代码</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-green-200 font-mono text-xs">
                G = nx.MultiDiGraph()
              </div>
              <div className="text-slate-500 text-xs">创建有向多图实例</div>

              <div className="bg-white rounded p-2 border border-emerald-200 font-mono text-xs">
                G.add_edges_from([('a','b'),<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('a','b')])
              </div>
              <div className="text-slate-500 text-xs">添加平行边</div>

              <div className="bg-white rounded p-2 border border-teal-200 font-mono text-xs">
                connectionstyle='arc3,rad=0.1'
              </div>
              <div className="text-slate-500 text-xs">绘图时设置边为圆弧</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">应用场景</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>交通网络：</strong>a→b可能有多条公交线路</div>
                <div>• <strong>通信网络：</strong>多条数据传输通道</div>
                <div>• <strong>社交互动：</strong>多次点赞、评论、转发</div>
                <div>• <strong>金融交易：</strong>多笔转账记录</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
