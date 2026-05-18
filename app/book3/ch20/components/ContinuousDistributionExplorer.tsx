'use client';

import React, { useState, useMemo } from 'react';

type ContinuousDistType = 'uniform' | 'normal' | 'exponential';

const ContinuousDistributionExplorer: React.FC = () => {
  const [selectedDist, setSelectedDist] = useState<ContinuousDistType>('normal');
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [a, setA] = useState(2);
  const [b, setB] = useState(8);
  const [lambda, setLambda] = useState(1);

  const generatePdfData = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let xMin = -5;
    let xMax = 10;
    let distName = '';
    let formula = '';

    if (selectedDist === 'uniform') {
      xMin = Math.min(a - 2, 0);
      xMax = Math.max(b + 2, 10);
      distName = '均匀分布';
      formula = `f(x) = 1/(b-a) = 1/${b - a}`;
      
      for (let x = xMin; x <= xMax; x += 0.1) {
        const y = (x >= a && x <= b) ? 1 / (b - a) : 0;
        points.push({ x, y });
      }
    } else if (selectedDist === 'normal') {
      xMin = mu - 4 * sigma;
      xMax = mu + 4 * sigma;
      distName = '正态分布';
      formula = `N(${mu}, ${sigma.toFixed(1)}²)`;
      
      for (let x = xMin; x <= xMax; x += 0.1) {
        const y = (1 / (sigma * Math.sqrt(2 * Math.PI))) * 
                  Math.exp(-Math.pow(x - mu, 2) / (2 * sigma * sigma));
        points.push({ x, y });
      }
    } else if (selectedDist === 'exponential') {
      xMin = 0;
      xMax = 5 / lambda;
      distName = '指数分布';
      formula = `f(x) = λe^(-λx), λ = ${lambda}`;
      
      for (let x = xMin; x <= xMax; x += 0.1) {
        const y = x >= 0 ? lambda * Math.exp(-lambda * x) : 0;
        points.push({ x, y });
      }
    }

    const maxY = Math.max(...points.map(p => p.y));
    return { points, xMin, xMax, maxY, distName, formula };
  }, [selectedDist, mu, sigma, a, b, lambda]);

  const { expectation, variance } = useMemo(() => {
    let exp = 0;
    let vari = 0;

    if (selectedDist === 'uniform') {
      exp = (a + b) / 2;
      vari = Math.pow(b - a, 2) / 12;
    } else if (selectedDist === 'normal') {
      exp = mu;
      vari = sigma * sigma;
    } else if (selectedDist === 'exponential') {
      exp = 1 / lambda;
      vari = 1 / (lambda * lambda);
    }

    return { expectation: exp, variance: vari };
  }, [selectedDist, mu, sigma, a, b, lambda]);

  const { points, xMin, xMax, maxY, distName, formula } = generatePdfData;

  return (
    <div className="w-full bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">连续型分布探索器</h3>
        <p className="text-slate-600">探索不同连续型分布的概率密度函数形态</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => setSelectedDist('uniform')}
          className={`p-4 rounded-lg font-semibold transition-all ${
            selectedDist === 'uniform'
              ? 'bg-blue-500 text-white shadow-lg scale-105'
              : 'bg-white text-slate-700 hover:bg-blue-50'
          }`}
        >
          <div className="text-lg mb-1">均匀分布</div>
          <div className="text-xs opacity-80">U(a, b)</div>
        </button>

        <button
          onClick={() => setSelectedDist('normal')}
          className={`p-4 rounded-lg font-semibold transition-all ${
            selectedDist === 'normal'
              ? 'bg-indigo-500 text-white shadow-lg scale-105'
              : 'bg-white text-slate-700 hover:bg-indigo-50'
          }`}
        >
          <div className="text-lg mb-1">正态分布</div>
          <div className="text-xs opacity-80">N(μ, σ²)</div>
        </button>

        <button
          onClick={() => setSelectedDist('exponential')}
          className={`p-4 rounded-lg font-semibold transition-all ${
            selectedDist === 'exponential'
              ? 'bg-teal-500 text-white shadow-lg scale-105'
              : 'bg-white text-slate-700 hover:bg-teal-50'
          }`}
        >
          <div className="text-lg mb-1">指数分布</div>
          <div className="text-xs opacity-80">Exp(λ)</div>
        </button>
      </div>

      {selectedDist === 'uniform' && (
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              左端点 a = {a}
            </label>
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={a}
              onChange={(e) => setA(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              右端点 b = {b}
            </label>
            <input
              type="range"
              min={a + 1}
              max="12"
              step="0.5"
              value={b}
              onChange={(e) => setB(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      )}

      {selectedDist === 'normal' && (
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              均值 μ = {mu}
            </label>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.5"
              value={mu}
              onChange={(e) => setMu(parseFloat(e.target.value))}
              className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              标准差 σ = {sigma.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      )}

      {selectedDist === 'exponential' && (
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            速率参数 λ = {lambda.toFixed(1)}
          </label>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={lambda}
            onChange={(e) => setLambda(parseFloat(e.target.value))}
            className="w-full h-2 bg-teal-200 rounded-lg appearance-none cursor-pointer"
          />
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

        <svg viewBox="0 0 1000 450" className="w-full h-auto border border-slate-200 rounded">
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
            {distName} - 概率密度函数
          </text>
          <text x="500" y="55" className="text-sm fill-slate-600" textAnchor="middle">
            {formula}
          </text>

          <g transform="translate(80, 380)">
            <line x1="0" y1="0" x2="840" y2="0" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="0" y1="0" x2="0" y2="-300" stroke="#cbd5e1" strokeWidth="2" />

            <text x="420" y="35" className="text-sm fill-slate-600" textAnchor="middle">
              x
            </text>
            <text x="-30" y="-150" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -30, -150)">
              f(x)
            </text>

            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const x = xMin + frac * (xMax - xMin);
              return (
                <g key={frac}>
                  <line 
                    x1={frac * 840} 
                    y1="0" 
                    x2={frac * 840} 
                    y2="5" 
                    stroke="#94a3b8" 
                    strokeWidth="1"
                  />
                  <text 
                    x={frac * 840} 
                    y="20" 
                    className="text-xs fill-slate-600" 
                    textAnchor="middle"
                  >
                    {x.toFixed(1)}
                  </text>
                </g>
              );
            })}

            <polyline
              points={points.map(p => {
                const x = ((p.x - xMin) / (xMax - xMin)) * 840;
                const y = -(p.y / maxY) * 280;
                return `${x},${y}`;
              }).join(' ')}
              fill="none"
              stroke="#0891b2"
              strokeWidth="3"
              className="transition-all duration-500"
            />

            <path
              d={`M 0,0 L ${points.map(p => {
                const x = ((p.x - xMin) / (xMax - xMin)) * 840;
                const y = -(p.y / maxY) * 280;
                return `${x},${y}`;
              }).join(' L ')} L 840,0 Z`}
              fill="url(#areaGradient)"
            />

            <line
              x1={((expectation - xMin) / (xMax - xMin)) * 840}
              y1="0"
              x2={((expectation - xMin) / (xMax - xMin)) * 840}
              y2="-290"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
            <text
              x={((expectation - xMin) / (xMax - xMin)) * 840}
              y="-295"
              className="text-xs font-semibold fill-red-600"
              textAnchor="middle"
            >
              μ = {expectation.toFixed(2)}
            </text>

            {selectedDist === 'normal' && (
              <>
                <line
                  x1={((expectation - Math.sqrt(variance) - xMin) / (xMax - xMin)) * 840}
                  y1="0"
                  x2={((expectation - Math.sqrt(variance) - xMin) / (xMax - xMin)) * 840}
                  y2="-280"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="3,3"
                />
                <line
                  x1={((expectation + Math.sqrt(variance) - xMin) / (xMax - xMin)) * 840}
                  y1="0"
                  x2={((expectation + Math.sqrt(variance) - xMin) / (xMax - xMin)) * 840}
                  y2="-280"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="3,3"
                />
                <text
                  x={((expectation - Math.sqrt(variance) - xMin) / (xMax - xMin)) * 840}
                  y="-285"
                  className="text-xs fill-orange-600"
                  textAnchor="middle"
                >
                  μ-σ
                </text>
                <text
                  x={((expectation + Math.sqrt(variance) - xMin) / (xMax - xMin)) * 840}
                  y="-285"
                  className="text-xs fill-orange-600"
                  textAnchor="middle"
                >
                  μ+σ
                </text>
              </>
            )}
          </g>
        </svg>
      </div>

      <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold text-slate-800 mb-2">💡 分布特性</h4>
        {selectedDist === 'uniform' && (
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 在 [a, b] 区间内概率密度恒定，区间外为 0</li>
            <li>• 期望位于区间中点 (a+b)/2</li>
            <li>• 区间越大，方差越大，分布越分散</li>
          </ul>
        )}
        {selectedDist === 'normal' && (
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 钟形对称曲线，关于均值 μ 对称</li>
            <li>• σ 越大，曲线越平坦，数据越分散</li>
            <li>• 约 68% 的数据在 μ±σ 范围内，95% 在 μ±2σ 内</li>
          </ul>
        )}
        {selectedDist === 'exponential' && (
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 描述事件发生的时间间隔</li>
            <li>• 具有无记忆性：P(X&gt;s+t | X&gt;s) = P(X&gt;t)</li>
            <li>• λ 越大，事件发生越频繁，期望等待时间越短</li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default ContinuousDistributionExplorer;
