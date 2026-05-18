'use client';

import React, { useState } from 'react';

export default function FunctionLimitDemo() {
  const [maxX, setMaxX] = useState(100);

  const evaluateFunction = (x: number): number => {
    return Math.pow(1 + 1/x, x);
  };

  const renderPlot = () => {
    const width = 700, height = 400;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const e = Math.E;
    const data: { x: number; y: number }[] = [];
    
    // Generate log-spaced points
    for (let i = 0; i <= 100; i++) {
      const logX = 0.1 + (i / 100) * (Math.log10(maxX) - Math.log10(0.1));
      const x = Math.pow(10, logX);
      const y = evaluateFunction(x);
      if (isFinite(y)) {
        data.push({ x, y });
      }
    }

    // Log scale for x
    const scaleX = (x: number) => {
      const logX = Math.log10(x);
      const logMin = Math.log10(0.1);
      const logMax = Math.log10(maxX);
      return margin.left + ((logX - logMin) / (logMax - logMin)) * plotWidth;
    };

    const scaleY = (y: number) => {
      const minY = 1.5;
      const maxY = 3;
      return margin.top + plotHeight - ((y - minY) / (maxY - minY)) * plotHeight;
    };

    const pathData = data.map((d, i) => {
      const x = scaleX(d.x);
      const y = scaleY(d.y);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    // X-axis log ticks
    const xTicks = [0.1, 1, 10, 100, 1000];
    const yTicks = [1.5, 2, 2.5, 2.718, 3];

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {yTicks.map((tick, i) => (
          <line
            key={`grid-y-${i}`}
            x1={margin.left}
            y1={scaleY(tick)}
            x2={width - margin.right}
            y2={scaleY(tick)}
            stroke={tick === e ? "#EF4444" : "#E5E7EB"}
            strokeWidth={tick === e ? "2" : "0.5"}
            strokeDasharray={tick === e ? "5,5" : "none"}
          />
        ))}

        {/* Function curve */}
        <path d={pathData} stroke="#3B82F6" strokeWidth="2" fill="none" />

        {/* e reference line label */}
        <text x={width - margin.right - 5} y={scaleY(e) - 5} fontSize="10" textAnchor="end" fill="#EF4444" fontWeight="bold">
          e ≈ {e.toFixed(5)}
        </text>

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* X ticks (log scale) */}
        {xTicks.filter(t => t <= maxX).map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={height - margin.bottom - 5} x2={scaleX(tick)} y2={height - margin.bottom + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={height - margin.bottom + 20} fontSize="10" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}

        {/* Y ticks */}
        {yTicks.map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin.left - 5} y1={scaleY(tick)} x2={margin.left + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin.left - 10} y={scaleY(tick) + 4} fontSize="10" textAnchor="end" fill="#64748B">
              {tick === e ? 'e' : tick.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Labels */}
        <text x={width / 2} y={height - 10} fontSize="12" textAnchor="middle" fontWeight="bold">
          x (对数刻度)
        </text>
        <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          (1 + 1/x)ˣ
        </text>
      </svg>
    );
  };

  const currentValue = evaluateFunction(maxX);
  const error = Math.abs(currentValue - Math.E);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">函数极限：逼近e</h3>
        <p className="text-slate-600">
          观察 (1 + 1/x)ˣ 如何随x增大而趋近自然常数e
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
            <div className="bg-white p-3 rounded">
              <div className="text-xs text-slate-600 mb-1">自然常数</div>
              <div className="font-mono text-2xl text-red-600">
                e = {Math.E.toFixed(8)}
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">调节x范围</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                最大x值: {maxX}
              </label>
              <input
                type="range"
                min="10"
                max="1000"
                value={maxX}
                onChange={(e) => setMaxX(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-1">
                拖动查看更大的x值
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">当前状态</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">x =</span>
                <span className="font-mono font-semibold text-blue-700">{maxX}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">(1+1/x)ˣ =</span>
                <span className="font-mono font-semibold text-blue-700">{currentValue.toFixed(8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">误差:</span>
                <span className="font-mono font-semibold text-red-700">{error.toFixed(8)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">收敛速度</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>x = 10:</strong> {evaluateFunction(10).toFixed(6)}</p>
              <p><strong>x = 100:</strong> {evaluateFunction(100).toFixed(6)}</p>
              <p><strong>x = 1000:</strong> {evaluateFunction(1000).toFixed(6)}</p>
              <p className="text-red-600"><strong>e ≈</strong> {Math.E.toFixed(6)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">📐 极限定义</h4>
        <div className="text-sm text-blue-800 space-y-1">
          <p>• <strong>极限公式：</strong> lim(x→∞) (1 + 1/x)ˣ = e</p>
          <p>• <strong>对数刻度：</strong> x轴使用对数刻度便于观察大x下的趋势</p>
          <p>• <strong>收敛性：</strong> 随着x增大，函数值从下方逼近e</p>
          <p>• <strong>应用：</strong> 复利计算、概率论中的重要极限</p>
        </div>
      </div>
    </div>
  );
}
