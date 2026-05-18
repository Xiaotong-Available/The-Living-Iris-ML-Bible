'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function eig2x2Sym(a: number, b: number, c: number) {
  // matrix [[a, b],[b, c]]
  const tr = a + c;
  const det = a * c - b * b;
  const disc = Math.max(0, tr * tr / 4 - det);
  const s = Math.sqrt(disc);
  const l1 = tr / 2 + s;
  const l2 = tr / 2 - s;
  const vec = (lam: number): [number, number] => {
    if (Math.abs(b) > 1e-8) return [b, lam - a];
    if (Math.abs(a - lam) > 1e-8) return [1, 0];
    return [0, 1];
  };
  const normalize = (v: [number, number]) => {
    const n = Math.hypot(v[0], v[1]) || 1;
    return [v[0] / n, v[1] / n] as [number, number];
  };
  const v1 = normalize(vec(l1));
  const v2 = normalize(vec(l2));
  return { l1, l2, v1, v2 };
}

export default function SymEigen2D() {
  const [a, setA] = useState(1.2);
  const [b, setB] = useState(0.4);
  const [c, setC] = useState(0.8);

  const eig = useMemo(() => eig2x2Sym(a, b, c), [a, b, c]);

  const ellipse = useMemo(() => {
    const pts: [number, number][] = [];
    for (let t = 0; t <= 360; t += 4) {
      const rad = (t * Math.PI) / 180;
      const v: [number, number] = [Math.cos(rad), Math.sin(rad)];
      const x = a * v[0] + b * v[1];
      const y = b * v[0] + c * v[1];
      pts.push([x, y]);
    }
    return pts;
  }, [a, b, c]);

  return (
    <VizPanel title="对称 2×2 的特征轴" desc="矩阵 [[a,b],[b,c]]：特征值为椭圆主轴缩放，特征向量为主轴方向">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">a</span>
          <input type="range" min={-2} max={2} step={0.05} value={a} onChange={(e) => setA(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">b</span>
          <input type="range" min={-2} max={2} step={0.05} value={b} onChange={(e) => setB(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">c</span>
          <input type="range" min={-2} max={2} step={0.05} value={c} onChange={(e) => setC(+e.target.value)} />
        </div>
        <div className="pill">λ₁ = {eig.l1.toFixed(3)}, λ₂ = {eig.l2.toFixed(3)}</div>
        <div className="pill">v₁ ≈ ({eig.v1[0].toFixed(2)}, {eig.v1[1].toFixed(2)}), v₂ ≈ ({eig.v2[0].toFixed(2)}, {eig.v2[1].toFixed(2)})</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          {
            type: 'scatter',
            mode: 'lines',
            x: ellipse.map((p) => p[0]),
            y: ellipse.map((p) => p[1]),
            name: 'A·单位圆',
            line: { color: '#94a3b8', width: 3 },
            fill: 'toself',
            fillcolor: 'rgba(148,163,184,0.15)',
          },
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, eig.v1[0] * eig.l1],
            y: [0, eig.v1[1] * eig.l1],
            name: 'λ₁, v₁',
            line: { color: '#2563eb', width: 4 },
            marker: { color: '#2563eb', size: 8 },
            text: ['', 'λ₁ v₁'],
            textposition: 'top right',
          },
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, eig.v2[0] * eig.l2],
            y: [0, eig.v2[1] * eig.l2],
            name: 'λ₂, v₂',
            line: { color: '#f59e0b', width: 4 },
            marker: { color: '#f59e0b', size: 8 },
            text: ['', 'λ₂ v₂'],
            textposition: 'top right',
          },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-4, 4], zeroline: true, showgrid: false },
          yaxis: { range: [-4, 4], zeroline: true, showgrid: false, scaleanchor: 'x' },
          legend: { orientation: 'h', y: -0.2 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}





