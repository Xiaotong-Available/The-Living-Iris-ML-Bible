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

function norm2(mat: number[][]) {
  return Math.sqrt(mat.reduce((s, row) => s + row.reduce((ss, v) => ss + v * v, 0), 0));
}

// 简单基于 SVD（使用 numeric JS? 无）=> 使用原生简单 power+deflate近似前2奇异，但为展示低秩近似，做 rank 1/2 近似。
// 这里为交互示意，非高精度。
function powerSVD2(A: number[][], iters = 30) {
  const m = A.length;
  const n = A[0].length;
  const mv = (v: number[]) => A.map((row) => dot(row, v));
  const mtv = (u: number[]) =>
    Array.from({ length: n }, (_, j) => A.reduce((s, row, i) => s + row[j] * u[i], 0));
  const normv = (v: number[]) => {
    const nrm = Math.sqrt(v.reduce((s, x) => s + x * x, 0));
    return nrm || 1;
  };
  const step = (v: number[]) => {
    let u = mv(v);
    const nu = normv(u);
    u = u.map((x) => x / nu);
    let v2 = mtv(u);
    const nv2 = normv(v2);
    v2 = v2.map((x) => x / nv2);
    return { u, v: v2, sigma: nv2 };
  };
  const runOne = () => {
    let v = Array.from({ length: n }, () => Math.random() * 2 - 1);
    for (let k = 0; k < iters; k += 1) v = step(v).v;
    const { u, v: vfin, sigma } = step(v);
    return { u, v: vfin, sigma };
  };

  const s1 = runOne();
  // deflate
  const Adef = A.map((row, i) =>
    row.map((val, j) => val - s1.sigma * s1.u[i] * s1.v[j]),
  );
  const s2 = runOne();

  return { sigmas: [s1.sigma, s2.sigma], us: [s1.u, s2.u], vs: [s1.v, s2.v], Adef };
}

export default function LowRankApprox() {
  const [m, setM] = useState(4);
  const [n, setN] = useState(4);
  const [rank, setRank] = useState(1);
  const [seed, setSeed] = useState(0);

  const A = useMemo(() => {
    void seed;
    return randMatrix(m, n);
  }, [m, n, seed]);

  const svd = useMemo(() => powerSVD2(A, 40), [A]);

  const approx = useMemo(() => {
    const r = Math.min(rank, 2);
    const recon = Array.from({ length: m }, () => Array.from({ length: n }, () => 0));
    for (let k = 0; k < r; k += 1) {
      const sigma = svd.sigmas[k];
      for (let i = 0; i < m; i += 1) {
        for (let j = 0; j < n; j += 1) {
          recon[i][j] += sigma * (svd.us[k][i] || 0) * (svd.vs[k][j] || 0);
        }
      }
    }
    return recon.map((row) => row.map((v) => +v.toFixed(2)));
  }, [m, n, rank, svd]);

  const err = useMemo(() => {
    const diff = A.map((row, i) => row.map((val, j) => val - approx[i][j]));
    return norm2(diff);
  }, [A, approx]);

  return (
    <VizPanel title="低秩近似（示意）" desc="截断前 r 个奇异分量（简易幂法近似），查看重构与误差">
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
          <span className="control-label">截断 rank</span>
          <input type="range" min={1} max={2} step={1} value={rank} onChange={(e) => setRank(+e.target.value)} />
          <span className="control-label">保留前 {rank} 个奇异值</span>
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机 A
        </button>
        <div className="pill">σ₁≈{svd.sigmas[0].toFixed(3)}，σ₂≈{svd.sigmas[1].toFixed(3)}（近似）</div>
        <div className="pill">重构误差 ||A-Â||₂ ≈ {err.toFixed(3)}（示意）</div>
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
            { x: ['σ₁', 'σ₂'], y: svd.sigmas, type: 'bar', marker: { color: ['#2563eb', '#f59e0b'] }, name: '奇异值(近似)' },
          ]}
          layout={{ title: '前 2 奇异值（近似）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { z: approx, type: 'heatmap', colorscale: 'Greens', showscale: true, text: approx.map((r) => r.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: `重构 Â (rank=${rank})`, margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
      </div>
      <div className="panel" style={{ marginTop: 12 }}>
        <div className="panel-title">说明</div>
        <div className="panel-desc">
          为交互示意，奇异值/奇异向量使用简化幂法与 deflate，精度有限；实际应用请使用稳定的 SVD 算法。低秩截断对应 Eckart–Young 最优近似思想。
        </div>
      </div>
    </VizPanel>
  );
}





