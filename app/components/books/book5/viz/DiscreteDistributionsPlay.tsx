'use client';
import React, { useState, useMemo } from 'react';

type DistType = 'uniform' | 'bernoulli' | 'binomial' | 'poisson';

export default function DiscreteDistributionsPlay() {
  const [distType, setDistType] = useState<DistType>('binomial');
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.5);
  const [lambda, setLambda] = useState(3);
  const [k, setK] = useState(10);

  const pmf = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    
    switch (distType) {
      case 'uniform':
        for (let i = 0; i <= k; i++) {
          points.push({ x: i, y: 1 / (k + 1) });
        }
        break;
      case 'bernoulli':
        points.push({ x: 0, y: 1 - p });
        points.push({ x: 1, y: p });
        break;
      case 'binomial':
        for (let i = 0; i <= n; i++) {
          const prob = binomialPMF(n, i, p);
          points.push({ x: i, y: prob });
        }
        break;
      case 'poisson':
        for (let i = 0; i <= 20; i++) {
          const prob = poissonPMF(lambda, i);
          points.push({ x: i, y: prob });
        }
        break;
    }
    return points;
  }, [distType, n, p, lambda, k]);

  const binomialPMF = (n: number, k: number, p: number) => {
    return combination(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  };

  const combination = (n: number, k: number) => {
    if (k > n) return 0;
    let result = 1;
    for (let i = 0; i < k; i++) {
      result *= (n - i) / (i + 1);
    }
    return result;
  };

  const poissonPMF = (lambda: number, k: number) => {
    return (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
  };

  const factorial = (n: number): number => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  const maxY = Math.max(...pmf.map(p => p.y));

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">📊 Discrete Probability Distributions</h3>
        <p className="text-sm text-slate-600">Explore common discrete distributions</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {[
          { key: 'uniform', label: 'Uniform' },
          { key: 'bernoulli', label: 'Bernoulli' },
          { key: 'binomial', label: 'Binomial' },
          { key: 'poisson', label: 'Poisson' }
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setDistType(key as DistType)}
            className={`py-3 px-2 rounded-lg text-sm font-medium transition-all ${
              distType === key ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bg-slate-50 rounded-xl p-4 mb-4">
        {distType === 'uniform' && (
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Number of outcomes k: {k}</label>
            <input type="range" min="5" max="20" value={k} onChange={(e) => setK(parseInt(e.target.value))} className="w-full" />
          </div>
        )}
        
        {distType === 'bernoulli' && (
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Probability p: {p.toFixed(2)}</label>
            <input type="range" min="0" max="1" step="0.01" value={p} onChange={(e) => setP(parseFloat(e.target.value))} className="w-full" />
          </div>
        )}
        
        {distType === 'binomial' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Trials n: {n}</label>
              <input type="range" min="1" max="30" value={n} onChange={(e) => setN(parseInt(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Probability p: {p.toFixed(2)}</label>
              <input type="range" min="0" max="1" step="0.01" value={p} onChange={(e) => setP(parseFloat(e.target.value))} className="w-full" />
            </div>
          </div>
        )}
        
        {distType === 'poisson' && (
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Rate λ: {lambda.toFixed(1)}</label>
            <input type="range" min="0.5" max="10" step="0.5" value={lambda} onChange={(e) => setLambda(parseFloat(e.target.value))} className="w-full" />
          </div>
        )}
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6">
        <h4 className="font-bold mb-4 text-slate-800">Probability Mass Function (PMF)</h4>
        <svg width="100%" height="250" viewBox="0 0 600 250" className="bg-white rounded-lg">
          <line x1="50" y1="200" x2="550" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="200" x2="50" y2="20" stroke="#475569" strokeWidth="2" />
          
          {pmf.map((point, i) => {
            const x = 50 + (point.x / Math.max(...pmf.map(p => p.x))) * 500;
            const y = 200 - (point.y / maxY) * 170;
            return (
              <g key={i}>
                <line x1={x} y1="200" x2={x} y2={y} stroke="#3b82f6" strokeWidth="3" />
                <circle cx={x} cy={y} r="4" fill="#3b82f6" />
              </g>
            );
          })}
          
          <text x="300" y="235" textAnchor="middle" className="text-sm fill-slate-600 font-medium">k</text>
          <text x="25" y="110" textAnchor="middle" className="text-sm fill-slate-600 font-medium" transform="rotate(-90 25 110)">P(X=k)</text>
        </svg>
      </div>
    </div>
  );
}
