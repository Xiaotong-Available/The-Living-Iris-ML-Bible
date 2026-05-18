'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

function generateData(seed: number) {
  // 简单伪随机二维簇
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

function norm(v: [number, number]) {
  return Math.hypot(v[0], v[1]);
}

function dot(a: [number, number], b: [number, number]) {
  return a[0] * b[0] + a[1] * b[1];
}

export default function DataProjection2D() {
  const [theta, setTheta] = useState(30);
  const [seed, setSeed] = useState(1);

  const dir = useMemo<[number, number]>(() => {
    const r = (theta * Math.PI) / 180;
    return [Math.cos(r), Math.sin(r)];
  }, [theta]);

  const data = useMemo(() => generateData(seed), [seed]);

  const projVals = useMemo(() => data.map((p) => dot(p, dir)), [data, dir]);
  const projPoints = useMemo<[number, number][]>(() => projVals.map((v) => [v * dir[0], v * dir[1]]), [projVals, dir]);
  const errors = useMemo(() => data.map((p, idx) => norm([p[0] - projPoints[idx][0], p[1] - projPoints[idx][1]])), [data, projPoints]);
  const avgErr = useMemo(() => errors.reduce((s, v) => s + v, 0) / errors.length, [errors]);

  return (
    <VizPanel title="单方向投影" desc="调节方向 θ，将数据投影到该方向，查看投影坐标分布与平均误差">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">方向 θ (°)</span>
          <input type="range" min={-180} max={180} step={1} value={theta} onChange={(e) => setTheta(+e.target.value)} />
          <span className="control-label">{theta}°</span>
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>重新采样数据</button>
        <div className="pill">平均误差（到投影线垂距）：{avgErr.toFixed(3)}</div>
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
            name: '原始点',
            marker: { color: '#2563eb', size: 7 },
          },
          {
            type: 'scatter',
            mode: 'markers',
            x: projPoints.map((p) => p[0]),
            y: projPoints.map((p) => p[1]),
            name: '投影点',
            marker: { color: '#f59e0b', size: 7, symbol: 'x' },
          },
          {
            type: 'scatter',
            mode: 'lines',
            x: [-5 * dir[0], 5 * dir[0]],
            y: [-5 * dir[1], 5 * dir[1]],
            name: '投影方向线',
            line: { color: '#22c55e', width: 3, dash: 'dot' },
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
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 220 }}
        data={[
          {
            x: projVals,
            type: 'histogram',
            marker: { color: '#2563eb' },
            name: '投影值分布',
            nbinsx: 20,
          },
        ]}
        layout={{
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
