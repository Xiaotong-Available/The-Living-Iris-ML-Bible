'use client';
import React, { useMemo, useState } from 'react';

// Use same SIGMA values as other components
const SIGMA = { a: 0.6856, b: -0.0424, d: 0.1899 };

function computeContributions(v: [number, number]) {
  const [v1, v2] = v;
  // var(Y) = v^T Sigma v = v1^2 * a + 2 v1 v2 * b + v2^2 * d
  const c11 = v1 * v1 * SIGMA.a;
  const c12 = 2 * v1 * v2 * SIGMA.b;
  const c22 = v2 * v2 * SIGMA.d;
  const total = c11 + c12 + c22;
  return { c11, c12, c22, total };
}

export default function TermByTermBuilderPlay() {
  const [angle, setAngle] = useState(0); // degrees
  const theta = (angle * Math.PI) / 180;
  const v: [number, number] = [Math.cos(theta), Math.sin(theta)];
  const { c11, c12, c22, total } = useMemo(() => computeContributions(v), [angle]);
  const parts = [
    { key: 'v1虏路var(X1)', val: c11, color: '#3b82f6' },
    { key: '2v1v2路cov', val: c12, color: '#f59e0b' },
    { key: 'v2虏路var(X2)', val: c22, color: '#10b981' }
  ];

  const [step, setStep] = useState(0);

  return (
    <div className="my-6 p-4 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="font-bold text-slate-700">閫愰」鏋勫缓锛歷ar(Y) = v岬€危v 鐨勮础锟?/h4>
          <div className="text-xs text-slate-500">婊戝姩瑙掑害骞舵寜姝ラ鏌ョ湅姣忎竴椤瑰浣曠疮鍔犳垚鎬绘柟锟?/div>
        </div>
      </div>

      <div className="flex gap-4">
        <div style={{ minWidth: 220 }}>
          <div className="text-xs mb-2">瑙掑害 胃: {angle.toFixed(1)}掳</div>
          <input aria-label="Term builder angle" type="range" min={-90} max={90} step={0.5} value={angle} onChange={(e)=>setAngle(Number(e.target.value))} onKeyDown={(e)=> {
            if (e.key === 'ArrowLeft') setAngle(a => Math.max(-90, a - 0.5));
            if (e.key === 'ArrowRight') setAngle(a => Math.min(90, a + 0.5));
          }} />

          <div className="mt-3 space-y-2 text-xs">
            <div>鎬绘柟锟?var(Y): <strong className="font-mono">{total.toFixed(4)}</strong></div>
            <div className="flex gap-2">
              <button onClick={()=>setStep(s=>Math.max(0,s-1))} className="px-2 py-1 bg-slate-100 rounded text-xs">涓婁竴锟?/button>
              <button onClick={()=>setStep(s=>Math.min(3,s+1))} className="px-2 py-1 bg-slate-100 rounded text-xs">涓嬩竴锟?/button>
              <button onClick={()=>setStep(0)} className="px-2 py-1 bg-slate-100 rounded text-xs">閲嶇疆</button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <svg width="480" height="120">
            {/* background */}
            <rect x="0" y="0" width="480" height="120" fill="transparent" />
            {/* bars */}
            {parts.map((p, idx) => {
              const w = Math.max(0, (p.val / (total || 1)) * 360);
              const x = 40;
              const y = 12 + idx * 30;
              const show = step >= idx + 1 || step === 0;
              return (
                <g key={p.key} opacity={show ? 1 : 0.25}>
                  <rect x={x} y={y} width={w} height={18} fill={p.color} rx={4} />
                  <text x={x + w + 8} y={y + 12} fontSize={12} fill="#334155">{p.key}: {p.val.toFixed(4)}</text>
                </g>
              );
            })}
            {/* total */}
            <text x={12} y={110} fontSize={12} fill="#0f172a">姝ラ: {step}/3</text>
          </svg>
        </div>
      </div>
    </div>
  );
}


