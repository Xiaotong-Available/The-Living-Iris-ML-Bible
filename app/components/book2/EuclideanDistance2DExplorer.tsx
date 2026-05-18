'use client';

import React, { useState, useMemo } from 'react';

type ViewMode = 'contour' | 'filled' | 'gradient';

export default function EuclideanDistance2DExplorer() {
  const [viewMode, setViewMode] = useState<ViewMode>('contour');
  const [showGrid, setShowGrid] = useState(true);

  const visualization = useMemo(() => {
    const resolution = 50;
    const range = 2;
    const data: { x: number; y: number; value: number; gradX: number; gradY: number }[] = [];
    
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = -range + (2 * range * i) / (resolution - 1);
        const y = -range + (2 * range * j) / (resolution - 1);
        const dist = Math.sqrt(x * x + y * y);
        const normDist = dist / (Math.sqrt(2) * range);
        
        // 梯度：∇f = (x, y) / √(x² + y²)
        const gradX = dist > 0.01 ? x / dist : 0;
        const gradY = dist > 0.01 ? y / dist : 0;
        
        data.push({ x, y, value: normDist, gradX, gradY });
      }
    }
    
    return data;
  }, []);

  const contourLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

  const getColor = (value: number) => {
    const hue = 240 - value * 240; // 蓝到红
    return `hsl(${hue}, 70%, 50%)`;
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📐 二元欧氏距离可视化</h3>
        <p className="text-slate-600 text-sm">
          f(x₁, x₂) = √(x₁² + x₂²) 是从原点到点(x₁, x₂)的欧氏距离
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">展示方式</label>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('contour')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'contour'
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                网格面 + 等高线
              </button>
              <button
                onClick={() => setViewMode('filled')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'filled'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                填充等高线
              </button>
              <button
                onClick={() => setViewMode('gradient')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'gradient'
                    ? 'bg-cyan-500 text-white shadow-md'
                    : 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200'
                }`}
              >
                梯度向量场
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-slate-700">显示坐标网格</span>
          </label>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">数学性质</h4>
          <div className="text-xs text-blue-700 space-y-2">
            <div className="p-2 bg-white rounded">
              <p className="font-semibold mb-1">函数定义</p>
              <p className="font-mono text-xs">f(x₁, x₂) = √(x₁² + x₂²)</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold mb-1">等高线</p>
              <p>同心圆：x₁² + x₂² = r²</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold mb-1">梯度</p>
              <p className="font-mono text-xs">∇f = (x₁, x₂) / √(x₁² + x₂²)</p>
              <p className="text-xs mt-1">指向径向，模长为1</p>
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
          {showGrid && (
            <g opacity="0.2">
              {Array.from({ length: 9 }, (_, i) => {
                const pos = -200 + i * 50;
                return (
                  <g key={`grid-${i}`}>
                    <line x1={pos} y1="-200" x2={pos} y2="200" stroke="#666" strokeWidth="0.5" />
                    <line x1="-200" y1={pos} x2="200" y2={pos} stroke="#666" strokeWidth="0.5" />
                  </g>
                );
              })}
            </g>
          )}

          {/* 填充等高线 */}
          {viewMode === 'filled' && (
            <g>
              {visualization.map((d, idx) => {
                const scale = 50;
                const size = 400 / 50;
                return (
                  <rect
                    key={`fill-${idx}`}
                    x={d.x * scale - size / 2}
                    y={-d.y * scale - size / 2}
                    width={size}
                    height={size}
                    fill={getColor(d.value)}
                    opacity="0.8"
                  />
                );
              })}
            </g>
          )}

          {/* 等高线 */}
          {(viewMode === 'contour' || viewMode === 'gradient') && (
            <g>
              {contourLevels.map((level, idx) => {
                const r = level * 100 * Math.sqrt(2);
                return (
                  <circle
                    key={`contour-${idx}`}
                    cx="0"
                    cy="0"
                    r={r}
                    fill="none"
                    stroke={viewMode === 'contour' ? '#3b82f6' : '#94a3b8'}
                    strokeWidth={level === 1 ? '2' : '1'}
                    opacity={viewMode === 'contour' ? '0.8' : '0.3'}
                  />
                );
              })}
            </g>
          )}

          {/* 梯度向量场 */}
          {viewMode === 'gradient' && (
            <g>
              {visualization.filter((_, i) => i % 10 === 0).map((d, idx) => {
                const scale = 50;
                const arrowScale = 20;
                const x1 = d.x * scale;
                const y1 = -d.y * scale;
                const x2 = x1 + d.gradX * arrowScale;
                const y2 = y1 - d.gradY * arrowScale;
                
                if (Math.abs(d.x) < 0.1 && Math.abs(d.y) < 0.1) return null;
                
                return (
                  <g key={`grad-${idx}`}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={getColor(d.value)}
                      strokeWidth="1.5"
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

          {/* 原点标记 */}
          <circle cx="0" cy="0" r="4" fill="#dc2626" />
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎯 等高线</h4>
          <p className="text-sm text-blue-800">
            距离相等的点形成同心圆。
            圆心在原点，半径r对应距离值f=r。
            间距均匀表示线性增长。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="font-semibold text-indigo-900 mb-2">🧭 梯度</h4>
          <p className="text-sm text-indigo-800">
            梯度向量∇f指向距离增长最快的方向。
            对于欧氏距离，就是从原点指向该点的径向。
            梯度模长为1（单位向量）。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🌈 热力图</h4>
          <p className="text-sm text-purple-800">
            颜色编码距离值：蓝色(近)→绿色(中)→红色(远)。
            直观展示距离场的分布。
          </p>
        </div>
      </div>
    </div>
  );
}
