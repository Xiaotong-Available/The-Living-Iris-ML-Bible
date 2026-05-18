'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GraphMatrixVisualizer() {
  const [graphType, setGraphType] = useState<'undirected' | 'directed'>('undirected');
  const [edges, setEdges] = useState<{ from: number; to: number }[]>([
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 3 },
  ]);
  const [showGuide, setShowGuide] = useState(false);
  const [highlightedCell, setHighlightedCell] = useState<{ i: number; j: number } | null>(null);

  const numNodes = 4;
  const nodeLabels = ['a', 'b', 'c', 'd'];

  const nodePositions = [
    { x: 150, y: 100 },
    { x: 100, y: 250 },
    { x: 200, y: 250 },
    { x: 150, y: 400 },
  ];

  const adjacencyMatrix = Array.from({ length: numNodes }, () => 
    Array(numNodes).fill(0)
  );

  edges.forEach(({ from, to }) => {
    if (graphType === 'undirected') {
      adjacencyMatrix[from][to] = 1;
      adjacencyMatrix[to][from] = 1;
    } else {
      adjacencyMatrix[from][to] = 1;
    }
  });

  const toggleEdge = (from: number, to: number) => {
    const existingIndex = edges.findIndex(
      e => (e.from === from && e.to === to) || (graphType === 'undirected' && e.from === to && e.to === from)
    );

    if (existingIndex >= 0) {
      setEdges(edges.filter((_, i) => i !== existingIndex));
    } else {
      setEdges([...edges, { from, to }]);
    }
  };

  const cellSize = 50;
  const matrixSize = numNodes * cellSize;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          图与矩阵：两种表达的等价性
        </h3>
        <p className="text-purple-100 text-sm">
          点击矩阵单元格或图中节点对，观察图↔邻接矩阵的同步变化
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-4 items-center justify-between">
          <div className="flex gap-4">
            <button
              onClick={() => setGraphType('undirected')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                graphType === 'undirected'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-purple-300'
              }`}
            >
              🔗 无向图
            </button>
            <button
              onClick={() => setGraphType('directed')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                graphType === 'directed'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-purple-300'
              }`}
            >
              ➡️ 有向图
            </button>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowGuide(!showGuide)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            <span>💡</span>
            {showGuide ? '隐藏引导' : '显示引导'}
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
                  <h4 className="font-bold text-blue-800 mb-2">交互指南</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>点击矩阵单元格：</strong>添加/删除对应的边</li>
                    <li>• <strong>切换图类型：</strong>观察有向/无向图的矩阵差异</li>
                    <li>• <strong>观察对称性：</strong>无向图的矩阵是对称的</li>
                    <li>• <strong>实时同步：</strong>图和矩阵实时联动更新</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-8 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-4 text-center">图的可视化</h4>
            <svg width="300" height="500" className="mx-auto">
              <AnimatePresence>
                {edges.map(({ from, to }, idx) => {
                  const start = nodePositions[from];
                  const end = nodePositions[to];
                  const isHighlighted = highlightedCell?.i === from && highlightedCell?.j === to;
                  
                  if (graphType === 'directed') {
                    const angle = Math.atan2(end.y - start.y, end.x - start.x);
                    const arrowLength = 15;
                    const arrowWidth = 8;
                    const endX = end.x - Math.cos(angle) * 35;
                    const endY = end.y - Math.sin(angle) * 35;
                    
                    return (
                      <motion.g
                        key={`${from}-${to}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.line
                          x1={start.x}
                          y1={start.y}
                          x2={endX}
                          y2={endY}
                          stroke={isHighlighted ? '#ef4444' : '#3b82f6'}
                          strokeWidth={isHighlighted ? 3 : 2}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, ease: 'easeInOut' }}
                        />
                        <motion.polygon
                          points={`${endX},${endY} ${endX - arrowLength * Math.cos(angle) + arrowWidth * Math.sin(angle)},${endY - arrowLength * Math.sin(angle) - arrowWidth * Math.cos(angle)} ${endX - arrowLength * Math.cos(angle) - arrowWidth * Math.sin(angle)},${endY - arrowLength * Math.sin(angle) + arrowWidth * Math.cos(angle)}`}
                          fill={isHighlighted ? '#ef4444' : '#3b82f6'}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3, duration: 0.2 }}
                        />
                      </motion.g>
                    );
                  } else {
                    return (
                      <motion.line
                        key={`${from}-${to}`}
                        x1={start.x}
                        y1={start.y}
                        x2={end.x}
                        y2={end.y}
                        stroke={isHighlighted ? '#ef4444' : '#3b82f6'}
                        strokeWidth={isHighlighted ? 3 : 2}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        exit={{ pathLength: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                      />
                    );
                  }
                })}
              </AnimatePresence>

              {nodePositions.map((pos, idx) => (
                <g key={idx}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={30}
                    fill="#e0f2fe"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 5}
                    textAnchor="middle"
                    className="text-lg font-bold fill-blue-700"
                  >
                    {nodeLabels[idx]}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-4 text-xs text-slate-600 text-center">
              点击邻接矩阵单元格来添加/删除边
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">
              邻接矩阵 (Adjacency Matrix)
            </h4>
            
            <div className="flex justify-center">
              <div>
                <div className="flex mb-2">
                  <div className="w-12"></div>
                  {nodeLabels.map((label, idx) => (
                    <div key={idx} className="w-12 h-12 flex items-center justify-center text-sm font-semibold text-purple-700">
                      {label}
                    </div>
                  ))}
                </div>

                {adjacencyMatrix.map((row, i) => (
                  <div key={i} className="flex">
                    <div className="w-12 h-12 flex items-center justify-center text-sm font-semibold text-purple-700">
                      {nodeLabels[i]}
                    </div>
                    {row.map((value, j) => {
                      const isHighlighted = highlightedCell?.i === i && highlightedCell?.j === j;
                      return (
                        <motion.button
                          key={j}
                          onClick={() => i !== j && toggleEdge(i, j)}
                          onMouseEnter={() => i !== j && setHighlightedCell({ i, j })}
                          onMouseLeave={() => setHighlightedCell(null)}
                          className={`w-12 h-12 border flex items-center justify-center font-mono text-sm font-bold transition-colors ${
                            i === j
                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed border-purple-200'
                              : isHighlighted
                              ? 'bg-red-500 text-white border-red-600'
                              : value === 1
                              ? 'bg-purple-500 text-white hover:bg-purple-600 border-purple-300'
                              : 'bg-white text-slate-700 hover:bg-purple-100 border-purple-200'
                          }`}
                          disabled={i === j}
                          whileHover={{ scale: i !== j ? 1.1 : 1 }}
                          whileTap={{ scale: i !== j ? 0.95 : 1 }}
                          animate={{ 
                            scale: isHighlighted ? 1.15 : 1,
                            borderWidth: isHighlighted ? 2 : 1
                          }}
                        >
                          {value}
                        </motion.button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 text-xs text-slate-600">
              <div className="mb-1">• <strong>对角线元素：</strong>节点到自身，值为0</div>
              <div className="mb-1">• <strong>1：</strong>节点间有边连接</div>
              <div className="mb-1">• <strong>0：</strong>节点间无边连接</div>
              {graphType === 'undirected' && (
                <div>• <strong>对称性：</strong>无向图的邻接矩阵是对称矩阵</div>
              )}
              {graphType === 'directed' && (
                <div>• <strong>非对称性：</strong>有向图的邻接矩阵一般不对称</div>
              )}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🔗 无向图特点</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>边无方向：</strong>(a,b) = (b,a)</div>
              <div>• <strong>矩阵对称：</strong>A = A<sup>T</sup></div>
              <div>• <strong>度数：</strong>行和 = 列和 = 节点度数</div>
              <div>• <strong>应用：</strong>社交关系、无向连接</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">➡️ 有向图特点</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>边有方向：</strong>(a,b) ≠ (b,a)</div>
              <div>• <strong>矩阵非对称：</strong>A ≠ A<sup>T</sup></div>
              <div>• <strong>出度/入度：</strong>行和=出度，列和=入度</div>
              <div>• <strong>应用：</strong>网页链接、任务依赖</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">图与矩阵的等价性</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>图就是矩阵，矩阵就是图！</strong>两种表达完全等价</div>
                <div>• <strong>图→矩阵：</strong>直观的网络结构转化为可计算的数值矩阵</div>
                <div>• <strong>矩阵→图：</strong>抽象的矩阵可视化为易理解的网络图</div>
                <div>• <strong>矩阵运算：</strong>利用线性代数工具分析图的性质（特征值、PageRank等）</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
