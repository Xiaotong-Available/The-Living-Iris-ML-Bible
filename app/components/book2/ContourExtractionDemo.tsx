'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

const ContourExtractionDemo: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'unit-circle' | 'contour-extraction' | 'specific-level'>('unit-circle');
  const [contourLevel, setContourLevel] = useState(1);

  // 生成网格
  const generateMesh = (num: number = 101) => {
    const x = Array.from({ length: num }, (_, i) => -3 + (6 * i) / (num - 1));
    const y = Array.from({ length: num }, (_, i) => -3 + (6 * i) / (num - 1));
    return { x, y };
  };

  // 二次型函数 f(x1, x2) = x1² + x2²
  const quadratic = (x1: number, x2: number) => x1 * x1 + x2 * x2;

  const { x: xArray, y: yArray } = generateMesh(101);
  const zz = xArray.map(x => yArray.map(y => quadratic(x, y)));

  // 单位圆坐标
  const theta = Array.from({ length: 100 }, (_, i) => (2 * Math.PI * i) / 99);
  const x1_circle = theta.map(t => Math.cos(t));
  const x2_circle = theta.map(t => Math.sin(t));

  // 单位圆上的函数值（应该都是1）
  const f_circle = x1_circle.map((x, i) => quadratic(x, x2_circle[i]));

  // 视图1: 单位圆与二次型可视化
  const renderUnitCircleView = () => {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        {/* 二维等高线 + 单位圆 */}
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2">二维等高线图</h4>
          <Plot
            data={[
              {
                type: 'contour',
                x: xArray,
                y: yArray,
                z: zz,
                colorscale: 'RdYlBu_r',
                contours: {
                  start: 0,
                  end: 15,
                  size: 1,
                },
                showscale: true,
                name: 'f(x₁, x₂)',
              },
              {
                type: 'scatter',
                x: x1_circle,
                y: x2_circle,
                mode: 'lines',
                line: { color: 'black', width: 3 },
                name: 'x₁² + x₂² = 1',
              },
            ]}
            layout={{
              width: 350,
              height: 350,
              margin: { l: 40, r: 40, t: 40, b: 40 },
              xaxis: { title: 'x₁', range: [-3, 3] },
              yaxis: { title: 'x₂', range: [-3, 3], scaleanchor: 'x' },
              showlegend: false,
            }}
            config={{ displayModeBar: false }}
          />
        </div>

        {/* 三维曲面 + 单位圆 */}
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2">三维曲面</h4>
          <Plot
            data={[
              {
                type: 'surface',
                x: xArray,
                y: yArray,
                z: zz,
                colorscale: 'RdYlBu_r',
                opacity: 0.8,
                showscale: false,
                name: 'f(x₁, x₂)',
              },
              {
                type: 'scatter3d',
                x: x1_circle,
                y: x2_circle,
                z: f_circle,
                mode: 'lines',
                line: { color: 'black', width: 5 },
                name: 'f(x₁, x₂) = 1',
              },
            ]}
            layout={{
              width: 350,
              height: 350,
              margin: { l: 0, r: 0, t: 0, b: 0 },
              scene: {
                xaxis: { title: 'x₁', range: [-3, 3] },
                yaxis: { title: 'x₂', range: [-3, 3] },
                zaxis: { title: 'f(x₁, x₂)', range: [0, 10] },
                camera: {
                  eye: { x: 1.5, y: -1.5, z: 1.2 },
                },
              },
              showlegend: false,
            }}
            config={{ displayModeBar: false }}
          />
        </div>
      </div>
    );
  };

  // 视图2: 等高线提取过程
  const renderContourExtractionView = () => {
    // 生成等高线数据
    const levels = [0.5, 1, 2, 4, 8];
    const contourTraces = levels.map((level, idx) => {
      // 简化: 圆形等高线 x² + y² = level
      const radius = Math.sqrt(level);
      const thetaCircle = Array.from({ length: 100 }, (_, i) => (2 * Math.PI * i) / 99);
      return {
        type: 'scatter3d' as const,
        x: thetaCircle.map(t => radius * Math.cos(t)),
        y: thetaCircle.map(t => radius * Math.sin(t)),
        z: Array(100).fill(level),
        mode: 'lines' as const,
        line: { 
          color: `hsl(${(idx * 60) % 360}, 70%, 50%)`,
          width: 4 
        },
        name: `f = ${level}`,
      };
    });

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-sm text-blue-900">
            <strong>💡 等高线提取原理</strong>：给定等高线值 c，找到满足 f(x₁, x₂) = c 的所有点 (x₁, x₂)。
            对于二次型 f(x₁, x₂) = x₁² + x₂²，等高线是圆形：x₁² + x₂² = c。
          </p>
        </div>

        <Plot
          data={[
            {
              type: 'surface',
              x: xArray,
              y: yArray,
              z: zz,
              colorscale: 'Viridis',
              opacity: 0.6,
              showscale: false,
              name: 'f(x₁, x₂)',
            },
            ...contourTraces,
          ]}
          layout={{
            width: 700,
            height: 500,
            margin: { l: 0, r: 0, t: 40, b: 0 },
            title: '等高线在曲面上的位置',
            scene: {
              xaxis: { title: 'x₁', range: [-3, 3] },
              yaxis: { title: 'x₂', range: [-3, 3] },
              zaxis: { title: 'f(x₁, x₂)', range: [0, 10] },
              camera: {
                eye: { x: 1.8, y: -1.8, z: 1.5 },
              },
            },
            showlegend: true,
            legend: { x: 0.8, y: 0.9 },
          }}
          config={{ displayModeBar: false }}
        />
      </div>
    );
  };

  // 视图3: 特定等高线投影
  const renderSpecificLevelView = () => {
    const radius = Math.sqrt(contourLevel);
    const thetaCircle = Array.from({ length: 100 }, (_, i) => (2 * Math.PI * i) / 99);
    const x_contour = thetaCircle.map(t => radius * Math.cos(t));
    const y_contour = thetaCircle.map(t => radius * Math.sin(t));

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <label className="block text-sm font-semibold text-purple-900 mb-2">
            选择等高线值: f(x₁, x₂) = {contourLevel}
          </label>
          <input
            type="range"
            min="0.5"
            max="8"
            step="0.5"
            value={contourLevel}
            onChange={(e) => setContourLevel(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-purple-700 mt-2">
            等高线方程: x₁² + x₂² = {contourLevel}, 半径 r = {radius.toFixed(2)}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {/* 三维视图 */}
          <div className="md:col-span-2">
            <Plot
              data={[
                {
                  type: 'surface',
                  x: xArray,
                  y: yArray,
                  z: zz,
                  colorscale: 'Greys',
                  opacity: 0.3,
                  showscale: false,
                },
                {
                  type: 'scatter3d',
                  x: x_contour,
                  y: y_contour,
                  z: Array(100).fill(contourLevel),
                  mode: 'lines',
                  line: { color: 'red', width: 6 },
                  name: `f = ${contourLevel}`,
                },
                // 投影到底面
                {
                  type: 'scatter3d',
                  x: x_contour,
                  y: y_contour,
                  z: Array(100).fill(0),
                  mode: 'lines',
                  line: { color: 'blue', width: 4, dash: 'dash' },
                  name: '底面投影',
                },
                // 连接线
                ...Array.from({ length: 20 }, (_, i) => ({
                  type: 'scatter3d' as const,
                  x: [x_contour[i * 5], x_contour[i * 5]],
                  y: [y_contour[i * 5], y_contour[i * 5]],
                  z: [0, contourLevel],
                  mode: 'lines' as const,
                  line: { color: 'rgba(100, 100, 100, 0.3)', width: 1 },
                  showlegend: false,
                })),
              ]}
              layout={{
                width: 500,
                height: 450,
                margin: { l: 0, r: 0, t: 20, b: 0 },
                scene: {
                  xaxis: { title: 'x₁', range: [-3, 3] },
                  yaxis: { title: 'x₂', range: [-3, 3] },
                  zaxis: { title: 'f(x₁, x₂)', range: [0, 10] },
                  camera: {
                    eye: { x: 1.5, y: -1.5, z: 1.3 },
                  },
                },
                showlegend: true,
                legend: { x: 0.7, y: 0.9 },
              }}
              config={{ displayModeBar: false }}
            />
          </div>

          {/* 二维投影 */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-2">平面投影</h4>
            <Plot
              data={[
                {
                  type: 'contour',
                  x: xArray,
                  y: yArray,
                  z: zz,
                  colorscale: 'RdYlBu_r',
                  contours: {
                    start: 0,
                    end: 15,
                    size: 1,
                  },
                  showscale: false,
                  opacity: 0.5,
                },
                {
                  type: 'scatter',
                  x: x_contour,
                  y: y_contour,
                  mode: 'lines',
                  line: { color: 'red', width: 4 },
                  name: `f = ${contourLevel}`,
                },
              ]}
              layout={{
                width: 250,
                height: 250,
                margin: { l: 30, r: 10, t: 20, b: 30 },
                xaxis: { title: 'x₁', range: [-3, 3] },
                yaxis: { title: 'x₂', range: [-3, 3], scaleanchor: 'x' },
                showlegend: false,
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
        <h3 className="text-2xl font-bold text-slate-800 mb-2">特定等高线提取与可视化</h3>
        <p className="text-slate-600">探索如何从三维曲面中提取特定等高线，以及等高线的投影</p>
      </div>

      {/* 切换按钮 */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={() => setSelectedView('unit-circle')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'unit-circle'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          单位圆与二次型
        </button>
        <button
          onClick={() => setSelectedView('contour-extraction')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'contour-extraction'
              ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          等高线提取过程
        </button>
        <button
          onClick={() => setSelectedView('specific-level')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedView === 'specific-level'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          特定等高线投影
        </button>
      </div>

      {/* 视图内容 */}
      <div className="bg-slate-50 rounded-lg p-6">
        {selectedView === 'unit-circle' && renderUnitCircleView()}
        {selectedView === 'contour-extraction' && renderContourExtractionView()}
        {selectedView === 'specific-level' && renderSpecificLevelView()}
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border-l-4 border-amber-500">
        <h4 className="font-semibold text-amber-900 mb-2">📝 关键概念</h4>
        <ul className="text-sm text-amber-800 space-y-1">
          <li>• <strong>等高线方程</strong>：f(x₁, x₂) = c，满足该方程的所有点构成等高线</li>
          <li>• <strong>单位圆</strong>：x₁² + x₂² = 1 是 f(x₁, x₂) = x₁² + x₂² 的单位等高线</li>
          <li>• <strong>投影</strong>：将三维等高线投影到xy平面，形成二维等高线图</li>
          <li>• <strong>偏导数法</strong>：通过 ∂f/∂x₁ = 0 和 ∂f/∂x₂ = 0 找到临界点</li>
        </ul>
      </div>
    </div>
  );
};

export default ContourExtractionDemo;
