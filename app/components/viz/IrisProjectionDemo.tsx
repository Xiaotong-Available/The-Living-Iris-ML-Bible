'use client';
import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

// 模拟鸢尾花数据集前两列（花萼长度、花萼宽度）
function generateIrisLikeData(n: number, seed: number) {
  const rng = (s: number) => {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  const data: { x1: number; x2: number; label: number }[] = [];
  for (let i = 0; i < n; i++) {
    const label = i % 3;
    // 模拟三类鸢尾花的分布
    const centers = [
      [5.0, 3.4], // setosa
      [5.9, 2.8], // versicolor
      [6.6, 3.0], // virginica
    ];
    const s = seed + i * 1.234;
    data.push({
      x1: centers[label][0] + (rng(s) - 0.5) * 1.2,
      x2: centers[label][1] + (rng(s + 99) - 0.5) * 0.8,
      label,
    });
  }
  return data;
}

export default function IrisProjectionDemo() {
  const [projectionType, setProjectionType] = useState<'none' | 'e1' | 'e2' | 'both'>('none');
  const [showOriginal, setShowOriginal] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState(0);

  const data = useMemo(() => generateIrisLikeData(60, 42), []);
  const colors = ['#ef4444', '#22c55e', '#3b82f6'];
  const labels = ['Setosa', 'Versicolor', 'Virginica'];

  // 计算投影
  const projections = useMemo(() => {
    return data.map((pt) => ({
      original: pt,
      // e₁方向投影（水平）: X₁ = [x₁, 0]
      proj_e1: { x1: pt.x1, x2: 0 },
      // e₂方向投影（竖直）: X₂ = [0, x₂]
      proj_e2: { x1: 0, x2: pt.x2 },
      // 标量投影值
      z1: pt.x1,
      z2: pt.x2,
    }));
  }, [data]);

  const selectedProj = projections[selectedPoint];

  // 当前显示的数据
  const displayData = useMemo(() => {
    switch (projectionType) {
      case 'e1':
        return projections.map((p) => ({ ...p.proj_e1, label: p.original.label }));
      case 'e2':
        return projections.map((p) => ({ ...p.proj_e2, label: p.original.label }));
      case 'both':
        return projections.map((p) => ({
          x1: p.proj_e1.x1 + p.proj_e2.x1,
          x2: p.proj_e1.x2 + p.proj_e2.x2,
          label: p.original.label,
        }));
      default:
        return data.map((p) => ({ x1: p.x1, x2: p.x2, label: p.label }));
    }
  }, [projectionType, projections, data]);

  return (
    <VizPanel
      title="鸢尾花数据投影：标准正交基"
      desc="以二特征数据为例，演示向 e₁、e₂ 方向的投影与叠加还原"
    >
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">投影类型</span>
          <select
            value={projectionType}
            onChange={(e) => setProjectionType(e.target.value as typeof projectionType)}
            style={{ padding: '4px 8px', borderRadius: 4 }}
          >
            <option value="none">原始数据 X</option>
            <option value="e1">X₁ = X(e₁⊗e₁) 水平投影</option>
            <option value="e2">X₂ = X(e₂⊗e₂) 竖直投影</option>
            <option value="both">X₁ + X₂ = X 叠加还原</option>
          </select>
        </div>
        {projectionType !== 'none' && (
          <label className="control-group">
            <input
              type="checkbox"
              checked={showOriginal}
              onChange={(e) => setShowOriginal(e.target.checked)}
            />
            <span className="control-label">显示原始数据</span>
          </label>
        )}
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
        {/* 左侧：散点图 */}
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 380 }}
          data={[
            // 原始数据（半透明）
            ...(showOriginal && projectionType !== 'none'
              ? [
                  {
                    type: 'scatter' as const,
                    mode: 'markers' as const,
                    x: data.map((p) => p.x1),
                    y: data.map((p) => p.x2),
                    marker: {
                      size: 8,
                      color: data.map((p) => colors[p.label]),
                      opacity: 0.2,
                    },
                    name: '原始 X',
                    showlegend: true,
                  },
                ]
              : []),
            // 当前显示数据
            ...labels.map((label, idx) => ({
              type: 'scatter' as const,
              mode: 'markers' as const,
              x: displayData.filter((p) => p.label === idx).map((p) => p.x1),
              y: displayData.filter((p) => p.label === idx).map((p) => p.x2),
              marker: { size: 10, color: colors[idx] },
              name: label,
            })),
            // 选中点的投影线
            ...(projectionType === 'e1'
              ? [
                  {
                    type: 'scatter' as const,
                    mode: 'lines+markers' as const,
                    x: [selectedProj.original.x1, selectedProj.proj_e1.x1],
                    y: [selectedProj.original.x2, selectedProj.proj_e1.x2],
                    line: { color: '#8b5cf6', width: 2, dash: 'dot' as const },
                    marker: { size: 12, color: ['#8b5cf6', '#ef4444'] },
                    name: '投影过程',
                    showlegend: false,
                  },
                ]
              : []),
            ...(projectionType === 'e2'
              ? [
                  {
                    type: 'scatter' as const,
                    mode: 'lines+markers' as const,
                    x: [selectedProj.original.x1, selectedProj.proj_e2.x1],
                    y: [selectedProj.original.x2, selectedProj.proj_e2.x2],
                    line: { color: '#8b5cf6', width: 2, dash: 'dot' as const },
                    marker: { size: 12, color: ['#8b5cf6', '#22c55e'] },
                    name: '投影过程',
                    showlegend: false,
                  },
                ]
              : []),
            // 坐标轴（e₁, e₂方向）
            {
              type: 'scatter' as const,
              mode: 'lines' as const,
              x: [0, 8],
              y: [0, 0],
              line: { color: '#ef4444', width: 2 },
              name: 'e₁ 方向',
            },
            {
              type: 'scatter' as const,
              mode: 'lines' as const,
              x: [0, 0],
              y: [0, 6],
              line: { color: '#22c55e', width: 2 },
              name: 'e₂ 方向',
            },
          ]}
          layout={{
            margin: { l: 50, r: 20, t: 30, b: 50 },
            xaxis: { title: 'x₁ (花萼长度 cm)', range: [-0.5, 8], zeroline: true },
            yaxis: { title: 'x₂ (花萼宽度 cm)', range: [-0.5, 6], zeroline: true },
            showlegend: true,
            legend: { x: 0.02, y: 0.98, bgcolor: 'rgba(255,255,255,0.8)' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
        />

        {/* 右侧：公式与说明 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* 当前投影说明 */}
          <div
            style={{
              background:
                projectionType === 'e1'
                  ? '#fee2e2'
                  : projectionType === 'e2'
                  ? '#dcfce7'
                  : projectionType === 'both'
                  ? '#dbeafe'
                  : '#f3f4f6',
              padding: 12,
              borderRadius: 8,
            }}
          >
            <h4 style={{ margin: '0 0 8px 0', fontSize: 13 }}>
              {projectionType === 'none' && '原始数据 X'}
              {projectionType === 'e1' && 'X₁ = X(e₁⊗e₁) 水平投影'}
              {projectionType === 'e2' && 'X₂ = X(e₂⊗e₂) 竖直投影'}
              {projectionType === 'both' && 'X = X₁ + X₂ 叠加还原'}
            </h4>
            <div style={{ fontSize: 12, lineHeight: 1.6 }}>
              {projectionType === 'none' && (
                <>
                  <div>X ∈ ℝ¹⁵⁰ˣ² (模拟60个样本)</div>
                  <div>每行 [x₁, x₂] 表示一朵花的花萼尺寸</div>
                </>
              )}
              {projectionType === 'e1' && (
                <>
                  <div>
                    <code>X₁ = X(e₁⊗e₁) = [x₁, 0]</code>
                  </div>
                  <div style={{ marginTop: 4 }}>仅保留第一列，第二列置零</div>
                  <div>所有点落在 e₁ 轴上</div>
                </>
              )}
              {projectionType === 'e2' && (
                <>
                  <div>
                    <code>X₂ = X(e₂⊗e₂) = [0, x₂]</code>
                  </div>
                  <div style={{ marginTop: 4 }}>仅保留第二列，第一列置零</div>
                  <div>所有点落在 e₂ 轴上</div>
                </>
              )}
              {projectionType === 'both' && (
                <>
                  <div>
                    <code>X = X₁ + X₂</code>
                  </div>
                  <div style={{ marginTop: 4 }}>两个投影叠加还原原始数据</div>
                  <div>
                    <code>X(e₁⊗e₁ + e₂⊗e₂) = XI = X</code>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 选中点信息 */}
          <div style={{ background: '#faf5ff', padding: 12, borderRadius: 8, flex: 1 }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#7c3aed', fontSize: 13 }}>
              选中点 #{selectedPoint}
            </h4>
            <div style={{ fontSize: 12, lineHeight: 1.8 }}>
              <div>
                <strong>原始</strong>: [{selectedProj.original.x1.toFixed(2)},{' '}
                {selectedProj.original.x2.toFixed(2)}]
              </div>
              <div style={{ color: '#dc2626' }}>
                <strong>X₁</strong>: [{selectedProj.proj_e1.x1.toFixed(2)}, 0]
              </div>
              <div style={{ color: '#16a34a' }}>
                <strong>X₂</strong>: [0, {selectedProj.proj_e2.x2.toFixed(2)}]
              </div>
              <div style={{ color: '#2563eb', fontWeight: 600, marginTop: 4 }}>
                <strong>X₁+X₂</strong>: [{selectedProj.proj_e1.x1.toFixed(2)},{' '}
                {selectedProj.proj_e2.x2.toFixed(2)}]
              </div>
            </div>
          </div>

          {/* 投影矩阵 */}
          <div style={{ background: '#fef3c7', padding: 12, borderRadius: 8 }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#92400e', fontSize: 13 }}>投影矩阵</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 11 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600, color: '#dc2626' }}>e₁⊗e₁</div>
                <div style={{ fontFamily: 'monospace' }}>[1 0]</div>
                <div style={{ fontFamily: 'monospace' }}>[0 0]</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600, color: '#16a34a' }}>e₂⊗e₂</div>
                <div style={{ fontFamily: 'monospace' }}>[0 0]</div>
                <div style={{ fontFamily: 'monospace' }}>[0 1]</div>
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: 8, fontSize: 11 }}>
              e₁⊗e₁ + e₂⊗e₂ = I
            </div>
          </div>
        </div>
      </div>
    </VizPanel>
  );
}
