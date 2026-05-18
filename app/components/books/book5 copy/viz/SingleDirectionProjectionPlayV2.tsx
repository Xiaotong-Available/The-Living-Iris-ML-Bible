'use client';
import { useState, useMemo } from 'react';

// Iris sepal data
const sepalLength = [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9];
const sepalWidth = [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0];

function kde(values: number[], xs: number[], bandwidth: number) {
  const n = values.length;
  const invSqrt2pi = 1 / Math.sqrt(2 * Math.PI);
  return xs.map((x) => {
    let s = 0;
    for (let i = 0; i < n; i++) {
      const u = (x - values[i]) / bandwidth;
      s += Math.exp(-0.5 * u * u) * invSqrt2pi / bandwidth;
    }
    return s / n;
  });
}

export default function SingleDirectionProjectionPlayV2() {
  const [angle, setAngle] = useState(0);
  const theta = (angle * Math.PI) / 180;
  const v1 = Math.cos(theta);
  const v2 = Math.sin(theta);

  const projected = useMemo(() => {
    const n = Math.min(sepalLength.length, sepalWidth.length);
    const arr: number[] = [];
    for (let i = 0; i < n; i++) {
      arr.push(v1 * sepalLength[i] + v2 * sepalWidth[i]);
    }
    return arr;
  }, [angle]);

  const muY = useMemo(() => projected.reduce((a,b)=>a+b,0)/projected.length, [projected]);
  const varY = useMemo(() => {
    const m = muY;
    return projected.reduce((s,x)=>s + (x-m)*(x-m),0)/projected.length;
  }, [projected, muY]);
  const stdY = Math.sqrt(Math.max(0,varY));

  const presetAngles = [
    { angle: 0, name: '0掳 (x锟?' },
    { angle: 5, name: '5掳' },
    { angle: 45, name: '45掳' },
    { angle: 75, name: '75掳' },
    { angle: 90, name: '90掳 (y锟?' },
    { angle: -5, name: '-5掳' },
  ];

  const xMin = Math.min(...projected);
  const xMax = Math.max(...projected);
  const xs = [];
  const N = 80;
  for (let i=0;i<N;i++) xs.push(xMin + (i/(N-1))*(xMax - xMin || 1));
  const sd = Math.sqrt(projected.reduce((s,x)=>s+(x-muY)*(x-muY),0)/projected.length);
  const bw = sd * 1.06 * Math.pow(projected.length, -0.2) || (xMax-xMin)/10 || 0.1;
  const dens = kde(projected, xs, bw);
  const maxD = Math.max(...dens);

  const width = 560, height = 300;
  const padding = 40;
  const plotW = width - padding*2;
  const plotH = height - padding*2;
  const toScreenX = (x:number) => padding + ((x - xMin)/(xMax - xMin || 1))*plotW;
  const toScreenY = (y:number) => padding + (1 - y/maxD)*(plotH/3);

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">鍗曟柟鍚戞姇褰憋紙浜掑姩鐗堬級</h3>
        <p className="text-sm text-slate-500">婊戝姩瑙掑害鏌ョ湅鎶曞奖绾裤€佹姇褰卞垎甯冿紙渭_Y / 蟽_Y锟?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鎶曞奖瑙掑害</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">瑙掑害 胃: {angle}掳</label>
                <input aria-label="Single direction angle" type="range" min="-90" max="90" value={angle} onChange={(e)=>setAngle(Number(e.target.value))} className="w-full" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {presetAngles.map(p => (
                  <button key={p.angle} onClick={()=>setAngle(p.angle)} className={`px-2 py-1 rounded text-xs ${angle===p.angle?'bg-cyan-500 text-white':'bg-slate-100'}`}>{p.name}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-xs text-cyan-700">
              <strong>鍚戦噺 v锟?/strong>
              <div className="font-mono bg-white rounded p-2 text-[10px]">v = [{v1.toFixed(3)}, {v2.toFixed(3)}]</div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700">
              <strong>鎶曞奖缁熻</strong>
              <div className="font-mono bg-white rounded p-2 text-[10px]">渭_Y = {muY.toFixed(4)}<br/>蟽_Y = {stdY.toFixed(4)}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <svg width={width} height={height} role="img" aria-label="Projection visualization">
            <rect x="0" y="0" width={width} height={height} fill="#fff" />

            <g transform={`translate(${padding+plotW*0.25}, ${padding})`}>
              {sepalLength.map((x1, i) => {
                const x2 = sepalWidth[i];
                const sx = (x1 - Math.min(...sepalLength)) / (Math.max(...sepalLength)-Math.min(...sepalLength) || 1) * plotW*0.5 + 20;
                const sy = (1 - (x2 - Math.min(...sepalWidth)) / (Math.max(...sepalWidth)-Math.min(...sepalWidth) || 1)) * plotH;
                return <circle key={i} cx={sx} cy={sy} r={3} fill="#1e40af" opacity={0.9} />;
              })}
              {sepalLength.map((x1,i) => {
                const x2 = sepalWidth[i];
                const yval = v1 * x1 + v2 * x2;
                const px = toScreenX(yval);
                const scatterX = (x1 - Math.min(...sepalLength)) / (Math.max(...sepalLength)-Math.min(...sepalLength) || 1) * plotW*0.5 + 20;
                const scatterY = (1 - (x2 - Math.min(...sepalWidth)) / (Math.max(...sepalWidth)-Math.min(...sepalWidth) || 1)) * plotH;
                return <line key={'l'+i} x1={scatterX} y1={scatterY} x2={px} y2={padding+plotH+20} stroke="#9ca3af" strokeWidth={0.6} opacity={0.6} />;
              })}
            </g>

            <g>
              <line x1={padding} y1={padding+plotH+20} x2={padding+plotW} y2={padding+plotH+20} stroke="#e6eef8" />
              <path d={dens.map((d,idx)=>{
                const x = toScreenX(xs[idx]);
                const y = padding + plotH + 20 - (d/maxD)*(plotH*0.3);
                return `${idx===0?'M':'L'} ${x} ${y}`;
              }).join(' ')} stroke="#2563eb" fill="none" strokeWidth={1.4} opacity={0.9}/>
              {projected.map((pv, i) => <circle key={'p'+i} cx={toScreenX(pv)} cy={padding+plotH+20} r={2} fill="#1e40af" opacity={0.9} />)}
              <line x1={toScreenX(muY)} y1={padding+plotH+16} x2={toScreenX(muY)} y2={padding+plotH+24} stroke="#ef4444" strokeWidth={2}/>
              <text x={toScreenX(muY)+6} y={padding+plotH+24} fontSize={12} fill="#ef4444">渭_Y</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锟?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>鎶曞奖鍚戦噺 v = [cos(胃), sin(胃)] 瀹氫箟鎶曞奖鏂瑰悜</li>
          <li>鎶曞奖鏁版嵁 y = v岬€蠂锛屽皢浜岀淮鏁版嵁鏄犲皠鍒颁竴锟?/li>
          <li>渭_Y 锟?蟽_Y 鍦ㄥ浘涓爣娉紙渭_Y 鍦ㄥ簳杞达級</li>
          <li>鎷栧姩瑙掑害骞惰瀵熸姇褰辩嚎銆佹姇褰卞垎甯冧笌 渭_Y/蟽_Y 鐨勫彉锟?/li>
        </ul>
      </div>
    </div>
  );
}

