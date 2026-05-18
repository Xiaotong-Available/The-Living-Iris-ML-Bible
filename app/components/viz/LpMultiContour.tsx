'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

const presetP = [1, 1.5, 2, 3, 4];

export default function LpMultiContour() {
  const [pIndex, setPIndex] = useState(2);
  const p = presetP[pIndex] ?? 2;
  const [levels, setLevels] = useState(4);

  const { gridX, gridY, traces } = useMemo(() => {
    const xs = Array.from({ length: 70 }, (_, i) => -3.2 + (6.4 * i) / 69);
    const ys = Array.from({ length: 70 }, (_, i) => -3.2 + (6.4 * i) / 69);
    const build = (pp: number) => ys.map((y) => xs.map((x) => Math.pow(Math.pow(Math.abs(x), pp) + Math.pow(Math.abs(y), pp), 1 / pp)));
    const tr = presetP.map((pp, idx) => ({
      z: build(pp),
      x: xs,
      y: ys,
      type: 'contour' as const,
      name: `p=${pp}`,
      ncontours: levels,
      line: { width: idx === pIndex ? 3 : 1, color: idx === pIndex ? '#22d3ee' : 'rgba(255,255,255,0.35)' },
      showscale: false,
      contours: { coloring: 'none' },
    }));
    return { gridX: xs, gridY: ys, traces: tr };
  }, [levels, pIndex]);

  return (
    <VizPanel title="Lp 等高线对比" desc="在同一平面上比较不同 p 的范数等高线形状">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">选择 p</span>
          <input type="range" min={0} max={presetP.length - 1} step={1} value={pIndex} onChange={(e) => setPIndex(+e.target.value)} />
          <span className="control-label">当前 p = {p}</span>
        </div>
        <div className="control-group">
          <span className="control-label">等高线数量</span>
          <input type="range" min={2} max={10} step={1} value={levels} onChange={(e) => setLevels(+e.target.value)} />
          <span className="control-label">{levels} 层</span>
        </div>
        <div className="pill">比较：p=1（菱形） → p=2（圆） → p→∞（方形）</div>
      </div>
      <Plot
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: 360 }}
        data={traces}
        layout={{
          margin: { l: 30, r: 10, t: 10, b: 30 },
          xaxis: { range: [-3.5, 3.5], zeroline: true, showgrid: false },
          yaxis: { range: [-3.5, 3.5], zeroline: true, showgrid: false, scaleanchor: 'x' },
          legend: { orientation: 'h', y: -0.15 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
        }}
      />
    </VizPanel>
  );
}






