'use client';

import React, { useState } from 'react';

export default function CriticalPointsFinder() {
  const [show3D, setShow3D] = useState(false);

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

  const renderPlot = () => {
    const width = 600, height = 600;
    const margin = 50;
    const plotSize = width - 2 * margin;

    const xMin = -3, xMax = 3;
    const yMin = -3, yMax = 3;
    const resolution = 80;

    const scaleX = (x: number) => margin + ((x - xMin) / (xMax - xMin)) * plotSize;
    const scaleY = (y: number) => margin + ((yMax - y) / (yMax - yMin)) * plotSize;

    // Generate data
    const dataF: number[][] = [];
    const dataDx: number[][] = [];
    const dataDy: number[][] = [];
    
    for (let i = 0; i <= resolution; i++) {
      dataF[i] = [];
      dataDx[i] = [];
      dataDy[i] = [];
      for (let j = 0; j <= resolution; j++) {
        const x = xMin + (i / resolution) * (xMax - xMin);
        const y = yMin + (j / resolution) * (yMax - yMin);
        dataF[i][j] = evaluateFunction(x, y);
        dataDx[i][j] = evaluateDerivativeX(x, y);
        dataDy[i][j] = evaluateDerivativeY(x, y);
      }
    }

    const minF = Math.min(...dataF.flat());
    const maxF = Math.max(...dataF.flat());
    const maxDx = Math.max(...dataDx.flat().map(Math.abs));
    const maxDy = Math.max(...dataDy.flat().map(Math.abs));

    // Background contours of f(x,y)
    const fContours: React.ReactElement[] = [];
    const numLevels = 20;
    
    for (let level = 0; level < numLevels; level++) {
      const value = minF + (level / (numLevels - 1)) * (maxF - minF);
      const color = `hsl(${220 - level * 180 / numLevels}, 70%, ${50 + level * 20 / numLevels}%)`;
      
      for (let i = 0; i < resolution; i++) {
        for (let j = 0; j < resolution; j++) {
          const x = xMin + (i / resolution) * (xMax - xMin);
          const y = yMin + (j / resolution) * (yMax - yMin);
          const z = dataF[i][j];
          
          if (Math.abs(z - value) < (maxF - minF) / (numLevels * 2)) {
            fContours.push(
              <circle
                key={`f-${level}-${i}-${j}`}
                cx={scaleX(x)}
                cy={scaleY(y)}
                r="1.5"
                fill={color}
                opacity="0.3"
              />
            );
          }
        }
      }
    }

    // Zero contour of ∂f/∂x (green)
    const dxZeroContour: React.ReactElement[] = [];
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = xMin + (i / resolution) * (xMax - xMin);
        const y = yMin + (j / resolution) * (yMax - yMin);
        const z = dataDx[i][j];
        
        if (Math.abs(z) < maxDx / 15) {
          dxZeroContour.push(
            <circle
              key={`dx-zero-${i}-${j}`}
              cx={scaleX(x)}
              cy={scaleY(y)}
              r="2"
              fill="#339933"
            />
          );
        }
      }
    }

    // Zero contour of ∂f/∂y (blue)
    const dyZeroContour: React.ReactElement[] = [];
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = xMin + (i / resolution) * (xMax - xMin);
        const y = yMin + (j / resolution) * (yMax - yMin);
        const z = dataDy[i][j];
        
        if (Math.abs(z) < maxDy / 15) {
          dyZeroContour.push(
            <circle
              key={`dy-zero-${i}-${j}`}
              cx={scaleX(x)}
              cy={scaleY(y)}
              r="2"
              fill="#00448A"
            />
          );
        }
      }
    }

    // Find approximate critical points (intersections)
    const criticalPoints: { x: number; y: number; z: number }[] = [];
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = xMin + (i / resolution) * (xMax - xMin);
        const y = yMin + (j / resolution) * (yMax - yMin);
        const dx = dataDx[i][j];
        const dy = dataDy[i][j];
        
        if (Math.abs(dx) < maxDx / 10 && Math.abs(dy) < maxDy / 10) {
          const z = dataF[i][j];
          // Check if not too close to existing points
          const tooClose = criticalPoints.some(p => 
            Math.abs(p.x - x) < 0.3 && Math.abs(p.y - y) < 0.3
          );
          if (!tooClose) {
            criticalPoints.push({ x, y, z });
          }
        }
      }
    }

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Grid */}
        <line x1={scaleX(0)} y1={margin} x2={scaleX(0)} y2={height - margin} stroke="#E5E7EB" strokeWidth="1" />
        <line x1={margin} y1={scaleY(0)} x2={width - margin} y2={scaleY(0)} stroke="#E5E7EB" strokeWidth="1" />

        {/* Background function contours */}
        {fContours}

        {/* Zero contours */}
        {dxZeroContour}
        {dyZeroContour}

        {/* Critical points */}
        {criticalPoints.map((point, idx) => (
          <g key={`critical-${idx}`}>
            <circle
              cx={scaleX(point.x)}
              cy={scaleY(point.y)}
              r="8"
              fill="#EF4444"
              opacity="0.8"
            />
            <circle
              cx={scaleX(point.x)}
              cy={scaleY(point.y)}
              r="10"
              stroke="#EF4444"
              strokeWidth="2"
              fill="none"
            />
          </g>
        ))}

        {/* Axes */}
        <line x1={margin} y1={margin} x2={margin} y2={height - margin} stroke="#374151" strokeWidth="2" />
        <line x1={margin} y1={height - margin} x2={width - margin} y2={height - margin} stroke="#374151" strokeWidth="2" />

        {/* Labels */}
        <text x={width / 2} y={height - 15} fontSize="14" textAnchor="middle" fontWeight="bold">
          x
        </text>
        <text x={20} y={height / 2} fontSize="14" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          y
        </text>

        {/* Ticks */}
        {[-3, -2, -1, 0, 1, 2, 3].map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={height - margin - 5} x2={scaleX(tick)} y2={height - margin + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={height - margin + 20} fontSize="11" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}
        {[-3, -2, -1, 0, 1, 2, 3].map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin - 5} y1={scaleY(tick)} x2={margin + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin - 15} y={scaleY(tick) + 4} fontSize="11" textAnchor="end" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}

        {/* Legend */}
        <g transform={`translate(${margin + 20}, ${margin + 20})`}>
          <rect x="0" y="0" width="140" height="80" fill="white" opacity="0.9" stroke="#CBD5E1" strokeWidth="1" rx="5" />
          <circle cx="15" cy="15" r="5" fill="#339933" />
          <text x="25" y="19" fontSize="11" fill="#334155">∂f/∂x = 0</text>
          <circle cx="15" cy="35" r="5" fill="#00448A" />
          <text x="25" y="39" fontSize="11" fill="#334155">∂f/∂y = 0</text>
          <circle cx="15" cy="60" r="6" fill="#EF4444" opacity="0.8" />
          <text x="25" y="64" fontSize="11" fill="#334155">驻点</text>
        </g>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">驻点查找器</h3>
        <p className="text-slate-600">
          驻点是两个偏导数零等高线的交点，表示函数局部平坦的位置
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">驻点定义</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <p>驻点满足：</p>
              <div className="bg-white p-2 rounded font-mono text-xs">
                ∂f/∂x = 0<br/>
                ∂f/∂y = 0
              </div>
              <p className="text-xs">在驻点处，函数在所有方向上局部平坦</p>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">零等高线</h4>
            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-green-600 mt-0.5"></div>
                <div>
                  <strong className="text-green-700">绿色线：</strong>∂f/∂x = 0<br/>
                  <span className="text-slate-500">x方向局部平坦</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-700 mt-0.5"></div>
                <div>
                  <strong className="text-blue-700">蓝色线：</strong>∂f/∂y = 0<br/>
                  <span className="text-slate-500">y方向局部平坦</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 mt-0.5"></div>
                <div>
                  <strong className="text-red-700">红色点：</strong>驻点<br/>
                  <span className="text-slate-500">两线交点</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">驻点类型</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>极大值点：</strong>周围所有点函数值都小</p>
              <p><strong>极小值点：</strong>周围所有点函数值都大</p>
              <p><strong>鞍点：</strong>某些方向上升，某些方向下降</p>
              <p className="text-slate-500 mt-2">
                需要二阶导数来判断驻点类型
              </p>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">观察要点</h4>
            <div className="text-xs text-slate-700 space-y-1">
              <p>✓ 绿色线：f沿x方向不变的轨迹</p>
              <p>✓ 蓝色线：f沿y方向不变的轨迹</p>
              <p>✓ 交点：两个方向都不变</p>
              <p>✓ 背景色：函数值的等高线</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
