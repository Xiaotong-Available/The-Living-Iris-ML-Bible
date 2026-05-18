'use client';
import React, { useState } from 'react';

export default function TwoRegressionLinesPlay() {
  const [rho, setRho] = useState(0.7);

  const n = 30;
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    const z1 = Math.random() * 2 - 1;
    const z2 = Math.random() * 2 - 1;
    const x = z1 * 50 + 250;
    const y = (rho * z1 + Math.sqrt(1 - rho * rho) * z2) * 50 + 200;
    points.push({ x, y });
  }

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">📈 Two Regression Lines</h3>
        <p className="text-sm text-slate-600">Y on X vs X on Y regression lines</p>
      </div>

      <div className="bg-slate-50 rounded-lg p-4 mb-4">
        <label className="text-sm font-medium text-slate-700 block mb-2">
          Correlation ρ: {rho.toFixed(2)}
        </label>
        <input
          type="range"
          min="-0.9"
          max="0.9"
          step="0.1"
          value={rho}
          onChange={(e) => setRho(parseFloat(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6">
        <svg width="100%" height="400" viewBox="0 0 500 400" className="bg-white rounded-lg">
          <defs>
            <pattern id="grid2" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="500" height="400" fill="url(#grid2)" />
          
          <line x1="250" y1="0" x2="250" y2="400" stroke="#94a3b8" strokeWidth="2" />
          <line x1="0" y1="200" x2="500" y2="200" stroke="#94a3b8" strokeWidth="2" />

          <line x1="100" y1={200 - rho * 100} x2="400" y2={200 + rho * 100} stroke="#ef4444" strokeWidth="3" />
          <line x1={250 - 100 * rho} y1="300" x2={250 + 100 * rho} y2="100" stroke="#3b82f6" strokeWidth="3" />
          
          {points.map((point, i) => (
            <circle key={i} cx={point.x} cy={point.y} r="4" fill="#8b5cf6" opacity="0.6" />
          ))}
        </svg>
        
        <div className="mt-4 flex justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-1 bg-red-500"></div>
            <span>Y on X</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-1 bg-blue-500"></div>
            <span>X on Y</span>
          </div>
        </div>
      </div>
    </div>
  );
}
