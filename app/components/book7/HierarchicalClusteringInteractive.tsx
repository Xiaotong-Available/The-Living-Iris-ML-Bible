'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type LinkageMethod = 'single' | 'complete' | 'average' | 'ward';

const HierarchicalClusteringInteractive: React.FC = () => {
  const [cutHeight, setCutHeight] = useState(2.5);
  const [linkageMethod, setLinkageMethod] = useState<LinkageMethod>('ward');

  const dataPoints = [
    { id: 'a', x: 1, y: 1 },
    { id: 'b', x: 2, y: 2 },
    { id: 'c', x: 2, y: 1 },
    { id: 'd', x: 4, y: 4 },
    { id: 'e', x: 3, y: 2 },
    { id: 'f', x: 8, y: 8 },
    { id: 'g', x: 5, y: 4 },
    { id: 'h', x: 3, y: 3 },
    { id: 'i', x: 9, y: 8 },
    { id: 'j', x: 6, y: 7 },
    { id: 'k', x: 7, y: 7 },
    { id: 'l', x: 9, y: 9 }
  ];

  const getClusters = (height: number): Map<number, string[]> => {
    const clusters = new Map<number, string[]>();
    
    if (height < 1) {
      dataPoints.forEach((p, i) => clusters.set(i, [p.id]));
    } else if (height < 1.414) {
      clusters.set(0, ['a', 'c']);
      clusters.set(1, ['f', 'l']);
      clusters.set(2, ['j', 'k']);
      clusters.set(3, ['b']);
      clusters.set(4, ['d']);
      clusters.set(5, ['e']);
      clusters.set(6, ['g']);
      clusters.set(7, ['h']);
      clusters.set(8, ['i']);
    } else if (height < 2) {
      clusters.set(0, ['a', 'c']);
      clusters.set(1, ['b', 'h']);
      clusters.set(2, ['e', 'j', 'k']);
      clusters.set(3, ['f', 'l', 'i']);
      clusters.set(4, ['d']);
      clusters.set(5, ['g']);
    } else if (height < 2.236) {
      clusters.set(0, ['a', 'c', 'b', 'h']);
      clusters.set(1, ['e', 'j', 'k']);
      clusters.set(2, ['f', 'l', 'i']);
      clusters.set(3, ['d']);
      clusters.set(4, ['g']);
    } else if (height < 3.606) {
      clusters.set(0, ['a', 'c', 'b', 'h', 'e', 'j', 'k']);
      clusters.set(1, ['d', 'g']);
      clusters.set(2, ['f', 'l', 'i']);
    } else {
      clusters.set(0, dataPoints.map(p => p.id));
    }

    return clusters;
  };

  const currentClusters = getClusters(cutHeight);
  const numClusters = currentClusters.size;

  const getClusterColor = (pointId: string): string => {
    for (const [clusterId, members] of currentClusters) {
      if (members.includes(pointId)) {
        const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
        return colors[clusterId % colors.length];
      }
    }
    return '#94a3b8';
  };

  const getDendrogramPaths = () => {
    const paths: Array<{ d: string; color: string; height: number }> = [];
    const positions = new Map<string, number>();
    const order = ['f', 'l', 'i', 'd', 'g', 'a', 'c', 'b', 'h', 'e', 'j', 'k'];
    order.forEach((id, i) => positions.set(id, i));

    const h1 = 380 - 1 * 76;
    const h2 = 380 - 1.414 * 76;
    const h3 = 380 - 2 * 76;
    const h4 = 380 - 2.236 * 76;
    const h5 = 380 - 3.606 * 76;

    paths.push({ d: `M ${positions.get('a')! * 40 + 50},380 L ${positions.get('a')! * 40 + 50},${h1} L ${positions.get('c')! * 40 + 50},${h1} L ${positions.get('c')! * 40 + 50},380`, color: '#3b82f6', height: 1 });
    paths.push({ d: `M ${positions.get('f')! * 40 + 50},380 L ${positions.get('f')! * 40 + 50},${h1} L ${positions.get('l')! * 40 + 50},${h1} L ${positions.get('l')! * 40 + 50},380`, color: '#3b82f6', height: 1 });
    paths.push({ d: `M ${positions.get('j')! * 40 + 50},380 L ${positions.get('j')! * 40 + 50},${h1} L ${positions.get('k')! * 40 + 50},${h1} L ${positions.get('k')! * 40 + 50},380`, color: '#3b82f6', height: 1 });

    const bhMid = (positions.get('b')! + positions.get('h')!) / 2 * 40 + 50;
    const jkMid = (positions.get('j')! + positions.get('k')!) / 2 * 40 + 50;
    const flMid = (positions.get('f')! + positions.get('l')!) / 2 * 40 + 50;
    
    paths.push({ d: `M ${positions.get('b')! * 40 + 50},380 L ${positions.get('b')! * 40 + 50},${h2} L ${positions.get('h')! * 40 + 50},${h2} L ${positions.get('h')! * 40 + 50},380`, color: '#10b981', height: 1.414 });
    paths.push({ d: `M ${positions.get('e')! * 40 + 50},380 L ${positions.get('e')! * 40 + 50},${h2} L ${jkMid},${h2} L ${jkMid},${h1}`, color: '#10b981', height: 1.414 });
    paths.push({ d: `M ${positions.get('i')! * 40 + 50},380 L ${positions.get('i')! * 40 + 50},${h2} L ${flMid},${h2} L ${flMid},${h1}`, color: '#10b981', height: 1.414 });

    const acMid = (positions.get('a')! + positions.get('c')!) / 2 * 40 + 50;
    paths.push({ d: `M ${acMid},${h1} L ${acMid},${h3} L ${bhMid},${h3} L ${bhMid},${h2}`, color: '#f59e0b', height: 2 });

    paths.push({ d: `M ${positions.get('d')! * 40 + 50},380 L ${positions.get('d')! * 40 + 50},${h4} L ${positions.get('g')! * 40 + 50},${h4} L ${positions.get('g')! * 40 + 50},380`, color: '#ef4444', height: 2.236 });

    const leftMid = (acMid + bhMid) / 2;
    const dgMid = (positions.get('d')! + positions.get('g')!) / 2 * 40 + 50;
    paths.push({ d: `M ${leftMid},${h3} L ${leftMid},${h5} L ${dgMid},${h5} L ${dgMid},${h4}`, color: '#8b5cf6', height: 3.606 });

    return paths;
  };

  const getDistanceMatrix = () => {
    const matrix: number[][] = [];
    dataPoints.forEach((p1) => {
      const row: number[] = [];
      dataPoints.forEach((p2) => {
        const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
        row.push(dist);
      });
      matrix.push(row);
    });
    return matrix;
  };

  const distanceMatrix = getDistanceMatrix();
  const reorderedIndices = ['f', 'l', 'i', 'd', 'g', 'a', 'c', 'b', 'h', 'e', 'j', 'k'].map(id => 
    dataPoints.findIndex(p => p.id === id)
  );

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎛️</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Interactive Hierarchical Clustering</h3>
            <p className="text-slate-500">Adjust cut height to control number of clusters</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-purple-900">
                Cut Height: {cutHeight.toFixed(2)}
              </label>
              <span className="text-sm px-3 py-1 bg-purple-600 text-white rounded-full">
                {numClusters} Cluster{numClusters !== 1 ? 's' : ''}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="5"
              step="0.1"
              value={cutHeight}
              onChange={(e) => setCutHeight(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0 (12 clusters)</span>
              <span>2.5 (3 clusters)</span>
              <span>5 (1 cluster)</span>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-purple-900 mb-3 block">
              Linkage Method:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['single', 'complete', 'average', 'ward'] as LinkageMethod[]).map((method) => (
                <button
                  key={method}
                  onClick={() => setLinkageMethod(method)}
                  className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                    linkageMethod === method
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-slate-700 border-2 border-slate-300'
                  }`}
                >
                  {method.charAt(0).toUpperCase() + method.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 bg-white rounded-lg p-4">
          <div className="text-sm text-purple-900">
            <strong>How to use:</strong> Drag the cut height slider to see how clusters merge/split. 
            Lower values = more clusters (fine-grained). Higher values = fewer clusters (coarse-grained).
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">Scatter Plot & Clustering</h4>
          <svg width="100%" height="450" viewBox="0 0 440 450" className="bg-slate-50 rounded-lg">
            <rect x="0" y="0" width="440" height="450" fill="#f8fafc" />
            
            {[0, 2, 4, 6, 8, 10].map((val) => (
              <g key={val}>
                <line x1="40" y1={410 - val * 37} x2="400" y2={410 - val * 37} stroke="#e2e8f0" strokeWidth="1" />
                <line x1={40 + val * 36} y1="40" x2={40 + val * 36} y2="410" stroke="#e2e8f0" strokeWidth="1" />
                <text x="30" y={410 - val * 37 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
                <text x={40 + val * 36} y="430" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
              </g>
            ))}

            <line x1="40" y1="410" x2="400" y2="410" stroke="#475569" strokeWidth="2" />
            <line x1="40" y1="40" x2="40" y2="410" stroke="#475569" strokeWidth="2" />

            {dataPoints.map((point) => {
              const color = getClusterColor(point.id);
              return (
                <g key={point.id}>
                  <motion.circle
                    cx={40 + point.x * 36}
                    cy={410 - point.y * 37}
                    r="10"
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    animate={{ fill: color }}
                    transition={{ duration: 0.3 }}
                  />
                  <text
                    x={40 + point.x * 36}
                    y={410 - point.y * 37 + 4}
                    textAnchor="middle"
                    className="text-xs fill-white font-bold"
                  >
                    {point.id}
                  </text>
                </g>
              );
            })}

            <text x="220" y="445" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">x₁</text>
            <text x="15" y="225" textAnchor="middle" transform="rotate(-90 15 225)" className="text-sm fill-slate-700 font-semibold">x₂</text>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">Dendrogram with Cut Line</h4>
          <svg width="100%" height="450" viewBox="0 0 520 450" className="bg-slate-50 rounded-lg">
            <rect x="0" y="0" width="520" height="450" fill="#f8fafc" />

            {[0, 1, 2, 3, 4, 5].map((val) => (
              <g key={val}>
                <line x1="40" y1={380 - val * 76} x2="500" y2={380 - val * 76} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
                <text x="30" y={380 - val * 76 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
              </g>
            ))}

            <line x1="40" y1="380" x2="500" y2="380" stroke="#475569" strokeWidth="2" />
            <line x1="40" y1="80" x2="40" y2="380" stroke="#475569" strokeWidth="2" />

            {['f', 'l', 'i', 'd', 'g', 'a', 'c', 'b', 'h', 'e', 'j', 'k'].map((id, i) => (
              <text key={id} x={i * 40 + 50} y="400" textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
                {id}
              </text>
            ))}

            {getDendrogramPaths().map((path, i) => (
              <path
                key={`path-${i}`}
                d={path.d}
                fill="none"
                stroke={path.color}
                strokeWidth="2.5"
                opacity="0.8"
              />
            ))}

            <motion.line
              x1="40"
              y1={380 - cutHeight * 76}
              x2="500"
              y2={380 - cutHeight * 76}
              stroke="#ef4444"
              strokeWidth="3"
              strokeDasharray="8,4"
              animate={{ y1: 380 - cutHeight * 76, y2: 380 - cutHeight * 76 }}
              transition={{ duration: 0.3 }}
            />
            
            <motion.text
              x="510"
              y={380 - cutHeight * 76 + 4}
              className="text-sm fill-red-600 font-bold"
              animate={{ y: 380 - cutHeight * 76 + 4 }}
              transition={{ duration: 0.3 }}
            >
              Cut
            </motion.text>

            <text x="260" y="30" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
              Linkage Distance
            </text>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">Reordered Distance Matrix</h4>
          <div className="bg-slate-50 rounded-lg p-2">
            <svg width="100%" height="400" viewBox="0 0 360 400">
              <g>
                {reorderedIndices.map((i, row) => 
                  reorderedIndices.map((j, col) => {
                    const dist = distanceMatrix[i][j];
                    const intensity = Math.min(255, Math.floor(dist * 25));
                    const isSameCluster = getClusterColor(dataPoints[i].id) === getClusterColor(dataPoints[j].id);
                    return (
                      <rect
                        key={`${row}-${col}`}
                        x={col * 30}
                        y={row * 30}
                        width="29"
                        height="29"
                        fill={i === j ? '#f1f5f9' : `rgb(${255 - intensity}, ${255 - intensity * 0.5}, ${255})`}
                        stroke={isSameCluster && i !== j ? '#ef4444' : '#e2e8f0'}
                        strokeWidth={isSameCluster && i !== j ? '2' : '1'}
                      />
                    );
                  })
                )}
                
                {reorderedIndices.map((i, idx) => (
                  <text
                    key={`label-${idx}`}
                    x={idx * 30 + 15}
                    y={370}
                    textAnchor="middle"
                    className="text-xs fill-slate-700 font-semibold"
                  >
                    {dataPoints[i].id}
                  </text>
                ))}
              </g>
            </svg>
            <div className="mt-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-red-600"></div>
                <span>Same cluster pairs highlighted</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border-l-4 border-blue-500">
          <div className="font-semibold text-blue-900 mb-2">🔪 Cutting the Dendrogram</div>
          <div className="text-sm text-blue-800">
            A horizontal cut through the dendrogram at height h creates clusters. 
            Points connected below the cut line belong to the same cluster. 
            Lower cut = more clusters (fine detail). Higher cut = fewer clusters (coarse structure).
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <div className="font-semibold text-purple-900 mb-2">📊 Matrix Reorganization</div>
          <div className="text-sm text-purple-800">
            The dendrogram reorders data points to group similar ones together. 
            The reorganized distance matrix reveals block structure - same-cluster pairs form low-distance blocks (darker blue regions with red borders).
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>🎛️ Interactive Exploration:</strong>
          Hierarchical clustering doesn't require specifying K beforehand. 
          Instead, you build a complete hierarchy and then choose where to "cut" based on your needs. 
          Try different cut heights: low values preserve fine structure (many small clusters), 
          high values capture only major groups (few large clusters). 
          The dendrogram visually shows the hierarchical relationships at all scales simultaneously.
        </p>
      </div>
    </div>
  );
};

export default HierarchicalClusteringInteractive;
