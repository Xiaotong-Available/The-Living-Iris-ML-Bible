'use client';
import { useState } from 'react';

export default function SpectralDecompVizPlay() {
  const [lambda1, setLambda1] = useState(3);
  const [lambda2, setLambda2] = useState(1);
  const [angle, setAngle] = useState(30);

  // Spectral decomposition: A = QΛQ^T
  // Q is rotation by angle, Λ = diag(λ1, λ2)
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  // Q matrix
  const Q = [[cos, -sin], [sin, cos]];
  
  // A = Q * Λ * Q^T
  const A = [
    [lambda1 * cos * cos + lambda2 * sin * sin, (lambda1 - lambda2) * cos * sin],
    [(lambda1 - lambda2) * cos * sin, lambda1 * sin * sin + lambda2 * cos * cos]
  ];

  // Quadratic form value at unit circle
  const getQuadValue = (theta: number) => {
    const x = Math.cos(theta);
    const y = Math.sin(theta);
    return A[0][0] * x * x + 2 * A[0][1] * x * y + A[1][1] * y * y;
  };

  const scale = 40;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Generate transformed ellipse (unit circle under A)
  const generateEllipse = () => {
    const points: string[] = [];
    for (let t = 0; t <= 2 * Math.PI; t += 0.05) {
      const r = 1 / Math.sqrt(getQuadValue(t));
      const x = r * Math.cos(t);
      const y = r * Math.sin(t);
      const p = toScreen(x, y);
      points.push(`${p.x},${p.y}`);
    }
    return points.join(' ');
  };

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 谱分解可视化</h3>
        <p className="text-sm text-slate-500">A = QΛQᵀ — 特征分解的几何意义</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">特征值</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">λ₁ = {lambda1.toFixed(1)}</span>
                <input type="range" min="0.5" max="5" step="0.1" value={lambda1}
                  onChange={(e) => setLambda1(parseFloat(e.target.value))}
                  className="flex-1 accent-rose-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">λ₂ = {lambda2.toFixed(1)}</span>
                <input type="range" min="0.5" max="5" step="0.1" value={lambda2}
                  onChange={(e) => setLambda2(parseFloat(e.target.value))}
                  className="flex-1 accent-rose-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">主轴方向 θ = {angle}°</div>
            <input type="range" min="0" max="90" step="1" value={angle}
              onChange={(e) => setAngle(parseFloat(e.target.value))}
              className="w-full accent-rose-500" />
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">重建的矩阵 A</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-2 gap-2 text-center font-mono text-sm">
                  <div className="w-14 h-10 flex items-center justify-center bg-rose-100 rounded">
                    {A[0][0].toFixed(2)}
                  </div>
                  <div className="w-14 h-10 flex items-center justify-center bg-rose-50 rounded">
                    {A[0][1].toFixed(2)}
                  </div>
                  <div className="w-14 h-10 flex items-center justify-center bg-rose-50 rounded">
                    {A[1][0].toFixed(2)}
                  </div>
                  <div className="w-14 h-10 flex items-center justify-center bg-rose-100 rounded">
                    {A[1][1].toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">分解公式</div>
            <div className="flex items-center justify-center gap-2 text-xs font-mono">
              <div className="text-center">
                <div className="border px-2 py-1 rounded bg-rose-50">A</div>
              </div>
              <span>=</span>
              <div className="text-center">
                <div className="border px-2 py-1 rounded bg-blue-50">Q</div>
                <div className="text-xs text-blue-500">旋转</div>
              </div>
              <div className="text-center">
                <div className="border px-2 py-1 rounded bg-amber-50">Λ</div>
                <div className="text-xs text-amber-500">缩放</div>
              </div>
              <div className="text-center">
                <div className="border px-2 py-1 rounded bg-blue-50">Qᵀ</div>
                <div className="text-xs text-blue-500">旋转回</div>
              </div>
            </div>
          </div>

          <div className="bg-rose-100 rounded-lg p-3">
            <div className="text-sm font-medium text-rose-700">几何解释</div>
            <div className="text-xs text-rose-600 mt-1">
              二次型 xᵀAx = 1 定义椭圆，主轴方向是特征向量，轴长是 1/√λ
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridSV" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridSV)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit circle (reference) */}
            <circle cx={cx} cy={cy} r={scale}
              fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />

            {/* Transformed ellipse (xᵀAx = 1) */}
            <polygon points={generateEllipse()}
              fill="#f43f5e20" stroke="#f43f5e" strokeWidth="2" />

            {/* Eigenvector 1 (λ1 direction) */}
            <line x1={cx} y1={cy}
              x2={cx + cos * 100} y2={cy - sin * 100}
              stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowSV1)" />
            
            {/* Eigenvector 2 (λ2 direction) */}
            <line x1={cx} y1={cy}
              x2={cx - sin * 100} y2={cy - cos * 100}
              stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowSV2)" />

            <defs>
              <marker id="arrowSV1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
              </marker>
              <marker id="arrowSV2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
              </marker>
            </defs>

            {/* Semi-axis indicators */}
            <line x1={cx} y1={cy}
              x2={cx + cos * scale / Math.sqrt(lambda1)} y2={cy - sin * scale / Math.sqrt(lambda1)}
              stroke="#ef4444" strokeWidth="2" />
            <line x1={cx} y1={cy}
              x2={cx - sin * scale / Math.sqrt(lambda2)} y2={cy - cos * scale / Math.sqrt(lambda2)}
              stroke="#3b82f6" strokeWidth="2" />

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Labels */}
            <text x={cx + cos * 105} y={cy - sin * 105}
              fontSize="11" fill="#ef4444" fontWeight="600">v₁ (λ₁)</text>
            <text x={cx - sin * 105 - 30} y={cy - cos * 105}
              fontSize="11" fill="#3b82f6" fontWeight="600">v₂ (λ₂)</text>

            {/* Axis length labels */}
            <text x={cx + cos * scale / Math.sqrt(lambda1) / 2 + 10}
              y={cy - sin * scale / Math.sqrt(lambda1) / 2}
              fontSize="9" fill="#ef4444">1/√λ₁</text>
          </svg>
          <div className="flex justify-center gap-4 mt-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <span>椭圆 xᵀAx=1</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-1 bg-slate-400" style={{ borderStyle: 'dashed' }}></div>
              <span>单位圆</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>谱定理</strong>：对称矩阵可正交对角化 A = QΛQᵀ，特征向量是主轴方向，特征值是主曲率。
      </div>
    </div>
  );
}
