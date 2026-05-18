'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function dot(a: [number, number], b: [number, number]) {
  return a[0] * b[0] + a[1] * b[1];
}

function norm(v: [number, number]) {
  return Math.hypot(v[0], v[1]);
}

export default function OrthoBasis() {
  const [a, setA] = useState<[number, number]>([1, 0]);
  const [b, setB] = useState<[number, number]>([0, 1]);
  const [x, setX] = useState<[number, number]>([1.5, 0.8]);

  const aHat = useMemo<[number, number]>(() => {
    const n = norm(a) || 1;
    return [a[0] / n, a[1] / n];
  }, [a]);

  const bProj = useMemo<[number, number]>(() => {
    // Gram-Schmidt step: make b orthogonal to a
    const projCoef = dot(b, aHat);
    const ortho = [b[0] - projCoef * aHat[0], b[1] - projCoef * aHat[1]];
    const n = norm(ortho) || 1;
    return [ortho[0] / n, ortho[1] / n];
  }, [aHat, b]);

  const coords = useMemo(() => {
    const cx = dot(x, aHat);
    const cy = dot(x, bProj);
    return { cx, cy };
  }, [x, aHat, bProj]);

  return (
    <VizPanel title="正交基与坐标" desc="使用 Gram-Schmidt 将第二个向量正交化；在正交基下投影最简">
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
          <span className="control-label">目标 x.x</span>
          <input type="range" min={-3} max={3} step={0.1} value={x[0]} onChange={(e) => setX([+e.target.value, x[1]])} />
        </div>
        <div className="control-group">
          <span className="control-label">目标 x.y</span>
          <input type="range" min={-3} max={3} step={0.1} value={x[1]} onChange={(e) => setX([x[0], +e.target.value])} />
        </div>
        <div className="pill">坐标：({coords.cx.toFixed(2)}, {coords.cy.toFixed(2)}) 在正交基 (â, b̂⊥)</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          { type: 'scatter', mode: 'lines+markers+text', x: [0, aHat[0]], y: [0, aHat[1]], name: 'â (单位)', line: { color: '#2563eb', width: 4 }, text: ['', 'â'], textposition: 'top right' },
          { type: 'scatter', mode: 'lines+markers+text', x: [0, bProj[0]], y: [0, bProj[1]], name: 'b̂⊥', line: { color: '#f59e0b', width: 4 }, text: ['', 'b̂⊥'], textposition: 'top right' },
          { type: 'scatter', mode: 'markers+text', x: [x[0]], y: [x[1]], name: 'x', marker: { size: 10, color: '#22c55e' }, text: [`x`], textposition: 'top center' },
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





