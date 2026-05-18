'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function mul(mat: number[][], v: [number, number]): [number, number] {
  return [mat[0][0] * v[0] + mat[0][1] * v[1], mat[1][0] * v[0] + mat[1][1] * v[1]];
}

function svd2x2(a: number, b: number, c: number, d: number) {
  // via eigen of A^T A
  const ata = [
    [a * a + c * c, a * b + c * d],
    [a * b + c * d, b * b + d * d],
  ];
  const tr = ata[0][0] + ata[1][1];
  const det = ata[0][0] * ata[1][1] - ata[0][1] * ata[1][0];
  const disc = Math.max(0, tr * tr / 4 - det);
  const s = Math.sqrt(disc);
  const s1 = Math.sqrt(Math.max(0, tr / 2 + s));
  const s2 = Math.sqrt(Math.max(0, tr / 2 - s));
  const vec = (lam: number): [number, number] => {
    if (Math.abs(ata[0][1]) > 1e-8) return [ata[0][1], lam - ata[0][0]];
    if (Math.abs(ata[0][0] - lam) > 1e-8) return [1, 0];
    return [0, 1];
  };
  const norm = (v: [number, number]) => {
    const n = Math.hypot(v[0], v[1]) || 1;
    return [v[0] / n, v[1] / n] as [number, number];
  };
  const v1 = norm(vec(s1 * s1));
  const v2 = norm(vec(s2 * s2));
  // u_k = A v_k / sigma_k
  const u1 = s1 > 1e-8 ? norm(mul([[a, b], [c, d]], v1).map((x) => x / s1) as [number, number]) : [1, 0] as [number, number];
  const u2 = s2 > 1e-8 ? norm(mul([[a, b], [c, d]], v2).map((x) => x / s2) as [number, number]) : [0, 1] as [number, number];
  return { s1, s2, v1, v2, u1, u2 };
}

export default function SVD2D() {
  const [a, setA] = useState(1.2);
  const [b, setB] = useState(0.3);
  const [c, setC] = useState(-0.4);
  const [d, setD] = useState(1.1);

  const svd = useMemo(() => svd2x2(a, b, c, d), [a, b, c, d]);

  const ellipse = useMemo(() => {
    const pts: [number, number][] = [];
    for (let t = 0; t <= 360; t += 4) {
      const rad = (t * Math.PI) / 180;
      const v: [number, number] = [Math.cos(rad), Math.sin(rad)];
      const p = mul([[a, b], [c, d]], v);
      pts.push(p);
    }
    return pts;
  }, [a, b, c, d]);

  return (
    <VizPanel title="2D SVD 几何" desc="A=UΣVᵀ：V 为输入主方向，Σ 为尺度，U 为输出主方向；单位圆→椭圆">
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
        <div className="control-group">
          <span className="control-label">d</span>
          <input type="range" min={-2} max={2} step={0.05} value={d} onChange={(e) => setD(+e.target.value)} />
        </div>
        <div className="pill">σ₁ = {svd.s1.toFixed(3)}, σ₂ = {svd.s2.toFixed(3)}</div>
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
            x: [0, svd.v1[0]],
            y: [0, svd.v1[1]],
            name: 'v₁（输入主轴）',
            line: { color: '#2563eb', width: 4, dash: 'dot' },
            marker: { size: 7, color: '#2563eb' },
            text: ['', 'v₁'],
            textposition: 'top right',
          },
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, svd.v2[0]],
            y: [0, svd.v2[1]],
            name: 'v₂',
            line: { color: '#22c55e', width: 4, dash: 'dot' },
            marker: { size: 7, color: '#22c55e' },
            text: ['', 'v₂'],
            textposition: 'top right',
          },
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, svd.u1[0] * svd.s1],
            y: [0, svd.u1[1] * svd.s1],
            name: 'σ₁u₁（输出主轴）',
            line: { color: '#f59e0b', width: 4 },
            marker: { size: 7, color: '#f59e0b' },
            text: ['', 'σ₁u₁'],
            textposition: 'top right',
          },
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, svd.u2[0] * svd.s2],
            y: [0, svd.u2[1] * svd.s2],
            name: 'σ₂u₂',
            line: { color: '#a855f7', width: 4 },
            marker: { size: 7, color: '#a855f7' },
            text: ['', 'σ₂u₂'],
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





