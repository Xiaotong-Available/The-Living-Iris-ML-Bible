'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type GraphType = 'undirected' | 'directed';
type ViewMode = 'single' | 'from-source' | 'to-target' | 'matrix';

export default function ShortestPathVisualizer() {
  const [graphType, setGraphType] = useState<GraphType>('undirected');
  const [viewMode, setViewMode] = useState<ViewMode>('single');
  const [sourceNode, setSourceNode] = useState('A');
  const [targetNode, setTargetNode] = useState('E');
  const [showGuide, setShowGuide] = useState(false);

  const nodes = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
  
  const nodePositions: Record<string, {x: number, y: number}> = {
    'A': { x: 80, y: 200 },
    'B': { x: 160, y: 120 },
    'C': { x: 160, y: 280 },
    'D': { x: 240, y: 200 },
    'E': { x: 320, y: 120 },
    'F': { x: 320, y: 280 },
    'G': { x: 400, y: 140 },
    'H': { x: 400, y: 240 },
    'I': { x: 480, y: 200 }
  };

  const undirectedEdges = [
    { from: 'A', to: 'B', weight: 2 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'B', to: 'D', weight: 4 },
    { from: 'C', to: 'D', weight: 7 },
    { from: 'D', to: 'E', weight: 10 },
    { from: 'D', to: 'F', weight: 4 },
    { from: 'E', to: 'G', weight: 8 },
    { from: 'F', to: 'H', weight: 11 },
    { from: 'G', to: 'I', weight: 7 },
    { from: 'H', to: 'I', weight: 6 },
    { from: 'B', to: 'E', weight: 14 },
    { from: 'C', to: 'F', weight: 1 }
  ];

  const undirectedPaths: Record<string, string[]> = {
    'A-A': ['A'], 'A-B': ['A','B'], 'A-C': ['A','C'], 'A-D': ['A','B','D'], 
    'A-E': ['A','B','D','E'], 'A-F': ['A','C','F'], 'A-G': ['A','B','D','E','G'],
    'A-H': ['A','C','F','H'], 'A-I': ['A','C','F','H','I'],
    'B-A': ['B','A'], 'B-B': ['B'], 'B-C': ['B','A','C'], 'B-D': ['B','D'],
    'B-E': ['B','D','E'], 'B-F': ['B','D','F'], 'B-G': ['B','D','E','G'],
    'B-H': ['B','D','F','H'], 'B-I': ['B','D','F','H','I'],
    'C-A': ['C','A'], 'C-B': ['C','A','B'], 'C-C': ['C'], 'C-D': ['C','D'],
    'C-E': ['C','D','E'], 'C-F': ['C','F'], 'C-G': ['C','F','H','I','G'],
    'C-H': ['C','F','H'], 'C-I': ['C','F','H','I'],
    'D-A': ['D','B','A'], 'D-B': ['D','B'], 'D-C': ['D','C'], 'D-D': ['D'],
    'D-E': ['D','E'], 'D-F': ['D','F'], 'D-G': ['D','E','G'],
    'D-H': ['D','F','H'], 'D-I': ['D','F','H','I'],
    'E-A': ['E','D','B','A'], 'E-B': ['E','D','B'], 'E-C': ['E','D','C'], 
    'E-D': ['E','D'], 'E-E': ['E'], 'E-F': ['E','D','F'],
    'E-G': ['E','G'], 'E-H': ['E','G','I','H'], 'E-I': ['E','G','I'],
    'F-A': ['F','C','A'], 'F-B': ['F','D','B'], 'F-C': ['F','C'], 
    'F-D': ['F','D'], 'F-E': ['F','D','E'], 'F-F': ['F'],
    'F-G': ['F','H','I','G'], 'F-H': ['F','H'], 'F-I': ['F','H','I'],
    'G-A': ['G','E','D','B','A'], 'G-B': ['G','E','D','B'], 
    'G-C': ['G','I','H','F','C'], 'G-D': ['G','E','D'], 
    'G-E': ['G','E'], 'G-F': ['G','I','H','F'], 'G-G': ['G'],
    'G-H': ['G','I','H'], 'G-I': ['G','I'],
    'H-A': ['H','F','C','A'], 'H-B': ['H','F','D','B'], 
    'H-C': ['H','F','C'], 'H-D': ['H','F','D'], 
    'H-E': ['H','I','G','E'], 'H-F': ['H','F'], 
    'H-G': ['H','I','G'], 'H-H': ['H'], 'H-I': ['H','I'],
    'I-A': ['I','H','F','C','A'], 'I-B': ['I','H','F','D','B'],
    'I-C': ['I','H','F','C'], 'I-D': ['I','H','F','D'],
    'I-E': ['I','G','E'], 'I-F': ['I','H','F'],
    'I-G': ['I','G'], 'I-H': ['I','H'], 'I-I': ['I']
  };

  const undirectedMatrix = [
    [0,4,12,19,21,11,9,8,14],
    [4,0,8,15,22,12,12,11,10],
    [12,8,0,7,14,4,6,7,2],
    [19,15,7,0,9,11,13,14,9],
    [21,22,14,9,0,10,12,13,16],
    [11,12,4,11,10,0,2,3,6],
    [9,12,6,13,12,2,0,1,6],
    [8,11,7,14,13,3,1,0,7],
    [14,10,2,9,16,6,6,7,0]
  ];

  const directedMatrix = [
    [0,4,12,19,0,22,20,21,14],
    [25,0,8,15,0,18,16,17,10],
    [17,20,0,7,0,10,8,9,2],
    [35,38,18,0,0,14,26,27,20],
    [31,34,14,9,0,10,22,23,16],
    [21,24,4,11,0,0,12,13,6],
    [9,12,6,13,0,2,0,1,8],
    [8,11,19,26,0,15,13,0,7],
    [15,18,12,19,0,8,6,7,0]
  ];

  const currentEdges = undirectedEdges;
  const currentMatrix = graphType === 'undirected' ? undirectedMatrix : directedMatrix;

  const getPath = (from: string, to: string) => {
    return undirectedPaths[`${from}-${to}`] || [];
  };

  const renderSinglePath = (from: string, to: string, scale: number = 1) => {
    const path = getPath(from, to);
    const pathKey = `${from}-${to}`;
    
    return (
      <svg width={560 * scale} height={400 * scale} className="bg-white rounded-lg border border-slate-200">
        <g transform={`scale(${scale})`}>
          {currentEdges.map((edge, idx) => {
            const fromPos = nodePositions[edge.from];
            const toPos = nodePositions[edge.to];
            const midX = (fromPos.x + toPos.x) / 2;
            const midY = (fromPos.y + toPos.y) / 2;
            
            return (
              <g key={`edge-${idx}`}>
                <line
                  x1={fromPos.x}
                  y1={fromPos.y}
                  x2={toPos.x}
                  y2={toPos.y}
                  stroke="#cbd5e1"
                  strokeWidth={2}
                />
                <text x={midX} y={midY - 5} textAnchor="middle" className="text-xs fill-slate-500">
                  {edge.weight}
                </text>
              </g>
            );
          })}

          {path.map((node, idx) => {
            if (idx < path.length - 1) {
              const nextNode = path[idx + 1];
              const fromPos = nodePositions[node];
              const toPos = nodePositions[nextNode];
              
              return (
                <line
                  key={`path-${idx}`}
                  x1={fromPos.x}
                  y1={fromPos.y}
                  x2={toPos.x}
                  y2={toPos.y}
                  stroke="#f97316"
                  strokeWidth={4}
                />
              );
            }
            return null;
          })}

          {Object.entries(nodePositions).map(([label, pos]) => {
            const isInPath = path.includes(label);
            const isSource = label === from;
            const isTarget = label === to;
            
            return (
              <g key={`node-${label}`}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={18}
                  fill={isSource ? '#10b981' : isTarget ? '#ef4444' : isInPath ? '#f97316' : 'white'}
                  stroke={isInPath ? '#f97316' : '#94a3b8'}
                  strokeWidth={2}
                />
                <text
                  x={pos.x}
                  y={pos.y + 5}
                  textAnchor="middle"
                  className={`text-sm font-bold ${isInPath ? 'fill-white' : 'fill-slate-700'}`}
                >
                  {label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          最短路径问题
        </h3>
        <p className="text-purple-100 text-sm">
          {graphType === 'undirected' ? '无向图' : '有向图'}中的路径优化
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            探索不同视图的最短路径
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
              className="mb-6 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-5 border-2 border-purple-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">🚀</span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">视图说明</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• <strong>单一路径：</strong>查看任意两点间最短路径</li>
                    <li>• <strong>从起点出发：</strong>一个起点到多个终点</li>
                    <li>• <strong>到终点汇聚：</strong>多个起点到一个终点</li>
                    <li>• <strong>距离矩阵：</strong>所有节点对的最短距离</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setViewMode('single')}
            className={`px-4 py-2 rounded-lg font-semibold ${
              viewMode === 'single' ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            单一路径
          </button>
          <button
            onClick={() => setViewMode('from-source')}
            className={`px-4 py-2 rounded-lg font-semibold ${
              viewMode === 'from-source' ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            从起点出发
          </button>
          <button
            onClick={() => setViewMode('to-target')}
            className={`px-4 py-2 rounded-lg font-semibold ${
              viewMode === 'to-target' ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            到终点汇聚
          </button>
          <button
            onClick={() => setViewMode('matrix')}
            className={`px-4 py-2 rounded-lg font-semibold ${
              viewMode === 'matrix' ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            距离矩阵
          </button>
        </div>

        {viewMode === 'single' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              {renderSinglePath(sourceNode, targetNode)}
              <div className="mt-4 text-center">
                <div className="text-sm text-slate-600 mb-2">最短路径</div>
                <div className="font-mono text-sm text-orange-700">
                  {getPath(sourceNode, targetNode).join(' → ')}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-4">选择节点</h4>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">
                    起点: {sourceNode}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {nodes.map(n => (
                      <button
                        key={n}
                        onClick={() => setSourceNode(n)}
                        className={`py-2 rounded font-semibold ${
                          sourceNode === n ? 'bg-green-500 text-white' : 'bg-white border'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">
                    终点: {targetNode}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {nodes.map(n => (
                      <button
                        key={n}
                        onClick={() => setTargetNode(n)}
                        className={`py-2 rounded font-semibold ${
                          targetNode === n ? 'bg-red-500 text-white' : 'bg-white border'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {viewMode === 'from-source' && (
          <div>
            <div className="mb-4 text-center">
              <h4 className="font-semibold text-slate-800 mb-2">
                节点 {sourceNode} 为起点的最短路径
              </h4>
              <div className="flex justify-center gap-2">
                {nodes.map(n => (
                  <button
                    key={n}
                    onClick={() => setSourceNode(n)}
                    className={`px-3 py-1 rounded ${
                      sourceNode === n ? 'bg-green-500 text-white' : 'bg-slate-100'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['B', 'C', 'D', 'E'].map(target => (
                <div key={target} className="border rounded-lg p-2">
                  <div className="text-center text-sm font-semibold text-slate-700 mb-2">
                    {sourceNode} → {target}
                  </div>
                  {renderSinglePath(sourceNode, target, 0.7)}
                </div>
              ))}
            </div>
          </div>
        )}

        {viewMode === 'to-target' && (
          <div>
            <div className="mb-4 text-center">
              <h4 className="font-semibold text-slate-800 mb-2">
                节点 {targetNode} 为终点的最短路径
              </h4>
              <div className="flex justify-center gap-2">
                {nodes.map(n => (
                  <button
                    key={n}
                    onClick={() => setTargetNode(n)}
                    className={`px-3 py-1 rounded ${
                      targetNode === n ? 'bg-red-500 text-white' : 'bg-slate-100'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['C', 'D', 'F', 'G'].map(source => (
                <div key={source} className="border rounded-lg p-2">
                  <div className="text-center text-sm font-semibold text-slate-700 mb-2">
                    {source} → {targetNode}
                  </div>
                  {renderSinglePath(source, targetNode, 0.7)}
                </div>
              ))}
            </div>
          </div>
        )}

        {viewMode === 'matrix' && (
          <div className="max-w-3xl mx-auto">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {graphType === 'undirected' ? '无向图' : '有向图'}成对最短路径长度
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border p-2 bg-slate-100"></th>
                    {nodes.map(n => (
                      <th key={n} className="border p-2 bg-slate-100 font-semibold">{n}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {nodes.map((row, i) => (
                    <tr key={row}>
                      <td className="border p-2 bg-slate-100 font-semibold">{row}</td>
                      {nodes.map((col, j) => {
                        const value = currentMatrix[i][j];
                        const maxVal = Math.max(...currentMatrix.flat());
                        const intensity = value === 0 ? 0 : value / maxVal;
                        const bgColor = value === 0 
                          ? 'bg-white' 
                          : `rgba(59, 130, 246, ${0.2 + intensity * 0.8})`;
                        
                        return (
                          <td
                            key={`${row}-${col}`}
                            className="border p-2 text-center font-mono text-sm"
                            style={{ backgroundColor: bgColor }}
                          >
                            {value || '-'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center text-sm text-slate-600">
              矩阵形式：颜色深度表示距离大小
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
