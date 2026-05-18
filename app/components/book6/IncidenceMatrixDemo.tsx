'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type GraphType = 'undirected' | 'directed' | 'line';

export default function IncidenceMatrixDemo() {
  const [graphType, setGraphType] = useState<GraphType>('undirected');
  const [highlightElement, setHighlightElement] = useState<{type: 'node' | 'edge', id: string} | null>(null);
  const [tutorialStep, setTutorialStep] = useState(-1);
  const [showCalculation, setShowCalculation] = useState(false);

  // 无向图
  const undirectedGraph = {
    nodes: ['a', 'b', 'c', 'd'],
    edges: [
      { id: 'ab', from: 'a', to: 'b' },
      { id: 'ac', from: 'a', to: 'c' },
      { id: 'bc', from: 'b', to: 'c' },
      { id: 'bd', from: 'b', to: 'd' },
      { id: 'cd', from: 'c', to: 'd' },
    ],
    positions: { a: [80, 80], b: [220, 80], c: [220, 220], d: [80, 220] } as Record<string, number[]>,
  };

  // 有向图
  const directedGraph = {
    nodes: ['a', 'b', 'c', 'd'],
    edges: [
      { id: 'ba', from: 'b', to: 'a' },
      { id: 'ac', from: 'a', to: 'c' },
      { id: 'cb', from: 'c', to: 'b' },
      { id: 'bd', from: 'b', to: 'd' },
      { id: 'dc', from: 'd', to: 'c' },
    ],
    positions: { a: [80, 80], b: [220, 80], c: [220, 220], d: [80, 220] } as Record<string, number[]>,
  };

  // 线图
  const lineGraph = {
    nodes: ['ab', 'ac', 'bc', 'bd', 'cd'],
    edges: [
      { id: 'ab-ac', from: 'ab', to: 'ac' },
      { id: 'ab-bc', from: 'ab', to: 'bc' },
      { id: 'ab-bd', from: 'ab', to: 'bd' },
      { id: 'ac-bc', from: 'ac', to: 'bc' },
      { id: 'ac-cd', from: 'ac', to: 'cd' },
      { id: 'bc-bd', from: 'bc', to: 'bd' },
      { id: 'bc-cd', from: 'bc', to: 'cd' },
      { id: 'bd-cd', from: 'bd', to: 'cd' },
    ],
    positions: { 
      ab: [150, 50], 
      ac: [80, 150], 
      bc: [150, 150], 
      bd: [220, 150], 
      cd: [150, 240] 
    } as Record<string, number[]>,
  };

  // 关联矩阵
  const undirectedIncidence = [
    [1, 1, 0, 0, 0],
    [1, 0, 1, 1, 0],
    [0, 1, 1, 0, 1],
    [0, 0, 0, 1, 1],
  ];

  const directedIncidence = [
    [-1, 1, 0, 0, 0],
    [1, 0, -1, 1, 0],
    [0, -1, 1, 0, -1],
    [0, 0, 0, -1, 1],
  ];

  const lineGraphAdjacency = [
    [0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 1, 0, 1],
    [0, 1, 1, 1, 0],
  ];

  const currentGraph = graphType === 'undirected' ? undirectedGraph : graphType === 'directed' ? directedGraph : lineGraph;
  const currentMatrix = graphType === 'undirected' ? undirectedIncidence : graphType === 'directed' ? directedIncidence : lineGraphAdjacency;

  // 计算度数
  const degrees = useMemo(() => {
    if (graphType === 'line') return [];
    return currentMatrix.map(row => row.reduce((sum, val) => sum + Math.abs(val), 0));
  }, [graphType, currentMatrix]);

  // 教学步骤
  const tutorialSteps = useMemo(() => {
    if (graphType !== 'undirected') return [];
    return [
      { node: 'a', edges: ['ab', 'ac'], desc: '节点a与边ab、ac关联' },
      { node: 'b', edges: ['ab', 'bc', 'bd'], desc: '节点b与边ab、bc、bd关联' },
      { node: 'c', edges: ['ac', 'bc', 'cd'], desc: '节点c与边ac、bc、cd关联' },
      { node: 'd', edges: ['bd', 'cd'], desc: '节点d与边bd、cd关联' },
    ];
  }, [graphType]);

  // 矩阵乘法计算
  const calculateLineGraph = () => {
    const C = undirectedIncidence;
    const CT = C[0].map((_, colIndex) => C.map(row => row[colIndex]));
    const CTC = CT.map(row => 
      C[0].map((_, j) => row.reduce((sum, val, k) => sum + val * C[k][j], 0))
    );
    const I = CTC.map((row, i) => row.map((val, j) => i === j ? 2 : 0));
    const AL = CTC.map((row, i) => row.map((val, j) => val - I[i][j]));
    return { C, CT, CTC, I, AL };
  };

  // 检查节点和边的关联
  const isIncident = (nodeIdx: number, edgeIdx: number) => {
    if (graphType === 'line') return false;
    const node = currentGraph.nodes[nodeIdx];
    const edge = currentGraph.edges[edgeIdx];
    return edge.from === node || edge.to === node;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          21.2 关联矩阵
        </h3>
        <p className="text-orange-100 text-sm">
          节点与边的关系矩阵
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-orange-50 rounded-xl p-4 border border-orange-200">
          <h4 className="font-semibold text-orange-800 mb-3">核心概念</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-orange-700 mb-2">关联矩阵 C</div>
              <div className="text-xs space-y-1">
                <div>• 行 = 节点，列 = 边</div>
                <div>• 形状：V × E（节点数 × 边数）</div>
              </div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-blue-700 mb-2">矩阵元素</div>
              <div className="text-xs space-y-1">
                <div>• 无向图：0或1</div>
                <div>• 有向图：-1, 0, +1</div>
              </div>
            </div>
          </div>
        </div>

        {graphType === 'undirected' && (
          <div className="mb-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-blue-800">📖 分步教学：理解关联矩阵</h4>
              <div className="flex gap-2">
                <button
                  onClick={() => setTutorialStep(tutorialStep < 0 ? 0 : -1)}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors text-sm"
                >
                  {tutorialStep < 0 ? '开始教学' : '退出教学'}
                </button>
                {tutorialStep >= 0 && (
                  <>
                    <button
                      onClick={() => setTutorialStep(Math.max(0, tutorialStep - 1))}
                      disabled={tutorialStep === 0}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 text-slate-700 rounded-lg font-semibold transition-colors text-sm disabled:cursor-not-allowed"
                    >
                      ← 上一步
                    </button>
                    <button
                      onClick={() => setTutorialStep(Math.min(tutorialSteps.length - 1, tutorialStep + 1))}
                      disabled={tutorialStep === tutorialSteps.length - 1}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 text-slate-700 rounded-lg font-semibold transition-colors text-sm disabled:cursor-not-allowed"
                    >
                      下一步 →
                    </button>
                  </>
                )}
              </div>
            </div>
            {tutorialStep >= 0 && tutorialStep < tutorialSteps.length && (
              <motion.div
                key={tutorialStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-white rounded-lg border border-blue-300"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-blue-500 text-white rounded-full font-bold">
                    {tutorialStep + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-blue-900">{tutorialSteps[tutorialStep].desc}</div>
                    <div className="text-xs text-slate-600 mt-1">
                      观察节点<strong className="text-blue-600">{tutorialSteps[tutorialStep].node}</strong>对应的矩阵行
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}

        <div className="mb-6 flex gap-3 justify-center">
          {[
            { type: 'undirected' as GraphType, label: '无向图', icon: '🔗' },
            { type: 'directed' as GraphType, label: '有向图', icon: '➡️' },
            { type: 'line' as GraphType, label: '线图', icon: '🔄' },
          ].map(({ type, label, icon }) => (
            <button
              key={type}
              onClick={() => {
                setGraphType(type);
                setHighlightElement(null);
              }}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                graphType === type
                  ? 'bg-orange-500 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* 图可视化 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              {graphType === 'undirected' && '无向图'}
              {graphType === 'directed' && '有向图'}
              {graphType === 'line' && '线图 L(G)'}
            </h4>
            <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {currentGraph.edges.map((edge) => {
                const fromPos = currentGraph.positions[edge.from];
                const toPos = currentGraph.positions[edge.to];
                const isTutorialHighlight = tutorialStep >= 0 && tutorialSteps[tutorialStep]?.edges.includes(edge.id);
                const isHighlight = highlightElement?.type === 'edge' && highlightElement.id === edge.id || isTutorialHighlight;
                
                if (graphType === 'directed') {
                  // 有向边
                  const dx = toPos[0] - fromPos[0];
                  const dy = toPos[1] - fromPos[1];
                  const len = Math.sqrt(dx * dx + dy * dy);
                  const ux = dx / len;
                  const uy = dy / len;
                  
                  return (
                    <g key={edge.id}>
                      <defs>
                        <marker
                          id={`arrow-${edge.id}`}
                          markerWidth="10"
                          markerHeight="10"
                          refX="8"
                          refY="3"
                          orient="auto"
                        >
                          <polygon points="0 0, 10 3, 0 6" fill={isHighlight ? '#f97316' : '#94a3b8'} />
                        </marker>
                      </defs>
                      <line
                        x1={fromPos[0] + ux * 20}
                        y1={fromPos[1] + uy * 20}
                        x2={toPos[0] - ux * 25}
                        y2={toPos[1] - uy * 25}
                        stroke={isHighlight ? '#f97316' : '#94a3b8'}
                        strokeWidth={isHighlight ? '3' : '2'}
                        markerEnd={`url(#arrow-${edge.id})`}
                        onMouseEnter={() => setHighlightElement({ type: 'edge', id: edge.id })}
                        onMouseLeave={() => setHighlightElement(null)}
                        style={{ cursor: 'pointer' }}
                      />
                    </g>
                  );
                } else {
                  // 无向边
                  return (
                    <line
                      key={edge.id}
                      x1={fromPos[0]}
                      y1={fromPos[1]}
                      x2={toPos[0]}
                      y2={toPos[1]}
                      stroke={isHighlight ? '#f97316' : '#94a3b8'}
                      strokeWidth={isHighlight ? '3' : '2'}
                      onMouseEnter={() => setHighlightElement({ type: 'edge', id: edge.id })}
                      onMouseLeave={() => setHighlightElement(null)}
                      style={{ cursor: 'pointer' }}
                    />
                  );
                }
              })}

              {/* 绘制节点 */}
              {currentGraph.nodes.map((node, idx) => {
                const pos = currentGraph.positions[node];
                const isTutorialHighlight = tutorialStep >= 0 && tutorialSteps[tutorialStep]?.node === node;
                const isHighlight = highlightElement?.type === 'node' && highlightElement.id === node || isTutorialHighlight;
                
                return (
                  <g key={node}>
                    <circle
                      cx={pos[0]}
                      cy={pos[1]}
                      r="18"
                      fill={isHighlight ? '#f97316' : graphType === 'line' ? '#3b82f6' : '#10b981'}
                      stroke="white"
                      strokeWidth="2"
                      onMouseEnter={() => setHighlightElement({ type: 'node', id: node })}
                      onMouseLeave={() => setHighlightElement(null)}
                      style={{ cursor: 'pointer' }}
                    />
                    <text
                      x={pos[0]}
                      y={pos[1] + 5}
                      textAnchor="middle"
                      className="text-xs font-bold fill-white pointer-events-none"
                    >
                      {node}
                    </text>
                  </g>
                );
              })}
            </svg>

            {graphType === 'line' && (
              <div className="mt-4 p-4 bg-blue-50 rounded border border-blue-200">
                <div className="text-sm text-slate-700">
                  <div className="font-semibold text-blue-800 mb-2">线图定义</div>
                  <div className="text-xs space-y-1">
                    <div>• 原图的<strong>边</strong>变成线图的<strong>节点</strong></div>
                    <div>• 若两条边在原图共享节点，则在线图中连接</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              {graphType === 'line' ? '邻接矩阵 A_L' : '关联矩阵 C'}
            </h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid gap-1 text-center text-xs" style={{ 
                gridTemplateColumns: `repeat(${currentGraph.edges.length + 1}, minmax(0, 1fr))` 
              }}>
                <div></div>
                {(graphType === 'line' ? currentGraph.nodes : currentGraph.edges.map(e => e.id)).map((label) => (
                  <div key={label} className="font-bold text-slate-700 text-[10px]">
                    {label}
                  </div>
                ))}
                
                {currentMatrix.map((row, i) => (
                  <React.Fragment key={i}>
                    <div className={`font-bold flex items-center text-[10px] ${
                      tutorialStep >= 0 && tutorialSteps[tutorialStep]?.node === currentGraph.nodes[i]
                        ? 'text-blue-600 scale-110'
                        : 'text-slate-700'
                    }`}>
                      {currentGraph.nodes[i]}
                    </div>
                    {row.map((val, j) => {
                      const nodeHighlight = highlightElement?.type === 'node' && highlightElement.id === currentGraph.nodes[i];
                      const edgeHighlight = highlightElement?.type === 'edge' && highlightElement.id === (graphType === 'line' ? currentGraph.nodes[j] : currentGraph.edges[j].id);
                      const tutorialHighlight = tutorialStep >= 0 && 
                        tutorialSteps[tutorialStep]?.node === currentGraph.nodes[i] && 
                        tutorialSteps[tutorialStep]?.edges.includes(currentGraph.edges[j]?.id);
                      const isHighlight = nodeHighlight || edgeHighlight || tutorialHighlight;
                      
                      return (
                        <div
                          key={j}
                          className={`aspect-square flex items-center justify-center font-bold rounded text-[10px] ${
                            isHighlight
                              ? 'bg-orange-500 text-white ring-2 ring-orange-300'
                              : val > 0
                                ? 'bg-green-500 text-white'
                                : val < 0
                                  ? 'bg-red-500 text-white'
                                  : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          {val === 0 ? '0' : val > 0 ? (val === 1 ? '1' : val) : val}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {graphType !== 'line' && degrees.length > 0 && (
              <div className="mt-4 p-4 bg-purple-50 rounded border border-purple-200">
                <div className="text-sm text-slate-700">
                  <div className="font-semibold text-purple-800 mb-2">节点度数（行和）</div>
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    {currentGraph.nodes.map((node, idx) => (
                      <div key={node} className="p-2 bg-white rounded border flex justify-between">
                        <span className="font-bold">{node}:</span>
                        <span className="text-purple-700">{degrees[idx]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 space-y-3">
              <AnimatePresence mode="wait">
                {graphType === 'undirected' && (
                  <motion.div
                    key="undirected"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-green-50 rounded border border-green-200 text-sm"
                  >
                    <div className="font-semibold text-green-800 mb-2">无向图特点</div>
                    <div className="text-xs text-slate-700 space-y-1">
                      <div>• 元素为0或1</div>
                      <div>• 每列和 = 2（每条边连接2个节点）</div>
                      <div>• 每行和 = 该节点的度</div>
                    </div>
                  </motion.div>
                )}

                {graphType === 'directed' && (
                  <motion.div
                    key="directed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-red-50 rounded border border-red-200 text-sm"
                  >
                    <div className="font-semibold text-red-800 mb-2">有向图特点</div>
                    <div className="text-xs text-slate-700 space-y-1">
                      <div>• <strong>+1</strong>：边的起点（出）</div>
                      <div>• <strong>-1</strong>：边的终点（入）</div>
                      <div>• <strong>0</strong>：不相关</div>
                      <div>• 每列和 = 0</div>
                      <div>• 行+1数量 = 出度，行-1数量 = 入度</div>
                    </div>
                  </motion.div>
                )}

                {graphType === 'line' && (
                  <motion.div
                    key="line"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <div className="p-4 bg-blue-50 rounded border border-blue-200 text-sm">
                      <div className="font-semibold text-blue-800 mb-2">线图邻接矩阵关系</div>
                      <div className="text-xs text-slate-700 space-y-2">
                        <div className="font-mono text-center p-2 bg-white rounded">
                          A<sub>L</sub> = C<sup>T</sup> · C - 2I
                        </div>
                        <div>其中C是原图的关联矩阵</div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <button
                        onClick={() => setShowCalculation(!showCalculation)}
                        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors text-sm"
                      >
                        {showCalculation ? '隐藏' : '显示'}矩阵计算过程
                      </button>
                    </div>

                    <AnimatePresence>
                      {showCalculation && (() => {
                        const { C, CT, CTC, I, AL } = calculateLineGraph();
                        return (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-4 p-4 bg-white rounded border border-blue-300"
                          >
                            <div className="text-xs space-y-3">
                              <div>
                                <div className="font-semibold text-blue-800 mb-2">步骤1: C<sup>T</sup> (转置)</div>
                                <div className="text-[10px] font-mono bg-slate-50 p-2 rounded">
                                  {CT.slice(0, 3).map((row, i) => (
                                    <div key={i}>[{row.join(', ')}]</div>
                                  ))}
                                  <div className="text-slate-500">...</div>
                                </div>
                              </div>
                              
                              <div>
                                <div className="font-semibold text-green-800 mb-2">步骤2: C<sup>T</sup> · C</div>
                                <div className="text-[10px] font-mono bg-slate-50 p-2 rounded">
                                  {CTC.slice(0, 3).map((row, i) => (
                                    <div key={i}>[{row.join(', ')}]</div>
                                  ))}
                                  <div className="text-slate-500">...</div>
                                </div>
                              </div>
                              
                              <div>
                                <div className="font-semibold text-orange-800 mb-2">步骤3: -2I</div>
                                <div className="text-[10px] font-mono bg-slate-50 p-2 rounded">
                                  {I.slice(0, 3).map((row, i) => (
                                    <div key={i}>[{row.join(', ')}]</div>
                                  ))}
                                  <div className="text-slate-500">...</div>
                                </div>
                              </div>
                              
                              <div>
                                <div className="font-semibold text-purple-800 mb-2">结果: A<sub>L</sub></div>
                                <div className="text-[10px] font-mono bg-purple-50 p-2 rounded border border-purple-300">
                                  {AL.map((row, i) => (
                                    <div key={i}>[{row.join(', ')}]</div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })()}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">📊 关联矩阵 vs 邻接矩阵</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="p-3 bg-white rounded border text-xs">
                <div className="font-semibold text-orange-700 mb-1">邻接矩阵</div>
                <div>节点 × 节点<br/>描述节点间关系</div>
              </div>
              <div className="p-3 bg-white rounded border text-xs">
                <div className="font-semibold text-green-700 mb-1">关联矩阵</div>
                <div>节点 × 边<br/>描述节点-边关系</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🔍 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>网络流</strong>：节点-边关系建模</div>
              <div>• <strong>电路分析</strong>：基尔霍夫定律</div>
              <div>• <strong>化学结构</strong>：分子图表示</div>
              <div>• <strong>优化问题</strong>：线性规划约束</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">💡 关键性质</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• 稀疏矩阵（多数元素为0）</div>
              <div>• 每列最多2个非零元素（无向图）</div>
              <div>• 每列恰好2个非零元素（有向图）</div>
              <div>• 秩 ≤ min(V, E)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
