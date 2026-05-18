'use client';
import React, { useState } from 'react';

type SpecialGraphType = 'complete' | 'bipartite' | 'tetrahedron' | 'cube' | 'octahedron' | 'dodecahedron' | 'icosahedron' | 'tree';

interface GraphData {
  name: string;
  nodes: number;
  edges: [number, number][];
  positions: {[key: number]: {x: number, y: number}};
}

export default function SpecialGraphsDemo() {
  const [selectedGraph, setSelectedGraph] = useState<SpecialGraphType>('complete');

  const graphsData: {[key in SpecialGraphType]: GraphData} = {
    complete: {
      name: '完全图 K₁₀',
      nodes: 10,
      edges: Array.from({ length: 10 }, (_, i) => 
        Array.from({ length: 10 }, (_, j) => j > i ? [i, j] as [number, number] : null)
      ).flat().filter(e => e !== null) as [number, number][],
      positions: Object.fromEntries(
        Array.from({ length: 10 }, (_, i) => {
          const angle = (i / 10) * 2 * Math.PI - Math.PI / 2;
          return [i, { x: 200 + 150 * Math.cos(angle), y: 200 + 150 * Math.sin(angle) }];
        })
      )
    },
    bipartite: {
      name: '完全二分图 K₃,₄',
      nodes: 7,
      edges: [
        [0, 3], [0, 4], [0, 5], [0, 6],
        [1, 3], [1, 4], [1, 5], [1, 6],
        [2, 3], [2, 4], [2, 5], [2, 6],
      ],
      positions: {
        0: { x: 100, y: 100 },
        1: { x: 100, y: 200 },
        2: { x: 100, y: 300 },
        3: { x: 300, y: 75 },
        4: { x: 300, y: 150 },
        5: { x: 300, y: 225 },
        6: { x: 300, y: 300 },
      }
    },
    tetrahedron: {
      name: '正四面体图',
      nodes: 4,
      edges: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]],
      positions: {
        0: { x: 200, y: 80 },
        1: { x: 100, y: 260 },
        2: { x: 300, y: 260 },
        3: { x: 200, y: 200 },
      }
    },
    cube: {
      name: '正六面体图（立方体）',
      nodes: 8,
      edges: [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ],
      positions: {
        0: { x: 100, y: 100 },
        1: { x: 220, y: 100 },
        2: { x: 220, y: 220 },
        3: { x: 100, y: 220 },
        4: { x: 160, y: 160 },
        5: { x: 280, y: 160 },
        6: { x: 280, y: 280 },
        7: { x: 160, y: 280 },
      }
    },
    octahedron: {
      name: '正八面体图',
      nodes: 6,
      edges: [
        [0, 1], [0, 2], [0, 3], [0, 4],
        [1, 2], [2, 3], [3, 4], [4, 1],
        [5, 1], [5, 2], [5, 3], [5, 4],
      ],
      positions: {
        0: { x: 200, y: 80 },
        1: { x: 100, y: 180 },
        2: { x: 200, y: 150 },
        3: { x: 300, y: 180 },
        4: { x: 200, y: 250 },
        5: { x: 200, y: 320 },
      }
    },
    dodecahedron: {
      name: '正十二面体图',
      nodes: 20,
      edges: [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 0],
        [0, 5], [1, 6], [2, 7], [3, 8], [4, 9],
        [5, 10], [6, 11], [7, 12], [8, 13], [9, 14],
        [10, 11], [11, 12], [12, 13], [13, 14], [14, 10],
        [5, 15], [6, 15], [7, 16], [8, 16], [9, 17],
        [10, 17], [12, 18], [13, 18], [14, 19], [15, 19],
        [16, 18], [17, 19], [18, 19], [15, 16], [17, 18],
      ],
      positions: Object.fromEntries(
        Array.from({ length: 20 }, (_, i) => {
          const ring = i < 5 ? 0 : i < 10 ? 1 : i < 15 ? 2 : 3;
          const idx = i % 5;
          const radius = [80, 130, 160, 110][ring];
          const offset = ring === 1 || ring === 3 ? Math.PI / 5 : 0;
          const angle = (idx / 5) * 2 * Math.PI - Math.PI / 2 + offset;
          return [i, { x: 200 + radius * Math.cos(angle), y: 200 + radius * Math.sin(angle) }];
        })
      )
    },
    icosahedron: {
      name: '正二十面体图',
      nodes: 12,
      edges: [
        [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
        [1, 2], [2, 3], [3, 4], [4, 5], [5, 1],
        [1, 6], [2, 6], [2, 7], [3, 7], [3, 8],
        [4, 8], [4, 9], [5, 9], [5, 10], [1, 10],
        [6, 7], [7, 8], [8, 9], [9, 10], [10, 6],
        [6, 11], [7, 11], [8, 11], [9, 11], [10, 11],
      ],
      positions: Object.fromEntries(
        Array.from({ length: 12 }, (_, i) => {
          if (i === 0) return [0, { x: 200, y: 80 }];
          if (i === 11) return [11, { x: 200, y: 320 }];
          const ring = i <= 5 ? 0 : 1;
          const idx = i <= 5 ? i - 1 : i - 6;
          const radius = 130;
          const y = ring === 0 ? 150 : 250;
          const offset = ring === 1 ? Math.PI / 5 : 0;
          const angle = (idx / 5) * 2 * Math.PI - Math.PI / 2 + offset;
          return [i, { x: 200 + radius * Math.cos(angle), y: y }];
        })
      )
    },
    tree: {
      name: '平衡树',
      nodes: 15,
      edges: [
        [0, 1], [0, 2],
        [1, 3], [1, 4],
        [2, 5], [2, 6],
        [3, 7], [3, 8],
        [4, 9], [4, 10],
        [5, 11], [5, 12],
        [6, 13], [6, 14],
      ],
      positions: {
        0: { x: 200, y: 50 },
        1: { x: 100, y: 120 },
        2: { x: 300, y: 120 },
        3: { x: 50, y: 190 },
        4: { x: 150, y: 190 },
        5: { x: 250, y: 190 },
        6: { x: 350, y: 190 },
        7: { x: 25, y: 260 },
        8: { x: 75, y: 260 },
        9: { x: 125, y: 260 },
        10: { x: 175, y: 260 },
        11: { x: 225, y: 260 },
        12: { x: 275, y: 260 },
        13: { x: 325, y: 260 },
        14: { x: 375, y: 260 },
      }
    },
  };

  const currentGraph = graphsData[selectedGraph];

  const getAdjacencyMatrix = () => {
    const n = currentGraph.nodes;
    const matrix = Array(n).fill(0).map(() => Array(n).fill(0));
    currentGraph.edges.forEach(([i, j]) => {
      matrix[i][j] = 1;
      matrix[j][i] = 1;
    });
    return matrix;
  };

  const matrix = getAdjacencyMatrix();

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          表2: 常见特殊图及邻接矩阵
        </h3>
        <p className="text-indigo-100 text-sm">
          探索经典图结构的数学美
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {(Object.keys(graphsData) as SpecialGraphType[]).map(type => (
            <button
              key={type}
              onClick={() => setSelectedGraph(type)}
              className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                selectedGraph === type
                  ? 'bg-indigo-500 text-white shadow-lg scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {graphsData[type].name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {currentGraph.name}
            </h4>
            <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {currentGraph.edges.map(([from, to], idx) => {
                const fromPos = currentGraph.positions[from];
                const toPos = currentGraph.positions[to];
                return (
                  <line
                    key={idx}
                    x1={fromPos.x}
                    y1={fromPos.y}
                    x2={toPos.x}
                    y2={toPos.y}
                    stroke="#64748b"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* 绘制节点 */}
              {Array.from({ length: currentGraph.nodes }).map((_, i) => {
                const pos = currentGraph.positions[i];
                return (
                  <g key={i}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="8"
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 bg-blue-50 rounded-xl p-4 border border-blue-200">
              <h5 className="font-semibold text-blue-800 mb-2">图的性质</h5>
              <div className="text-sm text-slate-700 space-y-1">
                <div className="flex justify-between">
                  <span>节点数 n:</span>
                  <span className="font-bold text-blue-600">{currentGraph.nodes}</span>
                </div>
                <div className="flex justify-between">
                  <span>边数 m:</span>
                  <span className="font-bold text-blue-600">{currentGraph.edges.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>平均度:</span>
                  <span className="font-bold text-blue-600">
                    {(2 * currentGraph.edges.length / currentGraph.nodes).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">邻接矩阵</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 overflow-auto">
              <div className="inline-grid gap-px text-center" style={{
                gridTemplateColumns: `repeat(${currentGraph.nodes}, minmax(0, 1fr))`
              }}>
                {matrix.map((row, i) => (
                  row.map((val, j) => (
                    <div
                      key={`${i}-${j}`}
                      className={`w-6 h-6 flex items-center justify-center text-xs font-bold ${
                        i === j
                          ? 'bg-slate-300 text-slate-600'
                          : val === 1
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-slate-300'
                      }`}
                      title={`a[${i}][${j}] = ${val}`}
                    >
                      {val}
                    </div>
                  ))
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {selectedGraph === 'complete' && (
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200">
                  <h5 className="font-semibold text-orange-800 mb-2">完全图 Kₙ</h5>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 任意两节点间都有边</div>
                    <div>• 边数 = n(n-1)/2</div>
                    <div>• A = J - I（全1矩阵减单位矩阵）</div>
                  </div>
                </div>
              )}
              
              {selectedGraph === 'bipartite' && (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <h5 className="font-semibold text-green-800 mb-2">完全二分图 Kₘ,ₙ</h5>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 两个节点集，集内无边</div>
                    <div>• 集间任意两节点有边</div>
                    <div>• 邻接矩阵呈块状结构</div>
                  </div>
                </div>
              )}

              {['tetrahedron', 'cube', 'octahedron', 'dodecahedron', 'icosahedron'].includes(selectedGraph) && (
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                  <h5 className="font-semibold text-purple-800 mb-2">柏拉图立体图</h5>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 正多面体的顶点-边图</div>
                    <div>• 所有节点度数相同（正则图）</div>
                    <div>• 对称性极高</div>
                  </div>
                </div>
              )}

              {selectedGraph === 'tree' && (
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200">
                  <h5 className="font-semibold text-cyan-800 mb-2">树</h5>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 连通无环图</div>
                    <div>• n个节点有n-1条边</div>
                    <div>• 邻接矩阵高度稀疏</div>
                    <div>• 每条边都是桥</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
