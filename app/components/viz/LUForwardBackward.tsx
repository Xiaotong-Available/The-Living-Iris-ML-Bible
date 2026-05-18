'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function randomMatrix(n: number) {
  return Array.from({ length: n }, () =>
    Array.from({ length: n }, () => +(Math.random() * 2 - 1).toFixed(2)),
  );
}

function randomVector(n: number) {
  return Array.from({ length: n }, () => +(Math.random() * 2 - 1).toFixed(2));
}

// 简单前代/回代，不做主元检查
function forwardSub(L: number[][], b: number[]) {
  const n = L.length;
  const y = Array.from({ length: n }, () => 0);
  for (let i = 0; i < n; i += 1) {
    let s = 0;
    for (let j = 0; j < i; j += 1) s += L[i][j] * y[j];
    y[i] = +((b[i] - s) / (L[i][i] || 1)).toFixed(3);
  }
  return y;
}

function backSub(U: number[][], y: number[]) {
  const n = U.length;
  const x = Array.from({ length: n }, () => 0);
  for (let i = n - 1; i >= 0; i -= 1) {
    let s = 0;
    for (let j = i + 1; j < n; j += 1) s += U[i][j] * x[j];
    x[i] = +((y[i] - s) / (U[i][i] || 1)).toFixed(3);
  }
  return x;
}

export default function LUForwardBackward() {
  const [n, setN] = useState(3);
  const [seed, setSeed] = useState(0);

  const A = useMemo(() => {
    void seed;
    return randomMatrix(n);
  }, [n, seed]);
  const b = useMemo(() => {
    void seed;
    return randomVector(n);
  }, [n, seed]);

  const { L, U, ok } = useMemo(() => {
    const Lm = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
    );
    const Um = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
    let success = true;
    for (let k = 0; k < n; k += 1) {
      for (let j = k; j < n; j += 1) {
        let sum = 0;
        for (let t = 0; t < k; t += 1) sum += Lm[k][t] * Um[t][j];
        Um[k][j] = +(A[k][j] - sum).toFixed(2);
      }
      if (Math.abs(Um[k][k]) < 1e-8) {
        success = false;
        break;
      }
      for (let i = k + 1; i < n; i += 1) {
        let sum = 0;
        for (let t = 0; t < k; t += 1) sum += Lm[i][t] * Um[t][k];
        Lm[i][k] = +((A[i][k] - sum) / Um[k][k]).toFixed(2);
      }
    }
    return { L: Lm, U: Um, ok: success };
  }, [A, n]);

  const { y, x } = useMemo(() => {
    if (!ok) return { y: [], x: [] };
    const yv = forwardSub(L, b);
    const xv = backSub(U, yv);
    return { y: yv, x: xv };
  }, [L, U, b, ok]);

  return (
    <VizPanel title="前代与回代" desc="示意 PA=LU 时的 Ly=b、Ux=y 求解流程（此处未做主元，仅演示）">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">规模 n</span>
          <input type="number" min={2} max={4} value={n} onChange={(e) => setN(+e.target.value)} />
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机 A, b
        </button>
        <div className="pill">状态：{ok ? '成功（未主元）' : '失败：需主元/置换 P'}</div>
      </div>
      <div className="panel" style={{ marginTop: 12 }}>
        <div className="panel-title">数值结果</div>
        <div className="panel-desc">
          b = [{b.join(', ')}]<br />
          y = {y.length ? `[${y.join(', ')}]` : '不可用'}<br />
          x = {x.length ? `[${x.join(', ')}]` : '不可用'}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginTop: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { z: L, type: 'heatmap', colorscale: 'Greens', showscale: true, text: L.map((r) => r.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'L', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { z: U, type: 'heatmap', colorscale: 'Oranges', showscale: true, text: U.map((r) => r.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'U', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
      </div>
    </VizPanel>
  );
}





