'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function area2(a: [number, number], b: [number, number]) {
  return Math.abs(a[0] * b[1] - a[1] * b[0]);
}

export default function VectorSpaceBasis() {
  const [a, setA] = useState<[number, number]>([1, 0.6]);
  const [b, setB] = useState<[number, number]>([0.4, 1]);

  const spanArea = useMemo(() => area2(a, b), [a, b]);
  const independent = spanArea > 1e-3;

  return (
    <VizPanel title="基与线性无关（2D）" desc="两向量不共线即可作为 2D 的一组基；行列式≠0 表示无关">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">a.x</span>
          <input type="range" min={-2} max={2} step={0.05} value={a[0]} onChange={(e) => setA([+e.target.value, a[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">a.y</span>
          <input type="range" min={-2} max={2} step={0.05} value={a[1]} onChange={(e) => setA([a[0], +e.target.value])} />
        </div>
        <div className="control-group">
          <span className="control-label">b.x</span>
          <input type="range" min={-2} max={2} step={0.05} value={b[0]} onChange={(e) => setB([+e.target.value, b[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">b.y</span>
          <input type="range" min={-2} max={2} step={0.05} value={b[1]} onChange={(e) => setB([b[0], +e.target.value])} />
        </div>
        <div className="pill">行列式（面积）= {spanArea.toFixed(3)} → {independent ? '线性无关' : '线性相关'}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          { type: 'scatter', mode: 'lines+markers', x: [0, a[0]], y: [0, a[1]], name: 'a', line: { color: '#2563eb', width: 4 } },
          { type: 'scatter', mode: 'lines+markers', x: [0, b[0]], y: [0, b[1]], name: 'b', line: { color: '#f59e0b', width: 4 } },
          {
            type: 'scatter',
            mode: 'lines',
            x: [0, a[0], a[0] + b[0], b[0], 0],
            y: [0, a[1], a[1] + b[1], b[1], 0],
            name: '平行四边形（Span面积）',
            fill: 'toself',
            fillcolor: 'rgba(37,99,235,0.1)',
            line: { color: 'rgba(37,99,235,0.35)', width: 2, dash: 'dot' },
            showlegend: false,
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





