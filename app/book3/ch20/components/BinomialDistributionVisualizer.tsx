'use client';

import React, { useState, useMemo } from 'react';

const BinomialDistributionVisualizer: React.FC = () => {
  const [n, setN] = useState(20);
  const [p, setP] = useState(0.5);
  const [showCumulative, setShowCumulative] = useState(false);

  const factorial = (num: number): number => {
    if (num <= 1) return 1;
    return num * factorial(num - 1);
  };

  const binomialCoefficient = (n: number, k: number): number => {
    if (k > n) return 0;
    return factorial(n) / (factorial(k) * factorial(n - k));
  };

  const binomialProbability = (n: number, k: number, p: number): number => {
    return binomialCoefficient(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  };

  const { probabilities, maxProb, expectation, variance } = useMemo(() => {
    const probs: number[] = [];
    let maxP = 0;
    
    for (let k = 0; k <= n; k++) {
      const prob = binomialProbability(n, k, p);
      probs.push(prob);
      maxP = Math.max(maxP, prob);
    }
    
    const exp = n * p;
    const vari = n * p * (1 - p);
    
    return { 
      probabilities: probs, 
      maxProb: maxP,
      expectation: exp,
      variance: vari
    };
  }, [n, p]);

  const cumulativeProbabilities = useMemo(() => {
    const cumProbs: number[] = [];
    let sum = 0;
    for (let k = 0; k <= n; k++) {
      sum += probabilities[k];
      cumProbs.push(sum);
    }
    return cumProbs;
  }, [probabilities, n]);

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">二项分布交互可视化</h3>
        <p className="text-slate-600">调整参数 n（试验次数）和 p（成功概率），观察二项分布的形态变化</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            试验次数 n = {n}
          </label>
          <input
            type="range"
            min="5"
            max="50"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>5</span>
            <span>50</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            成功概率 p = {p.toFixed(2)}
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={p}
            onChange={(e) => setP(parseFloat(e.target.value))}
            className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0.00</span>
            <span>1.00</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => setShowCumulative(!showCumulative)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showCumulative 
                ? 'bg-green-500 text-white' 
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {showCumulative ? '累积分布函数 (CDF)' : '概率质量函数 (PMF)'}
          </button>
          
          <div className="flex-1 grid grid-cols-3 gap-2 text-sm">
            <div className="bg-blue-50 p-2 rounded">
              <div className="text-xs text-slate-600">期望 E(X)</div>
              <div className="font-bold text-blue-700">{expectation.toFixed(2)}</div>
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <div className="text-xs text-slate-600">方差 Var(X)</div>
              <div className="font-bold text-purple-700">{variance.toFixed(2)}</div>
            </div>
            <div className="bg-green-50 p-2 rounded">
              <div className="text-xs text-slate-600">标准差 σ</div>
              <div className="font-bold text-green-700">{Math.sqrt(variance).toFixed(2)}</div>
            </div>
          </div>
        </div>

        <svg viewBox="0 0 1000 400" className="w-full h-auto border border-slate-200 rounded">
          <defs>
            <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          <g transform="translate(60, 350)">
            <line x1="0" y1="0" x2="880" y2="0" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="0" y1="0" x2="0" y2="-300" stroke="#cbd5e1" strokeWidth="2" />

            <text x="440" y="40" className="text-sm fill-slate-600" textAnchor="middle">
              成功次数 k
            </text>
            <text x="-30" y="-150" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -30, -150)">
              {showCumulative ? 'P(X ≤ k)' : 'P(X = k)'}
            </text>

            {[0, Math.floor(n/4), Math.floor(n/2), Math.floor(3*n/4), n].map((k) => (
              <g key={k}>
                <line 
                  x1={(k / n) * 860} 
                  y1="0" 
                  x2={(k / n) * 860} 
                  y2="5" 
                  stroke="#94a3b8" 
                  strokeWidth="1"
                />
                <text 
                  x={(k / n) * 860} 
                  y="20" 
                  className="text-xs fill-slate-600" 
                  textAnchor="middle"
                >
                  {k}
                </text>
              </g>
            ))}

            {(showCumulative ? cumulativeProbabilities : probabilities).map((prob, k) => {
              const barWidth = n <= 20 ? 30 : n <= 35 ? 20 : 15;
              const x = (k / n) * 860 - barWidth / 2;
              const maxValue = showCumulative ? 1 : maxProb;
              const height = (prob / maxValue) * 280;
              const isNearMean = Math.abs(k - expectation) < Math.sqrt(variance);

              return (
                <g key={k}>
                  <rect
                    x={x}
                    y={-height}
                    width={barWidth}
                    height={height}
                    fill={isNearMean ? 'url(#barGradient)' : '#94a3b8'}
                    stroke={isNearMean ? '#1e40af' : '#64748b'}
                    strokeWidth="1"
                    opacity={isNearMean ? 1 : 0.4}
                  />
                  {n <= 20 && (
                    <text
                      x={(k / n) * 860}
                      y={-height - 5}
                      className="text-xs fill-slate-700"
                      textAnchor="middle"
                    >
                      {prob.toFixed(3)}
                    </text>
                  )}
                </g>
              );
            })}

            <line
              x1={(expectation / n) * 860}
              y1="0"
              x2={(expectation / n) * 860}
              y2="-290"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
            <text
              x={(expectation / n) * 860}
              y="-295"
              className="text-xs font-semibold fill-red-600"
              textAnchor="middle"
            >
              μ = {expectation.toFixed(1)}
            </text>
          </g>
        </svg>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
        <h4 className="font-semibold text-slate-800 mb-2">💡 观察要点</h4>
        <ul className="text-sm text-slate-700 space-y-1">
          <li>• 当 p = 0.5 时，分布对称；p ≠ 0.5 时，分布偏斜</li>
          <li>• n 增大时，分布更接近正态分布（中心极限定理）</li>
          <li>• 高亮区域表示在 μ ± σ 范围内的数值</li>
          <li>• 红色虚线标记期望值（均值）位置</li>
        </ul>
      </div>
    </div>
  );
};

export default BinomialDistributionVisualizer;
