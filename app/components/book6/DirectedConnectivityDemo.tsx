'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Node {
  id: number;
  x: number;
  y: number;
}

interface DirectedEdge {
  from: number;
  to: number;
}

export default function DirectedConnectivityDemo() {
  const [showGuide, setShowGuide] = useState(false);

  // 强连通图示例
  const strongNodes: Node[] = [
    { id: 0, x: 150, y: 150 },
    { id: 1, x: 300, y: 100 },
    { id: 2, x: 400, y: 200 },
    { id: 3, x: 300, y: 300 },
    { id: 4, x: 150, y: 250 }
  ];

  const strongEdges: DirectedEdge[] = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 4, to: 0 },
    { from: 0, to: 2 },
    { from: 1, to: 3 }
  ];

  // 弱连通图示例
  const weakNodes: Node[] = [
    { id: 0, x: 150, y: 150 },
    { id: 1, x: 300, y: 100 },
    { id: 2, x: 400, y: 200 },
    { id: 3, x: 300, y: 300 },
    { id: 4, x: 150, y: 250 }
  ];

  const weakEdges: DirectedEdge[] = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 4, to: 3 },
    { from: 0, to: 4 }
  ];

  const renderGraph = (nodes: Node[], edges: DirectedEdge[], title: string, isStrong: boolean) => {
    return (
      <div className="border rounded-xl p-4">
        <div className="text-center mb-2">
          <span className={`font-semibold ${isStrong ? 'text-green-600' : 'text-blue-600'}`}>
            {title}
          </span>
        </div>
        <svg width="550" height="400" className="bg-white rounded-lg">
          <defs>
            <marker
              id={`arrowhead-${isStrong ? 'strong' : 'weak'}`}
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path 
                d="M0,0 L0,6 L9,3 z" 
                fill={isStrong ? '#10b981' : '#3b82f6'} 
              />
            </marker>
          </defs>

          {/* 绘制边 */}
          {edges.map((edge, idx) => {
            const fromNode = nodes.find(n => n.id === edge.from)!;
            const toNode = nodes.find(n => n.id === edge.to)!;
            
            // 计算箭头的起止点（考虑节点半径）
            const dx = toNode.x - fromNode.x;
            const dy = toNode.y - fromNode.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            const unitX = dx / length;
            const unitY = dy / length;
            
            const startX = fromNode.x + unitX * 25;
            const startY = fromNode.y + unitY * 25;
            const endX = toNode.x - unitX * 25;
            const endY = toNode.y - unitY * 25;

            return (
              <line
                key={idx}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke={isStrong ? '#10b981' : '#3b82f6'}
                strokeWidth={2}
                markerEnd={`url(#arrowhead-${isStrong ? 'strong' : 'weak'})`}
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
                fill={isStrong ? '#10b981' : '#3b82f6'}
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
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          有向图的连通性
        </h3>
        <p className="text-purple-100 text-sm">
          强连通 vs 弱连通
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            对比强连通和弱连通的区别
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
                <span className="text-3xl">🔄</span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">有向图连通性</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• <strong>强连通：</strong>任意两点间存在双向路径</li>
                    <li>• <strong>弱连通：</strong>忽略方向后图连通</li>
                    <li>• 强连通 → 弱连通，但反之不成立</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {renderGraph(strongNodes, strongEdges, '强连通图', true)}
          {renderGraph(weakNodes, weakEdges, '弱连通图', false)}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-semibold text-green-800 mb-4">强连通 (Strongly Connected)</h4>
            
            <div className="space-y-3 text-sm text-slate-700">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2">定义</div>
                <div className="text-xs space-y-1">
                  <div>• 图中<strong>任意两节点</strong>都互相可达</div>
                  <div>• 从u到v有路径，<strong>且</strong>从v到u也有路径</div>
                  <div>• 考虑边的<strong>方向</strong></div>
                </div>
              </div>

              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2">判定方法</div>
                <div className="text-xs space-y-1">
                  <div>1. 从任一节点DFS，检查能否到达所有节点</div>
                  <div>2. 反转所有边，再次DFS</div>
                  <div>3. 两次都能到达所有节点 → 强连通</div>
                </div>
              </div>

              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2">特点</div>
                <div className="text-xs space-y-1">
                  <div>• 条件<strong>严格</strong></div>
                  <div>• 要求双向可达</div>
                  <div>• 常含环路结构</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-4">弱连通 (Weakly Connected)</h4>
            
            <div className="space-y-3 text-sm text-slate-700">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-2">定义</div>
                <div className="text-xs space-y-1">
                  <div>• <strong>忽略边的方向</strong>后图连通</div>
                  <div>• 将有向边视为无向边</div>
                  <div>• 任意两节点间存在<strong>无向路径</strong></div>
                </div>
              </div>

              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-2">判定方法</div>
                <div className="text-xs space-y-1">
                  <div>1. 将所有有向边转为无向边</div>
                  <div>2. 在无向图上执行连通性检查</div>
                  <div>3. 连通 → 弱连通</div>
                </div>
              </div>

              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-2">特点</div>
                <div className="text-xs space-y-1">
                  <div>• 条件<strong>宽松</strong></div>
                  <div>• 不要求双向可达</div>
                  <div>• 可能存在单向路径</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
          <h4 className="font-bold text-purple-800 mb-4">关系对比</h4>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-purple-100">
                <tr>
                  <th className="p-3 text-left">特性</th>
                  <th className="p-3">强连通</th>
                  <th className="p-3">弱连通</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-b">
                  <td className="p-3 font-semibold">方向要求</td>
                  <td className="p-3 text-center">✓ 考虑</td>
                  <td className="p-3 text-center">✗ 忽略</td>
                </tr>
                <tr className="border-b bg-slate-50">
                  <td className="p-3 font-semibold">双向可达</td>
                  <td className="p-3 text-center">✓ 必须</td>
                  <td className="p-3 text-center">✗ 不必</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 font-semibold">条件严格度</td>
                  <td className="p-3 text-center">严格</td>
                  <td className="p-3 text-center">宽松</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">包含关系</td>
                  <td className="p-3 text-center" colSpan={2}>强连通 ⊆ 弱连通</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-4 bg-yellow-50 rounded border border-yellow-200">
            <div className="text-sm text-yellow-800">
              <strong>重要结论：</strong>
              强连通图一定是弱连通图，但弱连通图不一定是强连通图。
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
