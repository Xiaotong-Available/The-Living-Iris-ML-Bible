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

export default function MatrixProductHeatmap() {
  const [m, setM] = useState(3);
  const [k, setK] = useState(3);
  const [n, setN] = useState(3);
  const [A, setA] = useState(() => randomMatrix(3, 3));
  const [B, setB] = useState(() => randomMatrix(3, 3));

  const C = useMemo(() => {
    const res = Array.from({ length: m }, () => Array.from({ length: n }, () => 0));
    for (let i = 0; i < m; i += 1) {
      for (let j = 0; j < n; j += 1) {
        let sum = 0;
        for (let t = 0; t < k; t += 1) sum += (A[i]?.[t] ?? 0) * (B[t]?.[j] ?? 0);
        res[i][j] = +sum.toFixed(2);
      }
    }
    return res;
  }, [A, B, m, k, n]);

  const reset = () => {
    setA(randomMatrix(m, k));
    setB(randomMatrix(k, n));
  };

  return (
    <VizPanel title="矩阵乘积热力图" desc="调整维度 m×k 与 k×n，观察乘积模式">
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
        <button className="btn" type="button" onClick={reset}>
          随机矩阵
        </button>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 340 }}
        data={[
          {
            z: A,
            type: 'heatmap',
            colorscale: 'Blues',
            showscale: false,
            x: Array.from({ length: k }, (_, i) => `k${i}`),
            y: Array.from({ length: m }, (_, i) => `m${i}`),
            name: 'A',
          },
          {
            z: B,
            type: 'heatmap',
            colorscale: 'Oranges',
            showscale: false,
            x: Array.from({ length: n }, (_, i) => `n${i}`),
            y: Array.from({ length: k }, (_, i) => `k${i}`),
            name: 'B',
            xaxis: 'x2',
            yaxis: 'y2',
          },
          {
            z: C,
            type: 'heatmap',
            colorscale: 'Viridis',
            showscale: true,
            x: Array.from({ length: n }, (_, i) => `n${i}`),
            y: Array.from({ length: m }, (_, i) => `m${i}`),
            name: 'A@B',
            xaxis: 'x3',
            yaxis: 'y3',
          },
        ]}
        layout={{
          grid: { rows: 1, columns: 3, pattern: 'independent' },
          margin: { l: 30, r: 10, t: 10, b: 30 },
        }}
      />
    </VizPanel>
  );
}

