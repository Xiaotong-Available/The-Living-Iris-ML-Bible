'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function LinearComboPlay() {
  const [a, setA] = useState<[number, number]>([1, 0.2]);
  const [b, setB] = useState<[number, number]>([0.3, 1]);
  const [s, setS] = useState(1);
  const [t, setT] = useState(1);

  const combo = useMemo<[number, number]>(() => [s * a[0] + t * b[0], s * a[1] + t * b[1]], [a, b, s, t]);

  return (
    <VizPanel title="线性组合实验" desc="调节系数 s,t，查看 s·a + t·b 的位置与坐标">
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
          <span className="control-label">系数 s</span>
          <input type="range" min={-3} max={3} step={0.1} value={s} onChange={(e) => setS(+e.target.value)} />
          <span className="control-label">s = {s.toFixed(1)}</span>
        </div>
        <div className="control-group">
          <span className="control-label">系数 t</span>
          <input type="range" min={-3} max={3} step={0.1} value={t} onChange={(e) => setT(+e.target.value)} />
          <span className="control-label">t = {t.toFixed(1)}</span>
        </div>
        <div className="pill">s·a + t·b = ({combo[0].toFixed(2)}, {combo[1].toFixed(2)})</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          { type: 'scatter', mode: 'lines+markers', x: [0, a[0]], y: [0, a[1]], name: 'a', line: { color: '#2563eb', width: 4 } },
          { type: 'scatter', mode: 'lines+markers', x: [0, b[0]], y: [0, b[1]], name: 'b', line: { color: '#f59e0b', width: 4 } },
          {
            type: 'scatter',
            mode: 'markers+text',
            x: [combo[0]],
            y: [combo[1]],
            name: 's·a + t·b',
            marker: { size: 10, color: '#22c55e' },
            text: [`(${combo[0].toFixed(2)}, ${combo[1].toFixed(2)})`],
            textposition: 'top center',
          },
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





