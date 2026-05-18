'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function ConicLevelSet() {
  const [A, setA] = useState(1);
  const [B, setB] = useState(0.3);
  const [C, setC] = useState(1);
  const [D, setD] = useState(0);
  const [E, setE] = useState(0);
  const [F, setF] = useState(-1);

  const grid = useMemo(() => {
    const xs = Array.from({ length: 120 }, (_, i) => -3 + (6 * i) / 119);
    const ys = Array.from({ length: 120 }, (_, i) => -3 + (6 * i) / 119);
    const z = ys.map((y) =>
      xs.map(
        (x) => A * x * x + B * x * y + C * y * y + D * x + E * y + F,
      ),
    );
    return { xs, ys, z };
  }, [A, B, C, D, E, F]);

  const delta = useMemo(() => B * B - 4 * A * C, [A, B, C]);

  return (
    <VizPanel title="曲线形状可视化" desc="调 A,B,C,D,E,F，查看等值线 f(x,y)=0 的形态；判别式 Δ = B² − 4AC">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">A (x²)</span>
          <input type="range" min={-3} max={3} step={0.1} value={A} onChange={(e) => setA(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">B (xy)</span>
          <input type="range" min={-3} max={3} step={0.1} value={B} onChange={(e) => setB(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">C (y²)</span>
          <input type="range" min={-3} max={3} step={0.1} value={C} onChange={(e) => setC(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">D (x)</span>
          <input type="range" min={-3} max={3} step={0.1} value={D} onChange={(e) => setD(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">E (y)</span>
          <input type="range" min={-3} max={3} step={0.1} value={E} onChange={(e) => setE(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">F (常数)</span>
          <input type="range" min={-5} max={5} step={0.1} value={F} onChange={(e) => setF(+e.target.value)} />
        </div>
        <div className="pill">Δ = {delta.toFixed(3)}</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          {
            x: grid.xs,
            y: grid.ys,
            z: grid.z,
            type: 'contour',
            contours: { start: -2, end: 2, size: 0.2, coloring: 'lines' },
            line: { smoothing: 0.6 },
            showscale: true,
            name: 'f(x,y)',
          },
          {
            x: grid.xs,
            y: grid.ys,
            z: grid.z,
            type: 'contour',
            contours: { start: 0, end: 0, size: 0.5, coloring: 'lines' },
            line: { color: '#ef4444', width: 3 },
            showscale: false,
            name: 'f(x,y)=0',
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





