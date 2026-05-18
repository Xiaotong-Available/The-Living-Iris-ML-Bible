'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

const ScatterPlot3DExplorer: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'basic' | 'projection' | 'styling'>('basic');
  const [projectionPlane, setProjectionPlane] = useState<'z' | 'y' | 'x'>('z');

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

  // 视图1: 基本三维散点图
  const renderBasicView = () => {
    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border-l-4 border-indigo-500">
          <p className="text-sm text-indigo-900">
            <strong>💡 各种样式的三维散点</strong>：使用scatter3D可视化三维数据。
            x轴代表花萼长度，y轴代表花萼宽度，z轴代表花瓣长度。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* 单色散点图 */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">图1. 基本三维散点图</h4>
            <Plot
              data={[
                {
                  type: 'scatter3d',
                  x: allX1,
                  y: allX2,
                  z: allX3,
                  mode: 'markers',
                  marker: {
                    size: 4,
                    color: 'steelblue',
                  },
                  name: 'Iris',
                },
              ]}
              layout={{
                width: 350,
                height: 350,
                margin: { l: 0, r: 0, t: 20, b: 0 },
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

          {/* 按类别着色 */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">图2. 按类别着色</h4>
            <Plot
              data={[
                {
                  type: 'scatter3d',
                  x: irisData.setosa.x1,
                  y: irisData.setosa.x2,
                  z: irisData.setosa.x3,
                  mode: 'markers',
                  marker: { size: 4, color: '#8B4789' },
                  name: 'Setosa',
                },
                {
                  type: 'scatter3d',
                  x: irisData.versicolor.x1,
                  y: irisData.versicolor.x2,
                  z: irisData.versicolor.x3,
                  mode: 'markers',
                  marker: { size: 4, color: '#4CAF50' },
                  name: 'Versicolor',
                },
                {
                  type: 'scatter3d',
                  x: irisData.virginica.x1,
                  y: irisData.virginica.x2,
                  z: irisData.virginica.x3,
                  mode: 'markers',
                  marker: { size: 4, color: '#F44336' },
                  name: 'Virginica',
                },
              ]}
              layout={{
                width: 350,
                height: 350,
                margin: { l: 0, r: 0, t: 20, b: 0 },
                scene: {
                  xaxis: { title: 'x₁ (cm)' },
                  yaxis: { title: 'x₂ (cm)' },
                  zaxis: { title: 'x₃ (cm)' },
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

  // 视图2: 投影到不同平面
  const renderProjectionView = () => {
    const projectionValue = projectionPlane === 'z' ? 1 : projectionPlane === 'y' ? 5 : 8;
    
    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <label className="block text-sm font-semibold text-purple-900 mb-2">
            选择投影平面
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setProjectionPlane('z')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                projectionPlane === 'z'
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              z = 1 平面
            </button>
            <button
              onClick={() => setProjectionPlane('y')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                projectionPlane === 'y'
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              y = 5 平面 (x₂)
            </button>
            <button
              onClick={() => setProjectionPlane('x')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                projectionPlane === 'x'
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              x = 8 平面 (x₁)
            </button>
          </div>
          <p className="text-xs text-purple-700 mt-2">
            使用 zdir=&apos;{projectionPlane}&apos; 参数将散点投影到指定平面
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
                size: 5,
                color: allX3,
                colorscale: 'Viridis',
                showscale: true,
                opacity: 0.8,
              },
              name: '3D散点',
            },
            // 投影点
            {
              type: 'scatter3d',
              x: projectionPlane === 'x' ? Array(allX1.length).fill(projectionValue) : allX1,
              y: projectionPlane === 'y' ? Array(allX2.length).fill(projectionValue) : allX2,
              z: projectionPlane === 'z' ? Array(allX3.length).fill(projectionValue) : allX3,
              mode: 'markers',
              marker: {
                size: 3,
                color: 'rgba(100, 100, 100, 0.3)',
              },
              name: '投影',
            },
          ]}
          layout={{
            width: 700,
            height: 500,
            margin: { l: 0, r: 0, t: 40, b: 0 },
            title: `散点投影到 ${projectionPlane} = ${projectionValue} 平面`,
            scene: {
              xaxis: { title: 'Sepal length, x₁ (cm)', range: [4, 8] },
              yaxis: { title: 'Sepal width, x₂ (cm)', range: [2, 5] },
              zaxis: { title: 'Petal length, x₃ (cm)', range: [1, 7] },
              camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
            },
            showlegend: true,
            legend: { x: 0.7, y: 0.9 },
          }}
          config={{ displayModeBar: false }}
        />
      </div>
    );
  };

  // 视图3: 样式化散点图
  const renderStylingView = () => {
    const sizes = allX3.map(x => x * 4);
    const colors = allX1.map(x => x);

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border-l-4 border-amber-500">
          <p className="text-sm text-amber-900">
            <strong>💡 用散点大小和颜色可视化更多特征</strong>：
            散点大小由 x₃ (花瓣长度) 决定，颜色由 x₁ (花萼长度) 决定。
            这样可以在三维图中展示4-5个维度的信息。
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
                color: colors,
                colorscale: 'Rainbow',
                showscale: true,
                colorbar: {
                  title: 'x₁',
                  len: 0.5,
                },
                opacity: 0.8,
                line: {
                  color: 'rgba(50, 50, 50, 0.3)',
                  width: 0.5,
                },
              },
              text: allX1.map((x1, i) => `x₁: ${x1.toFixed(1)}<br>x₂: ${allX2[i].toFixed(1)}<br>x₃: ${allX3[i].toFixed(1)}`),
              hoverinfo: 'text',
            },
          ]}
          layout={{
            width: 700,
            height: 500,
            margin: { l: 0, r: 0, t: 40, b: 0 },
            title: '用大小和颜色可视化多维特征',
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

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">三维散点图探索</h3>
        <p className="text-slate-600">使用scatter3D在三维空间中可视化鸢尾花数据</p>
      </div>

      {/* 切换按钮 */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={() => setSelectedView('basic')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'basic'
              ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          基本散点图
        </button>
        <button
          onClick={() => setSelectedView('projection')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'projection'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          在不同平面上投影
        </button>
        <button
          onClick={() => setSelectedView('styling')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'styling'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          样式化散点图
        </button>
      </div>

      {/* 视图内容 */}
      <div className="bg-slate-50 rounded-lg p-6">
        {selectedView === 'basic' && renderBasicView()}
        {selectedView === 'projection' && renderProjectionView()}
        {selectedView === 'styling' && renderStylingView()}
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-l-4 border-indigo-500">
        <h4 className="font-semibold text-indigo-900 mb-2">📝 关键技术</h4>
        <ul className="text-sm text-indigo-800 space-y-1">
          <li>• <strong>ax.scatter3D(x1, x2, x3)</strong>：绘制三维散点图</li>
          <li>• <strong>zdir 参数</strong>：指定投影方向，&apos;z&apos;、&apos;y&apos; 或 &apos;x&apos;</li>
          <li>• <strong>s 参数</strong>：控制散点大小，可映射数据特征</li>
          <li>• <strong>c 参数</strong>：控制散点颜色，可用于分类或连续值映射</li>
          <li>• <strong>marker 参数</strong>：控制标记形状，如 &apos;o&apos;、&apos;x&apos; 等</li>
        </ul>
      </div>
    </div>
  );
};

export default ScatterPlot3DExplorer;
