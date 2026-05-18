'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GaussianProcessPrior() {
  const [lengthScale, setLengthScale] = useState(1);
  const [viewMode, setViewMode] = useState<'covariance' | 'samples'>('covariance');

  // 生成x轴点
  const xPoints = useMemo(() => {
    const points = [];
    for (let x = -8; x <= 8; x += 0.5) {
      points.push(x);
    }
    return points;
  }, []);

  // 高斯核函数
  const gaussianKernel = (xi: number, xj: number, l: number) => {
    return Math.exp(-Math.pow(xi - xj, 2) / (2 * l * l));
  };

  // 生成协方差矩阵
  const covarianceMatrix = useMemo(() => {
    const n = xPoints.length;
    const matrix: number[][] = [];
    for (let i = 0; i < n; i++) {
      matrix[i] = [];
      for (let j = 0; j < n; j++) {
        matrix[i][j] = gaussianKernel(xPoints[i], xPoints[j], lengthScale);
      }
    }
    return matrix;
  }, [xPoints, lengthScale]);

  // 生成采样函数
  const generateSamples = (numSamples: number) => {
    const samples: number[][] = [];
    const n = xPoints.length;
    
    for (let s = 0; s < numSamples; s++) {
      const sample: number[] = [];
      const noise = Array.from({ length: n }, () => (Math.random() - 0.5) * 0.5);
      
      for (let i = 0; i < n; i++) {
        let value = 0;
        for (let j = 0; j < n; j++) {
          value += Math.sqrt(covarianceMatrix[i][j]) * noise[j];
        }
        sample.push(value);
      }
      samples.push(sample);
    }
    return samples;
  };

  const samples = useMemo(() => generateSamples(10), [covarianceMatrix]);

  return (
    <div className="space-y-6">
      {/* 视图切换 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-2 gap-3">
          {[
            { mode: 'covariance' as const, label: '先验协方差矩阵', icon: '🔲', desc: '核函数热图' },
            { mode: 'samples' as const, label: '先验采样函数', icon: '📈', desc: '丝带飘动' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className={`text-sm font-semibold mb-1 ${viewMode === item.mode ? 'text-cyan-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-500">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 长度参数控制 */}
      <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border-2 border-cyan-200">
        <label className="text-sm font-semibold text-cyan-900 mb-2 block">
          核函数长度参数 l = {lengthScale.toFixed(1)}
          {lengthScale < 1.5 && <span className="ml-2 text-cyan-700">（相似度快速衰减）</span>}
          {lengthScale > 3 && <span className="ml-2 text-cyan-700">（相似度缓慢衰减）</span>}
        </label>
        <input
          type="range"
          min="0.5"
          max="4"
          step="0.5"
          value={lengthScale}
          onChange={(e) => setLengthScale(parseFloat(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-cyan-700 mt-1">
          <span>0.5 (尖锐)</span>
          <span>2.0</span>
          <span>4.0 (平滑)</span>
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
          {/* 协方差矩阵热图 */}
          {viewMode === 'covariance' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">先验协方差矩阵（高斯核）</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-cyan-200">
                <svg width="500" height="500" viewBox="0 0 500 500">
                  {/* 热图 */}
                  {xPoints.map((xi, i) => 
                    xPoints.map((xj, j) => {
                      const value = covarianceMatrix[i][j];
                      const color = `rgba(59, 130, 246, ${value})`;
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

                  {/* 坐标轴标签 */}
                  <text x="250" y="495" fontSize="12" fill="#64748b" textAnchor="middle">x</text>
                  <text x="5" y="250" fontSize="12" fill="#64748b" textAnchor="middle">x</text>
                </svg>

                <div className="mt-4 bg-cyan-50 rounded-lg p-3 border border-cyan-200">
                  <div className="text-sm text-cyan-900">
                    <strong>高斯核公式：</strong>k(xᵢ, xⱼ) = exp(-||xᵢ - xⱼ||²/2l²)
                    <br />
                    <strong>参数l：</strong>控制相似度随距离的衰减速度
                    <br />
                    <strong>对角线：</strong>k(x, x) = 1（自身相似度最大）
                    <br />
                    <strong>颜色：</strong>越蓝表示协方差越大（越相似）
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 先验采样函数 */}
          {viewMode === 'samples' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">先验分布的采样函数</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-cyan-200">
                <svg width="600" height="400" viewBox="0 0 600 400">
                  {/* 坐标轴 */}
                  <line x1="50" y1="350" x2="570" y2="350" stroke="#64748b" strokeWidth="2" />
                  <line x1="50" y1="50" x2="50" y2="350" stroke="#64748b" strokeWidth="2" />
                  <text x="560" y="370" fontSize="14" fill="#64748b">x</text>
                  <text x="30" y="60" fontSize="14" fill="#64748b">y</text>

                  {/* ±2σ 区域 */}
                  <path
                    d={xPoints.map((x, i) => {
                      const xPos = 50 + ((x + 8) / 16) * 520;
                      const yPos = 200 - 2 * 50;
                      return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1"
                    strokeDasharray="4"
                    opacity="0.3"
                  />
                  <path
                    d={xPoints.map((x, i) => {
                      const xPos = 50 + ((x + 8) / 16) * 520;
                      const yPos = 200 + 2 * 50;
                      return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1"
                    strokeDasharray="4"
                    opacity="0.3"
                  />

                  {/* 采样函数 */}
                  {samples.map((sample, idx) => (
                    <motion.path
                      key={idx}
                      d={xPoints.map((x, i) => {
                        const xPos = 50 + ((x + 8) / 16) * 520;
                        const yPos = 200 - sample[i] * 50;
                        return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="1.5"
                      opacity="0.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: idx * 0.1, duration: 0.5 }}
                    />
                  ))}

                  {/* 均值线（红色） */}
                  <line x1="50" y1="200" x2="570" y2="200" stroke="#ef4444" strokeWidth="2" />
                  <text x="480" y="195" fontSize="12" fill="#ef4444" fontWeight="bold">
                    均值 = 0
                  </text>

                  {/* 标注 */}
                  <text x="480" y="100" fontSize="11" fill="#3b82f6">+2σ</text>
                  <text x="480" y="305" fontSize="11" fill="#3b82f6">-2σ</text>
                </svg>

                <div className="mt-4 bg-cyan-50 rounded-lg p-3 border border-cyan-200">
                  <div className="text-sm text-cyan-900">
                    <strong>先验采样：</strong>每条灰色曲线代表一个可能的函数
                    <br />
                    <strong>"丝带飘动"：</strong>在没有数据约束时，函数可以自由变化
                    <br />
                    <strong>±2σ区域：</strong>约95%的采样函数位于此范围内
                    <br />
                    <strong>参数l影响：</strong>l越大，曲线越平滑（相邻点相关性强）
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <p className="text-sm text-blue-900">
          <strong>💡 关键洞察：</strong>
          高斯核定义了数据点间的相似性。长度参数l控制相似度随距离的衰减速度：
          l小时相似度快速衰减（函数波动大），l大时相似度缓慢衰减（函数平滑）。
        </p>
      </div>
    </div>
  );
}
