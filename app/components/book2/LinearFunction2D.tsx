'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

type ViewMode = 'wireframe' | 'contour3d' | 'contour2d';

export default function LinearFunction2D() {
  const [coefX1, setCoefX1] = useState(1);
  const [coefX2, setCoefX2] = useState(1);
  const [intercept, setIntercept] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('wireframe');
  const [showWireframe, setShowWireframe] = useState(true);
  const [resolution, setResolution] = useState(21);

  const { meshData, equation } = useMemo(() => {
    const x1 = Array.from({ length: resolution }, (_, i) => -2 + (4 * i) / (resolution - 1));
    const x2 = Array.from({ length: resolution }, (_, i) => -2 + (4 * i) / (resolution - 1));
    
    const z: number[][] = [];
    for (let i = 0; i < resolution; i++) {
      z[i] = [];
      for (let j = 0; j < resolution; j++) {
        z[i][j] = coefX1 * x1[j] + coefX2 * x2[i] + intercept;
      }
    }

    const eq = `f(x₁,x₂) = ${coefX1.toFixed(1)}x₁ ${coefX2 >= 0 ? '+' : ''} ${coefX2.toFixed(1)}x₂ ${intercept >= 0 ? '+' : ''} ${intercept.toFixed(1)}`;

    return {
      meshData: { x1, x2, z },
      equation: eq
    };
  }, [coefX1, coefX2, intercept, resolution]);

  const plotData: any[] = useMemo(() => {
    if (viewMode === 'wireframe') {
      return [{
        type: 'surface',
        x: meshData.x1,
        y: meshData.x2,
        z: meshData.z,
        colorscale: 'RdYlBu',
        showscale: true,
        opacity: showWireframe ? 0.7 : 1,
        contours: {
          z: {
            show: true,
            usecolormap: true,
            highlightcolor: "limegreen",
            project: { z: false }
          }
        }
      }];
    } else if (viewMode === 'contour3d') {
      const data: any[] = [];
      
      if (showWireframe) {
        data.push({
          type: 'surface',
          x: meshData.x1,
          y: meshData.x2,
          z: meshData.z,
          colorscale: [[0, 'rgba(200,200,200,0.3)'], [1, 'rgba(200,200,200,0.3)']],
          showscale: false,
          opacity: 0.3,
          hoverinfo: 'skip'
        });
      }
      
      data.push({
        type: 'contour',
        x: meshData.x1,
        y: meshData.x2,
        z: meshData.z,
        colorscale: 'RdYlBu',
        showscale: true,
        ncontours: 20,
        contours: {
          coloring: 'heatmap'
        }
      });
      
      return data;
    } else {
      return [{
        type: 'contour',
        x: meshData.x1,
        y: meshData.x2,
        z: meshData.z,
        colorscale: 'RdYlBu',
        showscale: true,
        ncontours: 20,
        contours: {
          coloring: 'heatmap'
        }
      }];
    }
  }, [meshData, viewMode, showWireframe]);

  const layout: any = useMemo(() => {
    if (viewMode === 'contour2d') {
      return {
        title: {
          text: '平面等高线',
          font: { size: 16 }
        },
        xaxis: { title: 'x₁', range: [-2, 2] },
        yaxis: { title: 'x₂', range: [-2, 2] },
        width: 600,
        height: 550,
        margin: { l: 60, r: 20, t: 40, b: 60 }
      };
    } else {
      return {
        title: {
          text: viewMode === 'wireframe' ? '三维曲面' : '三维等高线',
          font: { size: 16 }
        },
        scene: {
          xaxis: { title: 'x₁', range: [-2, 2] },
          yaxis: { title: 'x₂', range: [-2, 2] },
          zaxis: { title: 'f(x₁,x₂)' },
          camera: {
            eye: { x: 1.5, y: -1.5, z: 1.2 }
          },
          aspectmode: 'cube'
        },
        width: 600,
        height: 600,
        margin: { l: 0, r: 0, t: 40, b: 0 }
      };
    }
  }, [viewMode]);

  const config = {
    displayModeBar: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['lasso2d', 'select2d']
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🏔️ 二元一次函数可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          探索二元一次函数 f(x₁,x₂) = ax₁ + bx₂ + c，在三维空间中形成一个平面。
          调整系数观察平面的倾斜和位置变化。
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
              step="0.1"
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
              step="0.1"
              value={coefX2}
              onChange={(e) => setCoefX2(Number(e.target.value))}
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
              step="0.1"
              value={intercept}
              onChange={(e) => setIntercept(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              网格分辨率: {resolution}×{resolution}
            </label>
            <input
              type="range"
              min="11"
              max="31"
              step="5"
              value={resolution}
              onChange={(e) => setResolution(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
            <h4 className="text-sm font-semibold text-indigo-900 mb-2">函数方程</h4>
            <div className="text-base font-mono text-indigo-800">
              {equation}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              可视化模式
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setViewMode('wireframe')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'wireframe'
                    ? 'bg-indigo-500 text-white shadow-md'
                    : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                }`}
              >
                🌐 曲面
              </button>
              <button
                onClick={() => setViewMode('contour3d')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'contour3d'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                📊 3D等高
              </button>
              <button
                onClick={() => setViewMode('contour2d')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  viewMode === 'contour2d'
                    ? 'bg-pink-500 text-white shadow-md'
                    : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                }`}
              >
                🗺️ 2D等高
              </button>
            </div>
          </div>

          {viewMode !== 'contour2d' && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showWireframe}
                onChange={(e) => setShowWireframe(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <span className="text-sm text-slate-700">
                {viewMode === 'wireframe' ? '显示网格等高线' : '显示背景曲面'}
              </span>
            </label>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => { setCoefX1(1); setCoefX2(1); setIntercept(0); }}
              className="flex-1 px-3 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition"
            >
              x₁+x₂
            </button>
            <button
              onClick={() => { setCoefX1(2); setCoefX2(-1); setIntercept(0); }}
              className="flex-1 px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm font-medium transition"
            >
              2x₁-x₂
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
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="font-semibold text-indigo-900 mb-2">🌐 三维曲面</h4>
          <p className="text-sm text-indigo-800">
            二元线性函数在三维空间中是一个平面。
            系数控制平面的倾斜方向和角度。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-fuchsia-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">📊 等高线</h4>
          <p className="text-sm text-purple-800">
            等高线连接函数值相等的点。
            线性函数的等高线是平行直线。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-fuchsia-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-fuchsia-900 mb-2">🔄 交互旋转</h4>
          <p className="text-sm text-fuchsia-800">
            拖拽3D图形可旋转视角，
            滚轮缩放，更好地理解平面的空间形态。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          将x₁系数设为0，观察平面如何退化为垂直于x₂轴的斜面。
          调整截距可以上下平移平面，但不改变倾斜方向。
          在2D等高线模式下，平行线间距表示函数值变化的梯度大小。
          尝试让两个系数符号相反，观察平面的"马鞍"倾向。
        </p>
      </div>
    </div>
  );
}
