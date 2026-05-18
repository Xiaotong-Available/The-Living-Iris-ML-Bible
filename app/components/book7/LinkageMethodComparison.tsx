'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type LinkageMethod = 'single' | 'complete' | 'centroid' | 'average' | 'ward';

interface ClusterPoints {
  Cj: Array<{ x: number; y: number; id: string }>;
  Ck: Array<{ x: number; y: number; id: string }>;
}

const LinkageMethodComparison: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<LinkageMethod>('single');
  const [showFormula, setShowFormula] = useState(true);

  const clusterData: ClusterPoints = {
    Cj: [
      { x: 2, y: 3, id: 'p1' },
      { x: 3, y: 4, id: 'p2' },
      { x: 2.5, y: 2.5, id: 'p3' }
    ],
    Ck: [
      { x: 6, y: 5, id: 'q1' },
      { x: 7, y: 6, id: 'q2' },
      { x: 6.5, y: 4.5, id: 'q3' }
    ]
  };

  const getCentroid = (points: Array<{ x: number; y: number }>) => {
    const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
    return { x: sum.x / points.length, y: sum.y / points.length };
  };

  const getDistance = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
    return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
  };

  const getLinkageDistance = () => {
    const { Cj, Ck } = clusterData;
    
    switch (selectedMethod) {
      case 'single': {
        let minDist = Infinity;
        let minPair = { i: 0, j: 0 };
        Cj.forEach((p1, i) => {
          Ck.forEach((p2, j) => {
            const d = getDistance(p1, p2);
            if (d < minDist) {
              minDist = d;
              minPair = { i, j };
            }
          });
        });
        return { distance: minDist, pairs: [minPair], type: 'min' };
      }
      
      case 'complete': {
        let maxDist = -Infinity;
        let maxPair = { i: 0, j: 0 };
        Cj.forEach((p1, i) => {
          Ck.forEach((p2, j) => {
            const d = getDistance(p1, p2);
            if (d > maxDist) {
              maxDist = d;
              maxPair = { i, j };
            }
          });
        });
        return { distance: maxDist, pairs: [maxPair], type: 'max' };
      }
      
      case 'centroid': {
        const centroidJ = getCentroid(Cj);
        const centroidK = getCentroid(Ck);
        const dist = getDistance(centroidJ, centroidK);
        return { distance: dist, pairs: [], type: 'centroid', centroids: { j: centroidJ, k: centroidK } };
      }
      
      case 'average': {
        let sumDist = 0;
        const allPairs: Array<{ i: number; j: number }> = [];
        Cj.forEach((p1, i) => {
          Ck.forEach((p2, j) => {
            sumDist += getDistance(p1, p2);
            allPairs.push({ i, j });
          });
        });
        const avgDist = sumDist / (Cj.length * Ck.length);
        return { distance: avgDist, pairs: allPairs, type: 'average' };
      }
      
      case 'ward': {
        const centroidJ = getCentroid(Cj);
        const centroidK = getCentroid(Ck);
        const sseJ = Cj.reduce((sum, p) => sum + Math.pow(getDistance(p, centroidJ), 2), 0);
        const sseK = Ck.reduce((sum, p) => sum + Math.pow(getDistance(p, centroidK), 2), 0);
        
        const allPoints = [...Cj, ...Ck];
        const centroidMerged = getCentroid(allPoints);
        const sseMerged = allPoints.reduce((sum, p) => sum + Math.pow(getDistance(p, centroidMerged), 2), 0);
        
        const wardDist = sseMerged - (sseJ + sseK);
        return { distance: wardDist, pairs: [], type: 'ward', centroids: { j: centroidJ, k: centroidK, merged: centroidMerged } };
      }
      
      default:
        return { distance: 0, pairs: [], type: 'single' };
    }
  };

  const linkageInfo = getLinkageDistance();

  const getMethodInfo = (method: LinkageMethod) => {
    const info = {
      single: {
        name: 'Single Linkage (Nearest Neighbor)',
        formula: 'd(Cⱼ, Cₖ) = min dist(x, z) for x∈Cⱼ, z∈Cₖ',
        description: 'Distance between two clusters is the minimum distance between any two points from the two clusters.',
        pros: 'Can handle non-elliptical clusters',
        cons: 'Sensitive to noise and outliers; tends to create unbalanced dendrograms',
        color: 'blue'
      },
      complete: {
        name: 'Complete Linkage (Farthest Neighbor)',
        formula: 'd(Cⱼ, Cₖ) = max dist(x, z) for x∈Cⱼ, z∈Cₖ',
        description: 'Distance between two clusters is the maximum distance between any two points from the two clusters.',
        pros: 'Less sensitive to outliers than single linkage',
        cons: 'Tends to break large clusters; biased toward globular clusters',
        color: 'green'
      },
      centroid: {
        name: 'Centroid Linkage',
        formula: 'd(Cⱼ, Cₖ) = dist(μⱼ, μₖ)',
        description: 'Distance between two clusters is the distance between their centroids (mean points).',
        pros: 'Intuitive and easy to understand',
        cons: 'May produce inversions in dendrogram (not monotonic)',
        color: 'purple'
      },
      average: {
        name: 'Average Linkage (UPGMA)',
        formula: 'd(Cⱼ, Cₖ) = mean of all pairwise distances',
        description: 'Distance between two clusters is the average of all pairwise distances between points in the two clusters.',
        pros: 'Balanced approach; less sensitive to outliers',
        cons: 'Computationally expensive for large datasets',
        color: 'amber'
      },
      ward: {
        name: "Ward's Method",
        formula: 'd(Cⱼ, Cₖ) = SST(Cⱼ∪Cₖ) - [SST(Cⱼ) + SST(Cₖ)]',
        description: 'Merge clusters to minimize increase in total within-cluster variance (SSE). Measures the "cost" of merging.',
        pros: 'Tends to create balanced, compact clusters; default in sklearn',
        cons: 'Biased toward globular clusters; assumes Euclidean distance',
        color: 'rose'
      }
    };
    return info[method];
  };

  const currentInfo = getMethodInfo(selectedMethod);
  const colorMap = {
    blue: { bg: 'from-blue-50 to-cyan-50', border: 'border-blue-300', text: 'text-blue-900', badge: 'bg-blue-600' },
    green: { bg: 'from-green-50 to-emerald-50', border: 'border-green-300', text: 'text-green-900', badge: 'bg-green-600' },
    purple: { bg: 'from-purple-50 to-violet-50', border: 'border-purple-300', text: 'text-purple-900', badge: 'bg-purple-600' },
    amber: { bg: 'from-amber-50 to-orange-50', border: 'border-amber-300', text: 'text-amber-900', badge: 'bg-amber-600' },
    rose: { bg: 'from-rose-50 to-pink-50', border: 'border-rose-300', text: 'text-rose-900', badge: 'bg-rose-600' }
  };
  const colors = colorMap[currentInfo.color];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📏</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Linkage Method Comparison</h3>
            <p className="text-slate-500">Different ways to measure distance between clusters</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-slate-50 to-zinc-50 rounded-xl p-6 border-2 border-slate-200">
        <h4 className="text-lg font-semibold text-slate-800 mb-4">Select Linkage Method:</h4>
        <div className="grid md:grid-cols-5 gap-3">
          {(['single', 'complete', 'centroid', 'average', 'ward'] as LinkageMethod[]).map((method) => {
            const info = getMethodInfo(method);
            return (
              <button
                key={method}
                onClick={() => setSelectedMethod(method)}
                className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                  selectedMethod === method
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-indigo-300'
                }`}
              >
                {method.charAt(0).toUpperCase() + method.slice(1)}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className={`text-lg font-bold ${colors.text}`}>
            Linkage Distance: {linkageInfo.distance.toFixed(3)}
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showFormula}
              onChange={(e) => setShowFormula(e.target.checked)}
              className="w-4 h-4"
            />
            Show Formula
          </label>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">Visual Explanation</h4>
          <svg width="100%" height="500" viewBox="0 0 600 500" className="bg-slate-50 rounded-lg">
            <rect x="0" y="0" width="600" height="500" fill="#f8fafc" />

            {[0, 2, 4, 6, 8, 10].map((val) => (
              <g key={val}>
                <line x1="40" y1={460 - val * 42} x2="560" y2={460 - val * 42} stroke="#e2e8f0" strokeWidth="1" />
                <line x1={40 + val * 52} y1="40" x2={40 + val * 52} y2="460" stroke="#e2e8f0" strokeWidth="1" />
                <text x="30" y={460 - val * 42 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
                <text x={40 + val * 52} y="480" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
              </g>
            ))}

            <line x1="40" y1="460" x2="560" y2="460" stroke="#475569" strokeWidth="2" />
            <line x1="40" y1="40" x2="40" y2="460" stroke="#475569" strokeWidth="2" />

            <ellipse
              cx={40 + 2.5 * 52}
              cy={460 - 3.17 * 42}
              rx="65"
              ry="65"
              fill="#3b82f6"
              opacity="0.1"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="6,3"
            />
            <text x={40 + 2.5 * 52} y={460 - 3.17 * 42 - 75} textAnchor="middle" className="text-sm fill-blue-700 font-bold">
              Cluster Cⱼ
            </text>

            <ellipse
              cx={40 + 6.5 * 52}
              cy={460 - 5.17 * 42}
              rx="65"
              ry="65"
              fill="#10b981"
              opacity="0.1"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="6,3"
            />
            <text x={40 + 6.5 * 52} y={460 - 5.17 * 42 - 75} textAnchor="middle" className="text-sm fill-green-700 font-bold">
              Cluster Cₖ
            </text>

            {(linkageInfo.type === 'single' || linkageInfo.type === 'complete') && linkageInfo.pairs.map((pair, idx) => (
              <motion.line
                key={idx}
                x1={40 + clusterData.Cj[pair.i].x * 52}
                y1={460 - clusterData.Cj[pair.i].y * 42}
                x2={40 + clusterData.Ck[pair.j].x * 52}
                y2={460 - clusterData.Ck[pair.j].y * 42}
                stroke={linkageInfo.type === 'single' ? '#ef4444' : '#f97316'}
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8 }}
              />
            ))}

            {linkageInfo.type === 'average' && linkageInfo.pairs.slice(0, 6).map((pair, idx) => (
              <motion.line
                key={idx}
                x1={40 + clusterData.Cj[pair.i].x * 52}
                y1={460 - clusterData.Cj[pair.i].y * 42}
                x2={40 + clusterData.Ck[pair.j].x * 52}
                y2={460 - clusterData.Ck[pair.j].y * 42}
                stroke="#f59e0b"
                strokeWidth="1.5"
                opacity="0.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
              />
            ))}

            {linkageInfo.type === 'centroid' && linkageInfo.centroids && (
              <>
                <motion.circle
                  cx={40 + linkageInfo.centroids.j.x * 52}
                  cy={460 - linkageInfo.centroids.j.y * 42}
                  r="8"
                  fill="#3b82f6"
                  stroke="white"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                />
                <motion.circle
                  cx={40 + linkageInfo.centroids.k.x * 52}
                  cy={460 - linkageInfo.centroids.k.y * 42}
                  r="8"
                  fill="#10b981"
                  stroke="white"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                />
                <motion.line
                  x1={40 + linkageInfo.centroids.j.x * 52}
                  y1={460 - linkageInfo.centroids.j.y * 42}
                  x2={40 + linkageInfo.centroids.k.x * 52}
                  y2={460 - linkageInfo.centroids.k.y * 42}
                  stroke="#8b5cf6"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
              </>
            )}

            {linkageInfo.type === 'ward' && linkageInfo.centroids && linkageInfo.centroids.merged && (
              <>
                <motion.circle
                  cx={40 + linkageInfo.centroids.j.x * 52}
                  cy={460 - linkageInfo.centroids.j.y * 42}
                  r="6"
                  fill="#3b82f6"
                  stroke="white"
                  strokeWidth="2"
                />
                <motion.circle
                  cx={40 + linkageInfo.centroids.k.x * 52}
                  cy={460 - linkageInfo.centroids.k.y * 42}
                  r="6"
                  fill="#10b981"
                  stroke="white"
                  strokeWidth="2"
                />
                <motion.circle
                  cx={40 + linkageInfo.centroids.merged.x * 52}
                  cy={460 - linkageInfo.centroids.merged.y * 42}
                  r="8"
                  fill="#8b5cf6"
                  stroke="white"
                  strokeWidth="3"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  transition={{ duration: 0.8 }}
                />
              </>
            )}

            {clusterData.Cj.map((point, i) => (
              <motion.circle
                key={`cj-${i}`}
                cx={40 + point.x * 52}
                cy={460 - point.y * 42}
                r="6"
                fill="#3b82f6"
                stroke="white"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
              />
            ))}

            {clusterData.Ck.map((point, i) => (
              <motion.circle
                key={`ck-${i}`}
                cx={40 + point.x * 52}
                cy={460 - point.y * 42}
                r="6"
                fill="#10b981"
                stroke="white"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 + 0.3 }}
              />
            ))}

            <text x="300" y="495" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">x₁</text>
            <text x="15" y="250" textAnchor="middle" transform="rotate(-90 15 250)" className="text-sm fill-slate-700 font-semibold">x₂</text>
          </svg>
        </div>

        <div className="space-y-4">
          <motion.div
            key={selectedMethod}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-gradient-to-r ${colors.bg} rounded-xl p-6 border-2 ${colors.border}`}
          >
            <div className={`px-4 py-2 ${colors.badge} text-white rounded-lg font-bold mb-4 inline-block`}>
              {selectedMethod.toUpperCase()}
            </div>
            <h4 className={`text-lg font-semibold ${colors.text} mb-3`}>
              {currentInfo.name}
            </h4>
            <p className="text-sm text-slate-700 mb-4">
              {currentInfo.description}
            </p>

            {showFormula && (
              <div className="bg-white rounded-lg p-4 mb-4">
                <div className="text-xs font-semibold text-slate-600 mb-2">Formula:</div>
                <div className="text-sm font-mono bg-slate-50 p-3 rounded">
                  {currentInfo.formula}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="text-xs font-semibold text-green-900 mb-1">✓ Pros</div>
                <div className="text-xs text-green-800">{currentInfo.pros}</div>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <div className="text-xs font-semibold text-red-900 mb-1">✗ Cons</div>
                <div className="text-xs text-red-800">{currentInfo.cons}</div>
              </div>
            </div>
          </motion.div>

          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <h5 className="text-sm font-semibold text-slate-800 mb-3">Visual Key:</h5>
            <div className="space-y-2 text-xs text-slate-700">
              {selectedMethod === 'single' && (
                <div>🔴 <strong>Red line:</strong> Nearest neighbor pair (minimum distance)</div>
              )}
              {selectedMethod === 'complete' && (
                <div>🟠 <strong>Orange line:</strong> Farthest neighbor pair (maximum distance)</div>
              )}
              {selectedMethod === 'centroid' && (
                <>
                  <div>🔵 <strong>Blue dot:</strong> Centroid of Cⱼ</div>
                  <div>🟢 <strong>Green dot:</strong> Centroid of Cₖ</div>
                  <div>🟣 <strong>Purple line:</strong> Distance between centroids</div>
                </>
              )}
              {selectedMethod === 'average' && (
                <div>🟡 <strong>Yellow lines:</strong> Sample of all pairwise distances (showing 6/{clusterData.Cj.length * clusterData.Ck.length})</div>
              )}
              {selectedMethod === 'ward' && (
                <>
                  <div>🔵/🟢 <strong>Small dots:</strong> Original centroids</div>
                  <div>🟣 <strong>Large dot:</strong> Merged centroid</div>
                  <div>📊 Ward distance = increase in SSE after merging</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>📏 Choosing Linkage Method:</strong>
          Different linkage methods produce different clustering results. 
          <strong>Single linkage</strong> can capture elongated clusters but is sensitive to noise. 
          <strong>Complete linkage</strong> prefers compact clusters. 
          <strong>Average linkage</strong> balances the two extremes. 
          <strong>Ward's method</strong> minimizes within-cluster variance (like K-Means) and is the default in sklearn. 
          <strong>Centroid linkage</strong> is intuitive but may produce non-monotonic dendrograms.
        </p>
      </div>
    </div>
  );
};

export default LinkageMethodComparison;
