'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PathCountingDemo() {
  const [pathLength, setPathLength] = useState(1);
  const [highlightPath, setHighlightPath] = useState<string | null>(null);

  const nodes = ['a', 'b', 'c', 'd', 'e', 'f'];
  
  const positions: Record<string, {x: number, y: number}> = {
    a: { x: 150, y: 150 },
    b: { x: 300, y: 80 },
    c: { x: 350, y: 200 },
    d: { x: 300, y: 320 },
    e: { x: 150, y: 320 },
    f: { x: 100, y: 200 },
  };

  const edges = [
    ['a', 'b'], ['a', 'c'], ['a', 'd'], ['a', 'f'],
    ['b', 'c'], ['b', 'e'], ['b', 'f'],
    ['c', 'd'], ['c', 'e'], ['c', 'f'],
    ['d', 'e'],
    ['e', 'f'],
  ];

  // 邻接矩阵
  const A = [
    [0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 1, 1],
    [1, 1, 0, 1, 1, 1],
    [1, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0, 1],
    [1, 1, 1, 0, 1, 0],
  ];

  // 矩阵乘法
  const matrixMultiply = (m1: number[][], m2: number[][]): number[][] => {
    const n = m1.length;
    const result = Array(n).fill(0).map(() => Array(n).fill(0));
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        for (let k = 0; k < n; k++) {
          result[i][j] += m1[i][k] * m2[k][j];
        }
      }
    }
    return result;
  };

  // 矩阵幂
  const matrixPower = (n: number): number[][] => {
    if (n === 0) return Array(6).fill(0).map((_, i) => Array(6).fill(0).map((_, j) => i === j ? 1 : 0));
    let result = A;
    for (let i = 1; i < n; i++) {
      result = matrixMultiply(result, A);
    }
    return result;
  };

  const An = useMemo(() => matrixPower(pathLength), [pathLength]);

  // 从a到f的特定长度路径
  const pathsFromAtoF = useMemo(() => {
    if (pathLength === 1) return [['a', 'f']];
    if (pathLength === 2) return [['a', 'b', 'f'], ['a', 'c', 'f']];
    if (pathLength === 3) {
      return [
        ['a', 'b', 'a', 'f'], ['a', 'b', 'c', 'f'], ['a', 'b', 'e', 'f'],
        ['a', 'c', 'a', 'f'], ['a', 'c', 'b', 'f'], ['a', 'c', 'e', 'f'],
        ['a', 'd', 'a', 'f'], ['a', 'd', 'c', 'f'], ['a', 'd', 'e', 'f'],
        ['a', 'f', 'a', 'f'], ['a', 'f', 'b', 'f'], ['a', 'f', 'c', 'f'],
        ['a', 'f', 'e', 'f'],
      ];
    }
    return [];
  }, [pathLength]);

  const pathCount = An[0][5];

  const isEdgeInPath = (from: string, to: string, path: string[] | null) => {
    if (!path) return false;
    for (let i = 0; i < path.length - 1; i++) {
      if ((path[i] === from && path[i + 1] === to) || (path[i] === to && path[i + 1] === from)) {
        return true;
      }
    }
    return false;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          20.1 邻接矩阵与路径计数
        </h3>
        <p className="text-blue-100 text-sm">
          A<sup>n</sup>的含义：从节点i到节点j经过n步的路径数量
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-blue-50 rounded-xl p-4 border border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-3">核心公式</h4>
          <div className="p-4 bg-white rounded border text-center">
            <div className="text-lg font-mono mb-2">
              A<sup>n</sup>[i][j] = 从节点i到节点j经过<strong>n步</strong>的路径数量
            </div>
            <div className="text-sm text-slate-600 mt-3 space-y-1">
              <div>• A<sup>1</sup> = A：直达（0个中间节点）</div>
              <div>• A<sup>2</sup>：途径1个中间节点</div>
              <div>• A<sup>3</sup>：途径2个中间节点</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <label className="font-semibold text-slate-700">路径长度（步数）: </label>
            <span className="text-2xl font-bold text-blue-600">{pathLength}</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="1"
              max="3"
              value={pathLength}
              onChange={(e) => {
                setPathLength(Number(e.target.value));
                setHighlightPath(null);
              }}
              className="flex-1"
            />
            <div className="flex gap-2">
              {[1, 2, 3].map(val => (
                <button
                  key={val}
                  onClick={() => {
                    setPathLength(val);
                    setHighlightPath(null);
                  }}
                  className={`px-4 py-2 rounded font-semibold transition-colors ${
                    pathLength === val
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {val}步
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* 图可视化 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              城市路线图（无向图）
            </h4>
            <svg width="100%" height="400" viewBox="0 0 450 400" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map(([from, to], idx) => {
                const fromPos = positions[from];
                const toPos = positions[to];
                const isHighlight = highlightPath ? isEdgeInPath(from, to, highlightPath.split('-')) : false;
                
                return (
                  <line
                    key={idx}
                    x1={fromPos.x}
                    y1={fromPos.y}
                    x2={toPos.x}
                    y2={toPos.y}
                    stroke={isHighlight ? '#10b981' : '#cbd5e1'}
                    strokeWidth={isHighlight ? '4' : '2'}
                  />
                );
              })}

              {/* 绘制节点 */}
              {nodes.map((node) => {
                const pos = positions[node];
                const isStart = node === 'a';
                const isEnd = node === 'f';
                const isInPath = highlightPath?.includes(node);
                
                return (
                  <g key={node}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="25"
                      fill={isStart || isEnd ? '#3b82f6' : isInPath ? '#10b981' : '#94a3b8'}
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

              {/* 标注a和f */}
              <text x="150" y="120" textAnchor="middle" className="text-sm font-bold fill-blue-600">
                起点
              </text>
              <text x="100" y="170" textAnchor="middle" className="text-sm font-bold fill-blue-600">
                终点
              </text>
            </svg>

            <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <div className="text-center">
                <div className="text-sm text-slate-700 mb-2">
                  从 <strong className="text-blue-600">a</strong> 到 <strong className="text-blue-600">f</strong> 经过 <strong className="text-green-600">{pathLength}</strong> 步
                </div>
                <div className="text-3xl font-bold text-green-600">
                  {pathCount} 条路径
                </div>
              </div>
            </div>
          </div>

          {/* 矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              A<sup>{pathLength}</sup> 矩阵
            </h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                <div></div>
                {nodes.map((node) => (
                  <div key={node} className="font-bold text-slate-700">{node}</div>
                ))}
                
                {An.map((row, i) => (
                  <React.Fragment key={i}>
                    <div className="font-bold text-slate-700 flex items-center">{nodes[i]}</div>
                    {row.map((val, j) => {
                      const isTarget = i === 0 && j === 5;
                      return (
                        <motion.div
                          key={j}
                          className={`aspect-square flex items-center justify-center text-xs font-bold rounded ${
                            isTarget
                              ? 'bg-green-500 text-white text-lg'
                              : val > 0
                                ? 'bg-blue-200 text-blue-800'
                                : 'bg-slate-200 text-slate-400'
                          }`}
                          animate={{
                            scale: isTarget ? [1, 1.1, 1] : 1,
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          {val}
                        </motion.div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm text-slate-700">
                <div className="font-semibold text-blue-800 mb-2">矩阵含义</div>
                <div>• A<sup>{pathLength}</sup>[a][f] = A<sup>{pathLength}</sup>[0][5] = <strong className="text-green-600">{pathCount}</strong></div>
                <div className="mt-2 text-xs">
                  矩阵第1行第6列的元素表示从节点a到节点f经过{pathLength}步的路径数量
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 路径列表 */}
        {pathsFromAtoF.length > 0 && (
          <div className="mt-8">
            <h4 className="font-semibold text-slate-800 mb-4">
              所有可能的路径（共{pathsFromAtoF.length}条）
            </h4>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-3">
              <AnimatePresence mode="popLayout">
                {pathsFromAtoF.map((path, idx) => (
                  <motion.button
                    key={path.join('-')}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setHighlightPath(path.join('-'))}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      highlightPath === path.join('-')
                        ? 'bg-green-100 border-green-500'
                        : 'bg-white border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="font-mono text-sm font-semibold">
                      {path.join(' → ')}
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🎯 关键洞察</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>矩阵乘法</strong>自动计算所有路径</div>
              <div>• <strong>A<sup>n</sup></strong>：n步可达性矩阵</div>
              <div>• <strong>指数增长</strong>：路径数随步数快速增加</div>
              <div className="mt-3 p-3 bg-white rounded border">
                <div className="font-mono text-xs">
                  A<sup>1</sup>[a][f] = 1<br/>
                  A<sup>2</sup>[a][f] = 2<br/>
                  A<sup>3</sup>[a][f] = 13
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">💡 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>社交网络</strong>：几度分隔</div>
              <div>• <strong>交通规划</strong>：换乘次数</div>
              <div>• <strong>通信网络</strong>：路由跳数</div>
              <div>• <strong>游戏设计</strong>：关卡可达性</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
