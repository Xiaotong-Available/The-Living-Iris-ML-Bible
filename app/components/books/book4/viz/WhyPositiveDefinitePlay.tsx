'use client';
import { useState, useMemo } from 'react';

type Definiteness = 'positive' | 'negative' | 'indefinite' | 'semidefinite';

export default function WhyPositiveDefinitePlay() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(0.5);
  const [c, setC] = useState(1);
  const [testX, setTestX] = useState(0.5);
  const [testY, setTestY] = useState(0.5);

  // Matrix A = [[a, b], [b, c]]
  // Quadratic form: f(x,y) = ax² + 2bxy + cy²
  const det = a * c - b * b;
  const trace = a + c;
  
  // Eigenvalues
  const sqrtTerm = Math.sqrt(Math.max(0, trace * trace / 4 - det));
  const lambda1 = trace / 2 + sqrtTerm;
  const lambda2 = trace / 2 - sqrtTerm;

  // Test point value
  const fValue = a * testX * testX + 2 * b * testX * testY + c * testY * testY;

  // Determine definiteness
  const definiteness: Definiteness = useMemo(() => {
    if (lambda1 > 0.001 && lambda2 > 0.001) return 'positive';
    if (lambda1 < -0.001 && lambda2 < -0.001) return 'negative';
    if (Math.abs(lambda1) < 0.001 || Math.abs(lambda2) < 0.001) return 'semidefinite';
    return 'indefinite';
  }, [lambda1, lambda2]);

  const defInfo: Record<Definiteness, { name: string; emoji: string; color: string; shape: string }> = {
    positive: { name: '正定', emoji: '🥣', color: '#10b981', shape: '碗（极小值）' },
    negative: { name: '负定', emoji: '🏔️', color: '#3b82f6', shape: '倒碗（极大值）' },
    indefinite: { name: '不定', emoji: '🐴', color: '#ef4444', shape: '马鞍（鞍点）' },
    semidefinite: { name: '半定', emoji: '📏', color: '#f59e0b', shape: '槽/脊' }
  };

  const current = defInfo[definiteness];
  const scale = 40;
  const cx = 150, cy = 150;

  // Generate surface visualization (simplified 2D contours)
  const contours = useMemo(() => {
    const levels = definiteness === 'indefinite' 
      ? [-2, -1, -0.5, 0, 0.5, 1, 2] 
      : [0.2, 0.5, 1, 1.5, 2, 3];
    return levels;
  }, [definiteness]);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-emerald-500/20 rounded-full text-emerald-300 text-sm mb-2">
          🎮 正定性：优化的关键
        </div>
        <h3 className="text-xl font-bold">碗、倒碗还是马鞍？</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: 3D-like visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 300" className="w-full">
            {/* Background */}
            <rect x="0" y="0" width="300" height="300" fill="#1e293b" rx="8" />
            
            {/* Contour lines */}
            {contours.map((level, i) => {
              if (definiteness === 'positive' || definiteness === 'negative') {
                // Elliptical contours
                const absLevel = Math.abs(level);
                if (absLevel > 0) {
                  const rx = Math.sqrt(absLevel / Math.abs(lambda1)) * scale;
                  const ry = Math.sqrt(absLevel / Math.abs(lambda2)) * scale;
                  return (
                    <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
                      fill="none" stroke={current.color} strokeWidth="1.5"
                      opacity={0.3 + i * 0.1} />
                  );
                }
              } else if (definiteness === 'indefinite') {
                // Hyperbolic contours (simplified)
                const offset = Math.abs(level) * scale * 0.5;
                if (level !== 0) {
                  return (
                    <g key={i}>
                      <line x1={cx - 80 + offset} y1={cy - 80} x2={cx + 80} y2={cy + 80 - offset}
                        stroke={level > 0 ? '#10b981' : '#ef4444'} strokeWidth="1.5" opacity="0.5" />
                      <line x1={cx - 80} y1={cy - 80 + offset} x2={cx + 80 - offset} y2={cy + 80}
                        stroke={level > 0 ? '#10b981' : '#ef4444'} strokeWidth="1.5" opacity="0.5" />
                    </g>
                  );
                }
              }
              return null;
            })}

            {/* Zero contour for indefinite */}
            {definiteness === 'indefinite' && (
              <>
                <line x1={cx - 100} y1={cy - 100} x2={cx + 100} y2={cy + 100}
                  stroke="#fbbf24" strokeWidth="2" strokeDasharray="4" />
                <line x1={cx - 100} y1={cy + 100} x2={cx + 100} y2={cy - 100}
                  stroke="#fbbf24" strokeWidth="2" strokeDasharray="4" />
              </>
            )}

            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#475569" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#475569" strokeWidth="1" />
            <text x="265" y={cy - 5} fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="35" fontSize="10" fill="#64748b">y</text>

            {/* Test point */}
            <circle cx={cx + testX * scale * 2} cy={cy - testY * scale * 2}
              r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
            
            {/* Value indicator */}
            <text x={cx + testX * scale * 2 + 12} y={cy - testY * scale * 2}
              fontSize="10" fill="#f59e0b">
              f = {fValue.toFixed(2)}
            </text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="white" />

            {/* Type indicator */}
            <text x="150" y="25" fontSize="14" fill={current.color} textAnchor="middle" fontWeight="bold">
              {current.emoji} {current.name} - {current.shape}
            </text>
          </svg>
        </div>

        {/* Right: Controls */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-2">🎛️ 矩阵参数</div>
            <div className="text-center font-mono text-sm mb-3">
              A = [<span className="text-blue-400">{a.toFixed(1)}</span>, <span className="text-purple-400">{b.toFixed(1)}</span>;{' '}
              <span className="text-purple-400">{b.toFixed(1)}</span>, <span className="text-emerald-400">{c.toFixed(1)}</span>]
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-blue-400">a₁₁</span>
                  <span className="font-mono">{a.toFixed(1)}</span>
                </div>
                <input type="range" min="-2" max="3" step="0.1" value={a}
                  onChange={e => setA(Number(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-purple-400">a₁₂ = a₂₁</span>
                  <span className="font-mono">{b.toFixed(1)}</span>
                </div>
                <input type="range" min="-2" max="2" step="0.1" value={b}
                  onChange={e => setB(Number(e.target.value))}
                  className="w-full accent-purple-500" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-emerald-400">a₂₂</span>
                  <span className="font-mono">{c.toFixed(1)}</span>
                </div>
                <input type="range" min="-2" max="3" step="0.1" value={c}
                  onChange={e => setC(Number(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>

          {/* Sylvester criterion */}
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-2">📋 Sylvester 判据</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-2 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400">Δ₁ = a</div>
                <div className={`text-lg font-bold ${a > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {a.toFixed(2)} {a > 0 ? '✓' : '✗'}
                </div>
              </div>
              <div className="text-center p-2 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400">Δ₂ = det(A)</div>
                <div className={`text-lg font-bold ${det > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {det.toFixed(2)} {det > 0 ? '✓' : '✗'}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="text-center p-2 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400">λ₁</div>
                <div className={`font-mono ${lambda1 > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {lambda1.toFixed(2)}
                </div>
              </div>
              <div className="text-center p-2 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400">λ₂</div>
                <div className={`font-mono ${lambda2 > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {lambda2.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Result */}
          <div className={`rounded-xl p-4 border ${
            definiteness === 'positive' ? 'bg-emerald-500/20 border-emerald-500/30' :
            definiteness === 'negative' ? 'bg-blue-500/20 border-blue-500/30' :
            definiteness === 'indefinite' ? 'bg-red-500/20 border-red-500/30' :
            'bg-amber-500/20 border-amber-500/30'
          }`}>
            <div className="font-bold mb-1" style={{ color: current.color }}>
              {current.emoji} {current.name}
            </div>
            <p className="text-sm text-slate-300">
              {definiteness === 'positive' && 'xᵀAx > 0 对所有非零 x，函数有唯一极小值'}
              {definiteness === 'negative' && 'xᵀAx < 0 对所有非零 x，函数有唯一极大值'}
              {definiteness === 'indefinite' && 'xᵀAx 可正可负，原点是鞍点'}
              {definiteness === 'semidefinite' && 'xᵀAx ≥ 0 或 ≤ 0，某方向为零'}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom presets */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        <button onClick={() => { setA(2); setB(0); setC(1); }}
          className="py-2 bg-emerald-500/20 hover:bg-emerald-500/30 rounded-lg text-sm transition">
          🥣 正定（碗）
        </button>
        <button onClick={() => { setA(-2); setB(0); setC(-1); }}
          className="py-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg text-sm transition">
          🏔️ 负定（倒碗）
        </button>
        <button onClick={() => { setA(1); setB(0); setC(-1); }}
          className="py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-sm transition">
          🐴 不定（马鞍）
        </button>
        <button onClick={() => { setA(1); setB(1); setC(1); }}
          className="py-2 bg-amber-500/20 hover:bg-amber-500/30 rounded-lg text-sm transition">
          📏 半正定
        </button>
      </div>
    </div>
  );
}
