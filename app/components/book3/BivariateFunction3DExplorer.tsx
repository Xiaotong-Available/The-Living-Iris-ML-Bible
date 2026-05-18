'use client';

import React, { useState, useMemo } from 'react';

type ViewMode = '3d-surface' | 'slice-y' | 'slice-x' | 'contour-2d' | 'proj-xz' | 'proj-yz';

export default function BivariateFunction3DExplorer() {
  const [viewMode, setViewMode] = useState<ViewMode>('3d-surface');
  const [sliceValue, setSliceValue] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(-135);
  const [elevationAngle, setElevationAngle] = useState(30);

  // Peaks function from the markdown
  const peaks = (x: number, y: number): number => {
    return (
      3 * Math.pow(1 - x, 2) * Math.exp(-x * x - (y + 1) * (y + 1)) -
      10 * (x / 5 - Math.pow(x, 3) - Math.pow(y, 5)) * Math.exp(-x * x - y * y) -
      (1 / 3) * Math.exp(-(x + 1) * (x + 1) - y * y)
    );
  };

  const generateGridData = (resolution: number = 50) => {
    const data: number[][] = [];
    const xMin = -3, xMax = 3;
    const yMin = -3, yMax = 3;
    
    for (let i = 0; i < resolution; i++) {
      const row: number[] = [];
      for (let j = 0; j < resolution; j++) {
        const x = xMin + (i / (resolution - 1)) * (xMax - xMin);
        const y = yMin + (j / (resolution - 1)) * (yMax - yMin);
        row.push(peaks(x, y));
      }
      data.push(row);
    }
    
    return data;
  };

  const gridData = useMemo(() => generateGridData(30), []);

  const render3DSurface = () => {
    const width = 600, height = 500;
    const resolution = 30;
    const scale = 40;
    
    const paths: React.ReactElement[] = [];
    
    // Project 3D to 2D
    const project = (x: number, y: number, z: number) => {
      const angleRad = (rotationAngle * Math.PI) / 180;
      const elevRad = (elevationAngle * Math.PI) / 180;
      
      const x2d = x * Math.cos(angleRad) - y * Math.sin(angleRad);
      const y2d = x * Math.sin(angleRad) * Math.sin(elevRad) + y * Math.cos(angleRad) * Math.sin(elevRad) - z * Math.cos(elevRad);
      
      return {
        x: width / 2 + x2d * scale,
        y: height / 2 - y2d * scale
      };
    };

    // Draw wireframe
    for (let i = 0; i < resolution; i += 2) {
      const pathPoints: string[] = [];
      for (let j = 0; j < resolution; j++) {
        const x = -3 + (j / (resolution - 1)) * 6;
        const y = -3 + (i / (resolution - 1)) * 6;
        const z = gridData[i][j];
        const p = project(x, y, z);
        pathPoints.push(`${p.x},${p.y}`);
      }
      paths.push(
        <path
          key={`row-${i}`}
          d={`M ${pathPoints.join(' L ')}`}
          stroke="#94A3B8"
          strokeWidth="0.5"
          fill="none"
        />
      );
    }

    for (let j = 0; j < resolution; j += 2) {
      const pathPoints: string[] = [];
      for (let i = 0; i < resolution; i++) {
        const x = -3 + (j / (resolution - 1)) * 6;
        const y = -3 + (i / (resolution - 1)) * 6;
        const z = gridData[i][j];
        const p = project(x, y, z);
        pathPoints.push(`${p.x},${p.y}`);
      }
      paths.push(
        <path
          key={`col-${j}`}
          d={`M ${pathPoints.join(' L ')}`}
          stroke="#94A3B8"
          strokeWidth="0.5"
          fill="none"
        />
      );
    }

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {paths}
      </svg>
    );
  };

  const renderSliceY = () => {
    const width = 600, height = 400;
    const scale = 40;
    const offsetX = 300, offsetY = 200;
    
    const sliceColors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#06B6D4'];
    const yValues = [-3, -2, -1, 0, 1, 2, 3];

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Axes */}
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="1.5" />
        <line x1={offsetX} y1={350} x2={offsetX} y2={50} stroke="#374151" strokeWidth="1.5" />
        <text x={540} y={offsetY - 10} fontSize="12">x</text>
        <text x={offsetX + 10} y={60} fontSize="12">f(x,y)</text>

        {/* Slices */}
        {yValues.map((yVal, idx) => {
          const points: string[] = [];
          for (let i = 0; i <= 100; i++) {
            const x = -3 + (i / 100) * 6;
            const z = peaks(x, yVal);
            points.push(`${offsetX + x * scale},${offsetY - z * scale}`);
          }
          
          return (
            <path
              key={`slice-${idx}`}
              d={`M ${points.join(' L ')}`}
              stroke={sliceColors[idx]}
              strokeWidth="2"
              fill="none"
            />
          );
        })}

        {/* Legend */}
        {yValues.map((yVal, idx) => (
          <g key={`legend-${idx}`}>
            <line x1={450} y1={60 + idx * 20} x2={470} y2={60 + idx * 20} stroke={sliceColors[idx]} strokeWidth="2" />
            <text x={475} y={65 + idx * 20} fontSize="10" fill={sliceColors[idx]}>y = {yVal}</text>
          </g>
        ))}
      </svg>
    );
  };

  const renderSliceX = () => {
    const width = 600, height = 400;
    const scale = 40;
    const offsetX = 300, offsetY = 200;
    
    const sliceColors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#06B6D4'];
    const xValues = [-3, -2, -1, 0, 1, 2, 3];

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Axes */}
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="1.5" />
        <line x1={offsetX} y1={350} x2={offsetX} y2={50} stroke="#374151" strokeWidth="1.5" />
        <text x={540} y={offsetY - 10} fontSize="12">y</text>
        <text x={offsetX + 10} y={60} fontSize="12">f(x,y)</text>

        {/* Slices */}
        {xValues.map((xVal, idx) => {
          const points: string[] = [];
          for (let i = 0; i <= 100; i++) {
            const y = -3 + (i / 100) * 6;
            const z = peaks(xVal, y);
            points.push(`${offsetX + y * scale},${offsetY - z * scale}`);
          }
          
          return (
            <path
              key={`slice-${idx}`}
              d={`M ${points.join(' L ')}`}
              stroke={sliceColors[idx]}
              strokeWidth="2"
              fill="none"
            />
          );
        })}

        {/* Legend */}
        {xValues.map((xVal, idx) => (
          <g key={`legend-${idx}`}>
            <line x1={450} y1={60 + idx * 20} x2={470} y2={60 + idx * 20} stroke={sliceColors[idx]} strokeWidth="2" />
            <text x={475} y={65 + idx * 20} fontSize="10" fill={sliceColors[idx]}>x = {xVal}</text>
          </g>
        ))}
      </svg>
    );
  };

  const renderContour2D = () => {
    const width = 600, height = 600;
    const resolution = 60;
    const scale = 80;
    const offsetX = 300, offsetY = 300;

    const contourLevels = [-6, -4, -2, 0, 2, 4, 6, 8];
    const paths: React.ReactElement[] = [];

    contourLevels.forEach((level, idx) => {
      const hue = (idx / contourLevels.length) * 240;
      const color = `hsl(${240 - hue}, 70%, 50%)`;
      
      // Marching squares for contour lines
      for (let i = 0; i < resolution - 1; i++) {
        for (let j = 0; j < resolution - 1; j++) {
          const x = -3 + (i / resolution) * 6;
          const y = -3 + (j / resolution) * 6;
          const z = peaks(x, y);
          
          if (Math.abs(z - level) < 0.5) {
            paths.push(
              <circle
                key={`contour-${level}-${i}-${j}`}
                cx={offsetX + x * scale}
                cy={offsetY - y * scale}
                r="1.5"
                fill={color}
              />
            );
          }
        }
      }
    });

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        <rect x={0} y={0} width={width} height={height} fill="#F8FAFC" />
        
        {/* Axes */}
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#94A3B8" strokeWidth="1" />
        <line x1={offsetX} y1={50} x2={offsetX} y2={550} stroke="#94A3B8" strokeWidth="1" />
        <text x={540} y={offsetY - 10} fontSize="12">x</text>
        <text x={offsetX + 10} y={60} fontSize="12">y</text>

        {paths}
      </svg>
    );
  };

  const renderView = () => {
    switch (viewMode) {
      case '3d-surface':
        return render3DSurface();
      case 'slice-y':
        return renderSliceY();
      case 'slice-x':
        return renderSliceX();
      case 'contour-2d':
        return renderContour2D();
      default:
        return render3DSurface();
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">二元函数3D探索器</h3>
        <p className="text-slate-600">
          多视角展示二元函数 f(x,y) 的形状和特征
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <div className="lg:col-span-3">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderView()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">函数定义</h4>
            <div className="bg-white p-3 rounded text-xs">
              <div className="font-mono leading-relaxed text-slate-700">
                f(x,y) = 3(1-x)²e^(-x²-(y+1)²) - 10(x/5-x³-y⁵)e^(-x²-y²) - (1/3)e^(-(x+1)²-y²)
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">视图模式</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('3d-surface')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === '3d-surface'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                🎨 3D曲面
              </button>
              <button
                onClick={() => setViewMode('slice-y')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === 'slice-y'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                📊 y值切片
              </button>
              <button
                onClick={() => setViewMode('slice-x')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === 'slice-x'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                📊 x值切片
              </button>
              <button
                onClick={() => setViewMode('contour-2d')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === 'contour-2d'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                🗺️ 等高线图
              </button>
            </div>
          </div>

          {viewMode === '3d-surface' && (
            <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
              <h4 className="font-semibold text-slate-800 mb-3">视角调节</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-600 mb-1 block">
                    旋转角度: {rotationAngle}°
                  </label>
                  <input
                    type="range"
                    min="-180"
                    max="180"
                    value={rotationAngle}
                    onChange={(e) => setRotationAngle(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600 mb-1 block">
                    仰角: {elevationAngle}°
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={elevationAngle}
                    onChange={(e) => setElevationAngle(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">📐 可视化说明</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-purple-800">
          <div>
            <p><strong>3D曲面：</strong>完整的三维表面视图</p>
            <p><strong>切片视图：</strong>固定x或y值观察函数变化</p>
          </div>
          <div>
            <p><strong>等高线图：</strong>从上方俯视的高度分布</p>
            <p><strong>投影视图：</strong>不同方向的投影效果</p>
          </div>
        </div>
      </div>
    </div>
  );
}
