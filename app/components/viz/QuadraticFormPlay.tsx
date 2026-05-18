'use client';
import { useState } from 'react';

export default function QuadraticFormPlay() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const [c, setC] = useState(2);

  // Quadratic form: Q(x,y) = ax² + 2bxy + cy² = [x,y] * [[a,b],[b,c]] * [x,y]^T
  // Matrix form
  const matrix = [[a, b], [b, c]];

  // Eigenvalues: λ = (a+c ± sqrt((a-c)² + 4b²)) / 2
  const trace = a + c;
  const det = a * c - b * b;
  const disc = Math.sqrt(Math.max(0, (a - c) ** 2 + 4 * b * b));
  const lambda1 = (trace + disc) / 2;
  const lambda2 = (trace - disc) / 2;

  // Classification based on eigenvalues
  let formType = '';
  let formColor = '';
  if (lambda1 > 0.01 && lambda2 > 0.01) {
    formType = '正定 (Positive Definite)';
    formColor = '#10b981';
  } else if (lambda1 < -0.01 && lambda2 < -0.01) {
    formType = '负定 (Negative Definite)';
    formColor = '#ef4444';
  } else if (lambda1 > 0.01 && lambda2 < -0.01 || lambda1 < -0.01 && lambda2 > 0.01) {
    formType = '不定 (Indefinite)';
    formColor = '#f59e0b';
  } else {
    formType = '半定 (Semi-definite)';
    formColor = '#6366f1';
  }

  const scale = 60;
  const cx = 150, cy = 150;

  // Generate level curves
  const generateLevelCurve = (level: number, points: number = 100) => {
    const result: { x: number; y: number }[] = [];
    for (let i = 0; i < points; i++) {
      const theta = (i / points) * 2 * Math.PI;
      // For Q(x,y) = level, parametric solution depends on form
      // Approximate by checking grid points
      const r = Math.sqrt(Math.abs(level) / Math.max(0.1, Math.abs(lambda1)));
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      const q = a * x * x + 2 * b * x * y + c * y * y;
      if (Math.abs(q - level) < 0.3) {
        result.push({ x, y });
      }
    }
    return result;
  };

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Eigenvector direction (for principal axes)
  const angle = b !== 0 ? Math.atan2(lambda1 - a, b) : (a > c ? 0 : Math.PI / 2);

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 二次型可视化</h3>
        <p className="text-sm text-slate-500">Q(x,y) = ax² + 2bxy + cy² = xᵀAx</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">二次型参数</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">a = {a}</span>
                <input type="range" min="-3" max="3" step="0.1" value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="flex-1 accent-amber-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">b = {b}</span>
                <input type="range" min="-3" max="3" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="flex-1 accent-amber-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">c = {c}</span>
                <input type="range" min="-3" max="3" step="0.1" value={c}
                  onChange={(e) => setC(parseFloat(e.target.value))}
                  className="flex-1 accent-amber-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵形式</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2 py-1">
                <div className="grid grid-cols-2 gap-2 text-center font-mono">
                  <div className="w-12 h-8 flex items-center justify-center bg-amber-100 rounded">{a}</div>
                  <div className="w-12 h-8 flex items-center justify-center bg-amber-50 rounded">{b}</div>
                  <div className="w-12 h-8 flex items-center justify-center bg-amber-50 rounded">{b}</div>
                  <div className="w-12 h-8 flex items-center justify-center bg-amber-100 rounded">{c}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">特征值 λ₁</div>
              <div className={`text-lg font-bold ${lambda1 > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {lambda1.toFixed(2)}
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">特征值 λ₂</div>
              <div className={`text-lg font-bold ${lambda2 > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {lambda2.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: formColor + '20', borderLeft: `4px solid ${formColor}` }}>
            <div className="text-sm font-bold" style={{ color: formColor }}>{formType}</div>
            <div className="text-xs text-slate-600 mt-1">
              {formType.includes('正定') && '∀x≠0, Q(x) > 0，等值线是椭圆'}
              {formType.includes('负定') && '∀x≠0, Q(x) < 0，等值线是椭圆（负值）'}
              {formType.includes('不定') && 'Q(x) 可正可负，等值线是双曲线'}
              {formType.includes('半定') && '存在 x≠0 使 Q(x)=0，退化情况'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridQF" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridQF)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Level curves (ellipse for positive definite) */}
            {lambda1 * lambda2 > 0.01 && [1, 2, 3].map(level => {
              const rx = Math.sqrt(level / Math.abs(lambda1)) * scale;
              const ry = Math.sqrt(level / Math.abs(lambda2)) * scale;
              return (
                <ellipse key={level} cx={cx} cy={cy} rx={rx} ry={ry}
                  fill="none" stroke={formColor} strokeWidth="1.5" opacity={0.3 + level * 0.2}
                  transform={`rotate(${-angle * 180 / Math.PI} ${cx} ${cy})`} />
              );
            })}

            {/* Hyperbola for indefinite */}
            {lambda1 * lambda2 < -0.01 && (
              <>
                {/* Draw asymptotes */}
                <line x1={toScreen(-2, -2 * Math.sqrt(Math.abs(lambda1/lambda2))).x}
                  y1={toScreen(-2, -2 * Math.sqrt(Math.abs(lambda1/lambda2))).y}
                  x2={toScreen(2, 2 * Math.sqrt(Math.abs(lambda1/lambda2))).x}
                  y2={toScreen(2, 2 * Math.sqrt(Math.abs(lambda1/lambda2))).y}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2"
                  transform={`rotate(${-angle * 180 / Math.PI} ${cx} ${cy})`} />
                <line x1={toScreen(-2, 2 * Math.sqrt(Math.abs(lambda1/lambda2))).x}
                  y1={toScreen(-2, 2 * Math.sqrt(Math.abs(lambda1/lambda2))).y}
                  x2={toScreen(2, -2 * Math.sqrt(Math.abs(lambda1/lambda2))).x}
                  y2={toScreen(2, -2 * Math.sqrt(Math.abs(lambda1/lambda2))).y}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2"
                  transform={`rotate(${-angle * 180 / Math.PI} ${cx} ${cy})`} />
              </>
            )}

            {/* Principal axes */}
            <line x1={cx} y1={cy}
              x2={cx + Math.cos(angle) * 80} y2={cy - Math.sin(angle) * 80}
              stroke="#ef4444" strokeWidth="2" opacity="0.7" />
            <line x1={cx} y1={cy}
              x2={cx + Math.cos(angle + Math.PI/2) * 80} y2={cy - Math.sin(angle + Math.PI/2) * 80}
              stroke="#3b82f6" strokeWidth="2" opacity="0.7" />

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Labels */}
            <text x={cx + Math.cos(angle) * 85} y={cy - Math.sin(angle) * 85}
              fontSize="10" fill="#ef4444">v₁</text>
            <text x={cx + Math.cos(angle + Math.PI/2) * 85} y={cy - Math.sin(angle + Math.PI/2) * 85}
              fontSize="10" fill="#3b82f6">v₂</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            主轴方向 = 特征向量方向
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>二次型与特征值</strong>：特征值全正=正定（碗状），全负=负定，异号=不定（马鞍），含零=退化。
      </div>
    </div>
  );
}
