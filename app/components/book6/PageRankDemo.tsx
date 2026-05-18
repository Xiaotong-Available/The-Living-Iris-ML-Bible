'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Node = string;
type Edge = [Node, Node];

export default function PageRankDemo() {
  const [step, setStep] = useState(0);
  const [iterations, setIterations] = useState(20);
  const [dampingFactor, setDampingFactor] = useState(0.85);
  const [removedEdge, setRemovedEdge] = useState(false);

  // 6个网页节点
  const nodes: Node[] = ['a', 'b', 'c', 'd', 'e', 'f'];
  
  // 网页之间的有向边
  const baseEdges: Edge[] = [
    ['a', 'b'], ['a', 'c'], ['a', 'd'], ['a', 'e'], ['a', 'f'],
    ['b', 'd'], ['b', 'e'],
    ['c', 'a'], ['c', 'd'], ['c', 'e'],
    ['d', 'b'], ['d', 'e'],
    ['e', 'a'],
    ['f', 'b'], ['f', 'c'], ['f', 'e'],
  ];

  // 移除边e→a后的边集
  const modifiedEdges = baseEdges.filter(([from, to]) => !(from === 'e' && to === 'a'));
  
  const edges = removedEdge ? modifiedEdges : baseEdges;

  // 节点位置（圆形布局）
  const nodePositions: Record<Node, [number, number]> = useMemo(() => {
    const positions: Record<Node, [number, number]> = {};
    const radius = 150;
    const angleStep = (2 * Math.PI) / nodes.length;
    
    nodes.forEach((node, i) => {
      const angle = i * angleStep - Math.PI / 2;
      positions[node] = [
        200 + radius * Math.cos(angle),
        200 + radius * Math.sin(angle),
      ];
    });
    
    return positions;
  }, []);

  // 邻接矩阵
  const adjacencyMatrix = useMemo(() => {
    const n = nodes.length;
    const A = Array(n).fill(0).map(() => Array(n).fill(0));
    
    edges.forEach(([from, to]) => {
      const i = nodes.indexOf(from);
      const j = nodes.indexOf(to);
      A[i][j] = 1;
    });
    
    return A;
  }, [edges]);

  // 转移矩阵
  const transitionMatrix = useMemo(() => {
    const n = nodes.length;
    const T = Array(n).fill(0).map(() => Array(n).fill(0));
    
    // 计算每个节点的出度
    const outDegree = adjacencyMatrix.map(row => row.reduce((sum, val) => sum + val, 0));
    
    // 转置+归一化
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (outDegree[j] > 0) {
          T[i][j] = adjacencyMatrix[j][i] / outDegree[j];
        }
      }
    }
    
    return T;
  }, [adjacencyMatrix]);

  // 幂迭代计算PageRank
  const pageRankIteration = useMemo(() => {
    const n = nodes.length;
    const maxIter = iterations;
    const history: number[][] = [];
    
    // 初始化：均匀分布
    let r = Array(n).fill(1 / n);
    history.push([...r]);
    
    for (let iter = 0; iter < maxIter; iter++) {
      const r_new = Array(n).fill(0);
      
      // 标准幂迭代：r_new = T @ r
      if (!removedEdge) {
        for (let i = 0; i < n; i++) {
          for (let j = 0; j < n; j++) {
            r_new[i] += transitionMatrix[i][j] * r[j];
          }
        }
      } else {
        // 修正幂迭代：r_new = d * T @ r + (1-d)/n
        for (let i = 0; i < n; i++) {
          for (let j = 0; j < n; j++) {
            r_new[i] += dampingFactor * transitionMatrix[i][j] * r[j];
          }
          r_new[i] += (1 - dampingFactor) / n;
        }
      }
      
      // 归一化
      const sum = r_new.reduce((s, val) => s + val, 0);
      r = r_new.map(val => val / sum);
      
      history.push([...r]);
    }
    
    return history;
  }, [transitionMatrix, iterations, dampingFactor, removedEdge]);

  const finalPageRank = pageRankIteration[pageRankIteration.length - 1];
  
  // 按PageRank排序
  const rankedNodes = nodes
    .map((node, idx) => ({ node, rank: finalPageRank[idx] }))
    .sort((a, b) => b.rank - a.rank);

  const nodeColors: Record<Node, string> = {
    a: '#a855f7',
    b: '#3b82f6',
    c: '#10b981',
    d: '#f59e0b',
    e: '#ef4444',
    f: '#ec4899',
  };

  const steps = [
    '有向图',
    '邻接矩阵',
    '转移矩阵',
    '影响力传递',
    '幂迭代',
    'PageRank排名',
  ];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          24 PageRank算法
        </h3>
        <p className="text-purple-100 text-sm">
          用网络图中页面之间链接关系衡量其重要性和排名
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-purple-50 rounded-xl p-4 border border-purple-200">
          <h4 className="font-semibold text-purple-800 mb-3">PageRank核心思想</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-purple-700 mb-2">数量假设</div>
              <div className="text-xs text-slate-700">
                被越多网页链接的页面越重要（入度越高）
              </div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-pink-700 mb-2">质量假设</div>
              <div className="text-xs text-slate-700">
                高质量页面通过链接传递更多权重
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold text-slate-700">算法步骤:</span>
            <div className="text-xl font-bold text-purple-600">
              步骤 {step + 1}/{steps.length}：{steps[step]}
            </div>
          </div>
          
          <div className="flex gap-2 mb-4">
            {steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setStep(idx)}
                className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  step === idx
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-4 mb-3">
              <label className="flex items-center gap-2 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={removedEdge}
                  onChange={(e) => setRemovedEdge(e.target.checked)}
                  className="rounded"
                />
                <span>移除边 e→a（测试修正算法）</span>
              </label>
            </div>
            
            {removedEdge && (
              <div className="space-y-2">
                <div className="text-xs text-slate-700">
                  <strong>问题</strong>：节点e没有出边，成为"陷阱"（dangling node）
                </div>
                <div>
                  <label className="text-sm font-semibold text-blue-800 mb-2 block">
                    阻尼系数 d = {dampingFactor.toFixed(2)}
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="0.95"
                    step="0.05"
                    value={dampingFactor}
                    onChange={(e) => setDampingFactor(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-slate-600 mt-1">
                    d=0.85意味着85%按链接跳转，15%随机跳转
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">网页链接有向图</h4>
                  <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
                    {/* 绘制边 */}
                    {edges.map(([from, to], idx) => {
                      const [x1, y1] = nodePositions[from];
                      const [x2, y2] = nodePositions[to];
                      
                      // 计算箭头
                      const dx = x2 - x1;
                      const dy = y2 - y1;
                      const len = Math.sqrt(dx * dx + dy * dy);
                      const ux = dx / len;
                      const uy = dy / len;
                      
                      const endX = x2 - ux * 25;
                      const endY = y2 - uy * 25;
                      
                      return (
                        <g key={idx}>
                          <defs>
                            <marker
                              id={`arrow-${idx}`}
                              markerWidth="10"
                              markerHeight="10"
                              refX="9"
                              refY="3"
                              orient="auto"
                              markerUnits="strokeWidth"
                            >
                              <path d="M0,0 L0,6 L9,3 z" fill="#94a3b8" />
                            </marker>
                          </defs>
                          <line
                            x1={x1}
                            y1={y1}
                            x2={endX}
                            y2={endY}
                            stroke="#94a3b8"
                            strokeWidth="2"
                            markerEnd={`url(#arrow-${idx})`}
                          />
                        </g>
                      );
                    })}
                    
                    {/* 绘制节点 */}
                    {nodes.map((node) => {
                      const [x, y] = nodePositions[node];
                      return (
                        <g key={node}>
                          <circle
                            cx={x}
                            cy={y}
                            r="20"
                            fill={nodeColors[node]}
                            stroke="white"
                            strokeWidth="3"
                          />
                          <text
                            x={x}
                            y={y + 5}
                            textAnchor="middle"
                            className="text-sm font-bold fill-white"
                          >
                            {node}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                    <h4 className="font-bold text-purple-800 mb-4">网页关系</h4>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-purple-700 mb-1">节点 = 网页</div>
                        <div className="text-xs">共{nodes.length}个网页</div>
                      </div>
                      <div className="p-3 bg-white rounded border">
                        <div className="font-semibold text-pink-700 mb-1">有向边 = 链接</div>
                        <div className="text-xs">共{edges.length}条链接</div>
                      </div>
                      <div className="p-3 bg-orange-50 rounded border border-orange-200 text-xs">
                        <strong>问题</strong>：如何量化每个网页的重要性？
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">邻接矩阵 A</h4>
                  <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-slate-50 rounded-lg border border-slate-200">
                    {adjacencyMatrix.map((row, i) =>
                      row.map((val, j) => (
                        <g key={`${i}-${j}`}>
                          <rect
                            x={j * 50}
                            y={i * 50}
                            width="50"
                            height="50"
                            fill={val === 1 ? '#3b82f6' : '#f1f5f9'}
                            stroke="white"
                            strokeWidth="2"
                          />
                          <text
                            x={j * 50 + 25}
                            y={i * 50 + 30}
                            textAnchor="middle"
                            className="text-sm font-bold fill-slate-700"
                          >
                            {val}
                          </text>
                        </g>
                      ))
                    )}
                    
                    {/* 行列标签 */}
                    {nodes.map((node, i) => (
                      <React.Fragment key={node}>
                        <text x={i * 50 + 25} y="295" textAnchor="middle" className="text-xs font-bold fill-slate-700">
                          {node}
                        </text>
                        <text x="-5" y={i * 50 + 30} textAnchor="end" className="text-xs font-bold fill-slate-700">
                          {node}
                        </text>
                      </React.Fragment>
                    ))}
                  </svg>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                    <h4 className="font-bold text-blue-800 mb-4">邻接矩阵</h4>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-blue-700 mb-2">定义</div>
                        <div>A[i][j] = 1 表示从节点i到节点j有边</div>
                      </div>
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-cyan-700 mb-2">行求和</div>
                        <div>第i行求和 = 节点i的<strong>出度</strong></div>
                      </div>
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-green-700 mb-2">列求和</div>
                        <div>第j列求和 = 节点j的<strong>入度</strong></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">转移矩阵 T</h4>
                  <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-slate-50 rounded-lg border border-slate-200">
                    {transitionMatrix.map((row, i) =>
                      row.map((val, j) => {
                        const color = Math.floor(val * 255);
                        return (
                          <g key={`${i}-${j}`}>
                            <rect
                              x={j * 50}
                              y={i * 50}
                              width="50"
                              height="50"
                              fill={val > 0 ? `rgb(${255 - color}, ${255 - color / 2}, 255)` : '#f1f5f9'}
                              stroke="white"
                              strokeWidth="2"
                            />
                            <text
                              x={j * 50 + 25}
                              y={i * 50 + 30}
                              textAnchor="middle"
                              className="text-[10px] font-bold fill-slate-700"
                            >
                              {val.toFixed(2)}
                            </text>
                          </g>
                        );
                      })
                    )}
                    
                    {nodes.map((node, i) => (
                      <React.Fragment key={node}>
                        <text x={i * 50 + 25} y="295" textAnchor="middle" className="text-xs font-bold fill-slate-700">
                          {node}
                        </text>
                        <text x="-5" y={i * 50 + 30} textAnchor="end" className="text-xs font-bold fill-slate-700">
                          {node}
                        </text>
                      </React.Fragment>
                    ))}
                  </svg>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                    <h4 className="font-bold text-green-800 mb-4">转移矩阵构造</h4>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-green-700 mb-2">步骤1：行归一化</div>
                        <div>A的每行除以该行和（出度）</div>
                      </div>
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-emerald-700 mb-2">步骤2：转置</div>
                        <div>T = (归一化A)<sup>T</sup></div>
                      </div>
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-blue-700 mb-2">意义</div>
                        <div>
                          T[i][j] = 从节点j跳转到节点i的概率<br/>
                          每列元素之和 = 1
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">影响力传递示例：节点a</h4>
                  <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
                    {/* 高亮节点a的出边 */}
                    {edges.filter(([from]) => from === 'a').map(([from, to], idx) => {
                      const [x1, y1] = nodePositions[from];
                      const [x2, y2] = nodePositions[to];
                      
                      const dx = x2 - x1;
                      const dy = y2 - y1;
                      const len = Math.sqrt(dx * dx + dy * dy);
                      const ux = dx / len;
                      const uy = dy / len;
                      
                      const endX = x2 - ux * 25;
                      const endY = y2 - uy * 25;
                      const midX = (x1 + endX) / 2;
                      const midY = (y1 + endY) / 2;
                      
                      const outDegree = edges.filter(([f]) => f === 'a').length;
                      
                      return (
                        <g key={idx}>
                          <line
                            x1={x1}
                            y1={y1}
                            x2={endX}
                            y2={endY}
                            stroke="#a855f7"
                            strokeWidth="4"
                          />
                          <circle cx={midX} cy={midY} r="15" fill="white" stroke="#a855f7" strokeWidth="2" />
                          <text
                            x={midX}
                            y={midY + 4}
                            textAnchor="middle"
                            className="text-xs font-bold fill-purple-700"
                          >
                            1/{outDegree}
                          </text>
                        </g>
                      );
                    })}
                    
                    {/* 其他边（灰色） */}
                    {edges.filter(([from]) => from !== 'a').map(([from, to], idx) => {
                      const [x1, y1] = nodePositions[from];
                      const [x2, y2] = nodePositions[to];
                      
                      const dx = x2 - x1;
                      const dy = y2 - y1;
                      const len = Math.sqrt(dx * dx + dy * dy);
                      const ux = dx / len;
                      const uy = dy / len;
                      
                      const endX = x2 - ux * 25;
                      const endY = y2 - uy * 25;
                      
                      return (
                        <line
                          key={idx}
                          x1={x1}
                          y1={y1}
                          x2={endX}
                          y2={endY}
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                      );
                    })}
                    
                    {nodes.map((node) => {
                      const [x, y] = nodePositions[node];
                      return (
                        <g key={node}>
                          <circle
                            cx={x}
                            cy={y}
                            r="20"
                            fill={node === 'a' ? '#a855f7' : nodeColors[node]}
                            stroke="white"
                            strokeWidth="3"
                            opacity={node === 'a' ? 1 : 0.5}
                          />
                          <text
                            x={x}
                            y={y + 5}
                            textAnchor="middle"
                            className="text-sm font-bold fill-white"
                          >
                            {node}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                    <h4 className="font-bold text-purple-800 mb-4">影响力传递</h4>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-purple-700 mb-2">节点a的出度 = 5</div>
                        <div>a指向：b, c, d, e, f</div>
                      </div>
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-pink-700 mb-2">影响力分配</div>
                        <div className="font-mono mb-1">
                          r<sub>a</sub> = 1 (假设)
                        </div>
                        <div>
                          每个目标网页获得：1/5 r<sub>a</sub> = 0.2
                        </div>
                      </div>
                      <div className="p-3 bg-orange-50 rounded border border-orange-200 text-xs">
                        <strong>关键</strong>：高排名页面通过链接向外传递权重
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h4 className="font-semibold text-slate-800 mb-4">幂迭代过程</h4>
                <svg width="100%" height="400" viewBox="0 0 600 400" className="bg-slate-50 rounded-lg border border-slate-200">
                  <line x1="50" y1="350" x2="550" y2="350" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="50" y1="50" x2="50" y2="350" stroke="#94a3b8" strokeWidth="2" />
                  
                  {/* 刻度 */}
                  {[0, 5, 10, 15, 20].map(val => (
                    <g key={val}>
                      <line x1={50 + val * 25} y1="350" x2={50 + val * 25} y2="355" stroke="#94a3b8" />
                      <text x={50 + val * 25} y="370" textAnchor="middle" className="text-xs fill-slate-600">
                        {val}
                      </text>
                    </g>
                  ))}
                  {[0, 0.1, 0.2, 0.3, 0.4].map(val => (
                    <g key={val}>
                      <line x1="45" y1={350 - val * 750} x2="50" y2={350 - val * 750} stroke="#94a3b8" />
                      <text x="35" y={350 - val * 750 + 4} textAnchor="end" className="text-xs fill-slate-600">
                        {val.toFixed(1)}
                      </text>
                    </g>
                  ))}
                  
                  {/* 绘制曲线 */}
                  {nodes.map((node, nodeIdx) => {
                    const points = pageRankIteration
                      .map((ranks, iter) => ({
                        x: 50 + iter * (500 / iterations),
                        y: 350 - ranks[nodeIdx] * 750,
                      }));
                    
                    const pathData = points
                      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                      .join(' ');
                    
                    return (
                      <path
                        key={node}
                        d={pathData}
                        fill="none"
                        stroke={nodeColors[node]}
                        strokeWidth="3"
                      />
                    );
                  })}
                  
                  {/* 图例 */}
                  {nodes.map((node, idx) => (
                    <g key={node}>
                      <circle cx={560} cy={80 + idx * 30} r="6" fill={nodeColors[node]} />
                      <text x={575} y={80 + idx * 30 + 4} className="text-sm fill-slate-700">
                        {node}
                      </text>
                    </g>
                  ))}
                  
                  <text x="300" y="395" textAnchor="middle" className="text-sm fill-slate-700">
                    迭代次数
                  </text>
                  <text x="20" y="200" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 200)">
                    PageRank
                  </text>
                </svg>

                <div className="mt-4 p-4 bg-yellow-50 rounded border border-yellow-200">
                  <div className="font-semibold text-yellow-800 mb-2 text-sm">幂迭代公式</div>
                  <div className="font-mono text-sm text-center p-3 bg-white rounded border">
                    {!removedEdge ? (
                      <>r<sup>(t+1)</sup> = T · r<sup>(t)</sup></>
                    ) : (
                      <>r<sup>(t+1)</sup> = d · T · r<sup>(t)</sup> + (1-d)/n · <strong>1</strong></>
                    )}
                  </div>
                  <div className="text-xs text-slate-700 mt-2">
                    {!removedEdge 
                      ? '标准幂迭代：反复应用转移矩阵，直到收敛'
                      : `修正幂迭代：引入阻尼系数d=${dampingFactor}，避免陷阱问题`
                    }
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">PageRank排名</h4>
                  <div className="space-y-3">
                    {rankedNodes.map((item, idx) => (
                      <motion.div
                        key={item.node}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                              idx === 0 ? 'bg-yellow-500' : idx === 1 ? 'bg-slate-400' : idx === 2 ? 'bg-orange-400' : 'bg-slate-300'
                            }`}>
                              {idx + 1}
                            </div>
                            <div>
                              <div className="text-2xl font-bold" style={{ color: nodeColors[item.node] }}>
                                网页 {item.node.toUpperCase()}
                              </div>
                              <div className="text-sm text-slate-600">
                                PageRank = {item.rank.toFixed(4)}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="w-40 h-6 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                                style={{ width: `${(item.rank / rankedNodes[0].rank) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                    <h4 className="font-bold text-green-800 mb-4">排名分析</h4>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-green-700 mb-2">第1名：网页{rankedNodes[0].node}</div>
                        <div>
                          {rankedNodes[0].node === 'e' 
                            ? '被5个网页链接，入度最高'
                            : '从高排名网页e获得全部影响力'
                          }
                        </div>
                      </div>
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-blue-700 mb-2">中间排名：b, d</div>
                        <div>两者都是"3进2出"，相互平衡</div>
                      </div>
                      <div className="p-3 bg-white rounded border text-xs">
                        <div className="font-semibold text-orange-700 mb-2">最后一名：网页{rankedNodes[rankedNodes.length - 1].node}</div>
                        <div>仅从一个网页接收影响力</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 核心思想</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>入度</strong>：被链接越多越重要</div>
              <div>• <strong>质量</strong>：高排名页面传递高权重</div>
              <div>• <strong>稳态</strong>：Tr = r，马尔可夫链</div>
              <div>• <strong>迭代</strong>：幂迭代求解特征向量</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">⚙️ 算法改进</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>陷阱节点</strong>：无出边，影响力流失</div>
              <div>• <strong>排他性循环</strong>：封闭循环困住权重</div>
              <div>• <strong>阻尼系数</strong>：d=0.85，随机跳转</div>
              <div>• <strong>修正公式</strong>：r = dTr + (1-d)/n</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📊 应用</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>搜索引擎</strong>：网页排名（Google）</div>
              <div>• <strong>社交网络</strong>：影响力分析</div>
              <div>• <strong>推荐系统</strong>：物品重要性</div>
              <div>• <strong>学术引用</strong>：论文影响力</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
