'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type GraphType = 'undirected' | 'directed' | 'weighted' | 'selfloop';

interface Node {
  id: string;
  x: number;
  y: number;
}

interface Edge {
  from: string;
  to: string;
  weight?: number;
}

export default function AdjacencyMatrixDemo() {
  const [graphType, setGraphType] = useState<GraphType>('undirected');

  const nodes: Node[] = [
    { id: 'a', x: 100, y: 100 },
    { id: 'b', x: 250, y: 100 },
    { id: 'c', x: 250, y: 250 },
    { id: 'd', x: 100, y: 250 },
  ];

  const edgesUndirected: Edge[] = [
    { from: 'a', to: 'b' },
    { from: 'b', to: 'c' },
    { from: 'b', to: 'd' },
    { from: 'c', to: 'd' },
    { from: 'c', to: 'a' },
  ];

  const edgesDirected: Edge[] = [
    { from: 'a', to: 'c' },
    { from: 'b', to: 'a' },
    { from: 'b', to: 'd' },
    { from: 'c', to: 'b' },
    { from: 'd', to: 'c' },
  ];

  const edgesWeighted: Edge[] = [
    { from: 'a', to: 'b', weight: 10 },
    { from: 'a', to: 'c', weight: 50 },
    { from: 'b', to: 'c', weight: 20 },
    { from: 'b', to: 'd', weight: 30 },
    { from: 'c', to: 'd', weight: 40 },
  ];

  const edgesSelfloop: Edge[] = [
    { from: 'a', to: 'a' },
    { from: 'a', to: 'b' },
    { from: 'b', to: 'c' },
    { from: 'b', to: 'd' },
    { from: 'c', to: 'd' },
    { from: 'c', to: 'a' },
  ];

  const getCurrentEdges = () => {
    switch (graphType) {
      case 'undirected': return edgesUndirected;
      case 'directed': return edgesDirected;
      case 'weighted': return edgesWeighted;
      case 'selfloop': return edgesSelfloop;
    }
  };

  const edges = getCurrentEdges();

  const getAdjacencyMatrix = () => {
    const matrix: (number | string)[][] = Array(4).fill(0).map(() => Array(4).fill(0));
    const nodeMap: {[key: string]: number} = { a: 0, b: 1, c: 2, d: 3 };

    edges.forEach(edge => {
      const from = nodeMap[edge.from];
      const to = nodeMap[edge.to];
      const value = edge.weight || 1;

      if (graphType === 'undirected' || graphType === 'weighted') {
        matrix[from][to] = value;
        matrix[to][from] = value;
      } else if (graphType === 'selfloop') {
        if (edge.from === edge.to) {
          matrix[from][to] = 2; // 自环计数为2
        } else {
          matrix[from][to] = value;
          matrix[to][from] = value;
        }
      } else {
        matrix[from][to] = value;
      }
    });

    return matrix;
  };

  const matrix = getAdjacencyMatrix();

  const isSymmetric = () => {
    for (let i = 0; i < 4; i++) {
      for (let j = i + 1; j < 4; j++) {
        if (matrix[i][j] !== matrix[j][i]) return false;
      }
    }
    return true;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          图与邻接矩阵
        </h3>
        <p className="text-blue-100 text-sm">
          交互式探索图的矩阵表示
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex flex-wrap gap-2">
          {([
            { type: 'undirected', label: '无向图' },
            { type: 'directed', label: '有向图' },
            { type: 'weighted', label: '加权图' },
            { type: 'selfloop', label: '含自环' },
          ] as { type: GraphType; label: string }[]).map(item => (
            <motion.button
              key={item.type}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setGraphType(item.type)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                graphType === item.type
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {item.label}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">图结构</h4>
            <svg width="100%" height="350" viewBox="0 0 350 350" className="bg-slate-50 rounded-lg border border-slate-200">
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                </marker>
              </defs>

              {/* 绘制边 */}
              {edges.map((edge, idx) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;

                // 自环
                if (edge.from === edge.to) {
                  return (
                    <g key={idx}>
                      <circle
                        cx={fromNode.x}
                        cy={fromNode.y - 30}
                        r="20"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="2"
                      />
                      <text
                        x={fromNode.x + 25}
                        y={fromNode.y - 30}
                        className="text-xs fill-blue-600 font-semibold"
                      >
                        {edge.from}{edge.from}
                      </text>
                    </g>
                  );
                }

                const dx = toNode.x - fromNode.x;
                const dy = toNode.y - fromNode.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const ux = dx / dist;
                const uy = dy / dist;

                const startX = fromNode.x + ux * 25;
                const startY = fromNode.y + uy * 25;
                const endX = toNode.x - ux * 25;
                const endY = toNode.y - uy * 25;

                const midX = (startX + endX) / 2;
                const midY = (startY + endY) / 2;

                return (
                  <g key={idx}>
                    <line
                      x1={startX}
                      y1={startY}
                      x2={endX}
                      y2={endY}
                      stroke="#3b82f6"
                      strokeWidth="2"
                      markerEnd={graphType === 'directed' ? 'url(#arrowhead)' : undefined}
                    />
                    {edge.weight && (
                      <text
                        x={midX}
                        y={midY - 5}
                        textAnchor="middle"
                        className="text-sm fill-orange-600 font-bold"
                      >
                        {edge.weight}
                      </text>
                    )}
                    {!edge.weight && (graphType === 'undirected' || graphType === 'selfloop') && (
                      <text
                        x={midX + 10}
                        y={midY - 5}
                        textAnchor="middle"
                        className="text-xs fill-slate-500"
                      >
                        {edge.from}{edge.to}
                      </text>
                    )}
                    {!edge.weight && graphType === 'directed' && (
                      <text
                        x={midX + 10}
                        y={midY - 5}
                        textAnchor="middle"
                        className="text-xs fill-slate-500"
                      >
                        {edge.from}→{edge.to}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="25"
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth="3"
                  />
                  <text
                    x={node.x}
                    y={node.y + 6}
                    textAnchor="middle"
                    className="text-lg font-bold fill-white"
                  >
                    {node.id}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">邻接矩阵 A</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid grid-cols-5 gap-1 text-center">
                <div></div>
                {nodes.map(node => (
                  <div key={node.id} className="font-bold text-slate-700 text-sm">
                    {node.id}
                  </div>
                ))}
                
                {nodes.map((rowNode, i) => (
                  <React.Fragment key={rowNode.id}>
                    <div className="font-bold text-slate-700 text-sm flex items-center">
                      {rowNode.id}
                    </div>
                    {matrix[i].map((val, j) => (
                      <div
                        key={j}
                        className={`aspect-square flex items-center justify-center text-sm font-semibold rounded ${
                          val !== 0
                            ? i === j
                              ? 'bg-orange-200 text-orange-800'
                              : 'bg-blue-200 text-blue-800'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {val}
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className={`p-4 rounded-xl border-2 ${
                isSymmetric()
                  ? 'bg-green-50 border-green-300'
                  : 'bg-orange-50 border-orange-300'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{isSymmetric() ? '✓' : '✗'}</span>
                  <span className="font-bold text-slate-800">
                    {isSymmetric() ? '对称矩阵' : '非对称矩阵'}
                  </span>
                </div>
                <div className="text-sm text-slate-600">
                  {isSymmetric()
                    ? '无向图的邻接矩阵是对称矩阵，A = Aᵀ'
                    : '有向图的邻接矩阵通常不对称'}
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <div className="font-semibold text-blue-800 mb-2">矩阵特性</div>
                <div className="text-sm text-slate-700 space-y-1">
                  {graphType === 'undirected' && (
                    <>
                      <div>• 对称矩阵：aᵢⱼ = aⱼᵢ</div>
                      <div>• 主对角线为0（无自环）</div>
                      <div>• 列和 = 行和 = 节点度数</div>
                    </>
                  )}
                  {graphType === 'directed' && (
                    <>
                      <div>• 非对称矩阵</div>
                      <div>• 列和 = 入度</div>
                      <div>• 行和 = 出度</div>
                    </>
                  )}
                  {graphType === 'weighted' && (
                    <>
                      <div>• 元素值 = 边的权重</div>
                      <div>• 对称矩阵（无向加权图）</div>
                      <div>• 可用于距离、相似度等</div>
                    </>
                  )}
                  {graphType === 'selfloop' && (
                    <>
                      <div>• 主对角线非零（有自环）</div>
                      <div>• aₐₐ = 2（自环计数）</div>
                      <div>• 对称矩阵</div>
                    </>
                  )}
                </div>
              </div>

              <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                <div className="font-semibold text-purple-800 mb-2">NetworkX</div>
                <div className="text-xs font-mono text-slate-700 space-y-1">
                  <div>nx.adjacency_matrix(G)</div>
                  <div>nx.to_numpy_matrix(G)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
