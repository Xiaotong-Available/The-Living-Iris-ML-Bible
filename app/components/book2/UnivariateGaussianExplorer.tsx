'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const UnivariateGaussianExplorer: React.FC = () => {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [showFill, setShowFill] = useState(true);

  const generateGaussianData = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const xMin = mu - 5 * sigma;
    const xMax = mu + 5 * sigma;
    
    for (let x = xMin; x <= xMax; x += (xMax - xMin) / 200) {
      const exponent = -Math.pow(x - mu, 2) / (2 * sigma * sigma);
      const y = (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(exponent);
      points.push({ x, y });
    }
    
    return points;
  }, [mu, sigma]);

  const renderPlot = () => {
    const width = 600;
    const height = 400;
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    
    const xMin = mu - 5 * sigma;
    const xMax = mu + 5 * sigma;
    const yMax = (Math.max(...generateGaussianData.map(p => p.y)) || 1) * 1.1;
    
    const xScale = (x: number) => padding.left + ((x - xMin) / (xMax - xMin)) * (width - padding.left - padding.right);
    const yScale = (y: number) => height - padding.bottom - (y / yMax) * (height - padding.top - padding.bottom);
    
    const pathData = generateGaussianData.map((p, i) => 
      `${i === 0 ? 'M' : 'L'} ${xScale(p.x)} ${yScale(p.y)}`
    ).join(' ');
    
    const fillPath = `${pathData} L ${xScale(generateGaussianData[generateGaussianData.length - 1].x)} ${yScale(0)} L ${xScale(generateGaussianData[0].x)} ${yScale(0)} Z`;
    
    const xTicks: number[] = [];
    for (let i = Math.ceil(xMin); i <= Math.floor(xMax); i++) {
      xTicks.push(i);
    }
    
    return (
      <svg width={width} height={height} className="mx-auto bg-white rounded-lg border border-slate-200">
        <defs>
          <linearGradient id="gaussianGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        {/* Grid */}
        {xTicks.map(tick => (
          <line
            key={`grid-${tick}`}
            x1={xScale(tick)}
            y1={padding.top}
            x2={xScale(tick)}
            y2={height - padding.bottom}
            stroke="#E5E7EB"
            strokeWidth="1"
          />
        ))}
        
        {/* Axes */}
        <line
          x1={padding.left}
          y1={height - padding.bottom}
          x2={width - padding.right}
          y2={height - padding.bottom}
          stroke="#374151"
          strokeWidth="2"
        />
        <line
          x1={padding.left}
          y1={padding.top}
          x2={padding.left}
          y2={height - padding.bottom}
          stroke="#374151"
          strokeWidth="2"
        />
        
        {/* X-axis ticks and labels */}
        {xTicks.map(tick => (
          <g key={`tick-${tick}`}>
            <line
              x1={xScale(tick)}
              y1={height - padding.bottom}
              x2={xScale(tick)}
              y2={height - padding.bottom + 6}
              stroke="#374151"
              strokeWidth="2"
            />
            <text
              x={xScale(tick)}
              y={height - padding.bottom + 20}
              textAnchor="middle"
              className="text-xs fill-slate-600"
            >
              {tick.toFixed(1)}
            </text>
          </g>
        ))}
        
        {/* Axis labels */}
        <text
          x={width / 2}
          y={height - 10}
          textAnchor="middle"
          className="text-sm fill-slate-700 font-semibold"
        >
          x
        </text>
        <text
          x={20}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 20, ${height / 2})`}
          className="text-sm fill-slate-700 font-semibold"
        >
          PDF
        </text>
        
        {/* Fill area */}
        {showFill && (
          <motion.path
            d={fillPath}
            fill="url(#gaussianGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
        
        {/* Curve */}
        <motion.path
          d={pathData}
          fill="none"
          stroke="#3B82F6"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
        
        {/* Mean line */}
        <line
          x1={xScale(mu)}
          y1={padding.top}
          x2={xScale(mu)}
          y2={height - padding.bottom}
          stroke="#EF4444"
          strokeWidth="2"
          strokeDasharray="5,5"
        />
        
        {/* Sigma markers */}
        {[-1, 1].map(dir => (
          <line
            key={`sigma-${dir}`}
            x1={xScale(mu + dir * sigma)}
            y1={padding.top}
            x2={xScale(mu + dir * sigma)}
            y2={height - padding.bottom}
            stroke="#10B981"
            strokeWidth="1.5"
            strokeDasharray="3,3"
            opacity="0.6"
          />
        ))}
        
        {/* Title */}
        <text
          x={width / 2}
          y={25}
          textAnchor="middle"
          className="text-base fill-slate-800 font-bold"
        >
          N(μ={mu.toFixed(1)}, σ²={(sigma * sigma).toFixed(2)})
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            𝒩
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">一元高斯分布探索器</h3>
            <p className="text-slate-600">调节均值μ和标准差σ，观察分布形态变化</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                均值 (μ)
                <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-mono">
                  {mu.toFixed(1)}
                </span>
              </label>
            </div>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.1"
              value={mu}
              onChange={(e) => setMu(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-3</span>
              <span>0</span>
              <span>3</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                标准差 (σ)
                <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-mono">
                  {sigma.toFixed(1)}
                </span>
              </label>
            </div>
            <input
              type="range"
              min="0.3"
              max="2"
              step="0.1"
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.3</span>
              <span>1.0</span>
              <span>2.0</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFill(!showFill)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showFill
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showFill ? '隐藏填充' : '显示填充'}
          </button>

          <button
            onClick={() => {
              setMu(0);
              setSigma(1);
            }}
            className="px-4 py-2 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-700 transition-all"
          >
            重置为标准正态分布
          </button>
        </div>
      </div>

      <div className="mb-6">
        {renderPlot()}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-800 mb-3">📊 参数效果说明</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
            <div className="font-semibold text-red-900 mb-1">均值 μ（红色虚线）</div>
            <div className="text-slate-700">
              控制分布的中心位置，曲线整体左右平移。μ增大时，分布右移；μ减小时，分布左移。
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
            <div className="font-semibold text-green-900 mb-1">标准差 σ（绿色虚线）</div>
            <div className="text-slate-700">
              控制分布的离散程度。σ越大，曲线越平坦分散；σ越小，曲线越陡峭集中。
            </div>
          </div>
        </div>
        
        <div className="mt-4 bg-blue-50 p-4 rounded-lg">
          <div className="font-semibold text-blue-900 mb-2">💡 概率密度函数 (PDF)</div>
          <div className="text-slate-700 text-sm">
            <code className="bg-white px-2 py-1 rounded font-mono text-xs">
              f(x) = (1 / (σ√(2π))) × exp(-(x-μ)² / (2σ²))
            </code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnivariateGaussianExplorer;
