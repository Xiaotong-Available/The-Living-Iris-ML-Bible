'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function EigenvectorVisualizer() {
  const [transformType, setTransformType] = useState<'identity' | 'scale' | 'rotation' | 'shear' | 'eigen'>('eigen');
  const [showOriginal, setShowOriginal] = useState(true);
  const [showTransformed, setShowTransformed] = useState(true);
  const [gridSize, setGridSize] = useState(9);

  const matrices = {
    identity: [[1, 0], [0, 1]],
    scale: [[1.5, 0], [0, 0.8]],
    rotation: [[Math.cos(Math.PI/6), -Math.sin(Math.PI/6)], [Math.sin(Math.PI/6), Math.cos(Math.PI/6)]],
    shear: [[1, 0.5], [0, 1]],
    eigen: [[1.25, -0.75], [-0.75, 1.25]]
  };

  const plotData = useMemo(() => {
    const matrix = matrices[transformType];
    const n = gridSize;
    const range = 8;
    const step = range / (n - 1);
    
    const data: any[] = [];
    
    // Generate grid of unit vectors
    const angles = [];
    for (let i = 0; i < n; i++) {
      const row = [];
      for (let j = 0; j < n; j++) {
        const angle = ((i * n + j) / (n * n)) * 2 * Math.PI;
        row.push(angle);
      }
      angles.push(row.reverse());
    }
    
    // Original vectors
    if (showOriginal) {
      const x_orig = [];
      const y_orig = [];
      const u_orig = [];
      const v_orig = [];
      
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const x = -range + j * step * 2;
          const y = -range + i * step * 2;
          const angle = angles[i][j];
          
          x_orig.push(x);
          y_orig.push(y);
          u_orig.push(Math.cos(angle));
          v_orig.push(Math.sin(angle));
        }
      }
      
      data.push({
        type: 'scatter',
        mode: 'markers',
        x: x_orig,
        y: y_orig,
        marker: {
          size: 8,
          color: '#E8E8E8',
          line: { width: 1, color: '#CCCCCC' }
        },
        hoverinfo: 'skip',
        showlegend: false
      });
      
      const arrowShapes = [];
      for (let i = 0; i < x_orig.length; i++) {
        arrowShapes.push({
          type: 'line',
          x0: x_orig[i],
          y0: y_orig[i],
          x1: x_orig[i] + u_orig[i] * 0.8,
          y1: y_orig[i] + v_orig[i] * 0.8,
          line: {
            color: '#BBBBBB',
            width: 1.5
          },
          opacity: 0.6
        });
      }
    }
    
    // Transformed vectors
    if (showTransformed) {
      const x_new = [];
      const y_new = [];
      const u_new = [];
      const v_new = [];
      const colors = [];
      
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const x = -range + j * step * 2;
          const y = -range + i * step * 2;
          const angle = angles[i][j];
          
          const u = Math.cos(angle);
          const v = Math.sin(angle);
          
          // Apply transformation
          const u_t = matrix[0][0] * u + matrix[0][1] * v;
          const v_t = matrix[1][0] * u + matrix[1][1] * v;
          
          x_new.push(x);
          y_new.push(y);
          u_new.push(u_t);
          v_new.push(v_t);
          
          // Color based on magnitude
          const mag = Math.sqrt(u_t * u_t + v_t * v_t);
          colors.push(mag);
        }
      }
      
      data.push({
        type: 'scatter',
        mode: 'markers',
        x: x_new,
        y: y_new,
        marker: {
          size: 8,
          color: colors,
          colorscale: 'RdYlBu',
          showscale: true,
          colorbar: {
            title: '向量模长',
            titleside: 'right'
          },
          line: { width: 1, color: 'white' }
        },
        hovertemplate: '(%{x:.1f}, %{y:.1f})<br>模长: %{marker.color:.2f}<extra></extra>',
        showlegend: false
      });
      
      // Add arrows for transformed vectors
      const arrowShapes = [];
      for (let i = 0; i < x_new.length; i++) {
        arrowShapes.push({
          type: 'line',
          x0: x_new[i],
          y0: y_new[i],
          x1: x_new[i] + u_new[i] * 0.8,
          y1: y_new[i] + v_new[i] * 0.8,
          line: {
            color: '#0099FF',
            width: 2
          }
        });
      }
    }
    
    return data;
  }, [transformType, showOriginal, showTransformed, gridSize]);

  const layout = {
    title: {
      text: `矩阵线性变换：${transformType === 'eigen' ? '特征向量示例' : transformType === 'identity' ? '单位矩阵' : transformType === 'scale' ? '缩放变换' : transformType === 'rotation' ? '旋转变换' : '剪切变换'}`,
      font: { size: 16, family: 'Arial, sans-serif' }
    },
    xaxis: {
      range: [-10, 10],
      showgrid: true,
      gridwidth: 1,
      gridcolor: '#E8E8E8',
      zeroline: true,
      zerolinewidth: 2,
      zerolinecolor: '#333333',
      title: 'x'
    },
    yaxis: {
      range: [-10, 10],
      showgrid: true,
      gridwidth: 1,
      gridcolor: '#E8E8E8',
      zeroline: true,
      zerolinewidth: 2,
      zerolinecolor: '#333333',
      title: 'y',
      scaleanchor: 'x',
      scaleratio: 1
    },
    plot_bgcolor: 'white',
    paper_bgcolor: 'white',
    hovermode: 'closest',
    margin: { l: 60, r: 60, t: 60, b: 60 },
    width: 700,
    height: 700
  };

  const config = {
    displayModeBar: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['lasso2d', 'select2d']
  };

  const getMatrixInfo = () => {
    const matrix = matrices[transformType];
    const det = matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    const trace = matrix[0][0] + matrix[1][1];
    
    return {
      matrix: `[[${matrix[0][0]}, ${matrix[0][1]}], [${matrix[1][0]}, ${matrix[1][1]}]]`,
      det: det.toFixed(3),
      trace: trace.toFixed(3)
    };
  };

  const matrixInfo = getMatrixInfo();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🔄 特征向量可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          观察矩阵线性变换如何改变向量场。特征向量方向的向量只改变长度，不改变方向（Av = λv）。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            变换类型
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'eigen', label: '特征向量示例', color: 'purple' },
              { key: 'identity', label: '单位矩阵', color: 'blue' },
              { key: 'scale', label: '缩放变换', color: 'green' },
              { key: 'rotation', label: '旋转变换', color: 'orange' },
              { key: 'shear', label: '剪切变换', color: 'red' }
            ].map(({ key, label, color }) => (
              <button
                key={key}
                onClick={() => setTransformType(key as any)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  transformType === key
                    ? `bg-${color}-500 text-white shadow-md`
                    : `bg-${color}-100 text-${color}-700 hover:bg-${color}-200`
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            显示选项
          </label>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showOriginal}
                onChange={(e) => setShowOriginal(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-slate-700">显示原始向量（灰色）</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showTransformed}
                onChange={(e) => setShowTransformed(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-slate-700">显示变换后向量（彩色）</span>
            </label>
          </div>
          
          <div className="mt-3">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              网格密度: {gridSize}×{gridSize}
            </label>
            <input
              type="range"
              min="5"
              max="13"
              step="2"
              value={gridSize}
              onChange={(e) => setGridSize(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div className="mb-6 p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg">
        <h4 className="text-sm font-semibold text-slate-800 mb-2">矩阵信息</h4>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-slate-600">矩阵 A:</span>
            <div className="font-mono text-xs mt-1 text-slate-800">{matrixInfo.matrix}</div>
          </div>
          <div>
            <span className="text-slate-600">行列式:</span>
            <div className="font-mono text-lg mt-1 text-blue-600">{matrixInfo.det}</div>
          </div>
          <div>
            <span className="text-slate-600">迹:</span>
            <div className="font-mono text-lg mt-1 text-green-600">{matrixInfo.trace}</div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <Plot
          data={plotData}
          layout={layout}
          config={config}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <div className="p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎯 特征向量</h4>
          <p className="text-sm text-blue-800">
            满足 <strong>Av = λv</strong> 的向量v称为特征向量，λ为特征值。
            特征向量方向的向量只改变长度，不改变方向。
          </p>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔄 线性变换</h4>
          <p className="text-sm text-purple-800">
            矩阵乘法表示线性变换，将向量从一个空间映射到另一个空间。
            颜色深浅表示变换后向量的模长。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          切换不同变换类型，观察向量场的形变。特征向量示例中，注意对角线方向的向量保持方向不变。
          调整网格密度可以看到更细致的变换效果。
        </p>
      </div>
    </div>
  );
}
