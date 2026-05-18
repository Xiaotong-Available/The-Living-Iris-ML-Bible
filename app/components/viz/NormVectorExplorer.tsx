'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function norm(v: [number, number], p: number) {
  if (p === Infinity) return Math.max(Math.abs(v[0]), Math.abs(v[1]));
  return Math.pow(Math.pow(Math.abs(v[0]), p) + Math.pow(Math.abs(v[1]), p), 1 / p);
}

export default function NormVectorExplorer() {
  const [v, setV] = useState<[number, number]>([2, 1.5]);
  const [p, setP] = useState(2);
  const values = useMemo(
    () => ({
      l1: norm(v, 1),
      l2: norm(v, 2),
      l4: norm(v, 4),
      linf: norm(v, Infinity),
      lp: norm(v, p),
    }),
    [v, p],
  );

  const bars = [
    { name: '||v||₁', val: values.l1, color: '#22d3ee' },
    { name: '||v||₂', val: values.l2, color: '#a855f7' },
    { name: '||v||₄', val: values.l4, color: '#f59e0b' },
    { name: '||v||∞', val: values.linf, color: '#f97316' },
    { name: `||v||${p.toFixed(1)}`, val: values.lp, color: '#34d399' },
  ];

  return (
    <VizPanel title="范数比较" desc="同一向量在不同范数下的数值和几何对比">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">x</span>
          <input type="range" min={-4} max={4} step={0.1} value={v[0]} onChange={(e) => setV([+e.target.value, v[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">y</span>
          <input type="range" min={-4} max={4} step={0.1} value={v[1]} onChange={(e) => setV([v[0], +e.target.value])} />
        </div>
        <div className="control-group">
          <span className="control-label">自定义 p</span>
          <input type="range" min={1} max={6} step={0.1} value={p} onChange={(e) => setP(+e.target.value)} />
          <span className="control-label">p = {p.toFixed(1)}</span>
        </div>
        <div className="pill">向量 v = ({v[0].toFixed(1)}, {v[1].toFixed(1)})</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, v[0]],
            y: [0, v[1]],
            line: { color: '#22d3ee', width: 4 },
            marker: { size: 8, color: '#22d3ee' },
            text: ['', `v`],
            textposition: 'top right',
            name: 'v',
          },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-5, 5], zeroline: true, showgrid: false },
          yaxis: { range: [-5, 5], zeroline: true, showgrid: false, scaleanchor: 'x' },
          showlegend: false,
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 260 }}
        data={[
          {
            x: bars.map((b) => b.name),
            y: bars.map((b) => b.val),
            type: 'bar',
            marker: { color: bars.map((b) => b.color) },
          },
        ]}
        layout={{
          margin: { l: 40, r: 10, t: 10, b: 60 },
          yaxis: { title: '数值' },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}






