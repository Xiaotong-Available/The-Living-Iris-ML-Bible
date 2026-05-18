'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

// 生成 3D 数据点
function generate3DData(n: number, seed: number) {
  const rng = (s: number) => {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  const pts: { x: number; y: number; z: number; label: number }[] = [];
  for (let i = 0; i < n; i++) {
    const label = i % 3;
    const base = label === 0 ? [2, 1, 0.5] : label === 1 ? [-1, 2, -0.5] : [0.5, -1.5, 1];
    const s = seed + i * 1.234;
    pts.push({
      x: base[0] + (rng(s) - 0.5) * 1.5,
      y: base[1] + (rng(s + 99) - 0.5) * 1.5,
      z: base[2] + (rng(s + 199) - 0.5) * 1.0,
      label,
    });
  }
  return pts;
}

export default function DimensionReductionViz() {
  const [theta, setTheta] = useState(45);
  const [phi, setPhi] = useState(30);
  const [seed, setSeed] = useState(42);
  const [showProjection, setShowProjection] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState(0);

  const data = useMemo(() => generate3DData(30, seed), [seed]);

  // 投影方向向量 (单位向量)
  const projDir = useMemo(() => {
    const t = (theta * Math.PI) / 180;
    const p = (phi * Math.PI) / 180;
    return {
      x: Math.cos(t) * Math.cos(p),
      y: Math.sin(t) * Math.cos(p),
      z: Math.sin(p),
    };
  }, [theta, phi]);

  // 计算每个点在投影方向上的标量投影
  const projections = useMemo(() => {
    return data.map((pt) => {
      const scalar = pt.x * projDir.x + pt.y * projDir.y + pt.z * projDir.z;
      return {
        scalar,
        projPt: {
          x: scalar * projDir.x,
          y: scalar * projDir.y,
          z: scalar * projDir.z,
        },
        original: pt,
      };
    });
  }, [data, projDir]);

  const colors = ['#2563eb', '#22c55e', '#f59e0b'];
  const selectedProj = projections[selectedPoint];

  return (
    <VizPanel
      title="降维的几何直觉"
      desc="从高维空间投影到低维子空间：数据压缩的本质"
    >
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">方向 θ</span>
          <input
            type="range"
            min={0}
            max={360}
            value={theta}
            onChange={(e) => setTheta(+e.target.value)}
          />
          <span className="control-label">{theta}°</span>
        </div>
        <div className="control-group">
          <span className="control-label">仰角 φ</span>
          <input
            type="range"
            min={-90}
            max={90}
            value={phi}
            onChange={(e) => setPhi(+e.target.value)}
          />
          <span className="control-label">{phi}°</span>
        </div>
        <div className="control-group">
          <span className="control-label">选中点</span>
          <input
            type="range"
            min={0}
            max={data.length - 1}
            value={selectedPoint}
            onChange={(e) => setSelectedPoint(+e.target.value)}
          />
          <span className="control-label">#{selectedPoint}</span>
        </div>
        <label className="control-group">
          <input
            type="checkbox"
            checked={showProjection}
            onChange={(e) => setShowProjection(e.target.checked)}
          />
          <span className="control-label">显示投影</span>
        </label>
        <button className="btn" onClick={() => setSeed((s) => s + 1)}>
          重新采样
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 400 }}
          data={[
            // 原始数据点
            {
              type: 'scatter3d',
              mode: 'markers',
              x: data.map((p) => p.x),
              y: data.map((p) => p.y),
              z: data.map((p) => p.z),
              marker: {
                size: 6,
                color: data.map((p) => colors[p.label]),
                opacity: 0.8,
              },
              name: '原始数据',
            },
            // 投影方向线
            {
              type: 'scatter3d',
              mode: 'lines',
              x: [-4 * projDir.x, 4 * projDir.x],
              y: [-4 * projDir.y, 4 * projDir.y],
              z: [-4 * projDir.z, 4 * projDir.z],
              line: { color: '#ef4444', width: 6 },
              name: '投影方向 v',
            },
            // 投影点（如果开启）
            ...(showProjection
              ? [
                  {
                    type: 'scatter3d' as const,
                    mode: 'markers' as const,
                    x: projections.map((p) => p.projPt.x),
                    y: projections.map((p) => p.projPt.y),
                    z: projections.map((p) => p.projPt.z),
                    marker: {
                      size: 5,
                      color: data.map((p) => colors[p.label]),
                      symbol: 'x',
                      opacity: 0.6,
                    },
                    name: '投影点',
                  },
                ]
              : []),
            // 选中点的投影线
            {
              type: 'scatter3d',
              mode: 'lines+markers',
              x: [selectedProj.original.x, selectedProj.projPt.x],
              y: [selectedProj.original.y, selectedProj.projPt.y],
              z: [selectedProj.original.z, selectedProj.projPt.z],
              line: { color: '#8b5cf6', width: 4, dash: 'dot' },
              marker: { size: 10, color: ['#8b5cf6', '#ef4444'] },
              name: '投影过程',
            },
          ]}
          layout={{
            margin: { l: 0, r: 0, t: 30, b: 0 },
            scene: {
              xaxis: { title: 'x₁', range: [-4, 4] },
              yaxis: { title: 'x₂', range: [-4, 4] },
              zaxis: { title: 'x₃', range: [-3, 3] },
              aspectmode: 'cube',
              camera: { eye: { x: 1.5, y: 1.5, z: 1 } },
            },
            title: '3D → 1D 投影',
            paper_bgcolor: 'rgba(0,0,0,0)',
            showlegend: true,
            legend: { x: 0, y: 1 },
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* 投影值分布 */}
          <Plot
            config={{ displayModeBar: false }}
            style={{ width: '100%', height: 180 }}
            data={[
              {
                x: projections.map((p) => p.scalar),
                type: 'histogram',
                marker: { color: '#2563eb' },
                nbinsx: 15,
              },
            ]}
            layout={{
              margin: { l: 40, r: 10, t: 30, b: 40 },
              title: { text: '投影值分布', font: { size: 12 } },
              xaxis: { title: 'z = x·v' },
              yaxis: { title: '频数' },
              paper_bgcolor: 'rgba(0,0,0,0)',
              plot_bgcolor: 'rgba(0,0,0,0)',
            }}
          />

          {/* 选中点信息 */}
          <div
            style={{
              background: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
              padding: 16,
              borderRadius: 12,
              flex: 1,
            }}
          >
            <h4 style={{ margin: '0 0 12px 0', color: '#5b21b6', fontSize: 14 }}>
              选中点 #{selectedPoint} 的投影
            </h4>
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>
              <div>
                <strong>原始坐标 x:</strong>
                <br />
                <code style={{ background: '#ddd6fe', padding: '2px 6px', borderRadius: 4 }}>
                  [{selectedProj.original.x.toFixed(2)}, {selectedProj.original.y.toFixed(2)},{' '}
                  {selectedProj.original.z.toFixed(2)}]
                </code>
              </div>
              <div style={{ marginTop: 8 }}>
                <strong>投影方向 v:</strong>
                <br />
                <code style={{ background: '#fecaca', padding: '2px 6px', borderRadius: 4 }}>
                  [{projDir.x.toFixed(2)}, {projDir.y.toFixed(2)}, {projDir.z.toFixed(2)}]
                </code>
              </div>
              <div style={{ marginTop: 8 }}>
                <strong>标量投影 z = x·v:</strong>
                <br />
                <code
                  style={{
                    background: '#bbf7d0',
                    padding: '2px 6px',
                    borderRadius: 4,
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  {selectedProj.scalar.toFixed(3)}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 16,
          padding: 16,
          background: '#fffbeb',
          borderRadius: 12,
          borderLeft: '4px solid #f59e0b',
        }}
      >
        <h4 style={{ margin: '0 0 8px 0', color: '#92400e' }}>降维的本质</h4>
        <p style={{ margin: 0, color: '#78350f', lineHeight: 1.6 }}>
          从 3D 空间投影到 1D 子空间 span(v)，每个点 x 变成一个标量 z = x·v。
          <br />
          <strong>信息压缩</strong>：3 个坐标 → 1 个坐标，丢失了垂直于 v 方向的信息。
          <br />
          <strong>方向选择很重要</strong>：不同的 v 会产生不同的投影分布，好的方向能保留更多数据的变化（方差）。
        </p>
      </div>
    </VizPanel>
  );
}
