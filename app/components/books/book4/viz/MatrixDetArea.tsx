'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

export default function MatrixDetArea() {
  const [a, setA] = useState(1.2);
  const [b, setB] = useState(0.4);
  const [c, setC] = useState(-0.3);
  const [d, setD] = useState(1.1);

  const mat = useMemo(() => [
    [a, b],
    [c, d],
  ], [a, b, c, d]);

  const det = +(a * d - b * c).toFixed(3);

  const square = useMemo(() => {
    const pts = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
      [0, 0],
    ];
    const transform = (v: number[]) => [
      a * v[0] + b * v[1],
      c * v[0] + d * v[1],
    ];
    const image = pts.map(transform);
    return { domain: pts, image };
  }, [a, b, c, d]);

  return (
    <VizPanel title="行列式与面积" desc="单位正方形在变换后面积变为 |det| 倍；det 的符号表示方向翻转">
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
        <div className="pill">det = {det}（面积缩放 |det|，符号表示翻转）</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          {
            type: 'scatter',
            mode: 'lines',
            x: square.domain.map((p) => p[0]),
            y: square.domain.map((p) => p[1]),
            name: '原单位方形',
            line: { color: '#94a3b8', width: 3, dash: 'dot' },
            fill: 'toself',
            fillcolor: 'rgba(148,163,184,0.2)',
          },
          {
            type: 'scatter',
            mode: 'lines+markers',
            x: square.image.map((p) => p[0]),
            y: square.image.map((p) => p[1]),
            name: '变换后区域',
            line: { color: '#2563eb', width: 4 },
            fill: 'toself',
            fillcolor: 'rgba(37,99,235,0.18)',
            marker: { size: 6, color: '#2563eb' },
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
