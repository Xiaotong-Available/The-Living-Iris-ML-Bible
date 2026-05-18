'use client';

import React, { useState } from 'react';

type FunctionType = 'power' | 'exponential' | 'trigonometric' | 'polynomial';

interface IntegralInfo {
  original: string;
  integral: string;
  fn: (x: number) => number;
  antiderivative: (x: number, c: number) => number;
  range: [number, number];
}

export default function IndefiniteIntegralExplorer() {
  const [funcType, setFuncType] = useState<FunctionType>('power');
  const [constantC, setConstantC] = useState(0);
  const [showDerivative, setShowDerivative] = useState(false);

  const functions: Record<FunctionType, IntegralInfo> = {
    power: {
      original: 'f(x) = x²',
      integral: '∫ x² dx = x³/3 + C',
      fn: (x) => x * x,
      antiderivative: (x, c) => (x * x * x) / 3 + c,
      range: [-2, 2]
    },
    exponential: {
      original: 'f(x) = eˣ',
      integral: '∫ eˣ dx = eˣ + C',
      fn: (x) => Math.exp(x),
      antiderivative: (x, c) => Math.exp(x) + c,
      range: [-2, 2]
    },
    trigonometric: {
      original: 'f(x) = sin(x)',
      integral: '∫ sin(x) dx = -cos(x) + C',
      fn: (x) => Math.sin(x),
      antiderivative: (x, c) => -Math.cos(x) + c,
      range: [-Math.PI, Math.PI]
    },
    polynomial: {
      original: 'f(x) = 3x² + 2x',
      integral: '∫ (3x² + 2x) dx = x³ + x² + C',
      fn: (x) => 3 * x * x + 2 * x,
      antiderivative: (x, c) => x * x * x + x * x + c,
      range: [-2, 2]
    }
  };

  const currentFunc = functions[funcType];

  const renderPlot = () => {
    const width = 600, height = 400;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const [xMin, xMax] = currentFunc.range;
    
    // Calculate y range dynamically
    let yMin = Infinity, yMax = -Infinity;
    for (let i = 0; i <= 100; i++) {
      const x = xMin + (i / 100) * (xMax - xMin);
      const y1 = currentFunc.fn(x);
      const y2 = currentFunc.antiderivative(x, constantC);
      yMin = Math.min(yMin, y1, y2);
      yMax = Math.max(yMax, y1, y2);
    }
    
    const yPadding = (yMax - yMin) * 0.2;
    yMin -= yPadding;
    yMax += yPadding;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

    // Original function curve
    const originalPoints: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const x = xMin + (i / 200) * (xMax - xMin);
      const y = currentFunc.fn(x);
      originalPoints.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(y)}`);
    }

    // Antiderivative curve
    const antiderivativePoints: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const x = xMin + (i / 200) * (xMax - xMin);
      const y = currentFunc.antiderivative(x, constantC);
      antiderivativePoints.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(y)}`);
    }

    // Additional antiderivative curves for comparison
    const additionalCurves = [-2, -1, 1, 2].filter(c => c !== constantC).map(c => {
      const points: string[] = [];
      for (let i = 0; i <= 200; i++) {
        const x = xMin + (i / 200) * (xMax - xMin);
        const y = currentFunc.antiderivative(x, c);
        points.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(y)}`);
      }
      return { c, points };
    });

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Grid lines */}
        <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} 
              stroke="#e5e7eb" strokeWidth="1" strokeDasharray="5,5" />
        <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={height - margin.bottom} 
              stroke="#e5e7eb" strokeWidth="1" strokeDasharray="5,5" />

        {/* Additional antiderivative curves (faded) */}
        {additionalCurves.map(({ c, points }) => (
          <path
            key={`curve-${c}`}
            d={points.join(' ')}
            stroke="#94a3b8"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
            strokeDasharray="3,3"
          />
        ))}

        {/* Main antiderivative curve */}
        <path
          d={antiderivativePoints.join(' ')}
          stroke="#10b981"
          strokeWidth="3"
          fill="none"
        />

        {/* Original function curve */}
        {showDerivative && (
          <path
            d={originalPoints.join(' ')}
            stroke="#3b82f6"
            strokeWidth="2.5"
            fill="none"
          />
        )}

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} 
              stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} 
              stroke="#374151" strokeWidth="2" />

        {/* Arrows */}
        <polygon points={`${width - margin.right},${height - margin.bottom} ${width - margin.right - 8},${height - margin.bottom - 4} ${width - margin.right - 8},${height - margin.bottom + 4}`} 
                 fill="#374151" />
        <polygon points={`${margin.left},${margin.top} ${margin.left - 4},${margin.top + 8} ${margin.left + 4},${margin.top + 8}`} 
                 fill="#374151" />

        {/* Labels */}
        <text x={width / 2} y={height - 15} fontSize="14" textAnchor="middle" fontWeight="bold" fill="#374151">
          x
        </text>
        <text x={20} y={height / 2} fontSize="14" textAnchor="middle" fontWeight="bold" 
              transform={`rotate(-90, 20, ${height / 2})`} fill="#374151">
          y
        </text>

        {/* Legend */}
        <g transform={`translate(${margin.left + 10}, ${margin.top + 10})`}>
          <line x1="0" y1="0" x2="30" y2="0" stroke="#10b981" strokeWidth="3" />
          <text x="40" y="5" fontSize="12" fill="#374151">F(x) + C (原函数)</text>
          
          {showDerivative && (
            <>
              <line x1="0" y1="20" x2="30" y2="20" stroke="#3b82f6" strokeWidth="2.5" />
              <text x="40" y="25" fontSize="12" fill="#374151">f(x) (被积函数)</text>
            </>
          )}
          
          <line x1="0" y1="40" x2="30" y2="40" stroke="#94a3b8" strokeWidth="1.5" 
                strokeDasharray="3,3" opacity="0.5" />
          <text x="40" y="45" fontSize="12" fill="#94a3b8">其他C值</text>
        </g>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">不定积分探索器</h3>
        <p className="text-slate-600">
          观察原函数族（F(x) + C），理解积分常数C的作用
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
                onClick={() => setFuncType('power')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'power'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                幂函数 x²
              </button>
              <button
                onClick={() => setFuncType('exponential')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'exponential'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                指数函数 eˣ
              </button>
              <button
                onClick={() => setFuncType('trigonometric')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'trigonometric'
                    ? 'bg-purple-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                三角函数 sin(x)
              </button>
              <button
                onClick={() => setFuncType('polynomial')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'polynomial'
                    ? 'bg-orange-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                多项式 3x² + 2x
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">积分常数 C</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                C = {constantC.toFixed(1)}
              </label>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.5"
                value={constantC}
                onChange={(e) => setConstantC(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-2">
                改变C值，观察原函数曲线的垂直平移
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showDerivative}
                onChange={(e) => setShowDerivative(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-slate-700">显示被积函数 f(x)</span>
            </label>
            <p className="text-xs text-slate-500 mt-2">
              被积函数是原函数的导数
            </p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前积分</h4>
            <div className="text-xs text-slate-700 space-y-2 bg-white p-3 rounded">
              <div className="font-mono text-sm">{currentFunc.original}</div>
              <div className="font-mono text-base font-bold text-green-700">
                {currentFunc.integral}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">💡 关键概念</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>原函数族：</strong>所有原函数相差一个常数C</p>
              <p><strong>验证方法：</strong>对F(x)+C求导，应得到f(x)</p>
              <p><strong>几何意义：</strong>C控制曲线的垂直位置</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
