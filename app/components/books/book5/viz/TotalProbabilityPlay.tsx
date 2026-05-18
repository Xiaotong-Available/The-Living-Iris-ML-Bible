'use client';
import { useState, useMemo } from 'react';

export default function TotalProbabilityPlay() {
  // Partition: A1, A2, A3 probabilities (must sum to 1)
  const [priorA1, setPriorA1] = useState(0.3);
  const [priorA2, setPriorA2] = useState(0.5);
  
  // Conditional probabilities Pr(B|Ai)
  const [pBA1, setPBA1] = useState(0.6);
  const [pBA2, setPBA2] = useState(0.4);
  const [pBA3, setPBA3] = useState(0.2);

  const priorA3 = Math.max(0, 1 - priorA1 - priorA2);

  // Calculate total probability Pr(B)
  const jointA1B = priorA1 * pBA1;
  const jointA2B = priorA2 * pBA2;
  const jointA3B = priorA3 * pBA3;
  const totalPrB = jointA1B + jointA2B + jointA3B;

  // Posterior probabilities Pr(Ai|B) using Bayes
  const posteriorA1 = totalPrB > 0 ? jointA1B / totalPrB : 0;
  const posteriorA2 = totalPrB > 0 ? jointA2B / totalPrB : 0;
  const posteriorA3 = totalPrB > 0 ? jointA3B / totalPrB : 0;

  // SVG dimensions
  const width = 320, height = 180;

  // Partition visualization
  const partitions = [
    { label: 'A₁', prior: priorA1, pB: pBA1, joint: jointA1B, posterior: posteriorA1, color: '#6366f1' },
    { label: 'A₂', prior: priorA2, pB: pBA2, joint: jointA2B, posterior: posteriorA2, color: '#f59e0b' },
    { label: 'A₃', prior: priorA3, pB: pBA3, joint: jointA3B, posterior: posteriorA3, color: '#10b981' },
  ];

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 全概率定理可视化</h3>
        <p className="text-sm text-slate-500">理解分割、穷举与边缘概率</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">分割 Ω 的先验概率</div>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span className="text-indigo-600 font-medium">Pr(A₁)</span>
                  <span className="font-mono">{priorA1.toFixed(2)}</span>
                </div>
                <input
                  type="range" min={0.05} max={0.9} step={0.05}
                  value={priorA1}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setPriorA1(Math.min(v, 0.95 - priorA2));
                  }}
                  className="w-full accent-indigo-500"
                />
              </div>
              
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span className="text-amber-600 font-medium">Pr(A₂)</span>
                  <span className="font-mono">{priorA2.toFixed(2)}</span>
                </div>
                <input
                  type="range" min={0.05} max={0.9} step={0.05}
                  value={priorA2}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setPriorA2(Math.min(v, 0.95 - priorA1));
                  }}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="flex justify-between text-xs text-slate-600 bg-emerald-50 rounded p-2">
                <span className="text-emerald-600 font-medium">Pr(A₃) = 1 - Pr(A₁) - Pr(A₂)</span>
                <span className="font-mono">{priorA3.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">条件概率 Pr(B|Aᵢ)</div>
            
            <div className="space-y-3">
              {[
                { label: 'Pr(B|A₁)', value: pBA1, set: setPBA1, color: 'indigo' },
                { label: 'Pr(B|A₂)', value: pBA2, set: setPBA2, color: 'amber' },
                { label: 'Pr(B|A₃)', value: pBA3, set: setPBA3, color: 'emerald' },
              ].map(({ label, value, set, color }) => (
                <div key={label}>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <span className={`text-${color}-600 font-medium`}>{label}</span>
                    <span className="font-mono">{value.toFixed(2)}</span>
                  </div>
                  <input
                    type="range" min={0} max={1} step={0.05}
                    value={value}
                    onChange={(e) => set(Number(e.target.value))}
                    className={`w-full accent-${color}-500`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Result */}
          <div className="bg-emerald-100 rounded-lg p-4">
            <div className="text-sm font-medium text-emerald-800 mb-2">全概率结果</div>
            <div className="text-2xl font-mono font-bold text-emerald-700">
              Pr(B) = {totalPrB.toFixed(3)}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Partition diagram */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3 text-center">
              样本空间 Ω 的分割
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <rect x={10} y={10} width={width - 20} height={height - 20} fill="#fafafa" stroke="#e2e8f0" rx={8} />
              <text x={25} y={30} fontSize="12" fill="#64748b">Ω</text>

              {/* Partition bars */}
              {(() => {
                let x = 20;
                const barW = width - 40;
                const barH = 60;
                const y = 50;
                
                return partitions.map((p, i) => {
                  const w = p.prior * barW;
                  const rect = (
                    <g key={i}>
                      <rect x={x} y={y} width={w} height={barH} fill={p.color} fillOpacity={0.3} stroke={p.color} strokeWidth={2} />
                      <text x={x + w / 2} y={y + barH / 2} textAnchor="middle" fontSize="14" fill={p.color} fontWeight="bold">
                        {p.label}
                      </text>
                      <text x={x + w / 2} y={y + barH / 2 + 15} textAnchor="middle" fontSize="10" fill={p.color}>
                        {(p.prior * 100).toFixed(0)}%
                      </text>
                      
                      {/* B intersection highlight */}
                      <rect x={x} y={y + barH + 5} width={w * p.pB} height={20} fill={p.color} fillOpacity={0.7} />
                      <text x={x + (w * p.pB) / 2} y={y + barH + 18} textAnchor="middle" fontSize="8" fill="white">
                        B∩{p.label}
                      </text>
                    </g>
                  );
                  x += w;
                  return rect;
                });
              })()}

              {/* Labels */}
              <text x={width / 2} y={155} textAnchor="middle" fontSize="10" fill="#64748b">
                上: 分割 Aᵢ | 下: B 与各 Aᵢ 的交集
              </text>
            </svg>
          </div>

          {/* Formula breakdown */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">全概率公式展开</div>
            
            <div className="bg-emerald-50 rounded-lg p-3 mb-3 text-center font-mono text-sm">
              Pr(B) = Σᵢ Pr(B|Aᵢ) × Pr(Aᵢ) = Σᵢ Pr(B, Aᵢ)
            </div>
            
            <div className="space-y-2 text-sm">
              {partitions.map((p, i) => (
                <div key={i} className="flex items-center gap-2 bg-slate-50 rounded p-2">
                  <span className="w-16 font-medium" style={{ color: p.color }}>Pr(B,{p.label})</span>
                  <span className="text-slate-500">=</span>
                  <span className="font-mono text-slate-600">{p.pB.toFixed(2)} × {p.prior.toFixed(2)}</span>
                  <span className="text-slate-500">=</span>
                  <span className="font-mono font-bold" style={{ color: p.color }}>{p.joint.toFixed(3)}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 bg-emerald-100 rounded p-2 border border-emerald-300">
                <span className="w-16 font-bold text-emerald-700">Pr(B)</span>
                <span className="text-slate-500">=</span>
                <span className="font-mono text-slate-600">
                  {jointA1B.toFixed(3)} + {jointA2B.toFixed(3)} + {jointA3B.toFixed(3)}
                </span>
                <span className="text-slate-500">=</span>
                <span className="font-mono font-bold text-emerald-700">{totalPrB.toFixed(3)}</span>
              </div>
            </div>
          </div>

          {/* Posterior (Bayes) */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              反向推断：Pr(Aᵢ|B) = Pr(B,Aᵢ) / Pr(B)
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-center">
              {partitions.map((p, i) => (
                <div key={i} className="rounded-lg p-2" style={{ backgroundColor: `${p.color}20` }}>
                  <div className="text-xs text-slate-600">Pr({p.label}|B)</div>
                  <div className="font-mono font-bold text-lg" style={{ color: p.color }}>
                    {(p.posterior * 100).toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>全概率定理</strong>本质是<strong>穷举法</strong>：将样本空间 Ω 分割为互不相容的 A₁, A₂, ..., Aₙ，
        则 Pr(B) = Σ Pr(B|Aᵢ)×Pr(Aᵢ)。结合贝叶斯定理可反向求 Pr(Aᵢ|B)。
      </div>
    </div>
  );
}
