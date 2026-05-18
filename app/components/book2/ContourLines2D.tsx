'use client';

import React, { useState, useMemo } from 'react';

type FunctionType = 'x+y' | 'x-y' | 'x+2y' | '2x-y' | 'x' | 'y' | 'x^2+y' | 'x^2-y' | 'x+y^2' | 'x-y^2';

export default function ContourLines2D() {
  const [functionType, setFunctionType] = useState<FunctionType>('x+y');
  const [showGrid, setShowGrid] = useState(true);

  const { paths, levels, functionName } = useMemo(() => {
    const resolution = 200;
    const range = 4;
    const step = (2 * range) / resolution;

    const levelValues: number[] = [];
    for (let i = -6; i <= 6; i++) {
      levelValues.push(i);
    }

    const computeFunction = (x: number, y: number): number => {
      switch (functionType) {
        case 'x+y': return x + y;
        case 'x-y': return x - y;
        case 'x+2y': return x + 2 * y;
        case '2x-y': return 2 * x - y;
        case 'x': return x;
        case 'y': return y;
        case 'x^2+y': return x * x + y;
        case 'x^2-y': return x * x - y;
        case 'x+y^2': return x + y * y;
        case 'x-y^2': return x - y * y;
        default: return 0;
      }
    };

    const grid: number[][] = [];
    for (let i = 0; i <= resolution; i++) {
      grid[i] = [];
      for (let j = 0; j <= resolution; j++) {
        const x = -range + j * step;
        const y = range - i * step;
        grid[i][j] = computeFunction(x, y);
      }
    }

    const contourPaths: { level: number; path: string; color: string }[] = [];
    
    levelValues.forEach((level, idx) => {
      const segments: { x1: number; y1: number; x2: number; y2: number }[] = [];

      for (let i = 0; i < resolution; i++) {
        for (let j = 0; j < resolution; j++) {
          const x = -range + j * step;
          const y = range - i * step;

          const v00 = grid[i][j];
          const v10 = grid[i][j + 1];
          const v01 = grid[i + 1][j];
          const v11 = grid[i + 1][j + 1];

          if ((v00 - level) * (v10 - level) < 0) {
            const t = (level - v00) / (v10 - v00);
            const px = x + t * step;
            const py = y;
            
            if ((v00 - level) * (v01 - level) < 0) {
              const t2 = (level - v00) / (v01 - v00);
              const px2 = x;
              const py2 = y - t2 * step;
              segments.push({ x1: px, y1: py, x2: px2, y2: py2 });
            }
            if ((v10 - level) * (v11 - level) < 0) {
              const t2 = (level - v10) / (v11 - v10);
              const px2 = x + step;
              const py2 = y - t2 * step;
              segments.push({ x1: px, y1: py, x2: px2, y2: py2 });
            }
          }

          if ((v00 - level) * (v01 - level) < 0) {
            const t = (level - v00) / (v01 - v00);
            const px = x;
            const py = y - t * step;
            
            if ((v01 - level) * (v11 - level) < 0) {
              const t2 = (level - v01) / (v11 - v01);
              const px2 = x + t2 * step;
              const py2 = y - step;
              segments.push({ x1: px, y1: py, x2: px2, y2: py2 });
            }
          }
        }
      }

      if (segments.length > 0) {
        const hue = (idx / levelValues.length) * 360;
        const color = `hsl(${hue}, 80%, 50%)`;
        
        segments.forEach(seg => {
          const path = `M ${(seg.x1 + range) * 50} ${(range - seg.y1) * 50} L ${(seg.x2 + range) * 50} ${(range - seg.y2) * 50}`;
          contourPaths.push({ level, path, color });
        });
      }
    });

    let fname = '';
    switch (functionType) {
      case 'x+y': fname = 'x + y = c'; break;
      case 'x-y': fname = 'x - y = c'; break;
      case 'x+2y': fname = 'x + 2y = c'; break;
      case '2x-y': fname = '2x - y = c'; break;
      case 'x': fname = 'x = c'; break;
      case 'y': fname = 'y = c'; break;
      case 'x^2+y': fname = 'x² + y = c'; break;
      case 'x^2-y': fname = 'x² - y = c'; break;
      case 'x+y^2': fname = 'x + y² = c'; break;
      case 'x-y^2': fname = 'x - y² = c'; break;
    }

    return { paths: contourPaths, levels: levelValues, functionName: fname };
  }, [functionType]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📐 等高线可视化器</h3>
        <p className="text-slate-600 text-sm">
          等高线是函数f(x,y) = c在xy平面上的投影。不同的c值对应不同的等高线。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-3">选择函数类型</label>
          
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-600 mb-1">线性函数</div>
            <div className="grid grid-cols-3 gap-2">
              {(['x+y', 'x-y', 'x+2y', '2x-y', 'x', 'y'] as FunctionType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setFunctionType(type)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                    functionType === type
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  {type.replace('y', 'y').replace('x', 'x')}
                </button>
              ))}
            </div>

            <div className="text-xs font-semibold text-slate-600 mb-1 mt-4">抛物线</div>
            <div className="grid grid-cols-2 gap-2">
              {(['x^2+y', 'x^2-y', 'x+y^2', 'x-y^2'] as FunctionType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setFunctionType(type)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                    functionType === type
                      ? 'bg-purple-500 text-white shadow-md'
                      : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                  }`}
                >
                  {type.replace('^2', '²')}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer mt-4">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-slate-700">显示网格</span>
          </label>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">当前函数</h4>
          <div className="text-lg font-mono text-blue-800 mb-4">{functionName}</div>
          
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>等高线含义</strong>：满足f(x,y) = c的所有(x,y)点的集合</p>
            <p><strong>线性函数</strong>：等高线是平行直线</p>
            <p><strong>抛物线函数</strong>：等高线是抛物线族</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {showGrid && (
            <g opacity="0.2">
              {Array.from({ length: 17 }, (_, i) => (
                <React.Fragment key={`grid-${i}`}>
                  <line x1={i * 25} y1="0" x2={i * 25} y2="400" stroke="#94a3b8" strokeWidth="0.5" />
                  <line x1="0" y1={i * 25} x2="400" y2={i * 25} stroke="#94a3b8" strokeWidth="0.5" />
                </React.Fragment>
              ))}
            </g>
          )}
          
          <line x1="200" y1="0" x2="200" y2="400" stroke="#000" strokeWidth="1.5" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="#000" strokeWidth="1.5" />
          
          {paths.map((item, idx) => (
            <path
              key={`contour-${idx}`}
              d={item.path}
              stroke={item.color}
              strokeWidth="1.5"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-gradient-to-r from-green-50 to-lime-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">📏 线性函数</h4>
          <p className="text-sm text-green-800">
            ax + by = c形式的等高线都是直线。斜率由a和b决定，
            不同c值对应平行直线族。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🌈 抛物线</h4>
          <p className="text-sm text-purple-800">
            包含平方项的函数，等高线是抛物线族。
            开口方向由平方项的符号决定。
          </p>
        </div>
      </div>
    </div>
  );
}
