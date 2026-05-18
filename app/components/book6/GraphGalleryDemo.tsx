'use client';
import React, { useState } from 'react';

interface GraphConfig {
  edges: [string, string][];
  matrix: number[][];
}

export default function GraphGalleryDemo() {
  const [selectedGraph, setSelectedGraph] = useState(0);

  const graphs: GraphConfig[] = [
    {
      edges: [['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'c'], ['b', 'd'], ['c', 'd']],
      matrix: [[0, 1, 1, 1], [1, 0, 1, 1], [1, 1, 0, 1], [1, 1, 1, 0]]
    },
    {
      edges: [],
      matrix: [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]
    },
    {
      edges: [['a', 'b'], ['a', 'd'], ['b', 'c'], ['b', 'd'], ['c', 'd']],
      matrix: [[0, 1, 0, 1], [1, 0, 1, 1], [0, 1, 0, 1], [1, 1, 1, 0]]
    },
    {
      edges: [['a', 'b'], ['a', 'c'], ['b', 'c'], ['b', 'd'], ['c', 'd']],
      matrix: [[0, 1, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 1, 0]]
    },
    {
      edges: [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a']],
      matrix: [[0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 0, 1], [1, 0, 1, 0]]
    },
    {
      edges: [['a', 'c'], ['a', 'd'], ['b', 'c'], ['b', 'd']],
      matrix: [[0, 0, 1, 1], [0, 0, 1, 1], [1, 1, 0, 0], [1, 1, 0, 0]]
    },
    {
      edges: [['b', 'c'], ['c', 'd'], ['d', 'a']],
      matrix: [[0, 0, 0, 1], [0, 0, 1, 0], [0, 1, 0, 1], [1, 0, 1, 0]]
    },
    {
      edges: [['b', 'c'], ['b', 'd'], ['c', 'd'], ['d', 'a']],
      matrix: [[0, 0, 0, 1], [0, 0, 1, 1], [0, 1, 0, 0], [1, 1, 0, 0]]
    },
    {
      edges: [['a', 'b'], ['a', 'c'], ['a', 'd']],
      matrix: [[0, 1, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]
    },
    {
      edges: [['a', 'b'], ['a', 'd'], ['b', 'd']],
      matrix: [[0, 1, 0, 1], [1, 0, 0, 1], [0, 0, 0, 0], [1, 1, 0, 0]]
    },
    {
      edges: [['a', 'b'], ['a', 'd']],
      matrix: [[0, 1, 0, 1], [1, 0, 0, 0], [0, 0, 0, 0], [1, 0, 0, 0]]
    },
    {
      edges: [['a', 'b'], ['b', 'd']],
      matrix: [[0, 1, 0, 0], [1, 0, 0, 1], [0, 0, 0, 0], [0, 1, 0, 0]]
    },
    {
      edges: [['a', 'b']],
      matrix: [[0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]
    },
    {
      edges: [['b', 'd']],
      matrix: [[0, 0, 0, 0], [0, 0, 0, 1], [0, 0, 0, 0], [0, 1, 0, 0]]
    }
  ];

  const nodes = ['a', 'b', 'c', 'd'];
  const positions: {[key: string]: {x: number, y: number}} = {
    a: { x: 80, y: 80 },
    b: { x: 220, y: 80 },
    c: { x: 220, y: 220 },
    d: { x: 80, y: 220 },
  };

  const currentGraph = graphs[selectedGraph];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          4节点图示例集
        </h3>
        <p className="text-purple-100 text-sm">
          表1：14种典型的4节点无向图及其邻接矩阵
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <div className="grid grid-cols-7 gap-2">
            {graphs.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedGraph(idx)}
                className={`aspect-square rounded-lg border-2 font-semibold text-sm transition-all ${
                  selectedGraph === idx
                    ? 'bg-purple-500 text-white border-purple-600 shadow-lg scale-105'
                    : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">无向图 #{selectedGraph + 1}</h4>
            <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {currentGraph.edges.map(([from, to], idx) => {
                const fromPos = positions[from];
                const toPos = positions[to];
                return (
                  <line
                    key={idx}
                    x1={fromPos.x}
                    y1={fromPos.y}
                    x2={toPos.x}
                    y2={toPos.y}
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => (
                <g key={node}>
                  <circle
                    cx={positions[node].x}
                    cy={positions[node].y}
                    r="25"
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth="3"
                  />
                  <text
                    x={positions[node].x}
                    y={positions[node].y + 6}
                    textAnchor="middle"
                    className="text-lg font-bold fill-white"
                  >
                    {node}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-4 bg-blue-50 rounded-xl p-4 border border-blue-200">
              <h5 className="font-semibold text-blue-800 mb-2">图的性质</h5>
              <div className="text-sm text-slate-700 space-y-1">
                <div>• 节点数: <span className="font-bold">4</span></div>
                <div>• 边数: <span className="font-bold">{currentGraph.edges.length}</span></div>
                <div>• 度序列: <span className="font-mono">[{
                  currentGraph.matrix.map((row, i) => 
                    row.reduce((sum, val) => sum + val, 0)
                  ).join(', ')
                }]</span></div>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">邻接矩阵</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid grid-cols-5 gap-2 text-center">
                <div></div>
                {nodes.map(node => (
                  <div key={node} className="font-bold text-slate-700">
                    {node}
                  </div>
                ))}
                
                {currentGraph.matrix.map((row, i) => (
                  <React.Fragment key={i}>
                    <div className="font-bold text-slate-700 flex items-center">
                      {nodes[i]}
                    </div>
                    {row.map((val, j) => (
                      <div
                        key={j}
                        className={`aspect-square flex items-center justify-center text-sm font-bold rounded ${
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

            <div className="mt-4 space-y-3">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                <h5 className="font-semibold text-green-800 mb-2">对称性验证</h5>
                <div className="text-sm text-slate-700">
                  {currentGraph.matrix.every((row, i) => 
                    row.every((val, j) => val === currentGraph.matrix[j][i])
                  ) ? (
                    <div className="flex items-center gap-2 text-green-700">
                      <span className="text-xl">✓</span>
                      <span>A = A<sup>T</sup>（对称矩阵）</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-red-700">
                      <span className="text-xl">✗</span>
                      <span>A ≠ A<sup>T</sup>（非对称）</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-4 border border-orange-200">
                <h5 className="font-semibold text-orange-800 mb-2">特殊性</h5>
                <div className="text-sm text-slate-700 space-y-1">
                  {currentGraph.edges.length === 6 && (
                    <div>🌟 <strong>完全图</strong> K₄</div>
                  )}
                  {currentGraph.edges.length === 0 && (
                    <div>○ <strong>零图</strong>（无边）</div>
                  )}
                  {currentGraph.edges.length === 4 && 
                   currentGraph.matrix[0][2] === 0 && 
                   currentGraph.matrix[1][3] === 0 && (
                    <div>⊔ <strong>循环图</strong> C₄</div>
                  )}
                  {currentGraph.edges.length === 4 && 
                   currentGraph.matrix[0][0] === 0 && 
                   currentGraph.matrix[1][1] === 0 &&
                   currentGraph.matrix[2][2] === 0 &&
                   currentGraph.matrix[3][3] === 0 &&
                   currentGraph.matrix[0][1] === 0 &&
                   currentGraph.matrix[0][3] === 0 && (
                    <div>⊓⊔ <strong>完全二分图</strong> K₂,₂</div>
                  )}
                  {currentGraph.edges.length === 3 && 
                   currentGraph.matrix[1][0] === 1 &&
                   currentGraph.matrix[2][0] === 1 &&
                   currentGraph.matrix[3][0] === 1 && (
                    <div>⋆ <strong>星形图</strong> S₃</div>
                  )}
                  {![0, 3, 4, 6].includes(currentGraph.edges.length) && (
                    <div className="text-slate-500">一般图</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
          <h4 className="font-bold text-purple-800 mb-3">🎯 练习建议</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-purple-700 mb-2">练习1：图→矩阵</div>
              <div className="text-xs">遮住邻接矩阵，根据图绘制矩阵</div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-blue-700 mb-2">练习2：矩阵→图</div>
              <div className="text-xs">遮住图，根据邻接矩阵绘制图</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
