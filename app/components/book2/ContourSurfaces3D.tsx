'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

type SurfaceType = 'sphere' | 'ellipsoid' | 'hyperbolic_paraboloid' | 'hyperbolic_paraboloid_rotated' | 
  'circular_paraboloid_up' | 'circular_paraboloid_down' | 'hyperboloid_1_z' | 'hyperboloid_2_z' | 
  'cone_z' | 'cylinder_z' | 'torus' | 'heart';

export default function ContourSurfaces3D() {
  const [surfaceType, setSurfaceType] = useState<SurfaceType>('sphere');
  const [showXY, setShowXY] = useState(true);
  const [showXZ, setShowXZ] = useState(true);
  const [showYZ, setShowYZ] = useState(true);

  const plotData = useMemo(() => {
    const resolution = 50;
    const bbox = surfaceType.includes('hyperboloid') || surfaceType.includes('cone') ? 4 : 
                 surfaceType === 'torus' ? 3 : 2.5;
    
    const range = Array.from({ length: resolution }, (_, i) => -bbox + (2 * bbox * i) / (resolution - 1));
    
    const getSurfaceFunction = (x: number, y: number, z: number): number => {
      switch (surfaceType) {
        case 'sphere':
          return x*x + y*y + z*z - 1;
        case 'ellipsoid':
          return x*x + y*y/4 + z*z - 1;
        case 'hyperbolic_paraboloid':
          return x*x - y*y - z;
        case 'hyperbolic_paraboloid_rotated':
          return x*y - z;
        case 'circular_paraboloid_up':
          return x*x + y*y - 2 - z;
        case 'circular_paraboloid_down':
          return x*x + y*y - 2 + z;
        case 'hyperboloid_1_z':
          return x*x + y*y - z*z - 2;
        case 'hyperboloid_2_z':
          return x*x + y*y - z*z + 1;
        case 'cone_z':
          return x*x + y*y - z*z;
        case 'cylinder_z':
          return x*x + y*y - 1;
        case 'torus':
          return Math.pow(x*x + y*y + z*z + 2.5*2.5 - 0.8*0.8, 2) - 4*2.5*2.5*(x*x + z*z);
        case 'heart':
          return Math.pow(x*x + 9/4*y*y + z*z - 1, 3) - x*x*z*z*z - 9/80*y*y*z*z*z;
        default:
          return 0;
      }
    };

    const traces: any[] = [];
    const levelCount = 20;
    const levels = Array.from({ length: levelCount }, (_, i) => -bbox + (2 * bbox * i) / (levelCount - 1));

    if (showXY) {
      levels.forEach(z => {
        const xGrid: number[] = [];
        const yGrid: number[] = [];
        const valGrid: number[] = [];

        range.forEach(x => {
          range.forEach(y => {
            xGrid.push(x);
            yGrid.push(y);
            valGrid.push(getSurfaceFunction(x, y, z));
          });
        });

        traces.push({
          type: 'contour',
          x: range,
          y: range,
          z: valGrid,
          contours: {
            start: -0.1,
            end: 0.1,
            size: 0.2,
            coloring: 'none'
          },
          line: { color: '#0066FF', width: 0.5 },
          showscale: false,
          hoverinfo: 'skip',
          name: `XY z=${z.toFixed(1)}`
        });
      });
    }

    if (showXZ) {
      levels.forEach(y => {
        const xGrid: number[] = [];
        const zGrid: number[] = [];
        const valGrid: number[] = [];

        range.forEach(x => {
          range.forEach(z => {
            xGrid.push(x);
            zGrid.push(z);
            valGrid.push(getSurfaceFunction(x, y, z));
          });
        });

        traces.push({
          type: 'contour',
          x: range,
          y: range,
          z: valGrid,
          contours: {
            start: -0.1,
            end: 0.1,
            size: 0.2,
            coloring: 'none'
          },
          line: { color: '#88DD66', width: 0.5 },
          showscale: false,
          hoverinfo: 'skip',
          name: `XZ y=${y.toFixed(1)}`
        });
      });
    }

    if (showYZ) {
      levels.forEach(x => {
        const yGrid: number[] = [];
        const zGrid: number[] = [];
        const valGrid: number[] = [];

        range.forEach(y => {
          range.forEach(z => {
            yGrid.push(y);
            zGrid.push(z);
            valGrid.push(getSurfaceFunction(x, y, z));
          });
        });

        traces.push({
          type: 'contour',
          x: range,
          y: range,
          z: valGrid,
          contours: {
            start: -0.1,
            end: 0.1,
            size: 0.2,
            coloring: 'none'
          },
          line: { color: '#FF6600', width: 0.5 },
          showscale: false,
          hoverinfo: 'skip',
          name: `YZ x=${x.toFixed(1)}`
        });
      });
    }

    return traces;
  }, [surfaceType, showXY, showXZ, showYZ]);

  const surfaceInfo = useMemo(() => {
    const info: { [key in SurfaceType]: { name: string; equation: string; description: string } } = {
      sphere: {
        name: '单位球',
        equation: 'x² + y² + z² = 1',
        description: '最简单的二次曲面，所有点到原点距离为1'
      },
      ellipsoid: {
        name: '椭球',
        equation: 'x² + y²/4 + z² = 1',
        description: '沿不同方向拉伸的球体'
      },
      hyperbolic_paraboloid: {
        name: '双曲抛物面',
        equation: 'x² - y² = z',
        description: '马鞍面，一个方向凹一个方向凸'
      },
      hyperbolic_paraboloid_rotated: {
        name: '旋转双曲抛物面',
        equation: 'xy = z',
        description: '旋转45°的马鞍面'
      },
      circular_paraboloid_up: {
        name: '正圆抛物面（上）',
        equation: 'x² + y² = z + 2',
        description: '开口向上的碗形'
      },
      circular_paraboloid_down: {
        name: '正圆抛物面（下）',
        equation: 'x² + y² = 2 - z',
        description: '开口向下的碗形'
      },
      hyperboloid_1_z: {
        name: '单叶双曲面',
        equation: 'x² + y² - z² = 2',
        description: '冷却塔形状，中间收缩'
      },
      hyperboloid_2_z: {
        name: '双叶双曲面',
        equation: 'x² + y² - z² = -1',
        description: '上下两个分离的碗'
      },
      cone_z: {
        name: '圆锥面',
        equation: 'x² + y² = z²',
        description: '从原点发散的锥形'
      },
      cylinder_z: {
        name: '圆柱面',
        equation: 'x² + y² = 1',
        description: '沿z轴的圆柱'
      },
      torus: {
        name: '环面',
        equation: '(x²+y²+z²+R²-a²)² = 4R²(x²+z²)',
        description: '甜甜圈形状'
      },
      heart: {
        name: '心形',
        equation: '(x²+9y²/4+z²-1)³ = x²z³+9y²z³/80',
        description: '心形曲面'
      }
    };
    return info[surfaceType];
  }, [surfaceType]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎲 3D曲面等高线可视化</h3>
        <p className="text-slate-600 text-sm">
          通过在三个坐标平面上绘制等高线来呈现三维隐函数曲面
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">曲面类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setSurfaceType('sphere')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'sphere' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                球
              </button>
              <button onClick={() => setSurfaceType('ellipsoid')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'ellipsoid' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                椭球
              </button>
              <button onClick={() => setSurfaceType('hyperbolic_paraboloid')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'hyperbolic_paraboloid' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                双曲抛物面
              </button>
              <button onClick={() => setSurfaceType('hyperbolic_paraboloid_rotated')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'hyperbolic_paraboloid_rotated' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                旋转马鞍面
              </button>
              <button onClick={() => setSurfaceType('circular_paraboloid_up')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'circular_paraboloid_up' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>
                抛物面↑
              </button>
              <button onClick={() => setSurfaceType('circular_paraboloid_down')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'circular_paraboloid_down' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>
                抛物面↓
              </button>
              <button onClick={() => setSurfaceType('hyperboloid_1_z')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'hyperboloid_1_z' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>
                单叶双曲
              </button>
              <button onClick={() => setSurfaceType('hyperboloid_2_z')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'hyperboloid_2_z' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>
                双叶双曲
              </button>
              <button onClick={() => setSurfaceType('cone_z')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'cone_z' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>
                圆锥
              </button>
              <button onClick={() => setSurfaceType('cylinder_z')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'cylinder_z' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>
                圆柱
              </button>
              <button onClick={() => setSurfaceType('torus')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'torus' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'}`}>
                环面
              </button>
              <button onClick={() => setSurfaceType('heart')} className={`px-2 py-1.5 rounded text-xs font-medium ${surfaceType === 'heart' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'}`}>
                心形
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">显示平面</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showXY} onChange={(e) => setShowXY(e.target.checked)} className="w-4 h-4" />
                <span className="text-sm">XY平面 (蓝色)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showXZ} onChange={(e) => setShowXZ(e.target.checked)} className="w-4 h-4" />
                <span className="text-sm">XZ平面 (绿色)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showYZ} onChange={(e) => setShowYZ(e.target.checked)} className="w-4 h-4" />
                <span className="text-sm">YZ平面 (橙色)</span>
              </label>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-indigo-900 mb-2">{surfaceInfo.name}</h4>
          <div className="text-xs font-mono text-indigo-800 mb-3">{surfaceInfo.equation}</div>
          <p className="text-xs text-indigo-700">{surfaceInfo.description}</p>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <div className="text-xs text-slate-600 text-center">
          <p>⚠️ 简化版可视化 - 完整3D渲染需要更复杂的等高线算法</p>
          <p>建议参考原Python代码中的完整实现</p>
        </div>
      </div>

      <div className="p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 可视化原理</strong>：
          隐函数f(x,y,z)=0定义的曲面，通过固定一个坐标（如z=c），
          在该平面上绘制f(x,y,c)=0的等高线。三个平面的等高线组合呈现曲面的立体结构。
        </p>
      </div>
    </div>
  );
}
