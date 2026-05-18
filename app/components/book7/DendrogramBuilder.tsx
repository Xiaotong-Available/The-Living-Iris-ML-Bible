'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DataPoint {
  id: string;
  x: number;
  y: number;
  cluster: number;
}

interface MergeStep {
  layer: number;
  distance: number;
  mergedClusters: number[];
  newCluster: number;
  description: string;
}

const DendrogramBuilder: React.FC = () => {
  const [currentLayer, setCurrentLayer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showElements, setShowElements] = useState({
    scatter: true,
    dendrogram: true,
    heatmap: true
  });

  const dataPoints: DataPoint[] = [
    { id: 'a', x: 1, y: 1, cluster: 0 },
    { id: 'b', x: 2, y: 2, cluster: 1 },
    { id: 'c', x: 2, y: 1, cluster: 2 },
    { id: 'd', x: 4, y: 4, cluster: 3 },
    { id: 'e', x: 3, y: 2, cluster: 4 },
    { id: 'f', x: 8, y: 8, cluster: 5 },
    { id: 'g', x: 5, y: 4, cluster: 6 },
    { id: 'h', x: 3, y: 3, cluster: 7 },
    { id: 'i', x: 9, y: 8, cluster: 8 },
    { id: 'j', x: 6, y: 7, cluster: 9 },
    { id: 'k', x: 7, y: 7, cluster: 10 },
    { id: 'l', x: 9, y: 9, cluster: 11 }
  ];

  const mergeSteps: MergeStep[] = [
    { layer: 0, distance: 0, mergedClusters: [], newCluster: -1, description: '初始：12个单独的点作为簇' },
    { layer: 1, distance: 1, mergedClusters: [0, 2], newCluster: 12, description: '合并 a-c (d=1), f-l (d=1), j-k (d=1)' },
    { layer: 2, distance: 1.414, mergedClusters: [1, 7], newCluster: 13, description: '合并 b-h (d=√2), e-k (d=√2), f-i (d=√2)' },
    { layer: 3, distance: 2, mergedClusters: [12, 13], newCluster: 14, description: '合并 (a,c)-(b,h) (d=2)' },
    { layer: 4, distance: 2.236, mergedClusters: [3, 6], newCluster: 15, description: '合并 d-g (d=√5), b-e (d=√5)' },
    { layer: 5, distance: 3.606, mergedClusters: [14, 15], newCluster: 16, description: '合并左侧和中间的簇 (d≈3.61)' }
  ];

  const getCurrentClusters = (layer: number): Map<number, string[]> => {
    const clusters = new Map<number, string[]>();
    
    if (layer === 0) {
      dataPoints.forEach(p => clusters.set(p.cluster, [p.id]));
      return clusters;
    }

    dataPoints.forEach(p => clusters.set(p.cluster, [p.id]));
    
    if (layer >= 1) {
      clusters.set(12, ['a', 'c']);
      clusters.delete(0); clusters.delete(2);
      clusters.set(13, ['f', 'l']);
      clusters.delete(5); clusters.delete(11);
      clusters.set(14, ['j', 'k']);
      clusters.delete(9); clusters.delete(10);
    }
    
    if (layer >= 2) {
      clusters.set(15, ['b', 'h']);
      clusters.delete(1); clusters.delete(7);
      clusters.set(16, ['e', ...(clusters.get(14) || [])]);
      clusters.delete(4); clusters.delete(14);
      clusters.set(17, ['i', ...(clusters.get(13) || [])]);
      clusters.delete(8); clusters.delete(13);
    }
    
    if (layer >= 3) {
      clusters.set(18, [...(clusters.get(12) || []), ...(clusters.get(15) || [])]);
      clusters.delete(12); clusters.delete(15);
    }
    
    if (layer >= 4) {
      clusters.set(19, ['d', 'g']);
      clusters.delete(3); clusters.delete(6);
      clusters.set(20, [...(clusters.get(18) || []), ...(clusters.get(16) || [])]);
      clusters.delete(18); clusters.delete(16);
    }
    
    if (layer >= 5) {
      clusters.set(21, [...(clusters.get(20) || []), ...(clusters.get(19) || [])]);
      clusters.delete(20); clusters.delete(19);
    }

    return clusters;
  };

  const currentClusters = getCurrentClusters(currentLayer);
  const numClusters = currentClusters.size;

  useEffect(() => {
    if (isPlaying && currentLayer < 5) {
      const timer = setTimeout(() => {
        setCurrentLayer(prev => prev + 1);
      }, 1500 / speed);
      return () => clearTimeout(timer);
    } else if (currentLayer >= 5) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentLayer, speed]);

  const getClusterColor = (pointId: string): string => {
    for (const [clusterId, members] of currentClusters) {
      if (members.includes(pointId)) {
        const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];
        return colors[clusterId % colors.length];
      }
    }
    return '#94a3b8';
  };

  const getDendrogramPaths = () => {
    const paths: Array<{ d: string; color: string; layer: number }> = [];
    const positions = new Map<string, number>();
    const order = ['f', 'l', 'i', 'd', 'g', 'a', 'c', 'b', 'h', 'e', 'j', 'k'];
    order.forEach((id, i) => positions.set(id, i));

    if (currentLayer >= 1) {
      const layerColor = '#3b82f6';
      paths.push({ d: `M ${positions.get('a')! * 40 + 50},380 L ${positions.get('a')! * 40 + 50},360 L ${positions.get('c')! * 40 + 50},360 L ${positions.get('c')! * 40 + 50},380`, color: layerColor, layer: 1 });
      paths.push({ d: `M ${positions.get('f')! * 40 + 50},380 L ${positions.get('f')! * 40 + 50},360 L ${positions.get('l')! * 40 + 50},360 L ${positions.get('l')! * 40 + 50},380`, color: layerColor, layer: 1 });
      paths.push({ d: `M ${positions.get('j')! * 40 + 50},380 L ${positions.get('j')! * 40 + 50},360 L ${positions.get('k')! * 40 + 50},360 L ${positions.get('k')! * 40 + 50},380`, color: layerColor, layer: 1 });
    }

    if (currentLayer >= 2) {
      const layerColor = '#10b981';
      const acMid = (positions.get('a')! + positions.get('c')!) / 2 * 40 + 50;
      paths.push({ d: `M ${positions.get('b')! * 40 + 50},380 L ${positions.get('b')! * 40 + 50},340 L ${positions.get('h')! * 40 + 50},340 L ${positions.get('h')! * 40 + 50},380`, color: layerColor, layer: 2 });
      paths.push({ d: `M ${positions.get('e')! * 40 + 50},380 L ${positions.get('e')! * 40 + 50},340 L ${(positions.get('j')! + positions.get('k')!) / 2 * 40 + 50},340 L ${(positions.get('j')! + positions.get('k')!) / 2 * 40 + 50},360`, color: layerColor, layer: 2 });
      paths.push({ d: `M ${positions.get('i')! * 40 + 50},380 L ${positions.get('i')! * 40 + 50},340 L ${(positions.get('f')! + positions.get('l')!) / 2 * 40 + 50},340 L ${(positions.get('f')! + positions.get('l')!) / 2 * 40 + 50},360`, color: layerColor, layer: 2 });
    }

    if (currentLayer >= 3) {
      const layerColor = '#f59e0b';
      const acMid = (positions.get('a')! + positions.get('c')!) / 2 * 40 + 50;
      const bhMid = (positions.get('b')! + positions.get('h')!) / 2 * 40 + 50;
      paths.push({ d: `M ${acMid},360 L ${acMid},320 L ${bhMid},320 L ${bhMid},340`, color: layerColor, layer: 3 });
    }

    if (currentLayer >= 4) {
      const layerColor = '#ef4444';
      paths.push({ d: `M ${positions.get('d')! * 40 + 50},380 L ${positions.get('d')! * 40 + 50},300 L ${positions.get('g')! * 40 + 50},300 L ${positions.get('g')! * 40 + 50},380`, color: layerColor, layer: 4 });
    }

    if (currentLayer >= 5) {
      const layerColor = '#8b5cf6';
      const leftMid = (positions.get('a')! + positions.get('c')! + positions.get('b')! + positions.get('h')!) / 4 * 40 + 50;
      const midMid = (positions.get('d')! + positions.get('g')!) / 2 * 40 + 50;
      paths.push({ d: `M ${leftMid},320 L ${leftMid},260 L ${midMid},260 L ${midMid},300`, color: layerColor, layer: 5 });
    }

    return paths;
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🌳</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">树状图构建：逐步演示</h3>
            <p className="text-slate-500">观察层次聚类如何自底向上构建树</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="grid md:grid-cols-2 gap-6 mb-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-blue-900">
                层级：{currentLayer} / 5
              </span>
              <span className="text-sm px-3 py-1 bg-blue-600 text-white rounded-full">
                {numClusters} 个簇
              </span>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={currentLayer >= 5}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-400 disabled:to-slate-500 text-white rounded-lg font-semibold transition-all"
              >
                {isPlaying ? '⏸ 暂停' : '▶ 播放'}
              </button>
              <button
                onClick={() => setCurrentLayer(Math.min(5, currentLayer + 1))}
                disabled={currentLayer >= 5}
                className="px-4 py-3 bg-white hover:bg-blue-50 disabled:bg-slate-100 text-blue-600 rounded-lg font-semibold transition-all border-2 border-blue-300"
              >
                单步 →
              </button>
              <button
                onClick={() => {
                  setCurrentLayer(0);
                  setIsPlaying(false);
                }}
                className="px-4 py-3 bg-white hover:bg-slate-100 text-slate-600 rounded-lg font-semibold transition-all border-2 border-slate-300"
              >
                ↺ 重置
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              动画速度：{speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4">
          <div className="text-sm font-semibold text-blue-900 mb-2">
            {mergeSteps[currentLayer].description}
          </div>
          {currentLayer > 0 && (
            <div className="text-xs text-blue-700">
              Distance: d = {mergeSteps[currentLayer].distance.toFixed(3)}
            </div>
          )}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {Object.entries(showElements).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setShowElements({...showElements, [key]: !value})}
              className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                value
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 border-2 border-slate-300'
              }`}
            >
              {key === 'scatter' && '📊 Scatter'}
              {key === 'dendrogram' && '🌳 Dendrogram'}
              {key === 'heatmap' && '🔥 Heatmap'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {showElements.scatter && (
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <h4 className="text-sm font-bold text-slate-700 mb-4">Data Points & Clusters</h4>
            <svg width="100%" height="400" viewBox="0 0 440 440" className="bg-slate-50 rounded-lg">
              <rect x="0" y="0" width="440" height="440" fill="#f8fafc" />
              
              {[0, 2, 4, 6, 8, 10].map((val) => (
                <g key={val}>
                  <line x1="40" y1={400 - val * 36} x2="400" y2={400 - val * 36} stroke="#e2e8f0" strokeWidth="1" />
                  <line x1={40 + val * 36} y1="40" x2={40 + val * 36} y2="400" stroke="#e2e8f0" strokeWidth="1" />
                  <text x="30" y={400 - val * 36 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
                  <text x={40 + val * 36} y="420" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
                </g>
              ))}

              <line x1="40" y1="400" x2="400" y2="400" stroke="#475569" strokeWidth="2" />
              <line x1="40" y1="40" x2="40" y2="400" stroke="#475569" strokeWidth="2" />

              {dataPoints.map((point) => {
                const color = getClusterColor(point.id);
                return (
                  <motion.g key={point.id}>
                    <motion.circle
                      cx={40 + point.x * 36}
                      cy={400 - point.y * 36}
                      r="8"
                      fill={color}
                      stroke="white"
                      strokeWidth="2"
                      initial={{ scale: 1 }}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5, delay: currentLayer * 0.1 }}
                    />
                    <text
                      x={40 + point.x * 36}
                      y={400 - point.y * 36 + 4}
                      textAnchor="middle"
                      className="text-xs fill-white font-bold"
                    >
                      {point.id}
                    </text>
                  </motion.g>
                );
              })}

              <text x="220" y="435" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">x₁</text>
              <text x="15" y="220" textAnchor="middle" transform="rotate(-90 15 220)" className="text-sm fill-slate-700 font-semibold">x₂</text>
            </svg>
          </div>
        )}

        {showElements.dendrogram && (
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <h4 className="text-sm font-bold text-slate-700 mb-4">Dendrogram (Tree)</h4>
            <svg width="100%" height="400" viewBox="0 0 520 400" className="bg-slate-50 rounded-lg">
              <rect x="0" y="0" width="520" height="400" fill="#f8fafc" />

              {[0, 1, 2, 3, 4, 5].map((val) => (
                <g key={val}>
                  <line x1="40" y1={380 - val * 60} x2="500" y2={380 - val * 60} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
                  <text x="30" y={380 - val * 60 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
                </g>
              ))}

              <line x1="40" y1="380" x2="500" y2="380" stroke="#475569" strokeWidth="2" />
              <line x1="40" y1="80" x2="40" y2="380" stroke="#475569" strokeWidth="2" />

              {['f', 'l', 'i', 'd', 'g', 'a', 'c', 'b', 'h', 'e', 'j', 'k'].map((id, i) => (
                <text key={id} x={i * 40 + 50} y="395" textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
                  {id}
                </text>
              ))}

              <AnimatePresence>
                {getDendrogramPaths().map((path, i) => (
                  <motion.path
                    key={`path-${i}`}
                    d={path.d}
                    fill="none"
                    stroke={path.color}
                    strokeWidth="3"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                  />
                ))}
              </AnimatePresence>

              <text x="260" y="20" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">Distance</text>
            </svg>
          </div>
        )}

        {showElements.heatmap && (
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <h4 className="text-sm font-bold text-slate-700 mb-4">Distance Matrix Heatmap</h4>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-xs text-slate-600 mb-2">Pairwise Euclidean Distances</div>
              <div className="grid grid-cols-12 gap-0.5">
                {dataPoints.map((p1, i) => 
                  dataPoints.map((p2, j) => {
                    const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
                    const intensity = Math.min(255, Math.floor(dist * 25));
                    return (
                      <div
                        key={`${i}-${j}`}
                        className="w-6 h-6 flex items-center justify-center"
                        style={{ 
                          backgroundColor: i === j ? '#f1f5f9' : `rgb(${255 - intensity}, ${255 - intensity * 0.5}, ${255})`,
                          border: '1px solid #e2e8f0'
                        }}
                        title={`${p1.id}-${p2.id}: ${dist.toFixed(2)}`}
                      />
                    );
                  })
                )}
              </div>
              <div className="mt-2 text-xs text-slate-500">
                Hover over cells to see distances
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <p className="text-sm text-blue-900">
          <strong>🌳 Bottom-Up Agglomerative Clustering:</strong>
          Start with each data point as its own cluster. 
          At each layer, merge the two closest clusters (single linkage: nearest neighbor distance). 
          Continue until all points belong to one cluster. 
          The dendrogram visualizes this hierarchical structure, where vertical position indicates merge distance.
        </p>
      </div>
    </div>
  );
};

export default DendrogramBuilder;
