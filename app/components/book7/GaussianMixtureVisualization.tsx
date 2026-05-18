'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const GaussianMixtureVisualization: React.FC = () => {
  const [numComponents, setNumComponents] = useState(3);
  const [showIndividual, setShowIndividual] = useState(true);
  const [showMixture, setShowMixture] = useState(true);
  const [animateStep, setAnimateStep] = useState(0);

  const gaussianPDF = (x: number, mu: number, sigma: number) => {
    return (1 / (sigma * Math.sqrt(2 * Math.PI))) * 
           Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
  };

  const components = [
    { mu: 4.5, sigma: 0.4, alpha: 0.33, color: '#3b82f6', label: 'C₁' },
    { mu: 5.5, sigma: 0.5, alpha: 0.33, color: '#10b981', label: 'C₂' },
    { mu: 6.8, sigma: 0.35, alpha: 0.34, color: '#f59e0b', label: 'C₃' }
  ].slice(0, numComponents);

  const xMin = 3;
  const xMax = 8;
  const xPoints = Array.from({ length: 200 }, (_, i) => xMin + (xMax - xMin) * i / 199);

  const mixtureData = xPoints.map(x => {
    const mixture = components.reduce((sum, comp) => 
      sum + comp.alpha * gaussianPDF(x, comp.mu, comp.sigma), 0
    );
    return { x, y: mixture };
  });

  const getY = (value: number, maxY: number) => {
    return 300 - (value / maxY) * 250;
  };

  const maxY = Math.max(...mixtureData.map(d => d.y), 
    ...components.flatMap(comp => 
      xPoints.map(x => comp.alpha * gaussianPDF(x, comp.mu, comp.sigma))
    ));

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎨</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">高斯混合模型可视化</h3>
            <p className="text-slate-500">用多个高斯分布的叠加描述数据分布</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
        <div className="grid md:grid-cols-2 gap-6 mb-4">
          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              分量数量K: {numComponents}
            </label>
            <input
              type="range"
              min="1"
              max="3"
              value={numComponents}
              onChange={(e) => setNumComponents(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              动画步骤: {animateStep}/3
            </label>
            <input
              type="range"
              min="0"
              max="3"
              value={animateStep}
              onChange={(e) => setAnimateStep(parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showIndividual}
              onChange={(e) => setShowIndividual(e.target.checked)}
              className="w-4 h-4"
            />
            显示各分量
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showMixture}
              onChange={(e) => setShowMixture(e.target.checked)}
              className="w-4 h-4"
            />
            显示混合分布
          </label>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">概率密度函数 (PDF)</h4>
          
          <svg width="100%" height="400" viewBox="0 0 600 400">
            <rect x="0" y="0" width="600" height="400" fill="#f8fafc" />
            
            <line x1="50" y1="300" x2="550" y2="300" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="300" stroke="#cbd5e1" strokeWidth="2" />

            {[3, 4, 5, 6, 7, 8].map((val) => (
              <g key={val}>
                <line
                  x1={50 + ((val - xMin) / (xMax - xMin)) * 500}
                  y1="300"
                  x2={50 + ((val - xMin) / (xMax - xMin)) * 500}
                  y2="305"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <text
                  x={50 + ((val - xMin) / (xMax - xMin)) * 500}
                  y="320"
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  {val}
                </text>
              </g>
            ))}

            <text x="300" y="350" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
              x (特征值)
            </text>
            <text
              x="20"
              y="175"
              textAnchor="middle"
              className="text-sm fill-slate-700 font-semibold"
              transform="rotate(-90 20 175)"
            >
              概率密度
            </text>

            {showIndividual && components.map((comp, idx) => {
              if (animateStep < idx + 1) return null;
              
              const componentData = xPoints.map(x => ({
                x: 50 + ((x - xMin) / (xMax - xMin)) * 500,
                y: getY(comp.alpha * gaussianPDF(x, comp.mu, comp.sigma), maxY)
              }));

              return (
                <g key={idx}>
                  <motion.path
                    d={`M ${componentData.map(d => `${d.x},${d.y}`).join(' L ')}`}
                    fill="none"
                    stroke={comp.color}
                    strokeWidth="2"
                    strokeDasharray="4,4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.6 }}
                    transition={{ duration: 0.8, delay: idx * 0.3 }}
                  />
                  
                  <motion.circle
                    cx={50 + ((comp.mu - xMin) / (xMax - xMin)) * 500}
                    cy={getY(comp.alpha * gaussianPDF(comp.mu, comp.mu, comp.sigma), maxY)}
                    r="5"
                    fill={comp.color}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.3 + 0.5 }}
                  />

                  <motion.text
                    x={50 + ((comp.mu - xMin) / (xMax - xMin)) * 500}
                    y={getY(comp.alpha * gaussianPDF(comp.mu, comp.mu, comp.sigma), maxY) - 15}
                    textAnchor="middle"
                    className="text-xs font-bold"
                    fill={comp.color}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.3 + 0.5 }}
                  >
                    α{idx + 1}N(μ{idx + 1}, σ{idx + 1})
                  </motion.text>
                </g>
              );
            })}

            {showMixture && animateStep === 3 && (
              <motion.path
                d={`M ${mixtureData.map((d, i) => 
                  `${50 + ((d.x - xMin) / (xMax - xMin)) * 500},${getY(d.y, maxY)}`
                ).join(' L ')}`}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2 }}
              />
            )}

            {animateStep === 3 && (
              <motion.text
                x="500"
                y="80"
                className="text-sm font-bold fill-purple-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                fₓ(x) = Σ αₖ·N(μₖ, σₖ)
              </motion.text>
            )}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">参数说明</h4>
          
          <div className="space-y-4">
            {components.map((comp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: animateStep >= idx + 1 ? 1 : 0.3, x: 0 }}
                transition={{ delay: idx * 0.3 }}
                className={`rounded-lg p-4 border-2 ${
                  animateStep >= idx + 1 ? 'border-opacity-100' : 'border-opacity-30'
                }`}
                style={{ borderColor: comp.color, backgroundColor: `${comp.color}10` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold" style={{ color: comp.color }}>
                    分量 {comp.label}
                  </span>
                  {animateStep >= idx + 1 && (
                    <span className="text-xs bg-white px-2 py-1 rounded">
                      ✓ 已添加
                    </span>
                  )}
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-white p-2 rounded">
                    <div className="text-slate-600">先验 α{idx + 1}</div>
                    <div className="font-bold" style={{ color: comp.color }}>
                      {comp.alpha.toFixed(2)}
                    </div>
                  </div>
                  <div className="bg-white p-2 rounded">
                    <div className="text-slate-600">均值 μ{idx + 1}</div>
                    <div className="font-bold" style={{ color: comp.color }}>
                      {comp.mu.toFixed(1)}
                    </div>
                  </div>
                  <div className="bg-white p-2 rounded">
                    <div className="text-slate-600">标准差 σ{idx + 1}</div>
                    <div className="font-bold" style={{ color: comp.color }}>
                      {comp.sigma.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="mt-3 text-xs text-slate-600 bg-white p-2 rounded">
                  <strong>贡献：</strong>
                  α{idx + 1} × N(μ{idx + 1}, σ²{idx + 1}) 描述第{idx + 1}个簇的数据分布
                </div>
              </motion.div>
            ))}

            {animateStep === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300"
              >
                <h5 className="text-sm font-semibold text-purple-800 mb-3">✨ 混合分布</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div className="bg-white p-2 rounded">
                    <strong>完整公式：</strong><br/>
                    fₓ(x|θ) = Σₖ₌₁ᴷ αₖ · N(x | μₖ, σₖ²)
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>约束条件：</strong><br/>
                    Σₖ₌₁ᴷ αₖ = 1，αₖ &gt; 0
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>参数空间：</strong><br/>
                    θ = &#123;α₁...αₖ, μ₁...μₖ, σ₁...σₖ&#125;
                  </div>
                </div>
              </motion.div>
            )}

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h5 className="text-sm font-semibold text-blue-800 mb-3">🔑 核心思想</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>
                  <strong className="text-blue-700">贝叶斯视角：</strong><br/>
                  fₓ(x) = Σₖ p(Cₖ) · f(x|Cₖ)
                </div>
                <div>
                  <strong className="text-blue-700">αₖ = 先验概率：</strong><br/>
                  样本属于簇Cₖ的概率
                </div>
                <div>
                  <strong className="text-blue-700">N(μₖ, σₖ) = 似然：</strong><br/>
                  在簇Cₖ内的条件概率分布
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <h5 className="text-sm font-semibold text-green-800 mb-3">📊 步骤说明</h5>
              <ol className="text-xs text-slate-700 space-y-1 list-decimal list-inside">
                <li className={animateStep >= 1 ? 'font-bold text-green-700' : ''}>
                  添加第1个高斯分量
                </li>
                <li className={animateStep >= 2 ? 'font-bold text-green-700' : ''}>
                  添加第2个高斯分量
                </li>
                <li className={animateStep >= 3 ? 'font-bold text-green-700' : ''}>
                  添加第3个高斯分量
                </li>
                <li className={animateStep === 3 ? 'font-bold text-green-700' : ''}>
                  叠加得到混合分布
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
        <p className="text-sm text-purple-900">
          <strong>💡 GMM vs K-Means：</strong>
          K-Means只用质心μₖ，假设各簇大小形状相同（球形）；
          GMM用μₖ和σₖ（或Σₖ），可以描述不同大小、形状、方向的簇。
          GMM是K-Means的概率化推广，通过EM算法迭代优化参数θ，
          最大化对数似然函数，而非最小化SSE。
        </p>
      </div>
    </div>
  );
};

export default GaussianMixtureVisualization;
