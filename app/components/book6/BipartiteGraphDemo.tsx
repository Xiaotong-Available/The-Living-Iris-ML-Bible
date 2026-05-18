'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BipartiteGraphDemo() {
  const [leftCount, setLeftCount] = useState(4);
  const [rightCount, setRightCount] = useState(3);
  const [isComplete, setIsComplete] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const generateBipartite = () => {
    const leftNodes = Array.from({ length: leftCount }, (_, i) => ({
      id: `u${i + 1}`,
      x: 120,
      y: 100 + (i * 200) / Math.max(leftCount - 1, 1)
    }));

    const rightNodes = Array.from({ length: rightCount }, (_, i) => ({
      id: `v${i + 1}`,
      x: 280,
      y: 100 + (i * 200) / Math.max(rightCount - 1, 1)
    }));

    const edges: Array<[string, string]> = [];
    
    if (isComplete) {
      leftNodes.forEach(left => {
        rightNodes.forEach(right => {
          edges.push([left.id, right.id]);
        });
      });
    } else {
      const edgeCount = Math.min(leftCount * rightCount, leftCount + rightCount + 2);
      const selectedEdges = new Set<string>();
      
      while (selectedEdges.size < edgeCount) {
        const left = leftNodes[Math.floor(Math.random() * leftCount)];
        const right = rightNodes[Math.floor(Math.random() * rightCount)];
        const key = `${left.id}-${right.id}`;
        if (!selectedEdges.has(key)) {
          selectedEdges.add(key);
          edges.push([left.id, right.id]);
        }
      }
    }

    return { leftNodes, rightNodes, edges };
  };

  const { leftNodes, rightNodes, edges } = generateBipartite();

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-pink-200 overflow-hidden">
      <div className="bg-gradient-to-r from-pink-500 to-rose-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          二分图
        </h3>
        <p className="text-pink-100 text-sm">
          节点分为两个互不相交的子集
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            调整两个子集的节点数量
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
                <span className="text-3xl">🔲</span>
                <div>
                  <h4 className="font-bold text-pink-800 mb-2">二分图的特性</h4>
                  <ul className="text-sm text-pink-700 space-y-1">
                    <li>• <strong>定义：</strong>节点可分为两个子集U和V</li>
                    <li>• <strong>边的性质：</strong>每条边连接U中节点和V中节点</li>
                    <li>• <strong>子集内部：</strong>同一子集内节点之间无边</li>
                    <li>• <strong>完全二分图：</strong>U中任意节点与V中任意节点都有边</li>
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
                {isComplete ? `完全二分图 K${leftCount},${rightCount}` : '二分图'}
              </h4>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsComplete(!isComplete)}
                className={`px-3 py-1 rounded text-xs font-semibold ${
                  isComplete ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {isComplete ? '完全二分图' : '普通二分图'}
              </motion.button>
            </div>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                <motion.g
                  key={`${leftCount}-${rightCount}-${isComplete}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {edges.map(([from, to], idx) => {
                    const fromNode = leftNodes.find(n => n.id === from);
                    const toNode = rightNodes.find(n => n.id === to);
                    if (!fromNode || !toNode) return null;
                    
                    return (
                      <motion.line
                        key={`edge-${from}-${to}`}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="#ec4899"
                        strokeWidth={1.5}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: idx * 0.05 }}
                      />
                    );
                  })}

                  {leftNodes.map((node, idx) => (
                    <motion.g key={node.id}>
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r={12}
                        fill="#3b82f6"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.05, type: 'spring' }}
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        className="text-xs font-bold fill-white"
                      >
                        {node.id}
                      </text>
                    </motion.g>
                  ))}

                  {rightNodes.map((node, idx) => (
                    <motion.g key={node.id}>
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r={12}
                        fill="#f59e0b"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.7 + idx * 0.05, type: 'spring' }}
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        className="text-xs font-bold fill-white"
                      >
                        {node.id}
                      </text>
                    </motion.g>
                  ))}

                  <text x="120" y="60" textAnchor="middle" className="text-sm font-semibold fill-blue-600">
                    子集 U
                  </text>
                  <text x="280" y="60" textAnchor="middle" className="text-sm font-semibold fill-orange-600">
                    子集 V
                  </text>
                </motion.g>
              </AnimatePresence>
            </svg>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border border-pink-200">
            <h4 className="font-semibold text-pink-800 mb-4">控制面板</h4>

            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  子集U节点数: {leftCount}
                </label>
                <input
                  type="range"
                  min={2}
                  max={6}
                  value={leftCount}
                  onChange={(e) => setLeftCount(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  子集V节点数: {rightCount}
                </label>
                <input
                  type="range"
                  min={2}
                  max={6}
                  value={rightCount}
                  onChange={(e) => setRightCount(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-white rounded-lg p-4 border border-pink-200">
                <div className="text-sm font-semibold text-pink-700 mb-3">图的性质</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">总节点数：</span>
                    <span className="font-bold text-pink-700">{leftCount + rightCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">当前边数：</span>
                    <span className="font-bold text-pink-700">{edges.length}</span>
                  </div>
                  {isComplete && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">最大边数：</span>
                      <span className="font-bold text-pink-700">{leftCount * rightCount}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-lg p-4 border border-rose-200">
                <div className="text-sm font-semibold text-rose-700 mb-2">💻 NetworkX代码</div>
                <div className="bg-slate-900 rounded p-3 text-green-400 font-mono text-xs space-y-1">
                  {isComplete ? (
                    <>
                      <div>G = nx.complete_bipartite_graph(</div>
                      <div className="ml-4">{leftCount}, {rightCount})</div>
                    </>
                  ) : (
                    <>
                      <div>G = nx.bipartite.gnmk_random_graph(</div>
                      <div className="ml-4">{leftCount}, {rightCount}, {edges.length})</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>任务分配：</strong>人员-任务匹配</div>
              <div>• <strong>推荐系统：</strong>用户-物品关系</div>
              <div>• <strong>社交网络：</strong>用户-社区关系</div>
              <div>• <strong>生物网络：</strong>基因-疾病关联</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📊 判断二分图</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-green-200 font-mono text-xs">
                from networkx.algorithms import bipartite
              </div>
              <div className="bg-white rounded p-2 border border-emerald-200 font-mono text-xs">
                bipartite.is_bipartite(G)
              </div>
              <div className="bg-white rounded p-2 border border-teal-200 font-mono text-xs">
                sets = bipartite.sets(G)
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🔗 多分图</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>三分图：</strong>3个子集</div>
              <div>• <strong>多分图：</strong>k个子集</div>
              <div className="mt-2 bg-white rounded p-2 border border-orange-200 font-mono text-xs">
                nx.complete_multipartite_graph(3, 4, 5)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
