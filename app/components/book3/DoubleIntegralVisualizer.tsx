'use client';

import React, { useState } from 'react';

type FunctionType = 'paraboloid' | 'saddle' | 'gaussian' | 'linear';

interface SurfaceInfo {
  name: string;
  formula: string;
  fn: (x: number, y: number) => number;
  xRange: [number, number];
  yRange: [number, number];
}

export default function DoubleIntegralVisualizer() {
  const [funcType, setFuncType] = useState<FunctionType>('paraboloid');
  const [xMin, setXMin] = useState(0);
  const [xMax, setXMax] = useState(1);
  const [yMin, setYMin] = useState(0);
  const [yMax, setYMax] = useState(1);
  const [showGrid, setShowGrid] = useState(true);

  const functions: Record<FunctionType, SurfaceInfo> = {
    paraboloid: {
      name: '抛物面',
      formula: 'f(x,y) = x² + y²',
      fn: (x, y) => x * x + y * y,
      xRange: [-1.5, 1.5],
      yRange: [-1.5, 1.5]
    },
    saddle: {
      name: '鞍面',
      formula: 'f(x,y) = x² - y²',
      fn: (x, y) => x * x - y * y,
      xRange: [-1.5, 1.5],
      yRange: [-1.5, 1.5]
    },
    gaussian: {
      name: '高斯曲面',
      formula: 'f(x,y) = e^(-(x²+y²))',
      fn: (x, y) => Math.exp(-(x * x + y * y)),
      xRange: [-2, 2],
      yRange: [-2, 2]
    },
    linear: {
      name: '斜面',
      formula: 'f(x,y) = x + y',
      fn: (x, y) => x + y,
      xRange: [-1, 2],
      yRange: [-1, 2]
    }
  };

  const currentFunc = functions[funcType];

  // Calculate double integral using numerical integration
  const calculateDoubleIntegral = (): number => {
    const nx = 30, ny = 30;
    const dx = (xMax - xMin) / nx;
    const dy = (yMax - yMin) / ny;
    let sum = 0;

    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const x = xMin + (i + 0.5) * dx;
        const y = yMin + (j + 0.5) * dy;
        sum += currentFunc.fn(x, y) * dx * dy;
      }
    }

    return sum;
  };

  const volume = calculateDoubleIntegral();

  const render3DProjection = () => {
    const width = 600, height = 500;
    const cx = width / 2, cy = height / 2;
    
    // 3D to 2D projection parameters (isometric-like view)
    const scale = 100;
    const angleX = Math.PI / 6; // 30 degrees
    const angleZ = Math.PI / 4; // 45 degrees

    const project = (x: number, y: number, z: number): [number, number] => {
      const px = cx + scale * (x * Math.cos(angleZ) - y * Math.sin(angleZ));
      const py = cy - scale * (x * Math.sin(angleZ) * Math.sin(angleX) + 
                                y * Math.cos(angleZ) * Math.sin(angleX) - 
                                z * Math.cos(angleX));
      return [px, py];
    };

    // Generate surface grid
    const gridSize = 20;
    const [fxMin, fxMax] = currentFunc.xRange;
    const [fyMin, fyMax] = currentFunc.yRange;

    const surfaceElements: React.ReactElement[] = [];
    const baseElements: React.ReactElement[] = [];
    const wallElements: React.ReactElement[] = [];

    // Draw base rectangle (xy plane at z=0)
    const baseCorners = [
      project(xMin, yMin, 0),
      project(xMax, yMin, 0),
      project(xMax, yMax, 0),
      project(xMin, yMax, 0)
    ];
    
    baseElements.push(
      <polygon
        key="base"
        points={baseCorners.map(p => p.join(',')).join(' ')}
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth="2"
        opacity="0.6"
      />
    );

    // Draw integration region grid
    if (showGrid) {
      const gridSteps = 10;
      for (let i = 0; i <= gridSteps; i++) {
        const x = xMin + (i / gridSteps) * (xMax - xMin);
        const [p1] = project(x, yMin, 0);
        const [, p1y] = project(x, yMin, 0);
        const [p2] = project(x, yMax, 0);
        const [, p2y] = project(x, yMax, 0);
        
        baseElements.push(
          <line
            key={`gridx-${i}`}
            x1={p1}
            y1={p1y}
            x2={p2}
            y2={p2y}
            stroke="#bae6fd"
            strokeWidth="1"
          />
        );
      }
      
      for (let j = 0; j <= gridSteps; j++) {
        const y = yMin + (j / gridSteps) * (yMax - yMin);
        const [p1] = project(xMin, y, 0);
        const [, p1y] = project(xMin, y, 0);
        const [p2] = project(xMax, y, 0);
        const [, p2y] = project(xMax, y, 0);
        
        baseElements.push(
          <line
            key={`gridy-${j}`}
            x1={p1}
            y1={p1y}
            x2={p2}
            y2={p2y}
            stroke="#bae6fd"
            strokeWidth="1"
          />
        );
      }
    }

    // Draw surface patches over integration region
    const patchSize = 8;
    for (let i = 0; i < patchSize; i++) {
      for (let j = 0; j < patchSize; j++) {
        const x1 = xMin + (i / patchSize) * (xMax - xMin);
        const x2 = xMin + ((i + 1) / patchSize) * (xMax - xMin);
        const y1 = yMin + (j / patchSize) * (yMax - yMin);
        const y2 = yMin + ((j + 1) / patchSize) * (yMax - yMin);

        const z11 = currentFunc.fn(x1, y1);
        const z12 = currentFunc.fn(x1, y2);
        const z21 = currentFunc.fn(x2, y1);
        const z22 = currentFunc.fn(x2, y2);

        const corners = [
          project(x1, y1, z11),
          project(x2, y1, z21),
          project(x2, y2, z22),
          project(x1, y2, z12)
        ];

        const avgZ = (z11 + z12 + z21 + z22) / 4;
        const color = avgZ > 0 
          ? `rgba(139, 92, 246, ${0.3 + Math.min(avgZ * 0.3, 0.5)})`
          : `rgba(59, 130, 246, ${0.3 + Math.min(Math.abs(avgZ) * 0.3, 0.5)})`;

        surfaceElements.push(
          <polygon
            key={`patch-${i}-${j}`}
            points={corners.map(p => p.join(',')).join(' ')}
            fill={color}
            stroke="#64748b"
            strokeWidth="0.5"
          />
        );
      }
    }

    // Draw vertical walls connecting surface to base
    const wallSteps = 10;
    
    // Front wall (y = yMin)
    for (let i = 0; i < wallSteps; i++) {
      const x1 = xMin + (i / wallSteps) * (xMax - xMin);
      const x2 = xMin + ((i + 1) / wallSteps) * (xMax - xMin);
      const z1 = currentFunc.fn(x1, yMin);
      const z2 = currentFunc.fn(x2, yMin);

      const corners = [
        project(x1, yMin, 0),
        project(x2, yMin, 0),
        project(x2, yMin, z2),
        project(x1, yMin, z1)
      ];

      wallElements.push(
        <polygon
          key={`wall-front-${i}`}
          points={corners.map(p => p.join(',')).join(' ')}
          fill="#ddd6fe"
          stroke="#6366f1"
          strokeWidth="0.5"
          opacity="0.4"
        />
      );
    }

    // Right wall (x = xMax)
    for (let j = 0; j < wallSteps; j++) {
      const y1 = yMin + (j / wallSteps) * (yMax - yMin);
      const y2 = yMin + ((j + 1) / wallSteps) * (yMax - yMin);
      const z1 = currentFunc.fn(xMax, y1);
      const z2 = currentFunc.fn(xMax, y2);

      const corners = [
        project(xMax, y1, 0),
        project(xMax, y2, 0),
        project(xMax, y2, z2),
        project(xMax, y1, z1)
      ];

      wallElements.push(
        <polygon
          key={`wall-right-${j}`}
          points={corners.map(p => p.join(',')).join(' ')}
          fill="#ddd6fe"
          stroke="#6366f1"
          strokeWidth="0.5"
          opacity="0.4"
        />
      );
    }

    // Axes
    const origin = project(0, 0, 0);
    const xAxis = project(2.5, 0, 0);
    const yAxis = project(0, 2.5, 0);
    const zAxis = project(0, 0, 2);

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Base grid */}
        {baseElements}
        
        {/* Walls */}
        {wallElements}
        
        {/* Surface */}
        {surfaceElements}

        {/* Axes */}
        <line x1={origin[0]} y1={origin[1]} x2={xAxis[0]} y2={xAxis[1]} 
              stroke="#ef4444" strokeWidth="2" />
        <line x1={origin[0]} y1={origin[1]} x2={yAxis[0]} y2={yAxis[1]} 
              stroke="#10b981" strokeWidth="2" />
        <line x1={origin[0]} y1={origin[1]} x2={zAxis[0]} y2={zAxis[1]} 
              stroke="#3b82f6" strokeWidth="2" />

        {/* Axis labels */}
        <text x={xAxis[0] + 10} y={xAxis[1]} fontSize="14" fontWeight="bold" fill="#ef4444">x</text>
        <text x={yAxis[0] + 10} y={yAxis[1]} fontSize="14" fontWeight="bold" fill="#10b981">y</text>
        <text x={zAxis[0]} y={zAxis[1] - 10} fontSize="14" fontWeight="bold" fill="#3b82f6">z</text>

        {/* Title */}
        <text x={width / 2} y={30} fontSize="16" textAnchor="middle" fontWeight="bold" fill="#334155">
          {currentFunc.name}: {currentFunc.formula}
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">二重积分可视化</h3>
        <p className="text-slate-600">
          观察曲面下的立体体积，理解二重积分的几何意义
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {render3DProjection()}
            
            <div className="mt-4 text-center">
              <div className="inline-block bg-purple-100 px-4 py-2 rounded-lg">
                <span className="text-sm text-slate-700">体积 = </span>
                <span className="text-xl font-bold text-purple-700">
                  {volume.toFixed(4)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">选择曲面</h4>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setFuncType('paraboloid');
                  setXMin(0); setXMax(1);
                  setYMin(0); setYMax(1);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'paraboloid'
                    ? 'bg-purple-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                抛物面 x² + y²
              </button>
              <button
                onClick={() => {
                  setFuncType('saddle');
                  setXMin(0); setXMax(1);
                  setYMin(0); setYMax(1);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'saddle'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                鞍面 x² - y²
              </button>
              <button
                onClick={() => {
                  setFuncType('gaussian');
                  setXMin(-1); setXMax(1);
                  setYMin(-1); setYMax(1);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'gaussian'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                高斯曲面 e^(-r²)
              </button>
              <button
                onClick={() => {
                  setFuncType('linear');
                  setXMin(0); setXMax(1);
                  setYMin(0); setYMax(1);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  funcType === 'linear'
                    ? 'bg-orange-500 text-white font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                斜面 x + y
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">积分区域 D</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-600 mb-1 block">
                    x 下限: {xMin.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={currentFunc.xRange[0]}
                    max={currentFunc.xRange[1]}
                    step="0.1"
                    value={xMin}
                    onChange={(e) => setXMin(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600 mb-1 block">
                    x 上限: {xMax.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={currentFunc.xRange[0]}
                    max={currentFunc.xRange[1]}
                    step="0.1"
                    value={xMax}
                    onChange={(e) => setXMax(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-600 mb-1 block">
                    y 下限: {yMin.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={currentFunc.yRange[0]}
                    max={currentFunc.yRange[1]}
                    step="0.1"
                    value={yMin}
                    onChange={(e) => setYMin(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600 mb-1 block">
                    y 上限: {yMax.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={currentFunc.yRange[0]}
                    max={currentFunc.yRange[1]}
                    step="0.1"
                    value={yMax}
                    onChange={(e) => setYMax(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-slate-700">显示网格</span>
            </label>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">二重积分公式</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono bg-white p-3 rounded">
              <div>∬<sub>D</sub> f(x,y) dA</div>
              <div className="text-slate-500">= ∫<sub>c</sub><sup>d</sup> [∫<sub>a</sub><sup>b</sup> f(x,y) dx] dy</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">💡 理解要点</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>几何意义：</strong>曲面与xy平面围成的体积</p>
              <p><strong>计算方法：</strong>累次积分（逐次积分）</p>
              <p><strong>积分次序：</strong>可以先对x后对y，或反之</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
