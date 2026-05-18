'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function dot(a: [number, number], b: [number, number]) {
  return a[0] * b[0] + a[1] * b[1];
}

function norm(v: [number, number]) {
  return Math.hypot(v[0], v[1]);
}

export default function Projection2D() {
  const [x, setX] = useState<[number, number]>([2, 1]);
  const [u, setU] = useState<[number, number]>([1, 1]);

  const uHat = useMemo<[number, number]>(() => {
    const n = norm(u) || 1;
    return [u[0] / n, u[1] / n];
  }, [u]);

  const proj = useMemo<[number, number]>(() => {
    const coef = dot(x, uHat);
    return [coef * uHat[0], coef * uHat[1]];
  }, [x, uHat]);

  const err = useMemo<[number, number]>(() => [x[0] - proj[0], x[1] - proj[1]], [x, proj]);

  return (
    <VizPanel title="投影与误差分解" desc="x = proj + err；proj 在方向 u 上，err 与 u 垂直">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">x.x</span>
          <input type="range" min={-4} max={4} step={0.1} value={x[0]} onChange={(e) => setX([+e.target.value, x[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">x.y</span>
          <input type="range" min={-4} max={4} step={0.1} value={x[1]} onChange={(e) => setX([x[0], +e.target.value])} />
        </div>
        <div className="control-group">
          <span className="control-label">u.x</span>
          <input type="range" min={-3} max={3} step={0.1} value={u[0]} onChange={(e) => setU([+e.target.value, u[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">u.y</span>
          <input type="range" min={-3} max={3} step={0.1} value={u[1]} onChange={(e) => setU([u[0], +e.target.value])} />
        </div>
        <div className="pill">|proj| = {norm(proj).toFixed(2)} | err | = {norm(err).toFixed(2)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          { type: 'scatter', mode: 'lines+markers+text', x: [0, x[0]], y: [0, x[1]], name: 'x', line: { color: '#2563eb', width: 4 }, text: ['', 'x'], textposition: 'top right' },
          { type: 'scatter', mode: 'lines+markers+text', x: [0, uHat[0]], y: [0, uHat[1]], name: 'û (单位)', line: { color: '#22c55e', width: 3 }, text: ['', 'û'], textposition: 'top right' },
          { type: 'scatter', mode: 'lines+markers+text', x: [0, proj[0]], y: [0, proj[1]], name: 'proj', line: { color: '#f59e0b', width: 4 }, text: ['', 'proj'], textposition: 'top right' },
          { type: 'scatter', mode: 'lines+markers+text', x: [proj[0], x[0]], y: [proj[1], x[1]], name: 'err', line: { color: '#ef4444', width: 3, dash: 'dot' }, text: ['', 'err'], textposition: 'top right' },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-5, 5], zeroline: true, showgrid: false },
          yaxis: { range: [-5, 5], zeroline: true, showgrid: false, scaleanchor: 'x' },
          legend: { orientation: 'h', y: -0.2 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}

