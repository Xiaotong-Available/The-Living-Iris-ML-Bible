'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function SpanCoverage() {
  const [a, setA] = useState<[number, number]>([1.2, 0.5]);
  const [b, setB] = useState<[number, number]>([-0.4, 1.1]);
  const [range, setRange] = useState(2);

  const grid = useMemo(() => {
    const xs: number[] = [];
    const ys: number[] = [];
    const coeffs = [-range, -range + 1, 0, range - 1, range];
    for (const s of coeffs) for (const t of coeffs) {
      xs.push(s * a[0] + t * b[0]);
      ys.push(s * a[1] + t * b[1]);
    }
    return { xs, ys };
  }, [a, b, range]);

  return (
    <VizPanel title="Span 覆盖（线性组合）" desc="调整两向量与系数范围，观察线性组合可到达的区域">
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
        <div className="control-group">
          <span className="control-label">系数范围</span>
          <input type="range" min={1} max={4} step={1} value={range} onChange={(e) => setRange(+e.target.value)} />
          <span className="control-label">[-{range}, {range}]</span>
        </div>
        <div className="pill">Span 是否覆盖平面取决于 a,b 是否共线</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          { type: 'scatter', mode: 'markers', x: grid.xs, y: grid.ys, marker: { color: '#2563eb', size: 6 }, name: '线性组合' },
          { type: 'scatter', mode: 'lines+markers', x: [0, a[0]], y: [0, a[1]], name: 'a', line: { color: '#22c55e', width: 4 } },
          { type: 'scatter', mode: 'lines+markers', x: [0, b[0]], y: [0, b[1]], name: 'b', line: { color: '#f59e0b', width: 4 } },
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-6, 6], zeroline: true, showgrid: false },
          yaxis: { range: [-6, 6], zeroline: true, showgrid: false, scaleanchor: 'x' },
          legend: { orientation: 'h', y: -0.2 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}





