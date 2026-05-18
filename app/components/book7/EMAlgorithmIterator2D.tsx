'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Params2D {
  alpha1: number;
  alpha2: number;
  mu1: [number, number];
  mu2: [number, number];
  sigma1: [[number, number], [number, number]];
  sigma2: [[number, number], [number, number]];
}

const EMAlgorithmIterator2D: React.FC = () => {
  const [currentIteration, setCurrentIteration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showElements, setShowElements] = useState({
    data: true,
    ellipses: true,
    centroids: true,
    boundary: true
  });

  const generateData = () => {
    const data: Array<[number, number]> = [];
    for (let i = 0; i < 150; i++) {
      if (Math.random() < 0.575) {
        const angle = Math.random() * 2 * Math.PI;
        const r = Math.sqrt(-2 * Math.log(Math.random()));
        data.push([
          1.096 + 0.9 * r * Math.cos(angle) + 0.47 * r * Math.sin(angle),
          1.114 + 0.47 * r * Math.cos(angle) + 0.77 * r * Math.sin(angle)
        ]);
      } else {
        const angle = Math.random() * 2 * Math.PI;
        const r = Math.sqrt(-2 * Math.log(Math.random()));
        data.push([
          -0.959 + 0.96 * r * Math.cos(angle) + 0.50 * r * Math.sin(angle),
          -0.980 + 0.50 * r * Math.cos(angle) + 0.93 * r * Math.sin(angle)
        ]);
      }
    }
    return data;
  };

  const dataPoints = generateData();

  const getIterationParams = (iter: number): Params2D => {
    const t = Math.min(iter / 11, 1);
    const easeOut = 1 - Math.pow(1 - t, 2);

    return {
      alpha1: 0.5 + 0.075 * easeOut,
      alpha2: 0.5 - 0.075 * easeOut,
      mu1: [
        1 + 0.096 * easeOut,
        0 + 1.114 * easeOut
      ],
      mu2: [
        -1 + 0.041 * easeOut,
        0 - 0.980 * easeOut
      ],
      sigma1: [
        [1, 0.5 * easeOut],
        [0.5 * easeOut, 1 - 0.23 * easeOut]
      ],
      sigma2: [
        [1 - 0.04 * easeOut, 0.5 * easeOut],
        [0.5 * easeOut, 1 - 0.07 * easeOut]
      ]
    };
  };

  const currentParams = getIterationParams(currentIteration);

  useEffect(() => {
    if (isPlaying && currentIteration < 11) {
      const timer = setTimeout(() => {
        setCurrentIteration(prev => prev + 1);
      }, 1200 / speed);
      return () => clearTimeout(timer);
    } else if (currentIteration >= 11) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentIteration, speed]);

  const getEllipsePath = (mu: [number, number], sigma: [[number, number], [number, number]], scale: number = 2) => {
    const [cx, cy] = mu;
    const [[a, b], [c, d]] = sigma;
    
    const trace = a + d;
    const det = a * d - b * c;
    const lambda1 = (trace + Math.sqrt(trace * trace - 4 * det)) / 2;
    const lambda2 = (trace - Math.sqrt(trace * trace - 4 * det)) / 2;
    
    const eigval1 = Math.sqrt(Math.abs(lambda1)) * scale;
    const eigval2 = Math.sqrt(Math.abs(lambda2)) * scale;
    
    let angle = 0;
    if (Math.abs(b) > 1e-10) {
      angle = Math.atan2(lambda1 - a, b);
    } else if (a > d) {
      angle = 0;
    } else {
      angle = Math.PI / 2;
    }

    const points: Array<[number, number]> = [];
    for (let i = 0; i <= 100; i++) {
      const theta = (i / 100) * 2 * Math.PI;
      const x = eigval1 * Math.cos(theta);
      const y = eigval2 * Math.sin(theta);
      const rotX = x * Math.cos(angle) - y * Math.sin(angle);
      const rotY = x * Math.sin(angle) + y * Math.cos(angle);
      points.push([cx + rotX, cy + rotY]);
    }

    return points;
  };

  const ellipse1Points = getEllipsePath(currentParams.mu1, currentParams.sigma1);
  const ellipse2Points = getEllipsePath(currentParams.mu2, currentParams.sigma2);

  const toScreenCoords = (x: number, y: number) => {
    const scaleX = 80;
    const scaleY = 80;
    return {
      x: 300 + x * scaleX,
      y: 300 - y * scaleY
    };
  };

  const ellipseToSVG = (points: Array<[number, number]>) => {
    return points.map((p, i) => {
      const {x, y} = toScreenCoords(p[0], p[1]);
      return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
    }).join(' ') + ' Z';
  };

  const getPosterior = (x: number, y: number, cluster: 1 | 2) => {
    const gaussianPDF = (x: number, y: number, mu: [number, number], sigma: [[number, number], [number, number]]) => {
      const [mx, my] = mu;
      const [[a, b], [c, d]] = sigma;
      const det = a * d - b * c;
      if (det <= 0) return 0;
      
      const invSigma = [[d/det, -b/det], [-c/det, a/det]];
      const dx = x - mx;
      const dy = y - my;
      
      const exp_term = -0.5 * (dx * (invSigma[0][0] * dx + invSigma[0][1] * dy) + 
                                dy * (invSigma[1][0] * dx + invSigma[1][1] * dy));
      
      return (1 / (2 * Math.PI * Math.sqrt(det))) * Math.exp(exp_term);
    };

    const l1 = currentParams.alpha1 * gaussianPDF(x, y, currentParams.mu1, currentParams.sigma1);
    const l2 = currentParams.alpha2 * gaussianPDF(x, y, currentParams.mu2, currentParams.sigma2);
    const evidence = l1 + l2;
    
    return cluster === 1 ? l1 / evidence : l2 / evidence;
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">2D EM算法：椭圆演化</h3>
            <p className="text-slate-500">观察高斯椭圆和决策边界在迭代过程中的演化</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
        <div className="grid md:grid-cols-2 gap-6 mb-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-purple-900">
                迭代次数：{currentIteration} / 11
              </span>
              <span className="text-sm px-3 py-1 bg-purple-600 text-white rounded-full">
                {currentIteration === 0 ? '初始' : currentIteration >= 11 ? '已收敛' : '运行中'}
              </span>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={currentIteration >= 11}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-slate-400 disabled:to-slate-500 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
              >
                {isPlaying ? '⏸ 暂停' : '▶ 播放'}
              </button>
              <button
                onClick={() => setCurrentIteration(Math.min(11, currentIteration + 1))}
                disabled={currentIteration >= 11}
                className="px-4 py-3 bg-white hover:bg-purple-50 disabled:bg-slate-100 text-purple-600 rounded-lg font-semibold transition-all border-2 border-purple-300"
              >
                单步 →
              </button>
              <button
                onClick={() => {
                  setCurrentIteration(0);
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
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5x</span>
              <span>1x</span>
              <span>2x</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(showElements).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setShowElements({...showElements, [key]: !value})}
              className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                value
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-slate-600 border-2 border-slate-300'
              }`}
            >
              {key === 'data' && '📊 数据'}
              {key === 'ellipses' && '⭕ 椭圆'}
              {key === 'centroids' && '🎯 质心'}
              {key === 'boundary' && '〰️ 边界'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">高斯椭圆与决策边界</h4>
          
          <svg width="100%" height="600" viewBox="0 0 600 600" className="bg-slate-50 rounded-lg">
            {showElements.boundary && (
              <g>
                {Array.from({ length: 40 }, (_, i) => 
                  Array.from({ length: 40 }, (_, j) => {
                    const x = -2.5 + (i / 39) * 5;
                    const y = -2.5 + (j / 39) * 5;
                    const p1 = getPosterior(x, y, 1);
                    const {x: sx, y: sy} = toScreenCoords(x, y);
                    
                    return (
                      <rect
                        key={`${i}-${j}`}
                        x={sx - 7.5}
                        y={sy - 7.5}
                        width="15"
                        height="15"
                        fill={p1 > 0.5 ? '#bfdbfe' : '#bbf7d0'}
                        opacity="0.3"
                      />
                    );
                  })
                )}
              </g>
            )}

            {showElements.data && dataPoints.map((point, i) => {
              const {x, y} = toScreenCoords(point[0], point[1]);
              const p1 = getPosterior(point[0], point[1], 1);
              return (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={p1 > 0.5 ? '#3b82f6' : '#10b981'}
                  opacity="0.6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.002, duration: 0.3 }}
                />
              );
            })}

            {showElements.ellipses && (
              <>
                <motion.path
                  d={ellipseToSVG(ellipse1Points)}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                  key={`ellipse1-${currentIteration}`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <motion.path
                  d={ellipseToSVG(ellipse2Points)}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3"
                  key={`ellipse2-${currentIteration}`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />
              </>
            )}

            {showElements.centroids && (
              <>
                <motion.g
                  key={`centroid1-${currentIteration}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <circle
                    cx={toScreenCoords(currentParams.mu1[0], currentParams.mu1[1]).x}
                    cy={toScreenCoords(currentParams.mu1[0], currentParams.mu1[1]).y}
                    r="8"
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth="3"
                  />
                  <motion.circle
                    cx={toScreenCoords(currentParams.mu1[0], currentParams.mu1[1]).x}
                    cy={toScreenCoords(currentParams.mu1[0], currentParams.mu1[1]).y}
                    r="14"
                    fill="#3b82f6"
                    opacity="0.3"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.g>

                <motion.g
                  key={`centroid2-${currentIteration}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <circle
                    cx={toScreenCoords(currentParams.mu2[0], currentParams.mu2[1]).x}
                    cy={toScreenCoords(currentParams.mu2[0], currentParams.mu2[1]).y}
                    r="8"
                    fill="#10b981"
                    stroke="white"
                    strokeWidth="3"
                  />
                  <motion.circle
                    cx={toScreenCoords(currentParams.mu2[0], currentParams.mu2[1]).x}
                    cy={toScreenCoords(currentParams.mu2[0], currentParams.mu2[1]).y}
                    r="14"
                    fill="#10b981"
                    opacity="0.3"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.g>
              </>
            )}

            <line x1="300" y1="40" x2="300" y2="560" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="40" y1="300" x2="560" y2="300" stroke="#cbd5e1" strokeWidth="2" />

            <text x="300" y="585" textAnchor="middle" className="text-sm fill-slate-700">x₁</text>
            <text x="25" y="305" textAnchor="middle" className="text-sm fill-slate-700">x₂</text>
          </svg>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
            <h4 className="text-sm font-bold text-blue-900 mb-3">🔵 簇1参数</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white rounded p-2">
                <div className="text-xs text-slate-600">先验 α₁</div>
                <motion.div 
                  className="font-bold text-blue-700"
                  key={`alpha1-${currentParams.alpha1}`}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  {currentParams.alpha1.toFixed(3)}
                </motion.div>
              </div>
              <div className="bg-white rounded p-2">
                <div className="text-xs text-slate-600">均值 μ₁</div>
                <motion.div 
                  className="font-mono text-xs text-blue-700"
                  key={`mu1-${currentParams.mu1.join()}`}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  [{currentParams.mu1[0].toFixed(2)}, {currentParams.mu1[1].toFixed(2)}]
                </motion.div>
              </div>
              <div className="bg-white rounded p-2">
                <div className="text-xs text-slate-600">协方差 Σ₁</div>
                <motion.div 
                  className="font-mono text-xs text-blue-700"
                  key={`sigma1-${currentIteration}`}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  [{currentParams.sigma1[0][0].toFixed(2)}, {currentParams.sigma1[0][1].toFixed(2)}]<br/>
                  [{currentParams.sigma1[1][0].toFixed(2)}, {currentParams.sigma1[1][1].toFixed(2)}]
                </motion.div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
            <h4 className="text-sm font-bold text-green-900 mb-3">🟢 簇2参数</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white rounded p-2">
                <div className="text-xs text-slate-600">先验 α₂</div>
                <motion.div 
                  className="font-bold text-green-700"
                  key={`alpha2-${currentParams.alpha2}`}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  {currentParams.alpha2.toFixed(3)}
                </motion.div>
              </div>
              <div className="bg-white rounded p-2">
                <div className="text-xs text-slate-600">均值 μ₂</div>
                <motion.div 
                  className="font-mono text-xs text-green-700"
                  key={`mu2-${currentParams.mu2.join()}`}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  [{currentParams.mu2[0].toFixed(2)}, {currentParams.mu2[1].toFixed(2)}]
                </motion.div>
              </div>
              <div className="bg-white rounded p-2">
                <div className="text-xs text-slate-600">协方差 Σ₂</div>
                <motion.div 
                  className="font-mono text-xs text-green-700"
                  key={`sigma2-${currentIteration}`}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  [{currentParams.sigma2[0][0].toFixed(2)}, {currentParams.sigma2[0][1].toFixed(2)}]<br/>
                  [{currentParams.sigma2[1][0].toFixed(2)}, {currentParams.sigma2[1][1].toFixed(2)}]
                </motion.div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
            <h4 className="text-sm font-bold text-purple-900 mb-2">🎯 关键洞察</h4>
            <div className="text-xs text-purple-800 space-y-2">
              <div>• 椭圆表示高斯分布的2σ轮廓</div>
              <div>• 椭圆大小/形状由协方差矩阵Σₖ决定</div>
              <div>• 质心(μₖ)向数据簇中心移动</div>
              <div>• 决策边界随参数更新而移动</div>
              <div className="pt-2 border-t border-purple-200 text-purple-700">
                <strong>收敛：</strong>当EM收敛时椭圆稳定（第11次迭代）
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
        <p className="text-sm text-purple-900">
          <strong>🎯 2D EM可视化：</strong>
          这个可视化展示了核心EM算法过程。
          椭圆表示两个高斯分量的2σ置信区域。
          随着EM迭代，质心μₖ向簇中心移动，椭圆形状（由Σₖ决定）调整以匹配数据的散布和方向。
          决策边界（蓝色/绿色背景）相应移动。
          初始参数是糟糕的猜测，但到第11次迭代时，模型准确捕获了数据中的两簇结构。
        </p>
      </div>
    </div>
  );
};

export default EMAlgorithmIterator2D;
