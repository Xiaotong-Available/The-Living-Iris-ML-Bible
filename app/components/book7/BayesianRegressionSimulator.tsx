'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BayesianRegressionSimulator() {
  const [viewMode, setViewMode] = useState<'data' | 'trace' | 'posterior' | 'prediction'>('data');
  const [numSamples, setNumSamples] = useState(20);

  // 生成模拟数据：y = 1 + 2x + noise
  const generateData = useMemo(() => {
    const data: { x: number; y: number }[] = [];
    for (let i = 0; i < numSamples; i++) {
      const x = i / numSamples;
      const yTrue = 1 + 2 * x;
      const noise = (Math.random() - 0.5) * 0.4;
      data.push({ x, y: yTrue + noise });
    }
    return data;
  }, [numSamples]);

  // 模拟MCMC后验样本（2条链）
  const generatePosteriorSamples = useMemo(() => {
    const samples: { alpha: number; beta: number; sigma: number; chain: number }[] = [];
    const numSteps = 200;
    
    // 样本数影响后验分布的收敛程度
    const convergenceFactor = Math.min(numSamples / 50, 1); // 样本越多，越接近真值
    const baseAlpha = 1;
    const baseBeta = 2;
    const baseSigma = 0.4;
    
    for (let chain = 0; chain < 2; chain++) {
      // 初始值随样本数调整，样本少时偏离更大
      let alpha = baseAlpha + (Math.random() - 0.5) * 0.8 * (1 - convergenceFactor);
      let beta = baseBeta + (Math.random() - 0.5) * 1.2 * (1 - convergenceFactor);
      let sigma = baseSigma + Math.random() * 0.4 * (1 - convergenceFactor);
      
      for (let i = 0; i < numSteps; i++) {
        // 随机游走步长随样本数调整
        const stepSize = 0.02 * (1 + (1 - convergenceFactor));
        alpha += (Math.random() - 0.5) * stepSize;
        beta += (Math.random() - 0.5) * stepSize * 1.5;
        sigma += (Math.random() - 0.5) * stepSize * 0.5;
        
        // 边界约束
        alpha = Math.max(0.5, Math.min(1.5, alpha));
        beta = Math.max(1.5, Math.min(2.5, beta));
        sigma = Math.max(0.2, Math.min(0.8, sigma));
        
        samples.push({ alpha, beta, sigma, chain });
      }
    }
    return samples;
  }, [numSamples]);

  const posteriorMean = useMemo(() => {
    const alphas = generatePosteriorSamples.map(s => s.alpha);
    const betas = generatePosteriorSamples.map(s => s.beta);
    const sigmas = generatePosteriorSamples.map(s => s.sigma);
    
    return {
      alpha: alphas.reduce((a, b) => a + b, 0) / alphas.length,
      beta: betas.reduce((a, b) => a + b, 0) / betas.length,
      sigma: sigmas.reduce((a, b) => a + b, 0) / sigmas.length
    };
  }, [generatePosteriorSamples]);

  return (
    <div className="space-y-6">
      {/* 视图切换 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { mode: 'data' as const, label: '数据与模型', icon: '📊' },
            { mode: 'trace' as const, label: 'MCMC轨迹', icon: '📈' },
            { mode: 'posterior' as const, label: '后验分布', icon: '📉' },
            { mode: 'prediction' as const, label: '预测结果', icon: '🎯' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all text-sm ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <div className={`text-xs font-semibold ${viewMode === item.mode ? 'text-purple-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 样本数量控制 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <label className="text-sm font-semibold text-purple-900 mb-2 block">
          观测样本数量 n = {numSamples}
        </label>
        <input
          type="range"
          min="10"
          max="50"
          value={numSamples}
          onChange={(e) => setNumSamples(parseInt(e.target.value))}
          className="w-full"
        />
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
          {/* 数据与真实模型 */}
          {viewMode === 'data' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">真实模型和样本点</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <svg width="500" height="400" viewBox="0 0 500 400">
                  {/* 坐标轴 */}
                  <line x1="60" y1="350" x2="460" y2="350" stroke="#64748b" strokeWidth="2" />
                  <line x1="60" y1="50" x2="60" y2="350" stroke="#64748b" strokeWidth="2" />
                  <text x="450" y="370" fontSize="14" fill="#64748b">x</text>
                  <text x="40" y="60" fontSize="14" fill="#64748b">y</text>

                  {/* 真实回归线 y = 1 + 2x */}
                  <line x1="60" y1="290" x2="460" y2="50" stroke="#ef4444" strokeWidth="3" strokeDasharray="5,5" />
                  <text x="380" y="80" fontSize="12" fill="#ef4444" fontWeight="bold">
                    y = 1 + 2x (真实)
                  </text>

                  {/* 散点数据 */}
                  {generateData.map((point, i) => (
                    <motion.circle
                      key={i}
                      cx={60 + point.x * 400}
                      cy={350 - (point.y / 3) * 300}
                      r="5"
                      fill="#3b82f6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.02 }}
                    />
                  ))}
                </svg>

                <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-sm text-blue-900">
                    <strong>数据生成：</strong>y = 1 + 2x + ε，其中ε ~ N(0, σ²)
                    <br />
                    <strong>目标：</strong>用贝叶斯推断估计参数θ₀=1、θ₁=2、σ
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MCMC轨迹图 */}
          {viewMode === 'trace' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">后验分布MCMC轨迹</h4>
              
              <div className="grid gap-4">
                {(['alpha', 'beta', 'sigma'] as const).map((param, idx) => (
                  <div key={param} className="bg-white rounded-lg p-4 border-2 border-purple-200">
                    <h5 className="text-sm font-bold text-center text-purple-900 mb-2">
                      {param === 'alpha' ? 'θ₀ (截距)' : param === 'beta' ? 'θ₁ (斜率)' : 'σ (标准差)'}
                    </h5>
                    <svg width="700" height="120" viewBox="0 0 700 120">
                      {/* 坐标轴 */}
                      <line x1="50" y1="100" x2="680" y2="100" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="50" y1="10" x2="50" y2="100" stroke="#94a3b8" strokeWidth="1" />

                      {/* 链1 */}
                      <path
                        d={generatePosteriorSamples
                          .filter(s => s.chain === 0)
                          .map((s, i) => {
                            const x = 50 + i * 3;
                            const value = s[param];
                            const y = param === 'sigma' 
                              ? 100 - ((value - 0.2) / 0.6) * 80
                              : param === 'alpha'
                              ? 100 - ((value - 0.5) / 1.0) * 80
                              : 100 - ((value - 1.5) / 1.0) * 80;
                            return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                          })
                          .join(' ')}
                        fill="none"
                        stroke="#8b5cf6"
                        strokeWidth="1.5"
                        opacity="0.7"
                      />

                      {/* 链2 */}
                      <path
                        d={generatePosteriorSamples
                          .filter(s => s.chain === 1)
                          .map((s, i) => {
                            const x = 50 + i * 3;
                            const value = s[param];
                            const y = param === 'sigma' 
                              ? 100 - ((value - 0.2) / 0.6) * 80
                              : param === 'alpha'
                              ? 100 - ((value - 0.5) / 1.0) * 80
                              : 100 - ((value - 1.5) / 1.0) * 80;
                            return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                          })
                          .join(' ')}
                        fill="none"
                        stroke="#ec4899"
                        strokeWidth="1.5"
                        opacity="0.7"
                      />
                    </svg>
                  </div>
                ))}
              </div>

              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>MCMC采样：</strong>使用两条独立链（紫色和粉色）进行采样
                  <br />
                  <strong>观察：</strong>两条链收敛到相同区域，说明后验分布稳定
                </div>
              </div>
            </div>
          )}

          {/* 后验分布直方图 */}
          {viewMode === 'posterior' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">后验分布与参数散点</h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                {/* 后验分布直方图 */}
                <div className="space-y-4">
                  {(['alpha', 'beta', 'sigma'] as const).map((param) => (
                    <div key={param} className="bg-white rounded-lg p-4 border-2 border-purple-200">
                      <h5 className="text-xs font-bold text-center text-purple-900 mb-2">
                        {param === 'alpha' ? 'θ₀' : param === 'beta' ? 'θ₁' : 'σ'} 后验分布
                      </h5>
                      <svg width="320" height="100" viewBox="0 0 320 100">
                        {/* 直方图 */}
                        {Array.from({ length: 20 }, (_, i) => {
                          const binStart = param === 'sigma' 
                            ? 0.2 + i * 0.03
                            : param === 'alpha'
                            ? 0.5 + i * 0.05
                            : 1.5 + i * 0.05;
                          const binEnd = binStart + (param === 'sigma' ? 0.03 : 0.05);
                          
                          const count = generatePosteriorSamples.filter(s => 
                            s[param] >= binStart && s[param] < binEnd
                          ).length;
                          
                          const height = (count / 400) * 80;
                          const x = 10 + i * 15;
                          
                          return (
                            <rect
                              key={i}
                              x={x}
                              y={90 - height}
                              width="14"
                              height={height}
                              fill="#8b5cf6"
                              opacity="0.7"
                            />
                          );
                        })}
                        
                        {/* 均值线 */}
                        <line
                          x1={10 + (posteriorMean[param] - (param === 'sigma' ? 0.2 : param === 'alpha' ? 0.5 : 1.5)) / (param === 'sigma' ? 0.03 : 0.05) * 15}
                          y1="10"
                          x2={10 + (posteriorMean[param] - (param === 'sigma' ? 0.2 : param === 'alpha' ? 0.5 : 1.5)) / (param === 'sigma' ? 0.03 : 0.05) * 15}
                          y2="90"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeDasharray="3"
                        />
                      </svg>
                    </div>
                  ))}
                </div>

                {/* 参数散点图 */}
                <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                  <h5 className="text-sm font-bold text-center text-purple-900 mb-2">
                    参数θ₀和θ₁后验分布
                  </h5>
                  <svg width="320" height="300" viewBox="0 0 320 300">
                    {/* 坐标轴 */}
                    <line x1="50" y1="250" x2="300" y2="250" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="50" y1="30" x2="50" y2="250" stroke="#94a3b8" strokeWidth="1.5" />
                    <text x="290" y="270" fontSize="12" fill="#64748b">θ₁</text>
                    <text x="30" y="40" fontSize="12" fill="#64748b">θ₀</text>

                    {/* 后验样本散点 */}
                    {generatePosteriorSamples.filter((_, i) => i % 5 === 0).map((s, i) => (
                      <circle
                        key={i}
                        cx={50 + ((s.beta - 1.5) / 1.0) * 250}
                        cy={250 - ((s.alpha - 0.5) / 1.0) * 220}
                        r="2"
                        fill="#8b5cf6"
                        opacity="0.3"
                      />
                    ))}

                    {/* 后验均值 */}
                    <circle
                      cx={50 + ((posteriorMean.beta - 1.5) / 1.0) * 250}
                      cy={250 - ((posteriorMean.alpha - 0.5) / 1.0) * 220}
                      r="5"
                      fill="#ef4444"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>后验均值：</strong>
                  θ₀ ≈ {posteriorMean.alpha.toFixed(2)}, 
                  θ₁ ≈ {posteriorMean.beta.toFixed(2)}, 
                  σ ≈ {posteriorMean.sigma.toFixed(2)}
                  <br />
                  <strong>HDI可信区间：</strong>后验分布的高密度区间，量化参数不确定性
                </div>
              </div>
            </div>
          )}

          {/* 贝叶斯回归预测 */}
          {viewMode === 'prediction' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">贝叶斯线性回归预测结果</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <svg width="600" height="400" viewBox="0 0 600 400">
                  {/* 坐标轴 */}
                  <line x1="60" y1="350" x2="560" y2="350" stroke="#64748b" strokeWidth="2" />
                  <line x1="60" y1="50" x2="60" y2="350" stroke="#64748b" strokeWidth="2" />
                  <text x="550" y="370" fontSize="14" fill="#64748b">x</text>
                  <text x="40" y="60" fontSize="14" fill="#64748b">y</text>

                  {/* 后验样本回归线（浅色） */}
                  {generatePosteriorSamples.filter((_, i) => i % 20 === 0).map((s, i) => {
                    const x1 = 60;
                    const y1 = 350 - (s.alpha / 3) * 300;
                    const x2 = 560;
                    const y2 = 350 - ((s.alpha + s.beta) / 3) * 300;
                    
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#94a3b8"
                        strokeWidth="1"
                        opacity="0.15"
                      />
                    );
                  })}

                  {/* 真实回归线 */}
                  <line x1="60" y1="250" x2="560" y2="50" stroke="#64748b" strokeWidth="2" strokeDasharray="4" />
                  <text x="470" y="80" fontSize="12" fill="#64748b" fontWeight="bold">
                    y = 1 + 2x (真实)
                  </text>

                  {/* 平均预测线 */}
                  <line
                    x1="60"
                    y1={350 - (posteriorMean.alpha / 3) * 300}
                    x2="560"
                    y2={350 - ((posteriorMean.alpha + posteriorMean.beta) / 3) * 300}
                    stroke="#ef4444"
                    strokeWidth="3"
                  />
                  <text x="400" y="120" fontSize="12" fill="#ef4444" fontWeight="bold">
                    y = {posteriorMean.alpha.toFixed(2)} + {posteriorMean.beta.toFixed(2)}x
                  </text>

                  {/* 散点 */}
                  {generateData.map((point, i) => (
                    <circle
                      key={i}
                      cx={60 + point.x * 500}
                      cy={350 - (point.y / 3) * 300}
                      r="4"
                      fill="#3b82f6"
                      opacity="0.6"
                    />
                  ))}
                </svg>

                <div className="mt-4 bg-red-50 rounded-lg p-3 border border-red-200">
                  <div className="text-sm text-red-900">
                    <strong>预测线说明：</strong>
                    <br />
                    • <span className="text-gray-600">灰色虚线</span>：真实模型 y = 1 + 2x
                    <br />
                    • <span className="text-slate-500">浅灰色线</span>：后验样本对应的回归线（展示不确定性）
                    <br />
                    • <span className="text-red-600">红色粗线</span>：后验均值预测（相当于浅灰色线的平均）
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <p className="text-sm text-purple-900">
          <strong>🎯 PyMC贝叶斯回归流程：</strong>
          <br />
          1. <strong>定义先验：</strong>θ₀, θ₁ ~ N(0, 20²), σ ~ HalfNormal(20)
          <br />
          2. <strong>MCMC采样：</strong>生成后验分布样本
          <br />
          3. <strong>后验分析：</strong>轨迹图、直方图、参数散点
          <br />
          4. <strong>预测：</strong>平均预测线 + 不确定性量化
        </p>
      </div>
    </div>
  );
}
