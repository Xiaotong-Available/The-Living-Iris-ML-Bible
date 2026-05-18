'use client';

import React, { useState } from 'react';

type MethodType = 'bisection' | 'newton' | 'secant';

export default function RootFindingComparison() {
  const [method, setMethod] = useState<MethodType>('newton');
  const [isAnimating, setIsAnimating] = useState(false);
  const [iteration, setIteration] = useState(0);

  const f = (x: number): number => {
    return 2 * x * x - 8 * x + 1;
  };

  const fPrime = (x: number): number => {
    return 4 * x - 8;
  };

  // 生成迭代步骤
  const generateIterations = (): { x: number; fx: number }[] => {
    const steps: { x: number; fx: number }[] = [];
    
    if (method === 'bisection') {
      let a = -2, b = 2;
      for (let i = 0; i < 10; i++) {
        const c = (a + b) / 2;
        steps.push({ x: c, fx: f(c) });
        if (f(c) * f(a) < 0) {
          b = c;
        } else {
          a = c;
        }
      }
    } else if (method === 'newton') {
      let x = -2;
      for (let i = 0; i < 6; i++) {
        steps.push({ x, fx: f(x) });
        x = x - f(x) / fPrime(x);
      }
    } else { // secant
      let x0 = -3, x1 = -2;
      steps.push({ x: x0, fx: f(x0) });
      steps.push({ x: x1, fx: f(x1) });
      for (let i = 0; i < 6; i++) {
        const x2 = x1 - f(x1) * (x1 - x0) / (f(x1) - f(x0));
        steps.push({ x: x2, fx: f(x2) });
        x0 = x1;
        x1 = x2;
      }
    }
    
    return steps;
  };

  const steps = generateIterations();
  const currentSteps = steps.slice(0, Math.min(iteration + 1, steps.length));

  const renderPlot = () => {
    const width = 600, height = 600;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const xMin = -3, xMax = 3;
    const xData: number[] = [];
    const yData: number[] = [];
    
    for (let x = xMin; x <= xMax; x += 0.02) {
      xData.push(x);
      yData.push(f(x));
    }

    const yMin = Math.min(...yData) * 1.1;
    const yMax = Math.max(...yData) * 1.1;

    const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - ((y - yMin) / (yMax - yMin)) * plotHeight;

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Function curve */}
        <path
          d={xData.map((x, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(yData[i])}`).join(' ')}
          stroke="#3B82F6"
          strokeWidth="2.5"
          fill="none"
        />

        {/* Zero line */}
        <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#000" strokeWidth="1" strokeDasharray="5,5" />

        {/* Iteration visualization */}
        {currentSteps.map((step, i) => {
          if (method === 'newton' && i < currentSteps.length - 1) {
            const nextStep = currentSteps[i + 1];
            return (
              <g key={`iter-${i}`}>
                <line x1={scaleX(step.x)} y1={scaleY(0)} x2={scaleX(step.x)} y2={scaleY(step.fx)} stroke="#EF4444" strokeWidth="0.5" />
                <line x1={scaleX(step.x)} y1={scaleY(step.fx)} x2={scaleX(nextStep.x)} y2={scaleY(0)} stroke="#10B981" strokeWidth="1" />
                <circle cx={scaleX(step.x)} cy={scaleY(step.fx)} r="4" fill="#EF4444" />
              </g>
            );
          } else if (method === 'secant' && i >= 1 && i < currentSteps.length - 1) {
            const prevStep = currentSteps[i - 1];
            const nextStep = currentSteps[i + 1];
            return (
              <g key={`iter-${i}`}>
                <line x1={scaleX(prevStep.x)} y1={scaleY(prevStep.fx)} x2={scaleX(step.x)} y2={scaleY(step.fx)} stroke="#8B5CF6" strokeWidth="1" />
                <circle cx={scaleX(step.x)} cy={scaleY(step.fx)} r="4" fill="#EF4444" />
              </g>
            );
          } else if (method === 'bisection') {
            return (
              <circle key={`iter-${i}`} cx={scaleX(step.x)} cy={scaleY(0)} r="4" fill="#10B981" />
            );
          }
          return null;
        })}

        {/* Current point */}
        {currentSteps.length > 0 && (
          <circle 
            cx={scaleX(currentSteps[currentSteps.length - 1].x)} 
            cy={method === 'bisection' ? scaleY(0) : scaleY(currentSteps[currentSteps.length - 1].fx)} 
            r="6" 
            fill="#FBBF24" 
            stroke="#F59E0B" 
            strokeWidth="2"
          />
        )}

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
          f(x) = 2x² - 8x + 1
        </text>
      </svg>
    );
  };

  const handleAnimate = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIteration(0);
    
    const maxIter = steps.length;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setIteration(i);
      if (i >= maxIter - 1) {
        clearInterval(timer);
        setIsAnimating(false);
      }
    }, 500);
  };

  const getMethodName = () => {
    switch (method) {
      case 'bisection': return '二分法';
      case 'newton': return '牛顿法';
      case 'secant': return '割线法';
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">数值求根方法对比</h3>
        <p className="text-slate-600">
          对比三种经典求根方法的迭代过程和收敛速度
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <div className="text-center mb-3">
              <h4 className="text-lg font-semibold text-slate-800">{getMethodName()}</h4>
              <p className="text-sm text-slate-600">迭代次数: {iteration} / {steps.length - 1}</p>
            </div>
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">选择方法</h4>
            <div className="space-y-2">
              <button
                onClick={() => { setMethod('bisection'); setIteration(0); }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  method === 'bisection'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                二分法
              </button>
              <button
                onClick={() => { setMethod('newton'); setIteration(0); }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  method === 'newton'
                    ? 'bg-red-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                牛顿法
              </button>
              <button
                onClick={() => { setMethod('secant'); setIteration(0); }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  method === 'secant'
                    ? 'bg-purple-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                割线法
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">动画控制</h4>
            <button
              onClick={handleAnimate}
              disabled={isAnimating}
              className={`w-full px-4 py-2 rounded font-semibold transition-all ${
                isAnimating
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isAnimating ? '播放中...' : '播放动画'}
            </button>
            <div className="mt-2">
              <input
                type="range"
                min="0"
                max={steps.length - 1}
                value={iteration}
                onChange={(e) => setIteration(Number(e.target.value))}
                className="w-full"
                disabled={isAnimating}
              />
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">方法特点</h4>
            <div className="text-xs text-slate-700 space-y-3">
              {method === 'bisection' && (
                <div className="bg-white p-2 rounded">
                  <strong className="text-green-700">二分法：</strong><br/>
                  • 线性收敛<br/>
                  • 需要初始区间[a,b]<br/>
                  • f(a)·f(b) {'<'} 0<br/>
                  • 稳定但慢
                </div>
              )}
              {method === 'newton' && (
                <div className="bg-white p-2 rounded">
                  <strong className="text-red-700">牛顿法：</strong><br/>
                  • 二次收敛（最快）<br/>
                  • 需要导数f'(x)<br/>
                  • xₙ₊₁ = xₙ - f(xₙ)/f'(xₙ)<br/>
                  • 依赖初值
                </div>
              )}
              {method === 'secant' && (
                <div className="bg-white p-2 rounded">
                  <strong className="text-purple-700">割线法：</strong><br/>
                  • 超线性收敛<br/>
                  • 不需要导数<br/>
                  • 用差分近似导数<br/>
                  • 介于二分和牛顿间
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">收敛速度</h4>
            <div className="text-xs text-slate-700 space-y-1">
              <p><strong>牛顿法：</strong>最快（5-6次）</p>
              <p><strong>割线法：</strong>中等（7-8次）</p>
              <p><strong>二分法：</strong>最慢（20+次）</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
