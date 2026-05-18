'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SelfLoopDemo() {
  const [hasSelfLoop, setHasSelfLoop] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const nodes = [
    { id: 'a', x: 200, y: 100 },
    { id: 'b', x: 100, y: 250 },
    { id: 'c', x: 300, y: 250 },
    { id: 'd', x: 200, y: 400 }
  ];

  const baseEdges = [
    { from: 'a', to: 'b' },
    { from: 'a', to: 'c' },
    { from: 'b', to: 'c' },
    { from: 'b', to: 'd' },
    { from: 'c', to: 'd' }
  ];

  const getDegreeWithoutSelfLoop = (nodeId: string) => {
    return baseEdges.filter(e => e.from === nodeId || e.to === nodeId).length;
  };

  const getDegreeWithSelfLoop = (nodeId: string) => {
    const baseDegree = getDegreeWithoutSelfLoop(nodeId);
    if (nodeId === 'a' && hasSelfLoop) {
      return baseDegree + 2; // 自环贡献度数2
    }
    return baseDegree;
  };

  const getNeighbors = (nodeId: string) => {
    const neighbors: string[] = [];
    baseEdges.forEach(e => {
      if (e.from === nodeId) neighbors.push(e.to);
      if (e.to === nodeId) neighbors.push(e.from);
    });
    if (nodeId === 'a' && hasSelfLoop) {
      neighbors.push('a'); // 自环使节点成为自己的邻居
    }
    return [...new Set(neighbors)];
  };

  const degreeA = getDegreeWithSelfLoop('a');
  const neighborsA = getNeighbors('a');
  const size = hasSelfLoop ? baseEdges.length + 1 : baseEdges.length;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          自环：节点到自身的边
        </h3>
        <p className="text-green-100 text-sm">
          观察自环如何影响度数和邻居
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setHasSelfLoop(!hasSelfLoop)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              hasSelfLoop
                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
            }`}
          >
            {hasSelfLoop ? '🔴 移除自环' : '🟢 添加自环到节点a'}
          </motion.button>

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
              className="mb-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  🔁
                </motion.span>
                <div>
                  <h4 className="font-bold text-green-800 mb-2">自环的重要性质</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• <strong>定义：</strong>节点到自身的边，也叫自环边或圈</li>
                    <li>• <strong>度数增加：</strong>自环贡献度数 +2（不是 +1）</li>
                    <li>• <strong>邻居变化：</strong>节点成为自己的邻居</li>
                    <li>• <strong>图大小：</strong>边数 +1</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {hasSelfLoop ? '带自环的图' : '无自环的图'}
            </h4>
            <svg width="400" height="500" className="mx-auto">
              {baseEdges.map((edge, idx) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;

                return (
                  <motion.line
                    key={`${edge.from}-${edge.to}`}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="#3b82f6"
                    strokeWidth={2}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  />
                );
              })}

              <AnimatePresence>
                {hasSelfLoop && (
                  <motion.g
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <motion.circle
                      cx={nodes[0].x}
                      cy={nodes[0].y - 60}
                      r={30}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth={3}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                    />
                    <motion.path
                      d={`M ${nodes[0].x + 10} ${nodes[0].y - 25} L ${nodes[0].x + 5} ${nodes[0].y - 20} L ${nodes[0].x + 15} ${nodes[0].y - 20} Z`}
                      fill="#ef4444"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    />
                  </motion.g>
                )}
              </AnimatePresence>

              {nodes.map((node, idx) => {
                const isA = node.id === 'a';
                const degree = getDegreeWithSelfLoop(node.id);
                
                return (
                  <g key={node.id}>
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={35}
                      fill={isA ? (hasSelfLoop ? '#fecaca' : '#bfdbfe') : '#e0f2fe'}
                      stroke={isA ? (hasSelfLoop ? '#ef4444' : '#3b82f6') : '#3b82f6'}
                      strokeWidth={isA && hasSelfLoop ? 4 : 3}
                      animate={{
                        scale: isA && hasSelfLoop ? [1, 1.1, 1] : 1
                      }}
                      transition={{
                        duration: 1,
                        repeat: isA && hasSelfLoop ? Infinity : 0
                      }}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      className="text-lg font-bold"
                      fill={isA && hasSelfLoop ? '#991b1b' : '#1e40af'}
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

                    {isA && hasSelfLoop && (
                      <>
                        {[0, 1, 2, 3].map((i) => (
                          <motion.line
                            key={i}
                            x1={node.x}
                            y1={node.y}
                            x2={node.x + Math.cos((i * Math.PI / 2) + (hasSelfLoop ? Date.now() / 1000 : 0)) * 50}
                            y2={node.y + Math.sin((i * Math.PI / 2) + (hasSelfLoop ? Date.now() / 1000 : 0)) * 50}
                            stroke="#ef4444"
                            strokeWidth={2}
                            opacity={0.3}
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                          />
                        ))}
                      </>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 text-xs text-center text-slate-600">
              {hasSelfLoop ? '节点a伸出4根"触须"（度=4）' : '节点a有2个邻居（度=2）'}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">统计对比</h4>

            <div className="space-y-4">
              <motion.div
                className="bg-white rounded-lg p-4 border-2 border-blue-400"
                layout
              >
                <div className="text-sm font-semibold text-blue-700 mb-3">图的大小</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600">边数（m）：</span>
                    <motion.span
                      className="font-bold text-blue-700 text-xl"
                      key={size}
                      initial={{ scale: 1.5, color: '#ef4444' }}
                      animate={{ scale: 1, color: '#1d4ed8' }}
                    >
                      {size}
                    </motion.span>
                  </div>
                  <div className="text-xs text-slate-500">
                    {hasSelfLoop ? '5条原有边 + 1条自环边' : '5条边'}
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-white rounded-lg p-4 border-2 border-red-400"
                layout
              >
                <div className="text-sm font-semibold text-red-700 mb-3">节点a的度数</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600">deg(a)：</span>
                    <motion.span
                      className="font-bold text-red-700 text-2xl"
                      key={degreeA}
                      initial={{ scale: 1.5, y: -10 }}
                      animate={{ scale: 1, y: 0 }}
                    >
                      {degreeA}
                    </motion.span>
                  </div>
                  <div className="text-xs text-slate-500">
                    {hasSelfLoop ? '原度数2 + 自环贡献2 = 4' : '与2条边相连'}
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-white rounded-lg p-4 border-2 border-green-400"
                layout
              >
                <div className="text-sm font-semibold text-green-700 mb-3">节点a的邻居</div>
                <div className="space-y-2">
                  <div className="flex gap-2 flex-wrap">
                    <AnimatePresence mode="popLayout">
                      {neighborsA.map((n, idx) => (
                        <motion.span
                          key={n}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className={`px-3 py-1 rounded font-semibold text-sm ${
                            n === 'a' 
                              ? 'bg-red-100 text-red-700 border-2 border-red-400' 
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {n}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </div>
                  <div className="text-xs text-slate-500">
                    {hasSelfLoop ? '3个邻居：a（自己）、b、c' : '2个邻居：b、c'}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-300">
              <div className="text-xs font-bold text-yellow-900 mb-2">关键洞察</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• 自环使度数增加 <strong className="text-red-600">2</strong>（不是1）</div>
                <div>• 节点变成自己的邻居</div>
                <div>• 最大度数：考虑自环时为 n（不考虑为 n-1）</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🔢 度数公式</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div className="bg-white rounded p-3 border border-blue-200">
                <div className="font-semibold text-blue-700 mb-2">无自环：</div>
                <div className="font-mono text-xs">deg(a) = 与a相连的边数</div>
                <div className="text-slate-600 mt-1">= 2</div>
              </div>
              
              <div className="bg-white rounded p-3 border border-red-200">
                <div className="font-semibold text-red-700 mb-2">有自环：</div>
                <div className="font-mono text-xs">deg(a) = 普通边数 + 2×自环数</div>
                <div className="text-slate-600 mt-1">= 2 + 2×1 = 4</div>
              </div>

              <div className="text-xs text-slate-500 italic">
                ⚠️ 自环的每个端点都是节点a本身，所以贡献度数2
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📐 度数总和定理</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div>∑ deg(v) = 2m</div>
              
              <div className="bg-white rounded p-3 border border-green-200">
                <div className="font-semibold text-green-700 mb-2">验证（无自环）：</div>
                <div className="text-xs space-y-1">
                  <div>deg(a) + deg(b) + deg(c) + deg(d)</div>
                  <div>= 2 + 3 + 3 + 2 = 10</div>
                  <div>2m = 2 × 5 = 10 ✓</div>
                </div>
              </div>

              <div className="bg-white rounded p-3 border border-green-200">
                <div className="font-semibold text-green-700 mb-2">验证（有自环）：</div>
                <div className="text-xs space-y-1">
                  <div>deg(a) + deg(b) + deg(c) + deg(d)</div>
                  <div>= 4 + 3 + 3 + 2 = 12</div>
                  <div>2m = 2 × 6 = 12 ✓</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
