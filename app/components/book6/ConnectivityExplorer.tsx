'use client';
import React, { useState, useMemo } from 'react';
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

export default function ConnectivityExplorer() {
  const [selectedEdge, setSelectedEdge] = useState<string | null>(null);
  const [removedEdges, setRemovedEdges] = useState<Set<string>>(new Set());
  const [showGuide, setShowGuide] = useState(false);

  // 定义节点
  const nodes: Node[] = [
    { id: 'a', x: 100, y: 150 },
    { id: 'b', x: 150, y: 250 },
    { id: 'c', x: 250, y: 200 },
    { id: 'd', x: 350, y: 250 },
    { id: 'e', x: 450, y: 150 },
    { id: 'f', x: 250, y: 350 },
    { id: 'g', x: 350, y: 100 },
    { id: 'h', x: 200, y: 100 },
    { id: 'i', x: 400, y: 350 },
    { id: 'j', x: 100, y: 400 },
    { id: 'k', x: 200, y: 450 },
    { id: 'l', x: 300, y: 100 }
  ];

  // 定义边
  const allEdges: Edge[] = [
    { from: 'a', to: 'b' },
    { from: 'a', to: 'c' },
    { from: 'b', to: 'c' },
    { from: 'c', to: 'd' },
    { from: 'd', to: 'f' },
    { from: 'c', to: 'g' },
    { from: 'c', to: 'h' },
    { from: 'g', to: 'i' },
    { from: 'h', to: 'l' },
    { from: 'j', to: 'k' },
  ];

  const getEdgeKey = (edge: Edge) => `${edge.from}-${edge.to}`;

  // 获取当前可用的边
  const activeEdges = useMemo(() => {
    return allEdges.filter(edge => !removedEdges.has(getEdgeKey(edge)));
  }, [removedEdges]);

  // 使用BFS检查连通性
  const findConnectedComponents = () => {
    const visited = new Set<string>();
    const components: string[][] = [];

    const bfs = (start: string) => {
      const queue = [start];
      const component: string[] = [];
      visited.add(start);

      while (queue.length > 0) {
        const current = queue.shift()!;
        component.push(current);

        activeEdges.forEach(edge => {
          if (edge.from === current && !visited.has(edge.to)) {
            visited.add(edge.to);
            queue.push(edge.to);
          } else if (edge.to === current && !visited.has(edge.from)) {
            visited.add(edge.from);
            queue.push(edge.from);
          }
        });
      }

      return component;
    };

    nodes.forEach(node => {
      if (!visited.has(node.id)) {
        const component = bfs(node.id);
        components.push(component);
      }
    });

    return components;
  };

  const components = findConnectedComponents();
  const isConnected = components.length === 1;

  // 检查从源节点到目标节点是否有路径
  const hasPath = (from: string, to: string) => {
    const visited = new Set<string>();
    const queue = [from];
    visited.add(from);

    while (queue.length > 0) {
      const current = queue.shift()!;
      if (current === to) return true;

      activeEdges.forEach(edge => {
        if (edge.from === current && !visited.has(edge.to)) {
          visited.add(edge.to);
          queue.push(edge.to);
        } else if (edge.to === current && !visited.has(edge.from)) {
          visited.add(edge.from);
          queue.push(edge.from);
        }
      });
    }

    return false;
  };

  const getNodeColor = (nodeId: string) => {
    const componentIndex = components.findIndex(comp => comp.includes(nodeId));
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
    return colors[componentIndex % colors.length];
  };

  const toggleEdge = (edge: Edge) => {
    const key = getEdgeKey(edge);
    const newRemoved = new Set(removedEdges);
    
    if (newRemoved.has(key)) {
      newRemoved.delete(key);
    } else {
      newRemoved.add(key);
    }
    
    setRemovedEdges(newRemoved);
    setSelectedEdge(null);
  };

  const resetGraph = () => {
    setRemovedEdges(new Set());
    setSelectedEdge(null);
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          连通性探索
        </h3>
        <p className="text-blue-100 text-sm">
          交互式探索图的连通性
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            点击边可以添加/移除，观察连通性变化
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
                <span className="text-3xl">🔗</span>
                <div>
                  <h4 className="font-bold text-blue-800 mb-2">连通性概念</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>连通：</strong>两个节点间存在路径</li>
                    <li>• <strong>连通图：</strong>任意两节点都可达</li>
                    <li>• <strong>连通分量：</strong>最大连通子图</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <svg width="550" height="500" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {allEdges.map((edge, idx) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;
                const isRemoved = removedEdges.has(getEdgeKey(edge));
                const isSelected = selectedEdge === getEdgeKey(edge);

                return (
                  <line
                    key={idx}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={isRemoved ? '#cbd5e1' : isSelected ? '#f59e0b' : '#64748b'}
                    strokeWidth={isRemoved ? 1 : isSelected ? 4 : 2}
                    strokeDasharray={isRemoved ? '4,4' : '0'}
                    className="cursor-pointer"
                    style={{ opacity: isRemoved ? 0.3 : 1 }}
                    onMouseEnter={() => setSelectedEdge(getEdgeKey(edge))}
                    onMouseLeave={() => setSelectedEdge(null)}
                    onClick={() => toggleEdge(edge)}
                  />
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={20}
                    fill={getNodeColor(node.id)}
                    stroke="white"
                    strokeWidth={3}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    className="text-sm font-bold fill-white"
                  >
                    {node.id}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-4 flex gap-2">
              <button
                onClick={resetGraph}
                className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-300"
              >
                重置图
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-4">连通性分析</h4>
              
              <div className="space-y-3">
                <div className={`p-3 rounded-lg ${isConnected ? 'bg-green-100 border border-green-300' : 'bg-red-100 border border-red-300'}`}>
                  <div className="font-semibold text-slate-800 mb-1">
                    图的连通性
                  </div>
                  <div className={`text-sm ${isConnected ? 'text-green-700' : 'text-red-700'}`}>
                    {isConnected ? '✓ 连通图' : '✗ 非连通图'}
                  </div>
                </div>

                <div className="p-3 bg-white rounded-lg border">
                  <div className="font-semibold text-slate-800 mb-2">
                    连通分量数量: {components.length}
                  </div>
                  <div className="space-y-2">
                    {components.map((comp, idx) => (
                      <div key={idx} className="text-sm">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: getNodeColor(comp[0]) }}
                          />
                          <span className="font-semibold">分量 {idx + 1}:</span>
                          <span className="text-slate-600">{comp.join(', ')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-white rounded-lg border">
                  <div className="font-semibold text-slate-800 mb-2">边的状态</div>
                  <div className="text-sm text-slate-600">
                    <div>活动边: {activeEdges.length}</div>
                    <div>已移除: {removedEdges.size}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-semibold text-orange-800 mb-4">路径检查</h4>
              
              <div className="space-y-2 text-sm">
                <div className="p-2 bg-white rounded border">
                  a → i: {hasPath('a', 'i') ? '✓ 可达' : '✗ 不可达'}
                </div>
                <div className="p-2 bg-white rounded border">
                  a → e: {hasPath('a', 'e') ? '✓ 可达' : '✗ 不可达'}
                </div>
                <div className="p-2 bg-white rounded border">
                  j → k: {hasPath('j', 'k') ? '✓ 可达' : '✗ 不可达'}
                </div>
                <div className="p-2 bg-white rounded border">
                  a → k: {hasPath('a', 'k') ? '✓ 可达' : '✗ 不可达'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
