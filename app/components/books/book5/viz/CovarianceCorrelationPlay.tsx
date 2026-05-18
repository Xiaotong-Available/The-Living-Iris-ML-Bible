'use client';
import React, { useState, useMemo } from 'react';

export default function CovarianceCorrelationPlay() {
  const [n, setN] = useState(50);
  const [rho, setRho] = useState(0.7);

  const data = useMemo(() => {
    const points = [];
    for (let i = 0; i < n; i++) {
      const z1 = Math.random() * 2 - 1;
      const z2 = Math.random() * 2 - 1;
      const x = z1;
      const y = rho * z1 + Math.sqrt(1 - rho * rho) * z2;
      points.push({ x: x * 50 + 250, y: y * 50 + 200 });
    }
    return points;
  }, [n, rho]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">📊 Covariance and Correlation</h3>
        <p className="text-sm text-slate-600">Explore relationship between two variables</p>
      </div>

      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">Sample size n: {n}</label>
          <input type="range" min="10" max="100" value={n} onChange={(e) => setN(parseInt(e.target.value))} className="w-full" />
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">Correlation ρ: {rho.toFixed(2)}</label>
          <input type="range" min="-1" max="1" step="0.1" value={rho} onChange={(e) => setRho(parseFloat(e.target.value))} className="w-full" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
        <h4 className="font-bold text-purple-800 mb-4">Bivariate Data Scatter Plot</h4>
        <svg width="100%" height="400" viewBox="0 0 500 400" className="bg-white rounded-lg">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="500" height="400" fill="url(#grid)" />
          
          <line x1="250" y1="0" x2="250" y2="400" stroke="#94a3b8" strokeWidth="2" />
          <line x1="0" y1="200" x2="500" y2="200" stroke="#94a3b8" strokeWidth="2" />
          
          {data.map((point, i) => (
            <circle key={i} cx={point.x} cy={point.y} r="4" fill="#8b5cf6" opacity="0.6" />
          ))}
        </svg>
      </div>
    </div>
  );
}
