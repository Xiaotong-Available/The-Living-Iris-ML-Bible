'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function PairwiseDistanceDemo() {
  const [threshold, setThreshold] = useState(10);
  const [showLabels, setShowLabels] = useState(true);

  // 12个样本点坐标
  const points = useMemo(() => [
    { id: 'a', x: 1, y: 6 },
    { id: 'b', x: 4, y: 6 },
    { id: 'c', x: 1, y: 5 },
    { id: 'd', x: 6, y: 0 },
    { id: 'e', x: 3, y: 8 },
    { id: 'f', x: 8, y: 3 },
    { id: 'g', x: 4, y: 1 },
    { id: 'h', x: 3, y: 5 },
    { id: 'i', x: 9, y: 2 },
    { id: 'j', x: 5, y: 9 },
    { id: 'k', x: 4, y: 9 },
    { id: 'l', x: 8, y: 4 },
  ], []);

  // 计算成对距离矩阵
  const distanceMatrix = useMemo(() => {
    const n = points.length;
    const matrix = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) {
          matrix[i][j] = 0;
        } else {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          matrix[i][j] = Math.sqrt(dx * dx + dy * dy);
        }
      }
    }
    
    return matrix;
  }, [points]);

  // 根据阈值过滤边
  const edges = useMemo(() => {
    const edgeList: Array<{from: number, to: number, distance: number}> = [];
    
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dist = distanceMatrix[i][j];
        if (dist <= threshold) {
          edgeList.push({ from: i, to: j, distance: dist });
        }
      }
    }
    
    return edgeList;
  }, [points, distanceMatrix, threshold]);

  // 统计信息
  const totalPossibleEdges = (points.length * (points.length - 1)) / 2;
  const activeEdges = edges.length;

  // 颜色映射函数
  const getEdgeColor = (distance: number) => {
    const normalized = distance / 10; // 归一化到0-1
    const r = Math.round(255 * normalized);
    const b = Math.round(255 * (1 - normalized));
    return `rgb(${r}, 100, ${b})`;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          19.1 成对距离矩阵
        </h3>
        <p className="text-blue-100 text-sm">
          距离矩阵即完全图，阈值可"切割"数据
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-blue-50 rounded-xl p-4 border border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-3">核心概念</h4>
          <div className="text-sm text-slate-700 space-y-2">
            <p>
              • <strong>成对距离矩阵</strong>：计算所有样本点两两之间的欧氏距离
            </p>
            <p>
              • <strong>完全图</strong>：每两个节点之间都有边连接
            </p>
            <p>
              • <strong>阈值切割</strong>：超过阈值的边删除，保留阈值内的边
            </p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <label className="font-semibold text-slate-700">距离阈值: </label>
              <span className="text-2xl font-bold text-blue-600 ml-2">{threshold.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showLabels}
                  onChange={(e) => setShowLabels(e.target.checked)}
                  className="rounded"
                />
                <span>显示边权重</span>
              </label>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="flex-1"
            />
            <div className="flex gap-2">
              {[4, 6, 10].map(val => (
                <button
                  key={val}
                  onClick={() => setThreshold(val)}
                  className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
                    threshold === val
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
              <div className="text-xs text-slate-600 mb-1">可能的边数</div>
              <div className="text-2xl font-bold text-green-600">{totalPossibleEdges}</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-3 border border-blue-200">
              <div className="text-xs text-slate-600 mb-1">保留的边数</div>
              <div className="text-2xl font-bold text-blue-600">{activeEdges}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-3 border border-purple-200">
              <div className="text-xs text-slate-600 mb-1">保留率</div>
              <div className="text-2xl font-bold text-purple-600">
                {((activeEdges / totalPossibleEdges) * 100).toFixed(0)}%
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* 散点图和图 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              基于成对距离矩阵的无向图
            </h4>
            <svg width="100%" height="500" viewBox="0 0 450 500" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 网格 */}
              {Array.from({ length: 11 }).map((_, i) => (
                <React.Fragment key={i}>
                  <line
                    x1={50}
                    y1={50 + i * 40}
                    x2={450}
                    y2={50 + i * 40}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                  <line
                    x1={50 + i * 40}
                    y1={50}
                    x2={50 + i * 40}
                    y2={450}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                </React.Fragment>
              ))}

              {/* 绘制边 */}
              {edges.map((edge, idx) => {
                const fromPoint = points[edge.from];
                const toPoint = points[edge.to];
                return (
                  <g key={idx}>
                    <motion.line
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.6 }}
                      transition={{ duration: 0.3, delay: idx * 0.01 }}
                      x1={50 + fromPoint.x * 40}
                      y1={450 - fromPoint.y * 40}
                      x2={50 + toPoint.x * 40}
                      y2={450 - toPoint.y * 40}
                      stroke={getEdgeColor(edge.distance)}
                      strokeWidth="2"
                    />
                    {showLabels && edge.distance < 6 && (
                      <text
                        x={(50 + fromPoint.x * 40 + 50 + toPoint.x * 40) / 2}
                        y={(450 - fromPoint.y * 40 + 450 - toPoint.y * 40) / 2}
                        textAnchor="middle"
                        className="text-xs font-semibold fill-slate-600"
                        style={{ fontSize: '10px' }}
                      >
                        {edge.distance.toFixed(2)}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* 绘制节点 */}
              {points.map((point, idx) => (
                <g key={point.id}>
                  <circle
                    cx={50 + point.x * 40}
                    cy={450 - point.y * 40}
                    r="12"
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth="2"
                  />
                  <text
                    x={50 + point.x * 40}
                    y={450 - point.y * 40 + 4}
                    textAnchor="middle"
                    className="text-xs font-bold fill-white"
                  >
                    {point.id}
                  </text>
                </g>
              ))}

              {/* 坐标轴 */}
              <text x="225" y="485" textAnchor="middle" className="text-sm fill-slate-600">x₁</text>
              <text x="20" y="250" textAnchor="middle" className="text-sm fill-slate-600">x₂</text>
            </svg>
          </div>

          {/* 距离矩阵热图 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">成对距离矩阵热图</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <svg width="100%" height="500" viewBox="0 0 400 500">
                {/* 矩阵热图 */}
                {distanceMatrix.map((row, i) => (
                  row.map((val, j) => {
                    const size = 30;
                    const color = i === j ? '#cbd5e1' : getEdgeColor(val);
                    const opacity = val <= threshold || i === j ? 1 : 0.2;
                    
                    return (
                      <g key={`${i}-${j}`}>
                        <rect
                          x={50 + j * size}
                          y={50 + i * size}
                          width={size - 1}
                          height={size - 1}
                          fill={color}
                          opacity={opacity}
                        />
                        {val > 0 && val < 5 && (
                          <text
                            x={50 + j * size + size / 2}
                            y={50 + i * size + size / 2 + 4}
                            textAnchor="middle"
                            className="text-xs font-semibold fill-white"
                            style={{ fontSize: '8px' }}
                          >
                            {val.toFixed(1)}
                          </text>
                        )}
                      </g>
                    );
                  })
                ))}

                {/* 行列标签 */}
                {points.map((point, idx) => (
                  <React.Fragment key={`label-${idx}`}>
                    <text
                      x={50 + idx * 30 + 15}
                      y={40}
                      textAnchor="middle"
                      className="text-sm font-bold fill-slate-700"
                    >
                      {point.id}
                    </text>
                    <text
                      x={40}
                      y={50 + idx * 30 + 18}
                      textAnchor="end"
                      className="text-sm font-bold fill-slate-700"
                    >
                      {point.id}
                    </text>
                  </React.Fragment>
                ))}

                {/* 颜色条 */}
                <g transform="translate(50, 420)">
                  {Array.from({ length: 100 }).map((_, i) => (
                    <rect
                      key={i}
                      x={i * 3}
                      y={0}
                      width={3}
                      height={20}
                      fill={getEdgeColor((i / 100) * 10)}
                    />
                  ))}
                  <text x="0" y="35" className="text-xs fill-slate-600">0</text>
                  <text x="150" y="35" textAnchor="middle" className="text-xs fill-slate-600">距离</text>
                  <text x="300" y="35" textAnchor="end" className="text-xs fill-slate-600">10</text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🎯 观察与发现</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>阈值 = 10</strong>：完全图，所有点都连接</div>
              <div>• <strong>阈值 = 6</strong>：部分连接，出现"藕断丝连"</div>
              <div>• <strong>阈值 = 4</strong>：数据分为两簇</div>
              <div className="mt-3 p-3 bg-white rounded border">
                <div className="font-semibold text-orange-700 mb-1">聚类思想</div>
                <div className="text-xs">通过调整距离阈值，可以将数据点自然分组</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">💻 代码实现</h4>
            <div className="text-xs font-mono text-slate-700 space-y-2">
              <div className="p-3 bg-white rounded border">
                <div className="text-blue-700 font-semibold mb-1"># 计算成对距离</div>
                <div>D = np.linalg.norm(</div>
                <div className="ml-4">points[:, np.newaxis, :]</div>
                <div className="ml-4">- points, axis=2)</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="text-green-700 font-semibold mb-1"># 设定阈值</div>
                <div>D_threshold = D.copy()</div>
                <div>D_threshold[D &gt; threshold] = 0</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="text-purple-700 font-semibold mb-1"># 创建图</div>
                <div>G = nx.Graph(D_threshold)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
