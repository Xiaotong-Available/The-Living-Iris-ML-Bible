'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type LayoutType = 'random1' | 'random2' | 'circular' | 'bipartite';

export default function IsomorphismExplorer() {
  const [layout, setLayout] = useState<LayoutType>('random1');
  const [showGuide, setShowGuide] = useState(false);

  const edges = [
    { from: 'a', to: 'b' },
    { from: 'b', to: 'c' },
    { from: 'c', to: 'd' },
    { from: 'd', to: 'a' },
    { from: 'a', to: 'c' },
  ];

  const layouts = {
    random1: [
      { id: 'a', x: 150, y: 100 },
      { id: 'b', x: 100, y: 250 },
      { id: 'c', x: 250, y: 250 },
      { id: 'd', x: 200, y: 400 }
    ],
    random2: [
      { id: 'a', x: 100, y: 150 },
      { id: 'c', x: 300, y: 150 },
      { id: 'd', x: 250, y: 300 },
      { id: 'b', x: 150, y: 400 }
    ],
    circular: [
      { id: 'a', x: 200, y: 100 },
      { id: 'b', x: 320, y: 200 },
      { id: 'c', x: 200, y: 300 },
      { id: 'd', x: 80, y: 200 }
    ],
    bipartite: [
      { id: 'a', x: 120, y: 150 },
      { id: 'b', x: 120, y: 300 },
      { id: 'c', x: 280, y: 150 },
      { id: 'd', x: 280, y: 300 }
    ]
  };

  const nodes = layouts[layout];

  const bipartiteEdges = [
    { from: 'a', to: 'c' },
    { from: 'a', to: 'd' },
    { from: 'b', to: 'c' },
    { from: 'b', to: 'd' }
  ];

  const currentEdges = layout === 'bipartite' ? bipartiteEdges : edges;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          同构图：外观不同但本质相同
        </h3>
        <p className="text-purple-100 text-sm">
          改变布局不改变图的本质结构
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="flex gap-3 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLayout('random1')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                layout === 'random1'
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              布局1
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLayout('random2')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                layout === 'random2'
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              布局2
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLayout('circular')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                layout === 'circular'
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              环形
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLayout('bipartite')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                layout === 'bipartite'
                  ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              二分图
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
              className="mb-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  🔄
                </motion.span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">同构与二分图</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• <strong>同构：</strong>两个图外观不同，但连接关系完全一致</li>
                    <li>• <strong>判断：</strong>节点对应关系存在，保持边的连接</li>
                    <li>• <strong>二分图：</strong>节点可分为两组，边只在组间，不在组内</li>
                    <li>• <strong>完全二分图：</strong>每个蓝色节点与每个黄色节点都有边</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {layout === 'bipartite' ? '完全二分图 K₂,₂' : '同一个图的不同布局'}
            </h4>
            <svg width="400" height="450" className="mx-auto">
              <AnimatePresence mode="wait">
                <motion.g
                  key={layout}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {currentEdges.map((edge, idx) => {
                    const fromNode = nodes.find(n => n.id === edge.from);
                    const toNode = nodes.find(n => n.id === edge.to);
                    if (!fromNode || !toNode) return null;

                    return (
                      <motion.line
                        key={`${edge.from}-${edge.to}`}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke={layout === 'bipartite' ? '#8b5cf6' : '#3b82f6'}
                        strokeWidth={2}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                      />
                    );
                  })}

                  {nodes.map((node, idx) => {
                    const isBipartite = layout === 'bipartite';
                    const isBlue = isBipartite && (node.id === 'a' || node.id === 'b');
                    const isYellow = isBipartite && (node.id === 'c' || node.id === 'd');

                    return (
                      <motion.g
                        key={node.id}
                        initial={{ scale: 0, x: 200, y: 200 }}
                        animate={{ scale: 1, x: node.x, y: node.y }}
                        transition={{ 
                          type: 'spring',
                          stiffness: 200,
                          damping: 20,
                          delay: idx * 0.1 
                        }}
                      >
                        <circle
                          cx={0}
                          cy={0}
                          r={30}
                          fill={isBlue ? '#3b82f6' : isYellow ? '#fbbf24' : '#e0f2fe'}
                          stroke={isBlue ? '#1e40af' : isYellow ? '#d97706' : '#3b82f6'}
                          strokeWidth={3}
                        />
                        <text
                          x={0}
                          y={5}
                          textAnchor="middle"
                          className="text-lg font-bold pointer-events-none"
                          fill={isBipartite ? 'white' : '#1e40af'}
                        >
                          {node.id}
                        </text>
                      </motion.g>
                    );
                  })}
                </motion.g>
              </AnimatePresence>
            </svg>

            {layout === 'bipartite' && (
              <div className="mt-4 flex gap-4 justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-blue-700"></div>
                  <span className="text-sm text-slate-600">第一组 {`{a, b}`}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-yellow-600"></div>
                  <span className="text-sm text-slate-600">第二组 {`{c, d}`}</span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">图的不变量</h4>

            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-2">节点数（阶）</div>
                <div className="text-2xl font-bold text-purple-600">4</div>
                <div className="text-xs text-slate-500 mt-1">无论如何变换布局都不变</div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-2">边数（大小）</div>
                <div className="text-2xl font-bold text-purple-600">
                  {currentEdges.length}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {layout === 'bipartite' ? '完全二分图' : '相同的连接关系'}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-2">度序列</div>
                <div className="flex gap-2 flex-wrap">
                  {nodes.map(node => {
                    const degree = currentEdges.filter(
                      e => e.from === node.id || e.to === node.id
                    ).length;
                    return (
                      <span key={node.id} className="px-3 py-1 bg-purple-100 text-purple-700 rounded font-semibold text-sm">
                        {node.id}: {degree}
                      </span>
                    );
                  })}
                </div>
                <div className="text-xs text-slate-500 mt-2">
                  {layout === 'bipartite' 
                    ? '二分图：每组内部度数相同'
                    : '度序列是同构的关键特征'}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-2">邻接关系</div>
                <div className="text-xs text-slate-600 space-y-1">
                  {currentEdges.slice(0, 4).map(e => (
                    <div key={`${e.from}-${e.to}`}>
                      • {e.from} ↔ {e.to}
                    </div>
                  ))}
                  {currentEdges.length > 4 && (
                    <div className="text-slate-400">...</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🔄 同构的定义</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>两个图G和H同构，当且仅当存在双射 f: V(G) → V(H)，使得：</div>
              <div className="bg-white rounded p-3 border border-blue-200 font-mono text-xs">
                (u, v) ∈ E(G) ⟺ (f(u), f(v)) ∈ E(H)
              </div>
              <div className="mt-2 space-y-1">
                <div>• <strong>保持邻接关系：</strong>G中相邻的节点，在H中也相邻</div>
                <div>• <strong>保持不邻接：</strong>G中不相邻的，在H中也不相邻</div>
                <div>• <strong>本质相同：</strong>只是节点标签或位置不同</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 二分图的性质</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>定义：</strong>节点可分为两个不相交的集合 U 和 V</div>
              <div>• <strong>边的限制：</strong>所有边都连接 U 中节点和 V 中节点</div>
              <div>• <strong>组内无边：</strong>U 内部和 V 内部都没有边</div>
              <div className="mt-2 p-3 bg-white rounded border border-green-200">
                <div className="font-semibold text-green-700 mb-1">完全二分图 K<sub>m,n</sub>：</div>
                <div>• U 中每个节点与 V 中每个节点都有边</div>
                <div>• K₂,₂ 有 2×2 = 4 条边</div>
                <div>• 也是立方体图的一个面</div>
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
                <div>• <strong>切换布局：</strong>观察节点和边如何平滑过渡到新位置</div>
                <div>• <strong>验证同构：</strong>前三个布局是同构的（节点数、边数、度序列都相同）</div>
                <div>• <strong>二分图：</strong>观察蓝色组和黄色组之间的完全连接</div>
                <div>• <strong>应用：</strong>任务分配、匹配问题、推荐系统</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
