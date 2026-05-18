'use client';

import React, { useState, useMemo } from 'react';

type DistributionType = 'bernoulli' | 'poisson' | 'geometric';

const DiscreteDistributionComparison: React.FC = () => {
  const [selectedDist, setSelectedDist] = useState<DistributionType>('poisson');
  const [lambda, setLambda] = useState(5);
  const [p, setP] = useState(0.3);

  const factorial = (n: number): number => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  const { probabilities, expectation, variance, distName } = useMemo(() => {
    const probs: number[] = [];
    let exp = 0;
    let vari = 0;
    let name = '';

    if (selectedDist === 'bernoulli') {
      probs.push(1 - p, p);
      exp = p;
      vari = p * (1 - p);
      name = '伯努利分布';
    } else if (selectedDist === 'poisson') {
      for (let k = 0; k <= 20; k++) {
        const prob = Math.pow(lambda, k) * Math.exp(-lambda) / factorial(k);
        probs.push(prob);
      }
      exp = lambda;
      vari = lambda;
      name = '泊松分布';
    } else if (selectedDist === 'geometric') {
      for (let k = 1; k <= 20; k++) {
        const prob = Math.pow(1 - p, k - 1) * p;
        probs.push(prob);
      }
      exp = 1 / p;
      vari = (1 - p) / (p * p);
      name = '几何分布';
    }

    return { probabilities: probs, expectation: exp, variance: vari, distName: name };
  }, [selectedDist, lambda, p]);

  const maxProb = Math.max(...probabilities);

  return (
    <div className="w-full bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">离散型分布对比</h3>
        <p className="text-slate-600">选择不同的离散型分布，观察它们的概率质量函数形态</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => setSelectedDist('bernoulli')}
          className={`p-4 rounded-lg font-semibold transition-all ${
            selectedDist === 'bernoulli'
              ? 'bg-blue-500 text-white shadow-lg scale-105'
              : 'bg-white text-slate-700 hover:bg-blue-50'
          }`}
        >
          <div className="text-lg mb-1">伯努利分布</div>
          <div className="text-xs opacity-80">单次试验</div>
        </button>

        <button
          onClick={() => setSelectedDist('poisson')}
          className={`p-4 rounded-lg font-semibold transition-all ${
            selectedDist === 'poisson'
              ? 'bg-green-500 text-white shadow-lg scale-105'
              : 'bg-white text-slate-700 hover:bg-green-50'
          }`}
        >
          <div className="text-lg mb-1">泊松分布</div>
          <div className="text-xs opacity-80">稀有事件</div>
        </button>

        <button
          onClick={() => setSelectedDist('geometric')}
          className={`p-4 rounded-lg font-semibold transition-all ${
            selectedDist === 'geometric'
              ? 'bg-orange-500 text-white shadow-lg scale-105'
              : 'bg-white text-slate-700 hover:bg-orange-50'
          }`}
        >
          <div className="text-lg mb-1">几何分布</div>
          <div className="text-xs opacity-80">首次成功</div>
        </button>
      </div>

      {selectedDist === 'poisson' && (
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            平均发生率 λ = {lambda}
          </label>
          <input
            type="range"
            min="1"
            max="15"
            value={lambda}
            onChange={(e) => setLambda(parseInt(e.target.value))}
            className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>1</span>
            <span>15</span>
          </div>
        </div>
      )}

      {(selectedDist === 'bernoulli' || selectedDist === 'geometric') && (
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            成功概率 p = {p.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.05"
            value={p}
            onChange={(e) => setP(parseFloat(e.target.value))}
            className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0.1</span>
            <span>0.9</span>
          </div>
        </div>
      )}

      <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-blue-50 p-3 rounded-lg text-center">
            <div className="text-xs text-slate-600 mb-1">期望 E(X)</div>
            <div className="text-xl font-bold text-blue-700">{expectation.toFixed(2)}</div>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg text-center">
            <div className="text-xs text-slate-600 mb-1">方差 Var(X)</div>
            <div className="text-xl font-bold text-purple-700">{variance.toFixed(2)}</div>
          </div>
          <div className="bg-green-50 p-3 rounded-lg text-center">
            <div className="text-xs text-slate-600 mb-1">标准差 σ</div>
            <div className="text-xl font-bold text-green-700">{Math.sqrt(variance).toFixed(2)}</div>
          </div>
        </div>

        <svg viewBox="0 0 1000 400" className="w-full h-auto border border-slate-200 rounded">
          <defs>
            <linearGradient id="distGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
            {distName} - 概率质量函数
          </text>

          <g transform="translate(80, 350)">
            <line x1="0" y1="0" x2="840" y2="0" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="0" y1="0" x2="0" y2="-280" stroke="#cbd5e1" strokeWidth="2" />

            <text x="420" y="40" className="text-sm fill-slate-600" textAnchor="middle">
              {selectedDist === 'bernoulli' ? '取值' : selectedDist === 'geometric' ? '首次成功的试验次数 k' : '事件发生次数 k'}
            </text>
            <text x="-30" y="-140" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -30, -140)">
              概率 P(X = k)
            </text>

            {probabilities.map((prob, k) => {
              const barWidth = selectedDist === 'bernoulli' ? 150 : 35;
              const spacing = selectedDist === 'bernoulli' ? 210 : 40;
              const x = k * spacing + (selectedDist === 'geometric' ? 40 : 0);
              const height = (prob / maxProb) * 260;

              return (
                <g key={k}>
                  <rect
                    x={x}
                    y={-height}
                    width={barWidth}
                    height={height}
                    fill="url(#distGradient)"
                    stroke="#059669"
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                  <text
                    x={x + barWidth / 2}
                    y={-height - 5}
                    className="text-xs fill-slate-700 font-semibold"
                    textAnchor="middle"
                  >
                    {prob.toFixed(3)}
                  </text>
                  <text
                    x={x + barWidth / 2}
                    y="20"
                    className="text-xs fill-slate-600"
                    textAnchor="middle"
                  >
                    {selectedDist === 'geometric' ? k + 1 : k}
                  </text>
                </g>
              );
            })}

            {selectedDist !== 'bernoulli' && (
              <>
                <line
                  x={(selectedDist === 'geometric' ? expectation - 1 : expectation) * 40 + 17.5}
                  y="0"
                  x2={(selectedDist === 'geometric' ? expectation - 1 : expectation) * 40 + 17.5}
                  y2="-270"
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
                <text
                  x={(selectedDist === 'geometric' ? expectation - 1 : expectation) * 40 + 17.5}
                  y="-275"
                  className="text-xs font-semibold fill-red-600"
                  textAnchor="middle"
                >
                  E(X) = {expectation.toFixed(2)}
                </text>
              </>
            )}
          </g>
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className={`p-4 rounded-lg ${selectedDist === 'bernoulli' ? 'bg-blue-100 border-2 border-blue-500' : 'bg-white'}`}>
          <h4 className="font-semibold text-blue-900 mb-2">伯努利分布</h4>
          <div className="text-sm text-slate-700 space-y-1">
            <div>• P(X=1) = p</div>
            <div>• E(X) = p</div>
            <div>• Var(X) = p(1-p)</div>
          </div>
        </div>

        <div className={`p-4 rounded-lg ${selectedDist === 'poisson' ? 'bg-green-100 border-2 border-green-500' : 'bg-white'}`}>
          <h4 className="font-semibold text-green-900 mb-2">泊松分布</h4>
          <div className="text-sm text-slate-700 space-y-1">
            <div>• P(X=k) = λᵏe⁻λ/k!</div>
            <div>• E(X) = λ</div>
            <div>• Var(X) = λ</div>
          </div>
        </div>

        <div className={`p-4 rounded-lg ${selectedDist === 'geometric' ? 'bg-orange-100 border-2 border-orange-500' : 'bg-white'}`}>
          <h4 className="font-semibold text-orange-900 mb-2">几何分布</h4>
          <div className="text-sm text-slate-700 space-y-1">
            <div>• P(X=k) = (1-p)ᵏ⁻¹p</div>
            <div>• E(X) = 1/p</div>
            <div>• Var(X) = (1-p)/p²</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscreteDistributionComparison;
