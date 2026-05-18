'use client';

import React, { useState } from 'react';

export default function BivariateVolumeDemo() {
  const [gridSize, setGridSize] = useState(10);

  const f = (x: number, y: number): number => {
    return Math.exp(-x * x - y * y);
  };

  const a = -2, b = 1;
  const c = -1, d = 2;

  // Calculate volume using Riemann sum
  const calculateVolume = (): number => {
    const dx = (b - a) / gridSize;
    const dy = (d - c) / gridSize;
    let sum = 0;

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = a + i * dx;
        const y = c + j * dy;
        sum += f(x, y);
      }
    }

    return sum * dx * dy;
  };

  const volume = calculateVolume();
  const trueVolume = 2.653; // Approximate true value

  const renderContourPlot = () => {
    const width = 500, height = 500;
    const margin = 40;
    const plotSize = width - 2 * margin;

    const scaleX = (x: number) => margin + ((x - a) / (b - a)) * plotSize;
    const scaleY = (y: number) => margin + ((d - y) / (d - c)) * plotSize;

    // Generate contour background
    const contours: React.ReactElement[] = [];
    const resolution = 50;
    
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const x = a + (i / resolution) * (b - a);
        const y = c + (j / resolution) * (d - c);
        const z = f(x, y);
        const color = `hsl(${220 - z * 180}, 70%, ${50 + z * 30}%)`;
        
        contours.push(
          <circle
            key={`contour-${i}-${j}`}
            cx={scaleX(x)}
            cy={scaleY(y)}
            r="1.5"
            fill={color}
            opacity="0.3"
          />
        );
      }
    }

    // Grid rectangles
    const rectangles: React.ReactElement[] = [];
    const dx = (b - a) / gridSize;
    const dy = (d - c) / gridSize;

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = a + i * dx;
        const y = c + j * dy;
        const z = f(x, y);
        
        rectangles.push(
          <rect
            key={`rect-${i}-${j}`}
            x={scaleX(x)}
            y={scaleY(y + dy)}
            width={scaleX(x + dx) - scaleX(x)}
            height={scaleY(y) - scaleY(y + dy)}
            fill="none"
            stroke="#B2B2B2"
            strokeWidth="1"
            opacity="0.5"
          />
        );

        // Sample point
        rectangles.push(
          <circle
            key={`point-${i}-${j}`}
            cx={scaleX(x)}
            cy={scaleY(y)}
            r="2"
            fill="#EF4444"
            opacity="0.6"
          />
        );
      }
    }

    return (
      <svg width={width} height={height} className="bg-white rounded">
        {/* Contours */}
        {contours}
        
        {/* Grid */}
        {rectangles}

        {/* Boundary */}
        <rect
          x={scaleX(a)}
          y={scaleY(d)}
          width={scaleX(b) - scaleX(a)}
          height={scaleY(c) - scaleY(d)}
          fill="none"
          stroke="#EF4444"
          strokeWidth="2"
        />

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
        {[a, 0, b].map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={height - margin - 5} x2={scaleX(tick)} y2={height - margin + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={height - margin + 20} fontSize="10" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}
        {[c, 0, d].map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin - 5} y1={scaleY(tick)} x2={margin + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin - 15} y={scaleY(tick) + 4} fontSize="10" textAnchor="end" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">二元函数体积估算</h3>
        <p className="text-slate-600">
          用小矩形柱的体积和近似二元函数下的体积
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <div className="text-center mb-3">
              <h4 className="text-lg font-semibold text-slate-800">f(x,y) = e⁻ˣ²⁻ʸ²</h4>
              <p className="text-sm text-slate-600">
                估算体积: {volume.toFixed(4)} | 真实体积: {trueVolume.toFixed(4)}
              </p>
            </div>
            {renderContourPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">网格大小</h4>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                N × N = {gridSize} × {gridSize}
              </label>
              <input
                type="range"
                min="5"
                max="20"
                value={gridSize}
                onChange={(e) => setGridSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-1">
                网格越密，估算越准确
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">积分区域</h4>
            <div className="text-xs text-slate-700 space-y-1 font-mono">
              <p>x ∈ [{a}, {b}]</p>
              <p>y ∈ [{c}, {d}]</p>
              <p className="mt-2">区域面积: {((b-a) * (d-c)).toFixed(2)}</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">体积公式</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono bg-white p-2 rounded">
              <div>V ≈ ΣΣ f(xᵢ,yⱼ)·Δx·Δy</div>
              <div className="text-slate-500 mt-2">
                Δx = (b-a)/N<br/>
                Δy = (d-c)/N
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">二重积分</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>定义：</strong></p>
              <p className="font-mono">∬ f(x,y)dA</p>
              <p className="mt-2"><strong>解释：</strong></p>
              <p>曲面z=f(x,y)下方的体积</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">颜色说明</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'hsl(220, 70%, 50%)' }}></div>
                <span>蓝色：低值区域</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'hsl(40, 70%, 80%)' }}></div>
                <span>黄色：高值区域</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span>红点：采样点</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
