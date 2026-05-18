'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

function randMatrix(m: number, n: number) {
  return Array.from({ length: m }, () =>
    Array.from({ length: n }, () => +(Math.random()).toFixed(2)),
  );
}

function frobDiff(A: number[][], B: number[][]) {
  let s = 0;
  for (let i = 0; i < A.length; i += 1) {
    for (let j = 0; j < A[0].length; j += 1) {
      const d = A[i][j] - (B[i]?.[j] ?? 0);
      s += d * d;
    }
  }
  return Math.sqrt(s);
}

export default function NMFApprox() {
  const [m, setM] = useState(4);
  const [n, setN] = useState(4);
  const [r, setR] = useState(2);
  const [seed, setSeed] = useState(0);

  const W = useMemo(() => {
    void seed;
    return randMatrix(m, r);
  }, [m, r, seed]);
  const H = useMemo(() => {
    void seed;
    return randMatrix(r, n);
  }, [r, n, seed]);

  const A = useMemo(() => {
    const res = Array.from({ length: m }, () => Array.from({ length: n }, () => 0));
    for (let i = 0; i < m; i += 1) for (let k = 0; k < r; k += 1) for (let j = 0; j < n; j += 1) {
      res[i][j] += W[i][k] * H[k][j];
    }
    return res.map((row) => row.map((v) => +v.toFixed(2)));
  }, [W, H, m, n, r]);

  const err = frobDiff(A, A); // 这里 A 就是重构（示意生成 W,H 即给出 A）

  return (
    <VizPanel title="NMF 部件近似（生成式示意）" desc="随机非负 W,H 生成 A≈W·H，展示部件组合与矩阵形状">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">行 m</span>
          <input type="number" min={2} max={6} value={m} onChange={(e) => setM(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">列 n</span>
          <input type="number" min={2} max={6} value={n} onChange={(e) => setN(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">rank r</span>
          <input type="number" min={1} max={4} value={r} onChange={(e) => setR(+e.target.value)} />
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机 W,H
        </button>
        <div className="pill">形状：W {m}×{r} · H {r}×{n} → A {m}×{n}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 200 }}
          data={[
            { z: W, type: 'heatmap', colorscale: 'Blues', showscale: true, text: W.map((row) => row.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'W（部件）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 200 }}
          data={[
            { z: H, type: 'heatmap', colorscale: 'Oranges', showscale: true, text: H.map((row) => row.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'H（系数）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 200 }}
          data={[
            { z: A, type: 'heatmap', colorscale: 'Greens', showscale: true, text: A.map((row) => row.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'A ≈ W·H（示意）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
      </div>
      <div className="panel" style={{ marginTop: 12 }}>
        <div className="panel-title">说明</div>
        <div className="panel-desc">
          此示例为生成式演示：随机非负 W,H 直接生成 A，以突出"部件+系数"的结构。真实 NMF 需迭代求解最小化 ||A-WH||，常用乘法更新或梯度法。
        </div>
      </div>
    </VizPanel>
  );
}
