'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Node {
  id: string;
  x: number;
  y: number;
}

interface Edge {
  from: string;
  to: string;
}

export default function GraphBasicsExplorer() {
  const [nodes, setNodes] = useState<Node[]>([
    { id: 'a', x: 200, y: 100 },
    { id: 'b', x: 100, y: 250 },
    { id: 'c', x: 300, y: 250 },
    { id: 'd', x: 200, y: 400 }
  ]);

  const [edges, setEdges] = useState<Edge[]>([
    { from: 'a', to: 'b' },
    { from: 'a', to: 'c' },
    { from: 'b', to: 'c' },
    { from: 'b', to: 'd' },
    { from: 'c', to: 'd' }
  ]);

  const [selectedNode, setSelectedNode] = useState<string | null>('a');
  const [showGuide, setShowGuide] = useState(false);
  const [draggedNode, setDraggedNode] = useState<string | null>(null);

  const getDegree = (nodeId: string) => {
    return edges.filter(e => e.from === nodeId || e.to === nodeId).length;
  };

  const getNeighbors = (nodeId: string) => {
    const neighbors: string[] = [];
    edges.forEach(e => {
      if (e.from === nodeId) neighbors.push(e.to);
      if (e.to === nodeId) neighbors.push(e.from);
    });
    return [...new Set(neighbors)];
  };

  const toggleEdge = (from: string, to: string) => {
    const edgeExists = edges.some(
      e => (e.from === from && e.to === to) || (e.from === to && e.to === from)
    );

    if (edgeExists) {
      setEdges(edges.filter(
        e => !((e.from === from && e.to === to) || (e.from === to && e.to === from))
      ));
    } else {
      setEdges([...edges, { from, to }]);
    }
  };

  const handleMouseDown = (nodeId: string, e: React.MouseEvent) => {
    e.preventDefault();
    setDraggedNode(nodeId);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!draggedNode) return;
    
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setNodes(nodes.map(n => 
      n.id === draggedNode ? { ...n, x, y } : n
    ));
  };

  const handleMouseUp = () => {
    setDraggedNode(null);
  };

  const order = nodes.length;
  const size = edges.length;
  const degree = selectedNode ? getDegree(selectedNode) : 0;
  const neighbors = selectedNode ? getNeighbors(selectedNode) : [];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          无向图基础：节点、边、度、邻居
        </h3>
        <p className="text-blue-100 text-sm">
          交互式探索图的核心概念
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            点击节点查看信息 | 拖拽节点调整布局 | 点击节点对添加/删除边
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
              className="mb-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  🎯
                </motion.span>
                <div>
                  <h4 className="font-bold text-blue-800 mb-2">图论基础概念</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>阶（Order）：</strong>图的节点总数 n</li>
                    <li>• <strong>大小（Size）：</strong>图的边总数 m</li>
                    <li>• <strong>度（Degree）：</strong>与节点相连的边数量</li>
                    <li>• <strong>邻居（Neighbors）：</strong>通过一条边直接相连的节点</li>
                    <li>• <strong>端点：</strong>度数为1的节点</li>
                    <li>• <strong>孤立点：</strong>度数为0的节点</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">图的可视化</h4>
            <svg 
              width="400" 
              height="500" 
              className="mx-auto cursor-move"
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <AnimatePresence>
                {edges.map((edge, idx) => {
                  const fromNode = nodes.find(n => n.id === edge.from);
                  const toNode = nodes.find(n => n.id === edge.to);
                  if (!fromNode || !toNode) return null;

                  const isHighlighted = selectedNode === edge.from || selectedNode === edge.to;

                  return (
                    <motion.line
                      key={`${edge.from}-${edge.to}`}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={isHighlighted ? '#3b82f6' : '#94a3b8'}
                      strokeWidth={isHighlighted ? 3 : 2}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ pathLength: 0, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  );
                })}
              </AnimatePresence>

              {nodes.map((node) => {
                const isSelected = selectedNode === node.id;
                const isNeighbor = selectedNode ? neighbors.includes(node.id) : false;
                const nodeDegree = getDegree(node.id);

                return (
                  <g key={node.id}>
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={35}
                      fill={isSelected ? '#3b82f6' : isNeighbor ? '#10b981' : '#e0f2fe'}
                      stroke={isSelected ? '#1e40af' : isNeighbor ? '#059669' : '#3b82f6'}
                      strokeWidth={3}
                      className="cursor-pointer"
                      onClick={() => setSelectedNode(node.id)}
                      onMouseDown={(e) => handleMouseDown(node.id, e)}
                      whileHover={{ scale: 1.1 }}
                      animate={{
                        scale: isSelected ? 1.15 : 1,
                      }}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      className="text-lg font-bold pointer-events-none"
                      fill={isSelected || isNeighbor ? 'white' : '#1e40af'}
                    >
                      {node.id}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 55}
                      textAnchor="middle"
                      className="text-xs font-semibold fill-slate-600"
                    >
                      度: {nodeDegree}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 flex gap-2 flex-wrap justify-center">
              {nodes.map(n1 => 
                nodes.filter(n2 => n1.id < n2.id).map(n2 => {
                  const hasEdge = edges.some(
                    e => (e.from === n1.id && e.to === n2.id) || (e.from === n2.id && e.to === n1.id)
                  );
                  return (
                    <motion.button
                      key={`${n1.id}-${n2.id}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleEdge(n1.id, n2.id)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        hasEdge 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                      }`}
                    >
                      {n1.id}{n2.id}
                    </motion.button>
                  );
                })
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">图的统计信息</h4>
            
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm text-purple-700 font-semibold mb-2">全局属性</div>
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

              {selectedNode && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-lg p-4 border-2 border-blue-400"
                >
                  <div className="text-sm text-blue-700 font-semibold mb-2">
                    节点 {selectedNode} 的属性
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">度（Degree）：</span>
                      <span className="font-bold text-blue-700">{degree}</span>
                    </div>
                    <div>
                      <span className="text-slate-600">邻居（Neighbors）：</span>
                      <div className="mt-1 flex gap-2 flex-wrap">
                        {neighbors.map(n => (
                          <span key={n} className="px-2 py-1 bg-green-100 text-green-700 rounded font-semibold text-xs">
                            {n}
                          </span>
                        ))}
                        {neighbors.length === 0 && (
                          <span className="text-slate-400 text-xs">无邻居（孤立点）</span>
                        )}
                      </div>
                    </div>
                    <div className="mt-2 p-2 bg-blue-50 rounded text-xs">
                      {degree === 0 && <span className="text-orange-600 font-semibold">🔴 孤立点</span>}
                      {degree === 1 && <span className="text-green-600 font-semibold">🟢 端点</span>}
                      {degree > 1 && <span className="text-blue-600">普通节点</span>}
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm text-purple-700 font-semibold mb-2">所有节点的度</div>
                <div className="space-y-1 text-xs">
                  {nodes.map(node => {
                    const deg = getDegree(node.id);
                    return (
                      <div key={node.id} className="flex justify-between items-center">
                        <span className="text-slate-600">deg({node.id}):</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-slate-200 rounded-full h-2">
                            <div 
                              className="bg-purple-500 h-2 rounded-full transition-all"
                              style={{ width: `${(deg / nodes.length) * 100}%` }}
                            />
                          </div>
                          <span className="font-bold text-purple-700 w-6">{deg}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📊 图的表示</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>G = (V, E)</strong></div>
              <div>• <strong>节点集 V(G)：</strong>{`{${nodes.map(n => n.id).join(', ')}}`}</div>
              <div>• <strong>边集 E(G)：</strong>{`{${edges.map(e => `${e.from}${e.to}`).join(', ')}}`}</div>
              <div className="mt-2 pt-2 border-t border-blue-200">
                <strong>性质：</strong>
                <div className="ml-2 mt-1">
                  <div>- 边无方向：(a,b) = (b,a)</div>
                  <div>- 最大边数：n(n-1)/2 = {nodes.length * (nodes.length - 1) / 2}</div>
                  <div>- 当前边数：{size}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 度的性质</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>度数总和定理：</strong></div>
              <div className="ml-2">∑deg(v) = 2m</div>
              <div className="ml-2 text-slate-600">
                所有节点的度之和 = {nodes.reduce((sum, n) => sum + getDegree(n.id), 0)}
              </div>
              <div className="ml-2 text-slate-600">
                边数的2倍 = {2 * size}
              </div>
              <div className="mt-2 pt-2 border-t border-green-200">
                <strong>特殊节点：</strong>
                <div className="ml-2 mt-1">
                  <div>- <strong>孤立点：</strong>度=0，无邻居</div>
                  <div>- <strong>端点：</strong>度=1，一个邻居</div>
                  <div>- <strong>最大度：</strong>最多 n-1 个邻居</div>
                </div>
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
                <div>• <strong>点击节点：</strong>查看该节点的度和邻居信息</div>
                <div>• <strong>拖拽节点：</strong>调整图的布局，观察连接关系</div>
                <div>• <strong>点击边按钮：</strong>添加/删除边，观察度数变化</div>
                <div>• <strong>观察特殊节点：</strong>创建孤立点（删除所有边）或端点（只保留一条边）</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
