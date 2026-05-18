'use client';

import React, { useState } from 'react';

type OrderType = 'zero' | 'first' | 'second';

export default function BivariateApproximationDemo() {
  const [order, setOrder] = useState<OrderType>('first');

  const f = (x: number, y: number): number => {
    return Math.exp(-x * x - y * y);
  };

  const renderContourPlot = () => {
    const width = 500, height = 500;
    const margin = 40;
    const plotSize = width - 2 * margin;

    const xMin = -1.5, xMax = 1.5;
    const yMin = -1.5, yMax = 1.5;
    const xA = -0.1, yB = -0.2; // Expansion point

    const scaleX = (x: number) => margin + ((x - xMin) / (xMax - xMin)) * plotSize;
    const scaleY = (y: number) => margin + ((yMax - y) / (yMax - yMin)) * plotSize;

    // Generate contours for original function
    const resolution = 60;
    const contours: React.ReactElement[] = [];
    
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const x = xMin + (i / resolution) * (xMax - xMin);
        const y = yMin + (j / resolution) * (yMax - yMin);
        const z = f(x, y);
        const color = `hsl(${220 - z * 180}, 70%, ${50 + z * 30}%)`;
        
        contours.push(
          <circle
            key={`contour-${i}-${j}`}
            cx={scaleX(x)}
            cy={scaleY(y)}
            r="1"
            fill={color}
            opacity="0.3"
          />
        );
      }
    }

    // Approximation at expansion point
    const fAB = f(xA, yB);
    
    // Local region
    const localContours: React.ReactElement[] = [];
    const localRes = 30;
    for (let i = 0; i <= localRes; i++) {
      for (let j = 0; j <= localRes; j++) {
        const x = xA - 0.5 + (i / localRes);
        const y = yB - 0.5 + (j / localRes);
        
        let approxZ = fAB;
        
        if (order === 'first' || order === 'second') {
          const dfDx = -2 * xA * Math.exp(-xA * xA - yB * yB);
          const dfDy = -2 * yB * Math.exp(-xA * xA - yB * yB);
          approxZ += dfDx * (x - xA) + dfDy * (y - yB);
        }
        
        if (order === 'second') {
          const d2fDxDx = 2 * (2 * xA * xA - 1) * Math.exp(-xA * xA - yB * yB);
          const d2fDyDy = 2 * (2 * yB * yB - 1) * Math.exp(-xA * xA - yB * yB);
          const d2fDxDy = 4 * xA * yB * Math.exp(-xA * xA - yB * yB);
          approxZ += 0.5 * (d2fDxDx * (x - xA) * (x - xA) + 
                           2 * d2fDxDy * (x - xA) * (y - yB) + 
                           d2fDyDy * (y - yB) * (y - yB));
        }
        
        const color = `hsl(${220 - approxZ * 180}, 70%, ${50 + approxZ * 30}%)`;
        localContours.push(
          <circle
            key={`local-${i}-${j}`}
            cx={scaleX(x)}
            cy={scaleY(y)}
            r="1.5"
            fill={color}
            opacity="0.8"
          />
        );
      }
    }

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Original function contours */}
        {contours}
        
        {/* Approximation region */}
        {localContours}
        
        {/* Expansion point */}
        <circle cx={scaleX(xA)} cy={scaleY(yB)} r="8" fill="#EF4444" />
        <circle cx={scaleX(xA)} cy={scaleY(yB)} r="10" stroke="#EF4444" strokeWidth="2" fill="none" />

        {/* Axes */}
        <line x1={scaleX(0)} y1={margin} x2={scaleX(0)} y2={height - margin} stroke="#64748B" strokeWidth="1" />
        <line x1={margin} y1={scaleY(0)} x2={width - margin} y2={scaleY(0)} stroke="#64748B" strokeWidth="1" />
        
        <line x1={margin} y1={margin} x2={margin} y2={height - margin} stroke="#374151" strokeWidth="2" />
        <line x1={margin} y1={height - margin} x2={width - margin} y2={height - margin} stroke="#374151" strokeWidth="2" />

        {/* Labels */}
        <text x={width / 2} y={height - 10} fontSize="12" textAnchor="middle" fontWeight="bold">
          x
        </text>
        <text x={15} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 15, ${height / 2})`}>
          y
        </text>

        {/* Ticks */}
        {[-1, 0, 1].map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={height - margin - 5} x2={scaleX(tick)} y2={height - margin + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={height - margin + 20} fontSize="10" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}
        {[-1, 0, 1].map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin - 5} y1={scaleY(tick)} x2={margin + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin - 15} y={scaleY(tick) + 4} fontSize="10" textAnchor="end" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  const getOrderName = () => {
    switch (order) {
      case 'zero': return '零阶（常数）';
      case 'first': return '一阶（线性）';
      case 'second': return '二阶（二次）';
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">二元函数泰勒近似</h3>
        <p className="text-slate-600">
          观察二元函数 f(x,y)=e⁻ˣ²⁻ʸ² 在局部的泰勒展开
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <div className="text-center mb-3">
              <h4 className="text-lg font-semibold text-slate-800">{getOrderName()}近似</h4>
              <p className="text-sm text-slate-600">红点：展开点 ({-0.1}, {-0.2})</p>
            </div>
            {renderContourPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">选择阶数</h4>
            <div className="space-y-2">
              <button
                onClick={() => setOrder('zero')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  order === 'zero'
                    ? 'bg-red-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                零阶近似
              </button>
              <button
                onClick={() => setOrder('first')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  order === 'first'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                一阶近似
              </button>
              <button
                onClick={() => setOrder('second')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  order === 'second'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                二阶近似
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">近似公式</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono">
              {order === 'zero' && (
                <div className="bg-red-50 p-2 rounded">
                  f(x,y) ≈ f(a,b)
                </div>
              )}
              {order === 'first' && (
                <div className="bg-blue-50 p-2 rounded">
                  f(x,y) ≈ f(a,b) +<br/>
                  ∂f/∂x·(x-a) +<br/>
                  ∂f/∂y·(y-b)
                </div>
              )}
              {order === 'second' && (
                <div className="bg-green-50 p-2 rounded text-[10px]">
                  f(x,y) ≈ 一阶 +<br/>
                  ½[∂²f/∂x²·(x-a)² +<br/>
                  2∂²f/∂x∂y·(x-a)(y-b) +<br/>
                  ∂²f/∂y²·(y-b)²]
                </div>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">近似效果</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>零阶：</strong>常数平面</p>
              <p><strong>一阶：</strong>切平面</p>
              <p><strong>二阶：</strong>二次曲面</p>
              <p className="text-slate-500 mt-2">
                高阶近似更贴近原函数
              </p>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">颜色说明</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'hsl(220, 70%, 50%)' }}></div>
                <span>蓝色：低值</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'hsl(40, 70%, 80%)' }}></div>
                <span>黄色：高值</span>
              </div>
              <p className="text-slate-500 mt-2">
                亮色区域：近似范围
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
