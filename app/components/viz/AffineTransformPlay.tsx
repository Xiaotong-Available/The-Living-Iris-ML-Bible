'use client';
import { useState } from 'react';

export default function AffineTransformPlay() {
  const [matrix, setMatrix] = useState([[1, 0], [0, 1]]);
  const [translation, setTranslation] = useState({ x: 0, y: 0 });

  const M = matrix;
  const t = translation;

  // Shape vertices (arrow shape)
  const shapePoints = [
    [0, -0.3], [0.3, -0.3], [0.3, -0.5], [0.6, 0], [0.3, 0.5], [0.3, 0.3], [0, 0.3]
  ];

  // Apply affine transform: y = Mx + t
  const transformedPoints = shapePoints.map(([x, y]) => [
    M[0][0] * x + M[0][1] * y + t.x,
    M[1][0] * x + M[1][1] * y + t.y
  ]);

  const scale = 50;
  const cx = 200, cy = 180;

  const toPath = (points: number[][]) =>
    `M ${points.map(([x, y]) => `${cx + x * scale} ${cy - y * scale}`).join(' L ')} Z`;

  const presets = [
    { name: '平移', m: [[1, 0], [0, 1]], t: { x: 1, y: 0.5 } },
    { name: '旋转+平移', m: [[0.707, -0.707], [0.707, 0.707]], t: { x: 0.5, y: 0.5 } },
    { name: '缩放+平移', m: [[0.5, 0], [0, 0.5]], t: { x: 1, y: 1 } },
    { name: '仅线性', m: [[1, 0.3], [0, 1]], t: { x: 0, y: 0 } },
  ];

  return (
    <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 仿射变换实验室</h3>
        <p className="text-sm text-slate-500">仿射变换 = 线性变换 + 平移：y = Ax + b</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Linear part */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">线性部分 A（旋转、缩放、剪切）</div>
            <div className="flex justify-center">
              <div className="grid grid-cols-2 gap-2">
                {[[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => (
                  <input key={`${i}-${j}`} type="number" step="0.1" 
                    value={matrix[i][j]}
                    onChange={(e) => {
                      const newM = matrix.map((row, ri) =>
                        row.map((c, ci) => ri === i && ci === j ? parseFloat(e.target.value) || 0 : c)
                      );
                      setMatrix(newM);
                    }}
                    className="w-16 h-12 text-center font-mono font-semibold border-2 border-slate-200 rounded-lg focus:border-cyan-400 focus:outline-none"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Translation part */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">平移部分 b</div>
            <div className="grid grid-cols-2 gap-4">
              <label className="text-sm text-slate-600">
                bₓ = {t.x.toFixed(1)}
                <input type="range" min="-2" max="2" step="0.1" value={t.x}
                  onChange={(e) => setTranslation({ ...t, x: parseFloat(e.target.value) })}
                  className="w-full accent-cyan-500" />
              </label>
              <label className="text-sm text-slate-600">
                bᵧ = {t.y.toFixed(1)}
                <input type="range" min="-2" max="2" step="0.1" value={t.y}
                  onChange={(e) => setTranslation({ ...t, y: parseFloat(e.target.value) })}
                  className="w-full accent-cyan-500" />
              </label>
            </div>
          </div>

          {/* Presets */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">快速预设</div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p, i) => (
                <button key={i}
                  onClick={() => { setMatrix(p.m); setTranslation(p.t); }}
                  className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Formula display */}
          <div className="bg-gradient-to-r from-cyan-100 to-sky-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-700 mb-2">仿射变换公式</div>
            <div className="font-mono text-xs bg-white/50 rounded p-3 text-cyan-800">
              <div>y = Ax + b</div>
              <div className="mt-2">
                [y₁]   [{M[0][0].toFixed(1)}, {M[0][1].toFixed(1)}] [x₁]   [{t.x.toFixed(1)}]
              </div>
              <div>
                [y₂] = [{M[1][0].toFixed(1)}, {M[1][1].toFixed(1)}] [x₂] + [{t.y.toFixed(1)}]
              </div>
            </div>
          </div>

          {/* Key insight */}
          <div className="bg-white rounded-lg p-4 shadow-sm text-sm">
            <div className="font-medium text-slate-700 mb-2">📐 齐次坐标表示</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2 text-slate-600">
              [{M[0][0].toFixed(1)}, {M[0][1].toFixed(1)}, {t.x.toFixed(1)}]<br />
              [{M[1][0].toFixed(1)}, {M[1][1].toFixed(1)}, {t.y.toFixed(1)}]<br />
              [0, 0, 1]
            </div>
            <div className="text-xs text-slate-500 mt-2">用3×3矩阵统一表示仿射变换</div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 400 360" className="w-full">
            <defs>
              <pattern id="gridAT" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="400" height="360" fill="url(#gridAT)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="380" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Original shape */}
            <path d={toPath(shapePoints)} fill="#94a3b820" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 2" />

            {/* Transformed shape */}
            <path d={toPath(transformedPoints)} fill="#06b6d430" stroke="#06b6d4" strokeWidth="2" />

            {/* Translation arrow */}
            {(t.x !== 0 || t.y !== 0) && (
              <g>
                <line x1={cx} y1={cy} x2={cx + t.x * scale} y2={cy - t.y * scale}
                  stroke="#f97316" strokeWidth="2" strokeDasharray="5 3" />
                <circle cx={cx + t.x * scale} cy={cy - t.y * scale} r="5" fill="#f97316" />
                <text x={cx + t.x * scale + 10} y={cy - t.y * scale} fontSize="12" fill="#f97316" fontWeight="600">b</text>
              </g>
            )}

            {/* Origins */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
            <text x={cx - 15} y={cy + 15} fontSize="10" fill="#64748b">原点</text>

            {/* Labels */}
            <text x="350" y="25" fontSize="11" fill="#64748b">
              平移: ({t.x.toFixed(1)}, {t.y.toFixed(1)})
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 关键区别</strong>：线性变换保持原点不动，仿射变换允许平移。
        图形学中常用齐次坐标将仿射变换统一为矩阵乘法形式。
      </div>
    </div>
  );
}
