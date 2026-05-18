'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

// 生成简单的数据矩阵和正交矩阵
function generateMatrices(n: number, D: number, seed: number) {
  const rng = (s: number) => {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  
  // 数据矩阵 X (n x D)
  const X: number[][] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < D; j++) {
      row.push(+((rng(seed + i * D + j) - 0.5) * 4).toFixed(2));
    }
    X.push(row);
  }
  
  // 简单正交矩阵 V (D x D) - 使用旋转
  const theta = 0.5;
  const V: number[][] = D === 2 
    ? [[Math.cos(theta), -Math.sin(theta)], [Math.sin(theta), Math.cos(theta)]]
    : [[1, 0, 0], [0, Math.cos(theta), -Math.sin(theta)], [0, Math.sin(theta), Math.cos(theta)]];
  
  return { X, V };
}

// 矩阵乘法
function matmul(A: number[][], B: number[][]): number[][] {
  const m = A.length;
  const n = B[0].length;
  const k = B.length;
  const C: number[][] = [];
  for (let i = 0; i < m; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) {
      let sum = 0;
      for (let t = 0; t < k; t++) {
        sum += A[i][t] * B[t][j];
      }
      row.push(+sum.toFixed(3));
    }
    C.push(row);
  }
  return C;
}

type ViewMode = 'column' | 'row';

export default function MatrixViewSwitcher() {
  const [viewMode, setViewMode] = useState<ViewMode>('column');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [n] = useState(4);
  const [D] = useState(3);
  const [seed, setSeed] = useState(42);

  const { X, V } = useMemo(() => generateMatrices(n, D, seed), [n, D, seed]);
  const Z = useMemo(() => matmul(X, V), [X, V]);

  // 列视角：z_j = X v_j
  const columnView = useMemo(() => {
    const j = Math.min(selectedIdx, D - 1);
    const v_j = V.map(row => row[j]);
    const z_j = X.map(row => {
      let sum = 0;
      for (let k = 0; k < D; k++) sum += row[k] * v_j[k];
      return +sum.toFixed(3);
    });
    return { j, v_j, z_j };
  }, [X, V, D, selectedIdx]);

  // 行视角：z^(i) = x^(i) V
  const rowView = useMemo(() => {
    const i = Math.min(selectedIdx, n - 1);
    const x_i = X[i];
    const z_i = Z[i];
    return { i, x_i, z_i };
  }, [X, Z, n, selectedIdx]);

  const maxIdx = viewMode === 'column' ? D - 1 : n - 1;

  return (
    <VizPanel 
      title="列向量 vs 行向量视角" 
      desc="切换视角，理解 Z = XV 的两种解读方式"
    >
      <div className="control-bar">
        <div className="control-group">
          <button 
            className={`btn ${viewMode === 'column' ? 'btn-active' : ''}`}
            onClick={() => { setViewMode('column'); setSelectedIdx(0); }}
            style={{ background: viewMode === 'column' ? '#2563eb' : undefined, color: viewMode === 'column' ? 'white' : undefined }}
          >
            列向量视角
          </button>
          <button 
            className={`btn ${viewMode === 'row' ? 'btn-active' : ''}`}
            onClick={() => { setViewMode('row'); setSelectedIdx(0); }}
            style={{ background: viewMode === 'row' ? '#22c55e' : undefined, color: viewMode === 'row' ? 'white' : undefined }}
          >
            行向量视角
          </button>
        </div>
        <div className="control-group">
          <span className="control-label">{viewMode === 'column' ? '列 j' : '行 i'}</span>
          <input 
            type="range" 
            min={0} 
            max={maxIdx} 
            value={Math.min(selectedIdx, maxIdx)} 
            onChange={(e) => setSelectedIdx(+e.target.value)} 
          />
          <span className="control-label">{Math.min(selectedIdx, maxIdx)}</span>
        </div>
        <button className="btn" onClick={() => setSeed(s => s + 1)}>重新生成</button>
      </div>

      {viewMode === 'column' ? (
        <div style={{ padding: 16 }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', 
            padding: 20, 
            borderRadius: 12,
            marginBottom: 16 
          }}>
            <h4 style={{ margin: '0 0 12px 0', color: '#1e40af' }}>
              📊 列向量视角：z_j = X v_j
            </h4>
            <p style={{ margin: '0 0 12px 0', color: '#374151', lineHeight: 1.6 }}>
              Z 的第 <strong>j={columnView.j}</strong> 列是 X 所有特征列的<strong>加权组合</strong>，
              权重由 v_j 的各分量决定。
            </p>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: 16,
              marginTop: 16
            }}>
              <div style={{ background: 'white', padding: 12, borderRadius: 8 }}>
                <div style={{ fontWeight: 600, marginBottom: 8, color: '#2563eb' }}>权重向量 v_{columnView.j}</div>
                <div style={{ fontFamily: 'monospace' }}>
                  [{columnView.v_j.map(v => v.toFixed(3)).join(', ')}]ᵀ
                </div>
              </div>
              <div style={{ background: 'white', padding: 12, borderRadius: 8 }}>
                <div style={{ fontWeight: 600, marginBottom: 8, color: '#f59e0b' }}>结果列 z_{columnView.j}</div>
                <div style={{ fontFamily: 'monospace' }}>
                  [{columnView.z_j.map(v => v.toFixed(3)).join(', ')}]ᵀ
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16, padding: 12, background: '#fef3c7', borderRadius: 8 }}>
              <strong>公式展开：</strong>
              <div style={{ fontFamily: 'monospace', marginTop: 8, fontSize: 14 }}>
                z_{columnView.j} = {columnView.v_j.map((v, k) => `${v.toFixed(2)}·x_${k+1}`).join(' + ')}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ padding: 16 }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', 
            padding: 20, 
            borderRadius: 12,
            marginBottom: 16 
          }}>
            <h4 style={{ margin: '0 0 12px 0', color: '#166534' }}>
              📍 行向量视角：z^(i) = x^(i) V
            </h4>
            <p style={{ margin: '0 0 12px 0', color: '#374151', lineHeight: 1.6 }}>
              第 <strong>i={rowView.i}</strong> 个样本 x^({rowView.i}) 投影到新基底 V 后，
              得到新坐标 z^({rowView.i})。每个分量 z[i,j] = x^(i) · v_j
            </p>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: 16,
              marginTop: 16
            }}>
              <div style={{ background: 'white', padding: 12, borderRadius: 8 }}>
                <div style={{ fontWeight: 600, marginBottom: 8, color: '#2563eb' }}>原始样本 x^({rowView.i})</div>
                <div style={{ fontFamily: 'monospace' }}>
                  [{rowView.x_i.map(v => v.toFixed(3)).join(', ')}]
                </div>
              </div>
              <div style={{ background: 'white', padding: 12, borderRadius: 8 }}>
                <div style={{ fontWeight: 600, marginBottom: 8, color: '#22c55e' }}>新坐标 z^({rowView.i})</div>
                <div style={{ fontFamily: 'monospace' }}>
                  [{rowView.z_i.map(v => v.toFixed(3)).join(', ')}]
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16, padding: 12, background: '#d1fae5', borderRadius: 8 }}>
              <strong>几何意义：</strong>
              <div style={{ marginTop: 8, fontSize: 14 }}>
                z[{rowView.i},j] 是样本 x^({rowView.i}) 在方向 v_j 上的<strong>标量投影</strong>（内积）
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, padding: '0 16px 16px' }}>
        <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8 }}>
          <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 14, color: '#64748b' }}>数据矩阵 X ({n}×{D})</div>
          <table style={{ fontSize: 12, fontFamily: 'monospace', width: '100%' }}>
            <tbody>
              {X.map((row, i) => (
                <tr key={i} style={{ background: viewMode === 'row' && i === rowView.i ? '#dbeafe' : undefined }}>
                  {row.map((val, j) => (
                    <td key={j} style={{ 
                      padding: '2px 6px', 
                      textAlign: 'right',
                      background: viewMode === 'column' && j === columnView.j ? '#fef3c7' : undefined
                    }}>
                      {val.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8 }}>
          <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 14, color: '#64748b' }}>正交矩阵 V ({D}×{D})</div>
          <table style={{ fontSize: 12, fontFamily: 'monospace', width: '100%' }}>
            <tbody>
              {V.map((row, i) => (
                <tr key={i}>
                  {row.map((val, j) => (
                    <td key={j} style={{ 
                      padding: '2px 6px', 
                      textAlign: 'right',
                      background: viewMode === 'column' && j === columnView.j ? '#dbeafe' : undefined
                    }}>
                      {val.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8 }}>
          <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 14, color: '#64748b' }}>结果矩阵 Z ({n}×{D})</div>
          <table style={{ fontSize: 12, fontFamily: 'monospace', width: '100%' }}>
            <tbody>
              {Z.map((row, i) => (
                <tr key={i} style={{ background: viewMode === 'row' && i === rowView.i ? '#dcfce7' : undefined }}>
                  {row.map((val, j) => (
                    <td key={j} style={{ 
                      padding: '2px 6px', 
                      textAlign: 'right',
                      background: viewMode === 'column' && j === columnView.j ? '#fef3c7' : undefined
                    }}>
                      {val.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </VizPanel>
  );
}
