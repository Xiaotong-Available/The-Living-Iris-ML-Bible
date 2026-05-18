'use client';
import { useState, useEffect } from 'react';

export default function TransformPlayground() {
  const [matrix, setMatrix] = useState([[1, 0], [0, 1]]);
  const [animating, setAnimating] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  const M = matrix;
  const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];

  // Shape vertices (F shape for asymmetry)
  const shapePoints = [
    [0.1, -0.5], [0.5, -0.5], [0.5, -0.3], [0.3, -0.3], [0.3, -0.1],
    [0.5, -0.1], [0.5, 0.1], [0.3, 0.1], [0.3, 0.5], [0.1, 0.5]
  ];

  // Apply transform
  const transformedPoints = shapePoints.map(([x, y]) => [
    M[0][0] * x + M[0][1] * y,
    M[1][0] * x + M[1][1] * y
  ]);

  // Grid lines
  const gridLines: { x1: number; y1: number; x2: number; y2: number; }[] = [];
  for (let i = -3; i <= 3; i++) {
    // Horizontal lines
    gridLines.push({ x1: -3, y1: i, x2: 3, y2: i });
    // Vertical lines
    gridLines.push({ x1: i, y1: -3, x2: i, y2: 3 });
  }

  const transformedGrid = gridLines.map(line => ({
    x1: M[0][0] * line.x1 + M[0][1] * line.y1,
    y1: M[1][0] * line.x1 + M[1][1] * line.y1,
    x2: M[0][0] * line.x2 + M[0][1] * line.y2,
    y2: M[1][0] * line.x2 + M[1][1] * line.y2,
  }));

  const scale = 40;
  const cx = 200, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const toPath = (points: number[][]) =>
    `M ${points.map(([x, y]) => `${cx + x * scale} ${cy - y * scale}`).join(' L ')} Z`;

  const updateMatrix = (row: number, col: number, value: number) => {
    const newMatrix = matrix.map((r, i) =>
      r.map((c, j) => (i === row && j === col ? value : c))
    );
    setMatrix(newMatrix);
  };

  // Presets
  const presets = [
    { name: '恒等', m: [[1, 0], [0, 1]] },
    { name: '旋转45°', m: [[0.707, -0.707], [0.707, 0.707]] },
    { name: '缩放2×', m: [[2, 0], [0, 2]] },
    { name: '水平剪切', m: [[1, 0.5], [0, 1]] },
    { name: '反射', m: [[-1, 0], [0, 1]] },
    { name: '投影到x轴', m: [[1, 0], [0, 0]] },
  ];

  return (
    <div className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 变换矩阵实验室</h3>
        <p className="text-sm text-slate-500">直接编辑矩阵元素，观察变换效果</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Matrix editor */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">变换矩阵 A</div>
            <div className="flex justify-center">
              <div className="inline-block">
                <div className="flex items-center">
                  <div className="text-3xl text-slate-400 mr-1">[</div>
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input type="number" step="0.1" value={matrix[0][0]}
                        onChange={(e) => updateMatrix(0, 0, parseFloat(e.target.value) || 0)}
                        className="w-16 h-12 text-center font-mono font-semibold border-2 border-rose-200 rounded-lg focus:border-rose-400 focus:outline-none bg-rose-50 text-rose-700" />
                      <input type="number" step="0.1" value={matrix[0][1]}
                        onChange={(e) => updateMatrix(0, 1, parseFloat(e.target.value) || 0)}
                        className="w-16 h-12 text-center font-mono font-semibold border-2 border-blue-200 rounded-lg focus:border-blue-400 focus:outline-none bg-blue-50 text-blue-700" />
                    </div>
                    <div className="flex gap-2">
                      <input type="number" step="0.1" value={matrix[1][0]}
                        onChange={(e) => updateMatrix(1, 0, parseFloat(e.target.value) || 0)}
                        className="w-16 h-12 text-center font-mono font-semibold border-2 border-rose-200 rounded-lg focus:border-rose-400 focus:outline-none bg-rose-50 text-rose-700" />
                      <input type="number" step="0.1" value={matrix[1][1]}
                        onChange={(e) => updateMatrix(1, 1, parseFloat(e.target.value) || 0)}
                        className="w-16 h-12 text-center font-mono font-semibold border-2 border-blue-200 rounded-lg focus:border-blue-400 focus:outline-none bg-blue-50 text-blue-700" />
                    </div>
                  </div>
                  <div className="text-3xl text-slate-400 ml-1">]</div>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-3">
              <span className="text-rose-500">■</span> 第1列 = Ae₁ &nbsp;
              <span className="text-blue-500">■</span> 第2列 = Ae₂
            </div>
          </div>

          {/* Presets */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">快速预设</div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p, i) => (
                <button key={i}
                  onClick={() => setMatrix(p.m)}
                  className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className={`rounded-lg p-2 ${det > 0 ? 'bg-emerald-50' : det < 0 ? 'bg-amber-50' : 'bg-red-50'}`}>
                <div className="text-xs text-slate-500">det(A)</div>
                <div className={`text-lg font-bold ${det > 0 ? 'text-emerald-700' : det < 0 ? 'text-amber-700' : 'text-red-700'}`}>
                  {det.toFixed(2)}
                </div>
              </div>
              <div className="rounded-lg p-2 bg-purple-50">
                <div className="text-xs text-slate-500">面积比</div>
                <div className="text-lg font-bold text-purple-700">{Math.abs(det).toFixed(2)}×</div>
              </div>
              <div className="rounded-lg p-2 bg-slate-50">
                <div className="text-xs text-slate-500">可逆?</div>
                <div className="text-lg font-bold text-slate-700">{Math.abs(det) > 0.01 ? '✓' : '✗'}</div>
              </div>
            </div>
          </div>

          {/* Grid toggle */}
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`w-full py-2 rounded-lg font-medium transition ${
              showGrid ? 'bg-cyan-500 text-white' : 'bg-white text-slate-600 shadow-sm'
            }`}>
            {showGrid ? '🔳 网格显示中' : '👁 显示网格'}
          </button>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 400 360" className="w-full">
            {/* Original grid */}
            {showGrid && gridLines.map((line, i) => {
              const p1 = toScreen(line.x1, line.y1);
              const p2 = toScreen(line.x2, line.y2);
              return <line key={`og-${i}`} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                stroke="#e2e8f0" strokeWidth="1" />;
            })}

            {/* Transformed grid */}
            {showGrid && transformedGrid.map((line, i) => {
              const p1 = toScreen(line.x1, line.y1);
              const p2 = toScreen(line.x2, line.y2);
              return <line key={`tg-${i}`} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                stroke="#f97316" strokeWidth="1" opacity="0.4" />;
            })}

            {/* Axes */}
            <line x1="20" y1={cy} x2="380" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Original shape */}
            <path d={toPath(shapePoints)} fill="#94a3b820" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 2" />

            {/* Transformed shape */}
            <path d={toPath(transformedPoints)} fill="#f9731630" stroke="#f97316" strokeWidth="2" />

            {/* Basis vectors */}
            <g>
              {/* e1 original */}
              <line x1={cx} y1={cy} x2={cx + scale} y2={cy} stroke="#fca5a5" strokeWidth="2" strokeDasharray="3 2" />
              {/* e1 transformed */}
              <line x1={cx} y1={cy} x2={cx + M[0][0] * scale} y2={cy - M[1][0] * scale} stroke="#ef4444" strokeWidth="3" />
              <circle cx={cx + M[0][0] * scale} cy={cy - M[1][0] * scale} r="5" fill="#ef4444" />
              
              {/* e2 original */}
              <line x1={cx} y1={cy} x2={cx} y2={cy - scale} stroke="#93c5fd" strokeWidth="2" strokeDasharray="3 2" />
              {/* e2 transformed */}
              <line x1={cx} y1={cy} x2={cx + M[0][1] * scale} y2={cy - M[1][1] * scale} stroke="#3b82f6" strokeWidth="3" />
              <circle cx={cx + M[0][1] * scale} cy={cy - M[1][1] * scale} r="5" fill="#3b82f6" />
            </g>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 核心理解</strong>：矩阵的列向量决定了基向量的去向。
        <span className="text-rose-500">●</span> 红色箭头是 e₁ 变换后的位置（第1列），
        <span className="text-blue-500">●</span> 蓝色箭头是 e₂ 变换后的位置（第2列）。
        橙色网格显示整个空间如何被扭曲。
      </div>
    </div>
  );
}
