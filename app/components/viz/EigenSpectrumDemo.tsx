'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function symRand(n: number) {
  const A = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => Math.random() * 2 - 1),
  );
  // symmetrize
  for (let i = 0; i < n; i += 1) {
    for (let j = i + 1; j < n; j += 1) {
      const v = (A[i][j] + A[j][i]) / 2;
      A[i][j] = v;
      A[j][i] = v;
    }
  }
  return A;
}

// 简单幂方法+正交化获取前2特征（示意，不保证高精度）
function power2(A: number[][], iters = 30) {
  const n = A.length;
  const norm = (v: number[]) => Math.hypot(...v);
  const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0);
  const mv = (v: number[]) =>
    A.map((row) => row.reduce((s, val, j) => s + val * (v[j] || 0), 0));

  const step = (v: number[]) => {
    let w = mv(v);
    const nrm = norm(w) || 1;
    w = w.map((x) => x / nrm);
    const lam = dot(w, mv(w));
    return { v: w, lam };
  };

  // 1st
  let v1 = Array.from({ length: n }, () => Math.random() * 2 - 1);
  for (let k = 0; k < iters; k += 1) v1 = step(v1).v;
  const lam1 = step(v1).lam;

  // Deflate
  const proj = (v: number[], u: number[]) => {
    const coeff = dot(v, u);
    return v.map((x, i) => x - coeff * u[i]);
  };
  let v2 = Array.from({ length: n }, () => Math.random() * 2 - 1);
  for (let k = 0; k < iters; k += 1) {
    v2 = proj(step(v2).v, v1);
    const nrm = norm(v2) || 1;
    v2 = v2.map((x) => x / nrm);
  }
  const lam2 = step(v2).lam;

  return { vals: [lam1, lam2], vecs: [v1, v2] };
}

export default function EigenSpectrumDemo() {
  const [n, setN] = useState(4);
  const [seed, setSeed] = useState(0);
  const [rank, setRank] = useState(2);

  const A = useMemo(() => {
    void seed;
    return symRand(n);
  }, [n, seed]);

  const { vals, vecs } = useMemo(() => power2(A, 40), [A]);

  // 截断谱近似：保留前 rank=1/2 特征
  const approx = useMemo(() => {
    const r = Math.min(rank, vals.length);
    const recon = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
    for (let k = 0; k < r; k += 1) {
      for (let i = 0; i < n; i += 1) {
        for (let j = 0; j < n; j += 1) {
          recon[i][j] += vals[k] * vecs[k][i] * vecs[k][j];
        }
      }
    }
    return recon.map((row) => row.map((v) => +v.toFixed(2)));
  }, [n, vals, vecs, rank]);

  return (
    <VizPanel title="谱分布与截断近似" desc="对称矩阵的前两个特征值/向量，展示截断谱重构效果（示意）">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">规模 n</span>
          <input type="number" min={3} max={6} value={n} onChange={(e) => setN(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">截断 rank</span>
          <input type="range" min={1} max={2} step={1} value={rank} onChange={(e) => setRank(+e.target.value)} />
          <span className="control-label">保留前 {rank} 个特征</span>
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机 A
        </button>
        <div className="pill">λ₁≈{vals[0].toFixed(3)}，λ₂≈{vals[1].toFixed(3)}（示意幂法）</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { z: A, type: 'heatmap', colorscale: 'Blues', showscale: true, text: A.map((r) => r.map((v) => v.toFixed(2))), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'A（对称）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { x: ['λ₁', 'λ₂'], y: vals, type: 'bar', marker: { color: ['#2563eb', '#f59e0b'] }, name: '特征值' },
          ]}
          layout={{ title: '特征值（前2）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            { z: approx, type: 'heatmap', colorscale: 'Greens', showscale: true, text: approx.map((r) => r.map((v) => v.toFixed(2))), texttemplate: '%{text}' },
          ]}
          layout={{ title: `截断重构 (rank=${rank})`, margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
      </div>
      <div className="panel" style={{ marginTop: 12 }}>
        <div className="panel-title">说明</div>
        <div className="panel-desc">
          演示性质：幂迭代+正交化仅作示意，未做高精度/排序；适合交互理解谱主方向与截断近似。实际数值应用请使用稳定的特征分解算法。
        </div>
      </div>
    </VizPanel>
  );
}





