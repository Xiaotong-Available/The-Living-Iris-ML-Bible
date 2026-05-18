'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function eig2x2Sym(a: number, b: number, c: number) {
  const tr = a + c;
  const det = a * c - b * b;
  const disc = Math.max(0, tr * tr / 4 - det);
  const s = Math.sqrt(disc);
  const l1 = tr / 2 + s;
  const l2 = tr / 2 - s;
  const vec = (lam: number): [number, number] => {
    if (Math.abs(b) > 1e-8) return [b, lam - a];
    if (Math.abs(a - lam) > 1e-8) return [1, 0];
    return [0, 1];
  };
  const normalize = (v: [number, number]) => {
    const n = Math.hypot(v[0], v[1]) || 1;
    return [v[0] / n, v[1] / n] as [number, number];
  };
  const v1 = normalize(vec(l1));
  const v2 = normalize(vec(l2));
  return { l1, l2, v1, v2 };
}

export default function SymDiag2D() {
  const [a, setA] = useState(1.1);
  const [b, setB] = useState(0.4);
  const [c, setC] = useState(0.7);

  const eig = useMemo(() => eig2x2Sym(a, b, c), [a, b, c]);

  const Lambda = [
    [eig.l1, 0],
    [0, eig.l2],
  ];
  const Q = [
    [eig.v1[0], eig.v2[0]],
    [eig.v1[1], eig.v2[1]],
  ];
  const reconstruct = useMemo(() => {
    // Â = Q Λ Qᵀ
    const QT = [
      [Q[0][0], Q[1][0]],
      [Q[0][1], Q[1][1]],
    ];
    const temp = [
      [Q[0][0] * Lambda[0][0] + Q[0][1] * Lambda[1][0], Q[0][0] * Lambda[0][1] + Q[0][1] * Lambda[1][1]],
      [Q[1][0] * Lambda[0][0] + Q[1][1] * Lambda[1][0], Q[1][0] * Lambda[0][1] + Q[1][1] * Lambda[1][1]],
    ];
    const Ahat = [
      [temp[0][0] * QT[0][0] + temp[0][1] * QT[1][0], temp[0][0] * QT[0][1] + temp[0][1] * QT[1][1]],
      [temp[1][0] * QT[0][0] + temp[1][1] * QT[1][0], temp[1][0] * QT[0][1] + temp[1][1] * QT[1][1]],
    ];
    return Ahat.map((row) => row.map((v) => +v.toFixed(3)));
  }, [Q, Lambda]);

  return (
    <VizPanel title="正交对角化（2×2 对称）" desc="A = QΛQᵀ，展示特征值、特征向量（Q）与重构 Â">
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
        <div className="pill">λ₁ = {eig.l1.toFixed(3)}, λ₂ = {eig.l2.toFixed(3)}</div>
        <div className="pill">Q ≈ [[{eig.v1[0].toFixed(2)}, {eig.v2[0].toFixed(2)}],[{eig.v1[1].toFixed(2)}, {eig.v2[1].toFixed(2)}]]</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            {
              z: [
                [a, b],
                [b, c],
              ],
              type: 'heatmap',
              colorscale: 'Blues',
              showscale: true,
              text: [
                [a.toFixed(2), b.toFixed(2)],
                [b.toFixed(2), c.toFixed(2)],
              ],
              texttemplate: '%{text}',
            },
          ]}
          layout={{ title: 'A（对称）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            {
              z: Lambda,
              type: 'heatmap',
              colorscale: 'Greens',
              showscale: true,
              text: Lambda.map((r) => r.map((v) => v.toFixed(2))),
              texttemplate: '%{text}',
            },
          ]}
          layout={{ title: 'Λ（特征值）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            {
              z: Q,
              type: 'heatmap',
              colorscale: 'Oranges',
              showscale: true,
              text: Q.map((r) => r.map((v) => v.toFixed(2))),
              texttemplate: '%{text}',
            },
          ]}
          layout={{ title: 'Q（列为特征向量）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 220 }}
          data={[
            {
              z: reconstruct,
              type: 'heatmap',
              colorscale: 'Viridis',
              showscale: true,
              text: reconstruct.map((r) => r.map((v) => v.toFixed(3))),
              texttemplate: '%{text}',
            },
          ]}
          layout={{ title: '重构 Â = QΛQᵀ', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
      </div>
    </VizPanel>
  );
}





