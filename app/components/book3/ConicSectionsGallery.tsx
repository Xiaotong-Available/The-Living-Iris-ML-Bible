'use client';

import React, { useState } from 'react';

interface ConicData {
  A: number;
  B: number;
  C: number;
  D: number;
  E: number;
  F: number;
  name: string;
  type: string;
  color: string;
}

const conicSections: ConicData[] = [
  { A: 1, B: 0, C: 1, D: 0, E: 0, F: -9, name: '圆', type: 'circle', color: '#3B82F6' },
  { A: 4, B: 0, C: 9, D: 0, E: 0, F: -36, name: '椭圆', type: 'ellipse', color: '#10B981' },
  { A: 5, B: 4, C: 5, D: 0, E: 0, F: -36, name: '旋转椭圆', type: 'rotated-ellipse', color: '#8B5CF6' },
  { A: 0, B: 0, C: 1, D: -1, E: 0, F: -4, name: '抛物线', type: 'parabola', color: '#F59E0B' },
  { A: 1, B: 0, C: 0, D: 0, E: 0, F: -4, name: '平行线(竖)', type: 'parallel-v', color: '#EC4899' },
  { A: 1, B: 2, C: 1, D: 0, E: 4, F: -8, name: '旋转抛物线', type: 'rotated-parabola', color: '#EF4444' },
  { A: 1, B: 2, C: 1, D: 0, E: 0, F: -8, name: '平行线(斜)', type: 'parallel-i', color: '#06B6D4' },
  { A: 1, B: 0, C: -1, D: 0, E: 0, F: -2, name: '双曲线', type: 'hyperbola', color: '#F97316' },
  { A: 0, B: 1, C: 0, D: 0, E: 0, F: -1, name: '双曲线 xy=1', type: 'hyperbola-xy', color: '#A855F7' },
  { A: 1, B: 2, C: -1, D: 0, E: 0, F: -4, name: '旋转双曲线', type: 'rotated-hyperbola', color: '#14B8A6' },
  { A: 1, B: 0, C: -4, D: 0, E: 0, F: 0, name: '相交线', type: 'intersecting', color: '#84CC16' },
  { A: 0, B: 1, C: 0, D: 0, E: 0, F: 0, name: '相交线(正交)', type: 'intersecting-ortho', color: '#6366F1' },
];

export default function ConicSectionsGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedConic = conicSections[selectedIndex];

  const generateConicPath = (conic: ConicData) => {
    const { A, B, C, D, E, F } = conic;
    const points: { x: number; y: number }[] = [];
    
    const resolution = 500;
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x1 = -5 + (i / resolution) * 10;
        const x2 = -5 + (j / resolution) * 10;
        
        const z = A * x1 * x1 + B * x1 * x2 + C * x2 * x2 + D * x1 + E * x2 + F;
        
        if (Math.abs(z) < 0.1) {
          points.push({ x: x1, y: x2 });
        }
      }
    }
    
    return points;
  };

  const renderConic = (conic: ConicData, size: number = 600) => {
    const { A, B, C, D, E, F } = conic;
    const scale = size / 10;
    const offsetX = size / 2;
    const offsetY = size / 2;

    // Use contour-like approach
    const paths: string[] = [];
    const resolution = 200;

    // Generate contour lines
    for (let angle = 0; angle < 360; angle += 2) {
      const rad = (angle * Math.PI) / 180;
      const contourPoints: { x: number; y: number }[] = [];

      for (let r = 0; r < 5; r += 0.05) {
        const x1 = r * Math.cos(rad);
        const x2 = r * Math.sin(rad);
        
        const z = A * x1 * x1 + B * x1 * x2 + C * x2 * x2 + D * x1 + E * x2 + F;
        
        if (Math.abs(z) < 0.15) {
          contourPoints.push({ x: x1, y: x2 });
        }
      }

      if (contourPoints.length > 0) {
        const pathD = `M ${contourPoints.map(p => 
          `${offsetX + p.x * scale},${offsetY - p.y * scale}`
        ).join(' L ')}`;
        paths.push(pathD);
      }
    }

    return (
      <svg width={size} height={size} className="mx-auto">
        {/* Grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5E7EB" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width={size} height={size} fill="url(#grid)" />

        {/* Axes */}
        <line x1={0} y1={offsetY} x2={size} y2={offsetY} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={offsetX} y1={size} x2={offsetX} y2={0} stroke="#94A3B8" strokeWidth="1.5" />
        
        {/* Tick marks */}
        {[...Array(11)].map((_, i) => {
          const pos = (i * size) / 10;
          const label = i - 5;
          return (
            <g key={`tick-${i}`}>
              <line x1={pos} y1={offsetY - 5} x2={pos} y2={offsetY + 5} stroke="#64748B" strokeWidth="1" />
              <line x1={offsetX - 5} y1={pos} x2={offsetX + 5} y2={pos} stroke="#64748B" strokeWidth="1" />
              {i % 2 === 0 && (
                <>
                  <text x={pos} y={offsetY + 20} fontSize="10" textAnchor="middle" fill="#64748B">{label}</text>
                  <text x={offsetX + 20} y={pos + 5} fontSize="10" textAnchor="start" fill="#64748B">{-label}</text>
                </>
              )}
            </g>
          );
        })}

        {/* Conic section */}
        {paths.map((path, idx) => (
          <path
            key={`path-${idx}`}
            d={path}
            stroke={conic.color}
            strokeWidth="2"
            fill="none"
            opacity="0.8"
          />
        ))}

        {/* Labels */}
        <text x={size - 20} y={offsetY - 10} fontSize="12" fill="#64748B" fontWeight="bold">x₁</text>
        <text x={offsetX + 10} y={20} fontSize="12" fill="#64748B" fontWeight="bold">x₂</text>
      </svg>
    );
  };

  const renderGrid = () => {
    const cellSize = 200;
    const cols = 3;
    const rows = 4;

    return (
      <div className="grid grid-cols-3 gap-4">
        {conicSections.map((conic, index) => (
          <div
            key={index}
            className={`bg-white rounded-lg p-3 cursor-pointer transition-all ${
              selectedIndex === index
                ? 'ring-2 ring-blue-500 shadow-lg'
                : 'hover:shadow-md'
            }`}
            onClick={() => setSelectedIndex(index)}
          >
            <div className="aspect-square">
              {renderConic(conic, cellSize)}
            </div>
            <div className="mt-2 text-center">
              <div className="font-semibold text-sm" style={{ color: conic.color }}>
                {conic.name}
              </div>
              <div className="font-mono text-xs text-slate-600 mt-1">
                A={conic.A}, B={conic.B}, C={conic.C}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">圆锥曲线族</h3>
        <p className="text-slate-600">
          一般形式 Ax₁² + Bx₁x₂ + Cx₂² + Dx₁ + Ex₂ + F = 0
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderConic(selectedConic, 600)}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前曲线</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-3 rounded">
                <div className="font-semibold mb-2" style={{ color: selectedConic.color }}>
                  {selectedConic.name}
                </div>
                <div className="space-y-1 text-xs">
                  <div>A = {selectedConic.A}</div>
                  <div>B = {selectedConic.B}</div>
                  <div>C = {selectedConic.C}</div>
                  <div>D = {selectedConic.D}</div>
                  <div>E = {selectedConic.E}</div>
                  <div>F = {selectedConic.F}</div>
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="font-semibold text-purple-700 mb-1">判别式:</div>
                <div className="font-mono text-xs text-slate-700">
                  B² - 4AC = {(selectedConic.B * selectedConic.B - 4 * selectedConic.A * selectedConic.C).toFixed(1)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4 max-h-96 overflow-y-auto">
            <h4 className="font-semibold text-slate-800 mb-3">选择曲线类型</h4>
            <div className="space-y-2">
              {conicSections.map((conic, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                    selectedIndex === index
                      ? 'bg-blue-100 border-2 border-blue-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-semibold" style={{ color: conic.color }}>
                    {conic.name}
                  </div>
                  <div className="font-mono text-xs text-slate-600 mt-1">
                    {conic.type}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-lg font-semibold text-slate-800 mb-4">所有圆锥曲线类型</h4>
        {renderGrid()}
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">🔍 判别方法</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>B² - 4AC {'<'} 0</strong>：椭圆（或圆）</p>
          <p>• <strong>B² - 4AC = 0</strong>：抛物线（或平行线）</p>
          <p>• <strong>B² - 4AC {'>'} 0</strong>：双曲线（或相交线）</p>
          <p>• <strong>A = C, B = 0</strong>：圆</p>
          <p>• <strong>B ≠ 0</strong>：旋转曲线（有交叉项）</p>
        </div>
      </div>
    </div>
  );
}
