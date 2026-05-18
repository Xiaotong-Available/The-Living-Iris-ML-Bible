'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Plot from 'react-plotly.js';

export default function BivariateFunction3D() {
  const [viewMode, setViewMode] = useState<'surface' | 'wireframe' | 'contour'>('surface');
  const [resolution, setResolution] = useState(30);
  const [showColorbar, setShowColorbar] = useState(true);

  // 生成网格数据
  const { x, y, z } = useMemo(() => {
    const xArray = [];
    const yArray = [];
    const zArray = [];

    for (let i = 0; i < resolution; i++) {
      const row = [];
      for (let j = 0; j < resolution; j++) {
        const x1 = -3 + (6 * i) / (resolution - 1);
        const x2 = -3 + (6 * j) / (resolution - 1);
        const fValue = x1 * Math.exp(-x1 * x1 - x2 * x2);
        
        if (i === 0) yArray.push(x2);
        if (j === 0) xArray.push(x1);
        
        row.push(fValue);
      }
      zArray.push(row);
    }

    return { x: xArray, y: yArray, z: zArray };
  }, [resolution]);

  const getPlotData = () => {
    if (viewMode === 'surface') {
      return [{
        type: 'surface',
        x, y, z,
        colorscale: 'RdYlBu',
        reversescale: true,
        showscale: showColorbar,
        contours: {
          z: {
            show: true,
            usecolormap: true,
            highlightcolor: "#42f462",
            project: { z: true }
          }
        }
      }];
    } else if (viewMode === 'wireframe') {
      return [{
        type: 'surface',
        x, y, z,
        colorscale: 'RdYlBu',
        reversescale: true,
        showscale: showColorbar,
        hidesurface: false,
        surfacecolor: z.map(row => row.map(() => 0.5)),
        opacity: 0.7
      }];
    } else {
      return [{
        type: 'contour',
        x: x,
        y: y,
        z: z,
        colorscale: 'RdYlBu',
        reversescale: true,
        showscale: showColorbar,
        contours: {
          coloring: 'heatmap'
        }
      }];
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Controls */}
      <div className="mb-6 space-y-4">
        {/* View Mode */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">
            可视化模式
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setViewMode('surface')}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                viewMode === 'surface'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              🎨 三维曲面
            </button>
            <button
              onClick={() => setViewMode('wireframe')}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                viewMode === 'wireframe'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              📐 网格线框
            </button>
            <button
              onClick={() => setViewMode('contour')}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                viewMode === 'contour'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              🗺️ 平面等高线
            </button>
            <button
              onClick={() => setShowColorbar(!showColorbar)}
              className="px-4 py-2 rounded-lg text-sm bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              {showColorbar ? '隐藏' : '显示'}色标
            </button>
          </div>
        </div>

        {/* Resolution */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            网格分辨率: {resolution} × {resolution}
          </label>
          <input
            type="range"
            min="15"
            max="50"
            step="5"
            value={resolution}
            onChange={(e) => setResolution(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>低分辨率(快)</span>
            <span>高分辨率(慢)</span>
          </div>
        </div>
      </div>

      {/* 3D Plot */}
      <motion.div
        key={`${viewMode}-${resolution}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6"
      >
        <Plot
          data={getPlotData() as any}
          layout={{
            autosize: true,
            height: 500,
            scene: viewMode !== 'contour' ? {
              xaxis: { title: 'x₁' },
              yaxis: { title: 'x₂' },
              zaxis: { title: 'f(x₁, x₂)' },
              camera: {
                eye: { x: 1.5, y: 1.5, z: 1.3 }
              }
            } : undefined,
            xaxis: viewMode === 'contour' ? { title: 'x₁' } : undefined,
            yaxis: viewMode === 'contour' ? { title: 'x₂' } : undefined,
            margin: { l: 0, r: 0, t: 0, b: 0 },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
          }}
          config={{
            displayModeBar: true,
            displaylogo: false,
            modeBarButtonsToRemove: ['toImage']
          }}
          style={{ width: '100%', height: '500px' }}
        />
      </motion.div>

      {/* Function Info */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-slate-900 mb-2">📐 函数表达式</div>
          <div className="font-mono text-sm text-slate-700">
            f(x₁, x₂) = x₁ · exp(-x₁² - x₂²)
          </div>
          <div className="text-xs text-slate-600 mt-2">
            定义域: x₁, x₂ ∈ [-3, 3]
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-slate-900 mb-2">🎯 函数特点</div>
          <ul className="text-xs text-slate-700 space-y-1">
            <li>• 关于x₂轴对称</li>
            <li>• 在x₁ ≈ ±0.707处有极值</li>
            <li>• 原点处f(0,0) = 0</li>
          </ul>
        </div>
      </div>

      {/* Code Display */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="text-sm font-semibold text-slate-900 mb-3">💻 Python代码</div>
        <pre className="text-xs text-slate-700 overflow-x-auto">
          <code>{`import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

# 生成网格
x1 = np.linspace(-3, 3, ${resolution})
x2 = np.linspace(-3, 3, ${resolution})
xx1, xx2 = np.meshgrid(x1, x2)

# 计算函数值
ff = xx1 * np.exp(-xx1**2 - xx2**2)

# 绘制3D曲面
fig = plt.figure()
ax = fig.add_subplot(projection='3d')
ax.plot_surface(xx1, xx2, ff, cmap='RdYlBu_r')
plt.show()`}</code>
        </pre>
      </div>

      {/* Educational Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-purple-400 text-xl">💡</span>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900 mb-2">可视化技巧</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• <strong>三维曲面：</strong>直观展示函数的整体形状和起伏</p>
              <p>• <strong>网格线框：</strong>清晰显示网格结构，便于理解meshgrid的作用</p>
              <p>• <strong>等高线图：</strong>将三维信息投影到二维平面，方便分析函数值分布</p>
              <p>• <strong>交互操作：</strong>可以拖拽旋转3D图形，从不同角度观察函数</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
