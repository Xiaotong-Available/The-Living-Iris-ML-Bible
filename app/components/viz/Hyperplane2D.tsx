'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function signSide(w: [number, number], b: number, p: [number, number]) {
  return w[0] * p[0] + w[1] * p[1] + b;
}

export default function Hyperplane2D() {
  const [w, setW] = useState<[number, number]>([1, 0.6]);
  const [b, setB] = useState(0);
  const [seed, setSeed] = useState(0);

  const pts = useMemo(() => {
    const arr: [number, number][] = [];
    for (let i = 0; i < 40; i += 1) {
      const x = Math.sin(seed + i * 12.3) * 1.5;
      const y = Math.sin(seed + i * 7.7 + 1) * 1.5;
      arr.push([x, y]);
    }
    return arr;
  }, [seed]);

  const line = useMemo(() => {
    // w·x + b = 0 => y = -(w1/w2)x - b/w2, if w2 != 0
    const xs = [-2.5, 2.5];
    const ys = w[1] !== 0 ? xs.map((x) => (-(w[0] * x + b) / w[1])) : [0, 0];
    return { xs, ys };
  }, [w, b]);

  const colors = pts.map((p) => (signSide(w, b, p) >= 0 ? '#2563eb' : '#ef4444'));

  return (
    <VizPanel title="2D 直线与侧别" desc="w·x + b = 0；调整 w, b，查看点集在哪一侧">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">w1</span>
          <input type="range" min={-2} max={2} step={0.05} value={w[0]} onChange={(e) => setW([+e.target.value, w[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">w2</span>
          <input type="range" min={-2} max={2} step={0.05} value={w[1]} onChange={(e) => setW([w[0], +e.target.value])} />
        </div>
        <div className="control-group">
          <span className="control-label">b</span>
          <input type="range" min={-2} max={2} step={0.05} value={b} onChange={(e) => setB(+e.target.value)} />
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>随机点集</button>
        <div className="pill">法向量 w = ({w[0].toFixed(2)}, {w[1].toFixed(2)})，偏置 b = {b.toFixed(2)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          {
            type: 'scatter',
            mode: 'markers',
            x: pts.map((p) => p[0]),
            y: pts.map((p) => p[1]),
            marker: { color: colors, size: 8 },
            name: '点集',
          },
          {
            type: 'scatter',
            mode: 'lines',
            x: line.xs,
            y: line.ys,
            name: 'w·x + b = 0',
            line: { color: '#22c55e', width: 3 },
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





