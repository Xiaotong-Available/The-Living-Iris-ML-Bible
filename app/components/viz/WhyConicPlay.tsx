'use client';
import { useState, useMemo } from 'react';

type ConicType = 'ellipse' | 'parabola' | 'hyperbola' | 'circle';

export default function WhyConicPlay() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(0);
  const [c, setC] = useState(1);

  // Discriminant: B² - 4AC for Ax² + Bxy + Cy²
  // Here we use a, b, c where: ax² + bxy + cy² = 1
  // Matrix form: [a, b/2; b/2, c]
  const discriminant = b * b - 4 * a * c;
  
  // Eigenvalues of the matrix
  const trace = a + c;
  const det = a * c - (b / 2) * (b / 2);
  const sqrtTerm = Math.sqrt(Math.max(0, trace * trace / 4 - det));
  const lambda1 = trace / 2 + sqrtTerm;
  const lambda2 = trace / 2 - sqrtTerm;

  // Determine conic type
  const conicType: ConicType = useMemo(() => {
    if (Math.abs(discriminant) < 0.01) return 'parabola';
    if (discriminant < 0) {
      if (Math.abs(a - c) < 0.01 && Math.abs(b) < 0.01) return 'circle';
      return 'ellipse';
    }
    return 'hyperbola';
  }, [discriminant, a, b, c]);

  const conicNames: Record<ConicType, { name: string; emoji: string; color: string }> = {
    ellipse: { name: '椭圆', emoji: '⭕', color: '#3b82f6' },
    circle: { name: '圆', emoji: '🔵', color: '#8b5cf6' },
    parabola: { name: '抛物线', emoji: '🌙', color: '#f59e0b' },
    hyperbola: { name: '双曲线', emoji: '♾️', color: '#ef4444' }
  };

  const current = conicNames[conicType];
  const scale = 30;
  const cx = 150, cy = 150;

  // Generate curve points
  const curvePoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    
    if (conicType === 'ellipse' || conicType === 'circle') {
      // Parametric: solve for points on ax² + bxy + cy² = 1
      for (let theta = 0; theta < Math.PI * 2; theta += 0.05) {
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        // r² (a cos²θ + b cosθ sinθ + c sin²θ) = 1
        const denom = a * cosT * cosT + b * cosT * sinT + c * sinT * sinT;
        if (denom > 0.01) {
          const r = 1 / Math.sqrt(denom);
          points.push({ x: r * cosT, y: r * sinT });
        }
      }
    } else if (conicType === 'hyperbola') {
      // Two branches
      for (let t = -2; t <= 2; t += 0.05) {
        const coshT = Math.cosh(t);
        const sinhT = Math.sinh(t);
        // Approximate hyperbola points
        const x1 = coshT / Math.sqrt(Math.abs(lambda1));
        const y1 = sinhT / Math.sqrt(Math.abs(lambda2));
        points.push({ x: x1, y: y1 });
        points.push({ x: -x1, y: -y1 });
      }
    }
    
    return points;
  }, [a, b, c, conicType, lambda1, lambda2]);

  // Principal axes (eigenvectors)
  const angle = b !== 0 ? Math.atan2(lambda1 - a, b / 2) : 0;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-pink-500/20 rounded-full text-pink-300 text-sm mb-2">
          🎮 二次曲线：矩阵决定形状
        </div>
        <h3 className="text-xl font-bold">调参数，看曲线变形！</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 300" className="w-full">
            {/* Background */}
            <rect x="0" y="0" width="300" height="300" fill="#1e293b" rx="8" />
            
            {/* Grid */}
            {[-4,-3,-2,-1,0,1,2,3,4].map(i => (
              <g key={i}>
                <line x1={cx + i * scale} y1="30" x2={cx + i * scale} y2="270" 
                  stroke="#334155" strokeWidth="0.5" />
                <line x1="30" y1={cy - i * scale} x2="270" y2={cy - i * scale} 
                  stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}

            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#475569" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#475569" strokeWidth="1" />

            {/* Principal axes */}
            {b !== 0 && (
              <>
                <line 
                  x1={cx - 100 * Math.cos(angle)} y1={cy + 100 * Math.sin(angle)}
                  x2={cx + 100 * Math.cos(angle)} y2={cy - 100 * Math.sin(angle)}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
                <line 
                  x1={cx - 100 * Math.sin(angle)} y1={cy - 100 * Math.cos(angle)}
                  x2={cx + 100 * Math.sin(angle)} y2={cy + 100 * Math.cos(angle)}
                  stroke="#10b981" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
              </>
            )}

            {/* Conic curve */}
            {conicType !== 'parabola' && curvePoints.length > 2 && (
              <polygon
                points={curvePoints.map(p => `${cx + p.x * scale},${cy - p.y * scale}`).join(' ')}
                fill={`${current.color}20`} stroke={current.color} strokeWidth="2"
              />
            )}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="3" fill="white" />

            {/* Type indicator */}
            <text x="150" y="25" fontSize="14" fill={current.color} textAnchor="middle" fontWeight="bold">
              {current.emoji} {current.name}
            </text>
          </svg>
        </div>

        {/* Right: Controls */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">🎛️ 二次型系数</div>
            <div className="text-center font-mono text-sm mb-4">
              <span className="text-blue-400">{a.toFixed(1)}</span>x² + 
              <span className="text-purple-400">{b.toFixed(1)}</span>xy + 
              <span className="text-emerald-400">{c.toFixed(1)}</span>y² = 1
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-blue-400">a (x² 系数)</span>
                  <span className="font-mono">{a.toFixed(1)}</span>
                </div>
                <input type="range" min="0.1" max="4" step="0.1" value={a}
                  onChange={e => setA(Number(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-purple-400">b (xy 系数)</span>
                  <span className="font-mono">{b.toFixed(1)}</span>
                </div>
                <input type="range" min="-3" max="3" step="0.1" value={b}
                  onChange={e => setB(Number(e.target.value))}
                  className="w-full accent-purple-500" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-emerald-400">c (y² 系数)</span>
                  <span className="font-mono">{c.toFixed(1)}</span>
                </div>
                <input type="range" min="0.1" max="4" step="0.1" value={c}
                  onChange={e => setC(Number(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>

          {/* Discriminant */}
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-2 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400">判别式 Δ = b²-4ac</div>
                <div className={`text-xl font-bold ${discriminant < 0 ? 'text-blue-400' : discriminant > 0 ? 'text-red-400' : 'text-amber-400'}`}>
                  {discriminant.toFixed(2)}
                </div>
              </div>
              <div className="text-center p-2 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400">曲线类型</div>
                <div className="text-xl" style={{ color: current.color }}>
                  {current.emoji} {current.name}
                </div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="text-center p-2 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400">特征值 λ₁</div>
                <div className="font-mono text-amber-400">{lambda1.toFixed(2)}</div>
              </div>
              <div className="text-center p-2 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400">特征值 λ₂</div>
                <div className="font-mono text-emerald-400">{lambda2.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* Type rules */}
          <div className="bg-pink-500/20 border border-pink-500/30 rounded-xl p-4">
            <div className="font-bold text-pink-300 mb-2">💡 判别规则</div>
            <div className="text-sm text-slate-300 space-y-1">
              <div className={discriminant < 0 ? 'text-blue-400 font-bold' : ''}>
                • Δ {'<'} 0 → 椭圆（λ₁, λ₂ 同号）
              </div>
              <div className={Math.abs(discriminant) < 0.1 ? 'text-amber-400 font-bold' : ''}>
                • Δ = 0 → 抛物线（退化）
              </div>
              <div className={discriminant > 0 ? 'text-red-400 font-bold' : ''}>
                • Δ {'>'} 0 → 双曲线（λ₁, λ₂ 异号）
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom presets */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        <button onClick={() => { setA(1); setB(0); setC(1); }}
          className="py-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg text-sm transition">
          🔵 圆
        </button>
        <button onClick={() => { setA(2); setB(0); setC(1); }}
          className="py-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg text-sm transition">
          ⭕ 椭圆
        </button>
        <button onClick={() => { setA(1); setB(2); setC(1); }}
          className="py-2 bg-amber-500/20 hover:bg-amber-500/30 rounded-lg text-sm transition">
          🌙 抛物线
        </button>
        <button onClick={() => { setA(1); setB(3); setC(1); }}
          className="py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-sm transition">
          ♾️ 双曲线
        </button>
      </div>
    </div>
  );
}
