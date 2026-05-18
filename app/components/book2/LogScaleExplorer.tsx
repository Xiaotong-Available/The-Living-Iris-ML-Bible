'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const LogScaleExplorer = () => {
  const [xScale, setXScale] = useState<'linear' | 'log'>('linear');
  const [yScale, setYScale] = useState<'linear' | 'log'>('linear');

  const generateData = () => {
    const X: number[] = [];
    const Y1: number[] = [];
    const Y2: number[] = [];
    const Y3: number[] = [];
    
    for (let i = 0.001; i <= 10; i += 0.1) {
      X.push(i);
      Y1.push(Math.pow(10, i));
      Y2.push(i);
      Y3.push(Math.log10(i));
    }
    return { X, Y1, Y2, Y3 };
  };

  const { X, Y1, Y2, Y3 } = generateData();
  
  const width = 400;
  const height = 350;
  const padding = 50;

  const scaleX = (val: number) => {
    if (xScale === 'log') {
      if (val <= 0) return padding;
      const logVal = Math.log10(val);
      const logMin = Math.log10(0.001);
      const logMax = Math.log10(10);
      return padding + ((logVal - logMin) / (logMax - logMin)) * (width - 2 * padding);
    }
    return padding + (val / 10) * (width - 2 * padding);
  };

  const scaleY = (val: number) => {
    if (yScale === 'log') {
      if (val <= 0) return height - padding;
      const logVal = Math.log10(val);
      const logMin = Math.log10(0.001);
      const logMax = Math.log10(10);
      return height - padding - ((logVal - logMin) / (logMax - logMin)) * (height - 2 * padding);
    }
    const yMin = 0;
    const yMax = 10;
    return height - padding - ((val - yMin) / (yMax - yMin)) * (height - 2 * padding);
  };

  const createPath = (xData: number[], yData: number[]) => {
    return xData
      .map((x, i) => {
        const y = yData[i];
        if (y <= 0 || y > 10) return null;
        return `${i === 0 ? 'M' : 'L'} ${scaleX(x)} ${scaleY(y)}`;
      })
      .filter(Boolean)
      .join(' ');
  };

  const xTicks = xScale === 'log' ? [0.001, 0.01, 0.1, 1, 10] : [0, 2, 4, 6, 8, 10];
  const yTicks = yScale === 'log' ? [0.001, 0.01, 0.1, 1, 10] : [0, 2, 4, 6, 8, 10];

  const formatTick = (val: number, isLog: boolean) => {
    if (!isLog) return val.toFixed(0);
    if (val === 0.001) return '10⁻³';
    if (val === 0.01) return '10⁻²';
    if (val === 0.1) return '10⁻¹';
    if (val === 1) return '10⁰';
    if (val === 10) return '10¹';
    return val.toString();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>4.4 对数坐标探索器</CardTitle>
        <p className="text-sm text-slate-600">
          对比线性和对数坐标系下的函数行为
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <div className="mb-4 p-3 bg-slate-50 rounded-lg text-sm space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>f(x) = 10ˣ</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded"></div>
                <span>f(x) = x</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>f(x) = log₁₀(x)</span>
              </div>
            </div>

            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-white">
              {/* 网格 */}
              {xTicks.map((tick) => (
                <line
                  key={`x-grid-${tick}`}
                  x1={scaleX(tick)}
                  y1={padding}
                  x2={scaleX(tick)}
                  y2={height - padding}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
              ))}
              {yTicks.map((tick) => (
                <line
                  key={`y-grid-${tick}`}
                  x1={padding}
                  y1={scaleY(tick)}
                  x2={width - padding}
                  y2={scaleY(tick)}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
              ))}

              {/* 函数曲线 */}
              <path d={createPath(X, Y1)} fill="none" stroke="#3b82f6" strokeWidth="2" />
              <path d={createPath(X, Y2)} fill="none" stroke="#f97316" strokeWidth="2" />
              <path d={createPath(X, Y3)} fill="none" stroke="#22c55e" strokeWidth="2" />

              {/* 坐标轴 */}
              <line
                x1={padding}
                y1={padding}
                x2={padding}
                y2={height - padding}
                stroke="#000"
                strokeWidth="2"
              />
              <line
                x1={padding}
                y1={height - padding}
                x2={width - padding}
                y2={height - padding}
                stroke="#000"
                strokeWidth="2"
              />

              {/* X轴刻度 */}
              {xTicks.map((tick) => (
                <g key={`x-tick-${tick}`}>
                  <line
                    x1={scaleX(tick)}
                    y1={height - padding}
                    x2={scaleX(tick)}
                    y2={height - padding + 5}
                    stroke="#000"
                    strokeWidth="2"
                  />
                  <text
                    x={scaleX(tick)}
                    y={height - padding + 18}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#000"
                  >
                    {formatTick(tick, xScale === 'log')}
                  </text>
                </g>
              ))}

              {/* Y轴刻度 */}
              {yTicks.map((tick) => (
                <g key={`y-tick-${tick}`}>
                  <line
                    x1={padding - 5}
                    y1={scaleY(tick)}
                    x2={padding}
                    y2={scaleY(tick)}
                    stroke="#000"
                    strokeWidth="2"
                  />
                  <text
                    x={padding - 10}
                    y={scaleY(tick)}
                    textAnchor="end"
                    alignmentBaseline="middle"
                    fontSize="10"
                    fill="#000"
                  >
                    {formatTick(tick, yScale === 'log')}
                  </text>
                </g>
              ))}

              {/* 轴标签 */}
              <text
                x={width / 2}
                y={height - 10}
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#000"
              >
                {xScale === 'log' ? 'Logarithmic' : 'Linear'}
              </text>
              <text
                x={15}
                y={height / 2}
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#000"
                transform={`rotate(-90, 15, ${height / 2})`}
              >
                {yScale === 'log' ? 'Logarithmic' : 'Linear'}
              </text>
            </svg>
          </div>

          {/* 控制面板 */}
          <div className="space-y-6">
            {/* 坐标系选择 */}
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-2">X轴坐标系</h4>
                <div className="flex gap-2">
                  <button
                    onClick={() => setXScale('linear')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      xScale === 'linear'
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    线性
                  </button>
                  <button
                    onClick={() => setXScale('log')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      xScale === 'log'
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    对数
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-2">Y轴坐标系</h4>
                <div className="flex gap-2">
                  <button
                    onClick={() => setYScale('linear')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      yScale === 'linear'
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    线性
                  </button>
                  <button
                    onClick={() => setYScale('log')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      yScale === 'log'
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    对数
                  </button>
                </div>
              </div>
            </div>

            {/* 快捷组合 */}
            <div>
              <h4 className="font-semibold text-sm mb-2">常用组合</h4>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setXScale('linear');
                    setYScale('linear');
                  }}
                  className="px-3 py-2 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  线性-线性
                </button>
                <button
                  onClick={() => {
                    setXScale('log');
                    setYScale('linear');
                  }}
                  className="px-3 py-2 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  对数-线性
                </button>
                <button
                  onClick={() => {
                    setXScale('linear');
                    setYScale('log');
                  }}
                  className="px-3 py-2 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  线性-对数
                </button>
                <button
                  onClick={() => {
                    setXScale('log');
                    setYScale('log');
                  }}
                  className="px-3 py-2 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  对数-对数
                </button>
              </div>
            </div>

            {/* 观察要点 */}
            <div className="p-4 bg-amber-50 rounded-lg text-sm">
              <h4 className="font-semibold text-amber-900 mb-2">🔍 观察要点</h4>
              <ul className="space-y-1 text-amber-800">
                <li>• 指数函数在<strong>对数-线性</strong>坐标系中变为直线</li>
                <li>• 幂函数在<strong>对数-对数</strong>坐标系中变为直线</li>
                <li>• 对数函数在<strong>线性-对数</strong>坐标系中变为直线</li>
                <li>• 对数坐标压缩大数值范围，便于观察跨度大的数据</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 说明 */}
        <div className="mt-6 p-4 bg-indigo-50 rounded-lg text-sm">
          <h4 className="font-semibold text-indigo-900 mb-2">💡 关键概念</h4>
          <ul className="space-y-1 text-indigo-800">
            <li>• <strong>对数坐标</strong>：ax.set_xscale(&apos;log&apos;), ax.set_yscale(&apos;log&apos;)</li>
            <li>• <strong>用途</strong>：显示跨越多个数量级的数据（如0.001到1000）</li>
            <li>• <strong>网格</strong>：对数坐标的网格间距不均匀，反映数量级变化</li>
            <li>• <strong>半对数图</strong>：一轴对数一轴线性，用于指数增长数据</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default LogScaleExplorer;
