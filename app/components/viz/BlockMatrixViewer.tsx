'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

export default function BlockMatrixViewer() {
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(4);
  const [blockR, setBlockR] = useState(2);
  const [blockC, setBlockC] = useState(2);

  const divisors = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
  const divRows = divisors(rows);
  const divCols = divisors(cols);

  const [matSeed, setMatSeed] = useState(0);
  const mat = useMemo(() => {
    // seed not used for deterministic; toggling seed forces re-render/new random
    void matSeed;
    return Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => +(Math.random() * 2 - 1).toFixed(2)),
    );
  }, [rows, cols, matSeed]);

  const blockLines = useMemo(() => {
    const lines: { x0: number; x1: number; y0: number; y1: number }[] = [];
    if (blockR > 0) {
      const rStep = rows / blockR;
      for (let r = 1; r < blockR; r += 1) {
        const y = r * rStep - 0.5;
        lines.push({ x0: -0.5, x1: cols - 0.5, y0: y, y1: y });
      }
    }
    if (blockC > 0) {
      const cStep = cols / blockC;
      for (let c = 1; c < blockC; c += 1) {
        const x = c * cStep - 0.5;
        lines.push({ x0: x, x1: x, y0: -0.5, y1: rows - 0.5 });
      }
    }
    return lines;
  }, [rows, cols, blockR, blockC]);

  return (
    <VizPanel title="分块查看" desc="设置行/列与块划分，观察块边界与元素分布">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">行 (总)</span>
          <input type="number" min={2} max={8} value={rows} onChange={(e) => setRows(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">列 (总)</span>
          <input type="number" min={2} max={8} value={cols} onChange={(e) => setCols(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">块行数</span>
          <select
            value={blockR}
            onChange={(e) => setBlockR(+e.target.value)}
          >
            {divRows.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="control-group">
          <span className="control-label">块列数</span>
          <select
            value={blockC}
            onChange={(e) => setBlockC(+e.target.value)}
          >
            {divCols.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="pill">总形状：{rows}×{cols} | 块划分：{blockR}×{blockC}</div>
        <div className="pill">提示：块划分需整除行/列，保证边界对齐</div>
        <button className="btn" type="button" onClick={() => setMatSeed((s) => s + 1)}>
          重新随机矩阵
        </button>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={[
          {
            z: mat,
            type: 'heatmap',
            colorscale: 'Blues',
            showscale: true,
            text: mat.map((row) => row.map((v) => v.toString())),
            texttemplate: '%{text}',
          },
        ]}
        layout={{
          margin: { l: 40, r: 10, t: 10, b: 40 },
          xaxis: { title: '列', range: [-0.5, cols - 0.5] },
          yaxis: { title: '行', range: [-0.5, rows - 0.5], autorange: 'reversed' },
          shapes: blockLines.map((l) => ({
            type: 'line',
            x0: l.x0,
            x1: l.x1,
            y0: l.y0,
            y1: l.y1,
            line: { color: '#ef4444', width: 2 },
          })),
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}

