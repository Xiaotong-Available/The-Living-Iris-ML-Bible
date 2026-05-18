'use client';
import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';

type Node = string;
type Edge = [Node, Node];

export default function PageRankDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIteration, setCurrentIteration] = useState(0);
  const [speed, setSpeed] = useState(1000); // ms per iteration
  const [dampingFactor, setDampingFactor] = useState(0.85);
  const [showEdgeAnimation, setShowEdgeAnimation] = useState(true);

  // 6个网页节点
  const nodes: Node[] = ['a', 'b', 'c', 'd', 'e', 'f'];
  
  // 网页之间的有向边
  const edges: Edge[] = [
    ['a', 'b'], ['a', 'c'], ['a', 'd'], ['a', 'e'], ['a', 'f'],
    ['b', 'd'], ['b', 'e'],
    ['c', 'a'], ['c', 'd'], ['c', 'e'],
    ['d', 'b'], ['d', 'e'],
    ['e', 'a'],
    ['f', 'b'], ['f', 'c'], ['f', 'e'],
  ];

  // 节点位置（圆形布局）
  const nodePositions: Record<Node, [number, number]> = useMemo(() => {
    const positions: Record<Node, [number, number]> = {};
    const radius = 150;
    const angleStep = (2 * Math.PI) / nodes.length;
    
    nodes.forEach((node, i) => {
      const angle = i * angleStep - Math.PI / 2;
      positions[node] = [
        250 + radius * Math.cos(angle),
        250 + radius * Math.sin(angle),
      ];
    });
    
    return positions;
  }, []);

  // 邻接矩阵和转移矩阵
  const { adjacencyMatrix, transitionMatrix } = useMemo(() => {
    const n = nodes.length;
    const A = Array(n).fill(0).map(() => Array(n).fill(0));
    
    edges.forEach(([from, to]) => {
      const i = nodes.indexOf(from);
      const j = nodes.indexOf(to);
      A[i][j] = 1;
    });
    
    const outDegree = A.map(row => row.reduce((sum, val) => sum + val, 0));
    const T = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (outDegree[j] > 0) {
          T[i][j] = A[j][i] / outDegree[j];
        }
      }
    }
    
    return { adjacencyMatrix: A, transitionMatrix: T };
  }, []);

  // PageRank迭代历史
  const pageRankHistory = useMemo(() => {
    const n = nodes.length;
    const maxIter = 30;
    const history: number[][] = [];
    
    let r = Array(n).fill(1 / n);
    history.push([...r]);
    
    for (let iter = 0; iter < maxIter; iter++) {
      const r_new = Array(n).fill((1 - dampingFactor) / n);
      
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          r_new[i] += dampingFactor * transitionMatrix[i][j] * r[j];
        }
      }
      
      r = r_new;
      history.push([...r]);
    }
    
    return history;
  }, [transitionMatrix, dampingFactor]);

  // 当前迭代的权重
  const currentRanks = pageRankHistory[currentIteration] || pageRankHistory[0];
  const maxRank = Math.max(...currentRanks);

  // 自动播放控制
  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentIteration(prev => {
        if (prev >= pageRankHistory.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speed);
    
    return () => clearInterval(timer);
  }, [isPlaying, speed, pageRankHistory.length]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentIteration(0);
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          24 PageRank算法（幂迭代动画）
        </h3>
        <p className="text-purple-100 text-sm">
          实时观察权重如何在网页间流动和收敛
        </p>
      </div>

      <div className="p-6">
        {/* 控制面板 */}
        <div className="mb-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-2xl font-bold text-purple-800">
                迭代轮次：{currentIteration} / {pageRankHistory.length - 1}
              </div>
              <div className="text-sm text-slate-600 mt-1">
                {currentIteration === 0 && '初始状态：所有网页权重相等'}
                {currentIteration > 0 && currentIteration < pageRankHistory.length - 1 && '正在迭代...'}
                {currentIteration === pageRankHistory.length - 1 && '✓ 已收敛'}
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
              >
                🔄 重置
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={currentIteration >= pageRankHistory.length - 1}
                className="px-6 py-2 bg-purple-500 hover:bg-purple-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
              >
                {isPlaying ? '⏸ 暂停' : '▶️ 播放'}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-purple-800 mb-2 block">
                迭代速度：{(1000 / speed).toFixed(1)}x
              </label>
              <input
                type="range"
                min="200"
                max="2000"
                step="200"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full"
              />
            </div>
            
            <div>
              <label className="text-sm font-semibold text-purple-800 mb-2 block">
                阻尼系数 d = {dampingFactor.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.5"
                max="0.95"
                step="0.05"
                value={dampingFactor}
                onChange={(e) => {
                  setDampingFactor(Number(e.target.value));
                  setCurrentIteration(0);
                  setIsPlaying(false);
                }}
                className="w-full"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="flex items-center gap-2 text-sm font-semibold text-purple-800">
              <input
                type="checkbox"
                checked={showEdgeAnimation}
                onChange={(e) => setShowEdgeAnimation(e.target.checked)}
                className="rounded"
              />
              显示权重流动动画
            </label>
          </div>
        </div>

        {/* 主可视化区域 */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* 左侧：图可视化 */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-slate-800 mb-4">网页链接图（节点大小 = 当前权重）</h4>
            <svg width="100%" height="500" viewBox="0 0 500 500" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map(([from, to], idx) => {
                const [x1, y1] = nodePositions[from];
                const [x2, y2] = nodePositions[to];
                
                const dx = x2 - x1;
                const dy = y2 - y1;
                const len = Math.sqrt(dx * dx + dy * dy);
                const ux = dx / len;
                const uy = dy / len;
                
                const fromIdx = nodes.indexOf(from);
                const fromRadius = 15 + (currentRanks[fromIdx] / maxRank) * 25;
                const toRadius = 15 + (currentRanks[nodes.indexOf(to)] / maxRank) * 25;
                
                const startX = x1 + ux * fromRadius;
                const startY = y1 + uy * fromRadius;
                const endX = x2 - ux * toRadius;
                const endY = y2 - uy * toRadius;
                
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
                        <path d="M0,0 L0,6 L9,3 z" fill="#cbd5e1" />
                      </marker>
                    </defs>
                    <line
                      x1={startX}
                      y1={startY}
                      x2={endX}
                      y2={endY}
                      stroke="#cbd5e1"
                      strokeWidth="2"
                      markerEnd={`url(#arrow-${idx})`}
                    />
                    
                    {/* 权重流动动画 */}
                    {showEdgeAnimation && isPlaying && (
                      <motion.circle
                        cx={startX}
                        cy={startY}
                        r="4"
                        fill="#8b5cf6"
                        initial={{ cx: startX, cy: startY, opacity: 0 }}
                        animate={{ 
                          cx: endX, 
                          cy: endY,
                          opacity: [0, 1, 1, 0]
                        }}
                        transition={{
                          duration: speed / 1000,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      />
                    )}
                  </g>
                );
              })}
              
              {/* 绘制节点 */}
              {nodes.map((node, idx) => {
                const [x, y] = nodePositions[node];
                const rank = currentRanks[idx];
                const radius = 15 + (rank / maxRank) * 25;
                const color = `hsl(${270 - (rank / maxRank) * 60}, 70%, 60%)`;
                
                return (
                  <motion.g 
                    key={node}
                    initial={{ scale: 1 }}
                    animate={{ scale: 1 }}
                  >
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={radius}
                      fill={color}
                      stroke="white"
                      strokeWidth="3"
                      initial={{ r: 20 }}
                      animate={{ r: radius }}
                      transition={{ duration: 0.3 }}
                    />
                    <text
                      x={x}
                      y={y - radius - 8}
                      textAnchor="middle"
                      className="text-xs font-bold fill-purple-700"
                    >
                      {rank.toFixed(3)}
                    </text>
                    <text
                      x={x}
                      y={y + 5}
                      textAnchor="middle"
                      className="text-sm font-bold fill-white"
                    >
                      {node}
                    </text>
                  </motion.g>
                );
              })}
            </svg>
          </div>

          {/* 右侧：权重排名 */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-4">实时排名</h4>
            <div className="space-y-2">
              {nodes.map((node, idx) => {
                const rank = currentRanks[idx];
                const percentage = (rank / maxRank) * 100;
                
                return (
                  <div key={node} className="bg-white rounded-lg border p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="text-lg font-bold text-purple-600">{node}</div>
                        <div className="text-xs text-slate-600">{rank.toFixed(4)}</div>
                      </div>
                    </div>
                    <div className="relative h-2 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-500 to-pink-500"
                        initial={{ width: '0%' }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
              <h5 className="font-semibold text-blue-800 mb-3 text-sm">💡 观察要点</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>节点大小</strong>：实时权重</div>
                <div>• <strong>紫色流动</strong>：权重传递</div>
                <div>• <strong>收敛</strong>：权重趋于稳定</div>
                <div>• <strong>高权重节点</strong>：被更多/更重要网页链接</div>
              </div>
            </div>
          </div>
        </div>

        {/* 底部：收敛曲线 */}
        <div className="mt-6">
          <h4 className="font-semibold text-slate-800 mb-4">收敛曲线（所有网页）</h4>
          <svg width="100%" height="200" viewBox="0 0 800 200" className="bg-slate-50 rounded-lg border border-slate-200">
            <line x1="50" y1="150" x2="750" y2="150" stroke="#94a3b8" strokeWidth="2" />
            <line x1="50" y1="20" x2="50" y2="150" stroke="#94a3b8" strokeWidth="2" />
            
            {/* 绘制曲线 */}
            {nodes.map((node, nodeIdx) => {
              const points = pageRankHistory.map((ranks, iter) => {
                const x = 50 + (iter / (pageRankHistory.length - 1)) * 700;
                const y = 150 - (ranks[nodeIdx] / maxRank) * 120;
                return { x, y };
              });
              
              const pathD = points.slice(0, currentIteration + 1).map((p, i) => 
                `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
              ).join(' ');
              
              return (
                <motion.path
                  key={node}
                  d={pathD}
                  fill="none"
                  stroke={`hsl(${nodeIdx * 60}, 70%, 50%)`}
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3 }}
                />
              );
            })}
            
            {/* 当前迭代标记线 */}
            <motion.line
              x1={50 + (currentIteration / (pageRankHistory.length - 1)) * 700}
              y1={20}
              x2={50 + (currentIteration / (pageRankHistory.length - 1)) * 700}
              y2={150}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="4"
              initial={{ x1: 50, x2: 50 }}
              animate={{ 
                x1: 50 + (currentIteration / (pageRankHistory.length - 1)) * 700,
                x2: 50 + (currentIteration / (pageRankHistory.length - 1)) * 700
              }}
              transition={{ duration: 0.3 }}
            />
            
            <text x="400" y="190" textAnchor="middle" className="text-sm fill-slate-700">
              迭代轮次
            </text>
            <text x="20" y="90" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 90)">
              PageRank值
            </text>
          </svg>
        </div>

        {/* 算法说明 */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h5 className="font-bold text-purple-800 mb-3">🎯 PageRank核心思想</h5>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div><strong>数量假设</strong>：被更多网页链接 → 更重要</div>
              <div><strong>质量假设</strong>：被重要网页链接 → 更重要</div>
              <div><strong>幂迭代</strong>：r<sup>(k+1)</sup> = d·T·r<sup>(k)</sup> + (1-d)/n·<strong>1</strong></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h5 className="font-bold text-blue-800 mb-3">⚙️ 阻尼系数d的作用</h5>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• d = 0.85：85%按链接跳转，15%随机跳转</div>
              <div>• 防止陷阱节点（dangling nodes）</div>
              <div>• 模拟用户随机浏览行为</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
