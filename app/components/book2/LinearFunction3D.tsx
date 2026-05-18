'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

type SliceDirection = 'x1' | 'x2' | 'x3' | 'all';

export default function LinearFunction3D() {
  const [coefX1, setCoefX1] = useState(1);
  const [coefX2, setCoefX2] = useState(1);
  const [coefX3, setCoefX3] = useState(1);
  const [intercept, setIntercept] = useState(0);
  const [sliceDirection, setSliceDirection] = useState<SliceDirection>('all');
  const [slicePosition, setSlicePosition] = useState(0);
  const [resolution, setResolution] = useState(11);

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
          valueArray.push(coefX1 * range[i] + coefX2 * range[j] + coefX3 * range[k] + intercept);
        }
      }
    }

    return { x1: x1Array, x2: x2Array, x3: x3Array, value: valueArray, range };
  }, [coefX1, coefX2, coefX3, intercept, resolution]);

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
          fGrid[i][j] = coefX1 * range[j] + coefX2 * range[i] + coefX3 * sliceValue + intercept;
        }
      }

      return { x: x1Grid, y: x2Grid, z: fGrid, sliceValue, axis: 'x₃' };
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
          fGrid[i][j] = coefX1 * range[j] + coefX2 * sliceValue + coefX3 * range[i] + intercept;
        }
      }

      return { x: x1Grid, y: x3Grid, z: fGrid, sliceValue, axis: 'x₂' };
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
          fGrid[i][j] = coefX1 * sliceValue + coefX2 * range[j] + coefX3 * range[i] + intercept;
        }
      }

      return { x: x2Grid, y: x3Grid, z: fGrid, sliceValue, axis: 'x₁' };
    }

    return null;
  }, [meshData, sliceDirection, slicePosition, coefX1, coefX2, coefX3, intercept, resolution]);

  const plotData: any[] = useMemo(() => {
    if (sliceDirection === 'all') {
      return [{
        type: 'isosurface',
        x: meshData.x1,
        y: meshData.x2,
        z: meshData.x3,
        value: meshData.value,
        isomin: Math.min(...meshData.value),
        isomax: Math.max(...meshData.value),
        surface: { count: 5 },
        opacity: 0.3,
        colorscale: 'RdYlBu',
        showscale: true,
        caps: { x: { show: false }, y: { show: false }, z: { show: false }}
      }];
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
  }, [meshData, sliceData, sliceDirection]);

  const layout: any = {
    title: {
      text: sliceDirection === 'all' 
        ? '三元函数等值面' 
        : `${sliceData?.axis} = ${sliceData?.sliceValue.toFixed(2)} 切片`,
      font: { size: 16 }
    },
    scene: {
      xaxis: { 
        title: sliceDirection === 'x1' ? 'x₂' : 'x₁', 
        range: [-2, 2] 
      },
      yaxis: { 
        title: sliceDirection === 'x1' ? 'x₃' : sliceDirection === 'x2' ? 'x₃' : 'x₂', 
        range: [-2, 2] 
      },
      zaxis: { 
        title: 'f(x₁,x₂,x₃)'
      },
      camera: {
        eye: { x: 1.5, y: -1.5, z: 1.2 }
      },
      aspectmode: 'cube'
    },
    width: 700,
    height: 650,
    margin: { l: 0, r: 0, t: 40, b: 0 }
  };

  const config = {
    displayModeBar: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['lasso2d', 'select2d']
  };

  const equation = `f(x₁,x₂,x₃) = ${coefX1.toFixed(1)}x₁ ${coefX2 >= 0 ? '+' : ''} ${coefX2.toFixed(1)}x₂ ${coefX3 >= 0 ? '+' : ''} ${coefX3.toFixed(1)}x₃ ${intercept >= 0 ? '+' : ''} ${intercept.toFixed(1)}`;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎲 三元一次函数可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          三元线性函数需要四维空间（3个输入+1个输出）。通过等值面和切片技术，
          将高维信息投影到三维空间进行可视化。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              x₁系数: {coefX1.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.2"
              value={coefX1}
              onChange={(e) => setCoefX1(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              x₂系数: {coefX2.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.2"
              value={coefX2}
              onChange={(e) => setCoefX2(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              x₃系数: {coefX3.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.2"
              value={coefX3}
              onChange={(e) => setCoefX3(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              截距: {intercept.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.2"
              value={intercept}
              onChange={(e) => setIntercept(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-purple-50 to-fuchsia-50 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-2">函数方程</h4>
            <div className="text-sm font-mono text-purple-800 break-words">
              {equation}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              可视化模式
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSliceDirection('all')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  sliceDirection === 'all'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                📦 等值面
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

          {sliceDirection !== 'all' && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                切片位置: {slicePosition.toFixed(1)}
              </label>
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

          <div className="flex gap-2">
            <button
              onClick={() => { setCoefX1(1); setCoefX2(1); setCoefX3(1); setIntercept(0); }}
              className="flex-1 px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm font-medium transition"
            >
              x₁+x₂+x₃
            </button>
            <button
              onClick={() => { setResolution(resolution === 11 ? 15 : 11); }}
              className="flex-1 px-3 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition"
            >
              分辨率: {resolution}
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <Plot
          data={plotData}
          layout={layout}
          config={config}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-fuchsia-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">📦 等值面</h4>
          <p className="text-sm text-purple-800">
            显示函数值相等的三维曲面。
            线性函数的等值面是平行的平面。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-fuchsia-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-fuchsia-900 mb-2">🔪 切片技术</h4>
          <p className="text-sm text-fuchsia-800">
            固定一个维度，观察函数在另外两个维度上的变化。
            降维可视化的关键方法。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-pink-900 mb-2">🎯 四维超平面</h4>
          <p className="text-sm text-pink-800">
            三元线性函数在四维空间中是超平面，
            我们用三维投影来理解它。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          等值面模式展示多个平行平面，体现线性函数的层次结构。
          切片模式下，移动切片位置观察不同截面的形状 - 都是平面。
          尝试让某个系数为0，观察函数如何退化为二元函数。
          高分辨率计算较慢，建议先用11×11×11探索，确定参数后再提升分辨率。
        </p>
      </div>
    </div>
  );
}
