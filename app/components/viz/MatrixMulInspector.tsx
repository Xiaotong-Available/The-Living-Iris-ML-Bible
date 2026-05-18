'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function randomMatrix(rows: number, cols: number) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => +(Math.random() * 2 - 1).toFixed(2)),
  );
}

export default function MatrixMulInspector() {
  const [m, setM] = useState(3);
  const [k, setK] = useState(3);
  const [n, setN] = useState(3);
  const [A, setA] = useState(() => randomMatrix(3, 3));
  const [B, setB] = useState(() => randomMatrix(3, 3));
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);

  const C = useMemo(() => {
    const res = Array.from({ length: m }, () => Array.from({ length: n }, () => 0));
    for (let r = 0; r < m; r += 1) {
      for (let c = 0; c < n; c += 1) {
        let sum = 0;
        for (let t = 0; t < k; t += 1) sum += (A[r]?.[t] ?? 0) * (B[t]?.[c] ?? 0);
        res[r][c] = +sum.toFixed(2);
      }
    }
    return res;
  }, [A, B, m, k, n]);

  const selectedRow = A[i] ?? [];
  const selectedCol = B.map((row) => row?.[j]).slice(0, k);
  const dot = useMemo(() => {
    let s = 0;
    for (let t = 0; t < k; t += 1) s += (selectedRow[t] ?? 0) * (selectedCol[t] ?? 0);
    return +s.toFixed(2);
  }, [selectedRow, selectedCol, k]);

  const reset = () => {
    setA(randomMatrix(m, k));
    setB(randomMatrix(k, n));
    setI(0);
    setJ(0);
  };

  return (
    <VizPanel title="cᵢⱼ = 行 · 列" desc="选择行 i 与列 j，观察单元格如何由点积获得">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">m</span>
          <input type="number" min={1} max={6} value={m} onChange={(e) => setM(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">k</span>
          <input type="number" min={1} max={6} value={k} onChange={(e) => setK(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">n</span>
          <input type="number" min={1} max={6} value={n} onChange={(e) => setN(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">行 i (0-based)</span>
          <input type="number" min={0} max={Math.max(0, m - 1)} value={i} onChange={(e) => setI(Math.max(0, Math.min(+e.target.value, m - 1)))} />
        </div>
        <div className="control-group">
          <span className="control-label">列 j (0-based)</span>
          <input type="number" min={0} max={Math.max(0, n - 1)} value={j} onChange={(e) => setJ(Math.max(0, Math.min(+e.target.value, n - 1)))} />
        </div>
        <button className="btn" type="button" onClick={reset}>随机矩阵</button>
        <div className="pill">形状：A {m}×{k} · B {k}×{n} → C {m}×{n}</div>
        <div className="pill">c[{i},{j}] = {dot}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 260 }}
          data={[
            {
              z: A,
              type: 'heatmap',
              colorscale: 'Blues',
              showscale: false,
              text: A.map((row) => row.map((v) => v.toString())),
              texttemplate: '%{text}',
            },
            {
              type: 'scatter',
              mode: 'lines',
              x: [-0.5, k - 0.5],
              y: [i - 0.5, i - 0.5],
              line: { color: '#ef4444', width: 2 },
              showlegend: false,
            },
            {
              type: 'scatter',
              mode: 'lines',
              x: [-0.5, k - 0.5],
              y: [i + 0.5, i + 0.5],
              line: { color: '#ef4444', width: 2 },
              showlegend: false,
            },
          ]}
          layout={{
            title: 'A 的第 i 行',
            margin: { l: 30, r: 10, t: 40, b: 40 },
            xaxis: { title: '列', range: [-0.5, k - 0.5] },
            yaxis: { title: '行', range: [-0.5, m - 0.5], autorange: 'reversed' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 260 }}
          data={[
            {
              z: B,
              type: 'heatmap',
              colorscale: 'Oranges',
              showscale: false,
              text: B.map((row) => row.map((v) => v.toString())),
              texttemplate: '%{text}',
            },
            {
              type: 'scatter',
              mode: 'lines',
              x: [j - 0.5, j - 0.5],
              y: [-0.5, k - 0.5],
              line: { color: '#22c55e', width: 2 },
              showlegend: false,
            },
            {
              type: 'scatter',
              mode: 'lines',
              x: [j + 0.5, j + 0.5],
              y: [-0.5, k - 0.5],
              line: { color: '#22c55e', width: 2 },
              showlegend: false,
            },
          ]}
          layout={{
            title: 'B 的第 j 列',
            margin: { l: 30, r: 10, t: 40, b: 40 },
            xaxis: { title: '列', range: [-0.5, n - 0.5] },
            yaxis: { title: '行', range: [-0.5, k - 0.5], autorange: 'reversed' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 260 }}
          data={[
            {
              z: C,
              type: 'heatmap',
              colorscale: 'Viridis',
              showscale: true,
              text: C.map((row) => row.map((v) => v.toString())),
              texttemplate: '%{text}',
            },
            {
              type: 'scatter',
              mode: 'markers+text',
              x: [j],
              y: [i],
              marker: { size: 14, color: '#ef4444' },
              text: [`c${i}${j}`],
              textposition: 'top center',
              name: '选中',
            },
          ]}
          layout={{
            title: '结果矩阵 C',
            margin: { l: 30, r: 10, t: 40, b: 40 },
            xaxis: { title: '列', range: [-0.5, n - 0.5] },
            yaxis: { title: '行', range: [-0.5, m - 0.5], autorange: 'reversed' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
        />
      </div>
    </VizPanel>
  );
}






