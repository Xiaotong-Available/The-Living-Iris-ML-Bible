'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function VectorArithmetic() {
  const [a, setA] = useState<[number, number]>([2, 1]);
  const [b, setB] = useState<[number, number]>([-1, 2]);
  const [scalar, setScalar] = useState(1.5);

  const add = [a[0] + b[0], a[1] + b[1]];
  const sub = [a[0] - b[0], a[1] - b[1]];
  const scaled = [scalar * a[0], scalar * a[1]];

  return (
    <VizPanel title="向量加减与标量乘" desc="观察平移与缩放对向量的影响">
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
        <div className="control-group">
          <span className="control-label">标量 s</span>
          <input type="range" min={-3} max={3} step={0.1} value={scalar} onChange={(e) => setScalar(+e.target.value)} />
          <span className="control-label">s = {scalar.toFixed(1)}</span>
        </div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          { type: 'scatter', mode: 'lines+markers', x: [0, a[0]], y: [0, a[1]], name: 'a', line: { color: '#2563eb', width: 4 } },
          { type: 'scatter', mode: 'lines+markers', x: [0, b[0]], y: [0, b[1]], name: 'b', line: { color: '#f97316', width: 4 } },
          { type: 'scatter', mode: 'lines+markers', x: [0, add[0]], y: [0, add[1]], name: 'a+b', line: { color: '#22c55e', width: 3 } },
          { type: 'scatter', mode: 'lines+markers', x: [0, sub[0]], y: [0, sub[1]], name: 'a-b', line: { color: '#0ea5e9', width: 3, dash: 'dot' } },
          { type: 'scatter', mode: 'lines+markers', x: [0, scaled[0]], y: [0, scaled[1]], name: 's·a', line: { color: '#a855f7', width: 3, dash: 'dash' } },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-6, 6], zeroline: true },
          yaxis: { range: [-6, 6], zeroline: true, scaleanchor: 'x' },
          showlegend: true,
        }}
      />
    </VizPanel>
  );
}

