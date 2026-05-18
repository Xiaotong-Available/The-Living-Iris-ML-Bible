'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Point {
  x: number;
  y: number;
  cluster: number;
}

type Algorithm = 'kmeans' | 'gmm' | 'hierarchical' | 'dbscan';
type ShapeType = 'moons' | 'circles' | 'blobs' | 'aniso';

const ClusterShapeComparison: React.FC = () => {
  const [algorithm, setAlgorithm] = useState<Algorithm>('dbscan');
  const [shapeType, setShapeType] = useState<ShapeType>('moons');

  const generateMoons = (): Point[] => {
    const points: Point[] = [];
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI;
      points.push({
        x: 3 + 2 * Math.cos(angle) + (Math.random() - 0.5) * 0.3,
        y: 4 + 2 * Math.sin(angle) + (Math.random() - 0.5) * 0.3,
        cluster: -1
      });
    }
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI;
      points.push({
        x: 5 - 2 * Math.cos(angle) + (Math.random() - 0.5) * 0.3,
        y: 2 - 2 * Math.sin(angle) + (Math.random() - 0.5) * 0.3,
        cluster: -1
      });
    }
    return points;
  };

  const generateCircles = (): Point[] => {
    const points: Point[] = [];
    for (let i = 0; i < 30; i++) {
      const angle = (i / 30) * Math.PI * 2;
      points.push({
        x: 4 + 1.5 * Math.cos(angle) + (Math.random() - 0.5) * 0.2,
        y: 4 + 1.5 * Math.sin(angle) + (Math.random() - 0.5) * 0.2,
        cluster: -1
      });
    }
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      points.push({
        x: 4 + 3.5 * Math.cos(angle) + (Math.random() - 0.5) * 0.2,
        y: 4 + 3.5 * Math.sin(angle) + (Math.random() - 0.5) * 0.2,
        cluster: -1
      });
    }
    return points;
  };

  const generateBlobs = (): Point[] => {
    const points: Point[] = [];
    const centers = [[2, 2], [6, 6], [2, 6], [6, 2]];
    centers.forEach(() => {
      for (let i = 0; i < 15; i++) {
        const center = centers[Math.floor(Math.random() * centers.length)];
        points.push({
          x: center[0] + (Math.random() - 0.5) * 1.5,
          y: center[1] + (Math.random() - 0.5) * 1.5,
          cluster: -1
        });
      }
    });
    return points;
  };

  const generateAniso = (): Point[] => {
    const points: Point[] = [];
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * 3;
      const y = x * 0.8 + (Math.random() - 0.5) * 0.5;
      points.push({ x: x + 1, y: y + 2, cluster: -1 });
    }
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * 3;
      const y = -x * 0.8 + (Math.random() - 0.5) * 0.5;
      points.push({ x: x + 4, y: y + 6, cluster: -1 });
    }
    return points;
  };

  const generateData = (type: ShapeType): Point[] => {
    switch (type) {
      case 'moons': return generateMoons();
      case 'circles': return generateCircles();
      case 'blobs': return generateBlobs();
      case 'aniso': return generateAniso();
    }
  };

  const clusterKMeans = (points: Point[], k: number): Point[] => {
    const result = points.map(p => ({ ...p }));
    const centroids: [number, number][] = [];
    
    for (let i = 0; i < k; i++) {
      const p = result[Math.floor(Math.random() * result.length)];
      centroids.push([p.x, p.y]);
    }

    for (let iter = 0; iter < 20; iter++) {
      result.forEach(p => {
        let minDist = Infinity;
        let bestCluster = 0;
        centroids.forEach((c, idx) => {
          const dist = Math.sqrt((p.x - c[0]) ** 2 + (p.y - c[1]) ** 2);
          if (dist < minDist) {
            minDist = dist;
            bestCluster = idx;
          }
        });
        p.cluster = bestCluster;
      });

      centroids.forEach((c, idx) => {
        const clusterPoints = result.filter(p => p.cluster === idx);
        if (clusterPoints.length > 0) {
          c[0] = clusterPoints.reduce((sum, p) => sum + p.x, 0) / clusterPoints.length;
          c[1] = clusterPoints.reduce((sum, p) => sum + p.y, 0) / clusterPoints.length;
        }
      });
    }

    return result;
  };

  const clusterDBSCAN = (points: Point[], eps: number, minPts: number): Point[] => {
    const result = points.map(p => ({ ...p, cluster: -1 }));
    let clusterId = 0;

    const getNeighbors = (point: Point): number[] => {
      return result
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => {
          const dist = Math.sqrt((p.x - point.x) ** 2 + (p.y - point.y) ** 2);
          return dist <= eps && (p.x !== point.x || p.y !== point.y);
        })
        .map(({ idx }) => idx);
    };

    result.forEach((point, idx) => {
      if (point.cluster !== -1) return;
      const neighbors = getNeighbors(point);
      if (neighbors.length < minPts - 1) return;

      point.cluster = clusterId;
      const seeds = [...neighbors];
      let i = 0;

      while (i < seeds.length) {
        const nIdx = seeds[i];
        const neighbor = result[nIdx];
        if (neighbor.cluster === -1) {
          neighbor.cluster = clusterId;
          const nNeighbors = getNeighbors(neighbor);
          if (nNeighbors.length >= minPts - 1) {
            nNeighbors.forEach(nnIdx => {
              if (!seeds.includes(nnIdx)) seeds.push(nnIdx);
            });
          }
        }
        i++;
      }
      clusterId++;
    });

    return result;
  };

  const clusterHierarchical = (points: Point[], k: number): Point[] => {
    const result = points.map(p => ({ ...p }));
    const clusters: number[][] = result.map((_, idx) => [idx]);

    while (clusters.length > k) {
      let minDist = Infinity;
      let mergeI = 0, mergeJ = 1;

      for (let i = 0; i < clusters.length; i++) {
        for (let j = i + 1; j < clusters.length; j++) {
          let dist = Infinity;
          clusters[i].forEach(pi => {
            clusters[j].forEach(pj => {
              const d = Math.sqrt(
                (result[pi].x - result[pj].x) ** 2 + 
                (result[pi].y - result[pj].y) ** 2
              );
              dist = Math.min(dist, d);
            });
          });
          if (dist < minDist) {
            minDist = dist;
            mergeI = i;
            mergeJ = j;
          }
        }
      }

      clusters[mergeI] = [...clusters[mergeI], ...clusters[mergeJ]];
      clusters.splice(mergeJ, 1);
    }

    clusters.forEach((cluster, clusterIdx) => {
      cluster.forEach(pointIdx => {
        result[pointIdx].cluster = clusterIdx;
      });
    });

    return result;
  };

  const rawPoints = generateData(shapeType);
  
  let clusteredPoints: Point[] = [];
  if (algorithm === 'kmeans') {
    clusteredPoints = clusterKMeans(rawPoints, 2);
  } else if (algorithm === 'gmm') {
    clusteredPoints = clusterKMeans(rawPoints, 2);
  } else if (algorithm === 'hierarchical') {
    clusteredPoints = clusterHierarchical(rawPoints, 2);
  } else {
    const eps = shapeType === 'moons' ? 0.5 : shapeType === 'circles' ? 0.4 : shapeType === 'aniso' ? 0.6 : 0.7;
    clusteredPoints = clusterDBSCAN(rawPoints, eps, 3);
  }

  const getPointColor = (point: Point): string => {
    if (point.cluster === -1) return '#94a3b8';
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6'];
    return colors[point.cluster % colors.length];
  };

  const algorithms: { value: Algorithm; label: string; icon: string }[] = [
    { value: 'kmeans', label: 'K-Means', icon: '⭕' },
    { value: 'gmm', label: 'GMM', icon: '🎯' },
    { value: 'hierarchical', label: '层次聚类', icon: '🌳' },
    { value: 'dbscan', label: 'DBSCAN', icon: '🔍' }
  ];

  const shapes: { value: ShapeType; label: string; desc: string }[] = [
    { value: 'moons', label: '月牙形', desc: '非凸形状' },
    { value: 'circles', label: '同心圆', desc: '嵌套环形' },
    { value: 'blobs', label: '球形簇', desc: '凸形簇' },
    { value: 'aniso', label: '各向异性', desc: '细长簇' }
  ];

  const getAlgorithmPerformance = (algo: Algorithm, shape: ShapeType): { score: number; comment: string } => {
    const performances: Record<Algorithm, Record<ShapeType, { score: number; comment: string }>> = {
      kmeans: {
        moons: { score: 1, comment: '失败：无法识别非凸形状' },
        circles: { score: 1, comment: '失败：假设球形簇' },
        blobs: { score: 5, comment: '优秀：适合球形簇' },
        aniso: { score: 2, comment: '较差：细长簇被错误分割' }
      },
      gmm: {
        moons: { score: 1, comment: '失败：假设椭圆形簇' },
        circles: { score: 2, comment: '较差：难以捕捉环形结构' },
        blobs: { score: 5, comment: '优秀：适合凸形簇' },
        aniso: { score: 3, comment: '一般：可以识别椭圆形' }
      },
      hierarchical: {
        moons: { score: 2, comment: '较差：单连接效果一般' },
        circles: { score: 2, comment: '较差：难以分离嵌套结构' },
        blobs: { score: 4, comment: '良好：适合多种形状' },
        aniso: { score: 3, comment: '一般：取决于连接方法' }
      },
      dbscan: {
        moons: { score: 5, comment: '优秀：完美识别非凸形状' },
        circles: { score: 5, comment: '优秀：基于密度分离环形' },
        blobs: { score: 5, comment: '优秀：轻松处理球形簇' },
        aniso: { score: 4, comment: '良好：可以识别细长簇' }
      }
    };
    return performances[algo][shape];
  };

  const performance = getAlgorithmPerformance(algorithm, shapeType);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎨</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">聚类算法形状对比</h3>
            <p className="text-slate-500">比较不同算法处理各种簇形状的能力</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-4 mb-6">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold text-slate-800">
                {algorithms.find(a => a.value === algorithm)?.label} - {shapes.find(s => s.value === shapeType)?.label}
              </h4>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span key={star} className={star <= performance.score ? 'text-yellow-500' : 'text-slate-300'}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-slate-600">
                  {performance.score}/5
                </span>
              </div>
            </div>

            <svg width="100%" height="450" viewBox="0 0 500 500" className="bg-slate-50 rounded-lg">
              <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

              {[0, 2, 4, 6, 8].map((val) => (
                <g key={val}>
                  <line x1="50" y1={450 - val * 50} x2="450" y2={450 - val * 50} stroke="#e2e8f0" strokeWidth="1" />
                  <line x1={50 + val * 50} y1="50" x2={50 + val * 50} y2="450" stroke="#e2e8f0" strokeWidth="1" />
                </g>
              ))}

              <line x1="50" y1="450" x2="450" y2="450" stroke="#475569" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="450" stroke="#475569" strokeWidth="2" />

              {clusteredPoints.map((point, idx) => {
                const color = getPointColor(point);
                return (
                  <motion.circle
                    key={idx}
                    cx={50 + point.x * 50}
                    cy={450 - point.y * 50}
                    r="6"
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.005 }}
                  />
                );
              })}
            </svg>

            <div className={`mt-4 p-3 rounded-lg ${
              performance.score >= 4 ? 'bg-green-50 border-l-4 border-green-500' :
              performance.score >= 3 ? 'bg-blue-50 border-l-4 border-blue-500' :
              performance.score >= 2 ? 'bg-yellow-50 border-l-4 border-yellow-500' :
              'bg-red-50 border-l-4 border-red-500'
            }`}>
              <div className="text-sm font-semibold mb-1">
                {performance.score >= 4 ? '✅ 表现优秀' :
                 performance.score >= 3 ? '👍 表现良好' :
                 performance.score >= 2 ? '⚠️ 表现一般' :
                 '❌ 表现较差'}
              </div>
              <div className="text-sm text-slate-700">
                {performance.comment}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
            <h4 className="text-sm font-bold text-purple-900 mb-3">选择算法</h4>
            <div className="space-y-2">
              {algorithms.map(({ value, label, icon }) => (
                <button
                  key={value}
                  onClick={() => setAlgorithm(value)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                    algorithm === value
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

          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <h4 className="text-sm font-bold text-slate-800 mb-3">选择数据形状</h4>
            <div className="space-y-2">
              {shapes.map(({ value, label, desc }) => (
                <button
                  key={value}
                  onClick={() => setShapeType(value)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                    shapeType === value
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <div className="text-sm font-semibold">{label}</div>
                  <div className="text-xs opacity-80">{desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h5 className="text-sm font-semibold text-blue-900 mb-2">⭕ K-Means特点</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 假设球形簇</div>
            <div>• 基于距离到质心</div>
            <div>• 对非凸形状失效</div>
            <div>• 适合：凸形、均匀分布</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">🎯 GMM特点</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 假设椭圆形簇</div>
            <div>• 基于高斯分布</div>
            <div>• 灵活于K-Means</div>
            <div>• 适合：椭圆形、凸形</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border-l-4 border-amber-500">
          <h5 className="text-sm font-semibold text-amber-900 mb-2">🌳 层次聚类特点</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 取决于连接方法</div>
            <div>• 单连接可识别链状</div>
            <div>• 无形状假设</div>
            <div>• 适合：多种形状*</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">🔍 DBSCAN特点</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 基于密度定义</div>
            <div>• 任意形状簇</div>
            <div>• 自动识别噪声</div>
            <div>• 适合：所有复杂形状</div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
        <p className="text-sm text-purple-900">
          <strong>🎨 形状适应性对比：</strong>
          K-Means和GMM假设特定的簇形状（球形/椭圆形），<strong className="text-red-700">在非凸形状上失效</strong>。
          层次聚类的表现取决于连接方法。
          <strong className="text-green-700">DBSCAN基于密度</strong>，不对簇形状做任何假设，
          因此可以发现<strong>任意形状的簇</strong>（月牙形、环形、S形等），
          是处理复杂几何结构的最佳选择。
        </p>
      </div>
    </div>
  );
};

export default ClusterShapeComparison;
