'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

type SurfaceType = 'sphere' | 'torus' | 'mobius' | 'ellipsoid';

export default function ParametricSurface3D() {
  const [surfaceType, setSurfaceType] = useState<SurfaceType>('sphere');
  const [resolution, setResolution] = useState(30);
  const [showWireframe, setShowWireframe] = useState(false);

  const surfaceData = useMemo(() => {
    const u = Array.from({ length: resolution }, (_, i) => (i / (resolution - 1)) * 2 * Math.PI);
    const v = Array.from({ length: resolution }, (_, i) => (i / (resolution - 1)) * 2 * Math.PI);
    
    let x: number[][] = [];
    let y: number[][] = [];
    let z: number[][] = [];
    let colors: number[][] = [];

    if (surfaceType === 'sphere') {
      // 球体参数方程: x = r*sin(u)*cos(v), y = r*sin(u)*sin(v), z = r*cos(u)
      u.forEach((ui, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        colors[i] = [];
        v.forEach((vj, j) => {
          const r = 2;
          x[i][j] = r * Math.sin(ui) * Math.cos(vj);
          y[i][j] = r * Math.sin(ui) * Math.sin(vj);
          z[i][j] = r * Math.cos(ui);
          colors[i][j] = Math.sqrt(x[i][j]**2 + y[i][j]**2 + z[i][j]**2);
        });
      });
    } else if (surfaceType === 'torus') {
      // 环面(甜甜圈)参数方程
      const R = 2; // 大半径
      const r = 0.8; // 小半径
      u.forEach((ui, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        colors[i] = [];
        v.forEach((vj, j) => {
          x[i][j] = (R + r * Math.cos(vj)) * Math.cos(ui);
          y[i][j] = (R + r * Math.cos(vj)) * Math.sin(ui);
          z[i][j] = r * Math.sin(vj);
          colors[i][j] = z[i][j];
        });
      });
    } else if (surfaceType === 'mobius') {
      // 莫比乌斯带参数方程
      const v_mobius = Array.from({ length: resolution }, (_, i) => ((i / (resolution - 1)) - 0.5) * 2);
      u.forEach((ui, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        colors[i] = [];
        v_mobius.forEach((vj, j) => {
          x[i][j] = (1 + vj * Math.cos(ui / 2)) * Math.cos(ui);
          y[i][j] = (1 + vj * Math.cos(ui / 2)) * Math.sin(ui);
          z[i][j] = vj * Math.sin(ui / 2);
          colors[i][j] = ui;
        });
      });
    } else if (surfaceType === 'ellipsoid') {
      // 椭球参数方程
      const a = 2.5, b = 1.5, c = 1;
      u.forEach((ui, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        colors[i] = [];
        v.forEach((vj, j) => {
          x[i][j] = a * Math.sin(ui) * Math.cos(vj);
          y[i][j] = b * Math.sin(ui) * Math.sin(vj);
          z[i][j] = c * Math.cos(ui);
          colors[i][j] = Math.atan2(y[i][j], x[i][j]);
        });
      });
    }

    return { x, y, z, colors };
  }, [surfaceType, resolution]);

  const plotData = [{
    type: 'surface',
    x: surfaceData.x,
    y: surfaceData.y,
    z: surfaceData.z,
    surfacecolor: surfaceData.colors,
    colorscale: surfaceType === 'mobius' ? 'Viridis' : 'RdYlBu',
    showscale: true,
    colorbar: {
      title: surfaceType === 'torus' ? 'z值' : surfaceType === 'mobius' ? '角度' : '距离',
      titleside: 'right'
    },
    contours: showWireframe ? {
      x: { show: true, color: 'white', width: 1 },
      y: { show: true, color: 'white', width: 1 },
      z: { show: true, color: 'white', width: 1 }
    } : undefined,
    opacity: 0.95
  }];

  const layout = {
    title: {
      text: `${surfaceType === 'sphere' ? '球体 (Sphere)' : surfaceType === 'torus' ? '环面/甜甜圈 (Torus)' : surfaceType === 'mobius' ? '莫比乌斯带 (Möbius Strip)' : '椭球 (Ellipsoid)'} - 参数方程`,
      font: { size: 16, family: 'Arial, sans-serif' }
    },
    scene: {
      xaxis: { title: 'X', gridcolor: '#E8E8E8', showbackground: true },
      yaxis: { title: 'Y', gridcolor: '#E8E8E8', showbackground: true },
      zaxis: { title: 'Z', gridcolor: '#E8E8E8', showbackground: true },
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

  const getSurfaceInfo = () => {
    switch(surfaceType) {
      case 'sphere':
        return {
          equation: 'x = r·sin(u)·cos(v), y = r·sin(u)·sin(v), z = r·cos(u)',
          description: '球体是三维空间中到一个固定点距离相等的所有点的集合',
          params: 'u ∈ [0, 2π], v ∈ [0, 2π], r = 2'
        };
      case 'torus':
        return {
          equation: 'x = (R+r·cos(v))·cos(u), y = (R+r·cos(v))·sin(u), z = r·sin(v)',
          description: '环面由圆绕不共面的轴旋转形成，形似甜甜圈',
          params: 'u ∈ [0, 2π], v ∈ [0, 2π], R = 2, r = 0.8'
        };
      case 'mobius':
        return {
          equation: 'x = (1+v·cos(u/2))·cos(u), y = (1+v·cos(u/2))·sin(u), z = v·sin(u/2)',
          description: '莫比乌斯带只有一个面和一个边界，是拓扑学中的经典例子',
          params: 'u ∈ [0, 2π], v ∈ [-1, 1]'
        };
      case 'ellipsoid':
        return {
          equation: 'x = a·sin(u)·cos(v), y = b·sin(u)·sin(v), z = c·cos(u)',
          description: '椭球是球体的推广，三个轴长度可以不同',
          params: 'u ∈ [0, 2π], v ∈ [0, 2π], a = 2.5, b = 1.5, c = 1'
        };
    }
  };

  const info = getSurfaceInfo();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌐 参数曲面可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          参数方程通过引入参数u和v来描述三维曲面，比直角坐标更灵活，适合描述复杂几何体。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            曲面类型
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'sphere' as const, label: '球体', icon: '⚪' },
              { key: 'torus' as const, label: '甜甜圈', icon: '🍩' },
              { key: 'mobius' as const, label: '莫比乌斯带', icon: '♾️' },
              { key: 'ellipsoid' as const, label: '椭球', icon: '🏉' }
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setSurfaceType(key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  surfaceType === key
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                {icon} {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            显示选项
          </label>
          <div className="space-y-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showWireframe}
                onChange={(e) => setShowWireframe(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-slate-700">显示线框</span>
            </label>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                分辨率: {resolution}
              </label>
              <input
                type="range"
                min="15"
                max="50"
                step="5"
                value={resolution}
                onChange={(e) => setResolution(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-500 mt-1">
                {resolution < 25 ? '低' : resolution < 40 ? '中' : '高'}分辨率
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">参数方程</h4>
        <div className="font-mono text-xs text-blue-800 mb-2 bg-white p-2 rounded">
          {info.equation}
        </div>
        <div className="text-sm text-blue-800 mb-1">{info.description}</div>
        <div className="text-xs text-blue-700">参数范围: {info.params}</div>
      </div>

      <div className="flex justify-center mb-4">
        <Plot
          data={plotData as any}
          layout={layout as any}
          config={config}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🎯 球坐标系统</h4>
          <p className="text-sm text-purple-800">
            球坐标(r, θ, φ)特别适合描述球对称的几何体。
            r是径向距离，θ是极角，φ是方位角。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">♾️ 拓扑学奇观</h4>
          <p className="text-sm text-green-800">
            莫比乌斯带只有一个面，如果沿着中线剪开，
            会得到一个更大的单面环，而不是两个分离的环。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          切换不同曲面类型，观察参数方程如何生成复杂几何体。
          开启线框可以看到网格结构。调整分辨率平衡视觉效果和性能。
          旋转视角观察三维结构的不同侧面。
        </p>
      </div>
    </div>
  );
}
