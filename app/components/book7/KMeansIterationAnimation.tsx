'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
  cluster: number;
  id: number;
}

interface Centroid {
  x: number;
  y: number;
  id: number;
}

const KMeansIterationAnimation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [k, setK] = useState(3);
  const [iteration, setIteration] = useState(0);
  
  const generateIrisLikeData = (): DataPoint[] => {
    const data: DataPoint[] = [];
    let id = 0;
    
    [[5.5, 3.0], [6.5, 3.0], [5.0, 2.5]].forEach(([cx, cy], clusterIdx) => {
      for (let i = 0; i < 50; i++) {
        data.push({
          x: cx + (Math.random() - 0.5) * 1.2,
          y: cy + (Math.random() - 0.5) * 0.8,
          cluster: -1,
          id: id++
        });
      }
    });
    
    return data;
  };

  const [data, setData] = useState<DataPoint[]>(generateIrisLikeData());
  const [centroids, setCentroids] = useState<Centroid[]>([]);
  const [history, setHistory] = useState<{ data: DataPoint[], centroids: Centroid[], sse: number }[]>([]);
  
  const initializeCentroids = () => {
    const shuffled = [...data].sort(() => Math.random() - 0.5);
    const initialCentroids = shuffled.slice(0, k).map((point, i) => ({
      x: point.x,
      y: point.y,
      id: i
    }));
    setCentroids(initialCentroids);
    
    const newHistory = [{
      data: data.map(d => ({ ...d, cluster: -1 })),
      centroids: initialCentroids,
      sse: 0
    }];
    setHistory(newHistory);
    setCurrentStep(0);
    setIteration(0);
  };

  useEffect(() => {
    initializeCentroids();
  }, [k]);

  const calculateDistance = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
  };

  const assignClusters = () => {
    const newData = data.map(point => {
      let minDist = Infinity;
      let closestCluster = 0;
      
      centroids.forEach((centroid, idx) => {
        const dist = calculateDistance(point, centroid);
        if (dist < minDist) {
          minDist = dist;
          closestCluster = idx;
        }
      });
      
      return { ...point, cluster: closestCluster };
    });
    
    setData(newData);
    return newData;
  };

  const updateCentroids = (assignedData: DataPoint[]) => {
    const newCentroids = centroids.map((_, clusterIdx) => {
      const clusterPoints = assignedData.filter(p => p.cluster === clusterIdx);
      if (clusterPoints.length === 0) return centroids[clusterIdx];
      
      const sumX = clusterPoints.reduce((sum, p) => sum + p.x, 0);
      const sumY = clusterPoints.reduce((sum, p) => sum + p.y, 0);
      
      return {
        x: sumX / clusterPoints.length,
        y: sumY / clusterPoints.length,
        id: clusterIdx
      };
    });
    
    setCentroids(newCentroids);
    return newCentroids;
  };

  const calculateSSE = (assignedData: DataPoint[], cents: Centroid[]) => {
    return assignedData.reduce((sum, point) => {
      const centroid = cents[point.cluster];
      if (!centroid) return sum;
      return sum + Math.pow(calculateDistance(point, centroid), 2);
    }, 0);
  };

  const runOneIteration = () => {
    const assignedData = assignClusters();
    const newCentroids = updateCentroids(assignedData);
    const sse = calculateSSE(assignedData, newCentroids);
    
    setHistory(prev => [...prev, {
      data: assignedData,
      centroids: newCentroids,
      sse
    }]);
    setIteration(prev => prev + 1);
    setCurrentStep(prev => prev + 1);
  };

  useEffect(() => {
    if (!isPlaying || currentStep >= 10) {
      if (currentStep >= 10) setIsPlaying(false);
      return;
    }
    
    const timer = setTimeout(() => {
      runOneIteration();
    }, 1500 / speed);
    
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, speed]);

  const handleStepChange = (step: number) => {
    if (step < history.length) {
      setCurrentStep(step);
      setIteration(step);
      setData(history[step].data);
      setCentroids(history[step].centroids);
    }
  };

  const handleReset = () => {
    initializeCentroids();
    setIsPlaying(false);
  };

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  const currentState = history[currentStep] || history[0];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">K-Means迭代过程动画</h3>
            <p className="text-slate-500">观察质心如何逐步收敛到最优位置</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={currentStep >= 10}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            >
              {isPlaying ? '⏸ 暂停' : '▶ 播放'}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              🔄 重置
            </button>
            <div className="text-sm text-slate-700">
              迭代: {iteration} / 10
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="text-sm text-slate-700">
              速度: {speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-24"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <label className="text-sm text-slate-700">
            簇数K: {k}
          </label>
          <input
            type="range"
            min="2"
            max="5"
            value={k}
            onChange={(e) => setK(parseInt(e.target.value))}
            disabled={isPlaying}
            className="w-32"
          />
        </div>

        <div className="bg-white rounded-lg p-3">
          <input
            type="range"
            min="0"
            max={Math.max(0, history.length - 1)}
            value={currentStep}
            onChange={(e) => handleStepChange(parseInt(e.target.value))}
            disabled={isPlaying}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>初始</span>
            <span>收敛</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">K-Means聚类可视化</h4>
          
          <svg width="100%" height="400" viewBox="0 0 500 400">
            <rect x="0" y="0" width="500" height="400" fill="#f8fafc" />
            
            <g>
              {currentState?.data.map((point) => (
                <motion.circle
                  key={point.id}
                  cx={(point.x - 4) * 60 + 250}
                  cy={(4 - point.y) * 80 + 200}
                  r="4"
                  fill={point.cluster >= 0 ? colors[point.cluster] : '#94a3b8'}
                  opacity="0.7"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </g>

            {currentState?.centroids.map((centroid, idx) => (
              <g key={centroid.id}>
                <motion.circle
                  cx={(centroid.x - 4) * 60 + 250}
                  cy={(4 - centroid.y) * 80 + 200}
                  r="25"
                  fill={colors[idx]}
                  opacity="0.15"
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: isPlaying ? Infinity : 0 }}
                />
                <motion.circle
                  cx={(centroid.x - 4) * 60 + 250}
                  cy={(4 - centroid.y) * 80 + 200}
                  r="8"
                  fill={colors[idx]}
                  stroke="white"
                  strokeWidth="3"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.text
                  x={(centroid.x - 4) * 60 + 250}
                  y={(4 - centroid.y) * 80 + 200 - 35}
                  textAnchor="middle"
                  className="text-xs font-bold"
                  fill={colors[idx]}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  μ{idx + 1}
                </motion.text>
              </g>
            ))}

            <text x="250" y="390" textAnchor="middle" className="text-xs fill-slate-600">
              Sepal length (cm)
            </text>
            <text x="20" y="200" textAnchor="middle" className="text-xs fill-slate-600" transform="rotate(-90 20 200)">
              Sepal width (cm)
            </text>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">迭代状态</h4>
          
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200"
              >
                <div className="text-sm font-semibold text-blue-800 mb-3">
                  {iteration === 0 ? '🎲 步骤0: 随机初始化质心' : `🔄 步骤${iteration}: 更新质心位置`}
                </div>
                {currentState && (
                  <div className="space-y-2 text-xs text-slate-700">
                    {currentState.centroids.map((c, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span style={{ color: colors[i] }} className="font-semibold">
                          簇 {i + 1}:
                        </span>
                        <span className="font-mono">
                          ({c.x.toFixed(2)}, {c.y.toFixed(2)})
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {currentState && currentState.sse > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-amber-50 rounded-lg p-4 border border-amber-200"
              >
                <div className="text-sm font-semibold text-amber-800 mb-2">
                  📊 簇内距离平方和 (SSE)
                </div>
                <div className="text-2xl font-bold text-amber-900">
                  {currentState.sse.toFixed(2)}
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  SSE越小，聚类越紧密
                </div>
              </motion.div>
            )}

            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="text-sm font-semibold text-green-800 mb-2">
                📈 算法步骤
              </div>
              <ol className="text-xs text-slate-700 space-y-1 list-decimal list-inside">
                <li className={iteration === 0 ? 'font-bold text-green-700' : ''}>
                  随机初始化K个质心
                </li>
                <li className={iteration > 0 ? 'font-bold text-green-700' : ''}>
                  计算每个点到质心的距离
                </li>
                <li className={iteration > 0 ? 'font-bold text-green-700' : ''}>
                  将点分配到最近的质心
                </li>
                <li className={iteration > 0 ? 'font-bold text-green-700' : ''}>
                  更新质心为簇内均值
                </li>
                <li>重复2-4直到收敛</li>
              </ol>
            </div>

            {history.length > 1 && (
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-800 mb-3">
                  📉 SSE变化趋势
                </div>
                <svg width="100%" height="80" viewBox="0 0 300 80">
                  <polyline
                    points={history.map((h, i) => 
                      `${i * (280 / Math.max(1, history.length - 1)) + 10},${70 - Math.min(60, h.sse / 10)}`
                    ).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2"
                  />
                  {history.map((h, i) => (
                    <circle
                      key={i}
                      cx={i * (280 / Math.max(1, history.length - 1)) + 10}
                      cy={70 - Math.min(60, h.sse / 10)}
                      r={i === currentStep ? "4" : "2"}
                      fill="#8b5cf6"
                    />
                  ))}
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <p className="text-sm text-blue-900">
          <strong>💡 关键观察：</strong>
          质心从随机位置出发，每次迭代都向各自簇的"中心"移动。
          当质心位置不再显著变化时，算法收敛。
          SSE（误差平方和）随迭代逐渐减小，表示聚类质量提升。
          尝试调整K值观察不同簇数的聚类效果！
        </p>
      </div>
    </div>
  );
};

export default KMeansIterationAnimation;
