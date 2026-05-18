'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Point {
  id: number;
  x: number;
  y: number;
  type: 'unvisited' | 'core' | 'border' | 'noise';
  cluster: number;
  neighbors: number[];
}

interface Step {
  pointId: number;
  action: string;
  description: string;
}

const DBSCANVisualizer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [eps, setEps] = useState(1.5);
  const [minPts, setMinPts] = useState(3);
  const [showNeighborhood, setShowNeighborhood] = useState(true);
  const [highlightedPoint, setHighlightedPoint] = useState<number | null>(null);

  const generateData = (): Point[] => {
    const points: Point[] = [];
    let id = 0;
    
    // Cluster 1: dense cluster
    for (let i = 0; i < 8; i++) {
      points.push({
        id: id++,
        x: 2 + Math.random() * 1.5,
        y: 2 + Math.random() * 1.5,
        type: 'unvisited',
        cluster: -1,
        neighbors: []
      });
    }
    
    // Cluster 2: dense cluster
    for (let i = 0; i < 7; i++) {
      points.push({
        id: id++,
        x: 6 + Math.random() * 1.2,
        y: 6 + Math.random() * 1.2,
        type: 'unvisited',
        cluster: -1,
        neighbors: []
      });
    }
    
    // Cluster 3: elongated cluster
    for (let i = 0; i < 6; i++) {
      points.push({
        id: id++,
        x: 1 + i * 0.6,
        y: 6 + Math.random() * 0.5,
        type: 'unvisited',
        cluster: -1,
        neighbors: []
      });
    }
    
    // Noise points
    points.push(
      { id: id++, x: 8, y: 2, type: 'unvisited', cluster: -1, neighbors: [] },
      { id: id++, x: 4.5, y: 4.5, type: 'unvisited', cluster: -1, neighbors: [] },
      { id: id++, x: 7.5, y: 3.5, type: 'unvisited', cluster: -1, neighbors: [] }
    );
    
    return points;
  };

  const [points, setPoints] = useState<Point[]>(generateData());

  const calculateNeighbors = (points: Point[], eps: number): Point[] => {
    return points.map(p => ({
      ...p,
      neighbors: points.filter(q => {
        if (p.id === q.id) return false;
        const dist = Math.sqrt((p.x - q.x) ** 2 + (p.y - q.y) ** 2);
        return dist <= eps;
      }).map(q => q.id)
    }));
  };

  const runDBSCAN = (initialPoints: Point[], eps: number, minPts: number): { points: Point[], steps: Step[] } => {
    let pts = calculateNeighbors([...initialPoints], eps);
    const steps: Step[] = [];
    let clusterId = 0;
    
    steps.push({
      pointId: -1,
      action: 'init',
      description: `开始DBSCAN：eps=${eps.toFixed(1)}, minPts=${minPts}`
    });

    pts.forEach(p => {
      if (p.cluster !== -1) return;
      
      steps.push({
        pointId: p.id,
        action: 'visit',
        description: `访问点${p.id}：检查邻域`
      });

      const neighborCount = p.neighbors.length;
      
      if (neighborCount < minPts - 1) {
        p.type = 'noise';
        steps.push({
          pointId: p.id,
          action: 'noise',
          description: `点${p.id}标记为噪声（邻居数${neighborCount} < ${minPts-1}）`
        });
      } else {
        p.type = 'core';
        p.cluster = clusterId;
        
        steps.push({
          pointId: p.id,
          action: 'core',
          description: `点${p.id}是核心点（邻居数${neighborCount} ≥ ${minPts-1}），创建簇${clusterId}`
        });

        const seeds = [...p.neighbors];
        let i = 0;
        
        while (i < seeds.length) {
          const qId = seeds[i];
          const q = pts.find(pt => pt.id === qId);
          if (!q) { i++; continue; }
          
          if (q.type === 'noise') {
            q.type = 'border';
            q.cluster = clusterId;
            steps.push({
              pointId: q.id,
              action: 'border',
              description: `点${q.id}从噪声改为边界点，加入簇${clusterId}`
            });
          }
          
          if (q.cluster === -1) {
            q.cluster = clusterId;
            const qNeighborCount = q.neighbors.length;
            
            if (qNeighborCount >= minPts - 1) {
              q.type = 'core';
              steps.push({
                pointId: q.id,
                action: 'core',
                description: `点${q.id}是核心点，扩展簇${clusterId}`
              });
              q.neighbors.forEach(nId => {
                if (!seeds.includes(nId)) {
                  seeds.push(nId);
                }
              });
            } else {
              q.type = 'border';
              steps.push({
                pointId: q.id,
                action: 'border',
                description: `点${q.id}是边界点，加入簇${clusterId}`
              });
            }
          }
          
          i++;
        }
        
        clusterId++;
      }
    });

    steps.push({
      pointId: -1,
      action: 'complete',
      description: `完成！发现${clusterId}个簇，${pts.filter(p => p.type === 'noise').length}个噪声点`
    });

    return { points: pts, steps };
  };

  const { points: resultPoints, steps } = runDBSCAN(generateData(), eps, minPts);

  const getCurrentPoints = (step: number): Point[] => {
    if (step === 0) {
      return points.map(p => ({ ...p, type: 'unvisited' as const, cluster: -1 }));
    }
    
    const currentPoints = points.map(p => ({ ...p, type: 'unvisited' as const, cluster: -1 }));
    const pointsWithNeighbors = calculateNeighbors(currentPoints, eps);
    
    for (let i = 1; i <= step && i < steps.length; i++) {
      const s = steps[i];
      const p = pointsWithNeighbors.find(pt => pt.id === s.pointId);
      if (p) {
        if (s.action === 'core') {
          p.type = 'core';
          p.cluster = resultPoints.find(rp => rp.id === s.pointId)?.cluster ?? -1;
        } else if (s.action === 'border') {
          p.type = 'border';
          p.cluster = resultPoints.find(rp => rp.id === s.pointId)?.cluster ?? -1;
        } else if (s.action === 'noise') {
          p.type = 'noise';
        }
      }
    }
    
    return pointsWithNeighbors;
  };

  const currentPoints = getCurrentPoints(currentStep);
  const currentPointId = currentStep > 0 && currentStep < steps.length ? steps[currentStep].pointId : null;

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 800 / speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= steps.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed, steps.length]);

  const getPointColor = (point: Point): string => {
    if (point.type === 'unvisited') return '#94a3b8';
    if (point.type === 'noise') return '#ef4444';
    if (point.type === 'core' || point.type === 'border') {
      const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
      return colors[point.cluster % colors.length];
    }
    return '#94a3b8';
  };

  const reset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    const newData = generateData();
    setPoints(newData);
  };

  const currentDescription = currentStep < steps.length ? steps[currentStep].description : '';

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔍</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">DBSCAN算法演示</h3>
            <p className="text-slate-500">观察密度聚类如何识别核心点、边界点和噪声</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
        <div className="grid md:grid-cols-2 gap-6 mb-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-purple-900">
                步骤：{currentStep} / {steps.length - 1}
              </span>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-1 bg-green-600 text-white rounded-full">
                  核心: {currentPoints.filter(p => p.type === 'core').length}
                </span>
                <span className="px-2 py-1 bg-blue-600 text-white rounded-full">
                  边界: {currentPoints.filter(p => p.type === 'border').length}
                </span>
                <span className="px-2 py-1 bg-red-600 text-white rounded-full">
                  噪声: {currentPoints.filter(p => p.type === 'noise').length}
                </span>
              </div>
            </div>
            
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={currentStep >= steps.length - 1}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-slate-400 disabled:to-slate-500 text-white rounded-lg font-semibold transition-all"
              >
                {isPlaying ? '⏸ 暂停' : '▶ 播放'}
              </button>
              <button
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={currentStep >= steps.length - 1}
                className="px-4 py-3 bg-white hover:bg-purple-50 disabled:bg-slate-100 text-purple-600 rounded-lg font-semibold transition-all border-2 border-purple-300"
              >
                单步 →
              </button>
              <button
                onClick={reset}
                className="px-4 py-3 bg-white hover:bg-slate-100 text-slate-600 rounded-lg font-semibold transition-all border-2 border-slate-300"
              >
                ↺ 重置
              </button>
            </div>

            <div className="bg-white rounded-lg p-4 min-h-[60px]">
              <div className="text-sm font-semibold text-purple-900">
                {currentDescription}
              </div>
            </div>
          </div>

          <div>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-slate-700 font-semibold mb-1 block">
                  eps（邻域半径）: {eps.toFixed(1)}
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={eps}
                  onChange={(e) => {
                    setEps(parseFloat(e.target.value));
                    reset();
                  }}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm text-slate-700 font-semibold mb-1 block">
                  minPts（最小点数）: {minPts}
                </label>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={minPts}
                  onChange={(e) => {
                    setMinPts(parseInt(e.target.value));
                    reset();
                  }}
                  className="w-full"
                />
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

              <button
                onClick={() => setShowNeighborhood(!showNeighborhood)}
                className={`w-full px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  showNeighborhood
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-slate-600 border-2 border-slate-300'
                }`}
              >
                {showNeighborhood ? '✓ 显示邻域' : '显示邻域'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <svg width="100%" height="500" viewBox="0 0 500 500" className="bg-slate-50 rounded-lg">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

          {[0, 2, 4, 6, 8, 10].map((val) => (
            <g key={val}>
              <line x1="50" y1={450 - val * 40} x2="450" y2={450 - val * 40} stroke="#e2e8f0" strokeWidth="1" />
              <line x1={50 + val * 40} y1="50" x2={50 + val * 40} y2="450" stroke="#e2e8f0" strokeWidth="1" />
              <text x="40" y={450 - val * 40 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
              <text x={50 + val * 40} y="470" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
            </g>
          ))}

          <line x1="50" y1="450" x2="450" y2="450" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="450" stroke="#475569" strokeWidth="2" />

          {showNeighborhood && currentPointId !== null && currentPoints.find(p => p.id === currentPointId) && (
            <motion.circle
              cx={50 + currentPoints.find(p => p.id === currentPointId)!.x * 40}
              cy={450 - currentPoints.find(p => p.id === currentPointId)!.y * 40}
              r={eps * 40}
              fill="rgba(168, 85, 247, 0.1)"
              stroke="#a855f7"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            />
          )}

          <AnimatePresence>
            {currentPoints.map((point) => {
              const color = getPointColor(point);
              const isHighlighted = point.id === currentPointId;
              const size = isHighlighted ? 12 : point.type === 'core' ? 10 : 8;
              
              return (
                <motion.g key={point.id}>
                  <motion.circle
                    cx={50 + point.x * 40}
                    cy={450 - point.y * 40}
                    r={size}
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ 
                      scale: isHighlighted ? [1, 1.3, 1] : 1,
                    }}
                    transition={{ 
                      scale: { duration: 0.5, repeat: isHighlighted ? Infinity : 0 }
                    }}
                    filter={isHighlighted ? "url(#glow)" : undefined}
                    onMouseEnter={() => setHighlightedPoint(point.id)}
                    onMouseLeave={() => setHighlightedPoint(null)}
                    style={{ cursor: 'pointer' }}
                  />
                  <text
                    x={50 + point.x * 40}
                    y={450 - point.y * 40 + 4}
                    textAnchor="middle"
                    className="text-xs fill-white font-bold pointer-events-none"
                  >
                    {point.id}
                  </text>
                </motion.g>
              );
            })}
          </AnimatePresence>

          <text x="250" y="490" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">x</text>
          <text x="25" y="250" textAnchor="middle" transform="rotate(-90 25 250)" className="text-sm fill-slate-700 font-semibold">y</text>
        </svg>

        <div className="mt-4 grid grid-cols-4 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-slate-400"></div>
            <span>未访问</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-600"></div>
            <span>核心点</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-600"></div>
            <span>边界点</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-600"></div>
            <span>噪声点</span>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
        <p className="text-sm text-purple-900">
          <strong>🔍 算法过程：</strong>
          DBSCAN从任意未访问点开始，检查其eps邻域内的点数。
          如果≥minPts，该点是<strong className="text-green-700">核心点</strong>，创建新簇并递归扩展所有密度可达的点。
          如果&lt;minPts但在某核心点邻域内，标记为<strong className="text-blue-700">边界点</strong>。
          否则标记为<strong className="text-red-700">噪声点</strong>。
        </p>
      </div>
    </div>
  );
};

export default DBSCANVisualizer;
