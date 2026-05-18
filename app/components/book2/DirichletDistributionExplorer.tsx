'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const DirichletDistributionExplorer: React.FC = () => {
  const [alpha1, setAlpha1] = useState(2);
  const [alpha2, setAlpha2] = useState(2);
  const [alpha3, setAlpha3] = useState(2);
  const [numSamples, setNumSamples] = useState(100);
  const [showContour, setShowContour] = useState(true);

  const gammaRandom = (alpha: number): number => {
    if (alpha < 1) {
      return gammaRandom(alpha + 1) * Math.pow(Math.random(), 1 / alpha);
    }
    
    const d = alpha - 1 / 3;
    const c = 1 / Math.sqrt(9 * d);
    
    while (true) {
      let x, v;
      do {
        x = Math.sqrt(-2 * Math.log(Math.random())) * Math.cos(2 * Math.PI * Math.random());
        v = 1 + c * x;
      } while (v <= 0);
      
      v = v * v * v;
      const u = Math.random();
      
      if (u < 1 - 0.0331 * x * x * x * x) {
        return d * v;
      }
      
      if (Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) {
        return d * v;
      }
    }
  };

  const sampleDirichlet = (alphas: number[]): number[] => {
    const gammas = alphas.map(alpha => gammaRandom(alpha));
    const sum = gammas.reduce((a, b) => a + b, 0);
    return gammas.map(g => g / sum);
  };

  const dirichletSamples = useMemo(() => {
    const samples: Array<{ x: number; y: number; z: number }> = [];
    const alphas = [alpha1, alpha2, alpha3];
    
    for (let i = 0; i < numSamples; i++) {
      const [x, y, z] = sampleDirichlet(alphas);
      samples.push({ x, y, z });
    }
    
    return samples;
  }, [alpha1, alpha2, alpha3, numSamples]);

  const barycentricToCartesian = (x: number, y: number, z: number) => {
    const cartX = 0.5 * (2 * y + z);
    const cartY = (Math.sqrt(3) / 2) * z;
    return { x: cartX, y: cartY };
  };

  const renderTernaryPlot = () => {
    const width = 600;
    const height = 550;
    const scale = 400;
    const centerX = width / 2;
    const centerY = height - 80;

    const vertices = [
      { x: centerX, y: centerY - scale * Math.sqrt(3) / 2, label: 'α₃' },
      { x: centerX - scale / 2, y: centerY, label: 'α₁' },
      { x: centerX + scale / 2, y: centerY, label: 'α₂' }
    ];

    const toScreen = (bary: { x: number; y: number; z: number }) => {
      const cart = barycentricToCartesian(bary.x, bary.y, bary.z);
      return {
        x: centerX + (cart.x - 0.5) * scale,
        y: centerY - cart.y * scale
      };
    };

    const getColorForPoint = (x: number, y: number, z: number): string => {
      const r = Math.round(x * 255);
      const g = Math.round(y * 255);
      const b = Math.round(z * 255);
      return `rgb(${r}, ${g}, ${b})`;
    };

    return (
      <svg width={width} height={height} className="mx-auto bg-white rounded-lg border border-slate-200">
        <defs>
          <linearGradient id="dirichletGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Triangle background with subtle gradient */}
        <polygon
          points={vertices.map(v => `${v.x},${v.y}`).join(' ')}
          fill="url(#dirichletGradient1)"
          opacity="0.1"
          stroke="#94A3B8"
          strokeWidth="3"
        />

        {/* Grid lines */}
        {showContour && [0.2, 0.4, 0.6, 0.8].map((level) => (
          <g key={`grid-${level}`} opacity="0.3">
            {/* Lines parallel to each edge */}
            <line
              x1={vertices[1].x + (vertices[2].x - vertices[1].x) * level}
              y1={vertices[1].y + (vertices[2].y - vertices[1].y) * level}
              x2={vertices[0].x + (vertices[2].x - vertices[0].x) * level}
              y2={vertices[0].y + (vertices[2].y - vertices[0].y) * level}
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="3,3"
            />
            <line
              x1={vertices[0].x + (vertices[1].x - vertices[0].x) * level}
              y1={vertices[0].y + (vertices[1].y - vertices[0].y) * level}
              x2={vertices[1].x + (vertices[2].x - vertices[1].x) * level}
              y2={vertices[1].y + (vertices[2].y - vertices[1].y) * level}
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="3,3"
            />
            <line
              x1={vertices[0].x + (vertices[2].x - vertices[0].x) * level}
              y1={vertices[0].y + (vertices[2].y - vertices[0].y) * level}
              x2={vertices[2].x + (vertices[1].x - vertices[2].x) * level}
              y2={vertices[2].y + (vertices[1].y - vertices[2].y) * level}
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="3,3"
            />
          </g>
        ))}

        {/* Sample points */}
        {dirichletSamples.map((sample, idx) => {
          const pos = toScreen(sample);
          return (
            <motion.circle
              key={`sample-${idx}`}
              cx={pos.x}
              cy={pos.y}
              r={4}
              fill={getColorForPoint(sample.x, sample.y, sample.z)}
              stroke="#ffffff"
              strokeWidth="1"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.7, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.01 }}
            />
          );
        })}

        {/* Vertices and labels */}
        {vertices.map((vertex, idx) => (
          <g key={`vertex-${idx}`}>
            <circle
              cx={vertex.x}
              cy={vertex.y}
              r={8}
              fill="#1E293B"
              stroke="#ffffff"
              strokeWidth="3"
            />
            <text
              x={vertex.x}
              y={vertex.y + (idx === 0 ? -20 : 30)}
              textAnchor="middle"
              className="text-lg fill-slate-800 font-bold"
            >
              {vertex.label}
            </text>
          </g>
        ))}

        {/* Title */}
        <text
          x={width / 2}
          y={25}
          textAnchor="middle"
          className="text-base fill-slate-800 font-bold"
        >
          Dirichlet Distribution Ternary Plot
        </text>

        {/* Legend for grid lines */}
        {showContour && (
          <g>
            <text x={20} y={height - 20} className="text-xs fill-slate-600">
              网格线表示等值线
            </text>
          </g>
        )}
      </svg>
    );
  };

  const renderParameterInfo = () => {
    const sum = alpha1 + alpha2 + alpha3;
    const mean1 = alpha1 / sum;
    const mean2 = alpha2 / sum;
    const mean3 = alpha3 / sum;

    return (
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <div className="font-semibold text-red-900 mb-1">分量 1</div>
          <div className="text-sm text-slate-700">
            <div>α₁ = {alpha1}</div>
            <div className="text-xs text-slate-600 mt-1">期望: {mean1.toFixed(3)}</div>
          </div>
        </div>

        <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
          <div className="font-semibold text-amber-900 mb-1">分量 2</div>
          <div className="text-sm text-slate-700">
            <div>α₂ = {alpha2}</div>
            <div className="text-xs text-slate-600 mt-1">期望: {mean2.toFixed(3)}</div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <div className="font-semibold text-blue-900 mb-1">分量 3</div>
          <div className="text-sm text-slate-700">
            <div>α₃ = {alpha3}</div>
            <div className="text-xs text-slate-600 mt-1">期望: {mean3.toFixed(3)}</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            △
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Dirichlet 分布探索器</h3>
            <p className="text-slate-600">多元概率分布的三元图可视化</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
        <h4 className="font-semibold text-slate-800 mb-4">参数设置</h4>
        
        <div className="space-y-4 mb-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-red-700">
                α₁ (第一分量)
              </label>
              <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-mono">
                {alpha1}
              </span>
            </div>
            <input
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={alpha1}
              onChange={(e) => setAlpha1(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-amber-700">
                α₂ (第二分量)
              </label>
              <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-xs font-mono">
                {alpha2}
              </span>
            </div>
            <input
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={alpha2}
              onChange={(e) => setAlpha2(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-blue-700">
                α₃ (第三分量)
              </label>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-mono">
                {alpha3}
              </span>
            </div>
            <input
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={alpha3}
              onChange={(e) => setAlpha3(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700">
                样本数量
              </label>
              <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs font-mono">
                {numSamples}
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="500"
              step="50"
              value={numSamples}
              onChange={(e) => setNumSamples(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowContour(!showContour)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showContour
                ? 'bg-teal-500 text-white shadow-md'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showContour ? '隐藏网格' : '显示网格'}
          </button>

          <button
            onClick={() => {
              setAlpha1(2);
              setAlpha2(2);
              setAlpha3(2);
              setNumSamples(100);
            }}
            className="px-4 py-2 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-700 transition-all"
          >
            重置参数
          </button>
        </div>
      </div>

      <div className="mb-6">
        {renderTernaryPlot()}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-800 mb-3">📊 分布参数信息</h4>
        
        {renderParameterInfo()}

        <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
            <div className="font-semibold text-indigo-900 mb-2">🎯 Dirichlet 分布</div>
            <ul className="text-slate-700 space-y-1 text-xs">
              <li>• Beta分布的多元推广</li>
              <li>• 输出K个概率值，和为1</li>
              <li>• 用于表示概率分布的分布</li>
              <li>• α参数控制集中程度</li>
            </ul>
          </div>

          <div className="bg-rose-50 p-4 rounded-lg border-l-4 border-rose-500">
            <div className="font-semibold text-rose-900 mb-2">💡 应用场景</div>
            <ul className="text-slate-700 space-y-1 text-xs">
              <li>• 主题模型 (LDA)</li>
              <li>• 贝叶斯推断的先验</li>
              <li>• 多分类问题</li>
              <li>• 文档分类与聚类</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
          <div className="font-semibold text-slate-800 mb-2">📐 三元图说明</div>
          <div className="text-xs text-slate-700 space-y-1">
            <p>• 三角形的每个顶点代表一个分量取值为1的情况</p>
            <p>• 点在三角形内的位置表示三个分量的相对大小</p>
            <p>• 点的颜色使用RGB映射，对应三个分量的值</p>
            <p>• α值越大，样本越集中在对应顶点附近</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DirichletDistributionExplorer;
