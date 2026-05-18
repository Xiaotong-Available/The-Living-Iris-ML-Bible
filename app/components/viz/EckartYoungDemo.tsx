'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function randMatrix(m: number, n: number) {
  return Array.from({ length: m }, () =>
    Array.from({ length: n }, () => +(Math.random() * 2 - 1).toFixed(2)),
  );
}

function dot(a: number[], b: number[]) {
  return a.reduce((s, v, i) => s + v * b[i], 0);
}

function normv(v: number[]) {
  return Math.sqrt(v.reduce((s, x) => s + x * x, 0)) || 1;
}

// 简易截断 SVD (k<=3) 示意
function powerSVDk(A: number[][], k = 3, iters = 30) {
  const m = A.length;
  const n = A[0].length;
  const mv = (v: number[]) => A.map((row) => dot(row, v));
  const mtv = (u: number[]) =>
    Array.from({ length: n }, (_, j) => A.reduce((s, row, i) => s + row[j] * u[i], 0));

  const runOne = () => {
    let v = Array.from({ length: n }, () => Math.random() * 2 - 1);
    for (let t = 0; t < iters; t += 1) {
      let u = mv(v);
      u = u.map((x) => x / normv(u));
      v = mtv(u);
      v = v.map((x) => x / normv(v));
    }
    let u = mv(v);
    const sigma = normv(u);
    u = u.map((x) => x / (sigma || 1));
    return { u, v, sigma };
  };

  const sigmas: number[] = [];
  const us: number[][] = [];
  const vs: number[][] = [];
  let B = A.map((row) => row.slice());
  for (let i = 0; i < k; i += 1) {
    const { u, v, sigma } = runOne();
    sigmas.push(sigma);
    us.push(u);
    vs.push(v);
    B = B.map((row, r) => row.map((val, c) => val - sigma * u[r] * v[c]));
  }
  return { sigmas, us, vs };
}

function reconstruct(us: number[][], vs: number[][], sigmas: number[], rank: number, m: number, n: number) {
  const r = Math.min(rank, sigmas.length);
  const Ahat = Array.from({ length: m }, () => Array.from({ length: n }, () => 0));
  for (let k = 0; k < r; k += 1) {
    const sigma = sigmas[k];
    for (let i = 0; i < m; i += 1) {
      for (let j = 0; j < n; j += 1) {
        Ahat[i][j] += sigma * (us[k][i] || 0) * (vs[k][j] || 0);
      }
    }
  }
  return Ahat.map((row) => row.map((v) => +v.toFixed(2)));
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

export default function EckartYoungDemo() {
  const [m, setM] = useState(5);
  const [n, setN] = useState(5);
  const [rank, setRank] = useState(2);
  const [seed, setSeed] = useState(0);

  const A = useMemo(() => {
    void seed;
    return randMatrix(m, n);
  }, [m, n, seed]);

  const svd = useMemo(() => powerSVDk(A, 3, 40), [A]);
  const Ahat = useMemo(() => reconstruct(svd.us, svd.vs, svd.sigmas, rank, m, n), [svd, rank, m, n]);
  const err = useMemo(() => frobDiff(A, Ahat), [A, Ahat]);

  return (
    <VizPanel title="Eckart–Young 低秩近似（示意）" desc="截断前 r 个奇异分量（简易幂法近似），查看重构与 Fro 误差">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">行 m</span>
          <input type="number" min={3} max={8} value={m} onChange={(e) => setM(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">列 n</span>
          <input type="number" min={3} max={8} value={n} onChange={(e) => setN(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">截断 rank</span>
          <input type="range" min={1} max={3} step={1} value={rank} onChange={(e) => setRank(+e.target.value)} />
          <span className="control-label">r = {rank}</span>
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机 A
        </button>
        <div className="pill">σ（近似）：{svd.sigmas.map((s) => s.toFixed(3)).join(', ')}</div>
        <div className="pill">||A - Â||_F ≈ {err.toFixed(3)}（示意）</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { z: A, type: 'heatmap', colorscale: 'Blues', showscale: true, text: A.map((r) => r.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'A', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { x: ['σ₁', 'σ₂', 'σ₃'], y: svd.sigmas, type: 'bar', marker: { color: ['#2563eb', '#f59e0b', '#22c55e'] } },
          ]}
          layout={{ title: '前 3 奇异值（近似）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { z: Ahat, type: 'heatmap', colorscale: 'Greens', showscale: true, text: Ahat.map((r) => r.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: `Â (rank=${rank})`, margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
      </div>
      <div className="panel" style={{ marginTop: 12 }}>
        <div className="panel-title">说明</div>
        <div className="panel-desc">
          近似 SVD 仅用于交互示意，真实应用请用稳定 SVD。Eckart–Young 定理说明：截断到 r 给出 Fro/2-范数下的最佳秩 r 近似。
        </div>
      </div>
    </VizPanel>
  );
}





