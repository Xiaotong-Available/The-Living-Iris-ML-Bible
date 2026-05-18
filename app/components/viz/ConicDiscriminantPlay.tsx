'use client';
import { useState } from 'react';

export default function ConicDiscriminantPlay() {
  const [A, setA] = useState(1);
  const [B, setB] = useState(0);
  const [C, setC] = useState(1);

  // Discriminant Δ = B² - 4AC
  const discriminant = B * B - 4 * A * C;

  // Conic type
  let conicType = '';
  let conicDesc = '';
  let conicColor = '';
  let conicIcon = '';

  if (Math.abs(discriminant) < 0.05) {
    conicType = '抛物线';
    conicDesc = 'Δ = 0，只有一个方向无穷延伸';
    conicColor = '#f59e0b';
    conicIcon = '⌒';
  } else if (discriminant < 0) {
    conicType = A === C && B === 0 ? '圆' : '椭圆';
    conicDesc = 'Δ < 0，封闭曲线';
    conicColor = '#10b981';
    conicIcon = '◯';
  } else {
    conicType = '双曲线';
    conicDesc = 'Δ > 0，两支开放曲线';
    conicColor = '#ef4444';
    conicIcon = '⌓';
  }

  // Presets
  const presets = [
    { name: '圆', A: 1, B: 0, C: 1 },
    { name: '椭圆', A: 2, B: 0, C: 1 },
    { name: '抛物线', A: 1, B: 2, C: 1 },
    { name: '双曲线', A: 1, B: 0, C: -1 },
  ];

  const scale = 50;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 判别式与圆锥曲线类型</h3>
        <p className="text-sm text-slate-500">Δ = B² - 4AC 决定曲线形状</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">快速选择</div>
            <div className="grid grid-cols-4 gap-2">
              {presets.map((p, i) => (
                <button key={i} onClick={() => { setA(p.A); setB(p.B); setC(p.C); }}
                  className="py-2 text-xs bg-slate-100 rounded-lg hover:bg-slate-200 transition">
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">方程参数</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">A = {A}</span>
                <input type="range" min="-2" max="3" step="0.1" value={A}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="flex-1 accent-cyan-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">B = {B}</span>
                <input type="range" min="-3" max="3" step="0.1" value={B}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="flex-1 accent-cyan-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">C = {C}</span>
                <input type="range" min="-2" max="3" step="0.1" value={C}
                  onChange={(e) => setC(parseFloat(e.target.value))}
                  className="flex-1 accent-cyan-500" />
              </div>
            </div>
            <div className="mt-3 text-center font-mono text-sm">
              {A}x² + {B}xy + {C}y² = 1
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-700 to-slate-800 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm opacity-80">判别式 Δ = B² - 4AC</div>
                <div className="text-3xl font-bold">{discriminant.toFixed(2)}</div>
              </div>
              <div className="text-4xl" style={{ color: conicColor }}>{conicIcon}</div>
            </div>
            <div className="text-xs opacity-70 mt-2">
              = {B}² - 4×{A}×{C} = {B*B} - {4*A*C}
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: conicColor + '20', borderLeft: `4px solid ${conicColor}` }}>
            <div className="text-lg font-bold" style={{ color: conicColor }}>{conicType}</div>
            <div className="text-sm text-slate-600 mt-1">{conicDesc}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">分类规则</div>
            <div className="space-y-2 text-xs">
              <div className={`p-2 rounded flex items-center gap-2 ${discriminant < -0.05 ? 'bg-emerald-100 ring-2 ring-emerald-400' : 'bg-slate-50'}`}>
                <span className="text-emerald-600">◯</span>
                <span>Δ {'<'} 0 → 椭圆/圆</span>
              </div>
              <div className={`p-2 rounded flex items-center gap-2 ${Math.abs(discriminant) < 0.05 ? 'bg-amber-100 ring-2 ring-amber-400' : 'bg-slate-50'}`}>
                <span className="text-amber-600">⌒</span>
                <span>Δ = 0 → 抛物线</span>
              </div>
              <div className={`p-2 rounded flex items-center gap-2 ${discriminant > 0.05 ? 'bg-rose-100 ring-2 ring-rose-400' : 'bg-slate-50'}`}>
                <span className="text-rose-600">⌓</span>
                <span>Δ {'>'} 0 → 双曲线</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCD" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCD)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Draw conic based on type */}
            {discriminant < -0.05 && A > 0 && C > 0 && (
              // Ellipse
              <ellipse cx={cx} cy={cy}
                rx={scale / Math.sqrt(A)} ry={scale / Math.sqrt(C)}
                fill={conicColor + '20'} stroke={conicColor} strokeWidth="3"
                transform={B !== 0 ? `rotate(${-Math.atan2(B, A-C) * 90 / Math.PI} ${cx} ${cy})` : ''} />
            )}

            {discriminant > 0.05 && (
              // Hyperbola (approximate with curves)
              <>
                <path d={`M ${cx + 30} ${cy - 80} Q ${cx + 20} ${cy} ${cx + 30} ${cy + 80}`}
                  fill="none" stroke={conicColor} strokeWidth="3" />
                <path d={`M ${cx - 30} ${cy - 80} Q ${cx - 20} ${cy} ${cx - 30} ${cy + 80}`}
                  fill="none" stroke={conicColor} strokeWidth="3" />
                {/* Asymptotes */}
                <line x1={cx - 100} y1={cy + 100} x2={cx + 100} y2={cy - 100}
                  stroke={conicColor} strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />
                <line x1={cx - 100} y1={cy - 100} x2={cx + 100} y2={cy + 100}
                  stroke={conicColor} strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />
              </>
            )}

            {Math.abs(discriminant) < 0.05 && (
              // Parabola (approximate)
              <path d={`M ${cx - 80} ${cy + 80} Q ${cx} ${cy - 40} ${cx + 80} ${cy + 80}`}
                fill="none" stroke={conicColor} strokeWidth="3" />
            )}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Type label */}
            <text x={cx} y="280" fontSize="14" fill={conicColor} textAnchor="middle" fontWeight="600">
              {conicType}
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何意义</strong>：判别式决定圆锥曲线与渐近锥的关系——椭圆不相交，抛物线相切，双曲线相交。
      </div>
    </div>
  );
}
