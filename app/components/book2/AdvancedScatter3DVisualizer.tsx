'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

const AdvancedScatter3DVisualizer: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'size-color' | 'species-colored' | 'species-styled'>('size-color');

  // 生成鸢尾花样本数据
  const generateIrisData = () => {
    const setosa_x1 = Array.from({ length: 50 }, () => 4.5 + Math.random() * 1);
    const setosa_x2 = Array.from({ length: 50 }, () => 3.0 + Math.random() * 0.8);
    const setosa_x3 = Array.from({ length: 50 }, () => 1.3 + Math.random() * 0.5);

    const versicolor_x1 = Array.from({ length: 50 }, () => 5.5 + Math.random() * 1);
    const versicolor_x2 = Array.from({ length: 50 }, () => 2.5 + Math.random() * 0.6);
    const versicolor_x3 = Array.from({ length: 50 }, () => 4.0 + Math.random() * 1);

    const virginica_x1 = Array.from({ length: 50 }, () => 6.0 + Math.random() * 1);
    const virginica_x2 = Array.from({ length: 50 }, () => 2.8 + Math.random() * 0.7);
    const virginica_x3 = Array.from({ length: 50 }, () => 5.5 + Math.random() * 1);

    return {
      setosa: { x1: setosa_x1, x2: setosa_x2, x3: setosa_x3 },
      versicolor: { x1: versicolor_x1, x2: versicolor_x2, x3: versicolor_x3 },
      virginica: { x1: virginica_x1, x2: virginica_x2, x3: virginica_x3 },
    };
  };

  const irisData = generateIrisData();
  const allX1 = [...irisData.setosa.x1, ...irisData.versicolor.x1, ...irisData.virginica.x1];
  const allX2 = [...irisData.setosa.x2, ...irisData.versicolor.x2, ...irisData.virginica.x2];
  const allX3 = [...irisData.setosa.x3, ...irisData.versicolor.x3, ...irisData.virginica.x3];

  // 视图1: 用散点大小和颜色可视化差尾花类型
  const renderSizeColorView = () => {
    const sizes = allX3.map(x => x * 4);

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border-l-4 border-indigo-500">
          <p className="text-sm text-indigo-900 mb-2">
            <strong>📊 用散点大小和颜色可视化花萼花瓣尺寸度</strong>
          </p>
          <p className="text-xs text-indigo-700">
            散点大小由 x₄ (花瓣长度) 决定，使用 s=x4*20 控制。
            通过不同大小，20进行缩放。
          </p>
        </div>

        <Plot
          data={[
            {
              type: 'scatter3d',
              x: allX1,
              y: allX2,
              z: allX3,
              mode: 'markers',
              marker: {
                size: sizes,
                color: allX3,
                colorscale: 'Viridis',
                showscale: true,
                colorbar: {
                  title: '花瓣长度',
                  len: 0.7,
                },
                opacity: 0.8,
                line: {
                  color: 'rgba(50, 50, 50, 0.2)',
                  width: 0.5,
                },
              },
              text: allX1.map((x1, i) => 
                `花萼长: ${x1.toFixed(1)} cm<br>花萼宽: ${allX2[i].toFixed(1)} cm<br>花瓣长: ${allX3[i].toFixed(1)} cm`
              ),
              hoverinfo: 'text',
            },
          ]}
          layout={{
            width: 700,
            height: 500,
            margin: { l: 0, r: 0, t: 40, b: 0 },
            title: '图4. 用散点大小可视化差尾花类型尺寸度',
            scene: {
              xaxis: { title: 'Sepal length, x₁ (cm)' },
              yaxis: { title: 'Sepal width, x₂ (cm)' },
              zaxis: { title: 'Petal length, x₃ (cm)' },
              camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
            },
            showlegend: false,
          }}
          config={{ displayModeBar: false }}
        />
      </div>
    );
  };

  // 视图2: 用颜色可视化差尾花类别
  const renderSpeciesColoredView = () => {
    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-purple-500">
          <p className="text-sm text-purple-900 mb-2">
            <strong>🎨 用颜色可视化差尾花类别</strong>
          </p>
          <p className="text-xs text-purple-700">
            使用 c=labels 表示用 labels 数组的值来确定每个散点的颜色。
            labels 是一个包含鸢尾花种类数值标签签息的数组。
            cmap=rainbow 指定了颜色映射，它是一个从蓝到红色值的映射关系。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">图5. 用颜色可视化差尾花类别</h4>
            <Plot
              data={[
                {
                  type: 'scatter3d',
                  x: irisData.setosa.x1,
                  y: irisData.setosa.x2,
                  z: irisData.setosa.x3,
                  mode: 'markers',
                  marker: { size: 5, color: '#8B4789' },
                  name: 'Setosa',
                },
                {
                  type: 'scatter3d',
                  x: irisData.versicolor.x1,
                  y: irisData.versicolor.x2,
                  z: irisData.versicolor.x3,
                  mode: 'markers',
                  marker: { size: 5, color: '#4CAF50' },
                  name: 'Versicolor',
                },
                {
                  type: 'scatter3d',
                  x: irisData.virginica.x1,
                  y: irisData.virginica.x2,
                  z: irisData.virginica.x3,
                  mode: 'markers',
                  marker: { size: 5, color: '#F44336' },
                  name: 'Virginica',
                },
              ]}
              layout={{
                width: 350,
                height: 350,
                margin: { l: 0, r: 0, t: 20, b: 0 },
                scene: {
                  xaxis: { title: 'x₁' },
                  yaxis: { title: 'x₂' },
                  zaxis: { title: 'x₃' },
                  camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
                },
                showlegend: true,
                legend: { x: 0.65, y: 0.95 },
              }}
              config={{ displayModeBar: false }}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">图6. 同时可视化差尾花类美别</h4>
            <Plot
              data={[
                {
                  type: 'scatter3d',
                  x: irisData.setosa.x1,
                  y: irisData.setosa.x2,
                  z: irisData.setosa.x3,
                  mode: 'markers',
                  marker: { 
                    size: 6, 
                    color: '#8B4789',
                    symbol: 'circle',
                  },
                  name: 'Setosa',
                },
                {
                  type: 'scatter3d',
                  x: irisData.versicolor.x1,
                  y: irisData.versicolor.x2,
                  z: irisData.versicolor.x3,
                  mode: 'markers',
                  marker: { 
                    size: 6, 
                    color: '#4CAF50',
                    symbol: 'diamond',
                  },
                  name: 'Versicolor',
                },
                {
                  type: 'scatter3d',
                  x: irisData.virginica.x1,
                  y: irisData.virginica.x2,
                  z: irisData.virginica.x3,
                  mode: 'markers',
                  marker: { 
                    size: 6, 
                    color: '#F44336',
                    symbol: 'square',
                  },
                  name: 'Virginica',
                },
              ]}
              layout={{
                width: 350,
                height: 350,
                margin: { l: 0, r: 0, t: 20, b: 0 },
                scene: {
                  xaxis: { title: 'x₁' },
                  yaxis: { title: 'x₂' },
                  zaxis: { title: 'x₃' },
                  camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
                },
                showlegend: true,
                legend: { x: 0.65, y: 0.95 },
              }}
              config={{ displayModeBar: false }}
            />
          </div>
        </div>
      </div>
    );
  };

  // 视图3: 用连续颜色可视化差尾花类型度
  const renderSpeciesStyledView = () => {
    const allLabels = [
      ...Array(50).fill(0),
      ...Array(50).fill(1),
      ...Array(50).fill(2),
    ];

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border-l-4 border-amber-500">
          <p className="text-sm text-amber-900 mb-2">
            <strong>🌈 用连续颜色可视化差尾花类型度</strong>
          </p>
          <p className="text-xs text-amber-700">
            使用连续颜色映射（rainbow colormap）将类别标签映射到颜色。
            Setosa (0) → 蓝紫色，Versicolor (1) → 绿色，Virginica (2) → 红橙色。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">图7. 用连续颜色可视化差尾花类型度</h4>
            <Plot
              data={[
                {
                  type: 'scatter3d',
                  x: allX1,
                  y: allX2,
                  z: allX3,
                  mode: 'markers',
                  marker: {
                    size: 6,
                    color: allLabels,
                    colorscale: [
                      [0, '#8B4789'],
                      [0.5, '#4CAF50'],
                      [1, '#F44336'],
                    ],
                    showscale: true,
                    colorbar: {
                      title: 'Species',
                      tickvals: [0, 1, 2],
                      ticktext: ['Setosa', 'Versicolor', 'Virginica'],
                      len: 0.5,
                    },
                    opacity: 0.8,
                  },
                },
              ]}
              layout={{
                width: 350,
                height: 350,
                margin: { l: 0, r: 0, t: 20, b: 0 },
                scene: {
                  xaxis: { title: 'x₁' },
                  yaxis: { title: 'x₂' },
                  zaxis: { title: 'x₃' },
                  camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
                },
                showlegend: false,
              }}
              config={{ displayModeBar: false }}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">图8. 用标记区类别展示特征</h4>
            <Plot
              data={[
                {
                  type: 'scatter3d',
                  x: [...irisData.setosa.x1, ...irisData.versicolor.x1],
                  y: [...irisData.setosa.x2, ...irisData.versicolor.x2],
                  z: [...irisData.setosa.x3, ...irisData.versicolor.x3],
                  mode: 'markers',
                  marker: {
                    size: 5,
                    color: 'steelblue',
                    opacity: 0.7,
                  },
                  name: '类别 1+2',
                },
                {
                  type: 'scatter3d',
                  x: irisData.virginica.x1,
                  y: irisData.virginica.x2,
                  z: irisData.virginica.x3,
                  mode: 'markers',
                  marker: {
                    size: 5,
                    color: 'orange',
                    opacity: 0.7,
                  },
                  name: '类别 3',
                },
              ]}
              layout={{
                width: 350,
                height: 350,
                margin: { l: 0, r: 0, t: 20, b: 0 },
                scene: {
                  xaxis: { title: 'x₁' },
                  yaxis: { title: 'x₂' },
                  zaxis: { title: 'x₃' },
                  camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
                },
                showlegend: true,
                legend: { x: 0.7, y: 0.9 },
              }}
              config={{ displayModeBar: false }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">展示更多特征</h3>
        <p className="text-slate-600">通过散点大小、颜色、标记样式展示更多维度的信息</p>
      </div>

      {/* 切换按钮 */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={() => setSelectedView('size-color')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'size-color'
              ? 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          散点大小与颜色
        </button>
        <button
          onClick={() => setSelectedView('species-colored')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'species-colored'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          用颜色区分类别
        </button>
        <button
          onClick={() => setSelectedView('species-styled')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'species-styled'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          连续颜色映射
        </button>
      </div>

      {/* 视图内容 */}
      <div className="bg-slate-50 rounded-lg p-6">
        {selectedView === 'size-color' && renderSizeColorView()}
        {selectedView === 'species-colored' && renderSpeciesColoredView()}
        {selectedView === 'species-styled' && renderSpeciesStyledView()}
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-l-4 border-indigo-500">
        <h4 className="font-semibold text-indigo-900 mb-2">📝 Matplotlib 关键技术</h4>
        <ul className="text-sm text-indigo-800 space-y-1">
          <li>• <strong>s=x4*20</strong>：控制散点大小，s 决定每个散点的大小，通过 x4 决定，并且通过以 20 进行缩放</li>
          <li>• <strong>c=labels</strong>：表示使用 labels 数据的值来确定每个散点的颜色</li>
          <li>• <strong>cmap=rainbow</strong>：指定了颜色映射，从蓝到红的映射关系</li>
          <li>• <strong>marker 参数</strong>：满足 x4 &gt; 1 的用 marker=&apos;o&apos; 来展示数点，满足 x4&lt;=1 的数据用 marker=&apos;x&apos; 来展示</li>
        </ul>
      </div>
    </div>
  );
};

export default AdvancedScatter3DVisualizer;
