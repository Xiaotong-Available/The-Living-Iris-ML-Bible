'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function CrossProductDemo() {
  const [a, setA] = useState<[number, number, number]>([1, 0.5, 0]);
  const [b, setB] = useState<[number, number, number]>([0.5, 1, 0]);

  const cross: [number, number, number] = [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];

  const area = Math.sqrt(cross[0] ** 2 + cross[1] ** 2 + cross[2] ** 2);

  return (
    <VizPanel title="叉积示意 (2.5D)" desc="展示平面内两向量及其叉积大小（垂直高度）">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">A.x</span>
          <input type="range" min={-2} max={2} step={0.1} value={a[0]} onChange={(e) => setA([+e.target.value, a[1], 0])} />
        </div>
        <div className="control-group">
          <span className="control-label">A.y</span>
          <input type="range" min={-2} max={2} step={0.1} value={a[1]} onChange={(e) => setA([a[0], +e.target.value, 0])} />
        </div>
        <div className="control-group">
          <span className="control-label">B.x</span>
          <input type="range" min={-2} max={2} step={0.1} value={b[0]} onChange={(e) => setB([+e.target.value, b[1], 0])} />
        </div>
        <div className="control-group">
          <span className="control-label">B.y</span>
          <input type="range" min={-2} max={2} step={0.1} value={b[1]} onChange={(e) => setB([b[0], +e.target.value, 0])} />
        </div>
      </div>
      <div className="control-bar" style={{ marginTop: 10 }}>
        <div className="pill">[a×b] = ({cross.map((v) => v.toFixed(2)).join(', ')})</div>
        <div className="pill">面积 ≈ {area.toFixed(2)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          { type: 'scatter3d', mode: 'lines+markers', x: [0, a[0]], y: [0, a[1]], z: [0, a[2]], name: 'a', line: { color: '#2563eb', width: 6 } },
          { type: 'scatter3d', mode: 'lines+markers', x: [0, b[0]], y: [0, b[1]], z: [0, b[2]], name: 'b', line: { color: '#f97316', width: 6 } },
          { type: 'scatter3d', mode: 'lines+markers', x: [0, cross[0]], y: [0, cross[1]], z: [0, cross[2]], name: 'a×b', line: { color: '#22c55e', width: 6 } },
        ]}
        layout={{
          margin: { l: 0, r: 0, t: 10, b: 0 },
          scene: {
            xaxis: { range: [-2.5, 2.5] },
            yaxis: { range: [-2.5, 2.5] },
            zaxis: { range: [-2.5, 2.5] },
          },
          showlegend: true,
        }}
      />
    </VizPanel>
  );
}

