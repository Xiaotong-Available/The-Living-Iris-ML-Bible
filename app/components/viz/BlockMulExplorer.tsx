'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

function randBlock(rows: number, cols: number) {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => +(Math.random() * 2 - 1).toFixed(2)));
}

export default function BlockMulExplorer() {
  // 使用 2×2 块示意（每块视作一个“子矩阵”标量），突出块级行乘列模式
  const [showNumbers, setShowNumbers] = useState(true);
  const [seed, setSeed] = useState(0);

  const A = useMemo(() => {
    void seed;
    return randBlock(2, 2);
  }, [seed]);
  const B = useMemo(() => {
    void seed;
    return randBlock(2, 2);
  }, [seed]);

  const C = useMemo(() => {
    const res = Array.from({ length: 2 }, () => Array.from({ length: 2 }, () => 0));
    for (let i = 0; i < 2; i += 1) {
      for (let j = 0; j < 2; j += 1) {
        let s = 0;
        for (let k = 0; k < 2; k += 1) s += A[i][k] * B[k][j];
        res[i][j] = +s.toFixed(2);
      }
    }
    return res;
  }, [A, B]);

  const formula = '示意：C₁₁ = A₁₁·B₁₁ + A₁₂·B₂₁（块级行乘列，块视作子矩阵/子算子）。';

  return (
    <VizPanel title="块乘法示意（2×2 块）" desc="用 2×2 块级矩阵展示 Cᵢⱼ = Σ Aᵢₖ Bₖⱼ 的模式">
      <div className="control-bar">
        <label className="pill" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={showNumbers} onChange={(e) => setShowNumbers(e.target.checked)} />
          显示数值
        </label>
        <div className="pill">{formula}</div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新随机
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            {
              z: A,
              type: 'heatmap',
              colorscale: 'Blues',
              showscale: false,
              text: showNumbers ? A.map((r) => r.map((v) => v.toString())) : undefined,
              texttemplate: '%{text}',
            },
          ]}
          layout={{
            title: '块矩阵 A (2×2)',
            margin: { l: 30, r: 10, t: 40, b: 40 },
            xaxis: { title: '列块', tickvals: [0, 1], ticktext: ['B1', 'B2'] },
            yaxis: { title: '行块', tickvals: [0, 1], ticktext: ['A1', 'A2'], autorange: 'reversed' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            {
              z: B,
              type: 'heatmap',
              colorscale: 'Oranges',
              showscale: false,
              text: showNumbers ? B.map((r) => r.map((v) => v.toString())) : undefined,
              texttemplate: '%{text}',
            },
          ]}
          layout={{
            title: '块矩阵 B (2×2)',
            margin: { l: 30, r: 10, t: 40, b: 40 },
            xaxis: { title: '列块', tickvals: [0, 1], ticktext: ['B1', 'B2'] },
            yaxis: { title: '行块', tickvals: [0, 1], ticktext: ['A1', 'A2'], autorange: 'reversed' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 240 }}
          data={[
            {
              z: C,
              type: 'heatmap',
              colorscale: 'Viridis',
              showscale: true,
              text: showNumbers ? C.map((r) => r.map((v) => v.toString())) : undefined,
              texttemplate: '%{text}',
            },
          ]}
          layout={{
            title: '结果块 C = A@B',
            margin: { l: 30, r: 10, t: 40, b: 40 },
            xaxis: { title: '列块', tickvals: [0, 1], ticktext: ['B1', 'B2'] },
            yaxis: { title: '行块', tickvals: [0, 1], ticktext: ['A1', 'A2'], autorange: 'reversed' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
        />
      </div>
    </VizPanel>
  );
}

