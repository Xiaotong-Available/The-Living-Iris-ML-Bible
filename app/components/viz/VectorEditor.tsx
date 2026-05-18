'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function VectorEditor() {
  const [vec, setVec] = useState<[number, number]>([2, 1]);
  const [color, setColor] = useState<string>('#2563eb');

  const [x, y] = vec;
  const len = Math.sqrt(x * x + y * y);

  return (
    <VizPanel title="向量编辑器" desc="拖动或输入分量，实时查看方向与长度">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">x</span>
          <input
            type="range"
            min={-5}
            max={5}
            step={0.1}
            value={x}
            onChange={(e) => setVec([parseFloat(e.target.value), y])}
          />
        </div>
        <div className="control-group">
          <span className="control-label">y</span>
          <input
            type="range"
            min={-5}
            max={5}
            step={0.1}
            value={y}
            onChange={(e) => setVec([x, parseFloat(e.target.value)])}
          />
        </div>
        <div className="control-group">
          <span className="control-label">颜色</span>
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        </div>
        <div className="pill">||v||₂ = {len.toFixed(2)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          {
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, x],
            y: [0, y],
            line: { color, width: 4 },
            marker: { size: 8, color },
            text: ['', `(${x.toFixed(1)}, ${y.toFixed(1)})`],
            textposition: 'top right',
          },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-6, 6], zeroline: true, showgrid: false },
          yaxis: { range: [-6, 6], zeroline: true, showgrid: false, scaleanchor: 'x' },
          shapes: [{ type: 'line', x0: 0, y0: 0, x1: x, y1: y, line: { color, width: 4 } }],
        }}
      />
    </VizPanel>
  );
}

