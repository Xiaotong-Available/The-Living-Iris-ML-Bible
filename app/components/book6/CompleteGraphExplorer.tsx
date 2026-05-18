'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CompleteGraphExplorer() {
  const [nodeCount, setNodeCount] = useState(6);
  const [showGuide, setShowGuide] = useState(false);
  const [showComplement, setShowComplement] = useState(false);

  const edgeCount = (nodeCount * (nodeCount - 1)) / 2;

  const generateCompleteGraph = () => {
    const nodes = [];
    const edges = [];
    
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * 2 * Math.PI - Math.PI / 2;
      nodes.push({
        id: i,
        x: 200 + 120 * Math.cos(angle),
        y: 200 + 120 * Math.sin(angle)
      });
    }
    
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        edges.push([i, j]);
      }
    }
    
    return { nodes, edges };
  };

  const generateComplementGraph = () => {
    const { nodes } = generateCompleteGraph();
    const edges: Array<[number, number]> = [];
    
    const selectedEdges = new Set<string>();
    const totalEdges = (nodeCount * (nodeCount - 1)) / 2;
    const halfEdges = Math.floor(totalEdges / 2);
    
    while (selectedEdges.size < halfEdges) {
      const i = Math.floor(Math.random() * nodeCount);
      const j = Math.floor(Math.random() * nodeCount);
      if (i !== j && i < j) {
        const key = `${i}-${j}`;
        if (!selectedEdges.has(key)) {
          selectedEdges.add(key);
          edges.push([i, j]);
        }
      }
    }
    
    return { nodes, edges, selectedEdges };
  };

  const { nodes, edges } = generateCompleteGraph();
  const complement = generateComplementGraph();

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          完全图
        </h3>
        <p className="text-blue-100 text-sm">
          每一对节点都有边相连
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            调整节点数量查看完全图结构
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
                <span className="text-3xl">🔷</span>
                <div>
                  <h4 className="font-bold text-blue-800 mb-2">完全图的特性</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>定义：</strong>每一对不同节点都有一条边相连</li>
                    <li>• <strong>边数公式：</strong>n(n-1)/2</li>
                    <li>• <strong>正则性：</strong>每个节点度数为n-1</li>
                    <li>• <strong>补图：</strong>图G与补图G'的边并集构成完全图</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold text-slate-800">
                {showComplement ? '图 + 补图 = 完全图' : `完全图 K${nodeCount}`}
              </h4>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowComplement(!showComplement)}
                className="px-3 py-1 bg-indigo-500 text-white rounded text-xs font-semibold"
              >
                {showComplement ? '隐藏补图' : '显示补图'}
              </motion.button>
            </div>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                {!showComplement ? (
                  <motion.g
                    key="complete"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {edges.map(([i, j], idx) => (
                      <motion.line
                        key={`edge-${i}-${j}`}
                        x1={nodes[i].x}
                        y1={nodes[i].y}
                        x2={nodes[j].x}
                        y2={nodes[j].y}
                        stroke="#3b82f6"
                        strokeWidth={1}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: idx * 0.01 }}
                      />
                    ))}
                    {nodes.map((node, idx) => (
                      <motion.circle
                        key={`node-${node.id}`}
                        cx={node.x}
                        cy={node.y}
                        r={6}
                        fill="#3b82f6"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.05, type: 'spring' }}
                      />
                    ))}
                  </motion.g>
                ) : (
                  <motion.g
                    key="complement"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Graph edges */}
                    {complement.edges.map(([i, j]) => (
                      <line
                        key={`graph-${i}-${j}`}
                        x1={complement.nodes[i].x}
                        y1={complement.nodes[i].y}
                        x2={complement.nodes[j].x}
                        y2={complement.nodes[j].y}
                        stroke="#3b82f6"
                        strokeWidth={1.5}
                      />
                    ))}
                    {/* Complement edges */}
                    {edges.map(([i, j]) => {
                      const key = `${i}-${j}`;
                      if (!complement.selectedEdges.has(key)) {
                        return (
                          <line
                            key={`comp-${i}-${j}`}
                            x1={nodes[i].x}
                            y1={nodes[i].y}
                            x2={nodes[j].x}
                            y2={nodes[j].y}
                            stroke="#ef4444"
                            strokeWidth={1.5}
                            strokeDasharray="4,4"
                          />
                        );
                      }
                      return null;
                    })}
                    {nodes.map((node) => (
                      <circle
                        key={`node-${node.id}`}
                        cx={node.x}
                        cy={node.y}
                        r={6}
                        fill="#8b5cf6"
                      />
                    ))}
                  </motion.g>
                )}
              </AnimatePresence>
            </svg>

            {showComplement && (
              <div className="mt-4 flex gap-4 justify-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-blue-500"></div>
                  <span>图G</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-red-500 border-dashed"></div>
                  <span>补图G'</span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-4">控制面板</h4>

            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  节点数: {nodeCount}
                </label>
                <input
                  type="range"
                  min={3}
                  max={12}
                  value={nodeCount}
                  onChange={(e) => setNodeCount(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="text-sm font-semibold text-blue-700 mb-3">图的性质</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">节点数 n：</span>
                    <span className="font-bold text-blue-700">{nodeCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">边数：</span>
                    <span className="font-bold text-blue-700">{edgeCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">每节点度数：</span>
                    <span className="font-bold text-blue-700">{nodeCount - 1}</span>
                  </div>
                  <div className="mt-3 text-xs text-slate-500 bg-slate-50 p-2 rounded">
                    边数 = n(n-1)/2 = {nodeCount}×{nodeCount-1}/2 = {edgeCount}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-200">
                <div className="text-sm font-semibold text-indigo-700 mb-2">💻 NetworkX代码</div>
                <div className="bg-slate-900 rounded p-3 text-green-400 font-mono text-xs">
                  <div>G = nx.complete_graph({nodeCount})</div>
                  <div className="mt-2"># 节点数: {nodeCount}</div>
                  <div># 边数: {edgeCount}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📊 完全图序列</h4>
            <div className="grid grid-cols-5 gap-2">
              {[3, 4, 5, 6, 7].map(n => {
                const e = (n * (n - 1)) / 2;
                return (
                  <div key={n} className="text-center">
                    <div className="text-xs font-semibold text-green-700">K{n}</div>
                    <div className="text-xs text-slate-500">{e}边</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🎯 补图性质</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• G与G'节点相同</div>
              <div>• G与G'无相同边</div>
              <div>• G + G' = 完全图</div>
              <div className="font-mono text-xs mt-2 bg-white p-2 rounded">
                G' = nx.complement(G)
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🔗 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>全连接网络：</strong>所有设备互联</div>
              <div>• <strong>社交网络：</strong>完全朋友圈</div>
              <div>• <strong>组合优化：</strong>基准问题</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
