'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function EllipsoidTransform() {
  const [rotationX, setRotationX] = useState(0);
  const [rotationY, setRotationY] = useState(0);
  const [rotationZ, setRotationZ] = useState(30);
  const [showProjections, setShowProjections] = useState(true);
  const [showAxes, setShowAxes] = useState(true);

  const ellipsoidData = useMemo(() => {
    const resolution = 30;
    const u = Array.from({ length: resolution }, (_, i) => (i / (resolution - 1)) * Math.PI);
    const v = Array.from({ length: resolution }, (_, i) => (i / (resolution - 1)) * 2 * Math.PI);
    
    // 椭球参数（协方差矩阵的特征值）
    const a = 2.5, b = 1.5, c = 1;
    
    const x: number[][] = [];
    const y: number[][] = [];
    const z: number[][] = [];
    
    // 旋转矩阵
    const rx = rotationX * Math.PI / 180;
    const ry = rotationY * Math.PI / 180;
    const rz = rotationZ * Math.PI / 180;
    
    const cos_rx = Math.cos(rx), sin_rx = Math.sin(rx);
    const cos_ry = Math.cos(ry), sin_ry = Math.sin(ry);
    const cos_rz = Math.cos(rz), sin_rz = Math.sin(rz);
    
    u.forEach((ui, i) => {
      x[i] = [];
      y[i] = [];
      z[i] = [];
      v.forEach((vj, j) => {
        // 原始椭球坐标
        const x0 = a * Math.sin(ui) * Math.cos(vj);
        const y0 = b * Math.sin(ui) * Math.sin(vj);
        const z0 = c * Math.cos(ui);
        
        // 应用旋转变换 (Z-Y-X欧拉角)
        // 绕Z轴旋转
        let x1 = x0 * cos_rz - y0 * sin_rz;
        let y1 = x0 * sin_rz + y0 * cos_rz;
        let z1 = z0;
        
        // 绕Y轴旋转
        let x2 = x1 * cos_ry + z1 * sin_ry;
        let y2 = y1;
        let z2 = -x1 * sin_ry + z1 * cos_ry;
        
        // 绕X轴旋转
        let x3 = x2;
        let y3 = y2 * cos_rx - z2 * sin_rx;
        let z3 = y2 * sin_rx + z2 * cos_rx;
        
        x[i][j] = x3;
        y[i][j] = y3;
        z[i][j] = z3;
      });
    });
    
    return { x, y, z };
  }, [rotationX, rotationY, rotationZ]);

  const plotData: any[] = [
    {
      type: 'surface',
      x: ellipsoidData.x,
      y: ellipsoidData.y,
      z: ellipsoidData.z,
      colorscale: [
        [0, 'rgb(100, 150, 255)'],
        [0.5, 'rgb(200, 200, 255)'],
        [1, 'rgb(255, 220, 220)']
      ],
      showscale: false,
      opacity: 0.7,
      contours: {
        x: { show: true, color: 'rgba(255,255,255,0.3)', width: 1 },
        y: { show: true, color: 'rgba(255,255,255,0.3)', width: 1 },
        z: { show: true, color: 'rgba(255,255,255,0.3)', width: 1 }
      }
    }
  ];

  // 添加坐标轴
  if (showAxes) {
    const axisLength = 4;
    // X轴（红色）
    plotData.push({
      type: 'scatter3d',
      mode: 'lines',
      x: [-axisLength, axisLength],
      y: [0, 0],
      z: [0, 0],
      line: { color: 'red', width: 4 },
      showlegend: false,
      hoverinfo: 'skip'
    });
    // Y轴（绿色）
    plotData.push({
      type: 'scatter3d',
      mode: 'lines',
      x: [0, 0],
      y: [-axisLength, axisLength],
      z: [0, 0],
      line: { color: 'green', width: 4 },
      showlegend: false,
      hoverinfo: 'skip'
    });
    // Z轴（蓝色）
    plotData.push({
      type: 'scatter3d',
      mode: 'lines',
      x: [0, 0],
      y: [0, 0],
      z: [-axisLength, axisLength],
      line: { color: 'blue', width: 4 },
      showlegend: false,
      hoverinfo: 'skip'
    });
  }

  // 添加投影
  if (showProjections) {
    const projOpacity = 0.15;
    // XY平面投影 (z=0)
    const xyProj = ellipsoidData.x.map((row, i) => 
      row.map((_, j) => 0)
    );
    plotData.push({
      type: 'surface',
      x: ellipsoidData.x,
      y: ellipsoidData.y,
      z: xyProj,
      colorscale: [[0, 'rgba(200,200,200,0.3)'], [1, 'rgba(200,200,200,0.3)']],
      showscale: false,
      opacity: projOpacity,
      hoverinfo: 'skip'
    });
    
    // XZ平面投影 (y=0)
    const xzProj = ellipsoidData.x.map((row, i) => 
      row.map((_, j) => 0)
    );
    plotData.push({
      type: 'surface',
      x: ellipsoidData.x,
      y: xzProj,
      z: ellipsoidData.z,
      colorscale: [[0, 'rgba(200,200,200,0.3)'], [1, 'rgba(200,200,200,0.3)']],
      showscale: false,
      opacity: projOpacity,
      hoverinfo: 'skip'
    });
    
    // YZ平面投影 (x=0)
    const yzProj = ellipsoidData.y.map((row, i) => 
      row.map((_, j) => 0)
    );
    plotData.push({
      type: 'surface',
      x: yzProj,
      y: ellipsoidData.y,
      z: ellipsoidData.z,
      colorscale: [[0, 'rgba(200,200,200,0.3)'], [1, 'rgba(200,200,200,0.3)']],
      showscale: false,
      opacity: projOpacity,
      hoverinfo: 'skip'
    });
  }

  const layout = {
    title: {
      text: `旋转椭球及其投影 - 协方差矩阵几何表示`,
      font: { size: 16, family: 'Arial, sans-serif' }
    },
    scene: {
      xaxis: { 
        title: 'X轴',
        range: [-4, 4],
        gridcolor: '#E8E8E8',
        showbackground: true,
        backgroundcolor: 'rgba(250, 250, 250, 0.8)'
      },
      yaxis: { 
        title: 'Y轴',
        range: [-4, 4],
        gridcolor: '#E8E8E8',
        showbackground: true,
        backgroundcolor: 'rgba(250, 250, 250, 0.8)'
      },
      zaxis: { 
        title: 'Z轴',
        range: [-4, 4],
        gridcolor: '#E8E8E8',
        showbackground: true,
        backgroundcolor: 'rgba(250, 250, 250, 0.8)'
      },
      aspectmode: 'cube',
      camera: {
        eye: { x: 1.8, y: 1.8, z: 1.3 }
      }
    },
    paper_bgcolor: 'white',
    plot_bgcolor: 'white',
    margin: { l: 0, r: 0, t: 40, b: 0 },
    width: 700,
    height: 650
  };

  const config = {
    displayModeBar: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['lasso2d', 'select2d']
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🔄 旋转椭球变换可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          椭球是多元正态分布协方差矩阵的几何表示。通过旋转变换，观察椭球在不同平面的投影。
          这在统计学中用于可视化马氏距离和数据分布的主方向。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              绕X轴旋转: {rotationX}°
            </label>
            <input
              type="range"
              min="-180"
              max="180"
              step="5"
              value={rotationX}
              onChange={(e) => setRotationX(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              绕Y轴旋转: {rotationY}°
            </label>
            <input
              type="range"
              min="-180"
              max="180"
              step="5"
              value={rotationY}
              onChange={(e) => setRotationY(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              绕Z轴旋转: {rotationZ}°
            </label>
            <input
              type="range"
              min="-180"
              max="180"
              step="5"
              value={rotationZ}
              onChange={(e) => setRotationZ(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              显示选项
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showProjections}
                  onChange={(e) => setShowProjections(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-slate-700">显示三个平面投影</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAxes}
                  onChange={(e) => setShowAxes(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-slate-700">显示坐标轴</span>
              </label>
            </div>
          </div>

          <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-900 mb-1">椭球参数</h4>
            <div className="text-xs text-blue-800 space-y-1">
              <div>• 半轴长度: a=2.5, b=1.5, c=1</div>
              <div>• 欧拉角: (Rx={rotationX}°, Ry={rotationY}°, Rz={rotationZ}°)</div>
              <div>• 表示3×3协方差矩阵</div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setRotationX(0);
                setRotationY(0);
                setRotationZ(0);
              }}
              className="flex-1 px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium transition"
            >
              重置
            </button>
            <button
              onClick={() => {
                setRotationX(45);
                setRotationY(30);
                setRotationZ(60);
              }}
              className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition"
            >
              示例姿态
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <Plot
          data={plotData}
          layout={layout as any}
          config={config}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">📊 协方差矩阵</h4>
          <p className="text-sm text-purple-800">
            椭球的形状和方向由协方差矩阵决定。
            半轴长度对应特征值，方向对应特征向量。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📏 马氏距离</h4>
          <p className="text-sm text-blue-800">
            椭球表面的点到中心的马氏距离相等，
            常用于异常检测和数据分析。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">🎯 主成分分析</h4>
          <p className="text-sm text-green-800">
            椭球的主轴对应数据的主成分方向，
            揭示数据的内在结构和相关性。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          调整旋转角度观察椭球姿态变化。投影显示椭球在三个坐标平面上的"影子"，
          帮助理解三维形状的二维表示。红/绿/蓝轴分别代表X/Y/Z方向。
          这个可视化对应《矩阵力量》中的协方差矩阵几何解释。
        </p>
      </div>
    </div>
  );
}
