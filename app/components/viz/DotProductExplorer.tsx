'use client';
import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function DotProductExplorer() {
  const [a, setA] = useState<[number, number]>([2, 1]);
  const [b, setB] = useState<[number, number]>([1, 2]);

  const dot = a[0] * b[0] + a[1] * b[1];
  const normA = Math.hypot(...a);
  const normB = Math.hypot(...b);
  const cos = dot / (normA * normB || 1e-9);
  const angle = Math.acos(Math.max(-1, Math.min(1, cos))) * (180 / Math.PI);

  const projection = useMemo(() => {
    const scale = dot / (normA * normA || 1e-9);
    return [a[0] * scale, a[1] * scale];
  }, [a, dot, normA]);

  return (
    <VizPanel title="内积与夹角" desc="调整两向量，观察 cosθ、投影与余弦距离">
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
        <div className="pill">dot(a,b) = {dot.toFixed(2)}</div>
        <div className="pill">cosθ = {cos.toFixed(3)}</div>
        <div className="pill">θ ≈ {angle.toFixed(1)}°</div>
        <div className="pill">cosine distance = {(1 - cos).toFixed(3)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          {
            type: 'scatter',
            mode: 'lines+markers',
            x: [0, a[0]],
            y: [0, a[1]],
            name: 'a',
            line: { color: '#2563eb', width: 4 },
          },
          {
            type: 'scatter',
            mode: 'lines+markers',
            x: [0, b[0]],
            y: [0, b[1]],
            name: 'b',
            line: { color: '#f97316', width: 4 },
          },
          {
            type: 'scatter',
            mode: 'lines',
            x: [0, projection[0]],
            y: [0, projection[1]],
            name: 'proj_b_on_a',
            line: { color: '#22c55e', width: 3, dash: 'dash' },
          },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-5, 5], zeroline: true, showgrid: false },
          yaxis: { range: [-5, 5], zeroline: true, showgrid: false, scaleanchor: 'x' },
          showlegend: true,
        }}
      />
    </VizPanel>
  );
}

