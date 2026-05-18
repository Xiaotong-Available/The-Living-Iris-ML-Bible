'use client';
import React, { useMemo } from 'react';

// minimal graph builder: ring layout + threshold edges computed from sample points
const samplePoints = [
  { id: 'p1', x: 5.1, y: 3.5 },
  { id: 'p2', x: 4.9, y: 3.0 },
  { id: 'p3', x: 4.7, y: 3.2 },
  { id: 'p4', x: 4.6, y: 3.1 },
  { id: 'p5', x: 5.0, y: 3.6 },
  { id: 'p6', x: 5.4, y: 3.9 },
  { id: 'p7', x: 4.6, y: 3.4 },
  { id: 'p8', x: 5.0, y: 3.4 },
];

function euclid(a:any,b:any){
  const dx=a.x-b.x, dy=a.y-b.y; return Math.sqrt(dx*dx+dy*dy);
}

export default function GraphBuilder({ threshold = 0.4 }: { threshold?: number }) {
  const links = useMemo(() => {
    const L:any[] = [];
    for (let i=0;i<samplePoints.length;i++){
      for (let j=i+1;j<samplePoints.length;j++){
        const d = euclid(samplePoints[i], samplePoints[j]);
        if (d <= threshold) L.push({ source:i, target:j, d: +d.toFixed(3) });
      }
    }
    return L;
  }, [threshold]);

  const N = samplePoints.length;
  const radius = 110;
  const cx = 160, cy = 120;
  const coords = samplePoints.map((_, i) => {
    const ang = (i / N) * Math.PI * 2;
    return { x: cx + Math.cos(ang) * radius, y: cy + Math.sin(ang) * radius };
  });

  return (
    <div className="bg-white rounded shadow-sm p-3 text-sm">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">Graph Builder (sample)</div>
        <div className="text-xs text-slate-500">threshold ≤ {threshold}</div>
      </div>
      <svg width={320} height={240} className="border rounded">
        <defs>
          <filter id="glow"><feGaussianBlur stdDeviation="1.2" result="coloredBlur"/></filter>
        </defs>
        {links.map((l, idx) => {
          const a = coords[l.source], b = coords[l.target];
          return <line key={idx} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#94a3b8" strokeWidth={1.2} opacity={0.9} />;
        })}
        {coords.map((c,i)=>(
          <g key={i}>
            <circle cx={c.x} cy={c.y} r={10} fill="#0ea5a4" stroke="#036" strokeWidth={1} />
            <text x={c.x} y={c.y+4} textAnchor="middle" fontSize={10} fill="#fff">{samplePoints[i].id}</text>
          </g>
        ))}
      </svg>
      <div className="mt-2 text-xs text-slate-600">
        Nodes: {N} · Edges: {links.length}
      </div>
    </div>
  );
}


