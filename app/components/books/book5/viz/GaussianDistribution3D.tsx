'use client';
import React, { useState, useMemo } from 'react';

export default function GaussianDistribution3D() {
  const [mu1, setMu1] = useState(0);
  const [mu2, setMu2] = useState(0);
  const [sigma1, setSigma1] = useState(1);
  const [sigma2, setSigma2] = useState(1);
  const [rho, setRho] = useState(0);

  const gridPoints = useMemo(() => {
    const points = [];
    const resolution = 20;
    const range = 3;
    
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = -range + (2 * range * i) / (resolution - 1);
        const y = -range + (2 * range * j) / (resolution - 1);
        
        const z1 = (x - mu1) / sigma1;
        const z2 = (y - mu2) / sigma2;
        const z = Math.exp(-0.5 * (z1 * z1 + z2 * z2 - 2 * rho * z1 * z2) / (1 - rho * rho)) / 
                  (2 * Math.PI * sigma1 * sigma2 * Math.sqrt(1 - rho * rho));
        
        points.push({ x, y, z });
      }
    }
    return points;
  }, [mu1, mu2, sigma1, sigma2, rho]);

  const maxZ = Math.max(...gridPoints.map(p => p.z));

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">📊 3D Gaussian Distribution</h3>
        <p className="text-sm text-slate-600">Bivariate normal distribution visualization</p>
      </div>

      <div className="grid md:grid-cols-3 gap-3 mb-4">
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">μ₁: {mu1.toFixed(1)}</label>
          <input type="range" min="-2" max="2" step="0.1" value={mu1} onChange={(e) => setMu1(parseFloat(e.target.value))} className="w-full" />
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">μ₂: {mu2.toFixed(1)}</label>
          <input type="range" min="-2" max="2" step="0.1" value={mu2} onChange={(e) => setMu2(parseFloat(e.target.value))} className="w-full" />
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">σ₁: {sigma1.toFixed(1)}</label>
          <input type="range" min="0.5" max="2" step="0.1" value={sigma1} onChange={(e) => setSigma1(parseFloat(e.target.value))} className="w-full" />
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">σ₂: {sigma2.toFixed(1)}</label>
          <input type="range" min="0.5" max="2" step="0.1" value={sigma2} onChange={(e) => setSigma2(parseFloat(e.target.value))} className="w-full" />
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">ρ: {rho.toFixed(2)}</label>
          <input type="range" min="-0.9" max="0.9" step="0.1" value={rho} onChange={(e) => setRho(parseFloat(e.target.value))} className="w-full" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6">
        <h4 className="font-bold mb-4 text-slate-800">Probability Density Surface</h4>
        <svg width="100%" height="400" viewBox="0 0 500 400" className="bg-white rounded-lg">
          {gridPoints.map((point, i) => {
            const x = 250 + point.x * 50;
            const y = 200 - point.y * 50 - point.z * 100 / maxZ;
            const color = `rgba(59, 130, 246, ${point.z / maxZ})`;
            return <circle key={i} cx={x} cy={y} r="2" fill={color} />;
          })}
        </svg>
      </div>
    </div>
  );
}
