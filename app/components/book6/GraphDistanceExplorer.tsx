'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
}

interface Edge {
  from: number;
  to: number;
}

export default function GraphDistanceExplorer() {
  const [showGuide, setShowGuide] = useState(false);
  const [selectedNode, setSelectedNode] = useState<number | null>(null);

  // 空手道俱乐部图的简化版本（主要节点）
  const nodes: Node[] = [
    { id: 0, x: 200, y: 200, label: '0' },
    { id: 1, x: 300, y: 150, label: '1' },
    { id: 2, x: 350, y: 220, label: '2' },
    { id: 3, x: 400, y: 200, label: '3' },
    { id: 33, x: 250, y: 280, label: '33' },
    { id: 32, x: 350, y: 300, label: '32' },
    { id: 8, x: 150, y: 250, label: '8' },
    { id: 13, x: 420, y: 280, label: '13' },
  ];

  const edges: Edge[] = [
    { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 },
    { from: 0, to: 33 }, { from: 0, to: 8 },
    { from: 1, to: 2 }, { from: 1, to: 3 },
    { from: 2, to: 3 }, { from: 2, to: 32 }, { from: 2, to: 33 },
    { from: 3, to: 32 }, { from: 3, to: 13 },
    { from: 32, to: 33 },
  ];

  // BFS计算距离
  const calculateDistances = (from: number): Map<number, number> => {
    const distances = new Map<number, number>();
    const queue: number[] = [from];
    distances.set(from, 0);

    while (queue.length > 0) {
      const current = queue.shift()!;
      const currentDist = distances.get(current)!;

      edges.forEach(edge => {
        let neighbor: number | null = null;
        if (edge.from === current) neighbor = edge.to;
        else if (edge.to === current) neighbor = edge.from;

        if (neighbor !== null && !distances.has(neighbor)) {
          distances.set(neighbor, currentDist + 1);
          queue.push(neighbor);
        }
      });
    }

    return distances;
  };

  // 计算离心率
  const eccentricities = useMemo(() => {
    const result = new Map<number, number>();
    nodes.forEach(node => {
      const distances = calculateDistances(node.id);
      const maxDist = Math.max(...Array.from(distances.values()));
      result.set(node.id, maxDist);
    });
    return result;
  }, []);

  const radius = Math.min(...Array.from(eccentricities.values()));
  const diameter = Math.max(...Array.from(eccentricities.values()));
  const centerNodes = nodes.filter(n => eccentricities.get(n.id) === radius);
  const peripheryNodes = nodes.filter(n => eccentricities.get(n.id) === diameter);

  const distances = selectedNode !== null ? calculateDistances(selectedNode) : null;

  const getNodeColor = (nodeId: number) => {
    if (selectedNode === null) {
      const ecc = eccentricities.get(nodeId)!;
      if (ecc === radius) return '#10b981'; // 中心点
      if (ecc === diameter) return '#ef4444'; // 边缘点
      return '#f59e0b'; // 中间
    } else {
      if (nodeId === selectedNode) return '#3b82f6';
      const dist = distances?.get(nodeId);
      if (dist === undefined) return '#cbd5e1';
      const colors = ['#10b981', '#84cc16', '#f59e0b', '#ef4444', '#991b1b'];
      return colors[Math.min(dist, colors.length - 1)];
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          图距离与离心率
        </h3>
        <p className="text-purple-100 text-sm">
          交互式探索图距离度量
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            点击节点查看到其他节点的距离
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
                <span className="text-3xl">📏</span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">距离度量概念</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• <strong>图距离：</strong>两节点间最短路径的长度</li>
                    <li>• <strong>离心率：</strong>节点到所有其他节点的最大距离</li>
                    <li>• <strong>图直径：</strong>所有离心率的最大值</li>
                    <li>• <strong>图半径：</strong>所有离心率的最小值</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <svg width="100%" height="400" viewBox="0 0 500 400" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map((edge, idx) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;
                return (
                  <line
                    key={idx}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="#94a3b8"
                    strokeWidth={2}
                  />
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => {
                const dist = selectedNode !== null ? distances?.get(node.id) : null;
                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={25}
                      fill={getNodeColor(node.id)}
                      stroke="white"
                      strokeWidth={3}
                      className="cursor-pointer hover:opacity-80"
                      onClick={() => setSelectedNode(node.id === selectedNode ? null : node.id)}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      className="text-sm font-bold fill-white pointer-events-none"
                    >
                      {node.label}
                    </text>
                    {dist !== null && dist !== undefined && (
                      <text
                        x={node.x}
                        y={node.y - 35}
                        textAnchor="middle"
                        className="text-xs font-bold fill-blue-600"
                      >
                        d = {dist}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 flex gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                <span>中心点</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                <span>中间节点</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500"></div>
                <span>边缘点</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-4">图的全局度量</h4>
              
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-white rounded border">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-green-700">图半径 (Radius)</span>
                    <span className="text-2xl font-bold text-green-600">{radius}</span>
                  </div>
                  <div className="text-xs text-slate-600">
                    所有离心率的最小值
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-red-700">图直径 (Diameter)</span>
                    <span className="text-2xl font-bold text-red-600">{diameter}</span>
                  </div>
                  <div className="text-xs text-slate-600">
                    所有离心率的最大值（最长最短路径）
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">中心点 (Center)</div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>离心率 = 图半径的节点</div>
                    <div className="font-mono">
                      {centerNodes.map(n => n.label).join(', ')}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-red-700 mb-2">边缘点 (Periphery)</div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>离心率 = 图直径的节点</div>
                    <div className="font-mono">
                      {peripheryNodes.map(n => n.label).join(', ')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-4">离心率统计</h4>
              
              <div className="space-y-2 text-sm">
                {nodes.map(node => (
                  <div key={node.id} className="flex items-center justify-between p-2 bg-white rounded border">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: getNodeColor(node.id) }}
                      />
                      <span className="font-semibold">节点 {node.label}</span>
                    </div>
                    <span className="font-mono text-slate-600">
                      e = {eccentricities.get(node.id)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {selectedNode !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200"
              >
                <div className="font-semibold text-blue-800 mb-2">
                  从节点 {nodes.find(n => n.id === selectedNode)?.label} 出发
                </div>
                <div className="text-sm text-blue-700">
                  彩色显示到各节点的最短距离
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
