'use client';

import React, { useState } from 'react';

export default function TaylorApproximationDemo() {
  const [maxOrder, setMaxOrder] = useState(3);
  const [expansionPoint, setExpansionPoint] = useState(0);

  const factorial = (n: number): number => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  // f(x) = e^x的泰勒展开
  const taylorTerm = (x: number, order: number, x0: number): number => {
    let sum = 0;
    for (let n = 0; n <= order; n++) {
      sum += Math.pow(x - x0, n) / factorial(n);
    }
    return sum;
  };

  const renderPlot = () => {
    const width = 600, height = 400;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const xMin = -2, xMax = 2;
    const xData: number[] = [];
    const yOriginal: number[] = [];
    
    for (let x = xMin; x <= xMax; x += 0.02) {
      xData.push(x);
      yOriginal.push(Math.exp(x));
    }

    const yMin = Math.min(...yOriginal) * 0.9;
    const yMax = Math.max(...yOriginal) * 1.1;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

    const colors = ['#EF4444', '#F97316', '#F59E0B', '#84CC16', '#10B981', '#06B6D4'];

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Original function */}
        <path
          d={xData.map((x, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(yOriginal[i])}`).join(' ')}
          stroke="#1E40AF"
          strokeWidth="2.5"
          fill="none"
        />

        {/* Taylor approximations */}
        {[0, 1, 2, 3, 4, 5].filter(order => order <= maxOrder).map((order) => {
          const yApprox = xData.map(x => taylorTerm(x, order, expansionPoint));
          const validData = xData.map((x, i) => ({ x, y: yApprox[i] })).filter(d => 
            d.y >= yMin && d.y <= yMax
          );
          
          if (validData.length === 0) return null;
          
          return (
            <path
              key={`taylor-${order}`}
              d={validData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(d.x)} ${scaleY(d.y)}`).join(' ')}
              stroke={colors[order]}
              strokeWidth="1.5"
              fill="none"
              opacity="0.7"
            />
          );
        })}

        {/* Expansion point */}
        <circle
          cx={scaleX(expansionPoint)}
          cy={scaleY(Math.exp(expansionPoint))}
          r="6"
          fill="#DC2626"
        />

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* X ticks */}
        {[-2, -1, 0, 1, 2].map((tick) => (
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
          f(x) = eˣ
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">泰勒展开近似</h3>
        <p className="text-slate-600">
          观察不同阶数的泰勒多项式如何逼近原函数 eˣ
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
            
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-0.5 bg-blue-700"></div>
                <span>eˣ (原函数)</span>
              </div>
              {[0, 1, 2].filter(o => o <= maxOrder).map(order => (
                <div key={order} className="flex items-center gap-1">
                  <div className="w-3 h-0.5" style={{ backgroundColor: ['#EF4444', '#F97316', '#F59E0B'][order] }}></div>
                  <span>阶数 = {order}</span>
                </div>
              ))}
              {[3, 4, 5].filter(o => o <= maxOrder).map(order => (
                <div key={order} className="flex items-center gap-1">
                  <div className="w-3 h-0.5" style={{ backgroundColor: ['#84CC16', '#10B981', '#06B6D4'][order - 3] }}></div>
                  <span>阶数 = {order}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">展开点</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                x₀ = {expansionPoint}
              </label>
              <input
                type="range"
                min="-1"
                max="1"
                step="0.1"
                value={expansionPoint}
                onChange={(e) => setExpansionPoint(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">最高阶数</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                阶数 = {maxOrder}
              </label>
              <input
                type="range"
                min="0"
                max="5"
                value={maxOrder}
                onChange={(e) => setMaxOrder(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-2">
                阶数越高，近似越精确
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">泰勒公式</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono bg-white p-2 rounded">
              <div>f(x) ≈ Σ f⁽ⁿ⁾(x₀)/n! · (x-x₀)ⁿ</div>
              <div className="text-slate-500">对于eˣ：f⁽ⁿ⁾(x) = eˣ</div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">观察要点</h4>
            <div className="text-xs text-slate-700 space-y-1">
              <p>✓ 展开点附近近似最好</p>
              <p>✓ 阶数越高，有效范围越大</p>
              <p>✓ 远离展开点误差增大</p>
              <p>✓ 红点：展开中心</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
