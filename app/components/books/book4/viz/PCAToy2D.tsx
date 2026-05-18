'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

function generateData(seed: number) {
  const rng = (s: number) => {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  const pts: [number, number][] = [];
  for (let i = 0; i < 100; i += 1) {
    const s = seed + i * 1.234;
    const x = 1.5 * (rng(s) - 0.5) + 0.8 * (rng(s + 33) - 0.5);
    const y = 0.4 * (rng(s + 99) - 0.5) + 1.6 * (rng(s + 17) - 0.5);
    pts.push([x, y]);
  }
  return pts;
}

function cov2(pts: [number, number][]) {
  const n = pts.length || 1;
  const mean = pts.reduce((s, p) => [s[0] + p[0], s[1] + p[1]], [0, 0]).map((x) => x / n) as [number, number];
  let c00 = 0; let c01 = 0; let c11 = 0;
  for (const [x, y] of pts) {
    const dx = x - mean[0];
    const dy = y - mean[1];
    c00 += dx * dx;
    c01 += dx * dy;
    c11 += dy * dy;
  }
  c00 /= n; c01 /= n; c11 /= n;
  return { mean, cov: [[c00, c01], [c01, c11]] as [[number, number], [number, number]] };
}

function eig2x2Sym(a: number, b: number, c: number) {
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
  const norm = (v: [number, number]) => {
    const n = Math.hypot(v[0], v[1]) || 1;
    return [v[0] / n, v[1] / n] as [number, number];
  };
  const v1 = norm(vec(l1));
  const v2 = norm(vec(l2));
  return { l1, l2, v1, v2 };
}

export default function PCAToy2D() {
  const [seed, setSeed] = useState(1);

  const data = useMemo(() => generateData(seed), [seed]);
  const { mean, cov } = useMemo(() => cov2(data), [data]);
  const eig = useMemo(() => eig2x2Sym(cov[0][0], cov[0][1], cov[1][1]), [cov]);

  return (
    <VizPanel title="PCA 主方向 (2D)" desc="协方差特征分解得到主轴，特征值表示方差/能量">
      <div className="control-bar">
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>重新采样数据</button>
        <div className="pill">λ₁ = {eig.l1.toFixed(3)}, λ₂ = {eig.l2.toFixed(3)}</div>
        <div className="pill">v₁ ≈ ({eig.v1[0].toFixed(2)}, {eig.v1[1].toFixed(2)})</div>
        <div className="pill">v₂ ≈ ({eig.v2[0].toFixed(2)}, {eig.v2[1].toFixed(2)})</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          {
            type: 'scatter',
            mode: 'markers',
            x: data.map((p) => p[0]),
            y: data.map((p) => p[1]),
            marker: { color: '#2563eb', size: 7 },
            name: '数据',
          },
          {
            type: 'scatter',
            mode: 'lines+markers',
            x: [mean[0], mean[0] + eig.v1[0] * Math.sqrt(eig.l1)],
            y: [mean[1], mean[1] + eig.v1[1] * Math.sqrt(eig.l1)],
            name: '主轴 v₁',
            line: { color: '#f59e0b', width: 4 },
            marker: { size: 7, color: '#f59e0b' },
          },
          {
            type: 'scatter',
            mode: 'lines+markers',
            x: [mean[0], mean[0] + eig.v2[0] * Math.sqrt(eig.l2)],
            y: [mean[1], mean[1] + eig.v2[1] * Math.sqrt(eig.l2)],
            name: '次轴 v₂',
            line: { color: '#22c55e', width: 4 },
            marker: { size: 7, color: '#22c55e' },
          },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-3, 3], zeroline: true, showgrid: false },
          yaxis: { range: [-3, 3], zeroline: true, showgrid: false, scaleanchor: 'x' },
          legend: { orientation: 'h', y: -0.2 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}
