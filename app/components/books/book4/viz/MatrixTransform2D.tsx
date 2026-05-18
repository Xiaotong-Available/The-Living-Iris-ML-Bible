'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

export default function MatrixTransform2D() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0.3);
  const [c, setC] = useState(-0.2);
  const [d, setD] = useState(1);

  const mat = useMemo(() => [
    [a, b],
    [c, d],
  ], [a, b, c, d]);

  const basis = useMemo(() => {
    const e1 = [1, 0];
    const e2 = [0, 1];
    const transform = (v: number[]) => [
      a * v[0] + b * v[1],
      c * v[0] + d * v[1],
    ];
    return {
      e1,
      e2,
      Ae1: transform(e1),
      Ae2: transform(e2),
    };
  }, [a, b, c, d]);

  const grid = useMemo(() => {
    const lines: { x: number[]; y: number[] }[] = [];
    const transform = (v: number[]) => [
      a * v[0] + b * v[1],
      c * v[0] + d * v[1],
    ];
    const range = [-2, -1, 0, 1, 2];
    for (const x of range) {
      const p1 = transform([x, -2]);
      const p2 = transform([x, 2]);
      lines.push({ x: [p1[0], p2[0]], y: [p1[1], p2[1]] });
    }
    for (const y of range) {
      const p1 = transform([-2, y]);
      const p2 = transform([2, y]);
      lines.push({ x: [p1[0], p2[0]], y: [p1[1], p2[1]] });
    }
    return lines;
  }, [a, b, c, d]);

  const det = +(a * d - b * c).toFixed(3);

  return (
    <VizPanel title="线性变换：2×2 矩阵" desc="调节矩阵元素，观察基向量与网格变形">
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
        <div className="pill">det = {det}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          // transformed grid
          ...grid.map((g) => ({
            type: 'scatter',
            mode: 'lines',
            x: g.x,
            y: g.y,
            line: { color: 'rgba(37,99,235,0.35)', width: 1 },
            showlegend: false,
          })),
          // basis after transform
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, basis.Ae1[0]],
            y: [0, basis.Ae1[1]],
            name: 'A e1',
            line: { color: '#2563eb', width: 4 },
            marker: { color: '#2563eb', size: 8 },
            text: ['', 'A e1'],
            textposition: 'top right',
          },
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, basis.Ae2[0]],
            y: [0, basis.Ae2[1]],
            name: 'A e2',
            line: { color: '#f59e0b', width: 4 },
            marker: { color: '#f59e0b', size: 8 },
            text: ['', 'A e2'],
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
