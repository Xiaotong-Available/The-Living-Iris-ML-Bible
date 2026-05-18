'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function generateData(seed: number) {
  const rng = (s: number) => {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  const pts: [number, number][] = [];
  for (let i = 0; i < 80; i += 1) {
    const base = i < 40 ? [1.5, 1] : [-1, -1.2];
    const s = seed + i * 1.234;
    const dx = (rng(s) - 0.5) * 0.8;
    const dy = (rng(s + 99) - 0.5) * 0.8;
    pts.push([base[0] + dx, base[1] + dy]);
  }
  return pts;
}

function dot(a: [number, number], b: [number, number]) {
  return a[0] * b[0] + a[1] * b[1];
}

function norm(v: [number, number]) {
  return Math.hypot(v[0], v[1]);
}

export default function ProjectionCompare() {
  const [theta1, setTheta1] = useState(20);
  const [theta2, setTheta2] = useState(80);
  const [seed, setSeed] = useState(2);

  const dir = (deg: number) => {
    const r = (deg * Math.PI) / 180;
    return [Math.cos(r), Math.sin(r)] as [number, number];
  };

  const d1 = useMemo(() => dir(theta1), [theta1]);
  const d2 = useMemo(() => dir(theta2), [theta2]);
  const data = useMemo(() => generateData(seed), [seed]);

  const proj = (d: [number, number]) => {
    const vals = data.map((p) => dot(p, d));
    const pts = vals.map((v) => [v * d[0], v * d[1]] as [number, number]);
    const errs = data.map((p, idx) => norm([p[0] - pts[idx][0], p[1] - pts[idx][1]]));
    const avgErr = errs.reduce((s, v) => s + v, 0) / errs.length;
    return { vals, pts, avgErr };
  };

  const p1 = useMemo(() => proj(d1), [d1, data]);
  const p2 = useMemo(() => proj(d2), [d2, data]);

  return (
    <VizPanel title="方向对比" desc="同时查看两种投影方向的结果与误差对比">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">方向1 θ₁ (°)</span>
          <input type="range" min={-180} max={180} step={1} value={theta1} onChange={(e) => setTheta1(+e.target.value)} />
          <span className="control-label">{theta1}°</span>
        </div>
        <div className="control-group">
          <span className="control-label">方向2 θ₂ (°)</span>
          <input type="range" min={-180} max={180} step={1} value={theta2} onChange={(e) => setTheta2(+e.target.value)} />
          <span className="control-label">{theta2}°</span>
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>重新采样数据</button>
        <div className="pill">avg err θ₁: {p1.avgErr.toFixed(3)} | avg err θ₂: {p2.avgErr.toFixed(3)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 340 }}
        data={[
          { type: 'scatter', mode: 'markers', x: data.map((p) => p[0]), y: data.map((p) => p[1]), name: '原始点', marker: { color: '#2563eb', size: 7 } },
          { type: 'scatter', mode: 'markers', x: p1.pts.map((p) => p[0]), y: p1.pts.map((p) => p[1]), name: '投影 θ₁', marker: { color: '#f59e0b', size: 7, symbol: 'x' } },
          { type: 'scatter', mode: 'markers', x: p2.pts.map((p) => p[0]), y: p2.pts.map((p) => p[1]), name: '投影 θ₂', marker: { color: '#22c55e', size: 7, symbol: 'diamond' } },
          { type: 'scatter', mode: 'lines', x: [-5 * d1[0], 5 * d1[0]], y: [-5 * d1[1], 5 * d1[1]], name: '方向 θ₁', line: { color: '#f59e0b', width: 3, dash: 'dot' } },
          { type: 'scatter', mode: 'lines', x: [-5 * d2[0], 5 * d2[0]], y: [-5 * d2[1], 5 * d2[1]], name: '方向 θ₂', line: { color: '#22c55e', width: 3, dash: 'dot' } },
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
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 220 }}
        data={[
          { x: p1.vals, type: 'histogram', marker: { color: '#f59e0b' }, name: 'θ₁ 投影值', opacity: 0.7, nbinsx: 20 },
          { x: p2.vals, type: 'histogram', marker: { color: '#22c55e' }, name: 'θ₂ 投影值', opacity: 0.5, nbinsx: 20 },
        ]}
        layout={{
          barmode: 'overlay',
          margin: { l: 40, r: 10, t: 10, b: 40 },
          xaxis: { title: '投影值 (t)' },
          yaxis: { title: '频数' },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}





