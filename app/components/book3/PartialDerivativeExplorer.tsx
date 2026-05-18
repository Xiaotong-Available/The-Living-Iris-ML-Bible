'use client';

import React, { useState } from 'react';

type ViewType = 'function' | 'dx' | 'dy';

export default function PartialDerivativeExplorer() {
  const [viewType, setViewType] = useState<ViewType>('function');
  const [showContour, setShowContour] = useState(true);

  // Simplified function for visualization (approximation of the complex function)
  const evaluateFunction = (x: number, y: number): number => {
    const term1 = 3 * Math.pow(1 - x, 2) * Math.exp(-x * x - Math.pow(y + 1, 2));
    const term2 = -10 * (x / 5 - Math.pow(x, 3) - Math.pow(y, 5)) * Math.exp(-x * x - y * y);
    const term3 = -(1 / 3) * Math.exp(-Math.pow(x + 1, 2) - y * y);
    return term1 + term2 + term3;
  };

  const evaluateDerivativeX = (x: number, y: number): number => {
    const h = 0.01;
    return (evaluateFunction(x + h, y) - evaluateFunction(x - h, y)) / (2 * h);
  };

  const evaluateDerivativeY = (x: number, y: number): number => {
    const h = 0.01;
    return (evaluateFunction(x, y + h) - evaluateFunction(x, y - h)) / (2 * h);
  };

  const getCurrentFunction = (x: number, y: number): number => {
    switch (viewType) {
      case 'function':
        return evaluateFunction(x, y);
      case 'dx':
        return evaluateDerivativeX(x, y);
      case 'dy':
        return evaluateDerivativeY(x, y);
    }
  };

  const renderContourPlot = () => {
    const width = 500, height = 500;
    const margin = 40;
    const plotSize = width - 2 * margin;

    const xMin = -3, xMax = 3;
    const yMin = -3, yMax = 3;
    const resolution = 60;

    const scaleX = (x: number) => margin + ((x - xMin) / (xMax - xMin)) * plotSize;
    const scaleY = (y: number) => margin + ((yMax - y) / (yMax - yMin)) * plotSize;

    // Generate contour data
    const data: number[][] = [];
    for (let i = 0; i <= resolution; i++) {
      data[i] = [];
      for (let j = 0; j <= resolution; j++) {
        const x = xMin + (i / resolution) * (xMax - xMin);
        const y = yMin + (j / resolution) * (yMax - yMin);
        data[i][j] = getCurrentFunction(x, y);
      }
    }

    const minZ = Math.min(...data.flat());
    const maxZ = Math.max(...data.flat());

    // Generate contour lines
    const contours: React.ReactElement[] = [];
    const numLevels = 15;
    
    for (let level = 0; level < numLevels; level++) {
      const value = minZ + (level / (numLevels - 1)) * (maxZ - minZ);
      const color = `hsl(${220 - level * 180 / numLevels}, 70%, ${50 + level * 20 / numLevels}%)`;
      
      // Simple contour approximation
      for (let i = 0; i < resolution; i++) {
        for (let j = 0; j < resolution; j++) {
          const x = xMin + (i / resolution) * (xMax - xMin);
          const y = yMin + (j / resolution) * (yMax - yMin);
          const z = data[i][j];
          
          if (Math.abs(z - value) < (maxZ - minZ) / (numLevels * 2)) {
            contours.push(
              <circle
                key={`contour-${level}-${i}-${j}`}
                cx={scaleX(x)}
                cy={scaleY(y)}
                r="1.5"
                fill={color}
                opacity="0.6"
              />
            );
          }
        }
      }
    }

    // Zero contour for derivatives
    if (viewType !== 'function') {
      const zeroColor = viewType === 'dx' ? '#339933' : '#00448A';
      for (let i = 0; i < resolution; i++) {
        for (let j = 0; j < resolution; j++) {
          const x = xMin + (i / resolution) * (xMax - xMin);
          const y = yMin + (j / resolution) * (yMax - yMin);
          const z = data[i][j];
          
          if (Math.abs(z) < (maxZ - minZ) / 20) {
            contours.push(
              <circle
                key={`zero-${i}-${j}`}
                cx={scaleX(x)}
                cy={scaleY(y)}
                r="2"
                fill={zeroColor}
              />
            );
          }
        }
      }
    }

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Grid */}
        <line x1={scaleX(0)} y1={margin} x2={scaleX(0)} y2={height - margin} stroke="#E5E7EB" strokeWidth="1" />
        <line x1={margin} y1={scaleY(0)} x2={width - margin} y2={scaleY(0)} stroke="#E5E7EB" strokeWidth="1" />

        {/* Contours */}
        {showContour && contours}

        {/* Axes */}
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
        {[-3, -2, -1, 0, 1, 2, 3].map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={height - margin - 5} x2={scaleX(tick)} y2={height - margin + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={height - margin + 20} fontSize="10" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}
        {[-3, -2, -1, 0, 1, 2, 3].map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin - 5} y1={scaleY(tick)} x2={margin + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin - 10} y={scaleY(tick) + 4} fontSize="10" textAnchor="end" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  const getTitle = () => {
    switch (viewType) {
      case 'function':
        return 'f(x, y)';
      case 'dx':
        return '∂f/∂x';
      case 'dy':
        return '∂f/∂y';
    }
  };

  const getDescription = () => {
    switch (viewType) {
      case 'function':
        return '原函数的等高线图，展示函数值的分布';
      case 'dx':
        return '对x的偏导数，绿色线表示∂f/∂x=0（x方向局部平坦）';
      case 'dy':
        return '对y的偏导数，蓝色线表示∂f/∂y=0（y方向局部平坦）';
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">一阶偏导数探索器</h3>
        <p className="text-slate-600">
          观察二元函数及其偏导数的等高线，理解偏导数的几何意义
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <div className="text-center mb-3">
              <h4 className="text-lg font-semibold text-slate-800">{getTitle()}</h4>
              <p className="text-sm text-slate-600">{getDescription()}</p>
            </div>
            {renderContourPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">选择视图</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewType('function')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewType === 'function'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                原函数 f(x,y)
              </button>
              <button
                onClick={() => setViewType('dx')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewType === 'dx'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                x方向偏导 ∂f/∂x
              </button>
              <button
                onClick={() => setViewType('dy')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewType === 'dy'
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                y方向偏导 ∂f/∂y
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showContour}
                onChange={(e) => setShowContour(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-slate-700">显示等高线</span>
            </label>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">偏导数意义</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>∂f/∂x:</strong> 固定y，f沿x方向的变化率</p>
              <p><strong>∂f/∂y:</strong> 固定x，f沿y方向的变化率</p>
              <p><strong>零等高线:</strong> 偏导数为0的点，该方向局部平坦</p>
              <p><strong>驻点:</strong> ∂f/∂x=0且∂f/∂y=0的交点</p>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">颜色说明</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'hsl(220, 70%, 50%)' }}></div>
                <span>蓝色：低值区域</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'hsl(40, 70%, 70%)' }}></div>
                <span>黄色：高值区域</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-green-600"></div>
                <span>绿色：∂f/∂x = 0</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-blue-700"></div>
                <span>深蓝：∂f/∂y = 0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
