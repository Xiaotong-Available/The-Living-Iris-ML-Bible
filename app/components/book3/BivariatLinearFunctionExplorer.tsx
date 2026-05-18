'use client';

import React, { useState } from 'react';

type FunctionType = 'neg-x1' | 'x2' | 'x1-plus-x2' | 'neg-x1-plus-x2';

interface FunctionDef {
  id: FunctionType;
  name: string;
  formula: string;
  description: string;
  color: string;
}

const functions: FunctionDef[] = [
  {
    id: 'neg-x1',
    name: 'f = -x₁',
    formula: '-x₁',
    description: '仅依赖x₁，向x₁负方向倾斜',
    color: '#EF4444'
  },
  {
    id: 'x2',
    name: 'f = x₂',
    formula: 'x₂',
    description: '仅依赖x₂，向x₂正方向倾斜',
    color: '#3B82F6'
  },
  {
    id: 'x1-plus-x2',
    name: 'f = x₁ + x₂',
    formula: 'x₁ + x₂',
    description: '对角线方向倾斜，等权重',
    color: '#10B981'
  },
  {
    id: 'neg-x1-plus-x2',
    name: 'f = -x₁ + x₂',
    formula: '-x₁ + x₂',
    description: '反对角线方向倾斜',
    color: '#8B5CF6'
  }
];

export default function BivariatLinearFunctionExplorer() {
  const [selectedFunc, setSelectedFunc] = useState<FunctionType>('neg-x1');
  const [viewMode, setViewMode] = useState<'3d' | 'contour'>('3d');

  const evaluateFunction = (funcId: FunctionType, x1: number, x2: number): number => {
    switch (funcId) {
      case 'neg-x1':
        return -x1;
      case 'x2':
        return x2;
      case 'x1-plus-x2':
        return x1 + x2;
      case 'neg-x1-plus-x2':
        return -x1 + x2;
    }
  };

  const render3DView = () => {
    const width = 600, height = 500;
    const gridSize = 20;
    const range = 2;
    const scale = 60;
    
    const lines: React.ReactElement[] = [];
    
    // Simple orthographic projection
    const project = (x1: number, x2: number, z: number) => {
      const angle = -Math.PI / 6;
      const x = width / 2 + (x1 * Math.cos(angle) - x2 * Math.sin(angle)) * scale;
      const y = height / 2 - (x1 * Math.sin(angle) + x2 * Math.cos(angle)) * scale * 0.5 - z * scale * 0.8;
      return { x, y };
    };

    // Draw grid lines
    for (let i = 0; i <= gridSize; i++) {
      const points1: string[] = [];
      const points2: string[] = [];
      
      for (let j = 0; j <= gridSize; j++) {
        const x1_1 = -range + (i / gridSize) * (2 * range);
        const x2_1 = -range + (j / gridSize) * (2 * range);
        const z1 = evaluateFunction(selectedFunc, x1_1, x2_1);
        const p1 = project(x1_1, x2_1, z1);
        points1.push(`${p1.x},${p1.y}`);

        const x1_2 = -range + (j / gridSize) * (2 * range);
        const x2_2 = -range + (i / gridSize) * (2 * range);
        const z2 = evaluateFunction(selectedFunc, x1_2, x2_2);
        const p2 = project(x1_2, x2_2, z2);
        points2.push(`${p2.x},${p2.y}`);
      }
      
      const funcDef = functions.find(f => f.id === selectedFunc)!;
      lines.push(
        <path key={`line1-${i}`} d={`M ${points1.join(' L ')}`} stroke={funcDef.color} strokeWidth="0.5" fill="none" opacity="0.6" />
      );
      lines.push(
        <path key={`line2-${i}`} d={`M ${points2.join(' L ')}`} stroke={funcDef.color} strokeWidth="0.5" fill="none" opacity="0.6" />
      );
    }

    return (
      <svg width={width} height={height} className="mx-auto bg-gradient-to-br from-slate-50 to-slate-100">
        {lines}
        
        {/* Axes */}
        <line x1={width/2} y1={height/2} x2={width/2 + 100} y2={height/2} stroke="#374151" strokeWidth="2" />
        <line x1={width/2} y1={height/2} x2={width/2 - 80} y2={height/2 + 40} stroke="#374151" strokeWidth="2" />
        <line x1={width/2} y1={height/2} x2={width/2} y2={height/2 - 100} stroke="#374151" strokeWidth="2" />
        
        <text x={width/2 + 110} y={height/2 + 5} fontSize="12" fontWeight="bold">x₁</text>
        <text x={width/2 - 90} y={height/2 + 50} fontSize="12" fontWeight="bold">x₂</text>
        <text x={width/2 + 10} y={height/2 - 105} fontSize="12" fontWeight="bold">f</text>
      </svg>
    );
  };

  const renderContourView = () => {
    const width = 600, height = 600;
    const scale = 120;
    const offsetX = width / 2;
    const offsetY = height / 2;
    const range = 2;
    const levels = 15;

    const contours: React.ReactElement[] = [];
    const funcDef = functions.find(f => f.id === selectedFunc)!;

    // Generate contour lines
    for (let level = -range; level <= range; level += (2 * range) / levels) {
      const points: string[] = [];
      
      // Sample points along the contour
      for (let t = 0; t <= 1; t += 0.01) {
        let x1 = 0, x2 = 0;
        
        switch (selectedFunc) {
          case 'neg-x1':
            x1 = -level;
            x2 = -range + t * (2 * range);
            break;
          case 'x2':
            x1 = -range + t * (2 * range);
            x2 = level;
            break;
          case 'x1-plus-x2':
            x1 = -range + t * (2 * range);
            x2 = level - x1;
            break;
          case 'neg-x1-plus-x2':
            x1 = -range + t * (2 * range);
            x2 = level + x1;
            break;
        }
        
        if (Math.abs(x1) <= range && Math.abs(x2) <= range) {
          const px = offsetX + x1 * scale;
          const py = offsetY - x2 * scale;
          points.push(`${px},${py}`);
        }
      }
      
      if (points.length > 0) {
        const colorIntensity = (level + range) / (2 * range);
        const opacity = 0.3 + colorIntensity * 0.5;
        
        contours.push(
          <path
            key={`contour-${level}`}
            d={`M ${points.join(' L ')}`}
            stroke={funcDef.color}
            strokeWidth="2"
            fill="none"
            opacity={opacity}
          />
        );
      }
    }

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {[...Array(9)].map((_, i) => {
          const pos = offsetX + ((i - 4) * scale / 2);
          return (
            <g key={`grid-${i}`}>
              <line x1={pos} y1={50} x2={pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={pos} x2={550} y2={pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Axes */}
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x₁</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">x₂</text>

        {/* Contours */}
        {contours}
      </svg>
    );
  };

  const currentFunc = functions.find(f => f.id === selectedFunc)!;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">二元线性函数</h3>
        <p className="text-slate-600">
          探索平面在不同方向的倾斜
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {viewMode === '3d' ? render3DView() : renderContourView()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前函数</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-lg mb-1" style={{ color: currentFunc.color }}>
                {currentFunc.name}
              </div>
              <div className="text-xs text-slate-600 mt-2">
                {currentFunc.description}
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">视图模式</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('3d')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === '3d'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                3D曲面
              </button>
              <button
                onClick={() => setViewMode('contour')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === 'contour'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                等高线图
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">选择函数</h4>
            <div className="space-y-2">
              {functions.map((func) => (
                <button
                  key={func.id}
                  onClick={() => setSelectedFunc(func.id)}
                  className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                    selectedFunc === func.id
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
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">📐 平面几何特征</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>f = -x₁</strong>：平面垂直于x₁轴，沿x₁负方向倾斜</p>
          <p>• <strong>f = x₂</strong>：平面垂直于x₂轴，沿x₂正方向倾斜</p>
          <p>• <strong>f = x₁ + x₂</strong>：平面沿对角线方向倾斜，等高线为平行直线</p>
          <p>• <strong>f = -x₁ + x₂</strong>：平面沿反对角线方向倾斜</p>
          <p>• <strong>等高线</strong>：在平面函数中，等高线都是平行直线</p>
        </div>
      </div>
    </div>
  );
}
