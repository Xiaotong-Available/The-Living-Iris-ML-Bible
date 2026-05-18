'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function norm(v: [number, number]) {
  return Math.hypot(v[0], v[1]);
}

function mul(mat: number[][], v: [number, number]): [number, number] {
  return [mat[0][0] * v[0] + mat[0][1] * v[1], mat[1][0] * v[0] + mat[1][1] * v[1]];
}

export default function PowerIteration() {
  const [a, setA] = useState(1.2);
  const [b, setB] = useState(0.2);
  const [c, setC] = useState(0.2); // symmetric -> [[a,b],[b,c]]
  const [iter, setIter] = useState(8);

  const mat = useMemo(() => [[a, b], [b, c]], [a, b, c]);

  const seq = useMemo(() => {
    const steps: { v: [number, number]; rayleigh: number }[] = [];
    let v: [number, number] = [1, 0.3];
    for (let k = 0; k < iter; k += 1) {
      const w = mul(mat, v);
      const n = norm(w) || 1;
      const vNext: [number, number] = [w[0] / n, w[1] / n];
      const rayleigh = (vNext[0] * (mat[0][0] * vNext[0] + mat[0][1] * vNext[1]) +
        vNext[1] * (mat[1][0] * vNext[0] + mat[1][1] * vNext[1]));
      steps.push({ v: vNext, rayleigh });
      v = vNext;
    }
    return steps;
  }, [mat, iter]);

  const last = seq[seq.length - 1];

  return (
    <VizPanel title="幂迭代（主特征向量）" desc="对称 2×2 矩阵，幂迭代逼近最大特征向量与特征值（Rayleigh 商）">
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
          <span className="control-label">迭代次数</span>
          <input type="range" min={1} max={20} step={1} value={iter} onChange={(e) => setIter(+e.target.value)} />
          <span className="control-label">{iter} 次</span>
        </div>
        {last && <div className="pill">估计 λ_max ≈ {last.rayleigh.toFixed(3)}，方向 ≈ ({last.v[0].toFixed(2)}, {last.v[1].toFixed(2)})</div>}
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 340 }}
        data={[
          ...seq.map((s, idx) => ({
            type: 'scatter',
            mode: 'lines+markers+text',
            x: [0, s.v[0]],
            y: [0, s.v[1]],
            name: `iter ${idx + 1}`,
            line: { width: 2, color: `rgba(37,99,235,${0.2 + 0.6 * (idx + 1) / seq.length})` },
            marker: { size: 6, color: '#2563eb' },
            text: ['', `${idx + 1}`],
            textposition: 'top right',
            showlegend: idx === 0,
          })),
        ]}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-2, 2], zeroline: true, showgrid: false },
          yaxis: { range: [-2, 2], zeroline: true, showgrid: false, scaleanchor: 'x' },
          legend: { orientation: 'h', y: -0.2 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 220 }}
        data={[
          {
            x: seq.map((_, i) => i + 1),
            y: seq.map((s) => s.rayleigh),
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#f59e0b', width: 3 },
            marker: { size: 6 },
            name: 'Rayleigh 商',
          },
        ]}
        layout={{
          margin: { l: 50, r: 10, t: 10, b: 40 },
          xaxis: { title: '迭代' },
          yaxis: { title: 'Rayleigh 商 (≈ λ_max)' },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}





