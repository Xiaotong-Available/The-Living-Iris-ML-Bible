'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InOutDegreeDemo() {
  const nodes = [
    { id: 'a', x: 200, y: 100 },
    { id: 'b', x: 100, y: 250 },
    { id: 'c', x: 300, y: 250 },
    { id: 'd', x: 200, y: 400 }
  ];

  const edges = [
    { from: 'b', to: 'a' },
    { from: 'a', to: 'c' },
    { from: 'c', to: 'b' },
    { from: 'b', to: 'd' },
    { from: 'd', to: 'c' }
  ];

  const [selectedNode, setSelectedNode] = useState<string>('a');
  const [showGuide, setShowGuide] = useState(false);

  const getDegree = (nodeId: string) => {
    return edges.filter(e => e.from === nodeId || e.to === nodeId).length;
  };

  const getInDegree = (nodeId: string) => {
    return edges.filter(e => e.to === nodeId).length;
  };

  const getOutDegree = (nodeId: string) => {
    return edges.filter(e => e.from === nodeId).length;
  };

  const renderArrow = (edge: typeof edges[0], isIncoming: boolean, isOutgoing: boolean) => {
    const fromNode = nodes.find(n => n.id === edge.from)!;
    const toNode = nodes.find(n => n.id === edge.to)!;

    const dx = toNode.x - fromNode.x;
    const dy = toNode.y - fromNode.y;
    const angle = Math.atan2(dy, dx);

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

    return (
      <g key={`${edge.from}-${edge.to}`}>
        <motion.line
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
          stroke={isIncoming ? '#10b981' : isOutgoing ? '#ef4444' : '#94a3b8'}
          strokeWidth={isIncoming || isOutgoing ? 3 : 2}
          animate={{
            opacity: isIncoming || isOutgoing ? 1 : 0.3
          }}
        />
        <motion.polygon
          points={arrowPoints}
          fill={isIncoming ? '#10b981' : isOutgoing ? '#ef4444' : '#94a3b8'}
          animate={{
            opacity: isIncoming || isOutgoing ? 1 : 0.3
          }}
        />
      </g>
    );
  };

  const degree = getDegree(selectedNode);
  const inDegree = getInDegree(selectedNode);
  const outDegree = getOutDegree(selectedNode);

  const totalInDegree = nodes.reduce((sum, n) => sum + getInDegree(n.id), 0);
  const totalOutDegree = nodes.reduce((sum, n) => sum + getOutDegree(n.id), 0);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          出度、入度
        </h3>
        <p className="text-green-100 text-sm">
          入度 + 出度 = 度数
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            点击节点查看入度和出度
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
              className="mb-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  ⬆️⬇️
                </motion.span>
                <div>
                  <h4 className="font-bold text-green-800 mb-2">度数的分解</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• <strong>入度（InDegree）：</strong>指向该节点的边的数量</li>
                    <li>• <strong>出度（OutDegree）：</strong>从该节点出发的边的数量</li>
                    <li>• <strong>度数（Degree）：</strong>deg = indeg + outdeg</li>
                    <li>• <strong>全局性质：</strong>∑入度 = ∑出度 = 边数</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              节点 {selectedNode} 的入度和出度
            </h4>
            <svg width="400" height="500" className="mx-auto">
              {edges.map(edge => {
                const isIncoming = edge.to === selectedNode;
                const isOutgoing = edge.from === selectedNode;
                return renderArrow(edge, isIncoming, isOutgoing);
              })}

              {nodes.map((node) => {
                const isSelected = selectedNode === node.id;
                return (
                  <motion.g
                    key={node.id}
                    whileHover={{ scale: 1.1 }}
                    onClick={() => setSelectedNode(node.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={35}
                      fill={isSelected ? '#fef3c7' : '#e0f2fe'}
                      stroke={isSelected ? '#f59e0b' : '#3b82f6'}
                      strokeWidth={isSelected ? 4 : 3}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      className="text-lg font-bold pointer-events-none"
                      fill={isSelected ? '#92400e' : '#1e40af'}
                    >
                      {node.id}
                    </text>
                  </motion.g>
                );
              })}

              {selectedNode && (
                <>
                  <motion.text
                    x={200}
                    y={30}
                    textAnchor="middle"
                    className="text-sm font-bold fill-green-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    绿色箭头 = 入度边
                  </motion.text>
                  <motion.text
                    x={200}
                    y={50}
                    textAnchor="middle"
                    className="text-sm font-bold fill-red-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    红色箭头 = 出度边
                  </motion.text>
                </>
              )}
            </svg>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">
              节点 {selectedNode} 的统计
            </h4>

            <div className="space-y-4">
              <motion.div
                key={`degree-${selectedNode}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-lg p-4 border-2 border-blue-400"
              >
                <div className="text-sm font-semibold text-blue-700 mb-2">度数（Degree）</div>
                <div className="text-4xl font-bold text-blue-600">{degree}</div>
                <div className="text-xs text-slate-500 mt-1">总共连接的边数</div>
              </motion.div>

              <motion.div
                key={`indegree-${selectedNode}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-lg p-4 border-2 border-green-400"
              >
                <div className="text-sm font-semibold text-green-700 mb-2">入度（InDegree）</div>
                <div className="text-4xl font-bold text-green-600">{inDegree}</div>
                <div className="text-xs text-slate-500 mt-1">指向该节点的边数</div>
              </motion.div>

              <motion.div
                key={`outdegree-${selectedNode}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-lg p-4 border-2 border-red-400"
              >
                <div className="text-sm font-semibold text-red-700 mb-2">出度（OutDegree）</div>
                <div className="text-4xl font-bold text-red-600">{outDegree}</div>
                <div className="text-xs text-slate-500 mt-1">从该节点出发的边数</div>
              </motion.div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-300">
                <div className="text-xs font-mono text-slate-700">
                  deg({selectedNode}) = indeg({selectedNode}) + outdeg({selectedNode})
                </div>
                <div className="text-lg font-bold text-orange-700 mt-2">
                  {degree} = {inDegree} + {outDegree}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200 mb-6">
          <h4 className="font-semibold text-blue-800 mb-4">所有节点的度数分解</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {nodes.map(node => {
              const deg = getDegree(node.id);
              const inDeg = getInDegree(node.id);
              const outDeg = getOutDegree(node.id);
              return (
                <motion.div
                  key={node.id}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedNode(node.id)}
                  className={`bg-white rounded-lg p-3 border-2 cursor-pointer transition-all ${
                    selectedNode === node.id ? 'border-orange-400 shadow-lg' : 'border-slate-200'
                  }`}
                >
                  <div className="text-center font-bold text-lg text-slate-700 mb-2">
                    节点 {node.id}
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-blue-600">度:</span>
                      <span className="font-bold">{deg}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-600">入度:</span>
                      <span className="font-bold">{inDeg}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-600">出度:</span>
                      <span className="font-bold">{outDeg}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📊 度数定理</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div className="bg-white rounded p-3 border border-purple-200">
                <div className="font-semibold text-purple-700 mb-2">节点度数：</div>
                <div className="font-mono text-xs">deg(v) = indeg(v) + outdeg(v)</div>
              </div>

              <div className="bg-white rounded p-3 border border-pink-200">
                <div className="font-semibold text-pink-700 mb-2">全局性质：</div>
                <div className="font-mono text-xs">∑ indeg(v) = ∑ outdeg(v) = |A|</div>
                <div className="text-xs text-slate-500 mt-2">
                  所有节点的入度之和 = 所有节点的出度之和 = 边数
                </div>
              </div>

              <div className="bg-white rounded p-3 border border-slate-200">
                <div className="font-semibold text-slate-700 mb-2">验证：</div>
                <div className="text-xs space-y-1">
                  <div>总入度 = {totalInDegree}</div>
                  <div>总出度 = {totalOutDegree}</div>
                  <div>边数 = {edges.length}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-green-200">
                <div className="font-semibold text-green-700 mb-1">网页排名：</div>
                <div className="text-xs">• 入度：被多少网页链接（权威性）</div>
                <div className="text-xs">• 出度：链接到多少网页（活跃度）</div>
              </div>

              <div className="bg-white rounded p-3 border border-emerald-200">
                <div className="font-semibold text-emerald-700 mb-1">社交网络：</div>
                <div className="text-xs">• 入度：粉丝数（影响力）</div>
                <div className="text-xs">• 出度：关注数（外向性）</div>
              </div>

              <div className="bg-white rounded p-3 border border-teal-200">
                <div className="font-semibold text-teal-700 mb-1">任务依赖：</div>
                <div className="text-xs">• 入度：前置任务数</div>
                <div className="text-xs">• 出度：后续任务数</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">关键洞察</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• 入度高的节点：受欢迎、权威、被依赖</div>
                <div>• 出度高的节点：活跃、外向、发起者</div>
                <div>• 入度=0：源节点（source），出度=0：汇节点（sink）</div>
                <div>• 整个有向图：入度之和 = 出度之和 = 边数</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
