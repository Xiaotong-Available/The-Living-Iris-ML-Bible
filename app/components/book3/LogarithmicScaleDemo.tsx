'use client';

import React, { useState } from 'react';

type ScaleMode = 'linear' | 'log-x' | 'log-y' | 'log-xy';

export default function LogarithmicScaleDemo() {
  const [scaleMode, setScaleMode] = useState<ScaleMode>('linear');

  const generateFunctionData = (func: 'exp' | 'linear' | 'log', xMin: number, xMax: number, numPoints: number = 100) => {
    const points: { x: number; y: number }[] = [];
    
    for (let i = 0; i <= numPoints; i++) {
      const x = xMin + (i / numPoints) * (xMax - xMin);
      let y = 0;
      
      switch (func) {
        case 'exp':
          y = Math.pow(10, x);
          break;
        case 'linear':
          y = x;
          break;
        case 'log':
          y = Math.log(x);
          break;
      }
      
      if (isFinite(y) && y > 0.001 && y < 10000) {
        points.push({ x, y });
      }
    }
    
    return points;
  };

  const toLogScale = (value: number, min: number, max: number, pixelMin: number, pixelMax: number): number => {
    const logMin = Math.log10(Math.max(0.001, min));
    const logMax = Math.log10(max);
    const logValue = Math.log10(Math.max(0.001, value));
    return pixelMin + ((logValue - logMin) / (logMax - logMin)) * (pixelMax - pixelMin);
  };

  const toLinearScale = (value: number, min: number, max: number, pixelMin: number, pixelMax: number): number => {
    return pixelMin + ((value - min) / (max - min)) * (pixelMax - pixelMin);
  };

  const renderPlot = () => {
    const width = 600, height = 600;
    const margin = 60;
    const plotWidth = width - 2 * margin;
    const plotHeight = height - 2 * margin;

    let xMin = 0.1, xMax = 10, yMin = 0.1, yMax = 10;
    
    if (scaleMode === 'log-x' || scaleMode === 'log-xy') {
      xMin = 0.1;
      xMax = 1000;
    }
    if (scaleMode === 'log-y' || scaleMode === 'log-xy') {
      yMin = 0.1;
      yMax = 1000;
    }

    const expData = generateFunctionData('exp', 0.1, scaleMode.includes('log-x') ? 3 : 10, 100);
    const linearData = generateFunctionData('linear', 0.1, scaleMode.includes('log-x') ? 1000 : 10, 100);
    const logData = generateFunctionData('log', scaleMode.includes('log-x') ? 1 : 0.1, scaleMode.includes('log-x') ? 1000 : 10, 100);

    const toScreenX = (x: number) => {
      if (scaleMode === 'log-x' || scaleMode === 'log-xy') {
        return margin + toLogScale(x, xMin, xMax, 0, plotWidth);
      }
      return margin + toLinearScale(x, xMin, xMax, 0, plotWidth);
    };

    const toScreenY = (y: number) => {
      if (scaleMode === 'log-y' || scaleMode === 'log-xy') {
        return height - margin - toLogScale(y, yMin, yMax, 0, plotHeight);
      }
      return height - margin - toLinearScale(y, yMin, yMax, 0, plotHeight);
    };

    const pathFromData = (data: { x: number; y: number }[]) => {
      if (data.length === 0) return '';
      return `M ${data.map(p => `${toScreenX(p.x)},${toScreenY(p.y)}`).join(' L ')}`;
    };

    // Grid lines
    const gridLines: React.ReactElement[] = [];
    const xTicks = scaleMode.includes('log-x') ? [0.1, 1, 10, 100, 1000] : [-1, 0, 2, 4, 6, 8, 10];
    const yTicks = scaleMode.includes('log-y') ? [0.1, 1, 10, 100, 1000] : [-1, 0, 2, 4, 6, 8, 10];

    xTicks.forEach(tick => {
      if (tick >= xMin && tick <= xMax) {
        const x = toScreenX(tick);
        gridLines.push(
          <line key={`x-${tick}`} x1={x} y1={margin} x2={x} y2={height - margin} stroke="#E5E7EB" strokeWidth="0.5" />
        );
        gridLines.push(
          <text key={`x-label-${tick}`} x={x} y={height - margin + 20} fontSize="10" textAnchor="middle" fill="#64748B">
            {tick >= 1 ? tick.toFixed(0) : tick.toFixed(1)}
          </text>
        );
      }
    });

    yTicks.forEach(tick => {
      if (tick >= yMin && tick <= yMax) {
        const y = toScreenY(tick);
        gridLines.push(
          <line key={`y-${tick}`} x1={margin} y1={y} x2={width - margin} y2={y} stroke="#E5E7EB" strokeWidth="0.5" />
        );
        gridLines.push(
          <text key={`y-label-${tick}`} x={margin - 10} y={y + 5} fontSize="10" textAnchor="end" fill="#64748B">
            {tick >= 1 ? tick.toFixed(0) : tick.toFixed(1)}
          </text>
        );
      }
    });

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {gridLines}

        {/* Axes */}
        <line x1={margin} y1={height - margin} x2={width - margin} y2={height - margin} stroke="#374151" strokeWidth="2" />
        <line x1={margin} y1={margin} x2={margin} y2={height - margin} stroke="#374151" strokeWidth="2" />
        <text x={width - margin + 10} y={height - margin + 5} fontSize="12" fontWeight="bold">x</text>
        <text x={margin} y={margin - 10} fontSize="12" fontWeight="bold">y</text>

        {/* Function curves */}
        <path d={pathFromData(expData)} stroke="#EF4444" strokeWidth="2.5" fill="none" />
        <path d={pathFromData(linearData)} stroke="#1E293B" strokeWidth="2.5" fill="none" />
        <path d={pathFromData(logData)} stroke="#3B82F6" strokeWidth="2.5" fill="none" />
      </svg>
    );
  };

  const getModeDescription = () => {
    switch (scaleMode) {
      case 'linear':
        return { title: '线性坐标', desc: '两轴均为线性刻度' };
      case 'log-x':
        return { title: 'x轴对数坐标', desc: 'x轴对数刻度，y轴线性刻度' };
      case 'log-y':
        return { title: 'y轴对数坐标', desc: 'x轴线性刻度，y轴对数刻度' };
      case 'log-xy':
        return { title: '双对数坐标', desc: '两轴均为对数刻度' };
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">对数坐标系</h3>
        <p className="text-slate-600">
          对比不同坐标刻度下的函数表现
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前模式</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-blue-700 mb-1">
                {getModeDescription().title}
              </div>
              <div className="text-xs text-slate-600">
                {getModeDescription().desc}
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">坐标刻度</h4>
            <div className="space-y-2">
              <button
                onClick={() => setScaleMode('linear')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  scaleMode === 'linear'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                线性坐标
              </button>
              <button
                onClick={() => setScaleMode('log-x')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  scaleMode === 'log-x'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                x轴对数
              </button>
              <button
                onClick={() => setScaleMode('log-y')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  scaleMode === 'log-y'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                y轴对数
              </button>
              <button
                onClick={() => setScaleMode('log-xy')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  scaleMode === 'log-xy'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                双对数
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">函数图例</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-red-500"></div>
                <span className="text-slate-700">f(x) = 10^x</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-slate-800"></div>
                <span className="text-slate-700">f(x) = x</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-blue-500"></div>
                <span className="text-slate-700">f(x) = log(x)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">📊 对数坐标的意义</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>线性坐标</strong>：适合观察绝对值变化</p>
          <p>• <strong>对数坐标</strong>：适合观察相对变化和倍数关系</p>
          <p>• <strong>指数函数</strong>：在y轴对数坐标下呈直线</p>
          <p>• <strong>幂函数</strong>：在双对数坐标下呈直线</p>
          <p>• <strong>应用</strong>：科学计数、数据分析、信号处理</p>
        </div>
      </div>
    </div>
  );
}
