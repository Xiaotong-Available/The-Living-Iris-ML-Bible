'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

// 生成鸢尾花风格的模拟数据
function generateIrisLikeData(n: number, seed: number) {
  const rng = (s: number) => {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  const data: number[][] = [];
  for (let i = 0; i < n; i++) {
    const cluster = i % 3;
    const baseX = cluster === 0 ? 2 : cluster === 1 ? -1 : 0.5;
    const baseY = cluster === 0 ? 1 : cluster === 1 ? 2 : -1.5;
    const baseZ = cluster === 0 ? 0.5 : cluster === 1 ? -0.5 : 1;
    const s = seed + i * 1.234;
    data.push([
      baseX + (rng(s) - 0.5) * 1.2,
      baseY + (rng(s + 99) - 0.5) * 1.2,
      baseZ + (rng(s + 199) - 0.5) * 0.8,
    ]);
  }
  return data;
}

// 生成正交矩阵（旋转矩阵）
function makeOrthogonalMatrix(theta: number, phi: number): number[][] {
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  // 简化的 3D 旋转正交矩阵
  return [
    [ct, -st * cp, st * sp],
    [st, ct * cp, -ct * sp],
    [0, sp, cp],
  ];
}

// 矩阵乘法 X @ V
function matmul(X: number[][], V: number[][]): number[][] {
  const n = X.length;
  const D = V[0].length;
  const result: number[][] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < D; j++) {
      let sum = 0;
      for (let k = 0; k < X[i].length; k++) {
        sum += X[i][k] * V[k][j];
      }
      row.push(sum);
    }
    result.push(row);
  }
  return result;
}

export default function OrthogonalProjectionDemo() {
  const [theta, setTheta] = useState(0.3);
  const [phi, setPhi] = useState(0.2);
  const [seed, setSeed] = useState(42);
  const [showZ, setShowZ] = useState(true);
  const [highlightIdx, setHighlightIdx] = useState(0);

  const X = useMemo(() => generateIrisLikeData(30, seed), [seed]);
  const V = useMemo(() => makeOrthogonalMatrix(theta, phi), [theta, phi]);
  const Z = useMemo(() => matmul(X, V), [X, V]);

  const colors = X.map((_, i) => (i % 3 === 0 ? '#2563eb' : i % 3 === 1 ? '#22c55e' : '#f59e0b'));

  return (
    <VizPanel title="正交投影 Z = XV" desc="调节正交矩阵 V 的参数，观察数据 X 在新基底下的坐标 Z">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">旋转角 θ</span>
          <input
            type="range"
            min={-Math.PI}
            max={Math.PI}
            step={0.05}
            value={theta}
            onChange={(e) => setTheta(+e.target.value)}
          />
          <span className="control-label">{(theta * 180 / Math.PI).toFixed(0)}°</span>
        </div>
        <div className="control-group">
          <span className="control-label">旋转角 φ</span>
          <input
            type="range"
            min={-Math.PI}
            max={Math.PI}
            step={0.05}
            value={phi}
            onChange={(e) => setPhi(+e.target.value)}
          />
          <span className="control-label">{(phi * 180 / Math.PI).toFixed(0)}°</span>
        </div>
        <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>
          重新采样
        </button>
        <label className="control-group">
          <input type="checkbox" checked={showZ} onChange={(e) => setShowZ(e.target.checked)} />
          <span className="control-label">显示投影后 Z</span>
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Plot
          config={{ displayModeBar: false }}
          style={{ width: '100%', height: 320 }}
          data={[
            {
              type: 'scatter3d',
              mode: 'markers',
              x: X.map((p) => p[0]),
              y: X.map((p) => p[1]),
              z: X.map((p) => p[2]),
              marker: { size: 6, color: colors },
              name: '原始数据 X',
            },
            // 绘制正交基向量
            {
              type: 'scatter3d',
              mode: 'lines+text',
              x: [0, V[0][0] * 2],
              y: [0, V[1][0] * 2],
              z: [0, V[2][0] * 2],
              line: { color: '#ef4444', width: 6 },
              text: ['', 'v₁'],
              name: 'v₁',
            },
            {
              type: 'scatter3d',
              mode: 'lines+text',
              x: [0, V[0][1] * 2],
              y: [0, V[1][1] * 2],
              z: [0, V[2][1] * 2],
              line: { color: '#8b5cf6', width: 6 },
              text: ['', 'v₂'],
              name: 'v₂',
            },
            {
              type: 'scatter3d',
              mode: 'lines+text',
              x: [0, V[0][2] * 2],
              y: [0, V[1][2] * 2],
              z: [0, V[2][2] * 2],
              line: { color: '#06b6d4', width: 6 },
              text: ['', 'v₃'],
              name: 'v₃',
            },
          ]}
          layout={{
            title: '原始空间 X 与正交基 V',
            margin: { l: 0, r: 0, t: 40, b: 0 },
            scene: {
              xaxis: { title: 'x₁', range: [-4, 4] },
              yaxis: { title: 'x₂', range: [-4, 4] },
              zaxis: { title: 'x₃', range: [-3, 3] },
              aspectmode: 'cube',
            },
            paper_bgcolor: 'rgba(0,0,0,0)',
          }}
        />

        {showZ && (
          <Plot
            config={{ displayModeBar: false }}
            style={{ width: '100%', height: 320 }}
            data={[
              {
                type: 'scatter3d',
                mode: 'markers',
                x: Z.map((p) => p[0]),
                y: Z.map((p) => p[1]),
                z: Z.map((p) => p[2]),
                marker: { size: 6, color: colors },
                name: '投影后 Z',
              },
              // 标准基
              {
                type: 'scatter3d',
                mode: 'lines+text',
                x: [0, 2],
                y: [0, 0],
                z: [0, 0],
                line: { color: '#ef4444', width: 4 },
                text: ['', 'z₁'],
                name: 'z₁轴',
              },
              {
                type: 'scatter3d',
                mode: 'lines+text',
                x: [0, 0],
                y: [0, 2],
                z: [0, 0],
                line: { color: '#8b5cf6', width: 4 },
                text: ['', 'z₂'],
                name: 'z₂轴',
              },
              {
                type: 'scatter3d',
                mode: 'lines+text',
                x: [0, 0],
                y: [0, 0],
                z: [0, 2],
                line: { color: '#06b6d4', width: 4 },
                text: ['', 'z₃'],
                name: 'z₃轴',
              },
            ]}
            layout={{
              title: '新坐标系下 Z = XV',
              margin: { l: 0, r: 0, t: 40, b: 0 },
              scene: {
                xaxis: { title: 'z₁', range: [-4, 4] },
                yaxis: { title: 'z₂', range: [-4, 4] },
                zaxis: { title: 'z₃', range: [-3, 3] },
                aspectmode: 'cube',
              },
              paper_bgcolor: 'rgba(0,0,0,0)',
            }}
          />
        )}
      </div>

      <div className="panel" style={{ marginTop: 16 }}>
        <h4 style={{ margin: '0 0 8px 0', color: '#2563eb' }}>正交矩阵 V（列向量为规范正交基）</h4>
        <div style={{ fontFamily: 'monospace', fontSize: 14, background: '#f1f5f9', padding: 12, borderRadius: 8 }}>
          <table style={{ borderCollapse: 'collapse' }}>
            <tbody>
              {V.map((row, i) => (
                <tr key={i}>
                  {row.map((val, j) => (
                    <td key={j} style={{ padding: '4px 12px', textAlign: 'right' }}>
                      {val.toFixed(3)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ margin: '8px 0 0 0', color: '#64748b', fontSize: 12 }}>
            V 的每一列 v_j 是一个单位向量，且列向量两两正交：vᵢᵀvⱼ = δᵢⱼ
          </p>
        </div>
      </div>
    </VizPanel>
  );
}
