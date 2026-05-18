'use client';

import React, { useState } from 'react';

type DerivType = 'dxdx' | 'dydy' | 'dxdy';

export default function SecondDerivativeCurvature() {
  const [derivType, setDerivType] = useState<DerivType>('dxdx');

  const evaluateFunction = (x: number, y: number): number => {
    const term1 = 3 * Math.pow(1 - x, 2) * Math.exp(-x * x - Math.pow(y + 1, 2));
    const term2 = -10 * (x / 5 - Math.pow(x, 3) - Math.pow(y, 5)) * Math.exp(-x * x - y * y);
    const term3 = -(1 / 3) * Math.exp(-Math.pow(x + 1, 2) - y * y);
    return term1 + term2 + term3;
  };

  const evaluateSecondDerivative = (x: number, y: number, type: DerivType): number => {
    const h = 0.01;
    
    switch (type) {
      case 'dxdx':
        // ∂²f/∂x²
        return (evaluateFunction(x + h, y) - 2 * evaluateFunction(x, y) + evaluateFunction(x - h, y)) / (h * h);
      case 'dydy':
        // ∂²f/∂y²
        return (evaluateFunction(x, y + h) - 2 * evaluateFunction(x, y) + evaluateFunction(x, y - h)) / (h * h);
      case 'dxdy':
        // ∂²f/∂x∂y
        const fpp = evaluateFunction(x + h, y + h);
        const fpm = evaluateFunction(x + h, y - h);
        const fmp = evaluateFunction(x - h, y + h);
        const fmm = evaluateFunction(x - h, y - h);
        return (fpp - fpm - fmp + fmm) / (4 * h * h);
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

    // Generate data
    const data: number[][] = [];
    for (let i = 0; i <= resolution; i++) {
      data[i] = [];
      for (let j = 0; j <= resolution; j++) {
        const x = xMin + (i / resolution) * (xMax - xMin);
        const y = yMin + (j / resolution) * (yMax - yMin);
        data[i][j] = evaluateSecondDerivative(x, y, derivType);
      }
    }

    const minZ = Math.min(...data.flat());
    const maxZ = Math.max(...data.flat());

    // Generate contour visualization
    const contours: React.ReactElement[] = [];
    const numLevels = 20;
    
    for (let level = 0; level < numLevels; level++) {
      const value = minZ + (level / (numLevels - 1)) * (maxZ - minZ);
      const color = `hsl(${220 - level * 180 / numLevels}, 70%, ${50 + level * 20 / numLevels}%)`;
      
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

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Grid */}
        <line x1={scaleX(0)} y1={margin} x2={scaleX(0)} y2={height - margin} stroke="#E5E7EB" strokeWidth="1" />
        <line x1={margin} y1={scaleY(0)} x2={width - margin} y2={scaleY(0)} stroke="#E5E7EB" strokeWidth="1" />

        {/* Contours */}
        {contours}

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
    switch (derivType) {
      case 'dxdx':
        return '∂²f/∂x²';
      case 'dydy':
        return '∂²f/∂y²';
      case 'dxdy':
        return '∂²f/∂x∂y';
    }
  };

  const getDescription = () => {
    switch (derivType) {
      case 'dxdx':
        return 'x方向的曲率，描述函数在x方向的凹凸性';
      case 'dydy':
        return 'y方向的曲率，描述函数在y方向的凹凸性';
      case 'dxdy':
        return '混合偏导数，描述x和y方向的相互作用';
    }
  };

  const getCurvatureInfo = () => {
    switch (derivType) {
      case 'dxdx':
        return {
          positive: '> 0：沿x方向凹向上',
          negative: '< 0：沿x方向凹向下',
          zero: '= 0：x方向拐点'
        };
      case 'dydy':
        return {
          positive: '> 0：沿y方向凹向上',
          negative: '< 0：沿y方向凹向下',
          zero: '= 0：y方向拐点'
        };
      case 'dxdy':
        return {
          positive: '> 0：正相关曲率',
          negative: '< 0：负相关曲率',
          zero: '= 0：独立方向'
        };
    }
  };

  const curvInfo = getCurvatureInfo();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">二阶偏导数与曲率</h3>
        <p className="text-slate-600">
          二阶偏导数描述函数的曲率特性，用于分析驻点类型和凹凸性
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
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">选择二阶导数</h4>
            <div className="space-y-2">
              <button
                onClick={() => setDerivType('dxdx')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  derivType === 'dxdx'
                    ? 'bg-purple-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <div className="font-mono">∂²f/∂x²</div>
                <div className="text-xs mt-1">x方向曲率</div>
              </button>
              <button
                onClick={() => setDerivType('dydy')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  derivType === 'dydy'
                    ? 'bg-pink-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <div className="font-mono">∂²f/∂y²</div>
                <div className="text-xs mt-1">y方向曲率</div>
              </button>
              <button
                onClick={() => setDerivType('dxdy')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  derivType === 'dxdy'
                    ? 'bg-indigo-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <div className="font-mono">∂²f/∂x∂y</div>
                <div className="text-xs mt-1">混合偏导</div>
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">符号含义</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong className="text-blue-700">{curvInfo.positive}</strong></p>
              <p><strong className="text-orange-700">{curvInfo.negative}</strong></p>
              <p><strong className="text-slate-700">{curvInfo.zero}</strong></p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">Hessian矩阵</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p>二阶偏导数构成Hessian矩阵：</p>
              <div className="bg-white p-2 rounded font-mono text-xs">
                H = [∂²f/∂x²  ∂²f/∂x∂y]<br/>
                    [∂²f/∂x∂y ∂²f/∂y² ]
              </div>
              <p className="mt-2">用于判断驻点类型：</p>
              <p>• det(H) {'>'} 0, ∂²f/∂x² {'>'} 0 → 极小值</p>
              <p>• det(H) {'>'} 0, ∂²f/∂x² {'<'} 0 → 极大值</p>
              <p>• det(H) {'<'} 0 → 鞍点</p>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">颜色说明</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'hsl(220, 70%, 50%)' }}></div>
                <span>蓝色：负值（凹向下）</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'hsl(40, 70%, 70%)' }}></div>
                <span>黄色：正值（凹向上）</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">🔍 二阶导数的应用</h4>
        <div className="grid md:grid-cols-3 gap-3 text-sm text-blue-800">
          <div>
            <p><strong>优化算法：</strong>牛顿法使用Hessian矩阵加速收敛</p>
          </div>
          <div>
            <p><strong>极值判定：</strong>通过二阶导数符号判断极大/极小</p>
          </div>
          <div>
            <p><strong>曲率分析：</strong>理解函数的凹凸性质</p>
          </div>
        </div>
      </div>
    </div>
  );
}
