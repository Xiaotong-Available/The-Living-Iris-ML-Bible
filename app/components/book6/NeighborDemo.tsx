'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NeighborDemo() {
  const nodes = [
    { id: 'a', x: 200, y: 100 },
    { id: 'b', x: 100, y: 250 },
    { id: 'c', x: 300, y: 250 }
  ];

  const edges = [
    { from: 'b', to: 'a' },
    { from: 'a', to: 'c' }
  ];

  const [selectedNode, setSelectedNode] = useState<string>('a');
  const [showGuide, setShowGuide] = useState(false);

  const getPredecessors = (nodeId: string) => {
    return edges.filter(e => e.to === nodeId).map(e => e.from);
  };

  const getSuccessors = (nodeId: string) => {
    return edges.filter(e => e.from === nodeId).map(e => e.to);
  };

  const getAllNeighbors = (nodeId: string) => {
    const preds = getPredecessors(nodeId);
    const succs = getSuccessors(nodeId);
    return [...new Set([...preds, ...succs])];
  };

  const predecessors = getPredecessors(selectedNode);
  const successors = getSuccessors(selectedNode);
  const allNeighbors = getAllNeighbors(selectedNode);

  const renderArrow = (edge: typeof edges[0]) => {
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

    const isPredecessor = edge.to === selectedNode;
    const isSuccessor = edge.from === selectedNode;

    return (
      <g key={`${edge.from}-${edge.to}`}>
        <motion.line
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
          stroke={isPredecessor ? '#10b981' : isSuccessor ? '#ef4444' : '#94a3b8'}
          strokeWidth={isPredecessor || isSuccessor ? 3 : 2}
          animate={{
            opacity: isPredecessor || isSuccessor ? 1 : 0.3
          }}
        />
        <motion.polygon
          points={arrowPoints}
          fill={isPredecessor ? '#10b981' : isSuccessor ? '#ef4444' : '#94a3b8'}
          animate={{
            opacity: isPredecessor || isSuccessor ? 1 : 0.3
          }}
        />
        
        {isPredecessor && (
          <motion.text
            x={(startX + endX) / 2}
            y={(startY + endY) / 2 - 10}
            textAnchor="middle"
            className="text-xs font-bold fill-green-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Predecessor
          </motion.text>
        )}
        
        {isSuccessor && (
          <motion.text
            x={(startX + endX) / 2}
            y={(startY + endY) / 2 + 20}
            textAnchor="middle"
            className="text-xs font-bold fill-red-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Successor
          </motion.text>
        )}
      </g>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          邻居：上家、下家
        </h3>
        <p className="text-purple-100 text-sm">
          有向图中邻居分为入度邻居和出度邻居
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            点击节点查看上家和下家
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
                  animate={{ x: [-5, 5, -5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  👥
                </motion.span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">有向图中的邻居</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• <strong>入度邻居（Predecessor/上家）：</strong>指向该节点的节点</li>
                    <li>• <strong>出度邻居（Successor/下家）：</strong>该节点指向的节点</li>
                    <li>• <strong>所有邻居：</strong>入度邻居 + 出度邻居</li>
                    <li>• <strong>方向性：</strong>必须考虑边的方向</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              节点 {selectedNode} 的邻居关系
            </h4>
            <svg width="400" height="350" className="mx-auto">
              {edges.map(edge => renderArrow(edge))}

              {nodes.map((node) => {
                const isSelected = selectedNode === node.id;
                const isPredecessor = predecessors.includes(node.id);
                const isSuccessor = successors.includes(node.id);

                let fillColor = '#e0f2fe';
                let strokeColor = '#3b82f6';

                if (isSelected) {
                  fillColor = '#fef3c7';
                  strokeColor = '#f59e0b';
                } else if (isPredecessor) {
                  fillColor = '#d1fae5';
                  strokeColor = '#10b981';
                } else if (isSuccessor) {
                  fillColor = '#fecaca';
                  strokeColor = '#ef4444';
                }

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
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 4 : 3}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      className="text-lg font-bold pointer-events-none"
                      fill={isSelected ? '#92400e' : isPredecessor ? '#047857' : isSuccessor ? '#991b1b' : '#1e40af'}
                    >
                      {node.id}
                    </text>
                    
                    {isPredecessor && (
                      <text
                        x={node.x}
                        y={node.y - 50}
                        textAnchor="middle"
                        className="text-xs font-bold fill-green-600"
                      >
                        上家
                      </text>
                    )}
                    
                    {isSuccessor && (
                      <text
                        x={node.x}
                        y={node.y + 65}
                        textAnchor="middle"
                        className="text-xs font-bold fill-red-600"
                      >
                        下家
                      </text>
                    )}
                  </motion.g>
                );
              })}
            </svg>

            <div className="mt-4 flex gap-4 justify-center text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-100 border-2 border-green-500"></div>
                <span>入度邻居（上家）</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-100 border-2 border-red-500"></div>
                <span>出度邻居（下家）</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">
              节点 {selectedNode} 的邻居统计
            </h4>

            <div className="space-y-4">
              <motion.div
                key={`all-${selectedNode}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-lg p-4 border-2 border-purple-400"
              >
                <div className="text-sm font-semibold text-purple-700 mb-2">所有邻居</div>
                <div className="flex gap-2 flex-wrap">
                  {allNeighbors.length > 0 ? (
                    allNeighbors.map(n => (
                      <span key={n} className="px-3 py-1 bg-purple-100 text-purple-700 rounded font-semibold">
                        {n}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-sm">无邻居（孤立点）</span>
                  )}
                </div>
                <div className="text-xs text-slate-500 mt-2">
                  共 {allNeighbors.length} 个邻居
                </div>
              </motion.div>

              <motion.div
                key={`pred-${selectedNode}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-lg p-4 border-2 border-green-400"
              >
                <div className="text-sm font-semibold text-green-700 mb-2">入度邻居（上家/Predecessor）</div>
                <div className="flex gap-2 flex-wrap">
                  {predecessors.length > 0 ? (
                    predecessors.map(n => (
                      <span key={n} className="px-3 py-1 bg-green-100 text-green-700 rounded font-semibold">
                        {n}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-sm">无</span>
                  )}
                </div>
                <div className="text-xs text-slate-500 mt-2">
                  指向节点 {selectedNode} 的节点
                </div>
              </motion.div>

              <motion.div
                key={`succ-${selectedNode}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-lg p-4 border-2 border-red-400"
              >
                <div className="text-sm font-semibold text-red-700 mb-2">出度邻居（下家/Successor）</div>
                <div className="flex gap-2 flex-wrap">
                  {successors.length > 0 ? (
                    successors.map(n => (
                      <span key={n} className="px-3 py-1 bg-red-100 text-red-700 rounded font-semibold">
                        {n}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-sm">无</span>
                  )}
                </div>
                <div className="text-xs text-slate-500 mt-2">
                  节点 {selectedNode} 指向的节点
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {nodes.map(node => {
            const preds = getPredecessors(node.id);
            const succs = getSuccessors(node.id);
            const neighs = getAllNeighbors(node.id);
            
            return (
              <motion.div
                key={node.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedNode(node.id)}
                className={`bg-white rounded-lg p-4 border-2 cursor-pointer transition-all ${
                  selectedNode === node.id ? 'border-purple-400 shadow-lg' : 'border-slate-200'
                }`}
              >
                <div className="text-center font-bold text-lg text-slate-700 mb-3">
                  节点 {node.id}
                </div>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-purple-600 font-semibold">全部邻居:</span>
                    <div className="mt-1">{neighs.length > 0 ? neighs.join(', ') : '无'}</div>
                  </div>
                  <div>
                    <span className="text-green-600 font-semibold">上家:</span>
                    <div className="mt-1">{preds.length > 0 ? preds.join(', ') : '无'}</div>
                  </div>
                  <div>
                    <span className="text-red-600 font-semibold">下家:</span>
                    <div className="mt-1">{succs.length > 0 ? succs.join(', ') : '无'}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 NetworkX 方法</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-blue-200 font-mono">
                <div className="font-semibold mb-1">全部邻居：</div>
                <div>list(nx.all_neighbors(G, 'a'))</div>
              </div>

              <div className="bg-white rounded p-3 border border-cyan-200 font-mono">
                <div className="font-semibold mb-1">出度邻居：</div>
                <div>list(G.neighbors('a'))</div>
                <div>list(G.successors('a'))</div>
              </div>

              <div className="bg-white rounded p-3 border border-teal-200 font-mono">
                <div className="font-semibold mb-1">入度邻居：</div>
                <div>list(G.predecessors('a'))</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 实际应用</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-green-200">
                <div className="font-semibold text-green-700 mb-1">社交网络：</div>
                <div className="text-xs">• 上家：关注我的人（粉丝）</div>
                <div className="text-xs">• 下家：我关注的人</div>
              </div>

              <div className="bg-white rounded p-3 border border-emerald-200">
                <div className="font-semibold text-emerald-700 mb-1">引用网络：</div>
                <div className="text-xs">• 上家：引用我的论文</div>
                <div className="text-xs">• 下家：我引用的论文</div>
              </div>

              <div className="bg-white rounded p-3 border border-teal-200">
                <div className="font-semibold text-teal-700 mb-1">工作流：</div>
                <div className="text-xs">• 上家：前置任务</div>
                <div className="text-xs">• 下家：后续任务</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">关键区别</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>无向图：</strong>邻居关系是对称的，a的邻居是b，则b的邻居也是a</div>
                <div>• <strong>有向图：</strong>邻居关系不对称，需要区分上家和下家</div>
                <div>• <strong>术语：</strong>Predecessor（前驱/上家），Successor（后继/下家）</div>
                <div>• <strong>理解：</strong>上家指向我，我指向下家</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
