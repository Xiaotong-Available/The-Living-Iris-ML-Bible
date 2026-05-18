'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type ViewMode = 'full' | 'ba' | 'ac' | 'cb' | 'bd' | 'dc';

export default function DirectedGraphMatrixDemo() {
  const [viewMode, setViewMode] = useState<ViewMode>('full');

  const nodes = [
    { id: 'a', x: 300, y: 80 },
    { id: 'b', x: 100, y: 180 },
    { id: 'c', x: 300, y: 250 },
    { id: 'd', x: 100, y: 320 },
  ];

  const edges = [
    { from: 'b', to: 'a', label: 'ba' },
    { from: 'a', to: 'c', label: 'ac' },
    { from: 'c', to: 'b', label: 'cb' },
    { from: 'b', to: 'd', label: 'bd' },
    { from: 'd', to: 'c', label: 'dc' },
  ];

  const matrix = [
    [0, 0, 1, 0],  // a
    [1, 0, 0, 1],  // b
    [0, 1, 0, 0],  // c
    [0, 0, 1, 0],  // d
  ];

  const nodeLabels = ['a', 'b', 'c', 'd'];

  const getHighlightedEdge = () => {
    if (viewMode === 'full') return null;
    return edges.find(e => e.label === viewMode);
  };

  const getHighlightedCell = () => {
    const edge = getHighlightedEdge();
    if (!edge) return null;
    const fromIdx = nodeLabels.indexOf(edge.from);
    const toIdx = nodeLabels.indexOf(edge.to);
    return { row: fromIdx, col: toIdx };
  };

  const highlightedCell = getHighlightedCell();

  // 计算入度和出度
  const outDegrees = matrix.map(row => row.reduce((sum, val) => sum + val, 0));
  const inDegrees = matrix[0].map((_, colIdx) => 
    matrix.reduce((sum, row) => sum + row[colIdx], 0)
  );

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          图8-9: 有向图到邻接矩阵
        </h3>
        <p className="text-orange-100 text-sm">
          逐元素理解非对称矩阵
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('full')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              viewMode === 'full'
                ? 'bg-orange-500 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            完整图
          </motion.button>
          {edges.map(edge => (
            <motion.button
              key={edge.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode(edge.label as ViewMode)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                viewMode === edge.label
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {edge.from}→{edge.to}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              {viewMode === 'full' ? '图8: 有向图' : `高亮: ${viewMode.split('').join(' → ')}`}
            </h4>
            <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
              <defs>
                <marker
                  id="arrowhead-normal"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#64748b" />
                </marker>
                <marker
                  id="arrowhead-highlight"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                </marker>
              </defs>

              {/* 绘制边 */}
              {edges.map(edge => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;
                const isHighlighted = viewMode !== 'full' && edge.label === viewMode;

                const dx = toNode.x - fromNode.x;
                const dy = toNode.y - fromNode.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const ux = dx / dist;
                const uy = dy / dist;

                const startX = fromNode.x + ux * 30;
                const startY = fromNode.y + uy * 30;
                const endX = toNode.x - ux * 30;
                const endY = toNode.y - uy * 30;

                const midX = (startX + endX) / 2;
                const midY = (startY + endY) / 2;

                return (
                  <g key={edge.label}>
                    <line
                      x1={startX}
                      y1={startY}
                      x2={endX}
                      y2={endY}
                      stroke={isHighlighted ? '#10b981' : '#64748b'}
                      strokeWidth={isHighlighted ? 3 : 2}
                      markerEnd={isHighlighted ? 'url(#arrowhead-highlight)' : 'url(#arrowhead-normal)'}
                      opacity={viewMode === 'full' || isHighlighted ? 1 : 0.2}
                    />
                    <text
                      x={midX + 20}
                      y={midY - 10}
                      textAnchor="middle"
                      className={`text-sm font-semibold ${
                        isHighlighted ? 'fill-green-600' : 'fill-slate-500'
                      }`}
                      opacity={viewMode === 'full' || isHighlighted ? 1 : 0.2}
                    >
                      {edge.label}
                    </text>
                  </g>
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => {
                const highlightedEdge = getHighlightedEdge();
                const isInvolved = viewMode === 'full' || 
                  (highlightedEdge && (highlightedEdge.from === node.id || highlightedEdge.to === node.id));

                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="28"
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="3"
                      opacity={isInvolved ? 1 : 0.3}
                    />
                    <text
                      x={node.x}
                      y={node.y + 6}
                      textAnchor="middle"
                      className="text-xl font-bold fill-white"
                      opacity={isInvolved ? 1 : 0.3}
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">邻接矩阵 A</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-6">
              <div className="grid grid-cols-5 gap-2 text-center">
                <div></div>
                {nodeLabels.map(label => (
                  <div key={label} className="font-bold text-slate-700">
                    {label}
                  </div>
                ))}
                
                {matrix.map((row, i) => (
                  <React.Fragment key={i}>
                    <div className="font-bold text-slate-700 flex items-center">
                      {nodeLabels[i]}
                    </div>
                    {row.map((val, j) => {
                      const isHighlighted = highlightedCell && 
                        highlightedCell.row === i && 
                        highlightedCell.col === j;

                      return (
                        <div
                          key={j}
                          className={`aspect-square flex items-center justify-center text-lg font-bold rounded transition-all ${
                            isHighlighted
                              ? 'bg-green-500 text-white ring-4 ring-green-300 scale-110'
                              : val === 1
                                ? 'bg-blue-500 text-white'
                                : 'bg-slate-200 text-slate-400'
                          } ${viewMode !== 'full' && !isHighlighted ? 'opacity-30' : ''}`}
                        >
                          {val}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {viewMode !== 'full' && getHighlightedEdge() && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 bg-green-50 rounded-xl p-4 border-2 border-green-300"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">✓</span>
                  <h5 className="font-bold text-green-800">
                    边 {getHighlightedEdge()!.from}→{getHighlightedEdge()!.to}
                  </h5>
                </div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>
                    • 存在从节点 <strong>{getHighlightedEdge()!.from}</strong> 到节点 <strong>{getHighlightedEdge()!.to}</strong> 的有向边
                  </div>
                  <div>
                    • 邻接矩阵中 a<sub>{nodeLabels.indexOf(getHighlightedEdge()!.from)},{nodeLabels.indexOf(getHighlightedEdge()!.to)}</sub> = <strong className="text-green-600">1</strong>
                  </div>
                  <div className="text-xs text-slate-500 mt-2">
                    注意：有向图的邻接矩阵<strong>不对称</strong>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
                <h5 className="font-semibold text-blue-800 mb-3">出度（行和）</h5>
                <div className="space-y-2 text-sm">
                  {nodeLabels.map((label, idx) => (
                    <div key={label} className="flex justify-between items-center p-2 bg-white rounded border">
                      <span className="font-semibold">{label}:</span>
                      <span className="font-mono text-blue-600 font-bold">{outDegrees[idx]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                <h5 className="font-semibold text-green-800 mb-3">入度（列和）</h5>
                <div className="space-y-2 text-sm">
                  {nodeLabels.map((label, idx) => (
                    <div key={label} className="flex justify-between items-center p-2 bg-white rounded border">
                      <span className="font-semibold">{label}:</span>
                      <span className="font-mono text-green-600 font-bold">{inDegrees[idx]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
          <h4 className="font-bold text-orange-800 mb-4">关键差异：有向图 vs 无向图</h4>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-700">
            <div className="space-y-3">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-orange-700 mb-2">非对称性</div>
                <div className="text-xs space-y-1">
                  <div>• 有向图：aᵢⱼ ≠ aⱼᵢ（通常情况）</div>
                  <div>• 无向图：aᵢⱼ = aⱼᵢ（对称矩阵）</div>
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-2">行和 vs 列和</div>
                <div className="text-xs space-y-1">
                  <div>• 行和 = 出度（从该节点出发的边）</div>
                  <div>• 列和 = 入度（指向该节点的边）</div>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2">边的表示</div>
                <div className="text-xs space-y-1">
                  <div>• 有向边i→j：仅aᵢⱼ = 1</div>
                  <div>• 无向边i-j：aᵢⱼ = aⱼᵢ = 1</div>
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-2">示例验证</div>
                <div className="text-xs space-y-1">
                  <div>• 边b→a存在，但a→b不存在</div>
                  <div>• a₁,₀ = 1，但a₀,₁ = 0</div>
                  <div>• 矩阵非对称 ✓</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
