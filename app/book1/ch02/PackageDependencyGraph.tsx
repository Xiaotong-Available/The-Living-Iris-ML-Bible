'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Node {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  level: number;
}

interface Edge {
  from: string;
  to: string;
  label: string;
}

const nodes: Node[] = [
  { id: 'numpy', name: 'NumPy', color: 'cyan', x: 50, y: 50, level: 0 },
  { id: 'scipy', name: 'SciPy', color: 'blue', x: 20, y: 30, level: 1 },
  { id: 'matplotlib', name: 'Matplotlib', color: 'teal', x: 80, y: 20, level: 1 },
  { id: 'pandas', name: 'Pandas', color: 'green', x: 50, y: 15, level: 1 },
  { id: 'statsmodels', name: 'Statsmodels', color: 'emerald', x: 20, y: 5, level: 2 },
  { id: 'sklearn', name: 'Scikit-Learn', color: 'lime', x: 80, y: 5, level: 2 },
];

const edges: Edge[] = [
  { from: 'numpy', to: 'scipy', label: '≥1.19.5' },
  { from: 'numpy', to: 'matplotlib', label: '≥1.16' },
  { from: 'numpy', to: 'pandas', label: '≥1.20.3' },
  { from: 'numpy', to: 'statsmodels', label: '≥1.17' },
  { from: 'pandas', to: 'statsmodels', label: '≥0.25' },
  { from: 'scipy', to: 'statsmodels', label: '≥1.3' },
  { from: 'numpy', to: 'sklearn', label: '≥1.17.3' },
  { from: 'scipy', to: 'sklearn', label: '≥1.3.2' },
];

export default function PackageDependencyGraph() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(true);

  const getConnectedEdges = (nodeId: string) => {
    return edges.filter(edge => edge.from === nodeId || edge.to === nodeId);
  };

  const getDependents = (nodeId: string) => {
    return edges.filter(edge => edge.from === nodeId).map(edge => edge.to);
  };

  const getDependencies = (nodeId: string) => {
    return edges.filter(edge => edge.to === nodeId).map(edge => edge.from);
  };

  const isEdgeHighlighted = (edge: Edge) => {
    if (!selectedNode && !hoveredNode) return true;
    const activeNode = selectedNode || hoveredNode;
    return edge.from === activeNode || edge.to === activeNode;
  };

  const isNodeHighlighted = (nodeId: string) => {
    if (!selectedNode && !hoveredNode) return true;
    const activeNode = selectedNode || hoveredNode;
    if (nodeId === activeNode) return true;
    const connected = getConnectedEdges(activeNode!);
    return connected.some(edge => edge.from === nodeId || edge.to === nodeId);
  };

  const colorMap: { [key: string]: { bg: string; border: string; text: string } } = {
    cyan: { bg: 'bg-cyan-500', border: 'border-cyan-400', text: 'text-cyan-400' },
    blue: { bg: 'bg-blue-500', border: 'border-blue-400', text: 'text-blue-400' },
    teal: { bg: 'bg-teal-500', border: 'border-teal-400', text: 'text-teal-400' },
    green: { bg: 'bg-green-500', border: 'border-green-400', text: 'text-green-400' },
    emerald: { bg: 'bg-emerald-500', border: 'border-emerald-400', text: 'text-emerald-400' },
    lime: { bg: 'bg-lime-500', border: 'border-lime-400', text: 'text-lime-400' },
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm text-slate-600">
          {selectedNode ? (
            <span>
              选中: <span className="text-slate-900 font-semibold">{nodes.find(n => n.id === selectedNode)?.name}</span>
            </span>
          ) : (
            '点击节点查看依赖关系'
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowLabels(!showLabels)}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm rounded-lg transition-colors"
          >
            {showLabels ? '隐藏版本' : '显示版本'}
          </button>
          {selectedNode && (
            <button
              onClick={() => setSelectedNode(null)}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm rounded-lg transition-colors"
            >
              清除选择
            </button>
          )}
        </div>
      </div>

      {/* Graph Container */}
      <div className="relative bg-slate-50 border border-slate-200 rounded-lg" style={{ height: '500px' }}>
        <svg className="w-full h-full">
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
            </marker>
            <marker
              id="arrowhead-active"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#06b6d4" />
            </marker>
          </defs>

          {/* Edges */}
          {edges.map((edge, idx) => {
            const fromNode = nodes.find(n => n.id === edge.from)!;
            const toNode = nodes.find(n => n.id === edge.to)!;
            const isHighlighted = isEdgeHighlighted(edge);

            const x1 = (fromNode.x / 100) * 100 + '%';
            const y1 = (fromNode.y / 100) * 100 + '%';
            const x2 = (toNode.x / 100) * 100 + '%';
            const y2 = (toNode.y / 100) * 100 + '%';

            const midX = ((fromNode.x + toNode.x) / 2 / 100) * 100 + '%';
            const midY = ((fromNode.y + toNode.y) / 2 / 100) * 100 + '%';

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <motion.line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isHighlighted ? '#0891b2' : '#cbd5e1'}
                  strokeWidth={isHighlighted ? '2' : '1.5'}
                  markerEnd={isHighlighted ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ 
                    pathLength: 1, 
                    opacity: isHighlighted ? 1 : 0.3,
                  }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                />
                {showLabels && isHighlighted && (
                  <motion.text
                    x={midX}
                    y={midY}
                    fill="#0891b2"
                    fontSize="10"
                    textAnchor="middle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {edge.label}
                  </motion.text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node, idx) => {
            const isHighlighted = isNodeHighlighted(node.id);
            const isSelected = selectedNode === node.id;
            const isHovered = hoveredNode === node.id;

            return (
              <g
                key={node.id}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedNode(isSelected ? null : node.id)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <motion.circle
                  cx={`${node.x}%`}
                  cy={`${node.y}%`}
                  r={isSelected || isHovered ? 35 : 30}
                  className={colorMap[node.color].bg}
                  opacity={isHighlighted ? 1 : 0.3}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.1, type: 'spring' }}
                />
                {(isSelected || isHovered) && (
                  <motion.circle
                    cx={`${node.x}%`}
                    cy={`${node.y}%`}
                    r={40}
                    stroke="#0891b2"
                    strokeWidth="2"
                    fill="none"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  />
                )}
                <motion.text
                  x={`${node.x}%`}
                  y={`${node.y + 8}%`}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="12"
                  fontWeight="bold"
                  opacity={isHighlighted ? 1 : 0.5}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHighlighted ? 1 : 0.5 }}
                  transition={{ delay: 0.5 }}
                >
                  {node.name}
                </motion.text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Info Panel */}
      <AnimatePresence mode="wait">
        {selectedNode && (
          <motion.div
            key={selectedNode}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 overflow-hidden"
          >
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="grid md:grid-cols-2 gap-4">
                {/* Dependencies */}
                <div>
                  <div className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <span>⬆️</span>
                    <span>依赖项 (Dependencies)</span>
                  </div>
                  {getDependencies(selectedNode).length > 0 ? (
                    <div className="space-y-2">
                      {getDependencies(selectedNode).map(depId => {
                        const dep = nodes.find(n => n.id === depId)!;
                        const edge = edges.find(e => e.to === selectedNode && e.from === depId)!;
                        return (
                          <div
                            key={depId}
                            className="flex items-center gap-2 bg-white rounded p-2 border border-slate-200"
                          >
                            <div className={`w-3 h-3 rounded-full ${colorMap[dep.color].bg}`} />
                            <div className="flex-1 text-sm text-slate-900">{dep.name}</div>
                            <div className="text-xs font-mono text-cyan-600">{edge.label}</div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-sm text-slate-500 italic">
                      无依赖项（核心库）
                    </div>
                  )}
                </div>

                {/* Dependents */}
                <div>
                  <div className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <span>⬇️</span>
                    <span>被依赖 (Dependents)</span>
                  </div>
                  {getDependents(selectedNode).length > 0 ? (
                    <div className="space-y-2">
                      {getDependents(selectedNode).map(depId => {
                        const dep = nodes.find(n => n.id === depId)!;
                        const edge = edges.find(e => e.from === selectedNode && e.to === depId)!;
                        return (
                          <div
                            key={depId}
                            className="flex items-center gap-2 bg-white rounded p-2 border border-slate-200"
                          >
                            <div className={`w-3 h-3 rounded-full ${colorMap[dep.color].bg}`} />
                            <div className="flex-1 text-sm text-slate-900">{dep.name}</div>
                            <div className="text-xs font-mono text-cyan-600">{edge.label}</div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-sm text-slate-500 italic">
                      无依赖它的库
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="mt-6 bg-slate-50 rounded-lg p-4 border border-slate-200">
        <div className="text-sm font-semibold text-slate-900 mb-3">图例说明</div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-500 rounded-full" />
            <span className="text-slate-700">核心库（无依赖）</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="32" height="8">
              <line x1="0" y1="4" x2="32" y2="4" stroke="#0891b2" strokeWidth="2" markerEnd="url(#arrowhead-active)" />
            </svg>
            <span className="text-slate-700">依赖关系</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-cyan-600 font-mono">≥1.20.3</span>
            <span className="text-slate-700">版本要求</span>
          </div>
        </div>
      </div>

      {/* Educational Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-green-400 text-xl">🌳</span>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900 mb-2">依赖关系的层次结构</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• <strong className="text-slate-900">Level 0（根）：</strong>NumPy是生态系统的基石，不依赖其他库</p>
              <p>• <strong className="text-slate-900">Level 1（直接）：</strong>SciPy、Pandas、Matplotlib直接依赖NumPy</p>
              <p>• <strong className="text-slate-900">Level 2（间接）：</strong>Scikit-Learn和Statsmodels依赖多个库</p>
              <p>• <strong className="text-slate-900">版本传递：</strong>更新底层库会影响所有依赖它的上层库</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
