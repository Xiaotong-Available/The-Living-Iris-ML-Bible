'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

type VoxelPattern = 'cube' | 'sphere' | 'pyramid' | 'hollow' | 'rgb';

export default function VoxelVisualizer() {
  const [pattern, setPattern] = useState<VoxelPattern>('cube');
  const [gridSize, setGridSize] = useState(8);
  const [opacity, setOpacity] = useState(0.8);

  const voxelData = useMemo(() => {
    const size = gridSize;
    const center = size / 2;
    
    const x: number[] = [];
    const y: number[] = [];
    const z: number[] = [];
    const colors: string[] = [];
    
    if (pattern === 'cube') {
      // 实心立方体
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          for (let k = 0; k < size; k++) {
            x.push(i);
            y.push(j);
            z.push(k);
            const dist = Math.sqrt((i-center)**2 + (j-center)**2 + (k-center)**2);
            colors.push(`hsl(${(dist / size) * 360}, 70%, 50%)`);
          }
        }
      }
    } else if (pattern === 'sphere') {
      // 球体
      const radius = size / 2 - 0.5;
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          for (let k = 0; k < size; k++) {
            const dist = Math.sqrt((i-center)**2 + (j-center)**2 + (k-center)**2);
            if (dist <= radius) {
              x.push(i);
              y.push(j);
              z.push(k);
              colors.push(`hsl(${(dist / radius) * 240}, 70%, 50%)`);
            }
          }
        }
      }
    } else if (pattern === 'pyramid') {
      // 金字塔
      for (let k = 0; k < size; k++) {
        const level = size - k - 1;
        for (let i = k; i < size - k; i++) {
          for (let j = k; j < size - k; j++) {
            x.push(i);
            y.push(j);
            z.push(k);
            colors.push(`hsl(${(k / size) * 280}, 70%, 50%)`);
          }
        }
      }
    } else if (pattern === 'hollow') {
      // 空心立方体
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          for (let k = 0; k < size; k++) {
            if (i === 0 || i === size-1 || j === 0 || j === size-1 || k === 0 || k === size-1) {
              x.push(i);
              y.push(j);
              z.push(k);
              const hue = (i + j + k) / (3 * size) * 360;
              colors.push(`hsl(${hue}, 70%, 50%)`);
            }
          }
        }
      }
    } else if (pattern === 'rgb') {
      // RGB色彩空间
      const step = Math.max(1, Math.floor(255 / (size - 1)));
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          for (let k = 0; k < size; k++) {
            x.push(i);
            y.push(j);
            z.push(k);
            const r = Math.floor((i / (size - 1)) * 255);
            const g = Math.floor((j / (size - 1)) * 255);
            const b = Math.floor((k / (size - 1)) * 255);
            colors.push(`rgb(${r}, ${g}, ${b})`);
          }
        }
      }
    }
    
    return { x, y, z, colors };
  }, [pattern, gridSize]);

  const plotData = [{
    type: 'scatter3d',
    mode: 'markers',
    x: voxelData.x,
    y: voxelData.y,
    z: voxelData.z,
    marker: {
      size: pattern === 'rgb' ? 8 : 10,
      color: voxelData.colors,
      opacity: opacity,
      symbol: 'square',
      line: {
        width: 0.5,
        color: 'rgba(255, 255, 255, 0.3)'
      }
    },
    hovertemplate: '<b>位置</b><br>' +
                   'x: %{x}<br>' +
                   'y: %{y}<br>' +
                   'z: %{z}<br>' +
                   '<extra></extra>'
  }];

  const layout = {
    title: {
      text: `${pattern === 'cube' ? '实心立方体' : pattern === 'sphere' ? '球体' : pattern === 'pyramid' ? '金字塔' : pattern === 'hollow' ? '空心立方体' : 'RGB色彩空间'} - Voxel可视化`,
      font: { size: 16, family: 'Arial, sans-serif' }
    },
    scene: {
      xaxis: { 
        title: pattern === 'rgb' ? 'R (红)' : 'X',
        gridcolor: '#E8E8E8',
        showbackground: true,
        backgroundcolor: 'rgba(248, 248, 248, 0.5)'
      },
      yaxis: { 
        title: pattern === 'rgb' ? 'G (绿)' : 'Y',
        gridcolor: '#E8E8E8',
        showbackground: true,
        backgroundcolor: 'rgba(248, 248, 248, 0.5)'
      },
      zaxis: { 
        title: pattern === 'rgb' ? 'B (蓝)' : 'Z',
        gridcolor: '#E8E8E8',
        showbackground: true,
        backgroundcolor: 'rgba(248, 248, 248, 0.5)'
      },
      aspectmode: 'cube',
      camera: {
        eye: { x: 1.5, y: 1.5, z: 1.3 }
      }
    },
    paper_bgcolor: 'white',
    plot_bgcolor: 'white',
    margin: { l: 0, r: 0, t: 40, b: 0 },
    width: 700,
    height: 600
  };

  const config = {
    displayModeBar: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['lasso2d', 'select2d']
  };

  const getPatternInfo = () => {
    switch(pattern) {
      case 'cube':
        return {
          description: '实心立方体由所有体素填充，颜色根据到中心的距离变化',
          voxels: gridSize ** 3,
          application: '基础三维数据结构演示'
        };
      case 'sphere':
        return {
          description: '球体通过体素逼近，只保留距离中心小于半径的体素',
          voxels: voxelData.x.length,
          application: '圆形物体的离散化表示'
        };
      case 'pyramid':
        return {
          description: '金字塔从底部向上每层递减，展示层级结构',
          voxels: voxelData.x.length,
          application: '分层数据可视化'
        };
      case 'hollow':
        return {
          description: '空心立方体只显示表面体素，内部为空',
          voxels: voxelData.x.length,
          application: '表面可视化、减少数据量'
        };
      case 'rgb':
        return {
          description: 'RGB色彩空间：每个体素的位置对应一个颜色(R,G,B)',
          voxels: gridSize ** 3,
          application: '色彩空间可视化、色彩理论教学'
        };
    }
  };

  const info = getPatternInfo();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📦 Voxel体素可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          Voxel（体素）是三维空间的"像素"，用小方块表示三维数据。
          适合离散数据、医学影像、分子模型等可视化。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            体素模式
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'cube' as const, label: '实心立方体', icon: '🟦' },
              { key: 'sphere' as const, label: '球体', icon: '⚪' },
              { key: 'pyramid' as const, label: '金字塔', icon: '🔺' },
              { key: 'hollow' as const, label: '空心立方体', icon: '⬜' },
              { key: 'rgb' as const, label: 'RGB色彩', icon: '🎨' }
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setPattern(key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  pattern === key
                    ? 'bg-teal-500 text-white shadow-md'
                    : 'bg-teal-100 text-teal-700 hover:bg-teal-200'
                }`}
              >
                {icon} {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              网格大小: {gridSize}×{gridSize}×{gridSize}
            </label>
            <input
              type="range"
              min="5"
              max="12"
              step="1"
              value={gridSize}
              onChange={(e) => setGridSize(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-xs text-slate-500 mt-1">
              {gridSize < 7 ? '低' : gridSize < 10 ? '中' : '高'}分辨率 ({info.voxels} 个体素)
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              透明度: {opacity.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.3"
              max="1"
              step="0.1"
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div className="mb-6 p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg">
        <h4 className="text-sm font-semibold text-teal-900 mb-2">模式说明</h4>
        <div className="text-sm text-teal-800 mb-2">{info.description}</div>
        <div className="text-xs text-teal-700">
          <strong>应用场景：</strong>{info.application}
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <Plot
          data={plotData as any}
          layout={layout as any}
          config={config}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🏥 医学影像</h4>
          <p className="text-sm text-blue-800">
            CT、MRI扫描产生的三维数据可用voxel表示，
            每个体素对应组织密度或信号强度。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🎮 游戏设计</h4>
          <p className="text-sm text-purple-800">
            《我的世界》等体素游戏使用离散方块构建世界，
            简化物理计算和渲染。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">🎨 色彩理论</h4>
          <p className="text-sm text-green-800">
            RGB色彩空间可视化帮助理解颜色的三维本质，
            每个坐标对应一个颜色分量。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          RGB模式特别有趣 - 立方体的每个角对应一个基本颜色（黑、红、绿、蓝、青、品红、黄、白）。
          调整透明度可以看穿外层体素，观察内部结构。网格大小影响细节和性能。
        </p>
      </div>
    </div>
  );
}
