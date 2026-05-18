'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Edge = { from: number; to: number; weight: number; };

export default function MinimumSpanningTreeDemo() {
  const [step, setStep] = useState(0);
  const [showAllEdges, setShowAllEdges] = useState(true);

  // 图数据（对应markdown图9）
  const nodes = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const positions: Record<number, [number, number]> = {
    0: [80, 180],
    1: [180, 80],
    2: [280, 80],
    3: [80, 280],
    4: [180, 200],
    5: [280, 180],
    6: [180, 280],
    7: [320, 240],
    8: [380, 180],
  };

  const allEdges: Edge[] = [
    { from: 0, to: 1, weight: 4 },
    { from: 0, to: 3, weight: 8 },
    { from: 1, to: 2, weight: 8 },
    { from: 1, to: 4, weight: 11 },
    { from: 2, to: 5, weight: 7 },
    { from: 2, to: 8, weight: 2 },
    { from: 3, to: 4, weight: 7 },
    { from: 3, to: 6, weight: 4 },
    { from: 4, to: 5, weight: 9 },
    { from: 4, to: 6, weight: 14 },
    { from: 5, to: 7, weight: 10 },
    { from: 5, to: 8, weight: 2 },
    { from: 6, to: 7, weight: 9 },
    { from: 7, to: 8, weight: 27 },
  ];

  // Kruskal算法：按权重排序
  const sortedEdges = useMemo(() => 
    [...allEdges].sort((a, b) => a.weight - b.weight),
    []
  );

  // MST边（贪心算法选择）
  const mstEdges = useMemo(() => {
    const selected: Edge[] = [];
    const parent: number[] = nodes.map(i => i);
    
    const find = (x: number): number => {
      if (parent[x] !== x) parent[x] = find(parent[x]);
      return parent[x];
    };
    
    const union = (x: number, y: number) => {
      parent[find(x)] = find(y);
    };
    
    for (const edge of sortedEdges) {
      if (find(edge.from) !== find(edge.to)) {
        selected.push(edge);
        union(edge.from, edge.to);
        if (selected.length === nodes.length - 1) break;
      }
    }
    
    return selected;
  }, [sortedEdges]);

  const currentMstEdges = mstEdges.slice(0, step);
  const totalWeight = currentMstEdges.reduce((sum, e) => sum + e.weight, 0);
  const mstTotalWeight = mstEdges.reduce((sum, e) => sum + e.weight, 0);

  const isEdgeInMst = (edge: Edge) => 
    mstEdges.some(e => 
      (e.from === edge.from && e.to === edge.to) || 
      (e.from === edge.to && e.to === edge.from)
    );

  const isEdgeSelected = (edge: Edge) =>
    currentMstEdges.some(e => 
      (e.from === edge.from && e.to === edge.to) || 
      (e.from === edge.to && e.to === edge.from)
    );

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          22.3 最小生成树（MST）
        </h3>
        <p className="text-green-100 text-sm">
          Kruskal算法：贪心选择最小权重边
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-green-50 rounded-xl p-4 border border-green-200">
          <h4 className="font-semibold text-green-800 mb-3">生成树与最小生成树</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-green-700 mb-2">生成树（Spanning Tree）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 包含图中<strong>所有节点</strong></div>
                <div>• 有<strong>n-1条边</strong>（n个节点）</div>
                <div>• <strong>无环</strong>且连通</div>
              </div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-blue-700 mb-2">最小生成树（MST）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 所有生成树中<strong>边权重和最小</strong></div>
                <div>• Kruskal算法（本例）</div>
                <div>• Prim算法</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={showAllEdges}
                  onChange={(e) => setShowAllEdges(e.target.checked)}
                  className="rounded"
                />
                <span>显示所有边</span>
              </label>
            </div>
            <div className="text-xl font-bold text-green-600">
              步骤 {step}/{mstEdges.length}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(0)}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
            >
              重置
            </button>
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
            >
              ← 上一步
            </button>
            <button
              onClick={() => setStep(Math.min(mstEdges.length, step + 1))}
              disabled={step === mstEdges.length}
              className="flex-1 px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-slate-300 disabled:to-slate-400 text-white rounded-lg font-semibold transition-colors"
            >
              下一步 →
            </button>
            <button
              onClick={() => setStep(mstEdges.length)}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors"
            >
              完成
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* 图可视化 */}
          <div className="lg:col-span-3 min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              {step === mstEdges.length ? '最小生成树' : '构建过程'}
            </h4>
            <svg width="100%" height="400" viewBox="0 0 460 360" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {(showAllEdges ? allEdges : []).map((edge, idx) => {
                const fromPos = positions[edge.from];
                const toPos = positions[edge.to];
                const inMst = isEdgeInMst(edge);
                const selected = isEdgeSelected(edge);
                
                if (!showAllEdges && !selected) return null;
                
                return (
                  <g key={idx}>
                    <line
                      x1={fromPos[0]}
                      y1={fromPos[1]}
                      x2={toPos[0]}
                      y2={toPos[1]}
                      stroke={selected ? '#10b981' : inMst ? '#d1d5db' : '#e5e7eb'}
                      strokeWidth={selected ? '4' : '2'}
                      strokeDasharray={!inMst && showAllEdges ? '4' : '0'}
                    />
                    <text
                      x={(fromPos[0] + toPos[0]) / 2}
                      y={(fromPos[1] + toPos[1]) / 2}
                      textAnchor="middle"
                      className={`text-xs font-bold ${selected ? 'fill-green-700' : 'fill-slate-500'}`}
                    >
                      {edge.weight}
                    </text>
                  </g>
                );
              })}

              {/* 绘制节点 */}
              {nodes.map((node) => {
                const pos = positions[node];
                return (
                  <g key={node}>
                    <circle
                      cx={pos[0]}
                      cy={pos[1]}
                      r="20"
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="3"
                    />
                    <text
                      x={pos[0]}
                      y={pos[1] + 5}
                      textAnchor="middle"
                      className="text-sm font-bold fill-white"
                    >
                      {node}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded border border-blue-200">
                <div className="text-sm font-semibold text-blue-800 mb-2">当前权重和</div>
                <div className="text-3xl font-bold text-blue-600">{totalWeight}</div>
              </div>
              <div className="p-4 bg-green-50 rounded border border-green-200">
                <div className="text-sm font-semibold text-green-800 mb-2">MST总权重</div>
                <div className="text-3xl font-bold text-green-600">{mstTotalWeight}</div>
              </div>
            </div>
          </div>

          {/* 边选择列表 */}
          <div className="lg:col-span-2 min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">Kruskal算法步骤</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 max-h-[500px] overflow-y-auto">
              <div className="space-y-2">
                {mstEdges.map((edge, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`p-3 rounded border-2 transition-colors ${
                      idx < step
                        ? 'bg-green-100 border-green-500'
                        : idx === step
                          ? 'bg-yellow-100 border-yellow-500'
                          : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          idx < step ? 'bg-green-500 text-white' : 'bg-slate-300 text-slate-600'
                        }`}>
                          {idx + 1}
                        </div>
                        <span className="font-semibold text-sm">
                          {edge.from} → {edge.to}
                        </span>
                      </div>
                      <span className="text-lg font-bold text-blue-600">
                        {edge.weight}
                      </span>
                    </div>
                    {idx < step && (
                      <div className="text-xs text-green-700">✓ 已选择</div>
                    )}
                    {idx === step && (
                      <div className="text-xs text-yellow-700">→ 当前步骤</div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 rounded border border-purple-200">
              <div className="font-semibold text-purple-800 mb-2 text-sm">算法说明</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>1. 将所有边按权重<strong>从小到大排序</strong></div>
                <div>2. 依次选择最小权重边</div>
                <div>3. 如果边<strong>不形成环</strong>，则加入MST</div>
                <div>4. 重复直到选择<strong>n-1条边</strong></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>网络设计</strong>：最小成本连接</div>
              <div>• <strong>电路布线</strong>：最短总线长</div>
              <div>• <strong>交通规划</strong>：道路建设成本</div>
              <div>• <strong>聚类算法</strong>：层次聚类基础</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">⚡ 算法复杂度</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="p-3 bg-white rounded border text-xs">
                <div className="font-semibold text-green-700 mb-1">Kruskal算法</div>
                <div>时间：O(E log E)<br/>适合<strong>稀疏图</strong></div>
              </div>
              <div className="p-3 bg-white rounded border text-xs">
                <div className="font-semibold text-blue-700 mb-1">Prim算法</div>
                <div>时间：O(V²)<br/>适合<strong>密集图</strong></div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🔍 关键性质</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• MST<strong>不唯一</strong>（权重相同时）</div>
              <div>• MST总权重<strong>唯一</strong></div>
              <div>• 贪心策略<strong>全局最优</strong></div>
              <div>• 应用<strong>并查集</strong>检测环</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
