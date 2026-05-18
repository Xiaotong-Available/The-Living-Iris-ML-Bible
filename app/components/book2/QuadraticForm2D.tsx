'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

type DefiniteType = 'positive' | 'semiPositive' | 'negative' | 'semiNegative' | 'indefinite' | 'custom';

export default function QuadraticForm2D() {
  const [definiteType, setDefiniteType] = useState<DefiniteType>('positive');
  const [a11, setA11] = useState(1);
  const [a22, setA22] = useState(1);
  const [a12, setA12] = useState(0);
  const [resolution, setResolution] = useState(51);
  const [showGradient, setShowGradient] = useState(true);

  const matrixA = useMemo(() => {
    if (definiteType === 'custom') {
      return [[a11, a12], [a12, a22]];
    }
    
    const presets: Record<Exclude<DefiniteType, 'custom'>, number[][]> = {
      positive: [[1, 0], [0, 1]],
      semiPositive: [[1, 0], [0, 0]],
      negative: [[-1, 0], [0, -1]],
      semiNegative: [[-1, 0], [0, 0]],
      indefinite: [[0, 1], [1, 0]]
    };
    
    return presets[definiteType];
  }, [definiteType, a11, a22, a12]);

  const { meshData, gradientData, formula } = useMemo(() => {
    const x1 = Array.from({ length: resolution }, (_, i) => -2 + (4 * i) / (resolution - 1));
    const x2 = Array.from({ length: resolution }, (_, i) => -2 + (4 * i) / (resolution - 1));
    
    const z: number[][] = [];
    const [[m11, m12], [m21, m22]] = matrixA;
    
    for (let i = 0; i < resolution; i++) {
      z[i] = [];
      for (let j = 0; j < resolution; j++) {
        const x1Val = x1[j];
        const x2Val = x2[i];
        z[i][j] = m11 * x1Val * x1Val + 2 * m12 * x1Val * x2Val + m22 * x2Val * x2Val;
      }
    }

    const gradX: number[][] = [];
    const gradY: number[][] = [];
    const step = 4;
    
    for (let i = 0; i < resolution; i += step) {
      gradX[i / step] = [];
      gradY[i / step] = [];
      for (let j = 0; j < resolution; j += step) {
        const x1Val = x1[j];
        const x2Val = x2[i];
        gradX[i / step][j / step] = 2 * m11 * x1Val + 2 * m12 * x2Val;
        gradY[i / step][j / step] = 2 * m12 * x1Val + 2 * m22 * x2Val;
      }
    }

    let formulaStr = '';
    if (m11 !== 0) formulaStr += `${m11}x₁²`;
    if (m12 !== 0) formulaStr += ` ${m12 >= 0 ? '+' : ''} ${2 * m12}x₁x₂`;
    if (m22 !== 0) formulaStr += ` ${m22 >= 0 ? '+' : ''} ${m22}x₂²`;
    if (formulaStr === '') formulaStr = '0';

    return {
      meshData: { x1, x2, z },
      gradientData: { x1: x1.filter((_, i) => i % step === 0), x2: x2.filter((_, i) => i % step === 0), gradX, gradY },
      formula: formulaStr
    };
  }, [matrixA, resolution]);

  const plotData: any[] = useMemo(() => {
    const data: any[] = [
      {
        type: 'surface',
        x: meshData.x1,
        y: meshData.x2,
        z: meshData.z,
        colorscale: 'RdYlBu',
        showscale: true,
        opacity: 0.9,
        contours: {
          z: {
            show: true,
            usecolormap: true,
            highlightcolor: "limegreen",
            project: { z: false }
          }
        }
      }
    ];

    if (showGradient) {
      const flatX1: number[] = [];
      const flatX2: number[] = [];
      const flatU: number[] = [];
      const flatV: number[] = [];
      
      for (let i = 0; i < gradientData.gradX.length; i++) {
        for (let j = 0; j < gradientData.gradX[i].length; j++) {
          flatX1.push(gradientData.x1[j]);
          flatX2.push(gradientData.x2[i]);
          flatU.push(gradientData.gradX[i][j] * 0.1);
          flatV.push(gradientData.gradY[i][j] * 0.1);
        }
      }

      data.push({
        type: 'cone',
        x: flatX1,
        y: flatX2,
        z: flatX1.map((x1, idx) => {
          const i = Math.floor(idx / gradientData.x1.length);
          const j = idx % gradientData.x1.length;
          return meshData.z[i * 4]?.[j * 4] || 0;
        }),
        u: flatU,
        v: flatV,
        w: Array(flatX1.length).fill(0),
        sizemode: 'absolute',
        sizeref: 0.3,
        colorscale: [[0, 'rgb(255,150,150)'], [1, 'rgb(150,150,255)']],
        showscale: false,
        opacity: 0.6
      });
    }

    return data;
  }, [meshData, gradientData, showGradient]);

  const layout: any = {
    title: { text: '二元二次型可视化', font: { size: 16 } },
    scene: {
      xaxis: { title: 'x₁', range: [-2, 2] },
      yaxis: { title: 'x₂', range: [-2, 2] },
      zaxis: { title: 'f(x₁,x₂)' },
      camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
      aspectmode: 'cube'
    },
    width: 700,
    height: 650,
    margin: { l: 0, r: 0, t: 40, b: 0 }
  };

  const eigenvalues = useMemo(() => {
    const [[a, b], [c, d]] = matrixA;
    const trace = a + d;
    const det = a * d - b * c;
    const discriminant = trace * trace - 4 * det;
    
    if (discriminant < 0) return null;
    
    const lambda1 = (trace + Math.sqrt(discriminant)) / 2;
    const lambda2 = (trace - Math.sqrt(discriminant)) / 2;
    
    return { lambda1, lambda2 };
  }, [matrixA]);

  const getDefiniteText = () => {
    if (!eigenvalues) return '复特征值';
    
    const { lambda1, lambda2 } = eigenvalues;
    
    if (lambda1 > 0 && lambda2 > 0) return '正定 (Positive Definite)';
    if (lambda1 >= 0 && lambda2 >= 0 && (lambda1 === 0 || lambda2 === 0)) return '半正定 (Semi-Positive Definite)';
    if (lambda1 < 0 && lambda2 < 0) return '负定 (Negative Definite)';
    if (lambda1 <= 0 && lambda2 <= 0 && (lambda1 === 0 || lambda2 === 0)) return '半负定 (Semi-Negative Definite)';
    return '不定 (Indefinite)';
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎯 二元二次型交互器</h3>
        <p className="text-slate-600 text-sm mb-4">
          二次型 f(x) = x<sup>T</sup>Ax 的几何表示。矩阵A的特征值决定曲面的形状：
          碗形、鞍形或退化平面。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">预设类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setDefiniteType('positive')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  definiteType === 'positive'
                    ? 'bg-green-500 text-white shadow-md'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                正定
              </button>
              <button
                onClick={() => setDefiniteType('semiPositive')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  definiteType === 'semiPositive'
                    ? 'bg-lime-500 text-white shadow-md'
                    : 'bg-lime-100 text-lime-700 hover:bg-lime-200'
                }`}
              >
                半正定
              </button>
              <button
                onClick={() => setDefiniteType('negative')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  definiteType === 'negative'
                    ? 'bg-red-500 text-white shadow-md'
                    : 'bg-red-100 text-red-700 hover:bg-red-200'
                }`}
              >
                负定
              </button>
              <button
                onClick={() => setDefiniteType('semiNegative')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  definiteType === 'semiNegative'
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                }`}
              >
                半负定
              </button>
              <button
                onClick={() => setDefiniteType('indefinite')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  definiteType === 'indefinite'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                不定
              </button>
              <button
                onClick={() => setDefiniteType('custom')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  definiteType === 'custom'
                    ? 'bg-slate-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                自定义
              </button>
            </div>
          </div>

          {definiteType === 'custom' && (
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-slate-700">A₁₁: {a11.toFixed(1)}</label>
                <input type="range" min="-2" max="2" step="0.1" value={a11} onChange={(e) => setA11(Number(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">A₂₂: {a22.toFixed(1)}</label>
                <input type="range" min="-2" max="2" step="0.1" value={a22} onChange={(e) => setA22(Number(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">A₁₂ = A₂₁: {a12.toFixed(1)}</label>
                <input type="range" min="-2" max="2" step="0.1" value={a12} onChange={(e) => setA12(Number(e.target.value))} className="w-full" />
              </div>
            </div>
          )}

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showGradient}
              onChange={(e) => setShowGradient(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-slate-700">显示梯度向量场</span>
          </label>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-900 mb-2">矩阵A</h4>
            <div className="font-mono text-sm text-blue-800">
              A = [{matrixA[0][0].toFixed(1)}, {matrixA[0][1].toFixed(1)}]<br />
              &nbsp;&nbsp;&nbsp;&nbsp;[{matrixA[1][0].toFixed(1)}, {matrixA[1][1].toFixed(1)}]
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
            <h4 className="text-sm font-semibold text-cyan-900 mb-2">函数表达式</h4>
            <div className="text-sm text-cyan-800">
              f(x₁, x₂) = {formula}
            </div>
          </div>

          {eigenvalues && (
            <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
              <h4 className="text-sm font-semibold text-teal-900 mb-2">特征值与定性</h4>
              <div className="text-xs text-teal-800 space-y-1">
                <div>λ₁ = {eigenvalues.lambda1.toFixed(3)}</div>
                <div>λ₂ = {eigenvalues.lambda2.toFixed(3)}</div>
                <div className="font-semibold mt-2">{getDefiniteText()}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <Plot data={plotData} layout={layout} config={{ displayModeBar: true, displaylogo: false }} />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-green-50 to-lime-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">✅ 正定/负定</h4>
          <p className="text-sm text-green-800">
            特征值全为正（碗形向上）或全为负（碗形向下）。
            具有唯一的全局极小/极大点。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔀 不定型</h4>
          <p className="text-sm text-purple-800">
            特征值有正有负，形成马鞍面。
            原点既不是极大也不是极小，而是鞍点。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg">
          <h4 className="font-semibold text-orange-900 mb-2">📐 半定型</h4>
          <p className="text-sm text-orange-800">
            至少一个特征值为零，曲面退化。
            沿某方向无曲率，形成槽型或脊型。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          尝试不同预设类型，观察曲面形状变化。正定型像碗，负定型像倒碗，不定型像马鞍。
          梯度向量场指向函数值增长最快的方向，在正/负定型中指向/背离原点，
          在不定型中形成复杂的流动模式。自定义模式下，调整矩阵元素观察特征值和形状的关系。
        </p>
      </div>
    </div>
  );
}
