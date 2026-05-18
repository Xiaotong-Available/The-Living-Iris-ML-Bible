'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Point {
  id: number;
  x: number;
  y: number;
}

type GraphType = 'epsilon' | 'knn' | 'full';

const SimilarityGraphBuilder: React.FC = () => {
  const [graphType, setGraphType] = useState<GraphType>('knn');
  const [epsilon, setEpsilon] = useState(1.5);
  const [k, setK] = useState(3);
  const [sigma, setSigma] = useState(1.0);
  const [highlightedNode, setHighlightedNode] = useState<number | null>(null);

  const generatePoints = (): Point[] => {
    const points: Point[] = [];
    let id = 0;
    
    for (let i = 0; i < 6; i++) {
      points.push({
        id: id++,
        x: 2 + Math.random() * 2,
        y: 2 + Math.random() * 2
      });
    }
    
    for (let i = 0; i < 6; i++) {
      points.push({
        id: id++,
        x: 5 + Math.random() * 2,
        y: 5 + Math.random() * 2
      });
    }
    
    for (let i = 0; i < 3; i++) {
      points.push({
        id: id++,
        x: 1 + Math.random() * 6,
        y: 1 + Math.random() * 6
      });
    }
    
    return points;
  };

  const [points] = useState<Point[]>(generatePoints());

  const computeSimilarity = (p1: Point, p2: Point): number => {
    const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
    return Math.exp(-dist * dist / (2 * sigma * sigma));
  };

  const getDistance = (p1: Point, p2: Point): number => {
    return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
  };

  const buildEpsilonGraph = (): Array<[number, number, number]> => {
    const edges: Array<[number, number, number]> = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dist = getDistance(points[i], points[j]);
        if (dist <= epsilon) {
          const sim = computeSimilarity(points[i], points[j]);
          edges.push([i, j, sim]);
        }
      }
    }
    return edges;
  };

  const buildKNNGraph = (): Array<[number, number, number]> => {
    const edges: Array<[number, number, number]> = [];
    const edgeSet = new Set<string>();
    
    points.forEach((p, i) => {
      const distances = points.map((q, j) => ({
        idx: j,
        dist: getDistance(p, q),
        sim: computeSimilarity(p, q)
      })).filter(d => d.idx !== i).sort((a, b) => a.dist - b.dist);

      for (let j = 0; j < Math.min(k, distances.length); j++) {
        const neighbor = distances[j];
        const edgeKey = i < neighbor.idx ? `${i}-${neighbor.idx}` : `${neighbor.idx}-${i}`;
        if (!edgeSet.has(edgeKey)) {
          edgeSet.add(edgeKey);
          edges.push([
            Math.min(i, neighbor.idx),
            Math.max(i, neighbor.idx),
            neighbor.sim
          ]);
        }
      }
    });
    
    return edges;
  };

  const buildFullGraph = (): Array<[number, number, number]> => {
    const edges: Array<[number, number, number]> = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const sim = computeSimilarity(points[i], points[j]);
        if (sim > 0.01) {
          edges.push([i, j, sim]);
        }
      }
    }
    return edges;
  };

  const getEdges = (): Array<[number, number, number]> => {
    if (graphType === 'epsilon') return buildEpsilonGraph();
    if (graphType === 'knn') return buildKNNGraph();
    return buildFullGraph();
  };

  const edges = getEdges();

  const getNodeNeighbors = (nodeId: number): number[] => {
    return edges
      .filter(([i, j]) => i === nodeId || j === nodeId)
      .map(([i, j]) => i === nodeId ? j : i);
  };

  const neighbors = highlightedNode !== null ? getNodeNeighbors(highlightedNode) : [];

  const graphTypes: { value: GraphType; label: string; icon: string }[] = [
    { value: 'epsilon', label: 'ε-邻域图', icon: '📍' },
    { value: 'knn', label: 'k-NN图', icon: '🔗' },
    { value: 'full', label: '全连接图', icon: '🕸️' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🕸️</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">相似度图构建方法</h3>
            <p className="text-slate-500">探索不同的图构建策略及其参数影响</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold text-slate-800">
                {graphTypes.find(g => g.value === graphType)?.label}
              </h4>
              <div className="text-sm text-slate-600">
                {edges.length} 条边 | {points.length} 个节点
              </div>
            </div>

            <svg width="100%" height="500" viewBox="0 0 500 500" className="bg-slate-50 rounded-lg">
              <defs>
                <filter id="glow3">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

              {graphType === 'epsilon' && highlightedNode !== null && (
                <motion.circle
                  cx={50 + points[highlightedNode].x * 50}
                  cy={450 - points[highlightedNode].y * 50}
                  r={epsilon * 50}
                  fill="rgba(139, 92, 246, 0.1)"
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                />
              )}

              {edges.map(([i, j, weight], idx) => {
                const p1 = points[i];
                const p2 = points[j];
                const isHighlighted = highlightedNode !== null && (i === highlightedNode || j === highlightedNode);
                const opacity = isHighlighted ? 0.8 : 
                               highlightedNode !== null ? 0.1 : 
                               graphType === 'full' ? weight * 0.6 : 0.4;
                const strokeWidth = isHighlighted ? 3 : 
                                   graphType === 'full' ? weight * 3 : 2;
                
                return (
                  <motion.line
                    key={`edge-${i}-${j}`}
                    x1={50 + p1.x * 50}
                    y1={450 - p1.y * 50}
                    x2={50 + p2.x * 50}
                    y2={450 - p2.y * 50}
                    stroke={isHighlighted ? '#8b5cf6' : '#94a3b8'}
                    strokeWidth={strokeWidth}
                    opacity={opacity}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity }}
                    transition={{ duration: 0.5, delay: idx * 0.02 }}
                  />
                );
              })}

              {points.map((point, idx) => {
                const isHighlighted = idx === highlightedNode;
                const isNeighbor = neighbors.includes(idx);
                const size = isHighlighted ? 12 : isNeighbor ? 10 : 8;
                const color = isHighlighted ? '#8b5cf6' : 
                             isNeighbor ? '#a855f7' : 
                             '#3b82f6';
                
                return (
                  <g key={point.id}>
                    <motion.circle
                      cx={50 + point.x * 50}
                      cy={450 - point.y * 50}
                      r={size}
                      fill={color}
                      stroke="white"
                      strokeWidth="2"
                      initial={{ scale: 0 }}
                      animate={{ 
                        scale: isHighlighted ? [1, 1.2, 1] : 1 
                      }}
                      transition={{ 
                        scale: { duration: 0.5, repeat: isHighlighted ? Infinity : 0 }
                      }}
                      filter={isHighlighted ? "url(#glow3)" : undefined}
                      onMouseEnter={() => setHighlightedNode(idx)}
                      onMouseLeave={() => setHighlightedNode(null)}
                      style={{ cursor: 'pointer' }}
                    />
                    <text
                      x={50 + point.x * 50}
                      y={450 - point.y * 50 + 4}
                      textAnchor="middle"
                      className="text-xs fill-white font-bold pointer-events-none"
                    >
                      {idx}
                    </text>
                  </g>
                );
              })}
            </svg>

            {highlightedNode !== null && (
              <div className="mt-4 p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                <div className="text-sm">
                  <strong className="text-purple-900">节点 {highlightedNode}：</strong>
                  <span className="text-slate-700 ml-2">
                    {neighbors.length} 个邻居 
                    {neighbors.length > 0 && ` (${neighbors.join(', ')})`}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
            <h4 className="text-sm font-bold text-purple-900 mb-3">图构建方法</h4>
            <div className="space-y-2">
              {graphTypes.map(({ value, label, icon }) => (
                <button
                  key={value}
                  onClick={() => setGraphType(value)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                    graphType === value
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  <span className="mr-2">{icon}</span>
                  <span className="text-sm font-semibold">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {graphType === 'epsilon' && (
            <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
              <h4 className="text-sm font-bold text-slate-800 mb-3">ε-邻域参数</h4>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-slate-700 font-semibold">
                    ε（邻域半径）
                  </label>
                  <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                    {epsilon.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={epsilon}
                  onChange={(e) => setEpsilon(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-slate-600 mt-2">
                  距离小于ε的点对将被连接
                </div>
              </div>
            </div>
          )}

          {graphType === 'knn' && (
            <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
              <h4 className="text-sm font-bold text-slate-800 mb-3">k-NN参数</h4>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-slate-700 font-semibold">
                    k（最近邻数量）
                  </label>
                  <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                    {k}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="1"
                  value={k}
                  onChange={(e) => setK(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-slate-600 mt-2">
                  每个节点连接其k个最近邻
                </div>
              </div>
            </div>
          )}

          {graphType === 'full' && (
            <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
              <h4 className="text-sm font-bold text-slate-800 mb-3">高斯核参数</h4>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-slate-700 font-semibold">
                    σ（核宽度）
                  </label>
                  <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                    {sigma.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="2"
                  step="0.1"
                  value={sigma}
                  onChange={(e) => setSigma(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-slate-600 mt-2">
                  s(i,j) = exp(-||xi-xj||²/2σ²)
                </div>
              </div>
            </div>
          )}

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border-l-4 border-blue-500">
            <h4 className="text-sm font-bold text-blue-900 mb-2">当前图特性</h4>
            <div className="text-xs text-blue-800 space-y-1">
              <div>• <strong>边数：</strong>{edges.length}</div>
              <div>• <strong>平均度：</strong>{(edges.length * 2 / points.length).toFixed(1)}</div>
              <div>• <strong>稀疏度：</strong>
                {((edges.length / (points.length * (points.length - 1) / 2)) * 100).toFixed(1)}%
              </div>
              {edges.length === 0 && (
                <div className="text-red-700 mt-2">⚠️ 无边！图未连通</div>
              )}
              {graphType === 'epsilon' && epsilon < 1 && (
                <div className="text-orange-700 mt-2">⚠️ ε过小，图可能不连通</div>
              )}
              {graphType === 'knn' && k < 2 && (
                <div className="text-orange-700 mt-2">⚠️ k过小，可能产生孤立节点</div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h5 className="text-sm font-semibold text-blue-900 mb-2">📍 ε-邻域图</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div><strong>优点：</strong></div>
            <div>• 简单直观，几何意义清晰</div>
            <div>• 对称性保证（无向图）</div>
            <div><strong>缺点：</strong></div>
            <div>• 对ε敏感，难以选择</div>
            <div>• 密度不均时效果差</div>
            <div>• 可能产生孤立节点</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">🔗 k-NN图</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div><strong>优点：</strong></div>
            <div>• 自适应密度变化</div>
            <div>• 每个节点至少有k个邻居</div>
            <div>• 稀疏图，计算高效</div>
            <div><strong>缺点：</strong></div>
            <div>• 可能非对称（需对称化）</div>
            <div>• k的选择影响结果</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">🕸️ 全连接图</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div><strong>优点：</strong></div>
            <div>• 包含所有相似度信息</div>
            <div>• 高斯核平滑权重</div>
            <div>• 理论性质好</div>
            <div><strong>缺点：</strong></div>
            <div>• O(n²)边，计算代价高</div>
            <div>• 对σ敏感</div>
            <div>• 弱边引入噪声</div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
        <p className="text-sm text-purple-900">
          <strong>💡 选择建议：</strong>
          <strong className="text-blue-700">k-NN图</strong>通常是最佳选择，因为它自适应密度且计算高效。
          对于小数据集，<strong className="text-green-700">全连接图</strong>配合适当的σ效果最好。
          <strong className="text-purple-700">ε-邻域图</strong>适合数据有明确的距离阈值含义的场景。
          <strong>鼠标悬停节点</strong>可查看其邻居连接情况。
        </p>
      </div>
    </div>
  );
};

export default SimilarityGraphBuilder;
