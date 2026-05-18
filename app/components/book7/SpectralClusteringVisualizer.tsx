'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Point {
  id: number;
  x: number;
  y: number;
  cluster: number;
  embedding?: [number, number];
}

type Step = 
  | { type: 'init'; description: string }
  | { type: 'similarity'; description: string; edges: Array<[number, number, number]> }
  | { type: 'laplacian'; description: string }
  | { type: 'eigendecomp'; description: string; eigenvalues: number[] }
  | { type: 'embedding'; description: string; embeddings: Array<[number, number]> }
  | { type: 'kmeans'; description: string; clusters: number[] }
  | { type: 'complete'; description: string };

const SpectralClusteringVisualizer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [datasetType, setDatasetType] = useState<'moons' | 'circles' | 'blobs'>('moons');
  const [showEmbedding, setShowEmbedding] = useState(false);

  const generateMoons = (): Point[] => {
    const points: Point[] = [];
    let id = 0;
    for (let i = 0; i < 25; i++) {
      const angle = (i / 25) * Math.PI;
      points.push({
        id: id++,
        x: 3 + 2 * Math.cos(angle) + (Math.random() - 0.5) * 0.3,
        y: 4 + 2 * Math.sin(angle) + (Math.random() - 0.5) * 0.3,
        cluster: -1
      });
    }
    for (let i = 0; i < 25; i++) {
      const angle = (i / 25) * Math.PI;
      points.push({
        id: id++,
        x: 5 - 2 * Math.cos(angle) + (Math.random() - 0.5) * 0.3,
        y: 2 - 2 * Math.sin(angle) + (Math.random() - 0.5) * 0.3,
        cluster: -1
      });
    }
    return points;
  };

  const generateCircles = (): Point[] => {
    const points: Point[] = [];
    let id = 0;
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      points.push({
        id: id++,
        x: 4 + 1.5 * Math.cos(angle) + (Math.random() - 0.5) * 0.2,
        y: 4 + 1.5 * Math.sin(angle) + (Math.random() - 0.5) * 0.2,
        cluster: -1
      });
    }
    for (let i = 0; i < 25; i++) {
      const angle = (i / 25) * Math.PI * 2;
      points.push({
        id: id++,
        x: 4 + 3.5 * Math.cos(angle) + (Math.random() - 0.5) * 0.2,
        y: 4 + 3.5 * Math.sin(angle) + (Math.random() - 0.5) * 0.2,
        cluster: -1
      });
    }
    return points;
  };

  const generateBlobs = (): Point[] => {
    const points: Point[] = [];
    let id = 0;
    const centers = [[2, 2], [6, 6]];
    centers.forEach(center => {
      for (let i = 0; i < 25; i++) {
        points.push({
          id: id++,
          x: center[0] + (Math.random() - 0.5) * 1.5,
          y: center[1] + (Math.random() - 0.5) * 1.5,
          cluster: -1
        });
      }
    });
    return points;
  };

  const [points, setPoints] = useState<Point[]>(generateMoons());

  const computeSimilarity = (p1: Point, p2: Point, sigma: number = 1.0): number => {
    const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
    return Math.exp(-dist * dist / (2 * sigma * sigma));
  };

  const buildSimilarityGraph = (points: Point[], k: number = 5): Array<[number, number, number]> => {
    const edges: Array<[number, number, number]> = [];
    points.forEach((p, i) => {
      const distances = points.map((q, j) => ({
        idx: j,
        dist: Math.sqrt((p.x - q.x) ** 2 + (p.y - q.y) ** 2),
        sim: computeSimilarity(p, q)
      })).filter(d => d.idx !== i).sort((a, b) => a.dist - b.dist);

      for (let j = 0; j < Math.min(k, distances.length); j++) {
        const neighbor = distances[j];
        if (i < neighbor.idx) {
          edges.push([i, neighbor.idx, neighbor.sim]);
        }
      }
    });
    return edges;
  };

  const computeLaplacian = (points: Point[], edges: Array<[number, number, number]>): number[][] => {
    const n = points.length;
    const W: number[][] = Array(n).fill(0).map(() => Array(n).fill(0));
    
    edges.forEach(([i, j, w]) => {
      W[i][j] = w;
      W[j][i] = w;
    });

    const D = W.map(row => row.reduce((sum, val) => sum + val, 0));
    const L: number[][] = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) {
          L[i][j] = 1;
        } else if (D[i] > 0 && D[j] > 0) {
          L[i][j] = -W[i][j] / Math.sqrt(D[i] * D[j]);
        }
      }
    }
    
    return L;
  };

  const powerIteration = (matrix: number[][], numIters: number = 100): { value: number; vector: number[] } => {
    const n = matrix.length;
    let vector = Array(n).fill(0).map(() => Math.random());
    
    for (let iter = 0; iter < numIters; iter++) {
      const newVector = Array(n).fill(0);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          newVector[i] += matrix[i][j] * vector[j];
        }
      }
      const norm = Math.sqrt(newVector.reduce((sum, v) => sum + v * v, 0));
      vector = newVector.map(v => v / norm);
    }
    
    let eigenvalue = 0;
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        sum += matrix[i][j] * vector[j];
      }
      eigenvalue += vector[i] * sum;
    }
    
    return { value: eigenvalue, vector };
  };

  const computeEigenvectors = (L: number[][], k: number = 2): { values: number[]; vectors: number[][] } => {
    const n = L.length;
    const values: number[] = [];
    const vectors: number[][] = [];
    
    let currentMatrix = L.map(row => [...row]);
    
    for (let i = 0; i < k; i++) {
      const { value, vector } = powerIteration(currentMatrix);
      values.push(value);
      vectors.push(vector);
      
      for (let row = 0; row < n; row++) {
        for (let col = 0; col < n; col++) {
          currentMatrix[row][col] -= value * vector[row] * vector[col];
        }
      }
    }
    
    return { values, vectors };
  };

  const kmeansOnEmbedding = (embeddings: Array<[number, number]>, k: number = 2): number[] => {
    const n = embeddings.length;
    const clusters = Array(n).fill(0);
    const centroids: Array<[number, number]> = [];
    
    for (let i = 0; i < k; i++) {
      centroids.push(embeddings[Math.floor(Math.random() * n)]);
    }
    
    for (let iter = 0; iter < 20; iter++) {
      for (let i = 0; i < n; i++) {
        let minDist = Infinity;
        let bestCluster = 0;
        for (let c = 0; c < k; c++) {
          const dist = Math.sqrt(
            (embeddings[i][0] - centroids[c][0]) ** 2 + 
            (embeddings[i][1] - centroids[c][1]) ** 2
          );
          if (dist < minDist) {
            minDist = dist;
            bestCluster = c;
          }
        }
        clusters[i] = bestCluster;
      }
      
      for (let c = 0; c < k; c++) {
        const clusterPoints = embeddings.filter((_, i) => clusters[i] === c);
        if (clusterPoints.length > 0) {
          centroids[c] = [
            clusterPoints.reduce((sum, p) => sum + p[0], 0) / clusterPoints.length,
            clusterPoints.reduce((sum, p) => sum + p[1], 0) / clusterPoints.length
          ];
        }
      }
    }
    
    return clusters;
  };

  const runSpectralClustering = (): Step[] => {
    const steps: Step[] = [];
    
    steps.push({
      type: 'init',
      description: '初始化：数据点在原始空间'
    });
    
    const edges = buildSimilarityGraph(points, 5);
    steps.push({
      type: 'similarity',
      description: '步骤1：构建相似度图（k-NN，k=5）',
      edges
    });
    
    steps.push({
      type: 'laplacian',
      description: '步骤2：计算归一化拉普拉斯矩阵 L = I - D^(-1/2)WD^(-1/2)'
    });
    
    const L = computeLaplacian(points, edges);
    const { values, vectors } = computeEigenvectors(L, 2);
    
    steps.push({
      type: 'eigendecomp',
      description: '步骤3：特征分解，提取前2个最小特征值的特征向量',
      eigenvalues: values
    });
    
    const embeddings: Array<[number, number]> = points.map((_, i) => [
      vectors[0][i],
      vectors[1][i]
    ]);
    
    steps.push({
      type: 'embedding',
      description: '步骤4：构建特征向量空间的嵌入（每个点用2个特征向量坐标表示）',
      embeddings
    });
    
    const clusters = kmeansOnEmbedding(embeddings, 2);
    
    steps.push({
      type: 'kmeans',
      description: '步骤5：在特征向量空间应用K-Means聚类',
      clusters
    });
    
    steps.push({
      type: 'complete',
      description: '完成！谱聚类成功识别非凸簇'
    });
    
    return steps;
  };

  const steps = runSpectralClustering();
  const currentStepData = steps[currentStep];

  const getCurrentPoints = (): Point[] => {
    if (currentStepData.type === 'kmeans' || currentStepData.type === 'complete') {
      return points.map((p, i) => ({
        ...p,
        cluster: currentStepData.type === 'kmeans' ? currentStepData.clusters[i] : 
                 currentStepData.type === 'complete' ? steps[steps.length - 2].type === 'kmeans' ? 
                 (steps[steps.length - 2] as any).clusters[i] : -1 : -1
      }));
    }
    if (currentStepData.type === 'embedding') {
      return points.map((p, i) => ({
        ...p,
        embedding: currentStepData.embeddings[i]
      }));
    }
    return points;
  };

  const currentPoints = getCurrentPoints();

  const getEdges = (): Array<[number, number, number]> => {
    if (currentStepData.type === 'similarity') {
      return currentStepData.edges;
    }
    if (currentStep > 1 && steps[1].type === 'similarity') {
      return steps[1].edges;
    }
    return [];
  };

  const edges = getEdges();

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1500 / speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= steps.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed, steps.length]);

  const reset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setShowEmbedding(false);
  };

  const handleDatasetChange = (type: 'moons' | 'circles' | 'blobs') => {
    setDatasetType(type);
    if (type === 'moons') setPoints(generateMoons());
    else if (type === 'circles') setPoints(generateCircles());
    else setPoints(generateBlobs());
    reset();
  };

  const getPointColor = (point: Point): string => {
    if (point.cluster === -1) return '#94a3b8';
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899'];
    return colors[point.cluster % colors.length];
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">谱聚类算法演示</h3>
            <p className="text-slate-500">观察从相似度图到特征空间的完整变换过程</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-indigo-900">
                步骤：{currentStep + 1} / {steps.length}
              </span>
            </div>
            
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={currentStep >= steps.length - 1}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-500 text-white rounded-lg font-semibold transition-all"
              >
                {isPlaying ? '⏸ 暂停' : '▶ 播放'}
              </button>
              <button
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={currentStep >= steps.length - 1}
                className="px-4 py-3 bg-white hover:bg-indigo-50 disabled:bg-slate-100 text-indigo-600 rounded-lg font-semibold transition-all border-2 border-indigo-300"
              >
                下一步 →
              </button>
              <button
                onClick={reset}
                className="px-4 py-3 bg-white hover:bg-slate-100 text-slate-600 rounded-lg font-semibold transition-all border-2 border-slate-300"
              >
                ↺ 重置
              </button>
            </div>

            <div className="bg-white rounded-lg p-4 min-h-[80px]">
              <div className="text-sm font-semibold text-indigo-900">
                {currentStepData.description}
              </div>
              {currentStepData.type === 'eigendecomp' && (
                <div className="mt-2 text-xs text-slate-600">
                  特征值: {currentStepData.eigenvalues.map(v => v.toFixed(3)).join(', ')}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-slate-700 font-semibold mb-1 block">
                数据集类型
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'moons' as const, label: '月牙形' },
                  { value: 'circles' as const, label: '同心圆' },
                  { value: 'blobs' as const, label: '球形' }
                ].map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => handleDatasetChange(value)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                      datasetType === value
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-slate-700 font-semibold mb-1 block">
                动画速度: {speed}x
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

            {currentStepData.type === 'embedding' && (
              <button
                onClick={() => setShowEmbedding(!showEmbedding)}
                className={`w-full px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  showEmbedding
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-slate-600 border-2 border-slate-300'
                }`}
              >
                {showEmbedding ? '✓ 显示特征空间' : '显示特征空间'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">原始数据空间</h4>
          <svg width="100%" height="400" viewBox="0 0 500 500" className="bg-slate-50 rounded-lg">
            <defs>
              <filter id="glow2">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

            {[0, 2, 4, 6, 8].map((val) => (
              <g key={val}>
                <line x1="50" y1={450 - val * 50} x2="450" y2={450 - val * 50} stroke="#e2e8f0" strokeWidth="1" />
                <line x1={50 + val * 50} y1="50" x2={50 + val * 50} y2="450" stroke="#e2e8f0" strokeWidth="1" />
              </g>
            ))}

            <line x1="50" y1="450" x2="450" y2="450" stroke="#475569" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="450" stroke="#475569" strokeWidth="2" />

            <AnimatePresence>
              {currentStep >= 1 && edges.map(([i, j, w], idx) => {
                const p1 = currentPoints[i];
                const p2 = currentPoints[j];
                return (
                  <motion.line
                    key={`edge-${i}-${j}`}
                    x1={50 + p1.x * 50}
                    y1={450 - p1.y * 50}
                    x2={50 + p2.x * 50}
                    y2={450 - p2.y * 50}
                    stroke="#cbd5e1"
                    strokeWidth={w * 2}
                    opacity={0.3}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.3 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.01 }}
                  />
                );
              })}
            </AnimatePresence>

            {currentPoints.map((point, idx) => {
              const color = getPointColor(point);
              return (
                <motion.circle
                  key={point.id}
                  cx={50 + point.x * 50}
                  cy={450 - point.y * 50}
                  r="6"
                  fill={color}
                  stroke="white"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.02 }}
                />
              );
            })}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">
            {showEmbedding && currentStepData.type === 'embedding' ? '特征向量空间' : '最终聚类结果'}
          </h4>
          <svg width="100%" height="400" viewBox="0 0 500 500" className="bg-slate-50 rounded-lg">
            <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

            {[-2, -1, 0, 1, 2].map((val) => (
              <g key={val}>
                <line x1="50" y1={250 - val * 80} x2="450" y2={250 - val * 80} stroke="#e2e8f0" strokeWidth="1" />
                <line x1={250 + val * 80} y1="50" x2={250 + val * 80} y2="450" stroke="#e2e8f0" strokeWidth="1" />
              </g>
            ))}

            <line x1="50" y1="250" x2="450" y2="250" stroke="#475569" strokeWidth="2" />
            <line x1="250" y1="50" x2="250" y2="450" stroke="#475569" strokeWidth="2" />

            {showEmbedding && currentStepData.type === 'embedding' ? (
              currentPoints.map((point, idx) => {
                if (!point.embedding) return null;
                const [ex, ey] = point.embedding;
                const color = getPointColor(point);
                return (
                  <motion.circle
                    key={point.id}
                    cx={250 + ex * 80}
                    cy={250 - ey * 80}
                    r="6"
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: idx * 0.02 }}
                  />
                );
              })
            ) : (
              currentPoints.map((point, idx) => {
                const color = getPointColor(point);
                return (
                  <motion.circle
                    key={point.id}
                    cx={50 + point.x * 50}
                    cy={450 - point.y * 50}
                    r="6"
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.02 }}
                  />
                );
              })
            )}
          </svg>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-2 text-xs">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`p-2 rounded-lg text-center transition-all ${
              idx === currentStep
                ? 'bg-indigo-600 text-white font-semibold'
                : idx < currentStep
                ? 'bg-indigo-100 text-indigo-700'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {idx === 0 ? '初始' : 
             idx === 1 ? '相似度图' : 
             idx === 2 ? '拉普拉斯' : 
             idx === 3 ? '特征分解' : 
             idx === 4 ? '特征空间' : 
             idx === 5 ? 'K-Means' : '完成'}
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>🎯 算法核心：</strong>
          谱聚类通过<strong className="text-purple-700">图拉普拉斯矩阵的特征向量</strong>将数据嵌入到低维空间。
          在原始空间中<strong className="text-pink-700">非凸、难以分离的簇</strong>
          （如月牙形、同心圆）在特征向量空间中变得<strong className="text-green-700">线性可分</strong>，
          使得简单的K-Means就能成功聚类。这是<strong>从几何到代数的优雅转化</strong>。
        </p>
      </div>
    </div>
  );
};

export default SpectralClusteringVisualizer;
