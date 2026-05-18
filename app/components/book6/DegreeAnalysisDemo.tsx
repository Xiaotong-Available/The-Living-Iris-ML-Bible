'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
  degree: number;
}

interface Edge {
  from: number;
  to: number;
}

export default function DegreeAnalysisDemo() {
  const [showRanked, setShowRanked] = useState(false);

  // 空手道俱乐部图的完整数据
  const edges: Edge[] = [
    { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 0, to: 4 },
    { from: 0, to: 5 }, { from: 0, to: 6 }, { from: 0, to: 7 }, { from: 0, to: 8 },
    { from: 0, to: 10 }, { from: 0, to: 11 }, { from: 0, to: 12 }, { from: 0, to: 13 },
    { from: 0, to: 17 }, { from: 0, to: 19 }, { from: 0, to: 21 }, { from: 0, to: 31 },
    { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 1, to: 7 }, { from: 1, to: 13 },
    { from: 1, to: 17 }, { from: 1, to: 19 }, { from: 1, to: 21 }, { from: 1, to: 30 },
    { from: 2, to: 3 }, { from: 2, to: 7 }, { from: 2, to: 8 }, { from: 2, to: 9 },
    { from: 2, to: 13 }, { from: 2, to: 27 }, { from: 2, to: 28 }, { from: 2, to: 32 },
    { from: 3, to: 7 }, { from: 3, to: 12 }, { from: 3, to: 13 },
    { from: 4, to: 6 }, { from: 4, to: 10 },
    { from: 5, to: 6 }, { from: 5, to: 10 }, { from: 5, to: 16 },
    { from: 6, to: 16 },
    { from: 8, to: 30 }, { from: 8, to: 32 }, { from: 8, to: 33 },
    { from: 9, to: 33 },
    { from: 13, to: 33 },
    { from: 14, to: 32 }, { from: 14, to: 33 },
    { from: 15, to: 32 }, { from: 15, to: 33 },
    { from: 18, to: 32 }, { from: 18, to: 33 },
    { from: 19, to: 33 },
    { from: 20, to: 32 }, { from: 20, to: 33 },
    { from: 22, to: 32 }, { from: 22, to: 33 },
    { from: 23, to: 25 }, { from: 23, to: 27 }, { from: 23, to: 29 }, { from: 23, to: 32 }, { from: 23, to: 33 },
    { from: 24, to: 25 }, { from: 24, to: 27 }, { from: 24, to: 31 },
    { from: 25, to: 31 },
    { from: 26, to: 29 }, { from: 26, to: 33 },
    { from: 27, to: 33 },
    { from: 28, to: 31 }, { from: 28, to: 33 },
    { from: 29, to: 32 }, { from: 29, to: 33 },
    { from: 30, to: 32 }, { from: 30, to: 33 },
    { from: 31, to: 32 }, { from: 31, to: 33 },
    { from: 32, to: 33 },
  ];

  // 计算度数
  const degreeMap = useMemo(() => {
    const map = new Map<number, number>();
    for (let i = 0; i <= 33; i++) {
      map.set(i, 0);
    }
    edges.forEach(edge => {
      map.set(edge.from, (map.get(edge.from) || 0) + 1);
      map.set(edge.to, (map.get(edge.to) || 0) + 1);
    });
    return map;
  }, []);

  // Spring layout positions (simplified)
  const nodePositions = new Map<number, {x: number, y: number}>([
    [0, {x: 250, y: 200}], [1, {x: 350, y: 150}], [2, {x: 400, y: 220}],
    [3, {x: 450, y: 200}], [4, {x: 250, y: 280}], [5, {x: 200, y: 150}],
    [6, {x: 250, y: 100}], [7, {x: 350, y: 120}], [8, {x: 150, y: 250}],
    [9, {x: 500, y: 200}], [10, {x: 220, y: 320}], [11, {x: 300, y: 320}],
    [12, {x: 180, y: 180}], [13, {x: 500, y: 250}], [14, {x: 550, y: 280}],
    [15, {x: 600, y: 250}], [16, {x: 280, y: 50}], [17, {x: 380, y: 320}],
    [18, {x: 650, y: 220}], [19, {x: 320, y: 360}], [20, {x: 600, y: 300}],
    [21, {x: 250, y: 380}], [22, {x: 650, y: 280}], [23, {x: 700, y: 240}],
    [24, {x: 520, y: 350}], [25, {x: 580, y: 350}], [26, {x: 630, y: 320}],
    [27, {x: 680, y: 300}], [28, {x: 550, y: 380}], [29, {x: 620, y: 350}],
    [30, {x: 450, y: 350}], [31, {x: 500, y: 380}], [32, {x: 400, y: 300}],
    [33, {x: 300, y: 280}],
  ]);

  const nodes: Node[] = Array.from(degreeMap.entries()).map(([id, degree]) => ({
    id,
    label: id.toString(),
    degree,
    x: nodePositions.get(id)?.x || 0,
    y: nodePositions.get(id)?.y || 0,
  }));

  const sortedNodes = [...nodes].sort((a, b) => b.degree - a.degree);
  const maxDegree = Math.max(...nodes.map(n => n.degree));
  const minDegree = Math.min(...nodes.map(n => n.degree));

  const getNodeColor = (degree: number) => {
    const normalized = (degree - minDegree) / (maxDegree - minDegree || 1);
    // RdYlBu_r colormap approximation
    if (normalized > 0.75) return '#d7191c';
    if (normalized > 0.5) return '#fdae61';
    if (normalized > 0.25) return '#abd9e9';
    return '#2c7bb6';
  };

  // 度数分布统计
  const degreeDistribution = useMemo(() => {
    const dist = new Map<number, number>();
    nodes.forEach(node => {
      dist.set(node.degree, (dist.get(node.degree) || 0) + 1);
    });
    return Array.from(dist.entries()).sort((a, b) => a[0] - b[0]);
  }, [nodes]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          度分析
        </h3>
        <p className="text-blue-100 text-sm">
          空手道俱乐部会员关系图
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowRanked(false)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              !showRanked
                ? 'bg-blue-500 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            根据度数渲染节点
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowRanked(true)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              showRanked
                ? 'bg-blue-500 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            度数排序与分布
          </motion.button>
        </div>

        {!showRanked ? (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="min-w-0">
              <h4 className="font-semibold text-slate-800 mb-4">图1(b): 根据度数渲染节点</h4>
              <svg width="100%" height="450" viewBox="0 0 750 450" className="bg-slate-50 rounded-lg border border-slate-200">
                {/* 绘制边 */}
                {edges.map((edge, idx) => {
                  const fromNode = nodes.find(n => n.id === edge.from)!;
                  const toNode = nodes.find(n => n.id === edge.to)!;
                  return (
                    <line
                      key={idx}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke="#cbd5e1"
                      strokeWidth={1}
                      opacity={0.4}
                    />
                  );
                })}

                {/* 绘制节点 */}
                {nodes.map(node => (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={8}
                      fill={getNodeColor(node.degree)}
                      stroke="white"
                      strokeWidth={1.5}
                    />
                    <text
                      x={node.x}
                      y={node.y + 3}
                      textAnchor="middle"
                      className="text-xs font-bold fill-white pointer-events-none"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="mt-4">
                <div className="text-xs text-slate-600 mb-2">色阶：度数低（冷色）→ 度数高（暖色）</div>
                <div className="h-4 rounded" style={{
                  background: 'linear-gradient(to right, #2c7bb6, #abd9e9, #fdae61, #d7191c)'
                }}></div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-800 mb-4">图2: 各个节点度数</h4>
              <svg width="700" height="300" className="bg-white rounded-lg border border-slate-200">
                <g transform="translate(60, 20)">
                  {/* Y轴 */}
                  <line x1="0" y1="0" x2="0" y2="240" stroke="#64748b" strokeWidth="2" />
                  <text x="-40" y="120" transform="rotate(-90, -40, 120)" className="text-xs fill-slate-600" textAnchor="middle">
                    Degree
                  </text>

                  {/* X轴 */}
                  <line x1="0" y1="240" x2="580" y2="240" stroke="#64748b" strokeWidth="2" />
                  <text x="290" y="270" className="text-xs fill-slate-600" textAnchor="middle">
                    Node label
                  </text>

                  {/* 刻度 */}
                  {[0, 4, 8, 12, 16].map(val => (
                    <g key={val}>
                      <line x1="-5" y1={240 - val * 14} x2="0" y2={240 - val * 14} stroke="#64748b" strokeWidth="1" />
                      <text x="-10" y={240 - val * 14 + 4} className="text-xs fill-slate-600" textAnchor="end">
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* 柱状图 */}
                  {nodes.map((node, idx) => (
                    <rect
                      key={node.id}
                      x={idx * 17}
                      y={240 - node.degree * 14}
                      width={15}
                      height={node.degree * 14}
                      fill="#3b82f6"
                      opacity={0.8}
                    />
                  ))}
                </g>
              </svg>

              <div className="mt-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-3">统计信息</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="p-3 bg-white rounded border">
                    <div className="text-xs text-slate-600">最大度数</div>
                    <div className="text-2xl font-bold text-blue-600">{maxDegree}</div>
                    <div className="text-xs text-slate-500">节点 {sortedNodes[0].label}</div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="text-xs text-slate-600">最小度数</div>
                    <div className="text-2xl font-bold text-green-600">{minDegree}</div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="text-xs text-slate-600">平均度数</div>
                    <div className="text-2xl font-bold text-purple-600">
                      {(nodes.reduce((sum, n) => sum + n.degree, 0) / nodes.length).toFixed(2)}
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="text-xs text-slate-600">总边数</div>
                    <div className="text-2xl font-bold text-orange-600">{edges.length}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="min-w-0">
              <h4 className="font-semibold text-slate-800 mb-4">图3(a): 节点度数排序</h4>
              <svg width="100%" height="350" viewBox="0 0 600 350" className="bg-white rounded-lg border border-slate-200">
                <g transform="translate(50, 20)">
                  {/* Y轴 */}
                  <line x1="0" y1="0" x2="0" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="-30" y="140" transform="rotate(-90, -30, 140)" className="text-sm fill-slate-600" textAnchor="middle">
                    Degree
                  </text>

                  {/* X轴 */}
                  <line x1="0" y1="280" x2="500" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="250" y="310" className="text-sm fill-slate-600" textAnchor="middle">
                    Rank
                  </text>

                  {/* Y刻度 */}
                  {[0, 5, 10, 15].map(val => (
                    <g key={val}>
                      <line x1="-5" y1={280 - val * 17} x2="0" y2={280 - val * 17} stroke="#64748b" strokeWidth="1" />
                      <text x="-10" y={280 - val * 17 + 4} className="text-xs fill-slate-600" textAnchor="end">
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* X刻度 */}
                  {[0, 5, 10, 15, 20, 25, 30].map(val => (
                    <g key={val}>
                      <line x1={val * 14.7} y1="280" x2={val * 14.7} y2="285" stroke="#64748b" strokeWidth="1" />
                      <text x={val * 14.7} y="300" className="text-xs fill-slate-600" textAnchor="middle">
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* 折线图 */}
                  <polyline
                    points={sortedNodes.map((node, idx) => `${idx * 14.7},${280 - node.degree * 17}`).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />

                  {/* 数据点 */}
                  {sortedNodes.map((node, idx) => (
                    <circle
                      key={node.id}
                      cx={idx * 14.7}
                      cy={280 - node.degree * 17}
                      r="3"
                      fill="#3b82f6"
                    />
                  ))}
                </g>
              </svg>
            </div>

            <div className="min-w-0">
              <h4 className="font-semibold text-slate-800 mb-4">图3(b): 度数分布</h4>
              <svg width="100%" height="350" viewBox="0 0 600 350" className="bg-white rounded-lg border border-slate-200">
                <g transform="translate(50, 20)">
                  {/* Y轴 */}
                  <line x1="0" y1="0" x2="0" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="-30" y="140" transform="rotate(-90, -30, 140)" className="text-sm fill-slate-600" textAnchor="middle">
                    Number of nodes
                  </text>

                  {/* X轴 */}
                  <line x1="0" y1="280" x2="500" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="250" y="310" className="text-sm fill-slate-600" textAnchor="middle">
                    Degree
                  </text>

                  {/* Y刻度 */}
                  {[0, 2, 4, 6, 8, 10].map(val => (
                    <g key={val}>
                      <line x1="-5" y1={280 - val * 26} x2="0" y2={280 - val * 26} stroke="#64748b" strokeWidth="1" />
                      <text x="-10" y={280 - val * 26 + 4} className="text-xs fill-slate-600" textAnchor="end">
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* 柱状图 */}
                  {degreeDistribution.map(([degree, count]) => (
                    <rect
                      key={degree}
                      x={degree * 28}
                      y={280 - count * 26}
                      width={24}
                      height={count * 26}
                      fill="#3b82f6"
                      opacity={0.8}
                    />
                  ))}
                </g>
              </svg>

              <div className="mt-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                <h4 className="font-semibold text-green-800 mb-3">Top 5 节点</h4>
                <div className="space-y-2 text-sm">
                  {sortedNodes.slice(0, 5).map((node, idx) => (
                    <div key={node.id} className="flex items-center justify-between p-2 bg-white rounded border">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-500">#{idx + 1}</span>
                        <span className="font-semibold">节点 {node.label}</span>
                      </div>
                      <span className="font-mono text-slate-600">度数 = {node.degree}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-2xl">📊</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">度分析洞察</div>
              <div className="text-sm text-yellow-800 space-y-2">
                <p>
                  • <strong>节点34</strong>的度数最高（{sortedNodes[0].degree}），是俱乐部教练Mr. Hi，处于核心位置
                </p>
                <p>
                  • <strong>节点0</strong>紧随其后（{sortedNodes[1].degree}），是俱乐部管理员Officer John A.
                </p>
                <p>
                  • 度数分布呈现长尾特征，少数节点连接度很高，大多数节点连接度较低
                </p>
                <p>
                  • 这种分布符合许多真实社交网络的特征（幂律分布）
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
