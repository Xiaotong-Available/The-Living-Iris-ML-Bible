'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function TransitionMatrixDemo() {
  const [showTranspose, setShowTranspose] = useState(false);

  const nodes = ['a', 'b', 'c', 'd', 'e', 'f'];
  
  const positions: Record<string, {x: number, y: number}> = {
    a: { x: 150, y: 150 },
    b: { x: 300, y: 80 },
    c: { x: 350, y: 200 },
    d: { x: 300, y: 320 },
    e: { x: 150, y: 320 },
    f: { x: 100, y: 200 },
  };

  // 邻接矩阵（对称）
  const A = [
    [0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 1, 1],
    [1, 1, 0, 1, 1, 1],
    [1, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0, 1],
    [1, 1, 1, 0, 1, 0],
  ];

  // 度数（每行/列的和）
  const degrees = [4, 4, 5, 3, 4, 4];

  // 转移矩阵（每列归一化）
  const T = A.map((row, i) => row.map((val, j) => val / degrees[j]));
  
  // 转移矩阵转置（每行归一化）
  const TT = A.map((row, i) => row.map((val, j) => val / degrees[i]));

  // 从a出发的概率
  const fromA = T.map(row => row[0]);
  const fromATranspose = [TT[0]];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          20.2 邻接矩阵 → 转移矩阵
        </h3>
        <p className="text-green-100 text-sm">
          从图的连接关系到状态转移概率
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-green-50 rounded-xl p-4 border border-green-200">
          <h4 className="font-semibold text-green-800 mb-3">转换规则</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded border">
              <div className="font-semibold text-green-700 mb-2">列归一化</div>
              <div className="text-sm text-slate-700 space-y-1">
                <div>T[i][j] = A[i][j] / Σ<sub>k</sub>A[k][j]</div>
                <div className="text-xs text-slate-600 mt-2">
                  每列元素除以该列的和<br/>
                  → 每列元素和为1
                </div>
              </div>
            </div>
            <div className="p-4 bg-white rounded border">
              <div className="font-semibold text-blue-700 mb-2">行归一化</div>
              <div className="text-sm text-slate-700 space-y-1">
                <div>T<sup>T</sup>[i][j] = A[i][j] / Σ<sub>k</sub>A[i][k]</div>
                <div className="text-xs text-slate-600 mt-2">
                  每行元素除以该行的和<br/>
                  → 每行元素和为1
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <button
            onClick={() => setShowTranspose(!showTranspose)}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            {showTranspose ? '显示 T（列归一化）' : '显示 T^T（行归一化）'}
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 邻接矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">邻接矩阵 A</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                <div></div>
                {nodes.map((node) => (
                  <div key={node} className="font-bold text-slate-700">{node}</div>
                ))}
                
                {A.map((row, i) => (
                  <React.Fragment key={i}>
                    <div className="font-bold text-slate-700 flex items-center text-xs">{nodes[i]}</div>
                    {row.map((val, j) => (
                      <div
                        key={j}
                        className={`aspect-square flex items-center justify-center font-bold rounded text-xs ${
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
              <div className="mt-3 text-xs text-slate-600 text-center">
                对称矩阵，无权重
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
              <div className="text-xs text-slate-700">
                <div className="font-semibold mb-2">节点度数</div>
                {nodes.map((node, i) => (
                  <div key={node} className="flex justify-between">
                    <span>{node}:</span>
                    <span className="font-bold">{degrees[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 转移矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {showTranspose ? '转移矩阵 T^T' : '转移矩阵 T'}
            </h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                <div></div>
                {nodes.map((node) => (
                  <div key={node} className="font-bold text-slate-700">{node}</div>
                ))}
                
                {(showTranspose ? TT : T).map((row, i) => (
                  <React.Fragment key={i}>
                    <div className="font-bold text-slate-700 flex items-center text-xs">{nodes[i]}</div>
                    {row.map((val, j) => (
                      <motion.div
                        key={j}
                        layout
                        className={`aspect-square flex items-center justify-center font-bold rounded text-[8px] ${
                          val > 0
                            ? 'bg-green-500 text-white'
                            : 'bg-slate-200 text-slate-400'
                        }`}
                      >
                        {val > 0 ? val.toFixed(2) : '0'}
                      </motion.div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
              <div className="mt-3 text-xs text-slate-600 text-center">
                {showTranspose ? '每行和 = 1' : '每列和 = 1'}
              </div>
            </div>
          </div>

          {/* 有向图 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              从节点a出发的概率
            </h4>
            <svg width="100%" height="350" viewBox="0 0 400 350" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边（从a出发） */}
              {nodes.map((node, idx) => {
                if (node === 'a' || A[0][idx] === 0) return null;
                
                const fromPos = positions['a'];
                const toPos = positions[node];
                const prob = fromA[idx];
                
                // 箭头方向
                const dx = toPos.x - fromPos.x;
                const dy = toPos.y - fromPos.y;
                const len = Math.sqrt(dx * dx + dy * dy);
                const ux = dx / len;
                const uy = dy / len;
                
                return (
                  <g key={node}>
                    <defs>
                      <marker
                        id={`arrow-${node}`}
                        markerWidth="10"
                        markerHeight="10"
                        refX="8"
                        refY="3"
                        orient="auto"
                      >
                        <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                      </marker>
                    </defs>
                    <line
                      x1={fromPos.x + ux * 30}
                      y1={fromPos.y + uy * 30}
                      x2={toPos.x - ux * 30}
                      y2={toPos.y - uy * 30}
                      stroke="#10b981"
                      strokeWidth="3"
                      markerEnd={`url(#arrow-${node})`}
                    />
                    <text
                      x={(fromPos.x + toPos.x) / 2}
                      y={(fromPos.y + toPos.y) / 2}
                      textAnchor="middle"
                      className="text-xs font-bold fill-green-700"
                    >
                      {prob.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {/* 绘制节点 */}
              {nodes.map((node) => {
                const pos = positions[node];
                const isStart = node === 'a';
                
                return (
                  <g key={node}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="25"
                      fill={isStart ? '#10b981' : '#94a3b8'}
                      stroke="white"
                      strokeWidth="3"
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 6}
                      textAnchor="middle"
                      className="text-lg font-bold fill-white"
                    >
                      {node}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 p-4 bg-green-50 rounded border border-green-200">
              <div className="text-xs text-slate-700 space-y-1">
                <div className="font-semibold mb-2">概率验证</div>
                {nodes.map((node, idx) => {
                  if (node === 'a' || A[0][idx] === 0) return null;
                  return (
                    <div key={node} className="flex justify-between">
                      <span>a → {node}:</span>
                      <span className="font-bold">{fromA[idx].toFixed(3)}</span>
                    </div>
                  );
                })}
                <div className="border-t pt-2 mt-2 flex justify-between font-bold text-green-700">
                  <span>总和:</span>
                  <span>{fromA.reduce((sum, val) => sum + val, 0).toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">矩阵乘法含义</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div className="p-3 bg-white rounded border">
                <div className="font-mono text-xs mb-2">T · x<sub>i</sub> = x<sub>i+1</sub></div>
                <div className="text-xs">
                  状态向量 x<sub>i</sub> 乘以转移矩阵 T<br/>
                  得到下一时刻的状态 x<sub>i+1</sub>
                </div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-1">列归一化形式</div>
                <div className="text-xs">
                  T的每列和为1<br/>
                  x<sub>i</sub>为列向量
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">两种表示形式</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-1">形式1：T</div>
                <div className="text-xs">
                  • 每列和 = 1<br/>
                  • x<sub>i+1</sub> = T · x<sub>i</sub><br/>
                  • 状态向量为列向量
                </div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-1">形式2：T<sup>T</sup></div>
                <div className="text-xs">
                  • 每行和 = 1<br/>
                  • x<sub>i+1</sub> = x<sub>i</sub> · T<sup>T</sup><br/>
                  • 状态向量为行向量
                </div>
              </div>
              <div className="text-xs text-slate-600 mt-2">
                两种形式等价，本质是转置关系
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
