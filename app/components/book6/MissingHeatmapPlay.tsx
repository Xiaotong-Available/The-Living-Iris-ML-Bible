'use client';
import React, { useMemo, useState } from 'react';

export default function MissingHeatmapPlay({ rows=150, cols=5 }: { rows?: number; cols?: number }) {
  const [missingRate, setMissingRate] = useState(0.4);
  const [seed, setSeed] = useState(42);

  const mask = useMemo(() => {
    const rng = (s:number) => {
      let t = s;
      return () => {
        t = Math.imul(t + 0x6D2B79F5, 1) >>> 0;
        return (t >>> 0) / 4294967296;
      };
    };
    const r = rng(seed);
    const m = Array.from({length:rows}, ()=>Array.from({length:cols}, ()=> r() <= missingRate));
    return m;
  }, [rows,cols,missingRate,seed]);

  const nonNullCounts = mask.map(r=> r.reduce((a,b)=> a + (b?0:1),0));

  return (
    <div className="bg-white rounded-lg p-3 border shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold">缺失值矩阵（Heatmap）</h4>
        <div className="text-xs text-slate-500">{Math.round(missingRate*100)}% missing</div>
      </div>
      <div className="flex items-start gap-4">
        <div style={{display:'grid', gridTemplateColumns:`repeat(${cols}, 10px)`, gap:2}}>
          {mask.flatMap((r,i)=> r.map((c,j)=> (
            <div key={`${i}-${j}`} title={`r${i} c${j}`} style={{width:10,height:10,background:c? '#0f172a':'#f8fafc', borderRadius:2}} />
          )))}
        </div>
        <div className="flex-1">
          <div className="mb-2 text-xs text-slate-600">每行非缺失值计数</div>
          <div style={{height:80, display:'flex', alignItems:'end', gap:2}}>
            {nonNullCounts.map((v, i)=> (
              <div key={i} style={{width:3, height: Math.max(4, v/cols*80), background:'#0ea5a4', borderRadius:2}} title={`${v} non-null`} />
            ))}
          </div>
          {/* sparkline polyline */}
          <div className="mt-2">
            <svg width="100%" height="40" viewBox={`0 0 ${Math.max(200, nonNullCounts.length)} 40`} preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#0f172a"
                strokeWidth={1.5}
                points={nonNullCounts.map((v,i)=> {
                  const x = i;
                  const y = 40 - (v/cols)*30 - 5;
                  return `${x},${y}`;
                }).join(' ')}
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <label className="text-sm">缺失率</label>
        <input type="range" min={0} max={0.9} step={0.01} value={missingRate} onChange={(e)=>setMissingRate(Number(e.target.value))} />
        <label className="text-sm">Seed</label>
        <input className="border rounded px-2 text-sm" value={seed} onChange={(e)=>setSeed(Number(e.target.value)||0)} />
      </div>
    </div>
  );
}


