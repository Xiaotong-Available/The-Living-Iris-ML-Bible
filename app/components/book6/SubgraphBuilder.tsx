'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type SubgraphType = 'nodes' | 'edges';

export default function SubgraphBuilder() {
  const fullNodes = ['a', 'b', 'c', 'd'];
  const fullEdges = [
    { from: 'a', to: 'b' },
    { from: 'b', to: 'c' },
    { from: 'b', to: 'd' },
    { from: 'c', to: 'd' },
    { from: 'c', to: 'a' }
  ];

  const [subgraphType, setSubgraphType] = useState<SubgraphType>('nodes');
  const [selectedNodes, setSelectedNodes] = useState<string[]>(['a', 'b', 'c']);
  const [selectedEdges, setSelectedEdges] = useState<typeof fullEdges>([
    { from: 'a', to: 'b' },
    { from: 'b', to: 'c' },
    { from: 'c', to: 'd' }
  ]);
  const [showGuide, setShowGuide] = useState(false);

  const nodePositions: Record<string, { x: number; y: number }> = {
    a: { x: 200, y: 100 },
    b: { x: 100, y: 250 },
    c: { x: 300, y: 250 },
    d: { x: 200, y: 400 }
  };

  const toggleNode = (node: string) => {
    setSelectedNodes(prev =>
      prev.includes(node) ? prev.filter(n => n !== node) : [...prev, node]
    );
  };

  const toggleEdge = (edge: typeof fullEdges[0]) => {
    const exists = selectedEdges.some(
      e => (e.from === edge.from && e.to === edge.to) || (e.from === edge.to && e.to === edge.from)
    );
    setSelectedEdges(prev =>
      exists
        ? prev.filter(e => !((e.from === edge.from && e.to === edge.to) || (e.from === edge.to && e.to === edge.from)))
        : [...prev, edge]
    );
  };

  const getSubgraphEdges = () => {
    if (subgraphType === 'nodes') {
      return fullEdges.filter(
        e => selectedNodes.includes(e.from) && selectedNodes.includes(e.to)
      );
    } else {
      return selectedEdges;
    }
  };

  const getSubgraphNodes = () => {
    if (subgraphType === 'nodes') {
      return selectedNodes;
    } else {
      const nodes = new Set<string>();
      selectedEdges.forEach(e => {
        nodes.add(e.from);
        nodes.add(e.to);
      });
      return Array.from(nodes);
    }
  };

  const subgraphEdges = getSubgraphEdges();
  const subgraphNodes = getSubgraphNodes();
  const excludedNodes = fullNodes.filter(n => !subgraphNodes.includes(n));
  const excludedEdges = fullEdges.filter(
    e => !subgraphEdges.some(se => (se.from === e.from && se.to === e.to) || (se.from === e.to && se.to === e.from))
  );

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          子图构建器
        </h3>
        <p className="text-cyan-100 text-sm">
          基于节点子集或边子集创建子图
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSubgraphType('nodes')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                subgraphType === 'nodes'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              基于节点子集
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSubgraphType('edges')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                subgraphType === 'edges'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              基于边子集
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
              className="mb-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-5 border-2 border-cyan-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  ✂️
                </motion.span>
                <div>
                  <h4 className="font-bold text-cyan-800 mb-2">子图的定义</h4>
                  <ul className="text-sm text-cyan-700 space-y-1">
                    <li>• <strong>子图：</strong>原图的一部分，由节点和边的子集组成</li>
                    <li>• <strong>节点子集法：</strong>选择部分节点，保留它们之间的所有边</li>
                    <li>• <strong>边子集法：</strong>选择部分边，包含这些边的端点</li>
                    <li>• <strong>重要性：</strong>提取关键结构、分析局部特征</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">原图 G</h4>
            <svg width="300" height="450" className="mx-auto">
              {fullEdges.map((edge, idx) => {
                const fromPos = nodePositions[edge.from];
                const toPos = nodePositions[edge.to];
                return (
                  <motion.line
                    key={`${edge.from}-${edge.to}`}
                    x1={fromPos.x}
                    y1={fromPos.y}
                    x2={toPos.x}
                    y2={toPos.y}
                    stroke="#94a3b8"
                    strokeWidth={2}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  />
                );
              })}

              {fullNodes.map((node) => {
                const pos = nodePositions[node];
                return (
                  <g key={node}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={30}
                      fill="#e0f2fe"
                      stroke="#3b82f6"
                      strokeWidth={2}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 5}
                      textAnchor="middle"
                      className="text-lg font-bold fill-blue-700"
                    >
                      {node}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="text-xs text-center text-slate-600 mt-2">
              V(G) = {`{${fullNodes.join(', ')}}`}
            </div>
            <div className="text-xs text-center text-slate-600">
              E(G) = {`{${fullEdges.map(e => `${e.from}${e.to}`).join(', ')}}`}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">
              {subgraphType === 'nodes' ? '选择节点' : '选择边'}
            </h4>

            {subgraphType === 'nodes' ? (
              <div className="space-y-2">
                {fullNodes.map(node => (
                  <motion.button
                    key={node}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleNode(node)}
                    className={`w-full p-3 rounded-lg font-semibold transition-all ${
                      selectedNodes.includes(node)
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'bg-white text-slate-700 border-2 border-slate-200'
                    }`}
                  >
                    节点 {node}
                  </motion.button>
                ))}
                <div className="mt-4 p-3 bg-white rounded border border-purple-200">
                  <div className="text-xs text-purple-700 font-semibold mb-1">节点子集 V':</div>
                  <div className="text-sm">{`{${selectedNodes.join(', ')}}`}</div>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {fullEdges.map((edge, idx) => {
                  const isSelected = selectedEdges.some(
                    e => (e.from === edge.from && e.to === edge.to) || (e.from === edge.to && e.to === edge.from)
                  );
                  return (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleEdge(edge)}
                      className={`w-full p-3 rounded-lg font-semibold transition-all ${
                        isSelected
                          ? 'bg-blue-500 text-white shadow-lg'
                          : 'bg-white text-slate-700 border-2 border-slate-200'
                      }`}
                    >
                      边 {edge.from}{edge.to}
                    </motion.button>
                  );
                })}
                <div className="mt-4 p-3 bg-white rounded border border-blue-200">
                  <div className="text-xs text-blue-700 font-semibold mb-1">边子集 E':</div>
                  <div className="text-sm">{`{${selectedEdges.map(e => `${e.from}${e.to}`).join(', ')}}`}</div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-semibold text-green-800 mb-4 text-center">子图 H</h4>
            <svg width="300" height="450" className="mx-auto">
              <AnimatePresence>
                {subgraphEdges.map((edge, idx) => {
                  const fromPos = nodePositions[edge.from];
                  const toPos = nodePositions[edge.to];
                  return (
                    <motion.line
                      key={`${edge.from}-${edge.to}`}
                      x1={fromPos.x}
                      y1={fromPos.y}
                      x2={toPos.x}
                      y2={toPos.y}
                      stroke="#10b981"
                      strokeWidth={3}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ pathLength: 0, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  );
                })}
              </AnimatePresence>

              <AnimatePresence>
                {fullNodes.map((node) => {
                  const pos = nodePositions[node];
                  const inSubgraph = subgraphNodes.includes(node);
                  return (
                    <motion.g
                      key={node}
                      initial={{ opacity: 1 }}
                      animate={{ opacity: inSubgraph ? 1 : 0.2 }}
                      transition={{ duration: 0.3 }}
                    >
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={30}
                        fill={inSubgraph ? '#d1fae5' : '#f1f5f9'}
                        stroke={inSubgraph ? '#10b981' : '#94a3b8'}
                        strokeWidth={inSubgraph ? 3 : 2}
                      />
                      <text
                        x={pos.x}
                        y={pos.y + 5}
                        textAnchor="middle"
                        className="text-lg font-bold"
                        fill={inSubgraph ? '#047857' : '#94a3b8'}
                      >
                        {node}
                      </text>
                    </motion.g>
                  );
                })}
              </AnimatePresence>
            </svg>
            <div className="text-xs text-center text-green-700 mt-2 font-semibold">
              V(H) = {`{${subgraphNodes.join(', ')}}`}
            </div>
            <div className="text-xs text-center text-green-700 font-semibold">
              E(H) = {`{${subgraphEdges.map(e => `${e.from}${e.to}`).join(', ')}}`}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 子图的性质</h4>
            <div className="text-xs text-slate-700 space-y-3">
              <div className="bg-white rounded p-3 border border-blue-200">
                <div className="font-semibold text-blue-700 mb-2">基于节点子集：</div>
                <div>• V' ⊆ V（节点的子集）</div>
                <div>• E' = {`{(u,v) ∈ E | u,v ∈ V'}`}</div>
                <div className="text-slate-500 text-xs mt-1">保留选中节点间的所有边</div>
              </div>

              <div className="bg-white rounded p-3 border border-cyan-200">
                <div className="font-semibold text-cyan-700 mb-2">基于边子集：</div>
                <div>• E' ⊆ E（边的子集）</div>
                <div>• V' = 这些边的端点集合</div>
                <div className="text-slate-500 text-xs mt-1">包含所选边的全部端点</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📊 集合运算</h4>
            <div className="text-xs text-slate-700 space-y-3">
              <div className="bg-white rounded p-3 border border-purple-200">
                <div className="font-semibold text-purple-700 mb-2">被排除的节点：</div>
                <div>V(G) - V(H) = {`{${excludedNodes.join(', ') || '∅'}}`}</div>
              </div>

              <div className="bg-white rounded p-3 border border-pink-200">
                <div className="font-semibold text-pink-700 mb-2">被排除的边：</div>
                <div>E(G) - E(H) = {`{${excludedEdges.map(e => `${e.from}${e.to}`).join(', ') || '∅'}}`}</div>
              </div>

              <div className="bg-white rounded p-3 border border-slate-200">
                <div className="font-semibold text-slate-700 mb-2">统计：</div>
                <div>• 子图节点数：{subgraphNodes.length}</div>
                <div>• 子图边数：{subgraphEdges.length}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">子图的应用</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>社交网络：</strong>提取特定群体或关系</div>
                <div>• <strong>路径规划：</strong>分析特定区域的交通网络</div>
                <div>• <strong>生物网络：</strong>研究蛋白质相互作用的局部模式</div>
                <div>• <strong>算法设计：</strong>分治策略、图分解</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
