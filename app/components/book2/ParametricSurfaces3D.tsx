'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

type SurfaceType = 'upper-hemisphere' | 'lower-hemisphere' | 'left-hemisphere' | 'right-hemisphere' | 
  'cylinder' | 'cone-up' | 'cone-down' | 'double-cone' | 'ellipsoid' | 'torus';

export default function ParametricSurfaces3D() {
  const [surfaceType, setSurfaceType] = useState<SurfaceType>('upper-hemisphere');

  const plotData = useMemo(() => {
    const intervals = 30;

    if (surfaceType === 'upper-hemisphere') {
      const theta = Array.from({ length: intervals + 1 }, (_, i) => (i / intervals) * Math.PI / 2);
      const phi = Array.from({ length: 2 * intervals + 1 }, (_, i) => (i / (2 * intervals)) * 2 * Math.PI);
      const r = 1;

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      theta.forEach((t, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        phi.forEach(p => {
          x[i].push(r * Math.sin(t) * Math.cos(p));
          y[i].push(r * Math.sin(t) * Math.sin(p));
          z[i].push(r * Math.cos(t));
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Viridis', showscale: false }];
    } else if (surfaceType === 'lower-hemisphere') {
      const theta = Array.from({ length: intervals + 1 }, (_, i) => Math.PI / 2 + (i / intervals) * Math.PI / 2);
      const phi = Array.from({ length: 2 * intervals + 1 }, (_, i) => (i / (2 * intervals)) * 2 * Math.PI);
      const r = 1;

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      theta.forEach((t, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        phi.forEach(p => {
          x[i].push(r * Math.sin(t) * Math.cos(p));
          y[i].push(r * Math.sin(t) * Math.sin(p));
          z[i].push(r * Math.cos(t));
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Plasma', showscale: false }];
    } else if (surfaceType === 'left-hemisphere') {
      const theta = Array.from({ length: intervals + 1 }, (_, i) => (i / intervals) * Math.PI);
      const phi = Array.from({ length: intervals + 1 }, (_, i) => (i / intervals) * Math.PI);
      const r = 1;

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      theta.forEach((t, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        phi.forEach(p => {
          x[i].push(r * Math.sin(t) * Math.cos(p));
          y[i].push(r * Math.sin(t) * Math.sin(p));
          z[i].push(r * Math.cos(t));
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Cividis', showscale: false }];
    } else if (surfaceType === 'right-hemisphere') {
      const theta = Array.from({ length: intervals + 1 }, (_, i) => (i / intervals) * Math.PI);
      const phi = Array.from({ length: intervals + 1 }, (_, i) => Math.PI + (i / intervals) * Math.PI);
      const r = 1;

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      theta.forEach((t, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        phi.forEach(p => {
          x[i].push(r * Math.sin(t) * Math.cos(p));
          y[i].push(r * Math.sin(t) * Math.sin(p));
          z[i].push(r * Math.cos(t));
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Inferno', showscale: false }];
    } else if (surfaceType === 'cylinder') {
      const phi = Array.from({ length: 2 * intervals + 1 }, (_, i) => (i / (2 * intervals)) * 2 * Math.PI);
      const zVals = Array.from({ length: intervals + 1 }, (_, i) => -1 + (i / intervals) * 2);
      const r = 1;

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      zVals.forEach((zv, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        phi.forEach(p => {
          x[i].push(r * Math.cos(p));
          y[i].push(r * Math.sin(p));
          z[i].push(zv);
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Blues', showscale: false }];
    } else if (surfaceType === 'cone-up') {
      const phi = Array.from({ length: 2 * intervals + 1 }, (_, i) => (i / (2 * intervals)) * 2 * Math.PI);
      const rVals = Array.from({ length: intervals + 1 }, (_, i) => i / intervals);

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      rVals.forEach((rv, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        phi.forEach(p => {
          x[i].push(rv * Math.cos(p));
          y[i].push(rv * Math.sin(p));
          z[i].push(rv);
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Greens', showscale: false }];
    } else if (surfaceType === 'cone-down') {
      const phi = Array.from({ length: 2 * intervals + 1 }, (_, i) => (i / (2 * intervals)) * 2 * Math.PI);
      const rVals = Array.from({ length: intervals + 1 }, (_, i) => -1 + i / intervals);

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      rVals.forEach((rv, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        phi.forEach(p => {
          x[i].push(rv * Math.cos(p));
          y[i].push(rv * Math.sin(p));
          z[i].push(rv);
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Oranges', showscale: false }];
    } else if (surfaceType === 'double-cone') {
      const phi = Array.from({ length: 2 * intervals + 1 }, (_, i) => (i / (2 * intervals)) * 2 * Math.PI);
      const rVals = Array.from({ length: intervals + 1 }, (_, i) => -1 + (i / intervals) * 2);

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      rVals.forEach((rv, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        phi.forEach(p => {
          x[i].push(rv * Math.cos(p));
          y[i].push(rv * Math.sin(p));
          z[i].push(rv);
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Reds', showscale: false }];
    } else if (surfaceType === 'ellipsoid') {
      const u = Array.from({ length: intervals + 1 }, (_, i) => (i / intervals) * Math.PI);
      const v = Array.from({ length: 2 * intervals + 1 }, (_, i) => (i / (2 * intervals)) * 2 * Math.PI);

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      u.forEach((ui, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        v.forEach(vi => {
          x[i].push(Math.sin(ui) * Math.sin(vi));
          y[i].push(Math.sin(ui) * Math.cos(vi));
          z[i].push(2 * Math.cos(ui));
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Purples', showscale: false }];
    } else if (surfaceType === 'torus') {
      const u = Array.from({ length: intervals + 1 }, (_, i) => (i / intervals) * 2 * Math.PI);
      const v = Array.from({ length: 2 * intervals + 1 }, (_, i) => (i / (2 * intervals)) * 2 * Math.PI);
      const R = 2;
      const r = 0.5;

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];

      u.forEach((ui, i) => {
        x[i] = [];
        y[i] = [];
        z[i] = [];
        v.forEach(vi => {
          x[i].push((R + r * Math.cos(ui)) * Math.cos(vi));
          y[i].push((R + r * Math.cos(ui)) * Math.sin(vi));
          z[i].push(r * Math.sin(ui));
        });
      });

      return [{ type: 'surface', x, y, z, colorscale: 'Rainbow', showscale: false }];
    }

    return [];
  }, [surfaceType]);

  const surfaceInfo = useMemo(() => {
    const info: { [key in SurfaceType]: { name: string; description: string } } = {
      'upper-hemisphere': { name: '上半球面', description: 'θ ∈ [0, π/2]，球坐标的上半部分' },
      'lower-hemisphere': { name: '下半球面', description: 'θ ∈ [π/2, π]，球坐标的下半部分' },
      'left-hemisphere': { name: '左半球面', description: 'φ ∈ [0, π]，x≥0的半球' },
      'right-hemisphere': { name: '右半球面', description: 'φ ∈ [π, 2π]，x≤0的半球' },
      'cylinder': { name: '圆柱面', description: 'x² + y² = r²，沿z轴延伸' },
      'cone-up': { name: '圆锥（上）', description: 'z = √(x² + y²)，开口向上' },
      'cone-down': { name: '圆锥（下）', description: 'z = -√(x² + y²)，开口向下' },
      'double-cone': { name: '对顶圆锥', description: 'z² = x² + y²，上下对称' },
      'ellipsoid': { name: '椭球面', description: 'x²/a² + y²/b² + z²/c² = 1' },
      'torus': { name: '环面（救生圈）', description: '圆环形状，拓扑亏格为1' }
    };
    return info[surfaceType];
  }, [surfaceType]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎲 参数曲面3D可视化</h3>
        <p className="text-slate-600 text-sm">
          通过参数方程定义的三维曲面，使用球坐标和柱坐标构造
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">曲面类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setSurfaceType('upper-hemisphere')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'upper-hemisphere' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                上半球
              </button>
              <button onClick={() => setSurfaceType('lower-hemisphere')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'lower-hemisphere' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                下半球
              </button>
              <button onClick={() => setSurfaceType('left-hemisphere')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'left-hemisphere' ? 'bg-cyan-500 text-white' : 'bg-cyan-100 text-cyan-700'}`}>
                左半球
              </button>
              <button onClick={() => setSurfaceType('right-hemisphere')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'right-hemisphere' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                右半球
              </button>
              <button onClick={() => setSurfaceType('cylinder')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'cylinder' ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-700'}`}>
                圆柱
              </button>
              <button onClick={() => setSurfaceType('cone-up')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'cone-up' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>
                圆锥↑
              </button>
              <button onClick={() => setSurfaceType('cone-down')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'cone-down' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>
                圆锥↓
              </button>
              <button onClick={() => setSurfaceType('double-cone')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'double-cone' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>
                对顶锥
              </button>
              <button onClick={() => setSurfaceType('ellipsoid')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'ellipsoid' ? 'bg-violet-500 text-white' : 'bg-violet-100 text-violet-700'}`}>
                椭球
              </button>
              <button onClick={() => setSurfaceType('torus')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'torus' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'}`}>
                环面
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-indigo-900 mb-2">{surfaceInfo.name}</h4>
          <p className="text-xs text-indigo-700 mb-3">{surfaceInfo.description}</p>
          <div className="p-2 bg-white rounded text-xs text-indigo-800">
            <p className="font-semibold mb-1">球坐标系:</p>
            <p>x = r sin θ cos φ</p>
            <p>y = r sin θ sin φ</p>
            <p>z = r cos θ</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <Plot 
          data={plotData as any} 
          layout={{
            width: 600,
            height: 600,
            scene: {
              camera: { eye: { x: 1.5, y: -1.5, z: 1.2 } },
              xaxis: { range: [-2, 2], showgrid: true },
              yaxis: { range: [-2, 2], showgrid: true },
              zaxis: { range: [-2, 2], showgrid: true }
            },
            margin: { l: 0, r: 0, t: 0, b: 0 }
          }} 
          config={{ displayModeBar: true, displaylogo: false }}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🌐 球坐标</h4>
          <p className="text-sm text-blue-800">
            θ (theta): 从z轴的角度 [0, π]<br/>
            φ (phi): 绕z轴的角度 [0, 2π]<br/>
            通过限制参数范围得到半球
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🎯 参数曲面</h4>
          <p className="text-sm text-purple-800">
            r(u,v) = (x(u,v), y(u,v), z(u,v))<br/>
            改变参数范围或映射关系<br/>
            生成不同的几何体
          </p>
        </div>
      </div>
    </div>
  );
}
