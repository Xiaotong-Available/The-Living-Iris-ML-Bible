'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type GraphType = 'undirected' | 'directed';

export default function DegreeMatrixDemo() {
  const [graphType, setGraphType] = useState<GraphType>('undirected');
  const [showCalculation, setShowCalculation] = useState(false);
  const [calculationStep, setCalculationStep] = useState(0);
  const [viewMode, setViewMode] = useState<'matrix' | 'heatmap'>('matrix');

  const undirectedGraph = {
    nodes: ['a', 'b', 'c', 'd'],
    edges: [
      { from: 'a', to: 'b' },
      { from: 'a', to: 'c' },
      { from: 'b', to: 'c' },
      { from: 'b', to: 'd' },
      { from: 'c', to: 'd' },
    ],
    positions: { a: [80, 80], b: [220, 80], c: [220, 220], d: [80, 220] } as Record<string, number[]>,
    degrees: [2, 3, 3, 2],
  };

  const directedGraph = {
    nodes: ['a', 'b', 'c', 'd'],
    edges: [
      { from: 'b', to: 'a' },
      { from: 'a', to: 'c' },
      { from: 'c', to: 'b' },
      { from: 'b', to: 'd' },
      { from: 'd', to: 'c' },
    ],
    positions: { a: [80, 80], b: [220, 80], c: [220, 220], d: [80, 220] } as Record<string, number[]>,
    inDegrees: [1, 1, 2, 1],
    outDegrees: [1, 2, 1, 1],
  };

  const currentGraph = graphType === 'undirected' ? undirectedGraph : directedGraph;

  // 邻接矩阵
  const adjacencyMatrix = graphType === 'undirected' 
    ? [[0, 1, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 1, 0]]
    : [[0, 0, 1, 0], [1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 0]];

  // 度矩阵
  const degreeMatrix = graphType === 'undirected'
    ? [[2, 0, 0, 0], [0, 3, 0, 0], [0, 0, 3, 0], [0, 0, 0, 2]]
    : {
        in: [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 2, 0], [0, 0, 0, 1]],
        out: [[1, 0, 0, 0], [0, 2, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]],
      };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          21.3 度矩阵
        </h3>
        <p className="text-green-100 text-sm">
          对角矩阵，对角线元素 = 节点度数
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-green-800">💡 分步计算演示</h4>
            <button
              onClick={() => {
                setShowCalculation(!showCalculation);
                setCalculationStep(0);
              }}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors text-sm"
            >
              {showCalculation ? '隐藏' : '显示'}计算过程
            </button>
          </div>
          {showCalculation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4 p-4 bg-white rounded-lg border border-green-300"
            >
              <div className="flex items-center gap-2">
                {[0, 1, 2, 3].map(step => (
                  <button
                    key={step}
                    onClick={() => setCalculationStep(step)}
                    className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                      calculationStep === step
                        ? 'bg-green-500 text-white'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    步骤{step + 1}
                  </button>
                ))}
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                {calculationStep === 0 && (
                  <div className="space-y-2 text-sm">
                    <div className="font-semibold text-green-800">步骤1：观察邻接矩阵</div>
                    <div className="text-slate-700">邻接矩阵A描述了图的连接关系</div>
                  </div>
                )}
                {calculationStep === 1 && (
                  <div className="space-y-2 text-sm">
                    <div className="font-semibold text-green-800">步骤2：计算行和（或列和）</div>
                    <div className="text-slate-700">
                      {graphType === 'undirected' ? (
                        <div>每一行的和 = 该节点的度数<br/>
                        例如：第1行 [0,1,1,0] 的和 = 2</div>
                      ) : (
                        <div>行和 = 出度，列和 = 入度<br/>
                        例如：第1行 [0,0,1,0] 的和 = 1（出度）</div>
                      )}
                    </div>
                  </div>
                )}
                {calculationStep === 2 && (
                  <div className="space-y-2 text-sm">
                    <div className="font-semibold text-green-800">步骤3：构造对角矩阵</div>
                    <div className="text-slate-700">
                      将计算得到的度数放在对角线上，其他位置为0
                    </div>
                  </div>
                )}
                {calculationStep === 3 && (
                  <div className="space-y-2 text-sm">
                    <div className="font-semibold text-green-800">步骤4：得到度矩阵</div>
                    <div className="text-slate-700">
                      度矩阵是一个对角矩阵，对角线元素表示各节点的度数
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>

        <div className="mb-6 bg-green-50 rounded-xl p-4 border border-green-200">
          <h4 className="font-semibold text-green-800 mb-3">度矩阵定义</h4>
          <div className="p-4 bg-white rounded border">
            <div className="text-center mb-3">
              <div className="font-mono text-lg mb-2">
                D = diag(A · <strong>1</strong>)
              </div>
              <div className="text-sm text-slate-600">
                邻接矩阵A的行和（或列和）构成的对角矩阵
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-blue-50 rounded text-xs">
                <div className="font-semibold text-blue-700 mb-1">无向图</div>
                <div>D[i][i] = 节点i的度数</div>
              </div>
              <div className="p-3 bg-red-50 rounded text-xs">
                <div className="font-semibold text-red-700 mb-1">有向图</div>
                <div>D<sub>in</sub>[i][i] = 入度<br/>D<sub>out</sub>[i][i] = 出度</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex gap-3 justify-center flex-wrap">
          <div className="flex gap-2">
            {[
              { mode: 'matrix' as const, label: '矩阵视图', icon: '📊' },
              { mode: 'heatmap' as const, label: '热图视图', icon: '🎨' },
            ].map(({ mode, label, icon }) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors text-sm ${
                  viewMode === mode
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {icon} {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 flex gap-3 justify-center">
          {[
            { type: 'undirected' as GraphType, label: '无向图', icon: '🔗' },
            { type: 'directed' as GraphType, label: '有向图', icon: '➡️' },
          ].map(({ type, label, icon }) => (
            <button
              key={type}
              onClick={() => setGraphType(type)}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                graphType === type
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 图可视化 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              {graphType === 'undirected' ? '无向图' : '有向图'}
            </h4>
            <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {currentGraph.edges.map((edge, idx) => {
                const fromPos = currentGraph.positions[edge.from];
                const toPos = currentGraph.positions[edge.to];
                
                if (graphType === 'directed') {
                  const dx = toPos[0] - fromPos[0];
                  const dy = toPos[1] - fromPos[1];
                  const len = Math.sqrt(dx * dx + dy * dy);
                  const ux = dx / len;
                  const uy = dy / len;
                  
                  return (
                    <g key={idx}>
                      <defs>
                        <marker
                          id={`arrow-deg-${idx}`}
                          markerWidth="10"
                          markerHeight="10"
                          refX="8"
                          refY="3"
                          orient="auto"
                        >
                          <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
                        </marker>
                      </defs>
                      <line
                        x1={fromPos[0] + ux * 20}
                        y1={fromPos[1] + uy * 20}
                        x2={toPos[0] - ux * 25}
                        y2={toPos[1] - uy * 25}
                        stroke="#94a3b8"
                        strokeWidth="2"
                        markerEnd={`url(#arrow-deg-${idx})`}
                      />
                    </g>
                  );
                } else {
                  return (
                    <line
                      key={idx}
                      x1={fromPos[0]}
                      y1={fromPos[1]}
                      x2={toPos[0]}
                      y2={toPos[1]}
                      stroke="#94a3b8"
                      strokeWidth="2"
                    />
                  );
                }
              })}

              {/* 绘制节点 */}
              {currentGraph.nodes.map((node, idx) => {
                const pos = currentGraph.positions[node];
                const degree = graphType === 'undirected' 
                  ? undirectedGraph.degrees[idx]
                  : directedGraph.inDegrees[idx] + directedGraph.outDegrees[idx];
                
                return (
                  <g key={node}>
                    <circle
                      cx={pos[0]}
                      cy={pos[1]}
                      r="18"
                      fill="#10b981"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <text
                      x={pos[0]}
                      y={pos[1] + 5}
                      textAnchor="middle"
                      className="text-xs font-bold fill-white"
                    >
                      {node}
                    </text>
                    <text
                      x={pos[0]}
                      y={pos[1] - 28}
                      textAnchor="middle"
                      className="text-xs font-bold fill-green-700"
                    >
                      度={degree}
                    </text>
                  </g>
                );
              })}
            </svg>

            {graphType === 'directed' && (
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                {currentGraph.nodes.map((node, idx) => (
                  <div key={node} className="p-2 bg-slate-50 rounded border">
                    <div className="font-bold text-slate-700">{node}:</div>
                    <div className="text-red-600">入度 = {directedGraph.inDegrees[idx]}</div>
                    <div className="text-blue-600">出度 = {directedGraph.outDegrees[idx]}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 邻接矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">邻接矩阵 A</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid grid-cols-5 gap-1 text-center text-xs">
                <div></div>
                {currentGraph.nodes.map((node) => (
                  <div key={node} className="font-bold text-slate-700">{node}</div>
                ))}
                
                {adjacencyMatrix.map((row, i) => (
                  <React.Fragment key={i}>
                    <div className="font-bold text-slate-700 flex items-center">{currentGraph.nodes[i]}</div>
                    {row.map((val, j) => (
                      <div
                        key={j}
                        className={`aspect-square flex items-center justify-center font-bold rounded ${
                          val === 1
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-200 text-slate-400'
                        }`}
                      >
                        {val}
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200 text-xs">
              <div className="font-semibold text-blue-800 mb-2">计算度数</div>
              <div className="text-slate-700">
                {graphType === 'undirected' 
                  ? '每行（或列）求和 = 节点度数'
                  : '行求和 = 出度，列求和 = 入度'}
              </div>
            </div>
          </div>

          {/* 度矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              度矩阵 D {viewMode === 'heatmap' && '（热图）'}
            </h4>
            {viewMode === 'heatmap' ? (
              <div className="space-y-4">
                {graphType === 'undirected' ? (
                  <div>
                    <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                      <svg width="100%" height="220" viewBox="0 0 280 220">
                        {/* 热图单元格 */}
                        {(degreeMatrix as number[][]).map((row, i) => 
                          row.map((val, j) => {
                            const size = 60;
                            const x = 20 + j * (size + 2);
                            const y = 20 + i * (size + 2);
                            const intensity = val / Math.max(...undirectedGraph.degrees);
                            
                            return (
                              <g key={`${i}-${j}`}>
                                <rect
                                  x={x}
                                  y={y}
                                  width={size}
                                  height={size}
                                  fill={i === j ? `rgb(${Math.floor(255 * (1 - intensity))}, ${Math.floor(100 + 155 * intensity)}, ${Math.floor(100 + 155 * intensity)})` : '#e2e8f0'}
                                  stroke="white"
                                  strokeWidth="2"
                                />
                                {i === j && (
                                  <text
                                    x={x + size / 2}
                                    y={y + size / 2 + 5}
                                    textAnchor="middle"
                                    className="text-lg font-bold fill-white"
                                  >
                                    {val}
                                  </text>
                                )}
                              </g>
                            );
                          })
                        )}
                        {/* 标签 */}
                        {currentGraph.nodes.map((node, i) => (
                          <g key={node}>
                            <text x={10} y={40 + i * 62} textAnchor="end" className="text-xs font-bold fill-slate-700">
                              {node}
                            </text>
                            <text x={50 + i * 62} y={15} textAnchor="middle" className="text-xs font-bold fill-slate-700">
                              {node}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-xs">
                      <span>度数：</span>
                      <div className="flex-1 flex items-center gap-1">
                        <span className="text-slate-600">低</span>
                        <div className="flex-1 h-4 rounded" style={{ background: 'linear-gradient(to right, #10b981, #059669)' }}></div>
                        <span className="text-slate-600">高</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-semibold text-red-700 mb-2">入度矩阵热图</div>
                      <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                        <svg width="100%" height="220" viewBox="0 0 280 220">
                          {(degreeMatrix as any).in.map((row: number[], i: number) => 
                            row.map((val: number, j: number) => {
                              const size = 60;
                              const x = 20 + j * (size + 2);
                              const y = 20 + i * (size + 2);
                              const intensity = val / Math.max(...directedGraph.inDegrees);
                              
                              return (
                                <g key={`${i}-${j}`}>
                                  <rect
                                    x={x}
                                    y={y}
                                    width={size}
                                    height={size}
                                    fill={i === j ? `rgb(${Math.floor(255 * (1 - intensity))}, ${Math.floor(100 + 155 * intensity * 0.5)}, ${Math.floor(100 + 155 * intensity)})` : '#e2e8f0'}
                                    stroke="white"
                                    strokeWidth="2"
                                  />
                                  {i === j && val > 0 && (
                                    <text
                                      x={x + size / 2}
                                      y={y + size / 2 + 5}
                                      textAnchor="middle"
                                      className="text-lg font-bold fill-white"
                                    >
                                      {val}
                                    </text>
                                  )}
                                </g>
                              );
                            })
                          )}
                        </svg>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-blue-700 mb-2">出度矩阵热图</div>
                      <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                        <svg width="100%" height="220" viewBox="0 0 280 220">
                          {(degreeMatrix as any).out.map((row: number[], i: number) => 
                            row.map((val: number, j: number) => {
                              const size = 60;
                              const x = 20 + j * (size + 2);
                              const y = 20 + i * (size + 2);
                              const intensity = val / Math.max(...directedGraph.outDegrees);
                              
                              return (
                                <g key={`${i}-${j}`}>
                                  <rect
                                    x={x}
                                    y={y}
                                    width={size}
                                    height={size}
                                    fill={i === j ? `rgb(${Math.floor(100 + 155 * intensity * 0.5)}, ${Math.floor(100 + 155 * intensity)}, ${Math.floor(255 * (1 - intensity))})` : '#e2e8f0'}
                                    stroke="white"
                                    strokeWidth="2"
                                  />
                                  {i === j && val > 0 && (
                                    <text
                                      x={x + size / 2}
                                      y={y + size / 2 + 5}
                                      textAnchor="middle"
                                      className="text-lg font-bold fill-white"
                                    >
                                      {val}
                                    </text>
                                  )}
                                </g>
                              );
                            })
                          )}
                        </svg>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : graphType === 'undirected' ? (
              <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                <div className="grid grid-cols-5 gap-1 text-center text-xs">
                  <div></div>
                  {currentGraph.nodes.map((node) => (
                    <div key={node} className="font-bold text-slate-700">{node}</div>
                  ))}
                  
                  {(degreeMatrix as number[][]).map((row, i) => (
                    <React.Fragment key={i}>
                      <div className="font-bold text-slate-700 flex items-center">{currentGraph.nodes[i]}</div>
                      {row.map((val, j) => (
                        <div
                          key={j}
                          className={`aspect-square flex items-center justify-center font-bold rounded ${
                            i === j
                              ? 'bg-green-500 text-white text-base'
                              : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          {val}
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-semibold text-red-700 mb-2">入度矩阵 D<sub>in</sub></div>
                  <div className="bg-slate-50 rounded-lg border border-slate-200 p-3">
                    <div className="grid grid-cols-5 gap-1 text-center text-xs">
                      <div></div>
                      {currentGraph.nodes.map((node) => (
                        <div key={node} className="font-bold text-slate-700 text-[10px]">{node}</div>
                      ))}
                      
                      {(degreeMatrix as any).in.map((row: number[], i: number) => (
                        <React.Fragment key={i}>
                          <div className="font-bold text-slate-700 flex items-center text-[10px]">{currentGraph.nodes[i]}</div>
                          {row.map((val, j) => (
                            <div
                              key={j}
                              className={`aspect-square flex items-center justify-center font-bold rounded text-[10px] ${
                                i === j
                                  ? 'bg-red-500 text-white'
                                  : 'bg-slate-200 text-slate-400'
                              }`}
                            >
                              {val}
                            </div>
                          ))}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-semibold text-blue-700 mb-2">出度矩阵 D<sub>out</sub></div>
                  <div className="bg-slate-50 rounded-lg border border-slate-200 p-3">
                    <div className="grid grid-cols-5 gap-1 text-center text-xs">
                      <div></div>
                      {currentGraph.nodes.map((node) => (
                        <div key={node} className="font-bold text-slate-700 text-[10px]">{node}</div>
                      ))}
                      
                      {(degreeMatrix as any).out.map((row: number[], i: number) => (
                        <React.Fragment key={i}>
                          <div className="font-bold text-slate-700 flex items-center text-[10px]">{currentGraph.nodes[i]}</div>
                          {row.map((val, j) => (
                            <div
                              key={j}
                              className={`aspect-square flex items-center justify-center font-bold rounded text-[10px] ${
                                i === j
                                  ? 'bg-blue-500 text-white'
                                  : 'bg-slate-200 text-slate-400'
                              }`}
                            >
                              {val}
                            </div>
                          ))}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 p-3 bg-green-50 rounded border border-green-200 text-xs">
              <div className="font-semibold text-green-800 mb-2">度矩阵性质</div>
              <div className="text-slate-700 space-y-1">
                <div>• 对角矩阵（非对角线元素=0）</div>
                <div>• D[i][i] = 节点i的度数</div>
                <div>• 用于计算拉普拉斯矩阵</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🎯 关键应用</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>拉普拉斯矩阵</strong>：L = D - A</div>
              <div>• <strong>归一化邻接矩阵</strong>：D<sup>-1</sup>A</div>
              <div>• <strong>中心性分析</strong>：度中心性</div>
              <div>• <strong>图谱理论</strong>：谱分解基础</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">💡 度数意义</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>无向图</strong>：连接的边数</div>
              <div>• <strong>有向图（入度）</strong>：指向该节点的边</div>
              <div>• <strong>有向图（出度）</strong>：从该节点发出的边</div>
              <div>• 度数大 → 重要节点（hub）</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">📐 矩阵运算</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="p-3 bg-white rounded border text-xs">
                <div className="font-mono mb-1">D = diag(A · <strong>1</strong>)</div>
                <div className="text-[10px]">邻接矩阵行和的对角化</div>
              </div>
              <div className="p-3 bg-white rounded border text-xs">
                <div className="font-mono mb-1">tr(D) = 2|E|</div>
                <div className="text-[10px]">对角线和 = 2倍边数（无向图）</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
