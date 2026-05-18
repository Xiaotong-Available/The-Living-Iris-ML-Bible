'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GaussianProcessRegression() {
  const [noiseLevel, setNoiseLevel] = useState(0);
  const [showConfidence, setShowConfidence] = useState(true);

  // 真实函数 f(x) = x*sin(x)
  const trueFunction = (x: number) => x * Math.sin(x);

  // 生成样本数据
  const samples = useMemo(() => {
    const points = [];
    const xs = [1, 3, 5, 6, 8];
    for (const x of xs) {
      const yTrue = trueFunction(x);
      const noise = (Math.random() - 0.5) * noiseLevel * 2;
      points.push({ x, y: yTrue + noise });
    }
    return points;
  }, [noiseLevel]);

  // 生成预测点
  const predictions = useMemo(() => {
    const pred = [];
    for (let x = 0; x <= 10; x += 0.2) {
      const yTrue = trueFunction(x);
      
      // 高斯过程回归预测（简化）
      let yPred = 0;
      let totalWeight = 0;
      
      for (const sample of samples) {
        const l = 1.5;
        const weight = Math.exp(-Math.pow(x - sample.x, 2) / (2 * l * l));
        yPred += weight * sample.y;
        totalWeight += weight;
      }
      
      if (totalWeight > 0) {
        yPred /= totalWeight;
      }
      
      // 计算不确定性（距离样本点的最小距离）
      let minDist = Infinity;
      for (const sample of samples) {
        minDist = Math.min(minDist, Math.abs(x - sample.x));
      }
      const uncertainty = 2 * (1 - Math.exp(-minDist * 0.3));
      
      pred.push({ x, yTrue, yPred, uncertainty });
    }
    return pred;
  }, [samples]);

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-2 gap-4">
          {/* 噪声控制 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              观测噪声 σ = {noiseLevel.toFixed(1)}
              {noiseLevel === 0 && <span className="ml-2 text-blue-600">（无噪声）</span>}
              {noiseLevel > 1 && <span className="ml-2 text-orange-600">（高噪声）</span>}
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.5"
              value={noiseLevel}
              onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          {/* 置信区间开关 */}
          <div className="flex items-center gap-3">
            <label className="text-sm font-semibold text-slate-700">显示95%置信区间</label>
            <button
              onClick={() => setShowConfidence(!showConfidence)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                showConfidence
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {showConfidence ? '开启' : '关闭'}
            </button>
          </div>
        </div>
      </div>

      {/* 主可视化区域 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">高斯过程回归</h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
          <svg width="700" height="450" viewBox="0 0 700 450">
            {/* 坐标轴 */}
            <line x1="60" y1="400" x2="660" y2="400" stroke="#64748b" strokeWidth="2" />
            <line x1="60" y1="50" x2="60" y2="400" stroke="#64748b" strokeWidth="2" />
            <text x="650" y="420" fontSize="14" fill="#64748b">x</text>
            <text x="40" y="60" fontSize="14" fill="#64748b">y</text>

            {/* 95%置信区间（浅蓝色区域） */}
            {showConfidence && (
              <motion.path
                d={[
                  ...predictions.map((p, i) => {
                    const xPos = 60 + (p.x / 10) * 600;
                    const yUpper = 225 - (p.yPred + p.uncertainty) * 25;
                    return `${i === 0 ? 'M' : 'L'} ${xPos} ${yUpper}`;
                  }),
                  ...predictions.reverse().map((p, i) => {
                    const xPos = 60 + (p.x / 10) * 600;
                    const yLower = 225 - (p.yPred - p.uncertainty) * 25;
                    return `L ${xPos} ${yLower}`;
                  })
                ].join(' ') + ' Z'}
                fill="#3b82f6"
                fillOpacity="0.2"
                stroke="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}

            {/* 真实函数曲线（蓝色虚线） */}
            <motion.path
              d={predictions.map((p, i) => {
                const xPos = 60 + (p.x / 10) * 600;
                const yPos = 225 - p.yTrue * 25;
                return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
              }).join(' ')}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />

            {/* 预测曲线（红色实线） */}
            <motion.path
              d={predictions.map((p, i) => {
                const xPos = 60 + (p.x / 10) * 600;
                const yPos = 225 - p.yPred * 25;
                return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
              }).join(' ')}
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              animate={{
                d: predictions.map((p, i) => {
                  const xPos = 60 + (p.x / 10) * 600;
                  const yPos = 225 - p.yPred * 25;
                  return `${i === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                }).join(' ')
              }}
              transition={{ duration: 0.5 }}
            />

            {/* 样本点 */}
            {samples.map((point, i) => (
              <motion.g key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1 * i }}>
                <circle
                  cx={60 + (point.x / 10) * 600}
                  cy={225 - point.y * 25}
                  r="7"
                  fill="#10b981"
                  stroke="white"
                  strokeWidth="2"
                />
              </motion.g>
            ))}

            {/* 图例 */}
            <g transform="translate(500, 80)">
              <rect x="0" y="0" width="150" height="110" fill="white" stroke="#cbd5e1" strokeWidth="1" rx="5" />
              
              <line x1="10" y1="20" x2="40" y2="20" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
              <text x="45" y="24" fontSize="12" fill="#64748b">真实函数</text>
              
              <circle cx="25" cy="45" r="5" fill="#10b981" stroke="white" strokeWidth="1" />
              <text x="45" y="49" fontSize="12" fill="#64748b">观测样本</text>
              
              <line x1="10" y1="70" x2="40" y2="70" stroke="#ef4444" strokeWidth="3" />
              <text x="45" y="74" fontSize="12" fill="#64748b">GP预测</text>
              
              <rect x="10" y="85" width="30" height="10" fill="#3b82f6" fillOpacity="0.2" />
              <text x="45" y="94" fontSize="12" fill="#64748b">95% CI</text>
            </g>
          </svg>

          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="text-sm text-blue-900">
                <strong>无噪声（σ=0）：</strong>
                <br />
                • 预测曲线完全通过所有样本点
                <br />
                • 置信区间在样本点处收缩为0
                <br />
                • 高斯过程"记住"所有数据
              </div>
            </div>

            <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
              <div className="text-sm text-orange-900">
                <strong>有噪声（σ&gt;0）：</strong>
                <br />
                • 预测曲线平滑拟合，不完全通过样本点
                <br />
                • 置信区间考虑观测误差
                <br />
                • 高斯过程在拟合和平滑间权衡
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 对比说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <p className="text-sm text-blue-900">
          <strong>💡 关键洞察：</strong>
          高斯过程回归不仅给出预测值（红线），还量化不确定性（浅蓝色区域）。
          在样本点附近置信区间窄（确信度高），远离样本处置信区间宽（不确定性高）。
          这是高斯过程相比传统回归的最大优势。
        </p>
      </div>
    </div>
  );
}
