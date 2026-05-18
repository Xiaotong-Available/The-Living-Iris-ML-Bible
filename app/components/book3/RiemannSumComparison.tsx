'use client';

import React, { useState } from 'react';

type RiemannType = 'left' | 'middle' | 'right';

export default function RiemannSumComparison() {
  const [riemannType, setRiemannType] = useState<RiemannType>('middle');
  const [numIntervals, setNumIntervals] = useState(10);

  const f = (x: number): number => x * x;

  const a = 0, b = 1;
  const trueIntegral = 1/3; // ∫₀¹ x² dx = 1/3

  const calculateRiemannSum = (): number => {
    const deltaX = (b - a) / numIntervals;
    let sum = 0;

    for (let i = 0; i < numIntervals; i++) {
      const xLeft = a + i * deltaX;
      const xRight = a + (i + 1) * deltaX;
      const xMid = (xLeft + xRight) / 2;

      let sampleX = xLeft;
      if (riemannType === 'middle') sampleX = xMid;
      else if (riemannType === 'right') sampleX = xRight;

      sum += f(sampleX) * deltaX;
    }

    return sum;
  };

  const riemannSum = calculateRiemannSum();
  const error = Math.abs(riemannSum - trueIntegral);

  const renderPlot = () => {
    const width = 600, height = 500;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const xMin = -0.1, xMax = 1.1;
    const yMin = -0.1, yMax = 1.2;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

    // Function curve (smooth)
    const curvePoints: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const x = a + (i / 200) * (b - a);
      const y = f(x);
      curvePoints.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(y)}`);
    }

    // Rectangles
    const deltaX = (b - a) / numIntervals;
    const rectangles: React.ReactElement[] = [];
    const samplePoints: React.ReactElement[] = [];

    for (let i = 0; i < numIntervals; i++) {
      const xLeft = a + i * deltaX;
      const xRight = a + (i + 1) * deltaX;
      const xMid = (xLeft + xRight) / 2;

      let sampleX = xLeft;
      if (riemannType === 'middle') sampleX = xMid;
      else if (riemannType === 'right') sampleX = xRight;

      const height = f(sampleX);

      rectangles.push(
        <rect
          key={`rect-${i}`}
          x={scaleX(xLeft)}
          y={scaleY(height)}
          width={scaleX(xRight) - scaleX(xLeft)}
          height={scaleY(0) - scaleY(height)}
          fill="#DEEAF6"
          stroke="#B2B2B2"
          strokeWidth="1"
        />
      );

      samplePoints.push(
        <circle
          key={`point-${i}`}
          cx={scaleX(sampleX)}
          cy={scaleY(height)}
          r="4"
          fill="#EF4444"
        />
      );
    }

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Rectangles */}
        {rectangles}

        {/* Function curve */}
        <path
          d={curvePoints.join(' ')}
          stroke="#0070C0"
          strokeWidth="2.5"
          fill="none"
        />

        {/* Sample points */}
        {samplePoints}

        {/* Bounds */}
        <line x1={scaleX(a)} y1={margin.top} x2={scaleX(a)} y2={height - margin.bottom} stroke="#EF4444" strokeWidth="2" />
        <line x1={scaleX(b)} y1={margin.top} x2={scaleX(b)} y2={height - margin.bottom} stroke="#EF4444" strokeWidth="2" />

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* Labels */}
        <text x={width / 2} y={height - 15} fontSize="12" textAnchor="middle" fontWeight="bold">
          x
        </text>
        <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          f(x) = x²
        </text>
      </svg>
    );
  };

  const getMethodName = () => {
    switch (riemannType) {
      case 'left': return '左端点';
      case 'middle': return '中点';
      case 'right': return '右端点';
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Riemann和近似</h3>
        <p className="text-slate-600">
          用矩形面积和近似定积分，观察不同取样方法的效果
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <div className="text-center mb-3">
              <h4 className="text-lg font-semibold text-slate-800">{getMethodName()}Riemann和</h4>
              <p className="text-sm text-slate-600">
                近似值: {riemannSum.toFixed(4)} | 真实值: {trueIntegral.toFixed(4)} | 误差: {error.toFixed(4)}
              </p>
            </div>
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">选择方法</h4>
            <div className="space-y-2">
              <button
                onClick={() => setRiemannType('left')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  riemannType === 'left'
                    ? 'bg-red-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                左端点Riemann和
              </button>
              <button
                onClick={() => setRiemannType('middle')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  riemannType === 'middle'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                中点Riemann和
              </button>
              <button
                onClick={() => setRiemannType('right')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  riemannType === 'right'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                右端点Riemann和
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">分割数量</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                N = {numIntervals}
              </label>
              <input
                type="range"
                min="5"
                max="50"
                value={numIntervals}
                onChange={(e) => setNumIntervals(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-1">
                分割越多，近似越精确
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">公式</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono bg-white p-2 rounded">
              <div><strong>左端点：</strong></div>
              <div>Σ f(xᵢ)·Δx</div>
              <div className="mt-2"><strong>中点：</strong></div>
              <div>Σ f((xᵢ+xᵢ₊₁)/2)·Δx</div>
              <div className="mt-2"><strong>右端点：</strong></div>
              <div>Σ f(xᵢ₊₁)·Δx</div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">精度对比</h4>
            <div className="text-xs text-slate-700 space-y-1">
              <p><strong>中点法：</strong>通常最准确</p>
              <p><strong>左/右端点：</strong>精度相当</p>
              <p><strong>N→∞：</strong>都收敛到真值</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
