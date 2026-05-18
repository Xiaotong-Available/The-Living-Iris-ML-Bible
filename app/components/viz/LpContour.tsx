'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function LpContour() {
  const [p, setP] = useState(2);
  const [point, setPoint] = useState<[number, number]>([1, 1]);

  const { gridX, gridY, gridZ } = useMemo(() => {
    const xs = Array.from({ length: 60 }, (_, i) => -3 + (6 * i) / 59);
    const ys = Array.from({ length: 60 }, (_, i) => -3 + (6 * i) / 59);
    const z = ys.map((y) =>
      xs.map((x) => Math.pow(Math.pow(Math.abs(x), p) + Math.pow(Math.abs(y), p), 1 / p)),
    );
    return { gridX: xs, gridY: ys, gridZ: z };
  }, [p]);

  const norm = Math.pow(Math.pow(Math.abs(point[0]), p) + Math.pow(Math.abs(point[1]), p), 1 / p);

  return (
    <VizPanel title="Lp 等高线" desc="调整 p 与点坐标，查看 ||x||p 等高线">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">p</span>
          <input type="range" min={1} max={4} step={0.1} value={p} onChange={(e) => setP(parseFloat(e.target.value))} />
          <span className="control-label">p = {p.toFixed(1)}</span>
        </div>
        <div className="control-group">
          <span className="control-label">x</span>
          <input type="range" min={-3} max={3} step={0.1} value={point[0]} onChange={(e) => setPoint([parseFloat(e.target.value), point[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">y</span>
          <input type="range" min={-3} max={3} step={0.1} value={point[1]} onChange={(e) => setPoint([point[0], parseFloat(e.target.value)])} />
        </div>
        <div className="pill">||x||p = {norm.toFixed(2)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          {
            x: gridX,
            y: gridY,
            z: gridZ,
            type: 'contour',
            contours: { coloring: 'heatmap' },
            showscale: true,
          },
          {
            type: 'scatter',
            mode: 'markers+text',
            x: [point[0]],
            y: [point[1]],
            text: [`||x||p=${norm.toFixed(2)}`],
            textposition: 'top center',
            marker: { color: '#ef4444', size: 10 },
            showlegend: false,
          },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-3.5, 3.5], zeroline: true },
          yaxis: { range: [-3.5, 3.5], zeroline: true, scaleanchor: 'x' },
        }}
      />
    </VizPanel>
  );
}

