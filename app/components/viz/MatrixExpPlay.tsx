'use client';
import { useState } from 'react';

export default function MatrixExpPlay() {
  const [t, setT] = useState(1);

  // Example: A = [[0, 1], [-1, 0]] (rotation generator)
  // e^(tA) = [[cos(t), sin(t)], [-sin(t), cos(t)]]
  const A = [[0, 1], [-1, 0]];
  
  const expA = [
    [Math.cos(t), Math.sin(t)],
    [-Math.sin(t), Math.cos(t)]
  ];

  // Transform unit square corners
  const corners = [[1, 0], [1, 1], [0, 1], [0, 0]];
  const transformed = corners.map(([x, y]) => [
    expA[0][0] * x + expA[0][1] * y,
    expA[1][0] * x + expA[1][1] * y
  ]);

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const cellSize = 50;

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j} className="flex items-center justify-center text-xs font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val.toFixed(2)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵指数演示</h3>
        <p className="text-sm text-slate-500">e^(tA) = I + tA + t²A²/2! + ... 用于微分方程</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">时间参数 t = {t.toFixed(2)}</div>
            <input type="range" min="0" max={2 * Math.PI} step="0.1" value={t}
              onChange={(e) => setT(parseFloat(e.target.value))}
              className="w-full accent-fuchsia-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0</span>
              <span>π</span>
              <span>2π</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex justify-center gap-4">
              {renderMatrix(A, '生成矩阵 A', '#f5d0fe')}
              {renderMatrix(expA, 'e^(tA)', '#fbcfe8')}
            </div>
          </div>

          <div className="bg-fuchsia-50 rounded-lg p-4">
            <div className="text-sm font-medium text-fuchsia-700 mb-1">旋转矩阵</div>
            <div className="text-xs text-fuchsia-600">
              A = [[0,1],[-1,0]] 是旋转的生成元<br/>
              e^(tA) 是逆时针旋转 t 弧度的矩阵
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">应用场景</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 线性微分方程 dx/dt = Ax 的解</div>
              <div>• 连续时间马尔可夫链</div>
              <div>• 量子力学时间演化</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridME" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridME)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Original square */}
            <path
              d={`M ${corners.map(([x, y]) => `${toScreen(x, y).x} ${toScreen(x, y).y}`).join(' L ')} Z`}
              fill="#94a3b820" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />

            {/* Transformed square */}
            <path
              d={`M ${transformed.map(([x, y]) => `${toScreen(x, y).x} ${toScreen(x, y).y}`).join(' L ')} Z`}
              fill="#d946ef30" stroke="#d946ef" strokeWidth="2" />

            {/* Rotation arc */}
            <path
              d={`M ${toScreen(1, 0).x} ${toScreen(1, 0).y} A ${scale} ${scale} 0 ${t > Math.PI ? 1 : 0} 0 ${toScreen(Math.cos(t), Math.sin(t)).x} ${toScreen(Math.cos(t), Math.sin(t)).y}`}
              fill="none" stroke="#d946ef" strokeWidth="2" strokeDasharray="3 2" />

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            <text x="260" y="280" fontSize="11" fill="#64748b">
              旋转 {(t * 180 / Math.PI).toFixed(0)}°
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>矩阵指数</strong>：通过特征分解 e^A = Q·diag(e^λ)·Q⁻¹ 计算。是微分方程 x' = Ax 的解。
      </div>
    </div>
  );
}
