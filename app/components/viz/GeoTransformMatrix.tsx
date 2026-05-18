'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function transform(mat: number[][], t: [number, number], v: [number, number]) {
  return [mat[0][0] * v[0] + mat[0][1] * v[1] + t[0], mat[1][0] * v[0] + mat[1][1] * v[1] + t[1]] as [number, number];
}

export default function GeoTransformMatrix() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0.2);
  const [c, setC] = useState(-0.2);
  const [d, setD] = useState(1);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);

  const mat = useMemo(() => [[a, b], [c, d]], [a, b, c, d]);
  const t: [number, number] = [tx, ty];
  const det = +(a * d - b * c).toFixed(3);

  const grid = useMemo(() => {
    const lines: { x: number[]; y: number[] }[] = [];
    const xs = [-2, -1, 0, 1, 2];
    for (const x of xs) {
      const p1 = transform(mat, t, [x, -2]);
      const p2 = transform(mat, t, [x, 2]);
      lines.push({ x: [p1[0], p2[0]], y: [p1[1], p2[1]] });
    }
    for (const y of xs) {
      const p1 = transform(mat, t, [-2, y]);
      const p2 = transform(mat, t, [2, y]);
      lines.push({ x: [p1[0], p2[0]], y: [p1[1], p2[1]] });
    }
    return lines;
  }, [mat, t]);

  const shape = useMemo(() => {
    const square: [number, number][] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
      [-1, -1],
    ];
    return {
      origin: square,
      image: square.map((p) => transform(mat, t, p)),
    };
  }, [mat, t]);

  return (
    <VizPanel title="仿射变换：矩阵 + 平移" desc="调节 2×2 矩阵与平移向量，观察网格和形状的仿射变换">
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
        <div className="control-group">
          <span className="control-label">t.x</span>
          <input type="range" min={-3} max={3} step={0.1} value={tx} onChange={(e) => setTx(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">t.y</span>
          <input type="range" min={-3} max={3} step={0.1} value={ty} onChange={(e) => setTy(+e.target.value)} />
        </div>
        <div className="pill">det = {det}（面积缩放与方向）</div>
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
          // original square
          {
            type: 'scatter',
            mode: 'lines',
            x: shape.origin.map((p) => p[0]),
            y: shape.origin.map((p) => p[1]),
            name: '原形状',
            line: { color: '#94a3b8', width: 3, dash: 'dot' },
            fill: 'toself',
            fillcolor: 'rgba(148,163,184,0.2)',
          },
          // transformed square
          {
            type: 'scatter',
            mode: 'lines+markers',
            x: shape.image.map((p) => p[0]),
            y: shape.image.map((p) => p[1]),
            name: '变换后',
            line: { color: '#2563eb', width: 4 },
            fill: 'toself',
            fillcolor: 'rgba(37,99,235,0.18)',
            marker: { size: 6, color: '#2563eb' },
          },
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





