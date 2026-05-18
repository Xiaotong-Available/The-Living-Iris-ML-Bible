'use client';
import { useState } from 'react';

export default function MatrixPowerPlay() {
  const [power, setPower] = useState(2);

  // Matrix A with known eigendecomposition
  // A = Q * Λ * Q^T, so A^k = Q * Λ^k * Q^T
  const lambda1 = 2, lambda2 = 0.5;
  const q1 = { x: 0.707, y: 0.707 };
  const q2 = { x: -0.707, y: 0.707 };

  // Original matrix A
  const A = [
    [lambda1 * q1.x * q1.x + lambda2 * q2.x * q2.x, lambda1 * q1.x * q1.y + lambda2 * q2.x * q2.y],
    [lambda1 * q1.y * q1.x + lambda2 * q2.y * q2.x, lambda1 * q1.y * q1.y + lambda2 * q2.y * q2.y]
  ];

  // A^k = Q * Λ^k * Q^T
  const lambda1k = Math.pow(lambda1, power);
  const lambda2k = Math.pow(lambda2, power);

  const Ak = [
    [lambda1k * q1.x * q1.x + lambda2k * q2.x * q2.x, lambda1k * q1.x * q1.y + lambda2k * q2.x * q2.y],
    [lambda1k * q1.y * q1.x + lambda2k * q2.y * q2.x, lambda1k * q1.y * q1.y + lambda2k * q2.y * q2.y]
  ];

  const cellSize = 55;

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j}
                className="flex items-center justify-center text-xs font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {Math.abs(val) < 1000 ? val.toFixed(2) : val.toExponential(1)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  // Unit circle transformation
  const circlePoints: { x: number; y: number }[] = [];
  const transformedPoints: { x: number; y: number }[] = [];
  for (let t = 0; t <= 2 * Math.PI + 0.1; t += 0.15) {
    const x = Math.cos(t), y = Math.sin(t);
    circlePoints.push({ x, y });
    transformedPoints.push({
      x: Ak[0][0] * x + Ak[0][1] * y,
      y: Ak[1][0] * x + Ak[1][1] * y
    });
  }

  const maxVal = Math.max(...transformedPoints.map(p => Math.max(Math.abs(p.x), Math.abs(p.y))));
  const scale = Math.min(60, 120 / Math.max(maxVal, 1));
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵幂运算</h3>
        <p className="text-sm text-slate-500">A^k = Q · Λ^k · Q^T，特征值的幂决定矩阵的幂</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">幂次 k = {power}</div>
            <input type="range" min="0" max="10" value={power}
              onChange={(e) => setPower(parseInt(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-amber-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>A^0 = I</span>
              <span>A^5</span>
              <span>A^10</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex flex-wrap justify-center items-center gap-2">
              {renderMatrix(A, 'A', '#fef3c7')}
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">{power}</div>
                <div className="text-xs text-slate-500">幂次</div>
              </div>
              {renderMatrix(Ak, `A^${power}`, '#fde68a')}
            </div>
          </div>

          {/* Eigenvalue powers */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特征值的幂</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-rose-50 rounded-lg p-3">
                <div className="text-xs text-rose-600">λ1^{power} = {lambda1}^{power}</div>
                <div className="text-xl font-bold text-rose-700">{lambda1k.toFixed(2)}</div>
                <div className="text-xs text-rose-500">{lambda1 > 1 ? '↑ 增长' : '→ 保持'}</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-xs text-blue-600">λ2^{power} = {lambda2}^{power}</div>
                <div className="text-xl font-bold text-blue-700">{lambda2k.toFixed(4)}</div>
                <div className="text-xs text-blue-500">{lambda2 < 1 ? '↓ 衰减' : '→ 保持'}</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-700 mb-1">关键观察</div>
            <div className="text-xs text-amber-600">
              {lambda1 > 1 ? `λ1 = ${lambda1} > 1：该方向指数增长` : ''}
              {lambda2 < 1 ? `，λ2 = ${lambda2} < 1：该方向指数衰减` : ''}
              <br />主特征值决定长期行为！
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridMP" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridMP)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />

            {/* Transformed ellipse */}
            <path
              d={`M ${transformedPoints.map(p => `${toScreen(p.x, p.y).x} ${toScreen(p.x, p.y).y}`).join(' L ')}`}
              fill="#f59e0b20"
              stroke="#f59e0b"
              strokeWidth="2"
            />

            {/* Eigenvector directions */}
            <line x1={toScreen(-q1.x * 3, -q1.y * 3).x} y1={toScreen(-q1.x * 3, -q1.y * 3).y}
              x2={toScreen(q1.x * 3, q1.y * 3).x} y2={toScreen(q1.x * 3, q1.y * 3).y}
              stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" opacity="0.5" />
            <line x1={toScreen(-q2.x * 3, -q2.y * 3).x} y1={toScreen(-q2.x * 3, -q2.y * 3).y}
              x2={toScreen(q2.x * 3, q2.y * 3).x} y2={toScreen(q2.x * 3, q2.y * 3).y}
              stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 3" opacity="0.5" />

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            <text x="20" y="25" fontSize="11" fill="#64748b">
              A^{power} 变换后的单位圆
            </text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            k 增大时，主方向(红)拉伸，次方向(蓝)压缩
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>矩阵幂的意义</strong>：A^k 的行为由特征值决定。
        |λ| 大于 1 的方向指数增长，|λ| 小于 1 的方向指数衰减，|λ| = 1 保持不变。
      </div>
    </div>
  );
}
