'use client';

import React, { useState, useMemo } from 'react';

type VisualizationType = 'vectors' | 'argument' | 'modulus' | 'arg-mod' | 'arg-grid';

export default function ComplexPlaneVisualizer() {
  const [visualizationType, setVisualizationType] = useState<VisualizationType>('vectors');
  const [showGrid, setShowGrid] = useState(true);

  const visualization = useMemo(() => {
    const range = 2;
    const resolution = visualizationType === 'vectors' ? 17 : 100;
    const gridValues: number[] = [];
    
    for (let i = 0; i < resolution; i++) {
      gridValues.push(-range + (4 * range * i) / (resolution - 1));
    }

    if (visualizationType === 'vectors') {
      const vectors: { x: number; y: number }[] = [];
      gridValues.forEach(re => {
        gridValues.forEach(im => {
          vectors.push({ x: re, y: im });
        });
      });
      return { type: 'vectors', data: vectors };
    }

    const pixels: { x: number; y: number; arg: number; mod: number }[] = [];
    gridValues.forEach(re => {
      gridValues.forEach(im => {
        const arg = Math.atan2(im, re);
        const mod = Math.sqrt(re * re + im * im);
        pixels.push({ x: re, y: im, arg, mod });
      });
    });

    return { type: 'heatmap', data: pixels };
  }, [visualizationType]);

  const getColor = (arg: number, mod: number) => {
    if (visualizationType === 'argument' || visualizationType === 'arg-mod' || visualizationType === 'arg-grid') {
      const hue = ((arg / Math.PI) * 180 + 180) % 360;
      return `hsl(${hue}, 80%, 50%)`;
    }
    if (visualizationType === 'modulus') {
      const intensity = Math.min(mod / 3, 1);
      const r = Math.floor(255 * (1 - intensity * 0.5));
      const b = Math.floor(255 * intensity);
      return `rgb(${r}, ${Math.floor(255 * (1 - intensity * 0.3))}, ${b})`;
    }
    return '#888';
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🔢 复数平面可视化</h3>
        <p className="text-slate-600 text-sm">
          复数z = x + yi可以表示为平面上的点(x, y)或向量。
          辐角arg(z)是向量与正实轴的夹角，模|z|是向量的长度。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">可视化类型</label>
            <div className="space-y-2">
              <button
                onClick={() => setVisualizationType('vectors')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'vectors'
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                向量场
              </button>
              <button
                onClick={() => setVisualizationType('argument')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'argument'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                辐角 arg(z)
              </button>
              <button
                onClick={() => setVisualizationType('modulus')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'modulus'
                    ? 'bg-cyan-500 text-white shadow-md'
                    : 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200'
                }`}
              >
                模 |z|
              </button>
              <button
                onClick={() => setVisualizationType('arg-mod')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'arg-mod'
                    ? 'bg-pink-500 text-white shadow-md'
                    : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                }`}
              >
                辐角 + 模等高线
              </button>
              <button
                onClick={() => setVisualizationType('arg-grid')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'arg-grid'
                    ? 'bg-indigo-500 text-white shadow-md'
                    : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                }`}
              >
                辐角 + 网格
              </button>
            </div>
          </div>

          {visualizationType !== 'vectors' && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-slate-700">显示坐标网格</span>
            </label>
          )}
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">复数表示</h4>
          <div className="text-xs text-blue-700 space-y-2">
            <div className="p-2 bg-white rounded">
              <p className="font-semibold mb-1">直角坐标形式:</p>
              <p className="font-mono">z = x + yi</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold mb-1">极坐标形式:</p>
              <p className="font-mono">z = r·e^(iθ)</p>
              <p className="text-xs mt-1">r = |z|, θ = arg(z)</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold mb-1">欧拉公式:</p>
              <p className="font-mono">e^(iθ) = cos θ + i sin θ</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="400" viewBox="-200 -200 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="-200" y1="0" x2="200" y2="0" stroke="#333" strokeWidth="1.5" />
          <line x1="0" y1="-200" x2="0" y2="200" stroke="#333" strokeWidth="1.5" />
          
          {/* 网格 */}
          {showGrid && visualizationType !== 'vectors' && (
            <g opacity="0.2">
              {Array.from({ length: 9 }, (_, i) => {
                const val = -200 + i * 50;
                return (
                  <React.Fragment key={`grid-${i}`}>
                    <line x1={val} y1="-200" x2={val} y2="200" stroke="#aaa" strokeWidth="0.5" />
                    <line x1="-200" y1={val} x2="200" y2={val} stroke="#aaa" strokeWidth="0.5" />
                  </React.Fragment>
                );
              })}
            </g>
          )}

          {visualization.type === 'vectors' && (
            <g>
              {(visualization.data as { x: number; y: number }[]).map((v, idx) => {
                const scale = 50;
                const x1 = 0;
                const y1 = 0;
                const x2 = v.x * scale;
                const y2 = -v.y * scale;
                const arg = Math.atan2(v.y, v.x);
                const hue = ((arg / Math.PI) * 180 + 180) % 360;
                
                return (
                  <g key={`vector-${idx}`}>
                    <circle cx={x2} cy={y2} r="1.5" fill="#666" />
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={`hsl(${hue}, 70%, 50%)`}
                      strokeWidth="0.8"
                      markerEnd="url(#arrowhead)"
                    />
                  </g>
                );
              })}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 6 3, 0 6" fill="#666" />
                </marker>
              </defs>
            </g>
          )}

          {visualization.type === 'heatmap' && (
            <g>
              {(visualization.data as { x: number; y: number; arg: number; mod: number }[]).map((p, idx) => {
                const scale = 50;
                const size = 400 / 100;
                return (
                  <rect
                    key={`pixel-${idx}`}
                    x={p.x * scale - size / 2}
                    y={-p.y * scale - size / 2}
                    width={size}
                    height={size}
                    fill={getColor(p.arg, p.mod)}
                    opacity="0.9"
                  />
                );
              })}
              
              {(visualizationType === 'arg-mod' || visualizationType === 'modulus') && (
                <g>
                  {Array.from({ length: 26 }, (_, i) => {
                    const r = (i + 1) * 0.2;
                    return (
                      <circle
                        key={`contour-${i}`}
                        cx="0"
                        cy="0"
                        r={r * 50}
                        fill="none"
                        stroke="white"
                        strokeWidth="0.5"
                        opacity="0.6"
                      />
                    );
                  })}
                </g>
              )}
              
              {visualizationType === 'arg-grid' && (
                <g>
                  {Array.from({ length: 9 }, (_, i) => {
                    const val = -2 + i * 0.5;
                    return (
                      <React.Fragment key={`int-grid-${i}`}>
                        <line x1={val * 50} y1="-200" x2={val * 50} y2="200" stroke="#000" strokeWidth="0.5" />
                        <line x1="-200" y1={-val * 50} x2="200" y2={-val * 50} stroke="#000" strokeWidth="0.5" />
                      </React.Fragment>
                    );
                  })}
                </g>
              )}
            </g>
          )}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📐 辐角 arg(z)</h4>
          <p className="text-sm text-blue-800">
            辐角是复数对应向量与正实轴的夹角，范围[-π, π]。
            用HSV色环编码：0°红色，90°绿色，180°青色，270°紫色。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="font-semibold text-indigo-900 mb-2">📏 模 |z|</h4>
          <p className="text-sm text-indigo-800">
            模是复数对应向量的长度，|z| = √(x² + y²)。
            等模线是以原点为中心的同心圆。
            颜色从蓝（小）到红（大）。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🎨 域着色</h4>
          <p className="text-sm text-purple-800">
            域着色法（Domain Coloring）用颜色编码辐角，
            用亮度编码模，将复数平面映射为彩色图像，
            是可视化复变函数的强大工具。
          </p>
        </div>
      </div>
    </div>
  );
}
