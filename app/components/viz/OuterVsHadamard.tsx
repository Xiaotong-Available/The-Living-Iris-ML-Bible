'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function OuterVsHadamard() {
  const [lenA, setLenA] = useState(3);
  const [lenB, setLenB] = useState(3);
  const [showNumber, setShowNumber] = useState(false);

  const a = useMemo(() => Array.from({ length: lenA }, () => +(Math.random()).toFixed(1)), [lenA]);
  const b = useMemo(() => Array.from({ length: lenB }, () => +(Math.random()).toFixed(1)), [lenB]);

  const outer = useMemo(() => a.map((av) => b.map((bv) => +(av * bv).toFixed(2))), [a, b]);
  const hadamard = useMemo(() => {
    const m = Math.min(lenA, lenB);
    return Array.from({ length: m }, (_, i) => +(a[i] * b[i]).toFixed(2));
  }, [a, b, lenA, lenB]);

  return (
    <VizPanel title="外积 vs 逐项积" desc="展示尺寸扩展（外积）与元素对应相乘（逐项积）的差异">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">|a|</span>
          <input type="number" min={2} max={6} value={lenA} onChange={(e) => setLenA(+e.target.value)} />
        </div>
        <div className="control-group">
          <span className="control-label">|b|</span>
          <input type="number" min={2} max={6} value={lenB} onChange={(e) => setLenB(+e.target.value)} />
        </div>
        <label className="pill" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={showNumber} onChange={(e) => setShowNumber(e.target.checked)} />
          显示数值
        </label>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 260 }}
          data={[
            {
              z: [a],
              type: 'heatmap',
              colorscale: 'Blues',
              showscale: false,
              text: showNumber ? [a] : undefined,
              texttemplate: '%{text}',
            },
          ]}
          layout={{ title: '向量 a', margin: { l: 30, r: 10, t: 30, b: 30 } }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 260 }}
          data={[
            {
              z: [b],
              type: 'heatmap',
              colorscale: 'Oranges',
              showscale: false,
              text: showNumber ? [b] : undefined,
              texttemplate: '%{text}',
            },
          ]}
          layout={{ title: '向量 b', margin: { l: 30, r: 10, t: 30, b: 30 } }}
        />
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 260 }}
          data={[
            {
              z: outer,
              type: 'heatmap',
              colorscale: 'Viridis',
              showscale: true,
              text: showNumber ? outer : undefined,
              texttemplate: '%{text}',
            },
          ]}
          layout={{ title: '外积 a⊗bᵀ', margin: { l: 30, r: 10, t: 30, b: 30 } }}
        />
      </div>
      <div className="pill">逐项积 (min(|a|,|b|))：[{hadamard.join(', ')}]</div>
    </VizPanel>
  );
}

