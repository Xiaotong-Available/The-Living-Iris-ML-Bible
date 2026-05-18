'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function l2(v: [number, number]) {
  return Math.hypot(v[0], v[1]);
}

export default function TriangleInequality() {
  const [a, setA] = useState<[number, number]>([2, 1]);
  const [b, setB] = useState<[number, number]>([1, 2]);

  const sum = useMemo<[number, number]>(() => [a[0] + b[0], a[1] + b[1]], [a, b]);
  const lhs = l2(sum);
  const rhs = l2(a) + l2(b);
  const gap = rhs - lhs;

  return (
    <VizPanel title="三角不等式" desc="动态展示 ||a+b||₂ ≤ ||a||₂ + ||b||₂ 及差距">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">A.x</span>
          <input type="range" min={-4} max={4} step={0.1} value={a[0]} onChange={(e) => setA([+e.target.value, a[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">A.y</span>
          <input type="range" min={-4} max={4} step={0.1} value={a[1]} onChange={(e) => setA([a[0], +e.target.value])} />
        </div>
        <div className="control-group">
          <span className="control-label">B.x</span>
          <input type="range" min={-4} max={4} step={0.1} value={b[0]} onChange={(e) => setB([+e.target.value, b[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">B.y</span>
          <input type="range" min={-4} max={4} step={0.1} value={b[1]} onChange={(e) => setB([b[0], +e.target.value])} />
        </div>
      </div>
      <div className="control-bar" style={{ marginTop: 10 }}>
        <div className="pill">||a+b||₂ = {lhs.toFixed(2)}</div>
        <div className="pill">||a||₂ + ||b||₂ = {rhs.toFixed(2)}</div>
        <div className="pill">差距（rhs - lhs）= {gap.toFixed(2)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          { type: 'scatter', mode: 'lines+markers', x: [0, a[0]], y: [0, a[1]], name: 'a', line: { color: '#22d3ee', width: 4 } },
          { type: 'scatter', mode: 'lines+markers', x: [0, b[0]], y: [0, b[1]], name: 'b', line: { color: '#a855f7', width: 4 } },
          { type: 'scatter', mode: 'lines+markers', x: [0, sum[0]], y: [0, sum[1]], name: 'a+b', line: { color: '#34d399', width: 4 } },
          { type: 'scatter', mode: 'markers+text', x: [a[0], sum[0]], y: [a[1], sum[1]], text: ['a', 'a+b'], textposition: 'top right', marker: { size: 8, color: '#22d3ee' }, showlegend: false },
          { type: 'scatter', mode: 'markers+text', x: [b[0], sum[0]], y: [b[1], sum[1]], text: ['b', 'a+b'], textposition: 'bottom right', marker: { size: 8, color: '#a855f7' }, showlegend: false },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-6, 6], zeroline: true, showgrid: false },
          yaxis: { range: [-6, 6], zeroline: true, showgrid: false, scaleanchor: 'x' },
          legend: { orientation: 'h', y: -0.2 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}






