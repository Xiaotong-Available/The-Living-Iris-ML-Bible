'use client';
import React, { useMemo, useState } from 'react';

// Minimal iris sepal data (copied)
const irisData = {
  sepalLength: [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9],
  sepalWidth: [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0],
  species: Array(50).fill('setosa').concat(Array(50).fill('versicolor')).concat(Array(50).fill('virginica'))
};

// Covariance matrix (from chapter)
const SIGMA = {
  a: 0.6856, // sigma11
  b: -0.0424, // sigma12
  d: 0.1899 // sigma22
};

function rotateMatrix(thetaRad: number) {
  const c = Math.cos(thetaRad);
  const s = Math.sin(thetaRad);
  return [
    [c, -s],
    [s, c]
  ];
}

function mult2x2(A: number[][], B: number[][]) {
  return [
    [A[0][0]*B[0][0] + A[0][1]*B[1][0], A[0][0]*B[0][1] + A[0][1]*B[1][1]],
    [A[1][0]*B[0][0] + A[1][1]*B[1][0], A[1][0]*B[0][1] + A[1][1]*B[1][1]]
  ];
}

function transpose2x2(A: number[][]) {
  return [
    [A[0][0], A[1][0]],
    [A[0][1], A[1][1]]
  ];
}

function sigmaNewFromV(V: number[][]) {
  const Sigma = [
    [SIGMA.a, SIGMA.b],
    [SIGMA.b, SIGMA.d]
  ];
  const Vt = transpose2x2(V);
  return mult2x2(mult2x2(Vt, Sigma), V);
}

function eigen2x2(A: number[][]) {
  const a = A[0][0], b = A[0][1], d = A[1][1];
  const tr = a + d;
  const det = a*d - b*b;
  const disc = Math.max(0, tr*tr - 4*det);
  const sqrtDisc = Math.sqrt(disc);
  const l1 = (tr + sqrtDisc)/2;
  const l2 = (tr - sqrtDisc)/2;
  // angle of principal axis: 0.5 * atan2(2b, a - d)
  const angle = 0.5 * Math.atan2(2*b, a - d);
  return { vals: [l1, l2], angle };
}

export default function ProjectionAnimationPlay() {
  const [angleDeg, setAngleDeg] = useState(30);
  const theta = (angleDeg * Math.PI) / 180;
  const [probeEnabled, setProbeEnabled] = useState(false);
  const [probePos, setProbePos] = useState<{ x: number; y: number } | null>(null);

  const mean = useMemo(() => {
    const n = irisData.sepalLength.length;
    const mx = irisData.sepalLength.reduce((a,b)=>a+b,0)/n;
    const my = irisData.sepalWidth.reduce((a,b)=>a+b,0)/n;
    return [mx, my];
  }, []);

  const centered = useMemo(() => {
    const n = irisData.sepalLength.length;
    const out: { x:number, y:number, s:string }[] = [];
    for (let i=0;i<n;i++){
      out.push({
        x: irisData.sepalLength[i] - mean[0],
        y: irisData.sepalWidth[i] - mean[1],
        s: irisData.species[i]
      });
    }
    return out;
  }, [mean]);

  const V = useMemo(()=> rotateMatrix((angleDeg * Math.PI)/180), [angleDeg]);
  const SigmaNew = useMemo(()=> sigmaNewFromV(V), [V]);
  const eig = useMemo(()=> eigen2x2(SigmaNew), [SigmaNew]);

  // transformed points Y = X_c * V
  const transformed = useMemo(()=> {
    return centered.map(p => {
      const x = p.x * V[0][0] + p.y * V[1][0];
      const y = p.x * V[0][1] + p.y * V[1][1];
      return { x, y, s: p.s };
    });
  }, [centered, V]);

  const scale = 32; // pixels per unit
  const cx = 200, cy = 140;

  const presets = [
    { angle: 30, label: '30掳' },
    { angle: 45, label: '45掳' },
    { angle: -30, label: '-30掳' },
    { angle: -4.85, label: 'PCA (-4.85掳)' }
  ];
  const isPCA = Math.abs(angleDeg - (-4.85)) < 0.5;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!probeEnabled) return;
    const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    // convert to data coords in transformed space
    const dataX = (offsetX - cx) / scale;
    const dataY = (cy - offsetY) / scale;
    setProbePos({ x: dataX, y: dataY });
  };

  return (
    <div className="my-6 p-4 bg-white rounded-xl shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="font-bold text-slate-700">鎶曞奖瑙嗚鍔ㄧ敾锛氭棆杞煩闃典笌鍗忔柟宸彉锟?/h4>
          <div className="text-xs text-slate-500">婊戝姩胃鏌ョ湅 危_new = V岬€危V銆佹姇褰辨暎鐐逛笌妞渾鍙樺寲</div>
        </div>
      </div>

      <div className="flex gap-6" role="group" aria-label="Projection animation controls" tabIndex={0} onKeyDown={(e) => {
        // keyboard shortcuts for angle adjustment when container focused
        if (e.key === 'ArrowLeft') { setAngleDeg(a => Math.max(-90, a - 0.5)); }
        if (e.key === 'ArrowRight') { setAngleDeg(a => Math.min(90, a + 0.5)); }
        if (e.key === 'Home') { setAngleDeg(-90); }
        if (e.key === 'End') { setAngleDeg(90); }
        if (e.key === 'p') { setProbeEnabled(p => !p); } // toggle probe with 'p'
      }}>
        <div>
          <div className="mb-2 text-sm">瑙掑害 胃: {angleDeg.toFixed(2)}掳</div>
          <input
            aria-label="Rotation angle theta"
            role="slider"
            type="range"
            min={-90}
            max={90}
            step={0.25}
            value={angleDeg}
            onChange={(e)=>setAngleDeg(Number(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setAngleDeg(a => Math.max(-90, a - 0.25));
              if (e.key === 'ArrowRight') setAngleDeg(a => Math.min(90, a + 0.25));
            }}
          />
          <div className="flex gap-2 mt-2">
            {presets.map(p => (
              <button key={p.angle} onClick={()=>setAngleDeg(p.angle)} className="px-2 py-1 bg-slate-100 rounded text-xs" aria-label={`Set angle to ${p.label}`}>{p.label}</button>
            ))}
          </div>

          <div className="mt-4 bg-slate-50 rounded p-3 text-xs">
            <div className="font-medium mb-1">鏃嬭浆鐭╅樀 V</div>
            <div className="font-mono text-sm">
              [{V[0][0].toFixed(3)}, {V[0][1].toFixed(3)}]<br/>
              [{V[1][0].toFixed(3)}, {V[1][1].toFixed(3)}]
            </div>
          </div>

          <div className="mt-3 bg-slate-50 rounded p-3 text-xs">
            <div className="font-medium mb-1">鏃嬭浆鍚庡崗鏂瑰樊 危_new = V岬€危V</div>
            <div className="font-mono text-sm">
              [{SigmaNew[0][0].toFixed(4)}, {SigmaNew[0][1].toFixed(4)}]<br/>
              [{SigmaNew[1][0].toFixed(4)}, {SigmaNew[1][1].toFixed(4)}]
            </div>
            <div className="mt-2 text-[12px]">
              Eigenvalues: 位1={eig.vals[0].toFixed(4)}, 位2={eig.vals[1].toFixed(4)}<br/>
              Principal angle: {(eig.angle*180/Math.PI).toFixed(2)}掳
            </div>
            {isPCA && (
              <div className="mt-2 bg-red-100 text-red-700 rounded p-2 text-xs font-medium">
                锟?褰撳墠锟?PCA 鏈€浼樿搴︼紙鍗忔柟宸繎浼煎瑙掞級
              </div>
            )}
          </div>
          
          <div className="mt-3 bg-slate-50 rounded p-3 text-xs">
            <div className="font-medium mb-1">鎶曞奖鎺㈤拡锛堢偣鍑诲浘褰㈡斁缃級</div>
            <div className="text-xs mb-2">鍚敤鎶曞奖鎺㈤拡鍚庯紝鐐瑰嚮鍥惧舰浠绘剰浣嶇疆鏌ョ湅璇ョ偣鍦ㄧ涓€涓绘柟鍚戜笂鐨勬姇褰憋拷?/div>
            <div className="flex gap-2">
              <button onClick={() => setProbeEnabled(p => !p)} aria-pressed={probeEnabled} aria-label="Toggle projection probe" className={`px-2 py-1 rounded text-xs ${probeEnabled ? 'bg-green-200' : 'bg-slate-100'}`}>
                {probeEnabled ? '鍏抽棴鎺㈤拡' : '鍚敤鎺㈤拡'}
              </button>
              <button onClick={() => setProbePos(null)} className="px-2 py-1 bg-slate-100 rounded text-xs">娓呴櫎鎺㈤拡</button>
            </div>
            {probePos && (
              <div className="mt-2 font-mono text-xs">
                鐐瑰潗锟?(x, y): ({probePos.x.toFixed(3)}, {probePos.y.toFixed(3)})<br/>
                鍦ㄧ涓€鏂瑰悜鐨勬姇褰憋拷? {probePos.x.toFixed(3)}
              </div>
            )}
          </div>
        </div>

        <div>
          <svg width={420} height={300} style={{ background: '#fff', borderRadius: 8 }} onClick={handleSvgClick}>
            <rect x="0" y="0" width="420" height="300" fill="#ffffff" />
            {/* axes center */}
            <line x1={cx-180} y1={cy} x2={cx+180} y2={cy} stroke="#edeff2" />
            <line x1={cx} y1={cy-120} x2={cx} y2={cy+120} stroke="#edeff2" />

            {/* scatter points (transformed) */}
            {transformed.map((p, idx) => {
              const px = cx + p.x * scale;
              const py = cy - p.y * scale;
              const color = p.s === 'setosa' ? '#3b82f6' : p.s === 'versicolor' ? '#f59e0b' : '#10b981';
              return <circle key={idx} cx={px} cy={py} r={2} fill={color} opacity={0.9} />;
            })}

            {/* probe visualization: point, projection line and projected point */}
            {probePos && (
              (() => {
                const px = cx + probePos.x * scale;
                const py = cy - probePos.y * scale;
                const projX = cx + probePos.x * scale;
                const projY = cy;
                return (
                  <g key="probe">
                    <line x1={px} y1={py} x2={projX} y2={projY} stroke="#111827" strokeDasharray="4 3" opacity={0.8} />
                    <circle cx={px} cy={py} r={4} fill="#111827" opacity={0.9} />
                    <circle cx={projX} cy={projY} r={3} fill="#ef4444" opacity={0.95} />
                  </g>
                );
              })()
            )}

            {/* draw ellipse for 危_new centered at (cx,cy) */}
            {(() => {
              const [l1, l2] = eig.vals;
              const a = Math.sqrt(Math.max(0, l1)) * scale * 2; // factor for visibility
              const b = Math.sqrt(Math.max(0, l2)) * scale * 2;
              const angDeg = eig.angle * 180 / Math.PI;
              return (
                <g transform={`rotate(${ -angDeg }, ${cx}, ${cy})`}>
                  <ellipse cx={cx} cy={cy} rx={a} ry={b} fill="none" stroke="#9f7aea" strokeWidth={2} opacity={0.9} />
                </g>
              );
            })()}
          </svg>
        </div>
      </div>
    </div>
  );
}


