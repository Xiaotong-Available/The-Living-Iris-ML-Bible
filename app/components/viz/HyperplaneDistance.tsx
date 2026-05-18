'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function signedDist(w: [number, number], b: number, x: [number, number]) {
  const num = w[0] * x[0] + w[1] * x[1] + b;
  const den = Math.hypot(w[0], w[1]) || 1;
  return num / den;
}

export default function HyperplaneDistance() {
  const [w, setW] = useState<[number, number]>([1, 0.8]);
  const [b, setB] = useState(0);
  const [x, setX] = useState<[number, number]>([1, 1]);

  const proj = useMemo<[number, number]>(() => {
    const den = Math.hypot(w[0], w[1]) ** 2 || 1;
    const factor = (w[0] * x[0] + w[1] * x[1] + b) / den;
    return [x[0] - factor * w[0], x[1] - factor * w[1]];
  }, [w, b, x]);

  const dist = useMemo(() => Math.abs(signedDist(w, b, x)), [w, b, x]);
  const sign = useMemo(() => signedDist(w, b, x), [w, b, x]);

  const line = useMemo(() => {
    const xs = [-2.5, 2.5];
    const ys = w[1] !== 0 ? xs.map((xx) => (-(w[0] * xx + b) / w[1])) : [0, 0];
    return { xs, ys };
  }, [w, b]);

  return (
    <VizPanel title="点到超平面距离" desc="显示最近点 x̂ 与符号距离；|w·x+b|/||w||，符号表示侧别">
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
        <div className="control-group">
          <span className="control-label">x.x</span>
          <input type="range" min={-3} max={3} step={0.1} value={x[0]} onChange={(e) => setX([+e.target.value, x[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">x.y</span>
          <input type="range" min={-3} max={3} step={0.1} value={x[1]} onChange={(e) => setX([x[0], +e.target.value])} />
        </div>
        <div className="pill">符号距离 = {sign.toFixed(3)}，|距离| = {dist.toFixed(3)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          {
            type: 'scatter',
            mode: 'lines',
            x: line.xs,
            y: line.ys,
            name: 'w·x + b = 0',
            line: { color: '#22c55e', width: 3 },
          },
          {
            type: 'scatter',
            mode: 'markers+text',
            x: [x[0]],
            y: [x[1]],
            name: 'x',
            marker: { size: 9, color: '#2563eb' },
            text: ['x'],
            textposition: 'top right',
          },
          {
            type: 'scatter',
            mode: 'markers+text',
            x: [proj[0]],
            y: [proj[1]],
            name: 'x̂ (投影)',
            marker: { size: 9, color: '#f59e0b' },
            text: ['x̂'],
            textposition: 'top right',
          },
          {
            type: 'scatter',
            mode: 'lines',
            x: [x[0], proj[0]],
            y: [x[1], proj[1]],
            name: '误差向量',
            line: { color: '#ef4444', width: 3, dash: 'dot' },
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





