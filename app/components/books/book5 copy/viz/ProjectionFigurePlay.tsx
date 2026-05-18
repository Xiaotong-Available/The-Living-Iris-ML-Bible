'use client';
import React, { useMemo, useState } from 'react';

// Iris sepal arrays
const sepalLength = [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9];
const sepalWidth = [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0];

function transpose2(A:number[][]){ return [[A[0][0],A[1][0]],[A[0][1],A[1][1]]]; }
function mult2(A:number[][],B:number[][]){ return [[A[0][0]*B[0][0]+A[0][1]*B[1][0], A[0][0]*B[0][1]+A[0][1]*B[1][1]],[A[1][0]*B[0][0]+A[1][1]*B[1][0], A[1][0]*B[0][1]+A[1][1]*B[1][1]]]; }
function eig2(A:number[][]){
  const a=A[0][0], b=A[0][1], d=A[1][1];
  const tr=a+d; const det=a*d - b*b; const disc=Math.max(0,tr*tr-4*det); const sd=Math.sqrt(disc);
  const l1=(tr+sd)/2, l2=(tr-sd)/2;
  const ang=0.5*Math.atan2(2*b, a-d);
  return {vals:[l1,l2], angle:ang};
}

export default function ProjectionFigurePlay(){
  const [angleDeg, setAngleDeg] = useState(0);
  const theta = angleDeg * Math.PI / 180;
  const v = [Math.cos(theta), Math.sin(theta)];

  // data matrix and mean/cov
  const X = useMemo(()=> {
    const n = Math.min(sepalLength.length, sepalWidth.length);
    const arr:number[][] = [];
    for(let i=0;i<n;i++) arr.push([sepalLength[i], sepalWidth[i]]);
    return arr;
  }, []);
  const mean = useMemo(()=> {
    const n=X.length; const sx=X.reduce((s,p)=>s+p[0],0)/n; const sy=X.reduce((s,p)=>s+p[1],0)/n; return [sx,sy];
  },[X]);
  const Sigma = useMemo(()=> {
    const n=X.length; const mu=mean;
    let s00=0,s01=0,s11=0;
    for(const p of X){ const dx=p[0]-mu[0]; const dy=p[1]-mu[1]; s00+=dx*dx; s01+=dx*dy; s11+=dy*dy; }
    return [[s00/n, s01/n],[s01/n, s11/n]];
  },[X,mean]);

  const eig = useMemo(()=> eig2(Sigma), [Sigma]);

  // 危 contours: draw ellipses for d=1,2,3 using eigenvalues
  const contours = useMemo(()=>{
    const [l1,l2]=eig.vals; const ang = eig.angle;
    return [1,2,3].map(d=>{
      return { rx: Math.sqrt(l1)*d, ry: Math.sqrt(l2)*d, angle: ang };
    });
  },[eig]);

  // projected 1D PDF along v, then rotate back like notebook
  const projected = useMemo(()=> {
    const vals = X.map(p=> p[0]*v[0] + p[1]*v[1]);
    const mu = vals.reduce((a,b)=>a+b,0)/vals.length;
    const sd = Math.sqrt(vals.reduce((s,x)=>s+(x-mu)*(x-mu),0)/ (vals.length-1 || 1));
    const xs = Array.from({length:120},(_,i)=> mu - 4*sd + i*(8*sd/119 || 0.1));
    const pdf = xs.map(x=> 1/(sd*Math.sqrt(2*Math.PI))*Math.exp(-0.5*((x-mu)/sd)**2));
    // rotate back: build R matrix from v (unit vector) and perp
    const R = [[v[0], -v[1]],[v[1], v[0]]]; // R^T maybe; mimic notebook R1
    const pts = xs.map((x,i)=>{
      const px = x; const py = pdf[i]* (0.8); // scale PDF
      const rx = R[0][0]*px + R[0][1]*py;
      const ry = R[1][0]*px + R[1][1]*py;
      return [rx, ry];
    });
    return {vals, mu, sd, xs, pdf, pts};
  },[X, v]);

  // transformed 2D projection points and projection lines
  const proj2 = useMemo(()=> {
    return X.map(p=>{
      const proj = p[0]*v[0] + p[1]*v[1];
      // point on projection line in 2D = proj * v (centered at mean)
      const px = mean[0] + proj * v[0];
      const py = mean[1] + proj * v[1];
      return { orig: p, proj: [px,py] };
    });
  },[X, v, mean]);

  // presets
  const presets = [{angle:0},{angle:90},{angle:5},{angle:45},{angle:75},{angle:-5}];

  // SVG coords transform
  const width=760, height=380, cx = 280, cy = 180, scale=40;

  return (
    <div className="my-6 p-4 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="font-bold text-slate-700">浜や簰鎶曞奖閲嶇幇锟?4.3锟?/h4>
          <div className="text-xs text-slate-500">婊戝姩瑙掑害瑙傚療锟?~锟? 绛夋晥锟?/div>
        </div>
        <div className="flex gap-2">
          {presets.map(p => <button key={p.angle} onClick={()=>setAngleDeg(p.angle)} className="px-2 py-1 bg-slate-100 rounded text-xs">{p.angle}掳</button>)}
        </div>
      </div>

      <div className="flex gap-4">
        <div>
          <svg width={width} height={height} role="img" aria-label="Projection figure">
            <defs>
              <filter id="ds" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.12"/>
              </filter>
              <linearGradient id="ellipseGrad" x1="0" x2="1">
                <stop offset="0%" stopColor="#e6f2ff" stopOpacity="0.95"/>
                <stop offset="100%" stopColor="#e6f2ff" stopOpacity="0.25"/>
              </linearGradient>
            </defs>
            <rect x="0" y="0" width={width} height={height} fill="#fff" />

            {/* draw contour ellipses (filled rings approx) */}
            {contours.map((c,idx)=>{
              const rx = c.rx * scale; const ry = c.ry * scale; const angDeg = c.angle*180/Math.PI;
              const stroke = idx === 1 ? '#0f172a' : idx === 2 ? '#334155' : 'none';
              const strokeW = idx === 1 ? 2.4 : idx === 2 ? 1.4 : 0;
              const fillOpacity = 0.12 - idx*0.02;
              return (
                <g key={idx} transform={`translate(${cx},${cy}) rotate(${ -angDeg })`} filter={idx===1 ? 'url(#ds)' : undefined}>
                  <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="url(#ellipseGrad)" stroke={stroke} strokeWidth={strokeW} opacity={fillOpacity} />
                </g>
              );
            })}

            {/* raw points */}
            {X.map((p,i)=>{
              const x = cx + (p[0]-mean[0])*scale;
              const y = cy - (p[1]-mean[1])*scale;
              return <circle key={i} cx={x} cy={y} r={4} fill="#1e40af" stroke="#ffffff" strokeWidth={1.25} style={{mixBlendMode:'normal'}} />;
            })}

            {/* projection lines */}
            {proj2.map((p,i)=>{
              const ox = cx + (p.orig[0]-mean[0])*scale;
              const oy = cy - (p.orig[1]-mean[1])*scale;
              const px = cx + (p.proj[0]-mean[0])*scale;
              const py = cy - (p.proj[1]-mean[1])*scale;
              return <line key={'ln'+i} x1={ox} y1={oy} x2={px} y2={py} stroke="#9aa3ad" strokeWidth={0.6} opacity={0.6} />;
            })}

            {/* projection PDF mapped back */}
            {/* smooth PDF curve (projected back) */}
            {(() => {
              const d = projected.pts.map((pt,i)=> {
                const x = cx + (pt[0]-mean[0])*scale;
                const y = cy - (pt[1]-mean[1])*scale;
                return `${i===0?'M':'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
              }).join(' ');
              return (
                <>
                  <path d={d} stroke="#2563eb" strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.95} />
                  <path d={d + ' L ' + (cx+(projected.pts[projected.pts.length-1][0]-mean[0])*scale).toFixed(2) + ' ' + (cy+20)} fill="#dbeeff" opacity={0.25} />
                </>
              );
            })()}

            {/* axes with ticks */}
            <line x1={0} y1={cy} x2={width} y2={cy} stroke="#e6eef8" strokeWidth={1.2} />
            <line x1={cx} y1={0} x2={cx} y2={height} stroke="#e6eef8" strokeWidth={1.2} />
            {/* labels */}
            <text x={cx+20} y={cy- (contours[0].ry*scale) - 12} fontSize={13} fill="#0f172a" fontWeight={600}>E(X)</text>
            <text x={cx+ (contours[2].rx*scale)+10} y={cy- (contours[2].ry*scale)+6} fontSize={12} fill="#334155">危_X</text>
          </svg>
        </div>
        <div style={{minWidth:320}}>
          <div className="bg-white rounded p-3 mb-3 text-xs">
            <div>鍧囷拷?渭 = ({mean[0].toFixed(3)}, {mean[1].toFixed(3)})</div>
            <div className="mt-1">危 锟?[{Sigma[0][0].toFixed(4)}, {Sigma[0][1].toFixed(4)}; {Sigma[1][0].toFixed(4)}, {Sigma[1][1].toFixed(4)}]</div>
            <div className="mt-2">閫夋嫨瑙掑害瑙傚療锛毼糭Y={projected.mu.toFixed(3)}, 蟽_Y={projected.sd.toFixed(3)}</div>
          </div>
          <div className="bg-white rounded p-3 text-xs">
            <label className="block mb-2">瑙掑害 胃: {angleDeg}掳</label>
            <input aria-label="Projection angle" type="range" min={-90} max={90} step={0.25} value={angleDeg} onChange={(e)=>setAngleDeg(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}


