'use client';

import React, { useState, useMemo } from 'react';

type ViewMode = 'grid-k0' | 'grid-k2' | 'k-variation';

export default function LissajousCurves() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid-k0');
  const [highlightCell, setHighlightCell] = useState<{ row: number; col: number } | null>(null);

  const curves = useMemo(() => {
    const numPoints = 1000;
    const t = Array.from({ length: numPoints }, (_, i) => (i / numPoints) * 4);

    if (viewMode === 'grid-k0' || viewMode === 'grid-k2') {
      const k = viewMode === 'grid-k0' ? 0 : 2;
      const gridSize = 9;
      const cellSize = 40;
      const padding = 2;

      return Array.from({ length: gridSize }, (_, i) => 
        Array.from({ length: gridSize }, (_, j) => {
          const nx = i + 1;
          const ny = j + 1;
          const points: string[] = [];

          t.forEach(ti => {
            const x = Math.cos(2 * Math.PI * nx * ti);
            const y = Math.cos(2 * Math.PI * ny * ti + (k * Math.PI) / 4 / nx);
            const px = padding + cellSize / 2 + x * (cellSize / 2 - padding);
            const py = padding + cellSize / 2 - y * (cellSize / 2 - padding);
            points.push(`${px},${py}`);
          });

          return {
            row: i,
            col: j,
            nx,
            ny,
            path: points.join(' '),
            offsetX: j * cellSize,
            offsetY: i * cellSize
          };
        })
      ).flat();
    } else {
      const nxArray = [1, 2, 3, 3, 4, 4, 5, 5, 5];
      const nyArray = [1, 1, 1, 2, 1, 3, 1, 2, 3];
      const gridSize = 9;
      const cellSize = 40;
      const padding = 2;

      return Array.from({ length: gridSize }, (_, i) => 
        Array.from({ length: gridSize }, (_, j) => {
          const nx = nxArray[i];
          const ny = nyArray[i];
          const k = j;
          const points: string[] = [];

          t.forEach(ti => {
            const x = Math.cos(2 * Math.PI * nx * ti);
            const y = Math.cos(2 * Math.PI * ny * ti + (k * Math.PI) / 4 / nx);
            const px = padding + cellSize / 2 + x * (cellSize / 2 - padding);
            const py = padding + cellSize / 2 - y * (cellSize / 2 - padding);
            points.push(`${px},${py}`);
          });

          return {
            row: i,
            col: j,
            nx,
            ny,
            k,
            path: points.join(' '),
            offsetX: j * cellSize,
            offsetY: i * cellSize
          };
        })
      ).flat();
    }
  }, [viewMode]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌊 利萨茹曲线</h3>
        <p className="text-slate-600 text-sm">
          两个正弦振动的合成产生的参数曲线，广泛应用于振荡器测试和信号处理
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">可视化模式</label>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('grid-k0')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'grid-k0'
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                9×9网格 (k = 0)
              </button>
              <button
                onClick={() => setViewMode('grid-k2')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'grid-k2'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                9×9网格 (k = 2)
              </button>
              <button
                onClick={() => setViewMode('k-variation')}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'k-variation'
                    ? 'bg-pink-500 text-white shadow-md'
                    : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                }`}
              >
                k值变化 (9种频率比)
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">参数方程</h4>
          <div className="text-xs font-mono text-blue-800 space-y-1">
            <p>x(t) = cos(2π·nx·t)</p>
            <p>y(t) = cos(2π·ny·t + k·π/4/nx)</p>
            <p className="mt-2">0 ≤ t ≤ 4</p>
          </div>
          <div className="mt-3 p-2 bg-white rounded text-xs text-blue-700">
            <p><strong>参数说明</strong>:</p>
            <p>• nx, ny: x和y方向的频率</p>
            <p>• k: 相位参数</p>
            <p>• 频率比nx:ny决定曲线形状</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg 
          width="360" 
          height="360" 
          viewBox="0 0 360 360" 
          className="border border-slate-300 rounded-lg bg-white"
          onMouseLeave={() => setHighlightCell(null)}
        >
          {curves.map((curve, idx) => (
            <g 
              key={`curve-${idx}`}
              transform={`translate(${curve.offsetX}, ${curve.offsetY})`}
              onMouseEnter={() => setHighlightCell({ row: curve.row, col: curve.col })}
              className="cursor-pointer"
            >
              <rect
                x="0"
                y="0"
                width="40"
                height="40"
                fill={
                  highlightCell?.row === curve.row && highlightCell?.col === curve.col
                    ? '#eff6ff'
                    : 'white'
                }
                stroke="#e2e8f0"
                strokeWidth="0.5"
              />
              <polyline
                points={curve.path}
                fill="none"
                stroke={
                  highlightCell?.row === curve.row && highlightCell?.col === curve.col
                    ? '#2563eb'
                    : '#64748b'
                }
                strokeWidth={
                  highlightCell?.row === curve.row && highlightCell?.col === curve.col
                    ? '1.5'
                    : '0.75'
                }
              />
            </g>
          ))}
        </svg>
      </div>

      {highlightCell && (
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-900">
            {viewMode === 'k-variation' ? (
              <>
                <strong>频率比</strong>: nx = {curves.find(c => c.row === highlightCell.row && c.col === highlightCell.col)?.nx}, 
                ny = {curves.find(c => c.row === highlightCell.row && c.col === highlightCell.col)?.ny} | 
                <strong> 相位</strong>: k = {curves.find(c => c.row === highlightCell.row && c.col === highlightCell.col)?.k}
              </>
            ) : (
              <>
                <strong>频率</strong>: nx = {curves.find(c => c.row === highlightCell.row && c.col === highlightCell.col)?.nx}, 
                ny = {curves.find(c => c.row === highlightCell.row && c.col === highlightCell.col)?.ny}
              </>
            )}
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎵 频率比</h4>
          <p className="text-sm text-blue-800">
            当nx:ny为简单整数比时（如1:1, 1:2, 2:3），
            曲线是闭合的。复杂比值产生复杂图案。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="font-semibold text-indigo-900 mb-2">📡 相位差</h4>
          <p className="text-sm text-indigo-800">
            参数k控制x和y振动的相位差。
            k=0时无相位差，k变化时曲线形状连续演变。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔬 应用</h4>
          <p className="text-sm text-purple-800">
            示波器测试、声学研究、振动分析、
            信号处理中频率和相位关系的可视化工具。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-cyan-50 rounded-lg border-l-4 border-cyan-500">
        <p className="text-sm text-cyan-900">
          <strong>💡 历史背景</strong>：
          利萨茹曲线由法国物理学家Jules Antoine Lissajous于1857年发现。
          他用音叉振动实验展示了这些曲线，为研究声波和振动现象提供了可视化工具。
          在现代，利萨茹图案常用于示波器校准和信号同步检测。
          参考：<a href="https://en.wikipedia.org/wiki/Lissajous_curve" className="text-cyan-600 hover:underline" target="_blank" rel="noopener noreferrer">Wikipedia: Lissajous Curve</a>
        </p>
      </div>
    </div>
  );
}
