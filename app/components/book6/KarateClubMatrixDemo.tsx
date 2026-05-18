'use client';
import React from 'react';

export default function KarateClubMatrixDemo() {
  // 空手道俱乐部边列表
  const edges: [number, number][] = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 8],
    [0, 10], [0, 11], [0, 12], [0, 13], [0, 17], [0, 19], [0, 21], [0, 31],
    [1, 2], [1, 3], [1, 7], [1, 13], [1, 17], [1, 19], [1, 21], [1, 30],
    [2, 3], [2, 7], [2, 8], [2, 9], [2, 13], [2, 27], [2, 28], [2, 32],
    [3, 7], [3, 12], [3, 13],
    [4, 6], [4, 10],
    [5, 6], [5, 10], [5, 16],
    [6, 16],
    [8, 30], [8, 32], [8, 33],
    [9, 33],
    [13, 33],
    [14, 32], [14, 33],
    [15, 32], [15, 33],
    [18, 32], [18, 33],
    [19, 33],
    [20, 32], [20, 33],
    [22, 32], [22, 33],
    [23, 25], [23, 27], [23, 29], [23, 32], [23, 33],
    [24, 25], [24, 27], [24, 31],
    [25, 31],
    [26, 29], [26, 33],
    [27, 33],
    [28, 31], [28, 33],
    [29, 32], [29, 33],
    [30, 32], [30, 33],
    [31, 32], [31, 33],
    [32, 33],
  ];

  const numNodes = 34;

  // 生成邻接矩阵
  const adjacencyMatrix = Array(numNodes).fill(0).map(() => Array(numNodes).fill(0));
  edges.forEach(([i, j]) => {
    adjacencyMatrix[i][j] = 1;
    adjacencyMatrix[j][i] = 1;
  });

  // 节点位置（spring layout近似）
  const positions: {[key: number]: {x: number, y: number}} = {
    0: {x: 350, y: 250}, 1: {x: 450, y: 200}, 2: {x: 500, y: 280},
    3: {x: 550, y: 250}, 4: {x: 300, y: 320}, 5: {x: 250, y: 200},
    6: {x: 300, y: 150}, 7: {x: 420, y: 160}, 8: {x: 200, y: 300},
    9: {x: 600, y: 250}, 10: {x: 280, y: 380}, 11: {x: 400, y: 380},
    12: {x: 230, y: 230}, 13: {x: 600, y: 300}, 14: {x: 650, y: 330},
    15: {x: 700, y: 300}, 16: {x: 330, y: 100}, 17: {x: 480, y: 380},
    18: {x: 750, y: 270}, 19: {x: 420, y: 420}, 20: {x: 700, y: 350},
    21: {x: 300, y: 440}, 22: {x: 750, y: 330}, 23: {x: 800, y: 290},
    24: {x: 620, y: 400}, 25: {x: 680, y: 400}, 26: {x: 730, y: 370},
    27: {x: 780, y: 350}, 28: {x: 650, y: 430}, 29: {x: 720, y: 400},
    30: {x: 550, y: 400}, 31: {x: 600, y: 430}, 32: {x: 500, y: 350},
    33: {x: 400, y: 330},
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          图3: 空手道俱乐部人员关系图
        </h3>
        <p className="text-cyan-100 text-sm">
          34个节点，78条边的真实社交网络
        </p>
      </div>

      <div className="p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">(a) 无向图</h4>
            <svg width="100%" height="500" viewBox="0 0 900 550" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map(([from, to], idx) => {
                const fromPos = positions[from];
                const toPos = positions[to];
                return (
                  <line
                    key={idx}
                    x1={fromPos.x}
                    y1={fromPos.y}
                    x2={toPos.x}
                    y2={toPos.y}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    opacity="0.4"
                  />
                );
              })}

              {/* 绘制节点 */}
              {Array.from({ length: numNodes }).map((_, i) => {
                const pos = positions[i];
                return (
                  <g key={i}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="15"
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      className="text-xs font-bold fill-white"
                    >
                      {i}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">(b) 邻接矩阵热图</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-2 overflow-auto">
              <svg width="100%" height="500" viewBox="0 0 340 340">
                {/* 热图 */}
                {adjacencyMatrix.map((row, i) => (
                  row.map((val, j) => (
                    <rect
                      key={`${i}-${j}`}
                      x={j * 10}
                      y={i * 10}
                      width={9.5}
                      height={9.5}
                      fill={val === 1 ? '#fef3c7' : '#1e3a8a'}
                      stroke="none"
                    />
                  ))
                ))}
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">图的统计</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="flex justify-between">
                <span>节点数:</span>
                <span className="font-bold text-blue-600">34</span>
              </div>
              <div className="flex justify-between">
                <span>边数:</span>
                <span className="font-bold text-blue-600">78</span>
              </div>
              <div className="flex justify-between">
                <span>平均度:</span>
                <span className="font-bold text-blue-600">
                  {(2 * edges.length / numNodes).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>密度:</span>
                <span className="font-bold text-blue-600">
                  {(2 * edges.length / (numNodes * (numNodes - 1))).toFixed(3)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">矩阵特性</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>对称矩阵（A = Aᵀ）</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>主对角线全为0（无自环）</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>稀疏矩阵（93%的元素为0）</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">背景故事</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <p>
                这是1970年代Zachary在一所大学空手道俱乐部观察到的社交网络。
              </p>
              <p>
                34个成员因管理分歧最终分裂成两个派系，
                这个数据集成为社区检测算法的经典测试案例。
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border border-cyan-200">
          <h4 className="font-bold text-cyan-800 mb-3">NetworkX 加载</h4>
          <div className="bg-white rounded-lg p-4 font-mono text-sm text-slate-800">
            <div>G = nx.karate_club_graph()</div>
            <div className="mt-2">A = nx.adjacency_matrix(G).todense()</div>
            <div className="mt-2">sns.heatmap(A, cmap='RdYlBu_r', square=True)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
