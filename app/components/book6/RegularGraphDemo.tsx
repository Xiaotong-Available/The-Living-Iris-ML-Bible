'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RegularGraphDemo() {
  const [regularDegree, setRegularDegree] = useState(3);
  const [nodeCount, setNodeCount] = useState(6);
  const [showGuide, setShowGuide] = useState(false);

  const generateRegularGraph = () => {
    const nodes = [];
    const edges: Array<[number, number]> = [];
    
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * 2 * Math.PI - Math.PI / 2;
      nodes.push({
        id: i,
        x: 200 + 120 * Math.cos(angle),
        y: 200 + 120 * Math.sin(angle)
      });
    }
    
    for (let i = 0; i < nodeCount; i++) {
      for (let k = 1; k <= Math.floor(regularDegree / 2); k++) {
        const j = (i + k) % nodeCount;
        if (i < j) {
          edges.push([i, j]);
        }
      }
    }
    
    if (regularDegree % 2 === 1 && nodeCount % 2 === 0) {
      for (let i = 0; i < nodeCount / 2; i++) {
        edges.push([i, i + nodeCount / 2]);
      }
    }
    
    return { nodes, edges };
  };

  const { nodes, edges } = generateRegularGraph();

  const isValidRegular = () => {
    if (regularDegree % 2 === 0) return true;
    return nodeCount % 2 === 0;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-teal-200 overflow-hidden">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          正则图
        </h3>
        <p className="text-teal-100 text-sm">
          每个节点度数相同
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            调整节点数和度数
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
              className="mb-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-5 border-2 border-teal-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">⚙️</span>
                <div>
                  <h4 className="font-bold text-teal-800 mb-2">正则图的定义</h4>
                  <ul className="text-sm text-teal-700 space-y-1">
                    <li>• <strong>正则图：</strong>所有节点度数相同</li>
                    <li>• <strong>k-正则图：</strong>所有节点度数都是k</li>
                    <li>• <strong>必要条件：</strong>nk必须是偶数（n为节点数）</li>
                    <li>• <strong>特例：</strong>完全图K<sub>n</sub>是(n-1)-正则图</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isValidRegular() && (
          <div className="mb-6 bg-red-50 border-2 border-red-300 rounded-xl p-4">
            <div className="flex items-center gap-2 text-red-700">
              <span className="text-xl">⚠️</span>
              <div className="text-sm font-semibold">
                当度数为奇数时，节点数必须是偶数才能构成正则图
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {regularDegree}-正则图（{nodeCount}个节点）
            </h4>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                <motion.g
                  key={`${nodeCount}-${regularDegree}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {edges.map(([i, j], idx) => {
                    const node1 = nodes[i];
                    const node2 = nodes[j];
                    
                    return (
                      <motion.line
                        key={`edge-${i}-${j}`}
                        x1={node1.x}
                        y1={node1.y}
                        x2={node2.x}
                        y2={node2.y}
                        stroke="#14b8a6"
                        strokeWidth={1.5}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: idx * 0.02 }}
                      />
                    );
                  })}

                  {nodes.map((node, idx) => (
                    <motion.g key={node.id}>
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r={8}
                        fill="#14b8a6"
                        stroke="white"
                        strokeWidth={2}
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
                </motion.g>
              </AnimatePresence>
            </svg>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200">
            <h4 className="font-semibold text-teal-800 mb-4">控制面板</h4>

            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  节点数 n: {nodeCount}
                </label>
                <input
                  type="range"
                  min={4}
                  max={12}
                  value={nodeCount}
                  onChange={(e) => setNodeCount(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  正则度 k: {regularDegree}
                </label>
                <input
                  type="range"
                  min={2}
                  max={nodeCount - 1}
                  value={regularDegree}
                  onChange={(e) => setRegularDegree(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-white rounded-lg p-4 border border-teal-200">
                <div className="text-sm font-semibold text-teal-700 mb-3">图的性质</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">节点数 n：</span>
                    <span className="font-bold text-teal-700">{nodeCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">正则度 k：</span>
                    <span className="font-bold text-teal-700">{regularDegree}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">边数：</span>
                    <span className="font-bold text-teal-700">{edges.length}</span>
                  </div>
                  <div className="mt-3 text-xs text-slate-500 bg-slate-50 p-2 rounded">
                    边数 = nk/2 = {nodeCount}×{regularDegree}/2 = {(nodeCount * regularDegree) / 2}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-4 border border-cyan-200">
                <div className="text-sm font-semibold text-cyan-700 mb-2">💻 NetworkX代码</div>
                <div className="bg-slate-900 rounded p-3 text-green-400 font-mono text-xs space-y-1">
                  <div>G = nx.random_regular_graph(</div>
                  <div className="ml-4">{regularDegree}, {nodeCount})</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 常见正则图</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>完全图K<sub>n</sub>：</strong>(n-1)-正则</div>
              <div>• <strong>循环图C<sub>n</sub>：</strong>2-正则</div>
              <div>• <strong>超立方体：</strong>d-正则（d维）</div>
              <div>• <strong>Petersen图：</strong>3-正则</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📊 性质</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>度和：</strong>nk = 2|E|</div>
              <div>• <strong>必要条件：</strong>nk为偶数</div>
              <div>• <strong>边数公式：</strong>|E| = nk/2</div>
              <div>• <strong>对称性：</strong>高度对称</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🔗 应用</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>网络设计：</strong>负载均衡</div>
              <div>• <strong>编码理论：</strong>纠错码</div>
              <div>• <strong>化学：</strong>分子结构</div>
              <div>• <strong>组合设计：</strong>对称结构</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">构造正则图的条件</div>
              <div className="text-sm text-yellow-800 space-y-1">
                <div>• 如果k（度数）是<strong>偶数</strong>，任意n个节点都可以构造k-正则图</div>
                <div>• 如果k（度数）是<strong>奇数</strong>，需要n（节点数）是<strong>偶数</strong>才能构造</div>
                <div>• 这是因为所有节点度数之和 = 2×边数，必须是偶数</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
