'use client';
import { useState } from 'react';

export default function ConicMatrixPlay() {
  const [lambda1, setLambda1] = useState(2);
  const [lambda2, setLambda2] = useState(1);

  // Matrix representation: x^T A x = 1
  // A has eigenvalues lambda1 and lambda2
  // Shape determined by signs and magnitudes

  let conicType = '';
  let conicColor = '';
  
  if (lambda1 > 0.01 && lambda2 > 0.01) {
    conicType = '椭圆';
    conicColor = '#10b981';
  } else if (lambda1 < -0.01 && lambda2 < -0.01) {
    conicType = '虚椭圆（无实点）';
    conicColor = '#94a3b8';
  } else if ((lambda1 > 0.01 && lambda2 < -0.01) || (lambda1 < -0.01 && lambda2 > 0.01)) {
    conicType = '双曲线';
    conicColor = '#ef4444';
  } else {
    conicType = '退化情况';
    conicColor = '#f59e0b';
  }

  // Semi-axes lengths (if ellipse)
  const a = lambda1 > 0 ? 1 / Math.sqrt(lambda1) : 0;
  const b = lambda2 > 0 ? 1 / Math.sqrt(lambda2) : 0;

  // Eccentricity (for ellipse)
  const eccentricity = a > b && a > 0 ? Math.sqrt(1 - (b * b) / (a * a)) : 
                       b > a && b > 0 ? Math.sqrt(1 - (a * a) / (b * b)) : 0;

  const scale = 80;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵特征值与圆锥曲线</h3>
        <p className="text-sm text-slate-500">xᵀAx = 1，特征值决定形状</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵特征值</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">λ₁ = {lambda1.toFixed(1)}</span>
                  <span className={lambda1 > 0 ? 'text-emerald-600' : lambda1 < 0 ? 'text-rose-600' : 'text-slate-400'}>
                    {lambda1 > 0 ? '正' : lambda1 < 0 ? '负' : '零'}
                  </span>
                </div>
                <input type="range" min="-2" max="3" step="0.1" value={lambda1}
                  onChange={(e) => setLambda1(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">λ₂ = {lambda2.toFixed(1)}</span>
                  <span className={lambda2 > 0 ? 'text-emerald-600' : lambda2 < 0 ? 'text-rose-600' : 'text-slate-400'}>
                    {lambda2 > 0 ? '正' : lambda2 < 0 ? '负' : '零'}
                  </span>
                </div>
                <input type="range" min="-2" max="3" step="0.1" value={lambda2}
                  onChange={(e) => setLambda2(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">对角矩阵 Λ</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2 py-1">
                <div className="grid grid-cols-2 gap-2 text-center font-mono text-sm">
                  <div className={`w-14 h-10 flex items-center justify-center rounded ${lambda1 > 0 ? 'bg-emerald-100' : lambda1 < 0 ? 'bg-rose-100' : 'bg-slate-100'}`}>
                    {lambda1.toFixed(1)}
                  </div>
                  <div className="w-14 h-10 flex items-center justify-center bg-slate-50 rounded">0</div>
                  <div className="w-14 h-10 flex items-center justify-center bg-slate-50 rounded">0</div>
                  <div className={`w-14 h-10 flex items-center justify-center rounded ${lambda2 > 0 ? 'bg-emerald-100' : lambda2 < 0 ? 'bg-rose-100' : 'bg-slate-100'}`}>
                    {lambda2.toFixed(1)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: conicColor + '20', borderLeft: `4px solid ${conicColor}` }}>
            <div className="text-lg font-bold" style={{ color: conicColor }}>{conicType}</div>
            <div className="text-xs text-slate-600 mt-1">
              {conicType === '椭圆' && `半轴: a=${a.toFixed(2)}, b=${b.toFixed(2)}`}
              {conicType === '双曲线' && '两个特征值异号'}
              {conicType.includes('虚') && '两个特征值均为负，无实数解'}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-lg p-2 shadow-sm text-center">
              <div className="text-xs text-slate-500">det(A)</div>
              <div className="font-bold text-slate-700">{(lambda1 * lambda2).toFixed(2)}</div>
            </div>
            <div className="bg-white rounded-lg p-2 shadow-sm text-center">
              <div className="text-xs text-slate-500">tr(A)</div>
              <div className="font-bold text-slate-700">{(lambda1 + lambda2).toFixed(2)}</div>
            </div>
            <div className="bg-white rounded-lg p-2 shadow-sm text-center">
              <div className="text-xs text-slate-500">离心率</div>
              <div className="font-bold text-slate-700">{eccentricity.toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特征值与形状规则</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                λ₁, λ₂ 同正 → 椭圆
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                λ₁, λ₂ 异号 → 双曲线
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                含零 → 抛物线/退化
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                λ₁ = λ₂ {'>'} 0 → 圆
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCM" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCM)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Draw conic based on eigenvalues */}
            {lambda1 > 0.01 && lambda2 > 0.01 && (
              <ellipse cx={cx} cy={cy}
                rx={a * scale} ry={b * scale}
                fill={conicColor + '30'} stroke={conicColor} strokeWidth="3" />
            )}

            {((lambda1 > 0.01 && lambda2 < -0.01) || (lambda1 < -0.01 && lambda2 > 0.01)) && (
              <>
                {/* Hyperbola branches */}
                <path d={`M ${cx + 30} ${cy - 100} Q ${cx + 25} ${cy} ${cx + 30} ${cy + 100}`}
                  fill="none" stroke={conicColor} strokeWidth="3" />
                <path d={`M ${cx - 30} ${cy - 100} Q ${cx - 25} ${cy} ${cx - 30} ${cy + 100}`}
                  fill="none" stroke={conicColor} strokeWidth="3" />
                {/* Asymptotes */}
                <line x1={cx - 100} y1={cy - 100} x2={cx + 100} y2={cy + 100}
                  stroke={conicColor} strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />
                <line x1={cx - 100} y1={cy + 100} x2={cx + 100} y2={cy - 100}
                  stroke={conicColor} strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />
              </>
            )}

            {/* Show axes with eigenvalue labels */}
            {lambda1 > 0.01 && lambda2 > 0.01 && (
              <>
                <line x1={cx} y1={cy} x2={cx + a * scale} y2={cy}
                  stroke="#ef4444" strokeWidth="2" />
                <line x1={cx} y1={cy} x2={cx} y2={cy - b * scale}
                  stroke="#3b82f6" strokeWidth="2" />
                <text x={cx + a * scale + 5} y={cy + 15} fontSize="10" fill="#ef4444">1/√λ₁</text>
                <text x={cx + 5} y={cy - b * scale - 5} fontSize="10" fill="#3b82f6">1/√λ₂</text>
              </>
            )}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            半轴长度 = 1/√λ
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心关系</strong>：二次型 xᵀAx = 1 的几何形状完全由 A 的特征值决定。正定→椭圆，不定→双曲线。
      </div>
    </div>
  );
}
