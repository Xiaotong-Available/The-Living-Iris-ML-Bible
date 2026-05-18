'use client';

import React, { useState } from 'react';

type FunctionType = 'quadratic' | 'cubic' | 'sin';

interface FunctionDef {
  id: FunctionType;
  name: string;
  expr: string;
  func: (x: number) => number;
  firstDeriv: (x: number) => number;
  secondDeriv: (x: number) => number;
  firstDerivExpr: string;
  secondDerivExpr: string;
}

const functions: FunctionDef[] = [
  {
    id: 'quadratic',
    name: 'x² - 2',
    expr: 'x² - 2',
    func: (x) => x * x - 2,
    firstDeriv: (x) => 2 * x,
    secondDeriv: (x) => 2,
    firstDerivExpr: '2x',
    secondDerivExpr: '2'
  },
  {
    id: 'cubic',
    name: 'x³ - 3x',
    expr: 'x³ - 3x',
    func: (x) => x * x * x - 3 * x,
    firstDeriv: (x) => 3 * x * x - 3,
    secondDeriv: (x) => 6 * x,
    firstDerivExpr: '3x² - 3',
    secondDerivExpr: '6x'
  },
  {
    id: 'sin',
    name: 'sin(x)',
    expr: 'sin(x)',
    func: (x) => Math.sin(x),
    firstDeriv: (x) => Math.cos(x),
    secondDeriv: (x) => -Math.sin(x),
    firstDerivExpr: 'cos(x)',
    secondDerivExpr: '-sin(x)'
  }
];

export default function DerivativeVisualization() {
  const [selectedFunc, setSelectedFunc] = useState<FunctionType>('quadratic');

  const renderPlot = (dataFunc: (x: number) => number, title: string, color: string, yLabel: string) => {
    const width = 600, height = 200;
    const margin = { left: 50, right: 30, top: 30, bottom: 40 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const funcDef = functions.find(f => f.id === selectedFunc)!;
    const xMin = selectedFunc === 'sin' ? -Math.PI * 2 : -2;
    const xMax = selectedFunc === 'sin' ? Math.PI * 2 : 2;

    const xArray: number[] = [];
    const yArray: number[] = [];
    
    for (let x = xMin; x <= xMax; x += (xMax - xMin) / 200) {
      xArray.push(x);
      yArray.push(dataFunc(x));
    }

    const yMin = Math.min(...yArray) * 1.1;
    const yMax = Math.max(...yArray) * 1.1;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => {
      if (yMax === yMin) return margin.top + plotHeight / 2;
      return margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;
    };

    const pathData = xArray.map((x, i) => {
      const px = scaleX(x);
      const py = scaleY(yArray[i]);
      return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
    }).join(' ');

    return (
      <svg width={width} height={height} className="bg-white">
        {/* Grid */}
        <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={height - margin.bottom} stroke="#E5E7EB" strokeWidth="1" />
        <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#E5E7EB" strokeWidth="1" />

        {/* Function curve */}
        <path d={pathData} stroke={color} strokeWidth="2.5" fill="none" />

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="1.5" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="1.5" />

        {/* Title */}
        <text x={width / 2} y={margin.top - 10} fontSize="12" textAnchor="middle" fontWeight="bold" fill={color}>
          {title}
        </text>

        {/* Y label */}
        <text x={15} y={height / 2} fontSize="10" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 15, ${height / 2})`} fill="#64748B">
          {yLabel}
        </text>
      </svg>
    );
  };

  const currentFunc = functions.find(f => f.id === selectedFunc)!;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">一阶、二阶导数可视化</h3>
        <p className="text-slate-600">
          观察函数、一阶导数（斜率）和二阶导数（曲率）的关系
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Original Function */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <div className="text-sm text-blue-900 mb-2 font-semibold">
                原函数: f(x) = {currentFunc.expr}
              </div>
              {renderPlot(currentFunc.func, `f(x) = ${currentFunc.expr}`, '#3B82F6', 'f(x)')}
            </div>

            {/* First Derivative */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
              <div className="text-sm text-green-900 mb-2 font-semibold">
                一阶导数: f'(x) = {currentFunc.firstDerivExpr}
              </div>
              {renderPlot(currentFunc.firstDeriv, `f'(x) = ${currentFunc.firstDerivExpr}`, '#10B981', "f'(x)")}
            </div>

            {/* Second Derivative */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
              <div className="text-sm text-purple-900 mb-2 font-semibold">
                二阶导数: f''(x) = {currentFunc.secondDerivExpr}
              </div>
              {renderPlot(currentFunc.secondDeriv, `f''(x) = ${currentFunc.secondDerivExpr}`, '#8B5CF6', "f''(x)")}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">选择函数</h4>
            <div className="space-y-2">
              {functions.map((func) => (
                <button
                  key={func.id}
                  onClick={() => setSelectedFunc(func.id)}
                  className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                    selectedFunc === func.id
                      ? 'bg-blue-100 border-2 border-blue-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-semibold text-blue-700">
                    {func.name}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    f(x) = {func.expr}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">导数关系</h4>
            <div className="space-y-3 text-xs">
              <div>
                <div className="font-semibold text-blue-700 mb-1">原函数 f(x)</div>
                <div className="text-slate-600">函数值本身</div>
              </div>
              <div>
                <div className="font-semibold text-green-700 mb-1">一阶导数 f'(x)</div>
                <div className="text-slate-600">
                  • f'(x) {'>'} 0: 递增<br/>
                  • f'(x) {'<'} 0: 递减<br/>
                  • f'(x) = 0: 极值点
                </div>
              </div>
              <div>
                <div className="font-semibold text-purple-700 mb-1">二阶导数 f''(x)</div>
                <div className="text-slate-600">
                  • f''(x) {'>'} 0: 凹向上<br/>
                  • f''(x) {'<'} 0: 凹向下<br/>
                  • f''(x) = 0: 拐点
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">观察要点</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p>✓ f'(x)的零点对应f(x)的极值</p>
              <p>✓ f'(x)的正负对应f(x)的增减</p>
              <p>✓ f''(x)的正负对应f(x)的凹凸</p>
              <p>✓ f''(x)是f'(x)的变化率</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">🎯 导数的意义</h4>
        <div className="grid md:grid-cols-3 gap-3 text-sm text-orange-800">
          <div>
            <p><strong>几何意义：</strong>切线斜率，瞬时变化率</p>
          </div>
          <div>
            <p><strong>物理意义：</strong>速度是位移的导数，加速度是速度的导数</p>
          </div>
          <div>
            <p><strong>应用：</strong>优化问题、曲线分析、变化趋势预测</p>
          </div>
        </div>
      </div>
    </div>
  );
}
