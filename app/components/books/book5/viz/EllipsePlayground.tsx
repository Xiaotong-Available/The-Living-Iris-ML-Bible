'use client';
import React, { useMemo, useState, useEffect } from 'react';

// Simple interactive ellipse playground
export default function EllipsePlayground() {
  const [sigma1, setSigma1] = useState(0.83); // sqrt of 0.6856 ~ 0.828
  const [sigma2, setSigma2] = useState(0.435); // sqrt of 0.1899 ~ 0.435
  const [cov, setCov] = useState(-0.0424);

  const matrix = useMemo(() => {
    return [
      [sigma1 * sigma1, cov],
      [cov, sigma2 * sigma2]
    ];
  }, [sigma1, sigma2, cov]);

  const cx = 180, cy = 120, scale = 80;

  // sample random points inside ellipse for illustration (display-space coordinates)
  const [editable, setEditable] = useState(false);
  const initialPoints = useMemo(() => {
    const arr: { x: number; y: number }[] = [];
    for (let i = 0; i < 120; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random());
      const rx = Math.cos(angle) * r;
      const ry = Math.sin(angle) * r;
      arr.push({ x: rx * sigma1 * scale * 0.9, y: ry * sigma2 * scale * 0.9 });
    }
    return arr;
  }, []);
  const [points, setPoints] = useState(initialPoints);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [guidedSuccess, setGuidedSuccess] = useState(false);

  // empirical stats in display pixels
  const empirical = useMemo(() => {
    const n = points.length;
    if (n === 0) return { meanX: 0, meanY: 0, cov: 0, varX: 0, varY: 0, corr: 0 };
    const meanX = points.reduce((a, b) => a + b.x, 0) / n;
    const meanY = points.reduce((a, b) => a + b.y, 0) / n;
    let sxx = 0, syy = 0, sxy = 0;
    for (const p of points) {
      const dx = p.x - meanX;
      const dy = p.y - meanY;
      sxx += dx * dx;
      syy += dy * dy;
      sxy += dx * dy;
    }
    const varX = sxx / n;
    const varY = syy / n;
    const covXY = sxy / n;
    const corr = varX > 0 && varY > 0 ? covXY / Math.sqrt(varX * varY) : 0;
    return { meanX, meanY, cov: covXY, varX, varY, corr };
  }, [points]);

  useEffect(() => {
    setGuidedSuccess(empirical.corr > 0.4);
  }, [empirical.corr]);

  return (
    <div className="my-6 p-4 bg-white rounded-xl shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="font-bold text-slate-700">妞渾鎿嶅満锛氬崗鏂瑰樊涓庢き鍦嗙洿瑙傛紨锟?/h4>
          <div className="text-xs text-slate-500">鎷栧姩 蟽 锟?cov 鐪嬫き鍦嗗浣曞彉锟?/div>
        </div>
      </div>

      <div className="flex gap-6" role="group" aria-label="Ellipse playground controls">
        <div style={{ minWidth: 240 }}>
          <div className="text-xs mb-2">蟽锟?(鈭歷ar X锟?: {sigma1.toFixed(3)}</div>
          <input aria-label="Sigma one" type="range" min={0.1} max={2} step={0.01} value={sigma1} onChange={(e)=>setSigma1(Number(e.target.value))} onKeyDown={(e)=> {
            if (e.key === 'ArrowLeft') setSigma1(s => Math.max(0.1, +(s - 0.01).toFixed(2)));
            if (e.key === 'ArrowRight') setSigma1(s => Math.min(2, +(s + 0.01).toFixed(2)));
          }} />
          <div className="text-xs mb-2 mt-3">蟽锟?(鈭歷ar X锟?: {sigma2.toFixed(3)}</div>
          <input aria-label="Sigma two" type="range" min={0.1} max={2} step={0.01} value={sigma2} onChange={(e)=>setSigma2(Number(e.target.value))} onKeyDown={(e)=> {
            if (e.key === 'ArrowLeft') setSigma2(s => Math.max(0.1, +(s - 0.01).toFixed(2)));
            if (e.key === 'ArrowRight') setSigma2(s => Math.min(2, +(s + 0.01).toFixed(2)));
          }} />
          <div className="text-xs mb-2 mt-3">cov(X锟?X锟?: {cov.toFixed(4)}</div>
          <input aria-label="Covariance" type="range" min={-1} max={1} step={0.001} value={cov} onChange={(e)=>setCov(Number(e.target.value))} onKeyDown={(e)=> {
            if (e.key === 'ArrowLeft') setCov(c => +(c - 0.001).toFixed(4));
            if (e.key === 'ArrowRight') setCov(c => +(c + 0.001).toFixed(4));
          }} />
        </div>

        <div>
          <svg width={420} height={260}>
            <rect x="0" y="0" width="420" height="260" fill="transparent" />
            <line x1={cx-160} y1={cy} x2={cx+160} y2={cy} stroke="#f1f5f9" />
            <line x1={cx} y1={cy-100} x2={cx} y2={cy+100} stroke="#f1f5f9" />

            {/* draw ellipse by eigen-decomposition */}
            {(() => {
              // construct matrix
              const A = matrix;
              const a = A[0][0], b = A[0][1], d = A[1][1];
              const tr = a + d;
              const det = a*d - b*b;
              const disc = Math.max(0, tr*tr - 4*det);
              const sqrtDisc = Math.sqrt(disc);
              const l1 = (tr + sqrtDisc)/2;
              const l2 = (tr - sqrtDisc)/2;
              const ang = 0.5 * Math.atan2(2*b, a - d);
              const rx = Math.sqrt(Math.max(1e-6, l1)) * scale;
              const ry = Math.sqrt(Math.max(1e-6, l2)) * scale;
              const angDeg = ang * 180 / Math.PI;
              return (
                <g transform={`rotate(${-angDeg}, ${cx}, ${cy})`}>
                  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#2563eb" strokeWidth={2} opacity={0.9} />
                  {/* inner guide ellipses */}
                  <ellipse cx={cx} cy={cy} rx={rx*0.66} ry={ry*0.66} fill="none" stroke="#bfdbfe" strokeWidth={1} opacity={0.6} />
                </g>
              );
            })()}

            {/* illustrate random points (draggable when editable) */}
            {points.map((p, i) => {
              const x = cx + p.x;
              const y = cy + p.y;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={editable ? 4 : 2}
                  fill={editable ? '#ef4444' : '#0ea5a4'}
                  opacity={0.9}
                  style={{ cursor: editable ? 'grab' : 'default' }}
                  onPointerDown={(e) => {
                    if (!editable) return;
                    (e.target as Element).setPointerCapture((e as any).pointerId);
                    setDragIdx(i);
                  }}
                  onPointerUp={(e) => {
                    if (!editable) return;
                    try { (e.target as Element).releasePointerCapture((e as any).pointerId); } catch {}
                    setDragIdx(null);
                  }}
                  onPointerMove={(e) => {
                    if (dragIdx !== i || !editable) return;
                    const svg = (e.currentTarget as SVGCircleElement).ownerSVGElement!;
                    const rect = svg.getBoundingClientRect();
                    const offsetX = e.clientX - rect.left;
                    const offsetY = e.clientY - rect.top;
                    const newX = offsetX - cx;
                    const newY = offsetY - cy;
                    setPoints(prev => {
                      const copy = prev.slice();
                      copy[i] = { x: newX, y: newY };
                      return copy;
                    });
                  }}
                />
              );
            })}
            {/* draw empirical ellipse from empirical cov */}
            {(() => {
              const A = [
                [empirical.varX, empirical.cov],
                [empirical.cov, empirical.varY]
              ];
              const a = A[0][0], b = A[0][1], d = A[1][1];
              const tr = a + d;
              const det = a*d - b*b;
              const disc = Math.max(0, tr*tr - 4*det);
              const sqrtDisc = Math.sqrt(disc);
              const l1 = (tr + sqrtDisc)/2;
              const l2 = (tr - sqrtDisc)/2;
              const ang = 0.5 * Math.atan2(2*b, a - d);
              const rx = Math.sqrt(Math.max(1e-6, l1));
              const ry = Math.sqrt(Math.max(1e-6, l2));
              const angDeg = ang * 180 / Math.PI;
              return (
                <g transform={`rotate(${-angDeg}, ${cx + empirical.meanX}, ${cy + empirical.meanY})`}>
                  <ellipse cx={cx + empirical.meanX} cy={cy + empirical.meanY} rx={rx} ry={ry} fill="none" stroke="#111827" strokeWidth={1.5} opacity={0.9} />
                </g>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* controls */}
      <div className="mt-3 flex gap-3 items-center">
        <label className="text-xs inline-flex items-center gap-2">
          <input type="checkbox" checked={editable} onChange={(e)=>setEditable(e.target.checked)} />
          鍚敤鎷栨嫿鐐癸紙缁冧範锟?        </label>
        <div className="text-xs text-slate-600">褰撳墠鐩稿叧绯绘暟: {empirical.corr.toFixed(3)}</div>
        <div className="ml-auto text-xs">
          鎸囧缁冧範锛氭妸鐐规嫋鎴愪娇鐩稿叧绯绘暟 > 0.4锛堜娇妞渾鍚戝彸涓婂€炬枩锟?          {guidedSuccess ? <span className="ml-2 text-green-700 font-medium">瀹屾垚 锟?/span> : null}
        </div>
      </div>
    </div>
  );
}


