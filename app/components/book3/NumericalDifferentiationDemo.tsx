'use client';

import React, { useState } from 'react';

type MethodType = 'central' | 'forward' | 'backward';

export default function NumericalDifferentiationDemo() {
  const [dx, setDx] = useState(0.2);

  const f = (x: number): number => {
    return Math.exp(-x * x);
  };

  const fPrime = (x: number): number => {
    return -2 * x * Math.exp(-x * x);
  };

  const numDiff = (x: number, method: MethodType, h: number): number => {
    switch (method) {
      case 'central':
        return (f(x + h) - f(x - h)) / (2 * h);
      case 'forward':
        return (f(x + h) - f(x)) / h;
      case 'backward':
        return (f(x) - f(x - h)) / h;
    }
  };

  const renderPlot = () => {
    const width = 600, height = 400;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const xMin = -3, xMax = 3;
    const xData: number[] = [];
    const yAnalytical: number[] = [];
    
    for (let x = xMin; x <= xMax; x += 0.05) {
      xData.push(x);
      yAnalytical.push(fPrime(x));
    }

    const yMin = Math.min(...yAnalytical) * 1.2;
    const yMax = Math.max(...yAnalytical) * 1.2;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

    // Sample points for numerical differentiation
    const samplePoints = [];
    for (let x = -2.5; x <= 2.5; x += 0.5) {
      samplePoints.push(x);
    }

    const methods: { type: MethodType; color: string; marker: string }[] = [
      { type: 'central', color: '#10B981', marker: '●' },
      { type: 'forward', color: '#3B82F6', marker: '▲' },
      { type: 'backward', color: '#EF4444', marker: '▼' }
    ];

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Analytical derivative */}
        <path
          d={xData.map((x, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(yAnalytical[i])}`).join(' ')}
          stroke="#1E40AF"
          strokeWidth="2.5"
          fill="none"
        />

        {/* Numerical points */}
        {methods.map(({ type, color }) => (
          samplePoints.map(x => {
            const y = numDiff(x, type, dx);
            return (
              <circle
                key={`${type}-${x}`}
                cx={scaleX(x)}
                cy={scaleY(y)}
                r="5"
                fill={color}
              />
            );
          })
        ))}

        {/* Zero line */}
        <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#94A3B8" strokeWidth="1" strokeDasharray="5,5" />

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* X ticks */}
        {[-3, -2, -1, 0, 1, 2, 3].map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={height - margin.bottom - 5} x2={scaleX(tick)} y2={height - margin.bottom + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={height - margin.bottom + 20} fontSize="11" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}

        {/* Labels */}
        <text x={width / 2} y={height - 15} fontSize="12" textAnchor="middle" fontWeight="bold">
          x
        </text>
        <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          f'(x)
        </text>

        {/* Legend */}
        <g transform={`translate(${margin.left + 20}, ${margin.top + 20})`}>
          <rect x="0" y="0" width="140" height="90" fill="white" opacity="0.9" stroke="#CBD5E1" strokeWidth="1" rx="5" />
          <line x1="10" y1="15" x2="30" y2="15" stroke="#1E40AF" strokeWidth="2.5" />
          <text x="35" y="19" fontSize="11" fill="#334155">解析解</text>
          <circle cx="20" cy="35" r="5" fill="#10B981" />
          <text x="35" y="39" fontSize="11" fill="#334155">中心差分</text>
          <circle cx="20" cy="55" r="5" fill="#3B82F6" />
          <text x="35" y="59" fontSize="11" fill="#334155">前向差分</text>
          <circle cx="20" cy="75" r="5" fill="#EF4444" />
          <text x="35" y="79" fontSize="11" fill="#334155">后向差分</text>
        </g>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">数值微分方法对比</h3>
        <p className="text-slate-600">
          对比三种差分方法：中心、前向、后向差分
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">步长 Δx</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                Δx = {dx.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.05"
                max="0.5"
                step="0.05"
                value={dx}
                onChange={(e) => setDx(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-1">
                步长越小，通常越精确
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">差分公式</h4>
            <div className="text-xs text-slate-700 space-y-3 font-mono">
              <div className="bg-green-50 p-2 rounded">
                <strong className="text-green-700">中心差分：</strong><br/>
                f'(a) ≈ [f(a+Δx) - f(a-Δx)] / 2Δx
              </div>
              <div className="bg-blue-50 p-2 rounded">
                <strong className="text-blue-700">前向差分：</strong><br/>
                f'(a) ≈ [f(a+Δx) - f(a)] / Δx
              </div>
              <div className="bg-red-50 p-2 rounded">
                <strong className="text-red-700">后向差分：</strong><br/>
                f'(a) ≈ [f(a) - f(a-Δx)] / Δx
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">精度对比</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>中心差分：</strong>O(Δx²)，二阶精度</p>
              <p><strong>前向差分：</strong>O(Δx)，一阶精度</p>
              <p><strong>后向差分：</strong>O(Δx)，一阶精度</p>
              <p className="text-green-700 mt-2">
                ✓ 中心差分最精确
              </p>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">应用场景</h4>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• 无法解析求导时</p>
              <p>• 实验数据导数估计</p>
              <p>• 数值优化算法</p>
              <p>• 偏微分方程求解</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
