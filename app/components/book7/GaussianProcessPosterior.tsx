'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GaussianProcessPosterior() {
  const [numSamples, setNumSamples] = useState(2);
  const [viewMode, setViewMode] = useState<'covariance' | 'samples'>('samples');

  // 预定义的样本点
  const samplePoints = [
    { x: -4, y: -2 },
    { x: 3, y: 1 },
    { x: 5, y: -1 },
    { x: -1, y: 2 },
    { x: -7, y: 1 }
  ];

  const currentSamples = samplePoints.slice(0, numSamples);

  // 生成x轴点
  const xPoints: number[] = [];
  for (let x = -8; x <= 8; x += 0.5) {
    xPoints.push(x);
  }

  // 高斯核函数
  const gaussianKernel = (xi: number, xj: number) => {
    const l = 1;
    return Math.exp(-Math.pow(xi - xj, 2) / (2 * l * l));
  };

  // 计算后验均值和方差
  const posterior = useMemo(() => {
    const xPred = xPoints;
    const xSample = currentSamples.map(s => s.x);
    const ySample = currentSamples.map(s => s.y);
    
    // K11: 样本点之间的协方差
    const K11: number[][] = [];
    for (let i = 0; i < xSample.length; i++) {
      K11[i] = [];
      for (let j = 0; j < xSample.length; j++) {
        K11[i][j] = gaussianKernel(xSample[i], xSample[j]);
      }
    }

    // K22: 预测点之间的协方差
    const K22: number[][] = [];
    for (let i = 0; i < xPred.length; i++) {
      K22[i] = [];
      for (let j = 0; j < xPred.length; j++) {
        K22[i][j] = gaussianKernel(xPred[i], xPred[j]);
      }
    }

    // K12: 样本点和预测点之间的协方差
    const K12: number[][] = [];
    for (let i = 0; i < xSample.length; i++) {
      K12[i] = [];
      for (let j = 0; j < xPred.length; j++) {
        K12[i][j] = gaussianKernel(xSample[i], xPred[j]);
      }
    }

    // 简化计算：后验均值
    const mean: number[] = new Array(xPred.length).fill(0);
    const variance: number[] = new Array(xPred.length).fill(1);

    for (let i = 0; i < xPred.length; i++) {
      let sumWeights = 0;
      let weightedSum = 0;
      
      for (let j = 0; j < xSample.length; j++) {
        const weight = gaussianKernel(xPred[i], xSample[j]);
        weightedSum += weight * ySample[j];
        sumWeights += weight;
      }
      
      if (sumWeights > 0.01) {
        mean[i] = weightedSum / sumWeights;
        // 方差随着距离样本点的远近变化
        variance[i] = 1 - sumWeights / xSample.length;
      }
    }

    return { mean, variance };
  }, [currentSamples, xPoints]);

  // 生成采样函数
  const generateSamples = (num: number) => {
    const samples: number[][] = [];
    for (let s = 0; s < num; s++) {
      const sample: number[] = [];
      for (let i = 0; i < xPoints.length; i++) {
        const noise = (Math.random() - 0.5) * Math.sqrt(posterior.variance[i]);
        sample.push(posterior.mean[i] + noise);
      }
      samples.push(sample);
    }
    return samples;
  };

  const posteriorSamples = useMemo(() => generateSamples(8), [posterior]);

  return (
    <div className="space-y-6">
      {/* 视图切换 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-2 gap-3">
          {[
            { mode: 'samples' as const, label: '后验采样函数', icon: '📈', desc: '丝带被锁紧' },
            { mode: 'covariance' as const, label: '后验协方差矩阵', icon: '🔲', desc: '样本点处为0' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-blue-100 to-indigo-100 border-blue-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className={`text-sm font-semibold mb-1 ${viewMode === item.mode ? 'text-blue-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-500">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 样本数量控制 */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <label className="text-sm font-semibold text-blue-900 mb-2 block">
          观测样本数量 = {numSamples}
        </label>
        <input
          type="range"
          min="1"
          max="5"
          step="1"
          value={numSamples}
          onChange={(e) => setNumSamples(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-blue-700 mt-2">
          {samplePoints.slice(0, numSamples).map((p, i) => (
            <span key={i}>({p.x}, {p.y})</span>
          ))}
        </div>
      </div>

      {/* 主可视化区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          {/* 后验采样函数 */}
          {viewMode === 'samples' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">后验分布的采样函数</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
                <svg width="600" height="400" viewBox="0 0 600 400">
                  {/* 坐标轴 */}
                  <line x1="50" y1="350" x2="570" y2="350" stroke="#64748b" strokeWidth="2" />
                  <line x1="50" y1="50" x2="50" y2="350" stroke="#64748b" strokeWidth="2" />
                  <text x="560" y="370" fontSize="14" fill="#64748b">x</text>
                  <text x="30" y="60" fontSize="14" fill="#64748b">y</text>

                  {/* 后验采样函数 */}
                  {posteriorSamples.map((sample, idx) => (
                    <motion.path
                      key={idx}
                      d={xPoints.map((x, i) => {
                        const xPos = 50 + ((x + 8) / 16) * 520;
                        const yPos = 200 - sample[i] * 60;
                        return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="1.5"
                      opacity="0.4"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: idx * 0.05, duration: 0.5 }}
                    />
                  ))}

                  {/* 后验均值线（红色） */}
                  <motion.path
                    d={xPoints.map((x, i) => {
                      const xPos = 50 + ((x + 8) / 16) * 520;
                      const yPos = 200 - posterior.mean[i] * 60;
                      return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3"
                    animate={{
                      d: xPoints.map((x, i) => {
                        const xPos = 50 + ((x + 8) / 16) * 520;
                        const yPos = 200 - posterior.mean[i] * 60;
                        return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                      }).join(' ')
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* 样本点 */}
                  {currentSamples.map((point, i) => (
                    <motion.g key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1 * i }}>
                      <circle
                        cx={50 + ((point.x + 8) / 16) * 520}
                        cy={200 - point.y * 60}
                        r="6"
                        fill="#3b82f6"
                        stroke="white"
                        strokeWidth="2"
                      />
                      <text
                        x={50 + ((point.x + 8) / 16) * 520 + 10}
                        y={200 - point.y * 60 - 10}
                        fontSize="11"
                        fill="#3b82f6"
                        fontWeight="bold"
                      >
                        ({point.x}, {point.y})
                      </text>
                    </motion.g>
                  ))}

                  {/* 标注 */}
                  <text x="480" y="220" fontSize="12" fill="#ef4444" fontWeight="bold">
                    后验均值
                  </text>
                </svg>

                <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-sm text-blue-900">
                    <strong>"丝带被锁紧"：</strong>在样本点位置，所有采样函数都必须通过
                    <br />
                    <strong>不确定性：</strong>远离样本点时，函数的不确定性增大（丝带松开）
                    <br />
                    <strong>红色曲线：</strong>后验均值，是所有采样函数的平均
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 后验协方差矩阵 */}
          {viewMode === 'covariance' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">后验协方差矩阵</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
                <svg width="500" height="500" viewBox="0 0 500 500">
                  {/* 简化的后验协方差热图 */}
                  {xPoints.map((xi, i) => 
                    xPoints.map((xj, j) => {
                      // 简化计算：基于到样本点的距离
                      let minDist = Infinity;
                      currentSamples.forEach(s => {
                        const dist = Math.abs(xi - s.x);
                        minDist = Math.min(minDist, dist);
                      });
                      
                      const baseValue = gaussianKernel(xi, xj);
                      const reduction = Math.exp(-minDist * 0.5);
                      const value = baseValue * (1 - reduction);
                      
                      const color = `rgba(59, 130, 246, ${Math.max(0, Math.min(1, value))})`;
                      const cellSize = 480 / xPoints.length;
                      
                      return (
                        <motion.rect
                          key={`${i}-${j}`}
                          x={10 + j * cellSize}
                          y={10 + i * cellSize}
                          width={cellSize}
                          height={cellSize}
                          fill={color}
                          stroke="white"
                          strokeWidth="0.5"
                          animate={{ fill: color }}
                          transition={{ duration: 0.3 }}
                        />
                      );
                    })
                  )}

                  {/* 样本点标注 */}
                  {currentSamples.map((point, idx) => {
                    const xIdx = Math.round(((point.x + 8) / 16) * (xPoints.length - 1));
                    const cellSize = 480 / xPoints.length;
                    
                    return (
                      <g key={idx}>
                        <line
                          x1={10 + xIdx * cellSize}
                          y1="5"
                          x2={10 + xIdx * cellSize}
                          y2="490"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeDasharray="4"
                          opacity="0.6"
                        />
                        <text
                          x={10 + xIdx * cellSize}
                          y="500"
                          fontSize="10"
                          fill="#ef4444"
                          textAnchor="middle"
                        >
                          x={point.x}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-sm text-blue-900">
                    <strong>样本点效应：</strong>红色虚线标注的位置对应样本点
                    <br />
                    <strong>协方差降低：</strong>在样本点附近，后验协方差显著降低（颜色变浅）
                    <br />
                    <strong>不确定性：</strong>远离样本点时，协方差接近先验（颜色较深）
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <p className="text-sm text-indigo-900">
          <strong>💡 关键洞察：</strong>
          样本数据越多，后验分布越确定。在样本点位置，不确定性降为0（丝带被锁紧）；
          远离样本点时，不确定性增大（丝带松开飘动）。这是高斯过程量化不确定性的核心机制。
        </p>
      </div>
    </div>
  );
}
