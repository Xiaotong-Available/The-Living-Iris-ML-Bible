'use client';
import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function DoubleProjectionDemo() {
  const [theta, setTheta] = useState(45);
  const [selectedPoint, setSelectedPoint] = useState(0);

  // 生成 2D 数据点
  const data = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    const rng = (s: number) => {
      let x = Math.sin(s) * 10000;
      return x - Math.floor(x);
    };
    for (let i = 0; i < 20; i++) {
      pts.push({
        x: rng(i * 1.1 + 42) * 4 - 1,
        y: rng(i * 2.3 + 99) * 3 - 0.5,
      });
    }
    return pts;
  }, []);

  // 投影方向向量 v
  const v = useMemo(() => {
    const rad = (theta * Math.PI) / 180;
    return { x: Math.cos(rad), y: Math.sin(rad) };
  }, [theta]);

  // 计算投影
  const projections = useMemo(() => {
    return data.map((pt) => {
      // 第一次投影：标量投影 z = x·v
      const z = pt.x * v.x + pt.y * v.y;
      // 第二次投影：向量投影 x' = z·v = (x·v)v
      const xProj = { x: z * v.x, y: z * v.y };
      return { original: pt, scalar: z, vectorProj: xProj };
    });
  }, [data, v]);

  const selectedProj = projections[selectedPoint];

  return (
    <VizPanel
      title="二次投影：标量投影 + 向量投影"
      desc="第一次投影得到标量 z = x·v，第二次投影得到向量 x' = zv"
    >
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">投影方向 θ</span>
          <input
            type="range"
            min={0}
            max={180}
            value={theta}
            onChange={(e) => setTheta(+e.target.value)}
          />
          <span className="control-label">{theta}°</span>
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
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        {/* 左侧：2D 可视化 */}
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 350 }}
          data={[
            // 原始数据点
            {
              type: 'scatter',
              mode: 'markers',
              x: data.map((p) => p.x),
              y: data.map((p) => p.y),
              marker: { size: 10, color: '#94a3b8' },
              name: '原始数据 x',
            },
            // 投影后的点（在 v 方向上）
            {
              type: 'scatter',
              mode: 'markers',
              x: projections.map((p) => p.vectorProj.x),
              y: projections.map((p) => p.vectorProj.y),
              marker: { size: 8, color: '#22c55e', symbol: 'x' },
              name: "向量投影 x'",
            },
            // 投影方向线
            {
              type: 'scatter',
              mode: 'lines',
              x: [-4 * v.x, 4 * v.x],
              y: [-4 * v.y, 4 * v.y],
              line: { color: '#ef4444', width: 3 },
              name: '方向 v',
            },
            // 选中点到投影点的连线
            {
              type: 'scatter',
              mode: 'lines+markers',
              x: [selectedProj.original.x, selectedProj.vectorProj.x],
              y: [selectedProj.original.y, selectedProj.vectorProj.y],
              line: { color: '#8b5cf6', width: 2, dash: 'dot' },
              marker: { size: 12, color: ['#2563eb', '#22c55e'] },
              name: '投影过程',
            },
          ]}
          layout={{
            margin: { l: 50, r: 20, t: 30, b: 50 },
            xaxis: { title: 'x₁', range: [-2, 4], zeroline: true },
            yaxis: { title: 'x₂', range: [-2, 3], zeroline: true, scaleanchor: 'x' },
            showlegend: true,
            legend: { x: 0, y: 1, bgcolor: 'rgba(255,255,255,0.8)' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            title: { text: '二维空间中的二次投影', font: { size: 14 } },
          }}
        />

        {/* 右侧：投影过程说明 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* 步骤1：标量投影 */}
          <div style={{ background: '#dbeafe', padding: 12, borderRadius: 8 }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#1e40af', fontSize: 13 }}>
              第一次投影（标量）
            </h4>
            <div style={{ fontSize: 12, lineHeight: 1.6 }}>
              <div>
                <strong>公式</strong>：z = x · v
              </div>
              <div style={{ marginTop: 4 }}>
                x = [{selectedProj.original.x.toFixed(2)}, {selectedProj.original.y.toFixed(2)}]
              </div>
              <div>v = [{v.x.toFixed(2)}, {v.y.toFixed(2)}]</div>
              <div style={{ marginTop: 4, fontWeight: 600, color: '#1e40af' }}>
                z = {selectedProj.scalar.toFixed(3)}
              </div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
                降维：ℝ² → ℝ¹
              </div>
            </div>
          </div>

          {/* 步骤2：向量投影 */}
          <div style={{ background: '#dcfce7', padding: 12, borderRadius: 8 }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#166534', fontSize: 13 }}>
              第二次投影（向量）
            </h4>
            <div style={{ fontSize: 12, lineHeight: 1.6 }}>
              <div>
                <strong>公式</strong>：x' = z · v
              </div>
              <div style={{ marginTop: 4 }}>z = {selectedProj.scalar.toFixed(3)}</div>
              <div>v = [{v.x.toFixed(2)}, {v.y.toFixed(2)}]</div>
              <div style={{ marginTop: 4, fontWeight: 600, color: '#166534' }}>
                x' = [{selectedProj.vectorProj.x.toFixed(3)}, {selectedProj.vectorProj.y.toFixed(3)}]
              </div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
                升维：ℝ¹ → ℝ²（但仍在 span(v) 上）
              </div>
            </div>
          </div>

          {/* 合并公式 */}
          <div style={{ background: '#fef3c7', padding: 12, borderRadius: 8 }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#92400e', fontSize: 13 }}>
              二次投影合并
            </h4>
            <div style={{ fontSize: 12, lineHeight: 1.6 }}>
              <div>
                <strong>x' = (x·v)v = x(v⊗v)</strong>
              </div>
              <div style={{ marginTop: 4, fontSize: 11, color: '#78350f' }}>
                v⊗v 是秩-1 投影矩阵
              </div>
              <div style={{ marginTop: 4, fontSize: 11, color: '#78350f' }}>
                x' 在 span(v) 上，垂直于 v 的分量被丢弃
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 标量投影分布 */}
      <div style={{ marginTop: 16 }}>
        <h4 style={{ margin: '0 0 8px 0', color: '#374151', fontSize: 13 }}>
          所有点的标量投影 z = x·v 分布
        </h4>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 120 }}
          data={[
            {
              x: projections.map((p) => p.scalar),
              type: 'histogram',
              marker: { color: '#3b82f6' },
              nbinsx: 12,
            },
            // 标记选中点
            {
              x: [selectedProj.scalar],
              y: [0],
              type: 'scatter',
              mode: 'markers',
              marker: { size: 15, color: '#ef4444', symbol: 'triangle-up' },
              name: '选中点',
            },
          ]}
          layout={{
            margin: { l: 40, r: 20, t: 10, b: 30 },
            xaxis: { title: 'z = x·v' },
            yaxis: { title: '频数' },
            showlegend: false,
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
        />
      </div>
    </VizPanel>
  );
}
