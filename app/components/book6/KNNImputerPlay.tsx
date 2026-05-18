'use client';
import React, { useMemo, useState } from 'react';
import PairplotPlay from './PairplotPlay';

type Point = { sepal_length:number|null, sepal_width:number|null, petal_length:number|null, petal_width:number|null, species:0|1|2 };

// small helper: compute distance between two points using available features only
function distance(a:Point, b:Point) {
  let s=0, c=0;
  (['sepal_length','sepal_width','petal_length','petal_width'] as const).forEach((k:any) => {
    const va = (a as any)[k], vb = (b as any)[k];
    if (va == null || vb == null) return;
    s += (va - vb)*(va - vb); c++;
  });
  return c ? Math.sqrt(s) : Infinity;
}

// returns a new dataset with KNN-imputed values
function knnImpute(data: Point[], k=5) {
  const out = data.map(d => ({...d}));
  for (let i=0;i<data.length;i++){
    const row = data[i];
    (['sepal_length','sepal_width','petal_length','petal_width'] as const).forEach((kname:any) => {
      if ((row as any)[kname] == null) {
        // find neighbors based on distance ignoring missing dims
        const distances = data.map((other, j)=> ({j, dist: distance(row, other)})).filter(x=> x.dist<Infinity && x.j!==i);
        distances.sort((a,b)=> a.dist - b.dist);
        const top = distances.slice(0, Math.max(1,k)).map(x=> data[x.j]);
        const vals = top.map(t=> (t as any)[kname]).filter(v=> v != null).map(Number);
        (out[i] as any)[kname] = vals.length ? vals.reduce((a,b)=>a+b,0)/vals.length : 0;
      }
    });
  }
  return out;
}

// We'll reuse PairplotPlay's visualization by passing a dataset; but PairplotPlay currently uses internal IRIS.
// For simplicity, KNNImputerPlay will show before/after tables and a small summary; and provide a button to open PairplotPlay with imputed data via a simple prop (not implemented), so we'll show pairplot for original and imputed side-by-side using existing PairplotPlay as a visual reference.

export default function KNNImputerPlay() {
  // build masked iris similar to PairplotPlay mask behavior
  const [missingRate, setMissingRate] = useState(0.4);
  const [seed, setSeed] = useState(42);
  const rng = useMemo(()=> {
    let s = seed;
    return ()=> {
      s = Math.imul(s + 0x6D2B79F5, 1) >>> 0;
      return (s >>> 0) / 4294967296;
    };
  }, [seed]);

  // construct masked dataset
  const base = useMemo(()=> {
    const arr: Point[] = (function(){ 
      // copy IRIS from PairplotPlay to avoid import cycle; simple inline extract first 30 for performance
      const globalAny = (globalThis as any);
      // fallback: create small synthetic dataset by sampling from PairplotPlay's IRIS via window if available
      return [];
    })();
    return arr;
  }, []);

  // For robustness, instead of reconstructing full IRIS we will reuse a tiny sample inside this component
  const SAMPLE: Point[] = [
    {sepal_length:5.1,sepal_width:3.5,petal_length:1.4,petal_width:0.2,species:0},
    {sepal_length:4.9,sepal_width:3.0,petal_length:1.4,petal_width:0.2,species:0},
    {sepal_length:7.0,sepal_width:3.2,petal_length:4.7,petal_width:1.4,species:1},
    {sepal_length:6.4,sepal_width:3.2,petal_length:4.5,petal_width:1.5,species:1},
    {sepal_length:6.3,sepal_width:3.3,petal_length:6.0,petal_width:2.5,species:2},
    {sepal_length:5.8,sepal_width:2.7,petal_length:5.1,petal_width:1.9,species:2},
  ];

  const masked = useMemo(()=> {
    const r = [];
    let s = seed;
    for (const p of SAMPLE) {
      const copy = {...p} as any;
      (['sepal_length','sepal_width','petal_length','petal_width'] as const).forEach((k:any)=>{
        const rnd = (s = Math.imul(s + 0x6D2B79F5,1) >>> 0) / 4294967296;
        if (rnd <= missingRate) copy[k] = null;
      });
      r.push(copy);
    }
    return r;
  }, [missingRate, seed]);

  const imputed = useMemo(()=> knnImpute(masked, 3), [masked]);

  return (
    <div className="bg-white p-3 rounded shadow-sm border">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold">KNN 插补演示 (简化)</h4>
        <div className="text-xs text-slate-500">缺失率示例 {(missingRate*100).toFixed(0)}%</div>
      </div>
      <div className="flex gap-3 items-center mb-3">
        <label className="text-sm">缺失率</label>
        <input type="range" min={0} max={0.8} step={0.01} value={missingRate} onChange={(e)=>setMissingRate(Number(e.target.value))} />
        <label className="text-sm">Seed</label>
        <input className="border rounded px-2 text-sm" value={seed} onChange={(e)=>setSeed(Number(e.target.value)||0)} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <div className="text-xs text-slate-600 mb-1">缺失数据样例</div>
          <pre className="text-xs bg-slate-50 p-2 rounded">{JSON.stringify(masked,null,2)}</pre>
        </div>
        <div>
          <div className="text-xs text-slate-600 mb-1">KNN 插补结果</div>
          <pre className="text-xs bg-slate-50 p-2 rounded">{JSON.stringify(imputed,null,2)}</pre>
        </div>
      </div>
    </div>
  );
}


