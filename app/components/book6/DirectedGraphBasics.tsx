'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Node {
  id: string;
  x: number;
  y: number;
}

interface DirectedEdge {
  from: string;
  to: string;
}

export default function DirectedGraphBasics() {
  const [nodes] = useState<Node[]>([
    { id: 'a', x: 200, y: 100 },
    { id: 'b', x: 100, y: 250 },
    { id: 'c', x: 300, y: 250 },
    { id: 'd', x: 200, y: 400 }
  ]);

  const [edges, setEdges] = useState<DirectedEdge[]>([
    { from: 'b', to: 'a' },
    { from: 'a', to: 'c' },
    { from: 'c', to: 'b' },
    { from: 'b', to: 'd' },
    { from: 'd', to: 'c' }
  ]);

  const [selectedEdge, setSelectedEdge] = useState<DirectedEdge | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const toggleEdge = (from: string, to: string) => {
    const exists = edges.some(e => e.from === from && e.to === to);
    
    if (exists) {
      setEdges(edges.filter(e => !(e.from === from && e.to === to)));
    } else {
      setEdges([...edges, { from, to }]);
    }
  };

  const renderArrow = (edge: DirectedEdge, index: number) => {
    const fromNode = nodes.find(n => n.id === edge.from)!;
    const toNode = nodes.find(n => n.id === edge.to)!;

    const dx = toNode.x - fromNode.x;
    const dy = toNode.y - fromNode.y;
    const angle = Math.atan2(dy, dx);
    const length = Math.sqrt(dx * dx + dy * dy);

    const arrowSize = 15;
    const nodeRadius = 35;
    
    const startX = fromNode.x + Math.cos(angle) * nodeRadius;
    const startY = fromNode.y + Math.sin(angle) * nodeRadius;
    const endX = toNode.x - Math.cos(angle) * nodeRadius;
    const endY = toNode.y - Math.sin(angle) * nodeRadius;

    const arrowPoints = `
      ${endX},${endY}
      ${endX - arrowSize * Math.cos(angle - Math.PI / 6)},${endY - arrowSize * Math.sin(angle - Math.PI / 6)}
      ${endX - arrowSize * Math.cos(angle + Math.PI / 6)},${endY - arrowSize * Math.sin(angle + Math.PI / 6)}
    `;

    const isSelected = selectedEdge?.from === edge.from && selectedEdge?.to === edge.to;

    return (
      <g key={`${edge.from}-${edge.to}`}>
        <motion.line
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
          stroke={isSelected ? '#ef4444' : '#3b82f6'}
          strokeWidth={isSelected ? 3 : 2}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          exit={{ pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          onMouseEnter={() => setSelectedEdge(edge)}
          onMouseLeave={() => setSelectedEdge(null)}
          className="cursor-pointer"
        />
        <motion.polygon
          points={arrowPoints}
          fill={isSelected ? '#ef4444' : '#3b82f6'}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
          onMouseEnter={() => setSelectedEdge(edge)}
          onMouseLeave={() => setSelectedEdge(null)}
          className="cursor-pointer"
        />
      </g>
    );
  };

  const order = nodes.length;
  const size = edges.length;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          有向图基础：边有方向
        </h3>
        <p className="text-blue-100 text-sm">
          有向边是节点的有序对，ab ≠ ba
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            hover边查看方向 | 点击按钮添加/删除有向边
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
              className="mb-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border-2 border-blue-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  ➡️
                </motion.span>
                <div>
                  <h4 className="font-bold text-blue-800 mb-2">有向图的核心特征</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>有向边：</strong>边有明确的起点和终点</li>
                    <li>• <strong>不对称性：</strong>(a,b) ≠ (b,a)</li>
                    <li>• <strong>节点集V：</strong>与无向图相同</li>
                    <li>• <strong>有向边集A：</strong>arc的集合，也叫arrows</li>
                    <li>• <strong>表示：</strong>G<sub>D</sub> = (V, A)</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">有向图可视化</h4>
            <svg width="400" height="500" className="mx-auto">
              <AnimatePresence>
                {edges.map((edge, idx) => renderArrow(edge, idx))}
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
                    r={35}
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
                </motion.g>
              ))}
            </svg>

            <div className="mt-4 text-xs text-center text-slate-600">
              箭头表示有向边的方向
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">图的属性</h4>

            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-2">全局属性</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">阶（Order, n）：</span>
                    <span className="font-bold text-purple-700">{order}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">大小（Size, m）：</span>
                    <span className="font-bold text-purple-700">{size}</span>
                  </div>
                </div>
              </div>

              {selectedEdge && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-lg p-4 border-2 border-red-400"
                >
                  <div className="text-sm text-red-700 font-semibold mb-2">
                    选中的有向边
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded font-semibold">
                        {selectedEdge.from}
                      </span>
                      <span className="text-red-600">→</span>
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded font-semibold">
                        {selectedEdge.to}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 mt-2">
                      从节点 {selectedEdge.from} 指向节点 {selectedEdge.to}
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm text-purple-700 font-semibold mb-2">有向边列表</div>
                <div className="space-y-1 text-xs max-h-40 overflow-y-auto">
                  {edges.map((edge, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-1 hover:bg-purple-50 rounded">
                      <span className="text-slate-600">{edge.from}</span>
                      <span className="text-purple-600">→</span>
                      <span className="text-slate-600">{edge.to}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-semibold text-slate-800 mb-3">添加/删除有向边</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {nodes.map(n1 => 
              nodes.filter(n2 => n1.id !== n2.id).map(n2 => {
                const hasEdge = edges.some(e => e.from === n1.id && e.to === n2.id);
                return (
                  <motion.button
                    key={`${n1.id}-${n2.id}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleEdge(n1.id, n2.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                      hasEdge 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                    }`}
                  >
                    {n1.id} → {n2.id}
                  </motion.button>
                );
              })
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 有向图定义</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>有向图 G<sub>D</sub> = (V, A)，其中：</div>
              <div className="bg-white rounded p-3 border border-blue-200 space-y-1">
                <div>• V：节点集合</div>
                <div>• A：有向边集合（arc/arrows）</div>
                <div>• 有向边：节点的有序对</div>
              </div>

              <div className="mt-3">
                <strong>与无向图对比：</strong>
              </div>
              <div className="space-y-1 ml-2">
                <div>- 无向图：边集E（edge）</div>
                <div>- 有向图：有向边集A（arc）</div>
                <div>- 无向边：(a,b) = (b,a)</div>
                <div>- 有向边：(a,b) ≠ (b,a)</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 有向边术语</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-green-200">
                <div className="font-semibold text-green-700 mb-1">有向边 (a, b)：</div>
                <div>• a 叫做<strong>头（head）</strong></div>
                <div>• b 叫做<strong>尾（tail）</strong></div>
                <div>• 从 a 指向 b</div>
              </div>

              <div className="bg-white rounded p-3 border border-emerald-200">
                <div className="font-semibold text-emerald-700 mb-1">方向性：</div>
                <div>• (b,a) → a,b之间存在有向边</div>
                <div>• (a,c) → a,c之间存在有向边</div>
                <div>• 注意：(b,a) ≠ (a,b)</div>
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
                <div>• <strong>Hover边：</strong>高亮显示选中的有向边</div>
                <div>• <strong>点击按钮：</strong>添加/删除有向边，观察箭头动画</div>
                <div>• <strong>方向重要性：</strong>a→b 和 b→a 是两条不同的边</div>
                <div>• <strong>应用：</strong>网页链接、社交关注、任务依赖、交通单行道</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
