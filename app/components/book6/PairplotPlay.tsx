'use client';
import React, { useMemo, useState, useRef, useEffect } from 'react';

type IrisPoint = {
  sepal_length: number;
  sepal_width: number;
  petal_length: number;
  petal_width: number;
  species: 0 | 1 | 2;
};

// Small seeded PRNG (mulberry32)
function mulberry32(a: number) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Minimal iris dataset (150 rows)
const IRIS: IrisPoint[] = [
  {sepal_length:5.1,sepal_width:3.5,petal_length:1.4,petal_width:0.2,species:0},
  {sepal_length:4.9,sepal_width:3.0,petal_length:1.4,petal_width:0.2,species:0},
  {sepal_length:4.7,sepal_width:3.2,petal_length:1.3,petal_width:0.2,species:0},
  {sepal_length:4.6,sepal_width:3.1,petal_length:1.5,petal_width:0.2,species:0},
  {sepal_length:5.0,sepal_width:3.6,petal_length:1.4,petal_width:0.2,species:0},
  {sepal_length:5.4,sepal_width:3.9,petal_length:1.7,petal_width:0.4,species:0},
  {sepal_length:4.6,sepal_width:3.4,petal_length:1.4,petal_width:0.3,species:0},
  {sepal_length:5.0,sepal_width:3.4,petal_length:1.5,petal_width:0.2,species:0},
  {sepal_length:4.4,sepal_width:2.9,petal_length:1.4,petal_width:0.2,species:0},
  {sepal_length:4.9,sepal_width:3.1,petal_length:1.5,petal_width:0.1,species:0},
  {sepal_length:5.4,sepal_width:3.7,petal_length:1.5,petal_width:0.2,species:0},
  {sepal_length:4.8,sepal_width:3.4,petal_length:1.6,petal_width:0.2,species:0},
  {sepal_length:4.8,sepal_width:3.0,petal_length:1.4,petal_width:0.1,species:0},
  {sepal_length:4.3,sepal_width:3.0,petal_length:1.1,petal_width:0.1,species:0},
  {sepal_length:5.8,sepal_width:4.0,petal_length:1.2,petal_width:0.2,species:0},
  {sepal_length:5.7,sepal_width:4.4,petal_length:1.5,petal_width:0.4,species:0},
  {sepal_length:5.4,sepal_width:3.9,petal_length:1.3,petal_width:0.4,species:0},
  {sepal_length:5.1,sepal_width:3.5,petal_length:1.4,petal_width:0.3,species:0},
  {sepal_length:5.7,sepal_width:3.8,petal_length:1.7,petal_width:0.3,species:0},
  {sepal_length:5.1,sepal_width:3.8,petal_length:1.5,petal_width:0.3,species:0},
  {sepal_length:5.4,sepal_width:3.4,petal_length:1.7,petal_width:0.2,species:0},
  {sepal_length:5.1,sepal_width:3.7,petal_length:1.5,petal_width:0.4,species:0},
  {sepal_length:4.6,sepal_width:3.6,petal_length:1.0,petal_width:0.2,species:0},
  {sepal_length:5.1,sepal_width:3.3,petal_length:1.7,petal_width:0.5,species:0},
  {sepal_length:4.8,sepal_width:3.4,petal_length:1.9,petal_width:0.2,species:0},
  {sepal_length:5.0,sepal_width:3.0,petal_length:1.6,petal_width:0.2,species:0},
  {sepal_length:5.0,sepal_width:3.4,petal_length:1.6,petal_width:0.4,species:0},
  {sepal_length:5.2,sepal_width:3.5,petal_length:1.5,petal_width:0.2,species:0},
  {sepal_length:5.2,sepal_width:3.4,petal_length:1.4,petal_width:0.2,species:0},
  {sepal_length:4.7,sepal_width:3.2,petal_length:1.6,petal_width:0.2,species:0},
  {sepal_length:4.8,sepal_width:3.1,petal_length:1.6,petal_width:0.2,species:0},
  {sepal_length:5.4,sepal_width:3.4,petal_length:1.5,petal_width:0.4,species:0},
  {sepal_length:5.2,sepal_width:4.1,petal_length:1.5,petal_width:0.1,species:0},
  {sepal_length:5.5,sepal_width:4.2,petal_length:1.4,petal_width:0.2,species:0},
  {sepal_length:4.9,sepal_width:3.1,petal_length:1.5,petal_width:0.1,species:0},
  {sepal_length:5.0,sepal_width:3.2,petal_length:1.2,petal_width:0.2,species:0},
  {sepal_length:5.5,sepal_width:3.5,petal_length:1.3,petal_width:0.2,species:0},
  {sepal_length:4.9,sepal_width:3.6,petal_length:1.4,petal_width:0.1,species:0},
  {sepal_length:4.4,sepal_width:3.0,petal_length:1.3,petal_width:0.2,species:0},
  {sepal_length:5.1,sepal_width:3.4,petal_length:1.5,petal_width:0.2,species:0},
  {sepal_length:5.0,sepal_width:3.5,petal_length:1.3,petal_width:0.3,species:0},
  {sepal_length:4.5,sepal_width:2.3,petal_length:1.3,petal_width:0.3,species:0},
  {sepal_length:4.4,sepal_width:3.2,petal_length:1.3,petal_width:0.2,species:0},
  {sepal_length:5.0,sepal_width:3.5,petal_length:1.6,petal_width:0.6,species:0},
  {sepal_length:5.1,sepal_width:3.8,petal_length:1.9,petal_width:0.4,species:0},
  {sepal_length:4.8,sepal_width:3.0,petal_length:1.4,petal_width:0.3,species:0},
  {sepal_length:5.1,sepal_width:3.8,petal_length:1.6,petal_width:0.2,species:0},
  {sepal_length:4.6,sepal_width:3.2,petal_length:1.4,petal_width:0.2,species:0},
  {sepal_length:5.3,sepal_width:3.7,petal_length:1.5,petal_width:0.2,species:0},
  {sepal_length:5.0,sepal_width:3.3,petal_length:1.4,petal_width:0.2,species:0},
  // Versicolor (first 50 of species 1)
  {sepal_length:7.0,sepal_width:3.2,petal_length:4.7,petal_width:1.4,species:1},
  {sepal_length:6.4,sepal_width:3.2,petal_length:4.5,petal_width:1.5,species:1},
  {sepal_length:6.9,sepal_width:3.1,petal_length:4.9,petal_width:1.5,species:1},
  {sepal_length:5.5,sepal_width:2.3,petal_length:4.0,petal_width:1.3,species:1},
  {sepal_length:6.5,sepal_width:2.8,petal_length:4.6,petal_width:1.5,species:1},
  {sepal_length:5.7,sepal_width:2.8,petal_length:4.5,petal_width:1.3,species:1},
  {sepal_length:6.3,sepal_width:3.3,petal_length:4.7,petal_width:1.6,species:1},
  {sepal_length:4.9,sepal_width:2.4,petal_length:3.3,petal_width:1.0,species:1},
  {sepal_length:6.6,sepal_width:2.9,petal_length:4.6,petal_width:1.3,species:1},
  {sepal_length:5.2,sepal_width:2.7,petal_length:3.9,petal_width:1.4,species:1},
  {sepal_length:5.0,sepal_width:2.0,petal_length:3.5,petal_width:1.0,species:1},
  {sepal_length:5.9,sepal_width:3.0,petal_length:4.2,petal_width:1.5,species:1},
  {sepal_length:6.0,sepal_width:2.2,petal_length:4.0,petal_width:1.0,species:1},
  {sepal_length:6.1,sepal_width:2.9,petal_length:4.7,petal_width:1.4,species:1},
  {sepal_length:5.6,sepal_width:2.9,petal_length:3.6,petal_width:1.3,species:1},
  {sepal_length:6.7,sepal_width:3.1,petal_length:4.4,petal_width:1.4,species:1},
  {sepal_length:5.6,sepal_width:3.0,petal_length:4.5,petal_width:1.5,species:1},
  {sepal_length:5.8,sepal_width:2.7,petal_length:4.1,petal_width:1.0,species:1},
  {sepal_length:6.2,sepal_width:2.2,petal_length:4.5,petal_width:1.5,species:1},
  {sepal_length:5.6,sepal_width:2.5,petal_length:3.9,petal_width:1.1,species:1},
  {sepal_length:5.9,sepal_width:3.2,petal_length:4.8,petal_width:1.8,species:1},
  {sepal_length:6.1,sepal_width:2.8,petal_length:4.0,petal_width:1.3,species:1},
  {sepal_length:6.3,sepal_width:2.5,petal_length:4.9,petal_width:1.5,species:1},
  {sepal_length:6.1,sepal_width:2.8,petal_length:4.7,petal_width:1.2,species:1},
  {sepal_length:6.4,sepal_width:2.9,petal_length:4.3,petal_width:1.3,species:1},
  {sepal_length:6.6,sepal_width:3.0,petal_length:4.4,petal_width:1.4,species:1},
  {sepal_length:6.8,sepal_width:2.8,petal_length:4.8,petal_width:1.4,species:1},
  {sepal_length:6.7,sepal_width:3.0,petal_length:5.0,petal_width:1.7,species:1},
  {sepal_length:6.0,sepal_width:2.9,petal_length:4.5,petal_width:1.5,species:1},
  {sepal_length:5.7,sepal_width:2.6,petal_length:3.5,petal_width:1.0,species:1},
  {sepal_length:5.5,sepal_width:2.4,petal_length:3.8,petal_width:1.1,species:1},
  {sepal_length:5.5,sepal_width:2.4,petal_length:3.7,petal_width:1.0,species:1},
  {sepal_length:5.8,sepal_width:2.7,petal_length:3.9,petal_width:1.2,species:1},
  {sepal_length:6.0,sepal_width:2.7,petal_length:5.1,petal_width:1.6,species:1},
  {sepal_length:5.4,sepal_width:3.0,petal_length:4.5,petal_width:1.5,species:1},
  {sepal_length:6.0,sepal_width:3.4,petal_length:4.5,petal_width:1.6,species:1},
  {sepal_length:6.7,sepal_width:3.1,petal_length:4.7,petal_width:1.5,species:1},
  {sepal_length:6.3,sepal_width:2.3,petal_length:4.4,petal_width:1.3,species:1},
  {sepal_length:5.6,sepal_width:3.0,petal_length:4.1,petal_width:1.3,species:1},
  {sepal_length:5.5,sepal_width:2.5,petal_length:4.0,petal_width:1.3,species:1},
  {sepal_length:5.5,sepal_width:2.6,petal_length:4.4,petal_width:1.2,species:1},
  {sepal_length:6.1,sepal_width:3.0,petal_length:4.6,petal_width:1.4,species:1},
  {sepal_length:5.8,sepal_width:2.6,petal_length:4.0,petal_width:1.2,species:1},
  // Virginica
  {sepal_length:6.3,sepal_width:3.3,petal_length:6.0,petal_width:2.5,species:2},
  {sepal_length:5.8,sepal_width:2.7,petal_length:5.1,petal_width:1.9,species:2},
  {sepal_length:7.1,sepal_width:3.0,petal_length:5.9,petal_width:2.1,species:2},
  {sepal_length:6.3,sepal_width:2.9,petal_length:5.6,petal_width:1.8,species:2},
  {sepal_length:6.5,sepal_width:3.0,petal_length:5.8,petal_width:2.2,species:2},
  {sepal_length:7.6,sepal_width:3.0,petal_length:6.6,petal_width:2.1,species:2},
  {sepal_length:4.9,sepal_width:2.5,petal_length:4.5,petal_width:1.7,species:2},
  {sepal_length:7.3,sepal_width:2.9,petal_length:6.3,petal_width:1.8,species:2},
  {sepal_length:6.7,sepal_width:2.5,petal_length:5.8,petal_width:1.8,species:2},
  {sepal_length:7.2,sepal_width:3.6,petal_length:6.1,petal_width:2.5,species:2},
  {sepal_length:6.5,sepal_width:3.2,petal_length:5.1,petal_width:2.0,species:2},
  {sepal_length:6.4,sepal_width:2.7,petal_length:5.3,petal_width:1.9,species:2},
  {sepal_length:6.8,sepal_width:3.0,petal_length:5.5,petal_width:2.1,species:2},
  {sepal_length:5.7,sepal_width:2.5,petal_length:5.0,petal_width:2.0,species:2},
  {sepal_length:5.8,sepal_width:2.8,petal_length:5.1,petal_width:2.4,species:2},
  {sepal_length:6.4,sepal_width:3.2,petal_length:5.3,petal_width:2.3,species:2},
  {sepal_length:6.5,sepal_width:3.0,petal_length:5.5,petal_width:1.8,species:2},
  {sepal_length:7.7,sepal_width:3.8,petal_length:6.7,petal_width:2.2,species:2},
  {sepal_length:7.7,sepal_width:2.6,petal_length:6.9,petal_width:2.3,species:2},
  {sepal_length:6.0,sepal_width:2.2,petal_length:5.0,petal_width:1.5,species:2},
  {sepal_length:6.9,sepal_width:3.2,petal_length:5.7,petal_width:2.3,species:2},
  {sepal_length:5.6,sepal_width:2.8,petal_length:4.9,petal_width:2.0,species:2},
  {sepal_length:7.7,sepal_width:2.8,petal_length:6.7,petal_width:2.0,species:2},
  {sepal_length:6.3,sepal_width:2.7,petal_length:4.9,petal_width:1.8,species:2},
  {sepal_length:6.7,sepal_width:3.3,petal_length:5.7,petal_width:2.1,species:2},
  {sepal_length:7.2,sepal_width:3.2,petal_length:6.0,petal_width:1.8,species:2},
  {sepal_length:6.2,sepal_width:2.8,petal_length:4.8,petal_width:1.8,species:2},
  {sepal_length:6.1,sepal_width:3.0,petal_length:4.9,petal_width:1.8,species:2},
  {sepal_length:6.4,sepal_width:2.8,petal_length:5.6,petal_width:2.1,species:2},
  {sepal_length:7.2,sepal_width:3.0,petal_length:5.8,petal_width:1.6,species:2},
  {sepal_length:7.4,sepal_width:2.8,petal_length:6.1,petal_width:1.9,species:2},
  {sepal_length:7.9,sepal_width:3.8,petal_length:6.4,petal_width:2.0,species:2},
  {sepal_length:6.4,sepal_width:2.8,petal_length:5.6,petal_width:2.2,species:2},
  {sepal_length:6.3,sepal_width:2.8,petal_length:5.1,petal_width:1.5,species:2},
  {sepal_length:6.1,sepal_width:2.6,petal_length:5.6,petal_width:1.4,species:2},
  {sepal_length:7.7,sepal_width:3.0,petal_length:6.1,petal_width:2.3,species:2},
  {sepal_length:6.3,sepal_width:3.4,petal_length:5.6,petal_width:2.4,species:2},
  {sepal_length:6.4,sepal_width:3.1,petal_length:5.5,petal_width:1.8,species:2},
  {sepal_length:6.0,sepal_width:3.0,petal_length:4.8,petal_width:1.8,species:2},
  {sepal_length:6.9,sepal_width:3.1,petal_length:5.4,petal_width:2.1,species:2},
  {sepal_length:6.7,sepal_width:3.1,petal_length:5.6,petal_width:2.4,species:2},
  {sepal_length:6.9,sepal_width:3.1,petal_length:5.1,petal_width:2.3,species:2},
  {sepal_length:5.8,sepal_width:2.7,petal_length:5.1,petal_width:1.9,species:2},
  {sepal_length:6.8,sepal_width:3.2,petal_length:5.9,petal_width:2.3,species:2},
  {sepal_length:6.7,sepal_width:3.3,petal_length:5.7,petal_width:2.5,species:2},
  {sepal_length:6.7,sepal_width:3.0,petal_length:5.2,petal_width:2.3,species:2},
  {sepal_length:6.3,sepal_width:2.5,petal_length:5.0,petal_width:1.9,species:2},
  {sepal_length:6.5,sepal_width:3.0,petal_length:5.2,petal_width:2.0,species:2},
  {sepal_length:6.2,sepal_width:3.4,petal_length:5.4,petal_width:2.3,species:2},
  {sepal_length:5.9,sepal_width:3.0,petal_length:5.1,petal_width:1.8,species:2},
];

const FEATURES = ['sepal_length','sepal_width','petal_length','petal_width'] as const;
const COLORS = ['#1f77b4','#ff7f0e','#2ca02c'];

export default function PairplotPlay({ initialMissing = 0.4, showControls = true }: { initialMissing?: number, showControls?: boolean }) {
  const [missingRate, setMissingRate] = useState(initialMissing);
  const [seed, setSeed] = useState(42);
  const [animate, setAnimate] = useState(false);
  const animRef = useRef<number | null>(null);
  const [visibleSpecies, setVisibleSpecies] = useState([true, true, true]);

  // compute mask per element using seeded PRNG
  const mask = useMemo(() => {
    const rng = mulberry32(seed);
    return IRIS.map(() => FEATURES.map(() => rng() <= missingRate));
  }, [missingRate, seed]);

  useEffect(() => {
    if (!animate) {
      if (animRef.current) { cancelAnimationFrame(animRef.current); animRef.current = null; }
      return;
    }
    let t = 0;
    const loop = () => {
      t += 0.016;
      const rate = 0.15 + 0.25 * (0.5 + 0.5 * Math.sin(t));
      setMissingRate(rate);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); animRef.current = null; };
  }, [animate]);

  // prepare scatter matrix points per cell
  const cells = useMemo(() => {
    const n = IRIS.length;
    const result: {x:number[], y:number[], color:string[]}[][] = [];
    for (let i=0;i<FEATURES.length;i++){
      const row: {x:number[], y:number[], color:string[]}[] = [];
      for (let j=0;j<FEATURES.length;j++){
        const xs:number[] = [], ys:number[] = [], cs:string[] = [];
        for (let k=0;k<n;k++){
          const valX = (IRIS as any)[k][FEATURES[j]];
          const valY = (IRIS as any)[k][FEATURES[i]];
          // if either value is masked -> skip
          if (mask[k][j] || mask[k][i]) continue;
          if (!visibleSpecies[IRIS[k].species]) continue;
          xs.push(valX); ys.push(valY); cs.push(COLORS[IRIS[k].species]);
        }
        row.push({x:xs,y:ys,color:cs});
      }
      result.push(row);
    }
    return result;
  }, [mask, visibleSpecies]);

  const size = 140;
  const padding = 20;

  return (
    <div className="bg-white rounded-lg p-4 border shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold">交互成对特征图（Pairplot）</h4>
        <div className="text-xs text-slate-500">缺失率：{(missingRate*100).toFixed(0)}%</div>
      </div>
      {showControls ? (
        <div className="flex gap-4 items-center mb-3">
          <div className="flex items-center gap-2">
            <label className="text-sm">缺失率</label>
            <input type="range" min={0} max={0.8} step={0.01} value={missingRate} onChange={(e)=>setMissingRate(Number(e.target.value))} />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm">Seed</label>
            <input className="border rounded px-2 text-sm" value={seed} onChange={(e)=>setSeed(Number(e.target.value)||0)} />
          </div>
          <button className="px-3 py-1 bg-slate-100 rounded" onClick={()=>setAnimate(a=>!a)}>{animate ? 'Stop' : 'Animate'}</button>
          <button className="px-3 py-1 bg-slate-100 rounded" onClick={()=>{
          // export combined SVG
          const cols = FEATURES.length;
          const w = cols * size + (cols-1)*12;
          const h = cols * size + (cols-1)*12;
          let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`;
          cells.forEach((row, ri) => row.forEach((cell, cj) => {
            const xOff = cj * (size + 12);
            const yOff = ri * (size + 12);
            svg += `<rect x="${xOff}" y="${yOff}" width="${size}" height="${size}" fill="white"/>`;
            const xs = cell.x; const ys = cell.y; const cs = cell.color;
            const minX = Math.min(...xs, 0); const maxX = Math.max(...xs, 1);
            const minY = Math.min(...ys, 0); const maxY = Math.max(...ys, 1);
            const sx = (v:number) => padding + ((v - minX) / (maxX - minX || 1)) * (size - padding*2);
            const sy = (v:number) => size - (padding + ((v - minY) / (maxY - minY || 1)) * (size - padding*2));
            xs.forEach((xv, idx) => {
              svg += `<circle cx="${xOff + sx(xv)}" cy="${yOff + sy(ys[idx])}" r="2.6" fill="${cs[idx]}" opacity="0.9" />`;
            });
            if (ri === cj) {
              svg += `<text x="${xOff + size/2}" y="${yOff + size/2}" text-anchor="middle" dominant-baseline="middle" font-size="12" fill="#475569">${FEATURES[ri].replace('_',' ')}</text>`;
            }
          }));
          // legend
          svg += `<g transform="translate(${w - 120},10)">`;
          COLORS.forEach((c, i) => {
            svg += `<rect x="0" y="${i*18}" width="12" height="12" fill="${c}"/>`;
            svg += `<text x="18" y="${i*18+10}" font-size="12" fill="#0f172a">${['Setosa','Versicolor','Virginica'][i]}</text>`;
          });
          svg += `</g>`;
          svg += `</svg>`;
          const blob = new Blob([svg], {type:'image/svg+xml'});
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'pairplot.svg';
          a.click();
          URL.revokeObjectURL(url);
          }}>Export SVG</button>
        </div>
      ) : null}
      {showControls ? (
        <div className="flex gap-3 items-center mb-3">
          {['Setosa','Versicolor','Virginica'].map((name,i)=>(
            <label key={i} className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={visibleSpecies[i]} onChange={()=> setVisibleSpecies(v=> { const copy = [...v]; copy[i]=!copy[i]; return copy; })} />
              <span style={{width:12,height:12,display:'inline-block',background:COLORS[i],borderRadius:3}} />
              {name}
            </label>
          ))}
        </div>
      ) : null}
      <div style={{overflowX: 'auto'}}>
        <div style={{display:'grid', gridTemplateColumns:`repeat(${FEATURES.length}, ${size}px)`, gap:12}}>
          {cells.map((row, ri) => row.map((cell, cj) => {
          const xs = cell.x; const ys = cell.y; const cs = cell.color;
          const minX = Math.min(...xs, 0); const maxX = Math.max(...xs, 1);
          const minY = Math.min(...ys, 0); const maxY = Math.max(...ys, 1);
          const sx = (v:number) => padding + ((v - minX) / (maxX - minX || 1)) * (size - padding*2);
          const sy = (v:number) => size - (padding + ((v - minY) / (maxY - minY || 1)) * (size - padding*2));
          return (
            <svg key={`${ri}-${cj}`} width={size} height={size} className="bg-white/50 rounded" style={{display:'block'}}>
              <rect x={0} y={0} width={size} height={size} fill="transparent" />
              {xs.map((xv, idx) => (
                <circle key={idx} cx={sx(xv)} cy={sy(ys[idx])} r={2.6} fill={cs[idx]} opacity={0.9} />
              ))}
              {ri === cj ? (() => {
                const vals = xs;
                if (!vals || vals.length === 0) {
                  return <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="middle" fontSize={12} fill="#475569">{FEATURES[ri].replace('_',' ')}</text>;
                }
                const bins = 12;
                const minV = Math.min(...vals);
                const maxV = Math.max(...vals);
                const span = (maxV - minV) || 1;
                const binW = (size - padding*2) / bins;
                const counts = new Array(bins).fill(0);
                vals.forEach(v => {
                  let bi = Math.floor((v - minV) / span * bins);
                  if (bi < 0) bi = 0;
                  if (bi >= bins) bi = bins - 1;
                  counts[bi]++;
                });
                const maxCount = Math.max(...counts, 1);
                return (
                  <g>
                    {counts.map((c, bi) => {
                      const barH = (c / maxCount) * (size - padding*2);
                      const x = padding + bi * binW;
                      const y = size - padding - barH;
                      return <rect key={bi} x={x} y={y} width={Math.max(1, binW - 1)} height={barH} fill="#93c5fd" opacity={0.95} />;
                    })}
                  </g>
                );
              })() : null}
            </svg>
          );
        }))} 
        </div>
      </div>
      <div className="mt-2 text-xs text-slate-500">说明：当某一维度在该元素为缺失（NaN）时，相关散点会被自动忽略。</div>
    </div>
  );
}


