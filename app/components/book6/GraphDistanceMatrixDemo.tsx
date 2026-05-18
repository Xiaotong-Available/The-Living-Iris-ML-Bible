'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
}

interface Edge {
  from: number;
  to: number;
}

type ViewMode = 'histogram' | 'matrix' | 'avgDistance' | 'eccentricity';

export default function GraphDistanceMatrixDemo() {
  const [viewMode, setViewMode] = useState<ViewMode>('histogram');

  // 空手道俱乐部图数据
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

  const nodes: Node[] = Array.from({ length: 34 }, (_, i) => ({
    id: i,
    label: i.toString(),
    x: nodePositions.get(i)?.x || 0,
    y: nodePositions.get(i)?.y || 0,
  }));

  // BFS计算距离矩阵
  const distanceMatrix = useMemo(() => {
    const matrix: number[][] = Array(34).fill(0).map(() => Array(34).fill(Infinity));
    
    const bfs = (start: number) => {
      const queue = [start];
      const dist = Array(34).fill(Infinity);
      dist[start] = 0;

      while (queue.length > 0) {
        const current = queue.shift()!;
        
        edges.forEach(edge => {
          let neighbor: number | null = null;
          if (edge.from === current) neighbor = edge.to;
          else if (edge.to === current) neighbor = edge.from;

          if (neighbor !== null && dist[neighbor] === Infinity) {
            dist[neighbor] = dist[current] + 1;
            queue.push(neighbor);
          }
        });
      }
      
      return dist;
    };

    nodes.forEach(node => {
      matrix[node.id] = bfs(node.id);
    });

    return matrix;
  }, []);

  // 计算平均图距离
  const avgDistances = useMemo(() => {
    return nodes.map(node => {
      const distances = distanceMatrix[node.id].filter((d, i) => i !== node.id);
      return distances.reduce((a, b) => a + b, 0) / distances.length;
    });
  }, [distanceMatrix]);

  // 计算离心率
  const eccentricities = useMemo(() => {
    return nodes.map(node => Math.max(...distanceMatrix[node.id].filter(d => d !== Infinity)));
  }, [distanceMatrix]);

  // 成对距离分布
  const pairwiseDistances = useMemo(() => {
    const distances: number[] = [];
    for (let i = 0; i < 34; i++) {
      for (let j = i + 1; j < 34; j++) {
        if (distanceMatrix[i][j] !== Infinity) {
          distances.push(distanceMatrix[i][j]);
        }
      }
    }
    return distances;
  }, [distanceMatrix]);

  const distanceHistogram = useMemo(() => {
    const hist = new Map<number, number>();
    pairwiseDistances.forEach(d => {
      hist.set(d, (hist.get(d) || 0) + 1);
    });
    return Array.from(hist.entries()).sort((a, b) => a[0] - b[0]);
  }, [pairwiseDistances]);

  const avgDistanceHistogram = useMemo(() => {
    const bins: {min: number, max: number, count: number}[] = [
      {min: 2.0, max: 2.25, count: 0},
      {min: 2.25, max: 2.5, count: 0},
      {min: 2.5, max: 2.75, count: 0},
      {min: 2.75, max: 3.0, count: 0},
    ];
    
    avgDistances.forEach(d => {
      bins.forEach(bin => {
        if (d >= bin.min && d < bin.max) bin.count++;
      });
    });
    
    return bins;
  }, [avgDistances]);

  const eccHistogram = useMemo(() => {
    const hist = new Map<number, number>();
    eccentricities.forEach(e => {
      hist.set(e, (hist.get(e) || 0) + 1);
    });
    return Array.from(hist.entries()).sort((a, b) => a[0] - b[0]);
  }, [eccentricities]);

  const radius = Math.min(...eccentricities);
  const diameter = Math.max(...eccentricities);
  const avgOfAvgDist = avgDistances.reduce((a, b) => a + b, 0) / avgDistances.length;

  const getColorForAvgDist = (dist: number) => {
    const minDist = Math.min(...avgDistances);
    const maxDist = Math.max(...avgDistances);
    const normalized = (dist - minDist) / (maxDist - minDist);
    
    if (normalized < 0.33) return '#2c7bb6';
    if (normalized < 0.67) return '#abd9e9';
    return '#fdae61';
  };

  const getColorForEcc = (ecc: number) => {
    if (ecc === radius) return '#d7191c';
    if (ecc === diameter) return '#2c7bb6';
    return '#fdae61';
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          图距离矩阵与分析
        </h3>
        <p className="text-green-100 text-sm">
          完整的距离度量可视化
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex flex-wrap gap-2">
          {(['histogram', 'matrix', 'avgDistance', 'eccentricity'] as ViewMode[]).map(mode => (
            <motion.button
              key={mode}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                viewMode === mode
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {mode === 'histogram' && '成对距离'}
              {mode === 'matrix' && '距离矩阵'}
              {mode === 'avgDistance' && '平均距离'}
              {mode === 'eccentricity' && '离心率'}
            </motion.button>
          ))}
        </div>

        {viewMode === 'histogram' && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-4">图9: 成对图距离柱状图</h4>
            <svg width="700" height="400" className="bg-white rounded-lg border border-slate-200">
              <g transform="translate(80, 30)">
                {/* Y轴 */}
                <line x1="0" y1="0" x2="0" y2="320" stroke="#64748b" strokeWidth="2" />
                <text x="-50" y="160" transform="rotate(-90, -50, 160)" className="text-sm fill-slate-600" textAnchor="middle">
                  Count
                </text>

                {/* X轴 */}
                <line x1="0" y1="320" x2="550" y2="320" stroke="#64748b" strokeWidth="2" />
                <text x="275" y="360" className="text-sm fill-slate-600" textAnchor="middle">
                  Graph distance
                </text>

                {/* Y刻度 */}
                {[0, 50, 100, 150, 200, 250].map(val => (
                  <g key={val}>
                    <line x1="-5" y1={320 - val * 1.2} x2="0" y2={320 - val * 1.2} stroke="#64748b" strokeWidth="1" />
                    <text x="-10" y={320 - val * 1.2 + 4} className="text-xs fill-slate-600" textAnchor="end">
                      {val}
                    </text>
                  </g>
                ))}

                {/* 柱状图 */}
                {distanceHistogram.map(([dist, count]) => (
                  <rect
                    key={dist}
                    x={(dist - 1) * 110}
                    y={320 - count * 1.2}
                    width={90}
                    height={count * 1.2}
                    fill="#3b82f6"
                    opacity={0.8}
                  />
                ))}

                {/* X标签 */}
                {distanceHistogram.map(([dist]) => (
                  <text
                    key={dist}
                    x={(dist - 1) * 110 + 45}
                    y="340"
                    className="text-sm fill-slate-600"
                    textAnchor="middle"
                  >
                    {dist}
                  </text>
                ))}
              </g>
            </svg>

            <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">统计信息</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-600">最小距离</div>
                  <div className="text-2xl font-bold text-blue-600">1</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-600">最大距离</div>
                  <div className="text-2xl font-bold text-red-600">{diameter}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-600">总对数</div>
                  <div className="text-2xl font-bold text-green-600">{pairwiseDistances.length}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {viewMode === 'matrix' && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-4">图10: 图距离矩阵</h4>
            <div className="overflow-auto">
              <svg width="700" height="700" className="bg-white rounded-lg border border-slate-200">
                <g transform="translate(40, 40)">
                  {/* 热图 */}
                  {nodes.map((node, i) => (
                    <g key={node.id}>
                      {nodes.map((_, j) => {
                        const dist = distanceMatrix[i][j];
                        const color = dist === 0 ? '#ffffff' :
                                     dist === 1 ? '#d1e7f5' :
                                     dist === 2 ? '#8ec8e6' :
                                     dist === 3 ? '#4ba3d1' :
                                     dist === 4 ? '#1f78b4' :
                                     '#08519c';
                        return (
                          <rect
                            key={`${i}-${j}`}
                            x={j * 18}
                            y={i * 18}
                            width={17}
                            height={17}
                            fill={color}
                            stroke="#e2e8f0"
                            strokeWidth={0.5}
                          />
                        );
                      })}
                    </g>
                  ))}

                  {/* Y轴标签 */}
                  {nodes.map((node, i) => (
                    <text
                      key={`y-${node.id}`}
                      x="-5"
                      y={i * 18 + 12}
                      className="text-xs fill-slate-600"
                      textAnchor="end"
                    >
                      {node.label}
                    </text>
                  ))}

                  {/* X轴标签 */}
                  {nodes.map((node, i) => (
                    <text
                      key={`x-${node.id}`}
                      x={i * 18 + 8}
                      y="-5"
                      className="text-xs fill-slate-600"
                      textAnchor="middle"
                      transform={`rotate(-45, ${i * 18 + 8}, -5)`}
                    >
                      {node.label}
                    </text>
                  ))}
                </g>
              </svg>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs">
              <span>距离:</span>
              {[0, 1, 2, 3, 4, 5].map(d => (
                <div key={d} className="flex items-center gap-1">
                  <div 
                    className="w-4 h-4 border border-slate-300"
                    style={{
                      backgroundColor: d === 0 ? '#ffffff' :
                                      d === 1 ? '#d1e7f5' :
                                      d === 2 ? '#8ec8e6' :
                                      d === 3 ? '#4ba3d1' :
                                      d === 4 ? '#1f78b4' :
                                      '#08519c'
                    }}
                  />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {viewMode === 'avgDistance' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-slate-800 mb-4">图11: 各个节点平均图距离</h4>
              <svg width="600" height="350" className="bg-white rounded-lg border border-slate-200">
                <g transform="translate(50, 20)">
                  {/* Y轴 */}
                  <line x1="0" y1="0" x2="0" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="-30" y="140" transform="rotate(-90, -30, 140)" className="text-sm fill-slate-600" textAnchor="middle">
                    Average node graph distance
                  </text>

                  {/* X轴 */}
                  <line x1="0" y1="280" x2="500" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="250" y="310" className="text-sm fill-slate-600" textAnchor="middle">
                    Node label
                  </text>

                  {/* 平均值线 */}
                  <line x1="0" y1={280 - (avgOfAvgDist - 1.5) * 100} x2="500" y2={280 - (avgOfAvgDist - 1.5) * 100} stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />

                  {/* 柱状图 */}
                  {avgDistances.map((dist, idx) => (
                    <rect
                      key={idx}
                      x={idx * 14.7}
                      y={280 - (dist - 1.5) * 100}
                      width={13}
                      height={(dist - 1.5) * 100}
                      fill="#3b82f6"
                      opacity={0.8}
                    />
                  ))}
                </g>
              </svg>
            </div>

            <div>
              <h4 className="font-semibold text-slate-800 mb-4">图12: 节点平均图距离直方图</h4>
              <svg width="600" height="350" className="bg-white rounded-lg border border-slate-200">
                <g transform="translate(50, 20)">
                  {/* Y轴 */}
                  <line x1="0" y1="0" x2="0" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="-30" y="140" transform="rotate(-90, -30, 140)" className="text-sm fill-slate-600" textAnchor="middle">
                    Count
                  </text>

                  {/* X轴 */}
                  <line x1="0" y1="280" x2="500" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="250" y="310" className="text-sm fill-slate-600" textAnchor="middle">
                    Average node graph distance
                  </text>

                  {/* 平均值线 */}
                  <line x1="200" y1="0" x2="200" y2="280" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />

                  {/* 柱状图 */}
                  {avgDistanceHistogram.map((bin, idx) => (
                    <rect
                      key={idx}
                      x={idx * 120 + 20}
                      y={280 - bin.count * 18}
                      width={100}
                      height={bin.count * 18}
                      fill="#3b82f6"
                      opacity={0.8}
                    />
                  ))}
                </g>
              </svg>

              <div className="mt-6">
                <h4 className="font-semibold text-slate-800 mb-4">图13: 用节点平均图距离渲染节点</h4>
                <svg width="600" height="450" viewBox="0 0 750 450" className="bg-slate-50 rounded-lg border border-slate-200">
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
                        opacity={0.3}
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
                        fill={getColorForAvgDist(avgDistances[node.id])}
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
              </div>
            </div>
          </div>
        )}

        {viewMode === 'eccentricity' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-slate-800 mb-4">图14: 各个节点离心率</h4>
              <svg width="600" height="350" className="bg-white rounded-lg border border-slate-200">
                <g transform="translate(50, 20)">
                  {/* Y轴 */}
                  <line x1="0" y1="0" x2="0" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="-30" y="140" transform="rotate(-90, -30, 140)" className="text-sm fill-slate-600" textAnchor="middle">
                    Eccentricity
                  </text>

                  {/* X轴 */}
                  <line x1="0" y1="280" x2="500" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="250" y="310" className="text-sm fill-slate-600" textAnchor="middle">
                    Node label
                  </text>

                  {/* 柱状图 */}
                  {eccentricities.map((ecc, idx) => (
                    <rect
                      key={idx}
                      x={idx * 14.7}
                      y={280 - ecc * 50}
                      width={13}
                      height={ecc * 50}
                      fill="#3b82f6"
                      opacity={0.8}
                    />
                  ))}
                </g>
              </svg>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="p-3 bg-red-50 rounded border border-red-200">
                  <div className="text-sm font-semibold text-red-700">图半径</div>
                  <div className="text-3xl font-bold text-red-600">{radius}</div>
                </div>
                <div className="p-3 bg-blue-50 rounded border border-blue-200">
                  <div className="text-sm font-semibold text-blue-700">图直径</div>
                  <div className="text-3xl font-bold text-blue-600">{diameter}</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-800 mb-4">图15: 离心率柱状图</h4>
              <svg width="600" height="350" className="bg-white rounded-lg border border-slate-200">
                <g transform="translate(50, 20)">
                  {/* Y轴 */}
                  <line x1="0" y1="0" x2="0" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="-30" y="140" transform="rotate(-90, -30, 140)" className="text-sm fill-slate-600" textAnchor="middle">
                    Count
                  </text>

                  {/* X轴 */}
                  <line x1="0" y1="280" x2="500" y2="280" stroke="#64748b" strokeWidth="2" />
                  <text x="250" y="310" className="text-sm fill-slate-600" textAnchor="middle">
                    Eccentricity
                  </text>

                  {/* 柱状图 */}
                  {eccHistogram.map(([ecc, count]) => (
                    <rect
                      key={ecc}
                      x={(ecc - 3) * 150}
                      y={280 - count * 15}
                      width={120}
                      height={count * 15}
                      fill="#3b82f6"
                      opacity={0.8}
                    />
                  ))}
                </g>
              </svg>

              <div className="mt-6">
                <h4 className="font-semibold text-slate-800 mb-4">图16: 根据节点离心率渲染节点</h4>
                <svg width="600" height="450" viewBox="0 0 750 450" className="bg-slate-50 rounded-lg border border-slate-200">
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
                        opacity={0.3}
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
                        fill={getColorForEcc(eccentricities[node.id])}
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

                <div className="mt-4 flex gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-600"></div>
                    <span>离心率 = {radius} (中心点)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                    <span>离心率 = 4</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                    <span>离心率 = {diameter} (边缘点)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
