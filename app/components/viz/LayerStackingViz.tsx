'use client';
import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

// 生成示例数据矩阵
function generateData(n: number, d: number, seed: number) {
  const rng = (s: number) => {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  const X: number[][] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < d; j++) {
      row.push(rng(seed + i * d + j) * 4 - 2);
    }
    X.push(row);
  }
  return X;
}

// 计算外积 v ⊗ v
function outerProduct(v: number[]): number[][] {
  const d = v.length;
  const result: number[][] = [];
  for (let i = 0; i < d; i++) {
    const row: number[] = [];
    for (let j = 0; j < d; j++) {
      row.push(v[i] * v[j]);
    }
    result.push(row);
  }
  return result;
}

// 矩阵乘法
function matMul(A: number[][], B: number[][]): number[][] {
  const m = A.length, n = B[0].length, k = B.length;
  const C: number[][] = [];
  for (let i = 0; i < m; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) {
      let sum = 0;
      for (let l = 0; l < k; l++) {
        sum += A[i][l] * B[l][j];
      }
      row.push(sum);
    }
    C.push(row);
  }
  return C;
}

// 标准正交基
function standardBasis(d: number): number[][] {
  const basis: number[][] = [];
  for (let i = 0; i < d; i++) {
    const v = new Array(d).fill(0);
    v[i] = 1;
    basis.push(v);
  }
  return basis;
}

export default function LayerStackingViz() {
  const [activeLayer, setActiveLayer] = useState(-1); // -1 表示显示全部叠加
  const [showAccumulated, setShowAccumulated] = useState(true);
  const n = 8, d = 4;

  const X = useMemo(() => generateData(n, d, 42), []);
  const basis = useMemo(() => standardBasis(d), []);

  // 计算各层 Xⱼ = X(eⱼ ⊗ eⱼ)
  const layers = useMemo(() => {
    return basis.map((e) => {
      const proj = outerProduct(e);
      return matMul(X, proj);
    });
  }, [X, basis]);

  // 累积叠加
  const accumulated = useMemo(() => {
    const result: number[][][] = [];
    let sum = X.map(row => row.map(() => 0));
    for (let j = 0; j < d; j++) {
      sum = sum.map((row, i) => row.map((v, k) => v + layers[j][i][k]));
      result.push(sum.map(row => [...row]));
    }
    return result;
  }, [X, layers]);

  // 当前显示的矩阵
  const displayMatrix = useMemo(() => {
    if (activeLayer === -1) return X;
    if (showAccumulated) return accumulated[activeLayer];
    return layers[activeLayer];
  }, [activeLayer, showAccumulated, X, accumulated, layers]);

  const colorscale = 'RdBu';
  const zmin = -3, zmax = 3;

  return (
    <VizPanel
      title="层层叠加：X = X₁ + X₂ + ... + Xᴅ"
      desc="数据矩阵可分解为 D 个秩-1 矩阵的和，每个 Xⱼ 仅保留第 j 列信息"
    >
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">选择层</span>
          <select
            value={activeLayer}
            onChange={(e) => setActiveLayer(+e.target.value)}
            style={{ padding: '4px 8px', borderRadius: 4 }}
          >
            <option value={-1}>原始 X（完整叠加）</option>
            {Array.from({ length: d }, (_, i) => (
              <option key={i} value={i}>
                X{i + 1} = X(e{i + 1} ⊗ e{i + 1})
              </option>
            ))}
          </select>
        </div>
        {activeLayer >= 0 && (
          <label className="control-group">
            <input
              type="checkbox"
              checked={showAccumulated}
              onChange={(e) => setShowAccumulated(e.target.checked)}
            />
            <span className="control-label">显示累积叠加</span>
          </label>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* 左侧：当前显示矩阵 */}
        <div>
          <h4 style={{ textAlign: 'center', margin: '0 0 8px 0', color: '#1e40af' }}>
            {activeLayer === -1
              ? '原始数据 X'
              : showAccumulated
              ? `累积叠加 X₁+...+X${activeLayer + 1}`
              : `第 ${activeLayer + 1} 层 X${activeLayer + 1}`}
          </h4>
          <Plot
            config={{ displayModeBar: false }}
            style={{ width: '100%', height: 280 }}
            data={[
              {
                z: displayMatrix,
                type: 'heatmap',
                colorscale,
                zmin,
                zmax,
                showscale: true,
              },
            ]}
            layout={{
              margin: { l: 40, r: 40, t: 20, b: 40 },
              xaxis: { title: '特征 j', dtick: 1 },
              yaxis: { title: '样本 i', dtick: 1, autorange: 'reversed' },
              paper_bgcolor: 'rgba(0,0,0,0)',
            }}
          />
        </div>

        {/* 右侧：各层小图 */}
        <div>
          <h4 style={{ textAlign: 'center', margin: '0 0 8px 0', color: '#166534' }}>
            各层分解 Xⱼ
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {layers.map((layer, j) => (
              <div
                key={j}
                onClick={() => {
                  setActiveLayer(j);
                  setShowAccumulated(false);
                }}
                style={{
                  cursor: 'pointer',
                  border: activeLayer === j && !showAccumulated ? '2px solid #2563eb' : '1px solid #e5e7eb',
                  borderRadius: 8,
                  padding: 4,
                  background: activeLayer === j && !showAccumulated ? '#eff6ff' : 'white',
                }}
              >
                <div style={{ fontSize: 11, textAlign: 'center', color: '#6b7280' }}>
                  X{j + 1} (仅第{j + 1}列)
                </div>
                <Plot
                  config={{ displayModeBar: false }}
                  style={{ width: '100%', height: 100 }}
                  data={[
                    {
                      z: layer,
                      type: 'heatmap',
                      colorscale,
                      zmin,
                      zmax,
                      showscale: false,
                    },
                  ]}
                  layout={{
                    margin: { l: 20, r: 10, t: 5, b: 20 },
                    xaxis: { showticklabels: false },
                    yaxis: { showticklabels: false, autorange: 'reversed' },
                    paper_bgcolor: 'rgba(0,0,0,0)',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 公式说明 */}
      <div style={{ marginTop: 16, padding: 16, background: '#fef3c7', borderRadius: 12 }}>
        <h4 style={{ margin: '0 0 8px 0', color: '#92400e' }}>层层叠加原理</h4>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: '#78350f' }}>
          <strong>核心公式</strong>：X = X(e₁⊗e₁) + X(e₂⊗e₂) + ... + X(eᴅ⊗eᴅ) = X₁ + X₂ + ... + Xᴅ
          <br />
          <strong>几何意义</strong>：每个 Xⱼ = X(eⱼ⊗eⱼ) 仅保留原始数据的第 j 列，其他列置零。
          <br />
          <strong>秩-1 矩阵</strong>：每个 Xⱼ 的秩为 1，因为所有行都是 xⱼ 的标量倍。
        </p>
      </div>
    </VizPanel>
  );
}
