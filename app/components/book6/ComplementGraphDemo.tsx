'use client';
import React, { useState, useMemo } from 'react';

export default function ComplementGraphDemo() {
  const [numNodes] = useState(9);

  // 随机生成一个图G（保持固定以便展示）
  const graphG = useMemo(() => {
    const edges: [number, number][] = [];
    const seed = 8;
    const rng = (x: number) => {
      x = Math.sin(x) * 10000;
      return x - Math.floor(x);
    };
    
    let counter = seed;
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        if (rng(counter++) > 0.5) {
          edges.push([i, j]);
        }
      }
    }
    return edges;
  }, [numNodes]);

  // 计算补图
  const graphGBar = useMemo(() => {
    const edges: [number, number][] = [];
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        const hasEdge = graphG.some(([a, b]) => 
          (a === i && b === j) || (a === j && b === i)
        );
        if (!hasEdge) {
          edges.push([i, j]);
        }
      }
    }
    return edges;
  }, [graphG, numNodes]);

  // 完全图
  const completeGraph = useMemo(() => {
    const edges: [number, number][] = [];
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        edges.push([i, j]);
      }
    }
    return edges;
  }, [numNodes]);

  const getAdjacencyMatrix = (edges: [number, number][]) => {
    const matrix = Array(numNodes).fill(0).map(() => Array(numNodes).fill(0));
    edges.forEach(([i, j]) => {
      matrix[i][j] = 1;
      matrix[j][i] = 1;
    });
    return matrix;
  };

  const matrixG = getAdjacencyMatrix(graphG);
  const matrixGBar = getAdjacencyMatrix(graphGBar);
  const matrixComplete = getAdjacencyMatrix(completeGraph);

  const renderGraph = (edges: [number, number][], title: string) => {
    const radius = 120;
    const centerX = 150;
    const centerY = 150;

    return (
      <div className="min-w-0">
        <h5 className="font-semibold text-slate-800 mb-3">{title}</h5>
        <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-slate-50 rounded-lg border border-slate-200">
          {/* 绘制边 */}
          {edges.map(([from, to], idx) => {
            const angle1 = (from / numNodes) * 2 * Math.PI - Math.PI / 2;
            const angle2 = (to / numNodes) * 2 * Math.PI - Math.PI / 2;
            const x1 = centerX + radius * Math.cos(angle1);
            const y1 = centerY + radius * Math.sin(angle1);
            const x2 = centerX + radius * Math.cos(angle2);
            const y2 = centerY + radius * Math.sin(angle2);

            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#94a3b8"
                strokeWidth="1"
                opacity="0.6"
              />
            );
          })}

          {/* 绘制节点 */}
          {Array.from({ length: numNodes }).map((_, i) => {
            const angle = (i / numNodes) * 2 * Math.PI - Math.PI / 2;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);

            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={y}
                  r="12"
                  fill="#3b82f6"
                  stroke="white"
                  strokeWidth="2"
                />
                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  className="text-xs font-bold fill-white"
                >
                  {i}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="mt-2 text-center text-sm text-slate-600">
          边数: <span className="font-bold text-blue-600">{edges.length}</span>
        </div>
      </div>
    );
  };

  const renderMatrix = (matrix: number[][], label: string) => {
    return (
      <div className="min-w-0">
        <h5 className="font-semibold text-slate-800 mb-3">{label}</h5>
        <div className="bg-slate-50 rounded-lg border border-slate-200 p-3 overflow-auto">
          <div className="inline-grid gap-px text-center" style={{
            gridTemplateColumns: `repeat(${numNodes}, minmax(0, 1fr))`
          }}>
            {matrix.map((row, i) => (
              row.map((val, j) => (
                <div
                  key={`${i}-${j}`}
                  className={`w-6 h-6 flex items-center justify-center text-xs font-bold ${
                    val === 1
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-400'
                  }`}
                >
                  {val}
                </div>
              ))
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          图6: 补图、完全图
        </h3>
        <p className="text-green-100 text-sm">
          A̅ = J - I - A（补图的邻接矩阵）
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-blue-50 rounded-xl p-4 border border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-3">补图定义</h4>
          <div className="text-sm text-slate-700 space-y-2">
            <p>
              简单图G的<strong>补图</strong> G̅，是与G具有相同节点集，
              但边集完全互补的图。即：
            </p>
            <div className="p-3 bg-white rounded border font-mono text-center text-base">
              A̅ = J - I - A
            </div>
            <div className="text-xs space-y-1">
              <div>• <strong>A̅</strong>：补图的邻接矩阵</div>
              <div>• <strong>J</strong>：全1矩阵</div>
              <div>• <strong>I</strong>：单位矩阵</div>
              <div>• <strong>A</strong>：原图的邻接矩阵</div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* 图G */}
          <div className="grid lg:grid-cols-2 gap-6 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-blue-500 text-white rounded-lg font-bold mb-4">
                图 G
              </div>
              {renderGraph(graphG, '原图')}
            </div>
            {renderMatrix(matrixG, '邻接矩阵 A')}
          </div>

          {/* 加号 */}
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              +
            </div>
          </div>

          {/* 补图G̅ */}
          <div className="grid lg:grid-cols-2 gap-6 p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-green-500 text-white rounded-lg font-bold mb-4">
                补图 G̅
              </div>
              {renderGraph(graphGBar, '补图')}
            </div>
            {renderMatrix(matrixGBar, '邻接矩阵 A̅')}
          </div>

          {/* 等号 */}
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-purple-400 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              =
            </div>
          </div>

          {/* 完全图 */}
          <div className="grid lg:grid-cols-2 gap-6 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-purple-500 text-white rounded-lg font-bold mb-4">
                完全图 K₉
              </div>
              {renderGraph(completeGraph, '完全图')}
            </div>
            {renderMatrix(matrixComplete, 'J - I')}
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">验证公式</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold mb-2">A + A̅ = J - I</div>
                <div className="text-xs">
                  原图 + 补图 = 完全图邻接矩阵
                </div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold mb-2">边数验证</div>
                <div className="text-xs space-y-1">
                  <div>G的边数: {graphG.length}</div>
                  <div>G̅的边数: {graphGBar.length}</div>
                  <div>K₉的边数: {completeGraph.length}</div>
                  <div className="text-green-600 font-semibold">
                    {graphG.length} + {graphGBar.length} = {completeGraph.length} ✓
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">性质</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-orange-700 mb-2">补图的补图</div>
                <div className="text-xs">
                  (G̅)̅ = G<br/>
                  补图的补图是原图
                </div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2">度数关系</div>
                <div className="text-xs">
                  deg_G̅(v) = (n-1) - deg_G(v)<br/>
                  补图中节点的度 = 总节点数-1 - 原图度数
                </div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-2">NetworkX</div>
                <div className="text-xs font-mono">
                  nx.complement(G)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
