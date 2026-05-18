'use client';
import { useState } from 'react';

export default function PositiveDefiniteViz() {
  const [a, setA] = useState(4);
  const [b, setB] = useState(2);
  const [c, setC] = useState(5);

  // Symmetric matrix A = [[a, b], [b, c]]
  const matrix = [[a, b], [b, c]];
  
  // Check positive definite conditions
  const det = a * c - b * b;
  const trace = a + c;
  const eigenSum = trace;
  const eigenProd = det;
  
  // Eigenvalues: λ = (trace ± sqrt(trace² - 4*det)) / 2
  const discriminant = trace * trace - 4 * det;
  const lambda1 = discriminant >= 0 ? (trace + Math.sqrt(discriminant)) / 2 : NaN;
  const lambda2 = discriminant >= 0 ? (trace - Math.sqrt(discriminant)) / 2 : NaN;

  const isSymmetric = true; // By construction
  const isPositiveDef = a > 0 && det > 0;
  const allEigenPositive = lambda1 > 0 && lambda2 > 0;

  // Generate ellipse points for visualization
  const ellipsePoints: { x: number; y: number }[] = [];
  if (isPositiveDef) {
    for (let t = 0; t <= 2 * Math.PI; t += 0.1) {
      const x = Math.cos(t);
      const y = Math.sin(t);
      // x^T A x = 1 defines an ellipse
      const scale = 1 / Math.sqrt(a * x * x + 2 * b * x * y + c * y * y);
      ellipsePoints.push({ x: x * scale, y: y * scale });
    }
  }

  const svgScale = 80;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 正定矩阵探索器</h3>
        <p className="text-sm text-slate-500">调整对称矩阵元素，观察正定性判断</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">对称矩阵 A</div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500 w-16">a11 = {a}</span>
                <input type="range" min="0.1" max="10" step="0.1" value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="flex-1 accent-rose-500" />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500 w-16">a12 = {b}</span>
                <input type="range" min="-5" max="5" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="flex-1 accent-rose-500" />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500 w-16">a22 = {c}</span>
                <input type="range" min="0.1" max="10" step="0.1" value={c}
                  onChange={(e) => setC(parseFloat(e.target.value))}
                  className="flex-1 accent-rose-500" />
              </div>
            </div>
            <div className="mt-3 flex justify-center">
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-1">
                <div className="flex">
                  <div className="w-12 h-10 flex items-center justify-center bg-rose-50 rounded m-0.5 font-semibold">{a.toFixed(1)}</div>
                  <div className="w-12 h-10 flex items-center justify-center bg-rose-50 rounded m-0.5 font-semibold">{b.toFixed(1)}</div>
                </div>
                <div className="flex">
                  <div className="w-12 h-10 flex items-center justify-center bg-rose-50 rounded m-0.5 font-semibold">{b.toFixed(1)}</div>
                  <div className="w-12 h-10 flex items-center justify-center bg-rose-50 rounded m-0.5 font-semibold">{c.toFixed(1)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Conditions check */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">正定判断条件</div>
            <div className="space-y-2 text-xs">
              <div className={`flex items-center gap-2 p-2 rounded ${isSymmetric ? 'bg-emerald-50' : 'bg-red-50'}`}>
                <span>{isSymmetric ? '✓' : '✗'}</span>
                <span>对称：A = AT</span>
              </div>
              <div className={`flex items-center gap-2 p-2 rounded ${a > 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                <span>{a > 0 ? '✓' : '✗'}</span>
                <span>首主子式 a11 = {a.toFixed(2)} {'>'} 0</span>
              </div>
              <div className={`flex items-center gap-2 p-2 rounded ${det > 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                <span>{det > 0 ? '✓' : '✗'}</span>
                <span>det(A) = {det.toFixed(2)} {'>'} 0</span>
              </div>
              <div className={`flex items-center gap-2 p-2 rounded ${allEigenPositive ? 'bg-emerald-50' : 'bg-red-50'}`}>
                <span>{allEigenPositive ? '✓' : '✗'}</span>
                <span>特征值 λ1={lambda1.toFixed(2)}, λ2={lambda2.toFixed(2)} {'>'} 0</span>
              </div>
            </div>
          </div>

          {/* Result */}
          <div className={`rounded-lg p-4 text-center ${isPositiveDef ? 'bg-emerald-100' : 'bg-red-100'}`}>
            <div className={`text-xl font-bold ${isPositiveDef ? 'text-emerald-700' : 'text-red-700'}`}>
              {isPositiveDef ? '✓ 正定矩阵' : '✗ 非正定'}
            </div>
            <div className={`text-sm mt-1 ${isPositiveDef ? 'text-emerald-600' : 'text-red-600'}`}>
              {isPositiveDef ? '可以进行 Cholesky 分解' : '无法进行 Cholesky 分解'}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-center text-slate-500 mb-2">
            xTAx = 1 定义的曲线
          </div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridPD" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridPD)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {isPositiveDef && ellipsePoints.length > 1 && (
              <path
                d={`M ${ellipsePoints.map(p => `${cx + p.x * svgScale} ${cy - p.y * svgScale}`).join(' L ')} Z`}
                fill="#f43f5e20"
                stroke="#f43f5e"
                strokeWidth="2"
              />
            )}

            {!isPositiveDef && (
              <text x={cx} y={cy} fontSize="14" fill="#dc2626" textAnchor="middle">
                非正定：无闭合椭圆
              </text>
            )}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            正定矩阵对应椭圆，半正定对应退化椭圆
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>正定矩阵</strong>：对任意非零向量 x，都有 xTAx 大于 0。
        等价条件：所有特征值为正、所有主子式为正、存在 Cholesky 分解。
      </div>
    </div>
  );
}
