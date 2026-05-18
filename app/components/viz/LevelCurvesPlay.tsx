'use client';
import { useState } from 'react';

export default function LevelCurvesPlay() {
  const [lambda1, setLambda1] = useState(2);
  const [lambda2, setLambda2] = useState(1);

  // z = λ₁x² + λ₂y² (diagonal form after rotation)
  // Level curve: λ₁x² + λ₂y² = c

  const getLevelCurveType = () => {
    if (lambda1 > 0.01 && lambda2 > 0.01) return { type: '椭圆', color: '#10b981' };
    if (lambda1 < -0.01 && lambda2 < -0.01) return { type: '椭圆', color: '#ef4444' };
    if (lambda1 * lambda2 < -0.01) return { type: '双曲线', color: '#f59e0b' };
    if (Math.abs(lambda1) < 0.01 || Math.abs(lambda2) < 0.01) return { type: '平行线', color: '#3b82f6' };
    return { type: '点', color: '#64748b' };
  };

  const { type, color } = getLevelCurveType();

  const scale = 40;
  const cx = 150, cy = 150;

  // Aspect ratio for ellipse
  const ratio = lambda1 !== 0 && lambda2 !== 0 ? Math.sqrt(Math.abs(lambda2 / lambda1)) : 1;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 等高线形状</h3>
        <p className="text-sm text-slate-500">λ₁x² + λ₂y² = c 的几何形态</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">特征值调节</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>λ₁ = {lambda1.toFixed(1)}</span>
                  <span className={lambda1 > 0 ? 'text-emerald-600' : lambda1 < 0 ? 'text-rose-600' : 'text-slate-400'}>
                    {lambda1 > 0 ? '正' : lambda1 < 0 ? '负' : '零'}
                  </span>
                </div>
                <input type="range" min="-3" max="3" step="0.1" value={lambda1}
                  onChange={(e) => setLambda1(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>λ₂ = {lambda2.toFixed(1)}</span>
                  <span className={lambda2 > 0 ? 'text-emerald-600' : lambda2 < 0 ? 'text-rose-600' : 'text-slate-400'}>
                    {lambda2 > 0 ? '正' : lambda2 < 0 ? '负' : '零'}
                  </span>
                </div>
                <input type="range" min="-3" max="3" step="0.1" value={lambda2}
                  onChange={(e) => setLambda2(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500" />
              </div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: color + '20', borderLeft: `4px solid ${color}` }}>
            <div className="text-lg font-bold" style={{ color }}>等高线: {type}</div>
            <div className="text-sm text-slate-600 mt-1">
              {type === '椭圆' && (lambda1 > 0 ? '正定：同心椭圆，中心是极小' : '负定：同心椭圆，中心是极大')}
              {type === '双曲线' && '不定：双曲线族，中心是鞍点'}
              {type === '平行线' && '半定：平行线族，极值不唯一'}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">等高线方程</div>
            <div className="font-mono text-center text-lg" style={{ color }}>
              {lambda1.toFixed(1)}x² + {lambda2.toFixed(1)}y² = c
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">形状规则</div>
            <div className="space-y-1 text-xs">
              <div className={`p-2 rounded ${lambda1 > 0 && lambda2 > 0 ? 'bg-emerald-100' : 'bg-slate-50'}`}>
                <span className="font-bold">λ₁, λ₂ {'>'} 0</span> → 椭圆（正定）
              </div>
              <div className={`p-2 rounded ${lambda1 < 0 && lambda2 < 0 ? 'bg-rose-100' : 'bg-slate-50'}`}>
                <span className="font-bold">λ₁, λ₂ {'<'} 0</span> → 椭圆（负定）
              </div>
              <div className={`p-2 rounded ${lambda1 * lambda2 < 0 ? 'bg-amber-100' : 'bg-slate-50'}`}>
                <span className="font-bold">λ₁ · λ₂ {'<'} 0</span> → 双曲线
              </div>
              <div className={`p-2 rounded ${Math.abs(lambda1) < 0.1 || Math.abs(lambda2) < 0.1 ? 'bg-blue-100' : 'bg-slate-50'}`}>
                <span className="font-bold">λ = 0</span> → 平行线/退化
              </div>
            </div>
          </div>

          {type === '椭圆' && Math.abs(lambda1) > 0.01 && Math.abs(lambda2) > 0.01 && (
            <div className="bg-cyan-50 rounded-lg p-3">
              <div className="text-sm font-medium text-cyan-700">长短轴比</div>
              <div className="text-xs text-cyan-600 mt-1">
                a/b = √(λ₂/λ₁) = {Math.sqrt(Math.abs(lambda2 / lambda1)).toFixed(2)}
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridLC" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridLC)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Draw level curves based on type */}
            {lambda1 > 0.01 && lambda2 > 0.01 && (
              [0.5, 1, 2, 3].map((level, i) => {
                const rx = Math.sqrt(level / lambda1) * scale;
                const ry = Math.sqrt(level / lambda2) * scale;
                return (
                  <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
                    fill="none" stroke={color} strokeWidth="2" opacity={0.3 + i * 0.2} />
                );
              })
            )}

            {lambda1 < -0.01 && lambda2 < -0.01 && (
              [0.5, 1, 2, 3].map((level, i) => {
                const rx = Math.sqrt(level / Math.abs(lambda1)) * scale;
                const ry = Math.sqrt(level / Math.abs(lambda2)) * scale;
                return (
                  <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
                    fill="none" stroke={color} strokeWidth="2" opacity={0.3 + i * 0.2} />
                );
              })
            )}

            {lambda1 * lambda2 < -0.01 && (
              <>
                {/* Asymptotes */}
                <line x1={cx - 100} y1={cy - 100 * ratio} x2={cx + 100} y2={cy + 100 * ratio}
                  stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
                <line x1={cx - 100} y1={cy + 100 * ratio} x2={cx + 100} y2={cy - 100 * ratio}
                  stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
                {/* Hyperbola branches */}
                <path d={`M ${cx + 25} ${cy - 100} Q ${cx + 20} ${cy} ${cx + 25} ${cy + 100}`}
                  fill="none" stroke={color} strokeWidth="2" />
                <path d={`M ${cx - 25} ${cy - 100} Q ${cx - 20} ${cy} ${cx - 25} ${cy + 100}`}
                  fill="none" stroke={color} strokeWidth="2" />
              </>
            )}

            {(Math.abs(lambda1) < 0.1 && Math.abs(lambda2) > 0.1) && (
              [-2, -1, 0, 1, 2].map((k, i) => (
                <line key={i} x1={cx + k * 30} y1={cy - 120} x2={cx + k * 30} y2={cy + 120}
                  stroke={color} strokeWidth="2" opacity={i === 2 ? 1 : 0.5} />
              ))
            )}

            {(Math.abs(lambda2) < 0.1 && Math.abs(lambda1) > 0.1) && (
              [-2, -1, 0, 1, 2].map((k, i) => (
                <line key={i} x1={cx - 120} y1={cy + k * 30} x2={cx + 120} y2={cy + k * 30}
                  stroke={color} strokeWidth="2" opacity={i === 2 ? 1 : 0.5} />
              ))
            )}

            {/* Critical point */}
            <circle cx={cx} cy={cy} r="6" fill={color} stroke="white" strokeWidth="2" />

            <text x="270" y={cy - 5} fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">y</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            等高线形状 = 二次曲线类型
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>关键洞察</strong>：二次函数的等高线就是圆锥曲线！特征值决定是椭圆（正定）、双曲线（不定）还是平行线（退化）。
      </div>
    </div>
  );
}
