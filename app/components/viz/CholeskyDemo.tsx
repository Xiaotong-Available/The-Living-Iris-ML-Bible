'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function randomSPD(n: number) {
  // 生成随机矩阵 M，再令 A = M^T M + αI 保证 SPD
  const M = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => Math.random() * 2 - 1),
  );
  const A = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1) {
      let s = 0;
      for (let k = 0; k < n; k += 1) s += M[k][i] * M[k][j];
      A[i][j] = s;
    }
  }
  // 加大对角保证正定
  for (let i = 0; i < n; i += 1) A[i][i] += n;
  return A;
}

function chol(A: number[][]) {
  const n = A.length;
  const L = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j <= i; j += 1) {
      let sum = 0;
      for (let k = 0; k < j; k += 1) sum += L[i][k] * L[j][k];
      if (i === j) {
        const val = A[i][i] - sum;
        if (val <= 0) return { ok: false, L: [] };
        L[i][j] = Math.sqrt(val);
      } else {
        L[i][j] = (A[i][j] - sum) / L[j][j];
      }
    }
  }
  return { ok: true, L };
}

function reconstruct(L: number[][]) {
  const n = L.length;
  const A = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1) {
      let s = 0;
      for (let k = 0; k < n; k += 1) s += (L[i][k] || 0) * (L[j][k] || 0);
      A[i][j] = s;
    }
  }
  return A;
}

function diffNorm(A: number[][], B: number[][]) {
  let s = 0;
  for (let i = 0; i < A.length; i += 1) {
    for (let j = 0; j < A[0].length; j += 1) {
      const d = A[i][j] - B[i][j];
      s += d * d;
    }
  }
  return Math.sqrt(s);
}

export default function CholeskyDemo() {
  const [n, setN] = useState(3);
  const [seed, setSeed] = useState(0);

  const A = useMemo(() => {
    void seed;
    return randomSPD(n);
  }, [n, seed]);

  const { ok, L } = useMemo(() => chol(A), [A]);
  const Arec = useMemo(() => (ok ? reconstruct(L) : []), [L, ok]);
  const err = useMemo(() => (ok ? diffNorm(A, Arec) : NaN), [A, Arec, ok]);

  return (
    <VizPanel title="Cholesky 分解示意" desc="生成 SPD 矩阵并做 A=LLᵀ，查看 L 及重构误差">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">规模 n</span>
          <input type="number" min={2} max={5} value={n} onChange={(e) => setN(+e.target.value)} />
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机 SPD
        </button>
        <div className="pill">状态：{ok ? '成功（SPD）' : '失败：非 SPD 或数值问题'}</div>
        {ok && <div className="pill">重构误差 ||A-LLᵀ||₂ ≈ {err.toExponential(2)}</div>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            { z: A, type: 'heatmap', colorscale: 'Blues', showscale: true, text: A.map((r) => r.map((v) => v.toFixed(2))), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'A（SPD）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            { z: L, type: 'heatmap', colorscale: 'Greens', showscale: true, text: ok ? L.map((r) => r.map((v) => v.toFixed(2))) : [], texttemplate: '%{text}' },
          ]}
          layout={{ title: 'L（下三角）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            { z: Arec, type: 'heatmap', colorscale: 'Oranges', showscale: true, text: ok ? Arec.map((r) => r.map((v) => v.toFixed(2))) : [], texttemplate: '%{text}' },
          ]}
          layout={{ title: '重构 Â = LLᵀ', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
      </div>
    </VizPanel>
  );
}





