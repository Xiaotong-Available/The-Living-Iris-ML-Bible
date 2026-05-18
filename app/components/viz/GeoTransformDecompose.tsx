'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function deg2rad(d: number) {
  return (d * Math.PI) / 180;
}

export default function GeoTransformDecompose() {
  const [theta, setTheta] = useState(20); // rotation
  const [sx, setSx] = useState(1.2); // scale x
  const [sy, setSy] = useState(0.8); // scale y
  const [shx, setShx] = useState(0.2); // shear x
  const [shy, setShy] = useState(0); // shear y

  const mat = useMemo(() => {
    const r = deg2rad(theta);
    const cos = Math.cos(r);
    const sin = Math.sin(r);
    // rotation * shear * scale
    const R = [
      [cos, -sin],
      [sin, cos],
    ];
    const Sh = [
      [1, shx],
      [shy, 1],
    ];
    const S = [
      [sx, 0],
      [0, sy],
    ];
    // M = R * Sh * S
    const mul = (X: number[][], Y: number[][]) => [
      [X[0][0] * Y[0][0] + X[0][1] * Y[1][0], X[0][0] * Y[0][1] + X[0][1] * Y[1][1]],
      [X[1][0] * Y[0][0] + X[1][1] * Y[1][0], X[1][0] * Y[0][1] + X[1][1] * Y[1][1]],
    ];
    const M = mul(R, mul(Sh, S));
    return M;
  }, [theta, sx, sy, shx, shy]);

  const det = +(mat[0][0] * mat[1][1] - mat[0][1] * mat[1][0]).toFixed(3);

  const grid = useMemo(() => {
    const xs = [-2, -1, 0, 1, 2];
    const lines: { x: number[]; y: number[] }[] = [];
    const tf = (v: [number, number]) => [
      mat[0][0] * v[0] + mat[0][1] * v[1],
      mat[1][0] * v[0] + mat[1][1] * v[1],
    ] as [number, number];
    for (const x of xs) {
      const p1 = tf([x, -2]);
      const p2 = tf([x, 2]);
      lines.push({ x: [p1[0], p2[0]], y: [p1[1], p2[1]] });
    }
    for (const y of xs) {
      const p1 = tf([-2, y]);
      const p2 = tf([2, y]);
      lines.push({ x: [p1[0], p2[0]], y: [p1[1], p2[1]] });
    }
    return lines;
  }, [mat]);

  const square = useMemo(() => {
    const pts: [number, number][] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
      [-1, -1],
    ];
    const tf = (v: [number, number]) => [
      mat[0][0] * v[0] + mat[0][1] * v[1],
      mat[1][0] * v[0] + mat[1][1] * v[1],
    ] as [number, number];
    return {
      origin: pts,
      image: pts.map(tf),
    };
  }, [mat]);

  return (
    <VizPanel title="分解视角：旋转 + 缩放 + 剪切" desc="分别调节旋转、缩放、剪切，观察组合后的整体线性变换">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">旋转 θ (°)</span>
          <input type="range" min={-180} max={180} step={1} value={theta} onChange={(e) => setTheta(+e.target.value)} />
          <span className="control-label">{theta}°</span>
        </div>
        <div className="control-group">
          <span className="control-label">缩放 sx</span>
          <input type="range" min={0.2} max={2.5} step={0.05} value={sx} onChange={(e) => setSx(+e.target.value)} />
          <span className="control-label">{sx.toFixed(2)}</span>
        </div>
        <div className="control-group">
          <span className="control-label">缩放 sy</span>
          <input type="range" min={0.2} max={2.5} step={0.05} value={sy} onChange={(e) => setSy(+e.target.value)} />
          <span className="control-label">{sy.toFixed(2)}</span>
        </div>
        <div className="control-group">
          <span className="control-label">剪切 shx</span>
          <input type="range" min={-1} max={1} step={0.05} value={shx} onChange={(e) => setShx(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">剪切 shy</span>
          <input type="range" min={-1} max={1} step={0.05} value={shy} onChange={(e) => setShy(+e.target.value)} />
        </div>
        <div className="pill">行列式 = {det}（面积缩放与方向）</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          ...grid.map((g) => ({
            type: 'scatter',
            mode: 'lines',
            x: g.x,
            y: g.y,
            line: { color: 'rgba(37,99,235,0.35)', width: 1 },
            showlegend: false,
          })),
          {
            type: 'scatter',
            mode: 'lines',
            x: square.origin.map((p) => p[0]),
            y: square.origin.map((p) => p[1]),
            name: '原形状',
            line: { color: '#94a3b8', width: 3, dash: 'dot' },
            fill: 'toself',
            fillcolor: 'rgba(148,163,184,0.2)',
          },
          {
            type: 'scatter',
            mode: 'lines+markers',
            x: square.image.map((p) => p[0]),
            y: square.image.map((p) => p[1]),
            name: '变换后',
            line: { color: '#f59e0b', width: 4 },
            fill: 'toself',
            fillcolor: 'rgba(245,158,11,0.18)',
            marker: { size: 6, color: '#f59e0b' },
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





