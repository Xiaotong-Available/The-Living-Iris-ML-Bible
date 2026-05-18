'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type Demo = 'tetrahedron' | 'clustering' | 'tsp';

export default function GeometryGraphVisualizer() {
  const [activeDemo, setActiveDemo] = useState<Demo>('tetrahedron');

  const tetrahedronNodes = [
    { x: 200, y: 50, label: 'A' },
    { x: 100, y: 200, label: 'B' },
    { x: 300, y: 200, label: 'C' },
    { x: 200, y: 280, label: 'D' }
  ];

  const tetrahedronEdges = [
    [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]
  ];

  const clusteringPoints = useMemo(() => {
    const cluster1 = Array.from({ length: 6 }, () => ({
      x: 100 + Math.random() * 80,
      y: 100 + Math.random() * 80
    }));
    const cluster2 = Array.from({ length: 6 }, () => ({
      x: 280 + Math.random() * 80,
      y: 100 + Math.random() * 80
    }));
    return [...cluster1, ...cluster2];
  }, []);

  const tspCities = [
    { x: 150, y: 80, label: 'A' },
    { x: 280, y: 100, label: 'B' },
    { x: 340, y: 200, label: 'C' },
    { x: 280, y: 300, label: 'D' },
    { x: 150, y: 320, label: 'E' },
    { x: 60, y: 250, label: 'F' },
    { x: 80, y: 150, label: 'G' }
  ];

  const tspOptimalPath = [0, 6, 1, 2, 3, 4, 5, 0];

  const getDistance = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
  };

  const renderTetrahedron = () => (
    <div className="flex gap-6">
      <div className="flex-1">
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">正四面体（立体）</div>
        <svg width="400" height="350" className="mx-auto">
          <defs>
            <linearGradient id="faceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1"/>
            </linearGradient>
          </defs>

          <polygon
            points="200,50 100,200 300,200"
            fill="url(#faceGradient)"
            stroke="#3b82f6"
            strokeWidth="2"
          />
          
          <line x1="200" y1="50" x2="200" y2="280" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />
          
          {tetrahedronEdges.map(([i, j], idx) => (
            <line
              key={idx}
              x1={tetrahedronNodes[i].x}
              y1={tetrahedronNodes[i].y}
              x2={tetrahedronNodes[j].x}
              y2={tetrahedronNodes[j].y}
              stroke="#3b82f6"
              strokeWidth="2"
            />
          ))}

          {tetrahedronNodes.map((node, idx) => (
            <g key={idx}>
              <circle cx={node.x} cy={node.y} r="8" fill="#3b82f6" stroke="white" strokeWidth="2" />
              <text x={node.x + 15} y={node.y + 5} className="text-sm font-bold fill-blue-700">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex items-center justify-center text-3xl text-slate-400">
        ⇒
      </div>

      <div className="flex-1">
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">正四面体图（图论）</div>
        <svg width="400" height="350" className="mx-auto">
          <line x1="200" y1="80" x2="150" y2="220" stroke="#3b82f6" strokeWidth="2" />
          <line x1="200" y1="80" x2="250" y2="220" stroke="#3b82f6" strokeWidth="2" />
          <line x1="200" y1="80" x2="200" y2="280" stroke="#3b82f6" strokeWidth="2" />
          <line x1="150" y1="220" x2="250" y2="220" stroke="#3b82f6" strokeWidth="2" />
          <line x1="150" y1="220" x2="200" y2="280" stroke="#3b82f6" strokeWidth="2" />
          <line x1="250" y1="220" x2="200" y2="280" stroke="#3b82f6" strokeWidth="2" />

          <circle cx="200" cy="80" r="25" fill="#e0f2fe" stroke="#3b82f6" strokeWidth="2" />
          <circle cx="150" cy="220" r="25" fill="#e0f2fe" stroke="#3b82f6" strokeWidth="2" />
          <circle cx="250" cy="220" r="25" fill="#e0f2fe" stroke="#3b82f6" strokeWidth="2" />
          <circle cx="200" cy="280" r="25" fill="#e0f2fe" stroke="#3b82f6" strokeWidth="2" />

          <text x="200" y="85" textAnchor="middle" className="text-sm font-bold fill-blue-700">A</text>
          <text x="150" y="225" textAnchor="middle" className="text-sm font-bold fill-blue-700">B</text>
          <text x="250" y="225" textAnchor="middle" className="text-sm font-bold fill-blue-700">C</text>
          <text x="200" y="285" textAnchor="middle" className="text-sm font-bold fill-blue-700">D</text>
        </svg>
      </div>
    </div>
  );

  const renderClustering = () => {
    const allDistances = clusteringPoints.flatMap((p1, i) =>
      clusteringPoints.slice(i + 1).map((p2, j) => ({
        from: i,
        to: i + j + 1,
        distance: getDistance(p1, p2)
      }))
    );

    const maxDist = Math.max(...allDistances.map(d => d.distance));
    const threshold = maxDist * 0.6;

    return (
      <div className="flex gap-6">
        <div className="flex-1">
          <div className="text-sm font-semibold text-slate-700 mb-3 text-center">散点图（12个点）</div>
          <svg width="400" height="300" className="mx-auto border border-slate-200 rounded bg-white">
            {allDistances.map(({ from, to, distance }, idx) => {
              const intensity = 1 - (distance / maxDist);
              const color = distance < threshold ? `rgba(239, 68, 68, ${intensity * 0.8})` : `rgba(59, 130, 246, ${intensity * 0.3})`;
              
              return (
                <line
                  key={idx}
                  x1={clusteringPoints[from].x}
                  y1={clusteringPoints[from].y}
                  x2={clusteringPoints[to].x}
                  y2={clusteringPoints[to].y}
                  stroke={color}
                  strokeWidth={distance < threshold ? 2 : 1}
                  opacity={0.6}
                />
              );
            })}

            {clusteringPoints.map((point, idx) => (
              <circle
                key={idx}
                cx={point.x}
                cy={point.y}
                r="6"
                fill={idx < 6 ? '#3b82f6' : '#10b981'}
                stroke="white"
                strokeWidth="2"
              />
            ))}

            <text x="200" y="20" textAnchor="middle" className="text-xs fill-slate-600">
              66条边（成对距离）
            </text>
          </svg>
        </div>

        <div className="flex items-center justify-center text-3xl text-slate-400">
          ⇒
        </div>

        <div className="flex-1">
          <div className="text-sm font-semibold text-slate-700 mb-3 text-center">聚类结果（删除远距离边）</div>
          <svg width="420" height="300" className="mx-auto border border-slate-200 rounded bg-white">
            {allDistances
              .filter(({ distance }) => distance < threshold)
              .map(({ from, to, distance }, idx) => {
                const intensity = 1 - (distance / maxDist);
                return (
                  <line
                    key={idx}
                    x1={clusteringPoints[from].x + 10}
                    y1={clusteringPoints[from].y}
                    x2={clusteringPoints[to].x + 10}
                    y2={clusteringPoints[to].y}
                    stroke={`rgba(239, 68, 68, ${intensity * 0.8})`}
                    strokeWidth={2}
                  />
                );
              })}

            {clusteringPoints.map((point, idx) => (
              <circle
                key={idx}
                cx={point.x + 10}
                cy={point.y}
                r="6"
                fill={idx < 6 ? '#3b82f6' : '#10b981'}
                stroke="white"
                strokeWidth="2"
              />
            ))}

            <ellipse cx="150" cy="140" rx="80" ry="80" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
            <ellipse cx="330" cy="140" rx="80" ry="80" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />

            <text x="210" y="20" textAnchor="middle" className="text-xs fill-slate-600">
              两个簇（蓝色、绿色）
            </text>
          </svg>
        </div>
      </div>
    );
  };

  const renderTSP = () => {
    const pathLength = tspOptimalPath.reduce((sum, cityIdx, i) => {
      if (i === 0) return 0;
      const prevIdx = tspOptimalPath[i - 1];
      return sum + getDistance(tspCities[prevIdx], tspCities[cityIdx]);
    }, 0);

    return (
      <div>
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">
          旅行商问题（TSP）：访问所有城市一次并回到起点的最短路径
        </div>
        <svg width="400" height="380" className="mx-auto border border-slate-200 rounded bg-gradient-to-br from-white to-slate-50">
          {tspCities.map((city1, i) =>
            tspCities.slice(i + 1).map((city2, j) => (
              <line
                key={`${i}-${j}`}
                x1={city1.x}
                y1={city1.y}
                x2={city2.x}
                y2={city2.y}
                stroke="#cbd5e1"
                strokeWidth="1"
                opacity="0.3"
              />
            ))
          )}

          {tspOptimalPath.slice(0, -1).map((cityIdx, i) => {
            const nextIdx = tspOptimalPath[i + 1];
            return (
              <motion.line
                key={i}
                x1={tspCities[cityIdx].x}
                y1={tspCities[cityIdx].y}
                x2={tspCities[nextIdx].x}
                y2={tspCities[nextIdx].y}
                stroke="#ef4444"
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              />
            );
          })}

          {tspCities.map((city, idx) => (
            <g key={idx}>
              <circle
                cx={city.x}
                cy={city.y}
                r="12"
                fill="#3b82f6"
                stroke="white"
                strokeWidth="2"
              />
              <text
                x={city.x}
                y={city.y + 4}
                textAnchor="middle"
                className="text-xs font-bold fill-white"
              >
                {city.label}
              </text>
            </g>
          ))}

          {tspOptimalPath.map((cityIdx, i) => (
            <text
              key={i}
              x={tspCities[cityIdx].x + 20}
              y={tspCities[cityIdx].y - 15}
              className="text-xs fill-red-600 font-semibold"
            >
              {i + 1}
            </text>
          ))}

          <text x="200" y="365" textAnchor="middle" className="text-sm fill-slate-700">
            最短路径长度: {pathLength.toFixed(1)}
          </text>
        </svg>

        <div className="mt-4 text-xs text-slate-600 text-center">
          红色路径: A → G → B → C → D → E → F → A
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          图和几何：千丝万缕的联系
        </h3>
        <p className="text-green-100 text-sm">
          节点、边自带几何属性 —— 图论是典型的"几何化"思维
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 grid grid-cols-3 gap-4">
          <button
            onClick={() => setActiveDemo('tetrahedron')}
            className={`p-4 rounded-xl border-2 transition-all ${
              activeDemo === 'tetrahedron'
                ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-blue-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold mb-1">🔷 正四面体图</div>
            <div className="text-xs opacity-90">柏拉图立体</div>
          </button>

          <button
            onClick={() => setActiveDemo('clustering')}
            className={`p-4 rounded-xl border-2 transition-all ${
              activeDemo === 'clustering'
                ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white border-green-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-green-300'
            }`}
          >
            <div className="font-bold mb-1">📍 散点聚类</div>
            <div className="text-xs opacity-90">欧氏距离图</div>
          </button>

          <button
            onClick={() => setActiveDemo('tsp')}
            className={`p-4 rounded-xl border-2 transition-all ${
              activeDemo === 'tsp'
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white border-purple-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
            }`}
          >
            <div className="font-bold mb-1">🗺️ 旅行商问题</div>
            <div className="text-xs opacity-90">最短回路</div>
          </button>
        </div>

        <div className="mb-6 bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
          {activeDemo === 'tetrahedron' && renderTetrahedron()}
          {activeDemo === 'clustering' && renderClustering()}
          {activeDemo === 'tsp' && renderTSP()}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🔷 正四面体图</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>柏拉图立体：</strong>5种正多面体之一</div>
              <div>• <strong>4个顶点：</strong>对应4个节点</div>
              <div>• <strong>6条棱：</strong>对应6条边</div>
              <div>• <strong>完全图K₄：</strong>任意两节点都有边</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📍 散点聚类</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>节点=散点：</strong>12个点</div>
              <div>• <strong>边权重：</strong>欧氏距离</div>
              <div>• <strong>聚类方法：</strong>删除远距离边</div>
              <div>• <strong>应用：</strong>无监督学习、模式识别</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🗺️ 旅行商问题</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>NP-hard问题：</strong>组合优化</div>
              <div>• <strong>目标：</strong>最短Hamilton回路</div>
              <div>• <strong>边权重：</strong>城市间距离/成本</div>
              <div>• <strong>应用：</strong>物流配送、路径规划</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">图论的"几何化"思维</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>节点坐标：</strong>图中节点可以嵌入几何空间（2D/3D）</div>
                <div>• <strong>边长度：</strong>可以表示距离、相似度、权重</div>
                <div>• <strong>图布局：</strong>力导向、圆形、层次等布局算法</div>
                <div>• <strong>应用广泛：</strong>从正多面体到复杂网络，图论连接抽象与具象</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
