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

export default function BridgeExplorer() {
  const [selectedEdge, setSelectedEdge] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const nodes: Node[] = [
    { id: 'a', x: 100, y: 200 },
    { id: 'b', x: 200, y: 150 },
    { id: 'c', x: 300, y: 200 },
    { id: 'd', x: 200, y: 300 },
    { id: 'f', x: 400, y: 200 },
    { id: 'g', x: 500, y: 150 },
    { id: 'h', x: 600, y: 200 },
    { id: 'i', x: 500, y: 300 },
    { id: 'l', x: 300, y: 100 }
  ];

  const edges: Edge[] = [
    { from: 'a', to: 'b' },
    { from: 'a', to: 'c' },
    { from: 'b', to: 'c' },
    { from: 'b', to: 'd' },
    { from: 'c', to: 'd' },
    { from: 'c', to: 'l' },
    { from: 'c', to: 'f' },  // 桥
    { from: 'f', to: 'g' },
    { from: 'f', to: 'h' },
    { from: 'g', to: 'h' },
    { from: 'f', to: 'i' },
    { from: 'h', to: 'i' }
  ];

  const getEdgeKey = (edge: Edge) => `${edge.from}-${edge.to}`;

  // 识别桥：移除该边后连通分量数量增加
  const isBridge = (edge: Edge) => {
    const remainingEdges = edges.filter(e => getEdgeKey(e) !== getEdgeKey(edge));
    
    // 计算移除边后的连通分量数
    const visited = new Set<string>();
    let componentCount = 0;

    const dfs = (nodeId: string) => {
      visited.add(nodeId);
      remainingEdges.forEach(e => {
        if (e.from === nodeId && !visited.has(e.to)) {
          dfs(e.to);
        } else if (e.to === nodeId && !visited.has(e.from)) {
          dfs(e.from);
        }
      });
    };

    nodes.forEach(node => {
      if (!visited.has(node.id)) {
        componentCount++;
        dfs(node.id);
      }
    });

    return componentCount > 1;
  };

  const bridges = useMemo(() => {
    return edges.filter(edge => isBridge(edge)).map(getEdgeKey);
  }, []);

  // 识别局部桥：除了该边，两端节点没有共同邻居或路径很长
  const isLocalBridge = (edge: Edge) => {
    // 简化：桥一定是局部桥
    if (isBridge(edge)) return true;

    // 检查两端是否有其他很短的路径
    const otherEdges = edges.filter(e => getEdgeKey(e) !== getEdgeKey(edge));
    
    // BFS检查最短路径长度
    const visited = new Set<string>([edge.from]);
    const queue: {node: string, dist: number}[] = [{node: edge.from, dist: 0}];

    while (queue.length > 0) {
      const {node, dist} = queue.shift()!;
      
      if (node === edge.to) {
        return dist > 2; // 如果最短路径长度>2，认为是局部桥
      }

      otherEdges.forEach(e => {
        if (e.from === node && !visited.has(e.to)) {
          visited.add(e.to);
          queue.push({node: e.to, dist: dist + 1});
        } else if (e.to === node && !visited.has(e.from)) {
          visited.add(e.from);
          queue.push({node: e.from, dist: dist + 1});
        }
      });
    }

    return false;
  };

  const localBridges = useMemo(() => {
    return edges.filter(edge => isLocalBridge(edge)).map(getEdgeKey);
  }, []);

  const getEdgeStyle = (edge: Edge) => {
    const key = getEdgeKey(edge);
    const isBridgeEdge = bridges.includes(key);
    const isLocalBridgeEdge = localBridges.includes(key);
    const isSelected = selectedEdge === key;

    if (isSelected) {
      return { stroke: '#f59e0b', width: 4, opacity: 1 };
    } else if (isBridgeEdge) {
      return { stroke: '#ef4444', width: 3, opacity: 1 };
    } else if (isLocalBridgeEdge) {
      return { stroke: '#f97316', width: 2, opacity: 0.8 };
    } else {
      return { stroke: '#64748b', width: 2, opacity: 0.6 };
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          桥与局部桥
        </h3>
        <p className="text-orange-100 text-sm">
          识别图中的关键边
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            悬停在边上查看详情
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
              className="mb-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">🌉</span>
                <div>
                  <h4 className="font-bold text-orange-800 mb-2">桥的概念</h4>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• <strong>桥：</strong>移除后图变为非连通</li>
                    <li>• <strong>局部桥：</strong>移除后两端距离显著增加</li>
                    <li>• 所有桥都是局部桥，但局部桥未必是桥</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <svg width="700" height="400" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map((edge, idx) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;
                const style = getEdgeStyle(edge);

                return (
                  <line
                    key={idx}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={style.stroke}
                    strokeWidth={style.width}
                    opacity={style.opacity}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedEdge(getEdgeKey(edge))}
                    onMouseLeave={() => setSelectedEdge(null)}
                  />
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={18}
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth={2}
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

            <div className="mt-4 flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-12 h-1 bg-red-500"></div>
                <span className="text-sm text-slate-600">桥</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-1 bg-orange-500"></div>
                <span className="text-sm text-slate-600">局部桥</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-1 bg-slate-500"></div>
                <span className="text-sm text-slate-600">普通边</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border border-red-200">
              <h4 className="font-semibold text-red-800 mb-4">桥 (Bridge)</h4>
              
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-slate-800 mb-2">定义</div>
                  <div className="text-slate-600">
                    移除该边后，图的<strong>连通分量数量增加</strong>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-slate-800 mb-2">识别结果</div>
                  {bridges.length > 0 ? (
                    <div className="space-y-1">
                      {bridges.map(bridge => (
                        <div key={bridge} className="text-red-600 font-mono">
                          {bridge}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-slate-500">无桥</div>
                  )}
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-slate-800 mb-2">重要性</div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>• 网络中的<strong>单点故障</strong></div>
                    <div>• 关键基础设施</div>
                    <div>• 需要冗余保护</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-semibold text-orange-800 mb-4">局部桥</h4>
              
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-slate-800 mb-2">定义</div>
                  <div className="text-slate-600">
                    移除后两端节点间<strong>距离显著增加</strong>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-slate-800 mb-2">识别结果</div>
                  {localBridges.length > 0 ? (
                    <div className="text-slate-600">
                      共 {localBridges.length} 条局部桥
                    </div>
                  ) : (
                    <div className="text-slate-500">无局部桥</div>
                  )}
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-slate-800 mb-2">关系</div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>✓ 所有<strong>桥</strong>都是局部桥</div>
                    <div>✗ 局部桥未必是桥</div>
                  </div>
                </div>
              </div>
            </div>

            {selectedEdge && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200"
              >
                <div className="font-semibold text-blue-800 mb-2">
                  选中边: {selectedEdge}
                </div>
                <div className="text-sm text-blue-700 space-y-1">
                  <div>
                    类型: {bridges.includes(selectedEdge) ? '桥' : localBridges.includes(selectedEdge) ? '局部桥（非桥）' : '普通边'}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
