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

// 简易截断 SVD 近似（幂法前 k=3），示意用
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
      const nu = normv(u);
      u = u.map((x) => x / nu);
      v = mtv(u);
      const nv = normv(v);
      v = v.map((x) => x / nv);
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
    // deflate
    B = B.map((row, r) =>
      row.map((val, c) => val - sigma * u[r] * v[c]),
    );
  }
  return { sigmas, us, vs };
}

export default function SVDDeepDive() {
  const [m, setM] = useState(6);
  const [n, setN] = useState(6);
  const [seed, setSeed] = useState(0);
  const [k, setK] = useState(3);

  const A = useMemo(() => {
    void seed;
    return randMatrix(m, n);
  }, [m, n, seed]);

  const { sigmas } = useMemo(() => powerSVDk(A, 3, 40), [A]);
  const totalEnergy = useMemo(() => sigmas.reduce((s, sgm) => s + sgm * sgm, 0), [sigmas]);
  const cumEnergy = useMemo(() => sigmas.map((_, i) => sigmas.slice(0, i + 1).reduce((s, sgm) => s + sgm * sgm, 0)), [sigmas]);

  return (
    <VizPanel title="奇异值谱与能量" desc="查看前 3 个奇异值的衰减、累计能量比例与条件数（示意幂法近似）">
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
          <span className="control-label">能量显示前 k</span>
          <input type="range" min={1} max={3} step={1} value={k} onChange={(e) => setK(+e.target.value)} />
          <span className="control-label">k = {k}</span>
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机 A
        </button>
        {sigmas.length >= 2 && (
          <div className="pill">条件数 κ ≈ {(sigmas[0] / sigmas[sigmas.length - 1]).toFixed(3)}</div>
        )}
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 240 }}
        data={[
          { x: ['σ₁', 'σ₂', 'σ₃'], y: sigmas, type: 'bar', marker: { color: ['#2563eb', '#f59e0b', '#22c55e'] } },
        ]}
        layout={{
          title: '奇异值（前3，近似）',
          margin: { l: 40, r: 10, t: 40, b: 40 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 220 }}
        data={[
          {
            x: ['1', '2', '3'],
            y: cumEnergy.map((v) => (v / totalEnergy) || 0),
            type: 'bar',
            marker: { color: ['#2563eb', '#f59e0b', '#22c55e'] },
            name: '累计能量占比',
          },
        ]}
        layout={{
          title: '累计能量占比',
          margin: { l: 50, r: 10, t: 30, b: 40 },
          yaxis: { range: [0, 1], tickformat: '.0%', title: '比例' },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
      <div className="panel" style={{ marginTop: 12 }}>
        <div className="panel-title">说明</div>
        <div className="panel-desc">
          奇异值与能量使用简化幂法近似，仅示意谱衰减与能量分布；实际应用请用稳定 SVD。条件数反映谱跨度，跨度大则病态。
        </div>
      </div>
    </VizPanel>
  );
}





