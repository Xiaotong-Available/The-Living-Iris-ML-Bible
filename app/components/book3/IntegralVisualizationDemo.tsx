'use client';

import React, { useState } from 'react';

type FunctionType = 'polynomial' | 'gaussian' | 'erf';

export default function IntegralVisualizationDemo() {
  const [funcType, setFuncType] = useState<FunctionType>('polynomial');
  const [lowerBound, setLowerBound] = useState(0);
  const [upperBound, setUpperBound] = useState(1);

  const functions = {
    polynomial: { 
      fn: (x: number) => x * x + 0.5,
      label: 'f(x) = x² + 0.5',
      range: [-0.5, 1.5],
      yRange: [0, 2.5]
    },
    gaussian: {
      fn: (x: number) => Math.exp(-x * x),
      label: 'f(x) = e⁻ˣ²',
      range: [-3, 3],
      yRange: [0, 1.2]
    },
    erf: {
      fn: (x: number) => {
        // Approximate erf using series
        const sign = x >= 0 ? 1 : -1;
        const absX = Math.abs(x);
        const t = 1 / (1 + 0.3275911 * absX);
        const tau = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
        return sign * (1 - tau * Math.exp(-absX * absX));
      },
      label: 'erf(x)',
      range: [-3, 3],
      yRange: [-1.2, 1.2]
    }
  };

  const currentFunc = functions[funcType];

  // Numerical integration using Simpson's rule
  const integrate = (a: number, b: number): number => {
    const n = 100;
    const h = (b - a) / n;
    let sum = currentFunc.fn(a) + currentFunc.fn(b);
    
    for (let i = 1; i < n; i++) {
      const x = a + i * h;
      sum += (i % 2 === 0 ? 2 : 4) * currentFunc.fn(x);
    }
    
    return (h / 3) * sum;
  };

  const integralValue = integrate(lowerBound, upperBound);

  const renderPlot = () => {
    const width = 600, height = 400;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const [xMin, xMax] = currentFunc.range;
    const [yMin, yMax] = currentFunc.yRange;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

    // Generate function curve
    const points: string[] = [];
    const resolution = 200;
    for (let i = 0; i <= resolution; i++) {
      const x = xMin + (i / resolution) * (xMax - xMin);
      const y = currentFunc.fn(x);
      points.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(y)}`);
    }

    // Generate fill area
    const fillPoints: string[] = [];
    const fillResolution = 100;
    for (let i = 0; i <= fillResolution; i++) {
      const x = lowerBound + (i / fillResolution) * (upperBound - lowerBound);
      const y = currentFunc.fn(x);
      if (i === 0) {
        fillPoints.push(`M ${scaleX(x)} ${scaleY(0)}`);
      }
      fillPoints.push(`L ${scaleX(x)} ${scaleY(y)}`);
    }
    fillPoints.push(`L ${scaleX(upperBound)} ${scaleY(0)}`);
    fillPoints.push('Z');

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Fill area */}
        <path
          d={fillPoints.join(' ')}
          fill="#DBEEF3"
          opacity="0.7"
        />

        {/* Function curve */}
        <path
          d={points.join(' ')}
          stroke="#0070C0"
          strokeWidth="2.5"
          fill="none"
        />

        {/* Bounds */}
        <line x1={scaleX(lowerBound)} y1={margin.top} x2={scaleX(lowerBound)} y2={height - margin.bottom} stroke="#EF4444" strokeWidth="2" />
        <line x1={scaleX(upperBound)} y1={margin.top} x2={scaleX(upperBound)} y2={height - margin.bottom} stroke="#EF4444" strokeWidth="2" />

        {/* Zero line */}
        {funcType !== 'erf' && (
          <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#000" strokeWidth="1" />
        )}

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* Labels */}
        <text x={width / 2} y={height - 15} fontSize="12" textAnchor="middle" fontWeight="bold">
          x
        </text>
        <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          {currentFunc.label}
        </text>

        {/* Integral value */}
        <text x={width / 2} y={margin.top - 10} fontSize="14" textAnchor="middle" fontWeight="bold" fill="#0070C0">
          ∫ = {integralValue.toFixed(4)}
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">定积分可视化</h3>
        <p className="text-slate-600">
          观察函数曲线下的面积，理解定积分的几何意义
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">选择函数</h4>
            <div className="space-y-2">
              <button
                onClick={() => { setFuncType('polynomial'); setLowerBound(0); setUpperBound(1); }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'polynomial'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                多项式 x² + 0.5
              </button>
              <button
                onClick={() => { setFuncType('gaussian'); setLowerBound(-0.5); setUpperBound(1); }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'gaussian'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                高斯函数 e⁻ˣ²
              </button>
              <button
                onClick={() => { setFuncType('erf'); setLowerBound(-2); setUpperBound(2); }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'erf'
                    ? 'bg-purple-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                误差函数 erf(x)
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">积分区间</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  下限 a = {lowerBound.toFixed(1)}
                </label>
                <input
                  type="range"
                  min={currentFunc.range[0]}
                  max={currentFunc.range[1]}
                  step="0.1"
                  value={lowerBound}
                  onChange={(e) => setLowerBound(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  上限 b = {upperBound.toFixed(1)}
                </label>
                <input
                  type="range"
                  min={currentFunc.range[0]}
                  max={currentFunc.range[1]}
                  step="0.1"
                  value={upperBound}
                  onChange={(e) => setUpperBound(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">定积分公式</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono bg-white p-3 rounded">
              <div>∫ₐᵇ f(x)dx = F(b) - F(a)</div>
              <div className="text-slate-500">F(x)是f(x)的原函数</div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">特殊积分</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>高斯积分：</strong></p>
              <p className="font-mono">∫₋∞^∞ e⁻ˣ² dx = √π</p>
              <p className="mt-2"><strong>误差函数：</strong></p>
              <p className="font-mono">erf(x) = (2/√π)∫₀ˣ e⁻ᵗ² dt</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
