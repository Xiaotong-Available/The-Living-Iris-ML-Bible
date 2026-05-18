'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const BetaDistributionExplorer: React.FC = () => {
  const [alpha, setAlpha] = useState(2);
  const [beta, setBeta] = useState(5);
  const [showFill, setShowFill] = useState(true);

  const betaFunction = (a: number, b: number): number => {
    const gammaA = gamma(a);
    const gammaB = gamma(b);
    const gammaAB = gamma(a + b);
    return (gammaA * gammaB) / gammaAB;
  };

  const gamma = (z: number): number => {
    if (z === 1) return 1;
    if (z < 1) return gamma(z + 1) / z;
    
    const g = 7;
    const C = [
      0.99999999999980993,
      676.5203681218851,
      -1259.1392167224028,
      771.32342877765313,
      -176.61502916214059,
      12.507343278686905,
      -0.13857109526572012,
      9.9843695780195716e-6,
      1.5056327351493116e-7
    ];
    
    z -= 1;
    let x = C[0];
    for (let i = 1; i < g + 2; i++) {
      x += C[i] / (z + i);
    }
    
    const t = z + g + 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  };

  const betaPDF = (x: number, a: number, b: number): number => {
    if (x <= 0 || x >= 1) return 0;
    const B = betaFunction(a, b);
    return Math.pow(x, a - 1) * Math.pow(1 - x, b - 1) / B;
  };

  const generateBetaData = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    
    for (let x = 0.001; x <= 0.999; x += 0.002) {
      const y = betaPDF(x, alpha, beta);
      points.push({ x, y });
    }
    
    return points;
  }, [alpha, beta]);

  const getDistributionShape = (a: number, b: number): string => {
    if (a === 1 && b === 1) return '均匀分布';
    if (a < 1 && b < 1) return 'U型分布';
    if (a > 1 && b > 1) {
      if (Math.abs(a - b) < 0.5) return '对称分布';
      return a > b ? '右偏分布' : '左偏分布';
    }
    if (a === 1 && b > 1) return '递减分布';
    if (a > 1 && b === 1) return '递增分布';
    if (a < 1 && b >= 1) return 'J型分布（左侧）';
    if (a >= 1 && b < 1) return 'J型分布（右侧）';
    return '一般形态';
  };

  const renderPlot = () => {
    const width = 600;
    const height = 400;
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    
    const yMax = (Math.max(...generateBetaData.map(p => p.y)) || 1) * 1.1;
    
    const xScale = (x: number) => padding.left + x * (width - padding.left - padding.right);
    const yScale = (y: number) => height - padding.bottom - (y / yMax) * (height - padding.top - padding.bottom);
    
    const pathData = generateBetaData.map((p, i) => 
      `${i === 0 ? 'M' : 'L'} ${xScale(p.x)} ${yScale(p.y)}`
    ).join(' ');
    
    const fillPath = `${pathData} L ${xScale(generateBetaData[generateBetaData.length - 1].x)} ${yScale(0)} L ${xScale(generateBetaData[0].x)} ${yScale(0)} Z`;
    
    const mean = alpha / (alpha + beta);
    const mode = (alpha > 1 && beta > 1) ? (alpha - 1) / (alpha + beta - 2) : NaN;
    
    return (
      <svg width={width} height={height} className="mx-auto bg-white rounded-lg border border-slate-200">
        <defs>
          <linearGradient id="betaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        {/* Grid */}
        {[0, 0.25, 0.5, 0.75, 1].map(tick => (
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
        {[0, 0.25, 0.5, 0.75, 1].map(tick => (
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
              {tick.toFixed(2)}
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
            fill="url(#betaGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
        
        {/* Curve */}
        <motion.path
          d={pathData}
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
        
        {/* Mean line */}
        <line
          x1={xScale(mean)}
          y1={padding.top}
          x2={xScale(mean)}
          y2={height - padding.bottom}
          stroke="#EF4444"
          strokeWidth="2"
          strokeDasharray="5,5"
        />
        
        {/* Mode line */}
        {!isNaN(mode) && (
          <line
            x1={xScale(mode)}
            y1={padding.top}
            x2={xScale(mode)}
            y2={height - padding.bottom}
            stroke="#10B981"
            strokeWidth="2"
            strokeDasharray="3,3"
          />
        )}
        
        {/* Title */}
        <text
          x={width / 2}
          y={25}
          textAnchor="middle"
          className="text-base fill-slate-800 font-bold"
        >
          Beta(α={alpha.toFixed(1)}, β={beta.toFixed(1)})
        </text>
      </svg>
    );
  };

  const presets = [
    { name: '均匀分布', alpha: 1, beta: 1, color: 'from-slate-400 to-slate-600' },
    { name: '对称分布', alpha: 3, beta: 3, color: 'from-blue-400 to-blue-600' },
    { name: '右偏分布', alpha: 5, beta: 2, color: 'from-green-400 to-green-600' },
    { name: '左偏分布', alpha: 2, beta: 5, color: 'from-orange-400 to-orange-600' },
    { name: 'U型分布', alpha: 0.5, beta: 0.5, color: 'from-purple-400 to-purple-600' },
    { name: 'J型分布', alpha: 0.5, beta: 3, color: 'from-pink-400 to-pink-600' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            β
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Beta分布探索器</h3>
            <p className="text-slate-600">调节形状参数α和β，观察分布形态变化</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                形状参数 α
                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs font-mono">
                  {alpha.toFixed(1)}
                </span>
              </label>
            </div>
            <input
              type="range"
              min="0.3"
              max="10"
              step="0.1"
              value={alpha}
              onChange={(e) => setAlpha(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.3</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                形状参数 β
                <span className="px-2 py-0.5 bg-pink-100 text-pink-700 rounded text-xs font-mono">
                  {beta.toFixed(1)}
                </span>
              </label>
            </div>
            <input
              type="range"
              min="0.3"
              max="10"
              step="0.1"
              value={beta}
              onChange={(e) => setBeta(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.3</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm font-semibold text-slate-700 mb-2">快速预设</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {presets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => {
                  setAlpha(preset.alpha);
                  setBeta(preset.beta);
                }}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all bg-gradient-to-r ${preset.color} text-white hover:shadow-lg hover:scale-105`}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFill(!showFill)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showFill
                ? 'bg-purple-500 text-white shadow-md'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showFill ? '隐藏填充' : '显示填充'}
          </button>

          <div className="text-sm bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-lg">
            <span className="font-semibold text-slate-700">当前形态：</span>
            <span className="font-bold text-purple-700 ml-1">
              {getDistributionShape(alpha, beta)}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-6">
        {renderPlot()}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-800 mb-3">📊 参数效果说明</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm mb-4">
          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
            <div className="font-semibold text-red-900 mb-1">均值 (红色虚线)</div>
            <div className="text-slate-700">
              <code className="bg-white px-2 py-0.5 rounded font-mono text-xs">
                μ = α / (α + β) = {(alpha / (alpha + beta)).toFixed(3)}
              </code>
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
            <div className="font-semibold text-green-900 mb-1">众数 (绿色虚线)</div>
            <div className="text-slate-700">
              {alpha > 1 && beta > 1 ? (
                <code className="bg-white px-2 py-0.5 rounded font-mono text-xs">
                  mode = (α-1) / (α+β-2) = {((alpha - 1) / (alpha + beta - 2)).toFixed(3)}
                </code>
              ) : (
                <span className="text-xs italic">当α,β &gt; 1时存在</span>
              )}
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="font-semibold text-purple-900 mb-2">💡 参数α的作用</div>
            <ul className="text-slate-700 space-y-1 text-xs">
              <li>• α增大：分布右移，更集中于大值</li>
              <li>• α &lt; 1：左端趋近无穷</li>
              <li>• α = 1：左端有限值</li>
              <li>• α &gt; 1：左端为零</li>
            </ul>
          </div>
          <div className="bg-pink-50 p-4 rounded-lg">
            <div className="font-semibold text-pink-900 mb-2">💡 参数β的作用</div>
            <ul className="text-slate-700 space-y-1 text-xs">
              <li>• β增大：分布左移，更集中于小值</li>
              <li>• β &lt; 1：右端趋近无穷</li>
              <li>• β = 1：右端有限值</li>
              <li>• β &gt; 1：右端为零</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-4 bg-blue-50 p-4 rounded-lg">
          <div className="font-semibold text-blue-900 mb-2">🔢 概率密度函数 (PDF)</div>
          <div className="text-slate-700 text-sm">
            <code className="bg-white px-2 py-1 rounded font-mono text-xs">
              f(x; α, β) = [x^(α-1) × (1-x)^(β-1)] / B(α, β), x ∈ [0,1]
            </code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BetaDistributionExplorer;
