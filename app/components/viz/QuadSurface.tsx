'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function QuadSurface() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(1);
  const [d, setD] = useState(0);

  const data = useMemo(() => {
    const xs = Array.from({ length: 40 }, (_, i) => -2 + (4 * i) / 39);
    const ys = Array.from({ length: 40 }, (_, i) => -2 + (4 * i) / 39);
    const z = ys.map((y) =>
      xs.map((x) => a * x * x + b * x * y + c * y * y + d),
    );
    return { xs, ys, z };
  }, [a, b, c, d]);

  return (
    <VizPanel title="二次曲面可视化" desc="z = a x² + b xy + c y² + d，观察碗形/鞍形">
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
          <span className="control-label">d (偏移)</span>
          <input type="range" min={-2} max={2} step={0.05} value={d} onChange={(e) => setD(+e.target.value)} />
        </div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          {
            type: 'surface',
            x: data.xs,
            y: data.ys,
            z: data.z,
            colorscale: 'Viridis',
            showscale: true,
          },
        ]}
        layout={{
          margin: { l: 0, r: 0, t: 10, b: 0 },
          scene: {
            xaxis: { title: 'x', range: [-2, 2] },
            yaxis: { title: 'y', range: [-2, 2] },
            zaxis: { title: 'z' },
          },
          paper_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}





