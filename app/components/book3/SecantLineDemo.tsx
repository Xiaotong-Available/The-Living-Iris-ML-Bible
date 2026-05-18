'use client';

import React, { useState } from 'react';

export default function SecantLineDemo() {
  const [deltaX, setDeltaX] = useState(1);
  const [x0] = useState(1);

  const evaluateFunction = (x: number): number => {
    return x * x;
  };

  const calculateSlope = (x1: number): number => {
    const y0 = evaluateFunction(x0);
    const y1 = evaluateFunction(x1);
    return (y1 - y0) / (x1 - x0);
  };

  const renderPlot = () => {
    const width = 600, height = 600;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const xMin = 0, xMax = 2.5;
    const yMin = -1, yMax = 4.5;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

    // Generate function curve
    const curveData: string[] = [];
    for (let x = xMin; x <= xMax; x += 0.01) {
      const y = evaluateFunction(x);
      curveData.push(`${scaleX(x)},${scaleY(y)}`);
    }
    const curvePath = `M ${curveData.join(' L ')}`;

    // Secant line
    const x1 = x0 + deltaX;
    const y0 = evaluateFunction(x0);
    const y1 = evaluateFunction(x1);
    const slope = calculateSlope(x1);

    // Extend secant line
    const secantX = [xMin, xMax];
    const secantY = secantX.map(x => slope * (x - x0) + y0);

    // Tangent line (derivative at x0 = 2*x0)
    const tangentSlope = 2 * x0;
    const tangentY = secantX.map(x => tangentSlope * (x - x0) + y0);

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={height - margin.bottom} stroke="#E5E7EB" strokeWidth="1" />
        <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#E5E7EB" strokeWidth="1" />

        {/* Tangent line (reference) */}
        <line
          x1={scaleX(secantX[0])}
          y1={scaleY(tangentY[0])}
          x2={scaleX(secantX[1])}
          y2={scaleY(tangentY[1])}
          stroke="#10B981"
          strokeWidth="1.5"
          strokeDasharray="5,5"
          opacity="0.5"
        />

        {/* Secant line */}
        <line
          x1={scaleX(secantX[0])}
          y1={scaleY(secantY[0])}
          x2={scaleX(secantX[1])}
          y2={scaleY(secantY[1])}
          stroke="#EF4444"
          strokeWidth="2"
        />

        {/* Function curve */}
        <path d={curvePath} stroke="#3B82F6" strokeWidth="3" fill="none" />

        {/* Points */}
        <circle cx={scaleX(x0)} cy={scaleY(y0)} r="6" fill="#10B981" />
        <circle cx={scaleX(x1)} cy={scaleY(y1)} r="6" fill="#EF4444" />

        {/* Point labels */}
        <text x={scaleX(x0)} y={scaleY(y0) - 15} fontSize="12" textAnchor="middle" fill="#10B981" fontWeight="bold">
          ({x0}, {y0.toFixed(1)})
        </text>
        <text x={scaleX(x1)} y={scaleY(y1) - 15} fontSize="12" textAnchor="middle" fill="#EF4444" fontWeight="bold">
          ({x1.toFixed(2)}, {y1.toFixed(2)})
        </text>

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* X ticks */}
        {[0, 0.5, 1, 1.5, 2].map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={height - margin.bottom - 5} x2={scaleX(tick)} y2={height - margin.bottom + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={height - margin.bottom + 20} fontSize="10" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}

        {/* Y ticks */}
        {[0, 1, 2, 3, 4].map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin.left - 5} y1={scaleY(tick)} x2={margin.left + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin.left - 10} y={scaleY(tick) + 4} fontSize="10" textAnchor="end" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}

        {/* Labels */}
        <text x={width / 2} y={height - 10} fontSize="12" textAnchor="middle" fontWeight="bold">
          x
        </text>
        <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          f(x) = x²
        </text>

        {/* Legend */}
        <g transform={`translate(${margin.left + 20}, ${margin.top + 20})`}>
          <line x1="0" y1="0" x2="30" y2="0" stroke="#3B82F6" strokeWidth="3" />
          <text x="35" y="4" fontSize="10" fill="#3B82F6">函数 f(x)</text>
          
          <line x1="0" y1="20" x2="30" y2="20" stroke="#EF4444" strokeWidth="2" />
          <text x="35" y="24" fontSize="10" fill="#EF4444">割线</text>
          
          <line x1="0" y1="40" x2="30" y2="40" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5,5" />
          <text x="35" y="44" fontSize="10" fill="#10B981">切线 (k=2)</text>
        </g>
      </svg>
    );
  };

  const x1 = x0 + deltaX;
  const y0 = evaluateFunction(x0);
  const y1 = evaluateFunction(x1);
  const slope = calculateSlope(x1);
  const tangentSlope = 2 * x0;
  const error = Math.abs(slope - tangentSlope);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">割线与切线</h3>
        <p className="text-slate-600">
          观察割线斜率如何随Δx减小而逼近切线斜率（导数）
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">切线斜率（导数）</h4>
            <div className="bg-white p-3 rounded">
              <div className="text-xs text-slate-600 mb-1">f'(x₀) = 2x₀</div>
              <div className="font-mono text-2xl text-green-600">
                k = {tangentSlope}
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">调节Δx</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                Δx = {deltaX.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.05"
                max="1"
                step="0.05"
                value={deltaX}
                onChange={(e) => setDeltaX(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-1">
                Δx越小，割线越接近切线
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">割线信息</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">起点:</span>
                <span className="font-mono text-green-700">({x0}, {y0})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">终点:</span>
                <span className="font-mono text-red-700">({x1.toFixed(2)}, {y1.toFixed(2)})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">割线斜率:</span>
                <span className="font-mono font-semibold text-red-700">{slope.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">与切线误差:</span>
                <span className="font-mono text-orange-700">{error.toFixed(4)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">斜率公式</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p className="font-mono">k = (y₁ - y₀) / (x₁ - x₀)</p>
              <p className="font-mono">k = (f(x₀+Δx) - f(x₀)) / Δx</p>
              <p className="text-green-700 font-semibold">当Δx→0时，k→f'(x₀)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">📊 导数的几何意义</h4>
        <div className="grid md:grid-cols-3 gap-3 text-sm text-orange-800">
          <div>
            <p><strong>割线斜率：</strong>两点连线的倾斜度</p>
          </div>
          <div>
            <p><strong>切线斜率：</strong>割线的极限，函数瞬时变化率</p>
          </div>
          <div>
            <p><strong>导数：</strong>f'(x₀) = lim(Δx→0) [f(x₀+Δx)-f(x₀)]/Δx</p>
          </div>
        </div>
      </div>
    </div>
  );
}
