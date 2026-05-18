'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

const TrivariateDistributionVisualizer: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'multinomial' | 'gaussian-slices' | 'gaussian-contour'>('multinomial');
  const [sliceDirection, setSliceDirection] = useState<'x1' | 'x2' | 'x3'>('x1');

  // 生成多项分布数据
  const generateMultinomialData = (p: number[]) => {
    const num = 20;
    const data: { x1: number[], x2: number[], x3: number[], pmf: number[] } = {
      x1: [], x2: [], x3: [], pmf: []
    };

    for (let i = 0; i <= num; i++) {
      for (let j = 0; j <= num - i; j++) {
        const k = num - i - j;
        data.x1.push(i);
        data.x2.push(j);
        data.x3.push(k);
        
        // 简化的多项分布PMF计算
        const factorial = (n: number): number => n <= 1 ? 1 : n * factorial(n - 1);
        const pmf = (factorial(num) / (factorial(i) * factorial(j) * factorial(k))) *
                    Math.pow(p[0], i) * Math.pow(p[1], j) * Math.pow(p[2], k);
        data.pmf.push(pmf);
      }
    }

    return data;
  };

  // 生成三元高斯分布数据
  const generateGaussianData = () => {
    const n = 100;
    const mean = [0, 0, 0];
    const samples: { x1: number[], x2: number[], x3: number[] } = {
      x1: [], x2: [], x3: []
    };

    // 简化的正态分布采样
    for (let i = 0; i < n; i++) {
      const u1 = Math.random();
      const u2 = Math.random();
      const u3 = Math.random();
      
      const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const z2 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
      const z3 = Math.sqrt(-2 * Math.log(u3)) * Math.cos(2 * Math.PI * Math.random());
      
      samples.x1.push(z1);
      samples.x2.push(z2);
      samples.x3.push(z3);
    }

    return samples;
  };

  // 视图1: 多项分布可视化
  const renderMultinomialView = () => {
    const probabilities = [
      [0.33, 0.33, 0.34],
      [0.6, 0.3, 0.1],
      [0.2, 0.2, 0.6],
      [0.1, 0.8, 0.1],
    ];

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border-l-4 border-indigo-500">
          <p className="text-sm text-indigo-900 mb-2">
            <strong>📊 多项分布 (Multinomial Distribution)</strong>
          </p>
          <p className="text-xs text-indigo-700">
            图15展示用三维散点可视化多项分布。多项分布是一种离散概率分布，
            用于描述在多项试验中各个可能结果出现次数的概率分布。
            x₁, x₂, x₃ 的取值范围为 [0, 20] 区间内的整数，颜色代表多项分布的概率质量值。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {probabilities.map((p, idx) => {
            const data = generateMultinomialData(p);
            return (
              <div key={idx}>
                <h4 className="text-sm font-semibold text-slate-700 mb-2">
                  p = [{p[0].toFixed(2)}, {p[1].toFixed(2)}, {p[2].toFixed(2)}]
                </h4>
                <Plot
                  data={[
                    {
                      type: 'scatter3d',
                      x: data.x1,
                      y: data.x2,
                      z: data.x3,
                      mode: 'markers',
                      marker: {
                        size: 3,
                        color: data.pmf,
                        colorscale: 'RdYlBu_r',
                        showscale: idx === 1,
                        opacity: 0.8,
                      },
                    },
                  ]}
                  layout={{
                    width: 350,
                    height: 300,
                    margin: { l: 0, r: 0, t: 0, b: 0 },
                    scene: {
                      xaxis: { title: 'x₁', range: [0, 20] },
                      yaxis: { title: 'x₂', range: [0, 20] },
                      zaxis: { title: 'x₃', range: [0, 20] },
                      camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
                    },
                    showlegend: false,
                  }}
                  config={{ displayModeBar: false }}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 视图2: 三元高斯分布切片
  const renderGaussianSlicesView = () => {
    const samples = generateGaussianData();
    const slicePositions = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <label className="block text-sm font-semibold text-purple-900 mb-2">
            选择切片方向
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setSliceDirection('x1')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                sliceDirection === 'x1'
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              沿 x₁ 切片
            </button>
            <button
              onClick={() => setSliceDirection('x2')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                sliceDirection === 'x2'
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              沿 x₂ 切片
            </button>
            <button
              onClick={() => setSliceDirection('x3')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                sliceDirection === 'x3'
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              沿 x₃ 切片
            </button>
          </div>
          <p className="text-xs text-purple-700 mt-2">
            图10、图16：三种不同方向切豆腐，展示三元高斯分布在不同方向的投影
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {slicePositions.map((pos, idx) => {
            // 根据切片方向过滤数据
            let filteredX: number[], filteredY: number[], filteredZ: number[];
            
            if (sliceDirection === 'x1') {
              const filtered = samples.x1
                .map((x, i) => ({ x: samples.x2[i], y: samples.x3[i], z: x }))
                .filter(p => Math.abs(p.z - pos) < 0.3);
              filteredX = filtered.map(p => p.x);
              filteredY = filtered.map(p => p.y);
              filteredZ = filtered.map(p => p.z);
            } else if (sliceDirection === 'x2') {
              const filtered = samples.x2
                .map((x, i) => ({ x: samples.x1[i], y: samples.x3[i], z: x }))
                .filter(p => Math.abs(p.z - pos) < 0.3);
              filteredX = filtered.map(p => p.x);
              filteredY = filtered.map(p => p.y);
              filteredZ = filtered.map(p => p.z);
            } else {
              const filtered = samples.x3
                .map((x, i) => ({ x: samples.x1[i], y: samples.x2[i], z: x }))
                .filter(p => Math.abs(p.z - pos) < 0.3);
              filteredX = filtered.map(p => p.x);
              filteredY = filtered.map(p => p.y);
              filteredZ = filtered.map(p => p.z);
            }

            return (
              <div key={idx} className="border rounded p-1">
                <Plot
                  data={[
                    {
                      type: 'scatter3d',
                      x: filteredX,
                      y: filteredY,
                      z: filteredZ,
                      mode: 'markers',
                      marker: {
                        size: 2,
                        color: 'steelblue',
                        opacity: 0.6,
                      },
                    },
                  ]}
                  layout={{
                    width: 220,
                    height: 200,
                    margin: { l: 0, r: 0, t: 10, b: 0 },
                    scene: {
                      xaxis: { title: '', range: [-3, 3], showticklabels: false },
                      yaxis: { title: '', range: [-3, 3], showticklabels: false },
                      zaxis: { title: '', range: [-3, 3], showticklabels: false },
                      camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
                    },
                    showlegend: false,
                  }}
                  config={{ displayModeBar: false }}
                />
                <p className="text-xs text-center text-slate-600">
                  {sliceDirection} = {pos.toFixed(1)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 视图3: 标准化数据的椭圆等高线
  const renderGaussianContourView = () => {
    // 生成二维高斯分布数据
    const n = 50;
    const x = Array.from({ length: n }, (_, i) => -6 + (12 * i) / (n - 1));
    const y = Array.from({ length: n }, (_, i) => -6 + (12 * i) / (n - 1));
    
    const z = x.map(xi => 
      y.map(yi => {
        const r2 = xi * xi + yi * yi;
        return Math.exp(-r2 / 2) / (2 * Math.PI);
      })
    );

    // 生成样本点
    const samples = generateGaussianData();

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border-l-4 border-amber-500">
          <p className="text-sm text-amber-900 mb-2">
            <strong>🎯 标准化数据的椭圆等高线</strong>
          </p>
          <p className="text-xs text-amber-700">
            图11展示标准化数据的椭圆等高线，等高线为马氏距离相等的点。
            马氏距离公式：d² = (x-μ)ᵀ Σ⁻¹ (x-μ)，
            其中 μ 是均值向量，Σ 是协方差矩阵。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* 等高线图 */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">标准化等高线</h4>
            <Plot
              data={[
                {
                  type: 'contour',
                  x: x,
                  y: y,
                  z: z,
                  colorscale: 'Blues',
                  showscale: false,
                  contours: {
                    start: 0.001,
                    end: 0.15,
                    size: 0.01,
                  },
                },
                {
                  type: 'scatter',
                  x: samples.x1.slice(0, 200),
                  y: samples.x2.slice(0, 200),
                  mode: 'markers',
                  marker: {
                    size: 3,
                    color: 'white',
                    line: { color: 'steelblue', width: 1 },
                  },
                },
              ]}
              layout={{
                width: 350,
                height: 350,
                margin: { l: 40, r: 20, t: 20, b: 40 },
                xaxis: { title: 'X, standardized' },
                yaxis: { title: 'Y, standardized', scaleanchor: 'x' },
                showlegend: false,
              }}
              config={{ displayModeBar: false }}
            />
          </div>

          {/* 马氏距离可视化 */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">马氏距离计算过程</h4>
            <div className="p-4 bg-slate-50 rounded space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-20 h-12 bg-blue-200 rounded flex items-center justify-center">
                  x
                </div>
                <span>-</span>
                <div className="w-20 h-12 bg-green-200 rounded flex items-center justify-center">
                  μ
                </div>
                <span>=</span>
                <div className="w-20 h-12 bg-blue-300 rounded flex items-center justify-center">
                  x-μ
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-20 h-12 bg-blue-300 rounded flex items-center justify-center text-xs">
                  (x-μ)ᵀ
                </div>
                <span>@</span>
                <div className="w-20 h-12 bg-green-300 rounded flex items-center justify-center">
                  Σ⁻¹
                </div>
                <span>@</span>
                <div className="w-20 h-12 bg-blue-300 rounded flex items-center justify-center text-xs">
                  (x-μ)
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span>=</span>
                <div className="w-32 h-12 bg-amber-200 rounded flex items-center justify-center">
                  d²
                </div>
                <span>→</span>
                <div className="w-32 h-12 bg-orange-200 rounded flex items-center justify-center">
                  d = √d²
                </div>
              </div>

              <p className="mt-4 text-slate-700">
                <strong>关键步骤：</strong><br/>
                ① 中心化：x - μ<br/>
                ② 协方差矩阵求逆<br/>
                ③ 计算马氏距离平方 d²<br/>
                ④ 仅保留对角线元素<br/>
                ⑤ 对角线元素开平方得到马氏距离
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">可视化三元概率分布</h3>
        <p className="text-slate-600">多项分布、三元高斯分布的多种可视化方法</p>
      </div>

      {/* 切换按钮 */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={() => setSelectedView('multinomial')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'multinomial'
              ? 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          多项分布
        </button>
        <button
          onClick={() => setSelectedView('gaussian-slices')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'gaussian-slices'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          高斯分布切片
        </button>
        <button
          onClick={() => setSelectedView('gaussian-contour')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'gaussian-contour'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          椭圆等高线
        </button>
      </div>

      {/* 视图内容 */}
      <div className="bg-slate-50 rounded-lg p-6">
        {selectedView === 'multinomial' && renderMultinomialView()}
        {selectedView === 'gaussian-slices' && renderGaussianSlicesView()}
        {selectedView === 'gaussian-contour' && renderGaussianContourView()}
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-l-4 border-indigo-500">
        <h4 className="font-semibold text-indigo-900 mb-2">📝 关键概念</h4>
        <ul className="text-sm text-indigo-800 space-y-1">
          <li>• <strong>多项分布</strong>：离散随机变量，用于描述多项试验结果出现次数</li>
          <li>• <strong>三元高斯分布</strong>：概率密度在数据空间是四维数据，分层散点或切片可视化三元高斯分布</li>
          <li>• <strong>马氏距离</strong>：d² = (x-μ)ᵀ Σ⁻¹ (x-μ)，考虑协方差的距离度量</li>
          <li>• <strong>等高线椭圆</strong>：马氏距离相等的点构成椭圆，反映协方差矩阵的结构</li>
        </ul>
      </div>
    </div>
  );
};

export default TrivariateDistributionVisualizer;
