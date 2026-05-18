'use client';
import React, { useState, useMemo } from 'react';

type DistType = 'uniform' | 'normal' | 'exponential' | 'beta';

export default function ContinuousDistributionsPlay() {
  const [distType, setDistType] = useState<DistType>('normal');
  const [a, setA] = useState(0);
  const [b, setB] = useState(5);
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [lambda, setLambda] = useState(1);
  const [alpha, setAlpha] = useState(2);
  const [beta, setBeta] = useState(5);

  const betaFunction = (a: number, b: number) => {
    return Math.exp(
      Math.log(Math.abs(gamma(a))) + 
      Math.log(Math.abs(gamma(b))) - 
      Math.log(Math.abs(gamma(a + b)))
    );
  };

  const gamma = (z: number) => {
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    let x = 0.99999999999980993;
    const coef = [676.5203681218851, -1259.1392167224028, 771.32342877765313, 
                  -176.61502916214059, 12.507343278686905, -0.13857109526572012];
    for (let i = 0; i < coef.length; i++) {
      x += coef[i] / (z + i + 1);
    }
    const t = z + coef.length - 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  };

  const pdf = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;
    let xMin, xMax;
    
    switch (distType) {
      case 'uniform': xMin = a - 1; xMax = b + 1; break;
      case 'normal': xMin = mu - 4 * sigma; xMax = mu + 4 * sigma; break;
      case 'exponential': xMin = 0; xMax = 5 / lambda; break;
      case 'beta': xMin = 0; xMax = 1; break;
    }
    
    for (let i = 0; i <= numPoints; i++) {
      const x = xMin + (xMax - xMin) * i / numPoints;
      let y = 0;
      
      switch (distType) {
        case 'uniform': y = (x >= a && x <= b) ? 1 / (b - a) : 0; break;
        case 'normal': y = (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2)); break;
        case 'exponential': y = x >= 0 ? lambda * Math.exp(-lambda * x) : 0; break;
        case 'beta':
          if (x > 0 && x < 1) {
            y = (Math.pow(x, alpha - 1) * Math.pow(1 - x, beta - 1)) / betaFunction(alpha, beta);
          }
          break;
      }
      points.push({ x, y });
    }
    return points;
  }, [distType, a, b, mu, sigma, lambda, alpha, beta]);

  const maxY = Math.max(...pdf.map(p => p.y));
  const xExtent = [Math.min(...pdf.map(p => p.x)), Math.max(...pdf.map(p => p.x))];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">📊 Continuous Probability Distributions</h3>
        <p className="text-sm text-slate-600">Explore common continuous distributions and their probability density functions</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {[
          { key: 'uniform', label: 'Uniform', color: 'blue' },
          { key: 'normal', label: 'Normal', color: 'green' },
          { key: 'exponential', label: 'Exponential', color: 'orange' },
          { key: 'beta', label: 'Beta', color: 'purple' }
        ].map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => setDistType(key as DistType)}
            className={`py-3 px-2 rounded-lg text-sm font-medium transition-all ${
              distType === key
                ? `bg-${color}-500 text-white shadow-lg`
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bg-slate-50 rounded-xl p-4 mb-4">
        {distType === 'uniform' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Lower bound a: {a.toFixed(1)}</label>
              <input type="range" min="-2" max="2" step="0.1" value={a} onChange={(e) => setA(parseFloat(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Upper bound b: {b.toFixed(1)}</label>
              <input type="range" min={a + 0.5} max="8" step="0.1" value={b} onChange={(e) => setB(parseFloat(e.target.value))} className="w-full" />
            </div>
          </div>
        )}
        
        {distType === 'normal' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Mean μ: {mu.toFixed(1)}</label>
              <input type="range" min="-3" max="3" step="0.1" value={mu} onChange={(e) => setMu(parseFloat(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Std Dev σ: {sigma.toFixed(1)}</label>
              <input type="range" min="0.3" max="3" step="0.1" value={sigma} onChange={(e) => setSigma(parseFloat(e.target.value))} className="w-full" />
            </div>
          </div>
        )}
        
        {distType === 'exponential' && (
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Rate λ: {lambda.toFixed(2)}</label>
            <input type="range" min="0.2" max="3" step="0.1" value={lambda} onChange={(e) => setLambda(parseFloat(e.target.value))} className="w-full" />
          </div>
        )}
        
        {distType === 'beta' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Alpha α: {alpha.toFixed(1)}</label>
              <input type="range" min="0.5" max="10" step="0.5" value={alpha} onChange={(e) => setAlpha(parseFloat(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">Beta β: {beta.toFixed(1)}</label>
              <input type="range" min="0.5" max="10" step="0.5" value={beta} onChange={(e) => setBeta(parseFloat(e.target.value))} className="w-full" />
            </div>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6">
        <h4 className="font-bold mb-4 text-slate-800">Probability Density Function (PDF)</h4>
        <svg width="100%" height="250" viewBox="0 0 600 250" className="bg-white rounded-lg">
          <line x1="50" y1="200" x2="550" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="200" x2="50" y2="20" stroke="#475569" strokeWidth="2" />
          
          <path
            d={pdf.map((p, i) => {
              const x = 50 + ((p.x - xExtent[0]) / (xExtent[1] - xExtent[0])) * 500;
              const y = 200 - (p.y / maxY) * 170;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#3b82f6"
            strokeWidth="3"
            fill="none"
          />
          
          <text x="300" y="235" textAnchor="middle" className="text-sm fill-slate-600 font-medium">x</text>
          <text x="25" y="110" textAnchor="middle" className="text-sm fill-slate-600 font-medium" transform="rotate(-90 25 110)">f(x)</text>
        </svg>
      </div>
    </div>
  );
}
