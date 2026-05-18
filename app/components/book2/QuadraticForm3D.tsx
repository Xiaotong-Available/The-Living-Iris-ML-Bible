'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

type SliceDirection = 'x1' | 'x2' | 'x3' | 'facade';

export default function QuadraticForm3D() {
  const [a11, setA11] = useState(1);
  const [a22, setA22] = useState(0);
  const [a33, setA33] = useState(-1);
  const [sliceDirection, setSliceDirection] = useState<SliceDirection>('facade');
  const [slicePosition, setSlicePosition] = useState(0);
  const [resolution, setResolution] = useState(21);

  const matrixA = useMemo(() => {
    return [[a11, 0, 0], [0, a22, 0], [0, 0, a33]];
  }, [a11, a22, a33]);

  const meshData = useMemo(() => {
    const range = Array.from({ length: resolution }, (_, i) => -2 + (4 * i) / (resolution - 1));
    
    const x1Array: number[] = [];
    const x2Array: number[] = [];
    const x3Array: number[] = [];
    const valueArray: number[] = [];

    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        for (let k = 0; k < resolution; k++) {
          x1Array.push(range[i]);
          x2Array.push(range[j]);
          x3Array.push(range[k]);
          
          const x1 = range[i];
          const x2 = range[j];
          const x3 = range[k];
          const value = matrixA[0][0] * x1 * x1 + matrixA[1][1] * x2 * x2 + matrixA[2][2] * x3 * x3;
          valueArray.push(value);
        }
      }
    }

    return { x1: x1Array, x2: x2Array, x3: x3Array, value: valueArray, range };
  }, [matrixA, resolution]);

  const sliceData = useMemo(() => {
    const { range } = meshData;
    const sliceIdx = Math.round(((slicePosition + 2) / 4) * (resolution - 1));
    const sliceValue = range[sliceIdx];

    if (sliceDirection === 'x3') {
      const x1Grid: number[][] = [];
      const x2Grid: number[][] = [];
      const fGrid: number[][] = [];

      for (let i = 0; i < resolution; i++) {
        x1Grid[i] = [];
        x2Grid[i] = [];
        fGrid[i] = [];
        for (let j = 0; j < resolution; j++) {
          x1Grid[i][j] = range[j];
          x2Grid[i][j] = range[i];
          const x1 = range[j];
          const x2 = range[i];
          const x3 = sliceValue;
          fGrid[i][j] = matrixA[0][0] * x1 * x1 + matrixA[1][1] * x2 * x2 + matrixA[2][2] * x3 * x3;
        }
      }

      return { x: x1Grid, y: x2Grid, z: fGrid, sliceValue, axis: 'x₃', xlabel: 'x₁', ylabel: 'x₂' };
    } else if (sliceDirection === 'x2') {
      const x1Grid: number[][] = [];
      const x3Grid: number[][] = [];
      const fGrid: number[][] = [];

      for (let i = 0; i < resolution; i++) {
        x1Grid[i] = [];
        x3Grid[i] = [];
        fGrid[i] = [];
        for (let j = 0; j < resolution; j++) {
          x1Grid[i][j] = range[j];
          x3Grid[i][j] = range[i];
          const x1 = range[j];
          const x2 = sliceValue;
          const x3 = range[i];
          fGrid[i][j] = matrixA[0][0] * x1 * x1 + matrixA[1][1] * x2 * x2 + matrixA[2][2] * x3 * x3;
        }
      }

      return { x: x1Grid, y: x3Grid, z: fGrid, sliceValue, axis: 'x₂', xlabel: 'x₁', ylabel: 'x₃' };
    } else if (sliceDirection === 'x1') {
      const x2Grid: number[][] = [];
      const x3Grid: number[][] = [];
      const fGrid: number[][] = [];

      for (let i = 0; i < resolution; i++) {
        x2Grid[i] = [];
        x3Grid[i] = [];
        fGrid[i] = [];
        for (let j = 0; j < resolution; j++) {
          x2Grid[i][j] = range[j];
          x3Grid[i][j] = range[i];
          const x1 = sliceValue;
          const x2 = range[j];
          const x3 = range[i];
          fGrid[i][j] = matrixA[0][0] * x1 * x1 + matrixA[1][1] * x2 * x2 + matrixA[2][2] * x3 * x3;
        }
      }

      return { x: x2Grid, y: x3Grid, z: fGrid, sliceValue, axis: 'x₁', xlabel: 'x₂', ylabel: 'x₃' };
    }

    return null;
  }, [meshData, sliceDirection, slicePosition, matrixA, resolution]);

  const plotData: any[] = useMemo(() => {
    if (sliceDirection === 'facade') {
      const lastIdx = resolution - 1;
      const firstIdx = 0;
      
      const topSlice = [];
      const frontSlice = [];
      const leftSlice = [];
      
      for (let i = 0; i < resolution; i++) {
        topSlice[i] = [];
        frontSlice[i] = [];
        leftSlice[i] = [];
        for (let j = 0; j < resolution; j++) {
          const x1_top = meshData.range[j];
          const x2_top = meshData.range[i];
          const x3_top = meshData.range[lastIdx];
          topSlice[i][j] = matrixA[0][0] * x1_top * x1_top + matrixA[1][1] * x2_top * x2_top + matrixA[2][2] * x3_top * x3_top;
          
          const x1_front = meshData.range[j];
          const x2_front = meshData.range[firstIdx];
          const x3_front = meshData.range[i];
          frontSlice[i][j] = matrixA[0][0] * x1_front * x1_front + matrixA[1][1] * x2_front * x2_front + matrixA[2][2] * x3_front * x3_front;
          
          const x1_left = meshData.range[firstIdx];
          const x2_left = meshData.range[j];
          const x3_left = meshData.range[i];
          leftSlice[i][j] = matrixA[0][0] * x1_left * x1_left + matrixA[1][1] * x2_left * x2_left + matrixA[2][2] * x3_left * x3_left;
        }
      }

      return [
        {
          type: 'surface',
          x: meshData.range,
          y: meshData.range,
          z: topSlice,
          colorscale: 'RdYlBu',
          showscale: true,
          opacity: 0.9,
          name: 'x₃ = 2'
        },
        {
          type: 'surface',
          x: meshData.range,
          y: Array(resolution).fill(meshData.range[firstIdx]),
          z: frontSlice.map((row, i) => meshData.range[i]),
          surfacecolor: frontSlice,
          colorscale: 'RdYlBu',
          showscale: false,
          opacity: 0.9,
          name: 'x₂ = -2'
        },
        {
          type: 'surface',
          x: Array(resolution).fill(meshData.range[firstIdx]),
          y: meshData.range,
          z: leftSlice.map((row, i) => meshData.range[i]),
          surfacecolor: leftSlice,
          colorscale: 'RdYlBu',
          showscale: false,
          opacity: 0.9,
          name: 'x₁ = -2'
        }
      ];
    } else if (sliceData) {
      return [{
        type: 'surface',
        x: sliceData.x,
        y: sliceData.y,
        z: sliceData.z,
        colorscale: 'RdYlBu',
        showscale: true,
        contours: {
          z: {
            show: true,
            usecolormap: true,
            project: { z: false }
          }
        }
      }];
    }
    return [];
  }, [meshData, sliceData, sliceDirection, matrixA, resolution]);

  const layout: any = {
    title: {
      text: sliceDirection === 'facade' 
        ? '三元二次型外立面' 
        : `${sliceData?.axis} = ${sliceData?.sliceValue.toFixed(2)} 切片`,
      font: { size: 16 }
    },
    scene: {
      xaxis: { 
        title: sliceDirection === 'facade' ? 'x₁' : sliceData?.xlabel, 
        range: [-2, 2] 
      },
      yaxis: { 
        title: sliceDirection === 'facade' ? 'x₂' : sliceData?.ylabel, 
        range: [-2, 2] 
      },
      zaxis: { title: sliceDirection === 'facade' ? 'x₃' : 'f(x₁,x₂,x₃)' },
      camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
      aspectmode: 'cube'
    },
    width: 700,
    height: 650,
    margin: { l: 0, r: 0, t: 40, b: 0 }
  };

  const formula = `${a11}x₁² ${a22 >= 0 ? '+' : ''} ${a22}x₂² ${a33 >= 0 ? '+' : ''} ${a33}x₃²`;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎲 三元二次型切片可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          三元二次型f(x) = x₁²a₁₁ + x₂²a₂₂ + x₃²a₃₃需要四维空间。
          通过外立面和切片技术降维可视化。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1">A₁₁: {a11.toFixed(1)}</label>
            <input type="range" min="-2" max="2" step="0.2" value={a11} onChange={(e) => setA11(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1">A₂₂: {a22.toFixed(1)}</label>
            <input type="range" min="-2" max="2" step="0.2" value={a22} onChange={(e) => setA22(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1">A₃₃: {a33.toFixed(1)}</label>
            <input type="range" min="-2" max="2" step="0.2" value={a33} onChange={(e) => setA33(Number(e.target.value))} className="w-full" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { setA11(1); setA22(0); setA33(-1); }}
              className="px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm font-medium transition"
            >
              示例矩阵
            </button>
            <button
              onClick={() => { setResolution(resolution === 21 ? 31 : 21); }}
              className="px-3 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition"
            >
              分辨率: {resolution}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-purple-50 to-fuchsia-50 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-2">函数表达式</h4>
            <div className="text-sm text-purple-800">f(x₁,x₂,x₃) = {formula}</div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">可视化模式</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSliceDirection('facade')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  sliceDirection === 'facade'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                🏠 外立面
              </button>
              <button
                onClick={() => setSliceDirection('x3')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  sliceDirection === 'x3'
                    ? 'bg-fuchsia-500 text-white shadow-md'
                    : 'bg-fuchsia-100 text-fuchsia-700 hover:bg-fuchsia-200'
                }`}
              >
                沿x₃切片
              </button>
              <button
                onClick={() => setSliceDirection('x2')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  sliceDirection === 'x2'
                    ? 'bg-pink-500 text-white shadow-md'
                    : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                }`}
              >
                沿x₂切片
              </button>
              <button
                onClick={() => setSliceDirection('x1')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  sliceDirection === 'x1'
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                }`}
              >
                沿x₁切片
              </button>
            </div>
          </div>

          {sliceDirection !== 'facade' && (
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1">切片位置: {slicePosition.toFixed(1)}</label>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.2"
                value={slicePosition}
                onChange={(e) => setSlicePosition(Number(e.target.value))}
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <Plot data={plotData} layout={layout} config={{ displayModeBar: true, displaylogo: false }} />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-fuchsia-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🏠 外立面</h4>
          <p className="text-sm text-purple-800">
            同时显示三个坐标平面的等高线，
            形成立方体的三个可见面。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-fuchsia-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-fuchsia-900 mb-2">🔪 切片技术</h4>
          <p className="text-sm text-fuchsia-800">
            固定一个维度，观察二元二次型在截面上的形状。
            移动切片位置看形状如何变化。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-pink-900 mb-2">📐 对角矩阵</h4>
          <p className="text-sm text-pink-800">
            本可视化器使用对角矩阵，
            三个特征值独立控制三个方向的曲率。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          外立面模式展示函数在三个边界面的值分布。
          切片模式下，每个切片都是一个二元二次型曲面。
          尝试示例矩阵（A₁₁=1, A₂₂=0, A₃₃=-1），观察双曲抛物面（马鞍面）的特征。
          调整三个对角元素，看它们如何独立控制三个主方向的曲率。
        </p>
      </div>
    </div>
  );
}
