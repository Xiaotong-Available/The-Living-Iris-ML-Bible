'use client';

import React, { useState } from 'react';

export default function OneSidedLimitDemo() {
  const [xPosition, setXPosition] = useState(0.5);

  const evaluateFunction = (x: number): number => {
    return 1 / (1 + Math.pow(2, -1/x));
  };

  const renderPlot = () => {
    const width = 700, height = 400;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const xMin = -4, xMax = 4;
    const yMin = -0.1, yMax = 1.1;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

    // Generate left side data
    const leftData: string[] = [];
    for (let x = -4; x <= -0.01; x += 0.01) {
      const y = evaluateFunction(x);
      if (isFinite(y)) {
        leftData.push(`${scaleX(x)},${scaleY(y)}`);
      }
    }

    // Generate right side data
    const rightData: string[] = [];
    for (let x = 0.01; x <= 4; x += 0.01) {
      const y = evaluateFunction(x);
      if (isFinite(y)) {
        rightData.push(`${scaleX(x)},${scaleY(y)}`);
      }
    }

    const leftPath = leftData.length > 0 ? `M ${leftData.join(' L ')}` : '';
    const rightPath = rightData.length > 0 ? `M ${rightData.join(' L ')}` : '';

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={height - margin.bottom} stroke="#64748B" strokeWidth="1" />
        <line x1={margin.left} y1={scaleY(0.5)} x2={width - margin.right} y2={scaleY(0.5)} stroke="#64748B" strokeWidth="1" />

        {/* Limit reference lines */}
        <line x1={margin.left} y1={scaleY(1)} x2={width - margin.right} y2={scaleY(1)} stroke="#EF4444" strokeWidth="2" strokeDasharray="5,5" />
        <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#EF4444" strokeWidth="2" strokeDasharray="5,5" />

        {/* Function curves */}
        <path d={leftPath} stroke="#3B82F6" strokeWidth="2.5" fill="none" />
        <path d={rightPath} stroke="#3B82F6" strokeWidth="2.5" fill="none" />

        {/* Current x marker */}
        {xPosition !== 0 && (
          <>
            <line x1={scaleX(xPosition)} y1={margin.top} x2={scaleX(xPosition)} y2={height - margin.bottom} stroke="#10B981" strokeWidth="2" strokeDasharray="3,3" />
            <circle cx={scaleX(xPosition)} cy={scaleY(evaluateFunction(xPosition))} r="5" fill="#10B981" />
            <text x={scaleX(xPosition)} y={margin.top - 5} fontSize="12" textAnchor="middle" fill="#10B981" fontWeight="bold">
              x = {xPosition.toFixed(2)}
            </text>
          </>
        )}

        {/* Labels for limits */}
        <text x={width - margin.right - 5} y={scaleY(1) - 5} fontSize="10" textAnchor="end" fill="#EF4444" fontWeight="bold">
          右极限 = 1
        </text>
        <text x={width - margin.right - 5} y={scaleY(0) + 15} fontSize="10" textAnchor="end" fill="#EF4444" fontWeight="bold">
          左极限 = 0
        </text>

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* X ticks */}
        {[-4, -2, 0, 2, 4].map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={height - margin.bottom - 5} x2={scaleX(tick)} y2={height - margin.bottom + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={height - margin.bottom + 20} fontSize="10" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}

        {/* Y ticks */}
        {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin.left - 5} y1={scaleY(tick)} x2={margin.left + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin.left - 10} y={scaleY(tick) + 4} fontSize="10" textAnchor="end" fill="#64748B">
              {tick.toFixed(2)}
            </text>
          </g>
        ))}

        {/* Labels */}
        <text x={width / 2} y={height - 10} fontSize="12" textAnchor="middle" fontWeight="bold">
          x
        </text>
        <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          f(x) = 1/(1 + 2⁻¹ᐟˣ)
        </text>
      </svg>
    );
  };

  const leftLimit = 0;
  const rightLimit = 1;
  const currentValue = xPosition !== 0 ? evaluateFunction(xPosition) : null;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">左右极限</h3>
        <p className="text-slate-600">
          探索函数在x=0处的左右极限不相等的情况
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">极限值</h4>
            <div className="space-y-2">
              <div className="bg-white p-3 rounded">
                <div className="text-xs text-slate-600 mb-1">右极限 (x→0⁺)</div>
                <div className="font-mono text-lg text-red-600">
                  lim = {rightLimit}
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="text-xs text-slate-600 mb-1">左极限 (x→0⁻)</div>
                <div className="font-mono text-lg text-blue-600">
                  lim = {leftLimit}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">移动x位置</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                x = {xPosition.toFixed(2)}
              </label>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.05"
                value={xPosition}
                onChange={(e) => setXPosition(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-1">
                观察x接近0时函数值的跳跃
              </div>
            </div>
          </div>

          {currentValue !== null && (
            <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
              <h4 className="font-semibold text-slate-800 mb-3">当前状态</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">x =</span>
                  <span className="font-mono font-semibold text-green-700">{xPosition.toFixed(4)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">f(x) =</span>
                  <span className="font-mono font-semibold text-green-700">{currentValue.toFixed(6)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">接近：</span>
                  <span className="font-semibold text-green-700">
                    {xPosition > 0 ? '右极限' : xPosition < 0 ? '左极限' : 'x=0'}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">函数行为</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>x {'>'} 0:</strong> 2⁻¹ᐟˣ → 0, f(x) → 1</p>
              <p><strong>x {'<'} 0:</strong> 2⁻¹ᐟˣ → ∞, f(x) → 0</p>
              <p><strong>x = 0:</strong> 函数无定义</p>
              <p className="text-red-600"><strong>不连续：</strong>左右极限不等</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">🔍 左右极限的意义</h4>
        <div className="grid md:grid-cols-2 gap-3 text-sm text-purple-800">
          <div>
            <p><strong>左极限：</strong>从负方向接近x=0时，函数趋向0</p>
          </div>
          <div>
            <p><strong>右极限：</strong>从正方向接近x=0时，函数趋向1</p>
          </div>
          <div>
            <p><strong>不连续点：</strong>左右极限不相等，在x=0处发生跳跃</p>
          </div>
          <div>
            <p><strong>应用：</strong>阶跃函数、开关信号等离散变化</p>
          </div>
        </div>
      </div>
    </div>
  );
}
