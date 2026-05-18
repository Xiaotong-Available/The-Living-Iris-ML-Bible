'use client';
import React, { useMemo, useState } from 'react';

// Iris sepal arrays (same as other components)
const sepalLength = [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9];
const sepalWidth = [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0];

function eig2(A:number[][]){
  const a=A[0][0], b=A[0][1], d=A[1][1];
  const tr=a+d; const det=a*d - b*b; const disc=Math.max(0,tr*tr-4*det); const sd=Math.sqrt(disc);
  const l1=(tr+sd)/2, l2=(tr-sd)/2;
  const ang=0.5*Math.atan2(2*b, a-d);
  return {vals:[l1,l2], angle:ang};
}

export default function OrthogonalProjectionFigurePlay(){
  const [thetaDeg, setThetaDeg] = useState(0);
  const theta = thetaDeg * Math.PI / 180;
  const V = [[Math.cos(theta), -Math.sin(theta)],[Math.sin(theta), Math.cos(theta)]];

  const X = useMemo(()=> sepalLength.map((v,i)=> [v, sepalWidth[i]]), []);
  const mean = useMemo(()=> {
    const n=X.length; const sx=X.reduce((s,p)=>s+p[0],0)/n; const sy=X.reduce((s,p)=>s+p[1],0)/n; return [sx,sy];
  },[X]);
  const Sigma = useMemo(()=> {
    const n=X.length; const mu=mean;
    let s00=0,s01=0,s11=0;
    for(const p of X){ const dx=p[0]-mu[0]; const dy=p[1]-mu[1]; s00+=dx*dx; s01+=dx*dy; s11+=dy*dy; }
    return [[s00/n, s01/n],[s01/n, s11/n]];
  },[X,mean]);

  // Y = X * V
  const Y = useMemo(()=> X.map(p => {
    const y0 = p[0]*V[0][0] + p[1]*V[1][0];
    const y1 = p[0]*V[0][1] + p[1]*V[1][1];
    return [y0,y1];
  }), [X, V]);

  const SigmaY = useMemo(()=> {
    const n=Y.length; const my0=Y.reduce((s,p)=>s+p[0],0)/n; const my1=Y.reduce((s,p)=>s+p[1],0)/n;
    let s00=0,s01=0,s11=0;
    for(const p of Y){ const dx=p[0]-my0; const dy=p[1]-my1; s00+=dx*dx; s01+=dx*dy; s11+=dy*dy; }
    return [[s00/n, s01/n],[s01/n, s11/n]];
  }, [Y]);

  const eigX = useMemo(()=> eig2(Sigma), [Sigma]);
  const eigY = useMemo(()=> eig2(SigmaY), [SigmaY]);

  // visual params
  const width=820, height=420, cx=320, cy=200, scale=38;

  return (
    <div className="my-6 p-4 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="font-bold text-slate-700">姝ｄ氦绯绘姇褰变氦浜掞紙14.4 琛ュ浘锟?/h4>
          <div className="text-xs text-slate-500">鍒囨崲 V 鏌ョ湅 Y = XV 鍦ㄦ柊鍧愭爣绯讳笅鐨勫垎甯冧笌鍗忔柟锟?/div>
        </div>
        <div className="flex items-center gap-2">
          {[0,30,45,75,-5,-4.85,90].map(a => (
            <button key={a} onClick={()=>setThetaDeg(a)} className="px-2 py-1 bg-slate-100 rounded text-xs">{a}掳</button>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <div>
          <svg width={width} height={height} role="img" aria-label="Orthogonal projection">
            <defs>
              <linearGradient id="gfill" x1="0" x2="1"><stop offset="0" stopColor="#e6f2ff"/><stop offset="1" stopColor="#dbeeff" stopOpacity="0.6"/></linearGradient>
            </defs>
            <rect x="0" y="0" width={width} height={height} fill="#fff"/>
            {/* ellipses (original) */}
            {([1,2,3]).map((d,idx)=>{
              const [l1,l2]=eigX.vals; const ang = eigX.angle;
              const rx = Math.sqrt(l1)*d*scale, ry = Math.sqrt(l2)*d*scale; const angDeg = ang*180/Math.PI;
              return <g key={d} transform={`translate(${cx},${cy}) rotate(${-angDeg})`}><ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke={idx===1?'#0b1226':'#203040'} strokeWidth={idx===1?2.2:1} opacity={0.9}/></g>;
            })}

            {/* points */}
            {X.map((p,i)=>{
              const x = cx + (p[0]-mean[0])*scale;
              const y = cy - (p[1]-mean[1])*scale;
              return <circle key={i} cx={x} cy={y} r={4} fill="#1e40af" stroke="#fff" strokeWidth={1} />;
            })}

            {/* axes lines */}
            <line x1={0} y1={cy} x2={width} y2={cy} stroke="#eef2f7" />
            <line x1={cx} y1={0} x2={cx} y2={height} stroke="#eef2f7" />

            {/* projection lines to new coords (Y) */}
            {Y.map((p,i)=>{
              const ox = cx + (X[i][0]-mean[0])*scale;
              const oy = cy - (X[i][1]-mean[1])*scale;
              const px = cx + (p[0]-mean[0])*scale;
              const py = cy - (p[1]-mean[1])*scale;
              return <line key={'l'+i} x1={ox} y1={oy} x2={px} y2={py} stroke="#9aa3ad" strokeWidth={0.6} opacity={0.7} />;
            })}

            {/* Y points (projected) with darker fill */}
            {Y.map((p,i)=>{
              const px = cx + (p[0]-mean[0])*scale;
              const py = cy - (p[1]-mean[1])*scale;
              return <circle key={'y'+i} cx={px} cy={py} r={3} fill="#ef4444" opacity={0.9} />;
            })}

            {/* small legend labels */}
            <text x={cx-10} y={cy- (Math.sqrt(eigX.vals[0])*scale) - 16} fill="#0b1226" fontSize={13} fontWeight={600}>E(X)</text>
            <text x={cx+ (Math.sqrt(eigX.vals[1])*scale)+8} y={cy- (Math.sqrt(eigX.vals[1])*scale)+6} fill="#203040" fontSize={12}>危_X</text>
          </svg>
        </div>

        <div style={{minWidth:340}}>
          <div className="bg-white rounded p-3 mb-3 text-xs">
            <div>鍧囷拷?渭 = ({mean[0].toFixed(3)}, {mean[1].toFixed(3)})</div>
            <div className="mt-1">危 锟?[{Sigma[0][0].toFixed(4)}, {Sigma[0][1].toFixed(4)}; {Sigma[1][0].toFixed(4)}, {Sigma[1][1].toFixed(4)}]</div>
            <div className="mt-2">鍦ㄦ浜ょ郴 V 涓紝Y = XV锟?危_Y 锟?[{SigmaY[0][0].toFixed(3)}, {SigmaY[0][1].toFixed(3)}; {SigmaY[1][0].toFixed(3)}, {SigmaY[1][1].toFixed(3)}]</div>
          </div>
          <div className="bg-white rounded p-3 text-xs">
            <label className="block mb-2">瑙掑害 胃: {thetaDeg}掳</label>
            <input aria-label="Orthogonal projection angle" type="range" min={-90} max={90} step={0.25} value={thetaDeg} onChange={(e)=>setThetaDeg(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}


