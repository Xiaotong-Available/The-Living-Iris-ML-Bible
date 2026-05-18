'use client';

import React, { useState } from 'react';

interface FunctionData {
  expr: string;
  name: string;
  description: string;
  color: string;
}

const functions: FunctionData[] = [
  { expr: 'x + 1', name: '一次函数', description: 'y = x + 1', color: '#3B82F6' },
  { expr: '-x + 1', name: '一次函数', description: 'y = -x + 1', color: '#10B981' },
  { expr: 'x**2 - 2', name: '二次函数', description: 'y = x² - 2', color: '#8B5CF6' },
  { expr: '-x**2 + 2', name: '二次函数', description: 'y = -x² + 2', color: '#F59E0B' },
  { expr: 'x**3 - x', name: '三次函数', description: 'y = x³ - x', color: '#EC4899' },
  { expr: '-x**3 + x', name: '三次函数', description: 'y = -x³ + x', color: '#06B6D4' },
];

export default function PolynomialFunctionGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedFunc = functions[selectedIndex];

  const evaluateFunction = (expr: string, x: number): number => {
    // Safe evaluation of polynomial expressions
    try {
      // Replace ** with Math.pow
      let evalExpr = expr.replace(/x\*\*(\d+)/g, 'Math.pow(x, $1)');
      evalExpr = evalExpr.replace(/x/g, `(${x})`);
      return eval(evalExpr);
    } catch {
      return 0;
    }
  };

  const generateFunctionPoints = (expr: string) => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;
    const xMin = -2, xMax = 2;

    for (let i = 0; i <= numPoints; i++) {
      const x = xMin + (i / numPoints) * (xMax - xMin);
      const y = evaluateFunction(expr, x);
      points.push({ x, y });
    }

    return points;
  };

  const renderFunction = (func: FunctionData, size: number = 200) => {
    const scale = 40;
    const offsetX = size / 2;
    const offsetY = size / 2;

    const points = generateFunctionPoints(func.expr);
    const path = `M ${points.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`;

    return (
      <svg width={size} height={size} className="mx-auto bg-white">
        {/* Grid */}
        <defs>
          <pattern id={`grid-${func.expr}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5E7EB" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width={size} height={size} fill={`url(#grid-${func.expr})`} />

        {/* Axes */}
        <line x1={0} y1={offsetY} x2={size} y2={offsetY} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={offsetX} y1={size} x2={offsetX} y2={0} stroke="#94A3B8" strokeWidth="1.5" />

        {/* Function curve */}
        <path
          d={path}
          stroke={func.color}
          strokeWidth="2.5"
          fill="none"
        />
      </svg>
    );
  };

  const renderLargeView = () => {
    const scale = 80;
    const width = 600, height = 600;
    const offsetX = width / 2;
    const offsetY = height / 2;

    const points = generateFunctionPoints(selectedFunc.expr);
    const path = `M ${points.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`;

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {[...Array(17)].map((_, i) => {
          const pos = (i - 8) * scale / 2;
          return (
            <g key={`grid-${i}`}>
              <line x1={offsetX + pos} y1={50} x2={offsetX + pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={offsetY + pos} x2={550} y2={offsetY + pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Axes */}
        <defs>
          <marker id="arrowhead-poly" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#374151" />
          </marker>
        </defs>
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-poly)" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-poly)" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">f(x)</text>

        {/* Tick marks */}
        {[-2, -1, 1, 2].map(val => (
          <g key={`tick-${val}`}>
            <line x1={offsetX + val * scale} y1={offsetY - 5} x2={offsetX + val * scale} y2={offsetY + 5} stroke="#64748B" strokeWidth="1.5" />
            <line x1={offsetX - 5} y1={offsetY - val * scale} x2={offsetX + 5} y2={offsetY - val * scale} stroke="#64748B" strokeWidth="1.5" />
            <text x={offsetX + val * scale} y={offsetY + 20} fontSize="12" textAnchor="middle" fill="#64748B">{val}</text>
            <text x={offsetX - 20} y={offsetY - val * scale + 5} fontSize="12" textAnchor="middle" fill="#64748B">{val}</text>
          </g>
        ))}

        {/* Function curve */}
        <path
          d={path}
          stroke={selectedFunc.color}
          strokeWidth="3"
          fill="none"
        />
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">多项式函数图库</h3>
        <p className="text-slate-600">
          一次、二次、三次函数的典型形状
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderLargeView()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前函数</h4>
            <div className="bg-white p-3 rounded">
              <div className="text-xs text-slate-600 mb-1">{selectedFunc.name}</div>
              <div className="font-semibold text-lg mb-2" style={{ color: selectedFunc.color }}>
                {selectedFunc.description}
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4 max-h-96 overflow-y-auto">
            <h4 className="font-semibold text-slate-800 mb-3">选择函数</h4>
            <div className="space-y-2">
              {functions.map((func, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                    selectedIndex === index
                      ? 'bg-purple-100 border-2 border-purple-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-purple-300'
                  }`}
                >
                  <div className="font-semibold" style={{ color: func.color }}>
                    {func.description}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {func.name}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-lg font-semibold text-slate-800 mb-4">所有函数一览</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {functions.map((func, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg p-3 cursor-pointer transition-all ${
                selectedIndex === index
                  ? 'ring-2 ring-purple-500 shadow-lg'
                  : 'hover:shadow-md border border-slate-200'
              }`}
              onClick={() => setSelectedIndex(index)}
            >
              {renderFunction(func, 200)}
              <div className="mt-2 text-center">
                <div className="font-semibold text-sm" style={{ color: func.color }}>
                  {func.description}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  {func.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">📚 函数特征</h4>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-blue-800">
          <div>
            <p className="font-semibold mb-1">一次函数</p>
            <p className="text-xs">• 图像为直线</p>
            <p className="text-xs">• 斜率决定倾斜</p>
          </div>
          <div>
            <p className="font-semibold mb-1">二次函数</p>
            <p className="text-xs">• 图像为抛物线</p>
            <p className="text-xs">• 有一个顶点</p>
          </div>
          <div>
            <p className="font-semibold mb-1">三次函数</p>
            <p className="text-xs">• 图像为S形曲线</p>
            <p className="text-xs">• 有拐点</p>
          </div>
        </div>
      </div>
    </div>
  );
}
