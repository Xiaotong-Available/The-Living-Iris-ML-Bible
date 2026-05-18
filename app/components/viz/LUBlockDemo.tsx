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

export default function LUBlockDemo() {
  const [n, setN] = useState(3);
  const [seed, setSeed] = useState(0);
  const A = useMemo(() => {
    void seed;
    return randomMatrix(n);
  }, [n, seed]);

  // 简单的 Doolittle（不含主元）示意；非稳健，n<=4 用于可视化
  const { L, U, ok } = useMemo(() => {
    const Lm = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
    );
    const Um = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
    let success = true;
    for (let k = 0; k < n; k += 1) {
      // U 行
      for (let j = k; j < n; j += 1) {
        let sum = 0;
        for (let t = 0; t < k; t += 1) sum += Lm[k][t] * Um[t][j];
        Um[k][j] = +(A[k][j] - sum).toFixed(2);
      }
      if (Math.abs(Um[k][k]) < 1e-8) {
        success = false;
        break;
      }
      // L 列
      for (let i = k + 1; i < n; i += 1) {
        let sum = 0;
        for (let t = 0; t < k; t += 1) sum += Lm[i][t] * Um[t][k];
        Lm[i][k] = +((A[i][k] - sum) / Um[k][k]).toFixed(2);
      }
    }
    return { L: Lm, U: Um, ok: success };
  }, [A, n]);

  return (
    <VizPanel title="LU 结构示意" desc="随机矩阵做简易 LU（无主元），可视化 L/U 的三角形形状与对角元">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">规模 n</span>
          <input type="number" min={2} max={4} value={n} onChange={(e) => setN(+e.target.value)} />
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机 A
        </button>
        <div className="pill">状态：{ok ? '成功（未做主元）' : '失败：对角过小/零，需要主元或置换'}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            { z: A, type: 'heatmap', colorscale: 'Blues', showscale: true, text: A.map((r) => r.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'A', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            { z: L, type: 'heatmap', colorscale: 'Greens', showscale: true, text: L.map((r) => r.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'L（下三角，对角=1）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            { z: U, type: 'heatmap', colorscale: 'Oranges', showscale: true, text: U.map((r) => r.map((v) => v.toString())), texttemplate: '%{text}' },
          ]}
          layout={{ title: 'U（上三角）', margin: { l: 40, r: 10, t: 40, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)' }}
        />
      </div>
    </VizPanel>
  );
}





