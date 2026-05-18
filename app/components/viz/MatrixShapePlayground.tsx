'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function MatrixShapePlayground() {
  const [m, setM] = useState(3);
  const [n, setN] = useState(3);

  const mat = useMemo(
    () =>
      Array.from({ length: m }, () =>
        Array.from({ length: n }, () => +(Math.random() * 2 - 1).toFixed(2)),
      ),
    [m, n],
  );

  return (
    <VizPanel title="矩阵形状与元素" desc="选择行 m、列 n，直观看矩阵元素布局与随机示例">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">行 m</span>
          <input type="number" min={1} max={6} value={m} onChange={(e) => setM(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">列 n</span>
          <input type="number" min={1} max={6} value={n} onChange={(e) => setN(+e.target.value)} />
        </div>
        <div className="pill">形状：{m} × {n}</div>
        <div className="pill">行 = 输出分量；列 = 基向量映射</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 320 }}
        data={[
          {
            z: mat,
            type: 'heatmap',
            colorscale: 'Blues',
            showscale: true,
          },
        ]}
        layout={{
          margin: { l: 40, r: 10, t: 10, b: 40 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
          xaxis: { title: '列 index' },
          yaxis: { title: '行 index' },
        }}
      />
    </VizPanel>
  );
}






