'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FunctionData {
  name: string;
  expr: string;
  description: string;
  color: string;
  intervals: Array<{ range: string; increasing: boolean }>;
}

const functions: FunctionData[] = [
  {
    name: 'f(x) = -x²',
    expr: '-x²',
    description: '开口向下的抛物线',
    color: '#3B82F6',
    intervals: [
      { range: '(-∞, 0)', increasing: true },
      { range: '(0, +∞)', increasing: false }
    ]
  },
  {
    name: 'f(x) = x²',
    expr: 'x²',
    description: '开口向上的抛物线',
    color: '#10B981',
    intervals: [
      { range: '(-∞, 0)', increasing: false },
      { range: '(0, +∞)', increasing: true }
    ]
  },
  {
    name: 'f(x) = x³',
    expr: 'x³',
    description: '三次函数',
    color: '#8B5CF6',
    intervals: [
      { range: '(-∞, +∞)', increasing: true }
    ]
  },
  {
    name: 'f(x) = sin(x)',
    expr: 'sin(x)',
    description: '正弦函数',
    color: '#F59E0B',
    intervals: [
      { range: '[-π/2, π/2]', increasing: true },
      { range: '[π/2, 3π/2]', increasing: false }
    ]
  }
];

export default function MonotonicityDemo() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedFunc = functions[selectedIndex];

  const generateFunctionPoints = (funcName: string) => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;
    const xMin = -3;
    const xMax = 3;

    for (let i = 0; i <= numPoints; i++) {
      const x = xMin + (i / numPoints) * (xMax - xMin);
      let y = 0;

      switch (funcName) {
        case '-x²':
          y = -x * x;
          break;
        case 'x²':
          y = x * x;
          break;
        case 'x³':
          y = x * x * x;
          break;
        case 'sin(x)':
          y = Math.sin(x) * 2;
          break;
      }

      points.push({ x, y });
    }

    return points;
  };

  const renderFunctionPlot = () => {
    const scale = 60;
    const offsetX = 300;
    const offsetY = 300;

    const points = generateFunctionPoints(selectedFunc.expr);
    const path = `M ${points.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`;

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Grid */}
        {[...Array(13)].map((_, i) => {
          const pos = (i - 6) * scale;
          return (
            <g key={`grid-${i}`}>
              <line x1={offsetX + pos} y1={50} x2={offsetX + pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={offsetY + pos} x2={550} y2={offsetY + pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Axes */}
        <defs>
          <marker id="arrowhead-mono" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#374151" />
          </marker>
        </defs>
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-mono)" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-mono)" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">f(x)</text>

        {/* Tick marks */}
        {[-2, -1, 1, 2].map(val => (
          <g key={`tick-${val}`}>
            <line x1={offsetX + val * scale} y1={offsetY - 5} x2={offsetX + val * scale} y2={offsetY + 5} stroke="#64748B" strokeWidth="1.5" />
            <text x={offsetX + val * scale} y={offsetY + 20} fontSize="12" textAnchor="middle" fill="#64748B">{val}</text>
          </g>
        ))}

        {/* Function curve */}
        <motion.path
          d={path}
          stroke={selectedFunc.color}
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />

        {/* Monotonicity regions */}
        {selectedFunc.intervals.map((interval, idx) => {
          let xStart = -3, xEnd = 3;
          
          if (interval.range.includes('(-∞, 0)')) {
            xStart = -3; xEnd = 0;
          } else if (interval.range.includes('(0, +∞)')) {
            xStart = 0; xEnd = 3;
          } else if (interval.range.includes('[-π/2, π/2]')) {
            xStart = -Math.PI / 2; xEnd = Math.PI / 2;
          } else if (interval.range.includes('[π/2, 3π/2]')) {
            xStart = Math.PI / 2; xEnd = 3 * Math.PI / 2;
          }

          const fillColor = interval.increasing ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';

          return (
            <rect
              key={`region-${idx}`}
              x={offsetX + xStart * scale}
              y={50}
              width={(xEnd - xStart) * scale}
              height={500}
              fill={fillColor}
              opacity="0.5"
            />
          );
        })}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">函数单调性</h3>
        <p className="text-slate-600">
          分析函数在不同区间的增减性
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderFunctionPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前函数</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-3 rounded">
                <div className="font-semibold mb-1" style={{ color: selectedFunc.color }}>
                  {selectedFunc.name}
                </div>
                <div className="text-xs text-slate-600">
                  {selectedFunc.description}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">选择函数</h4>
            <div className="space-y-2">
              {functions.map((func, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                    selectedIndex === index
                      ? 'bg-blue-100 border-2 border-blue-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-semibold" style={{ color: func.color }}>
                    {func.name}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {func.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">单调性区间</h4>
            <div className="space-y-2">
              {selectedFunc.intervals.map((interval, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded ${
                    interval.increasing ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  <div className="font-mono text-xs font-semibold mb-1">
                    {interval.range}
                  </div>
                  <div className={`text-xs ${
                    interval.increasing ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {interval.increasing ? '↗ 单调递增' : '↘ 单调递减'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">💡 单调性判定</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>单调递增</strong>：f'(x) {'>'} 0，函数值随x增大而增大</p>
          <p>• <strong>单调递减</strong>：f'(x) {'<'} 0，函数值随x增大而减小</p>
          <p>• <strong>驻点</strong>：f'(x) = 0，可能是极值点</p>
          <p>• <strong>绿色区域</strong>：单调递增区间</p>
          <p>• <strong>红色区域</strong>：单调递减区间</p>
        </div>
      </div>
    </div>
  );
}
