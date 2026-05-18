'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

type TransformType = 'vertical-shift' | 'horizontal-shift' | 'vertical-scale' | 'horizontal-scale' | 'reflect-x' | 'reflect-y';

export default function FunctionTransformExplorer() {
  const [transformType, setTransformType] = useState<TransformType>('vertical-shift');
  const [parameter, setParameter] = useState(2);

  const originalFunction = (x: number): number => {
    return 2 * Math.exp(-(x - 1) * (x - 1));
  };

  const transformedFunction = (x: number): number => {
    switch (transformType) {
      case 'vertical-shift':
        return originalFunction(x) + parameter;
      case 'horizontal-shift':
        return originalFunction(x + parameter);
      case 'vertical-scale':
        return parameter * originalFunction(x);
      case 'horizontal-scale':
        return originalFunction(parameter * x);
      case 'reflect-x':
        return -originalFunction(x);
      case 'reflect-y':
        return originalFunction(-x);
      default:
        return originalFunction(x);
    }
  };

  const generateCurvePoints = (func: (x: number) => number) => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;
    
    for (let i = 0; i <= numPoints; i++) {
      const x = -4 + (i / numPoints) * 8;
      const y = func(x);
      if (Math.abs(y) < 10) {
        points.push({ x, y });
      }
    }
    
    return points;
  };

  const renderPlot = () => {
    const width = 600, height = 600;
    const scale = 60;
    const offsetX = width / 2;
    const offsetY = height / 2;

    const originalPoints = generateCurvePoints(originalFunction);
    const transformedPoints = generateCurvePoints(transformedFunction);

    const pathToString = (points: { x: number; y: number }[]) => {
      if (points.length === 0) return '';
      return `M ${points.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`;
    };

    const originalPath = pathToString(originalPoints);
    const transformedPath = pathToString(transformedPoints);

    // Fill area under original curve
    const fillPath = originalPath + ` L ${offsetX + originalPoints[originalPoints.length - 1].x * scale},${offsetY} L ${offsetX + originalPoints[0].x * scale},${offsetY} Z`;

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
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">y</text>

        {/* Tick marks */}
        {[-4, -2, 2, 4].map(val => (
          <g key={`tick-${val}`}>
            <line x1={offsetX + val * scale} y1={offsetY - 5} x2={offsetX + val * scale} y2={offsetY + 5} stroke="#64748B" strokeWidth="1.5" />
            <line x1={offsetX - 5} y1={offsetY - val * scale} x2={offsetX + 5} y2={offsetY - val * scale} stroke="#64748B" strokeWidth="1.5" />
            <text x={offsetX + val * scale} y={offsetY + 20} fontSize="10" textAnchor="middle" fill="#64748B">{val}</text>
            <text x={offsetX - 20} y={offsetY - val * scale + 5} fontSize="10" textAnchor="middle" fill="#64748B">{val}</text>
          </g>
        ))}

        {/* Original curve fill */}
        <path d={fillPath} fill="#0070C0" fillOpacity="0.2" />

        {/* Original curve */}
        <path d={originalPath} stroke="#0070C0" strokeWidth="2.5" fill="none" />

        {/* Transformed curve */}
        <motion.path
          d={transformedPath}
          stroke="#EF4444"
          strokeWidth="2.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
      </svg>
    );
  };

  const getTransformDescription = () => {
    switch (transformType) {
      case 'vertical-shift':
        return { 
          title: '垂直平移', 
          formula: `f(x) + ${parameter}`,
          desc: `曲线沿y轴${parameter > 0 ? '上移' : '下移'}${Math.abs(parameter)}个单位`
        };
      case 'horizontal-shift':
        return { 
          title: '水平平移', 
          formula: `f(x + ${parameter})`,
          desc: `曲线沿x轴${parameter > 0 ? '左移' : '右移'}${Math.abs(parameter)}个单位`
        };
      case 'vertical-scale':
        return { 
          title: '垂直缩放', 
          formula: `${parameter} · f(x)`,
          desc: `y方向${parameter > 1 ? '拉伸' : '压缩'}${parameter}倍`
        };
      case 'horizontal-scale':
        return { 
          title: '水平缩放', 
          formula: `f(${parameter} · x)`,
          desc: `x方向${parameter > 1 ? '压缩' : '拉伸'}${1/parameter}倍`
        };
      case 'reflect-x':
        return { 
          title: '关于x轴对称', 
          formula: `-f(x)`,
          desc: '上下翻转'
        };
      case 'reflect-y':
        return { 
          title: '关于y轴对称', 
          formula: `f(-x)`,
          desc: '左右翻转'
        };
    }
  };

  const getParameterRange = () => {
    switch (transformType) {
      case 'vertical-shift':
      case 'horizontal-shift':
        return { min: -3, max: 3, step: 0.5, default: 2 };
      case 'vertical-scale':
      case 'horizontal-scale':
        return { min: 0.5, max: 2, step: 0.25, default: 2 };
      default:
        return { min: 0, max: 0, step: 1, default: 0 };
    }
  };

  const needsParameter = !['reflect-x', 'reflect-y'].includes(transformType);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">函数变换</h3>
        <p className="text-slate-600">
          探索函数的平移、缩放和对称变换
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前变换</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-blue-700 mb-1">
                {getTransformDescription().title}
              </div>
              <div className="font-mono text-xs text-slate-700 mb-2">
                {getTransformDescription().formula}
              </div>
              <div className="text-xs text-slate-600">
                {getTransformDescription().desc}
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">变换类型</h4>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setTransformType('vertical-shift');
                  setParameter(2);
                }}
                className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                  transformType === 'vertical-shift'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                垂直平移
              </button>
              <button
                onClick={() => {
                  setTransformType('horizontal-shift');
                  setParameter(2);
                }}
                className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                  transformType === 'horizontal-shift'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                水平平移
              </button>
              <button
                onClick={() => {
                  setTransformType('vertical-scale');
                  setParameter(2);
                }}
                className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                  transformType === 'vertical-scale'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                垂直缩放
              </button>
              <button
                onClick={() => {
                  setTransformType('horizontal-scale');
                  setParameter(2);
                }}
                className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                  transformType === 'horizontal-scale'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                水平缩放
              </button>
              <button
                onClick={() => setTransformType('reflect-x')}
                className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                  transformType === 'reflect-x'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                x轴对称
              </button>
              <button
                onClick={() => setTransformType('reflect-y')}
                className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                  transformType === 'reflect-y'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                y轴对称
              </button>
            </div>
          </div>

          {needsParameter && (
            <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
              <h4 className="font-semibold text-slate-800 mb-3">参数调节</h4>
              <div>
                <label className="text-sm text-slate-600 mb-1 block">
                  参数值: {parameter.toFixed(2)}
                </label>
                <input
                  type="range"
                  min={getParameterRange().min}
                  max={getParameterRange().max}
                  step={getParameterRange().step}
                  value={parameter}
                  onChange={(e) => setParameter(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          )}

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">图例</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-blue-600"></div>
                <span className="text-slate-700">原始函数</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-red-500"></div>
                <span className="text-slate-700">变换后函数</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">🔄 变换规则</h4>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-orange-800">
          <div>
            <p className="font-semibold mb-1">平移</p>
            <p className="text-xs">• f(x) + c：垂直平移c</p>
            <p className="text-xs">• f(x + c)：水平平移-c</p>
          </div>
          <div>
            <p className="font-semibold mb-1">缩放</p>
            <p className="text-xs">• c·f(x)：y方向缩放c倍</p>
            <p className="text-xs">• f(c·x)：x方向缩放1/c倍</p>
          </div>
          <div>
            <p className="font-semibold mb-1">对称</p>
            <p className="text-xs">• -f(x)：关于x轴对称</p>
            <p className="text-xs">• f(-x)：关于y轴对称</p>
          </div>
        </div>
      </div>
    </div>
  );
}
