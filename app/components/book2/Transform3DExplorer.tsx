'use client';

import React, { useState, useMemo } from 'react';

type TransformType = 
  | 'original' | 'translate' | 'scale-uniform' | 'scale-non-uniform'
  | 'rotate-x' | 'rotate-y' | 'rotate-z'
  | 'mirror-xy' | 'mirror-xz' | 'mirror-yz'
  | 'project-xy' | 'project-xz' | 'project-yz'
  | 'project-x' | 'project-y' | 'project-z'
  | 'shear-x' | 'shear-y' | 'shear-z';

type ViewMode = '3d' | 'xy' | 'xz' | 'yz';

export default function Transform3DExplorer() {
  const [transformType, setTransformType] = useState<TransformType>('original');
  const [viewMode, setViewMode] = useState<ViewMode>('3d');

  const transformedCube = useMemo(() => {
    // 单位立方体的8个顶点
    const vertices = [
      [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0],
      [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]
    ];

    let matrix: number[][] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]; // 单位矩阵
    let translation = [0, 0, 0];

    switch (transformType) {
      case 'translate':
        translation = [0.5, -0.5, 0.2];
        break;
      case 'scale-uniform':
        matrix = [[1.5, 0, 0], [0, 1.5, 0], [0, 0, 1.5]];
        break;
      case 'scale-non-uniform':
        matrix = [[1.5, 0, 0], [0, 0.5, 0], [0, 0, 1.2]];
        break;
      case 'rotate-x': {
        const a = Math.PI / 6; // 30度
        matrix = [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
        break;
      }
      case 'rotate-y': {
        const a = Math.PI / 6;
        matrix = [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
        break;
      }
      case 'rotate-z': {
        const a = Math.PI / 6;
        matrix = [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
        break;
      }
      case 'mirror-xy':
        matrix = [[1, 0, 0], [0, 1, 0], [0, 0, -1]];
        break;
      case 'mirror-xz':
        matrix = [[1, 0, 0], [0, -1, 0], [0, 0, 1]];
        break;
      case 'mirror-yz':
        matrix = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]];
        break;
      case 'project-xy':
        matrix = [[1, 0, 0], [0, 1, 0], [0, 0, 0]];
        break;
      case 'project-xz':
        matrix = [[1, 0, 0], [0, 0, 0], [0, 0, 1]];
        break;
      case 'project-yz':
        matrix = [[0, 0, 0], [0, 1, 0], [0, 0, 1]];
        break;
      case 'project-x':
        matrix = [[1, 0, 0], [0, 0, 0], [0, 0, 0]];
        break;
      case 'project-y':
        matrix = [[0, 0, 0], [0, 1, 0], [0, 0, 0]];
        break;
      case 'project-z':
        matrix = [[0, 0, 0], [0, 0, 0], [0, 0, 1]];
        break;
      case 'shear-x': {
        const t = Math.tan(Math.PI / 6);
        matrix = [[1, t, 0], [0, 1, 0], [0, 0, 1]];
        break;
      }
      case 'shear-y': {
        const t = Math.tan(Math.PI / 6);
        matrix = [[1, 0, 0], [t, 1, 0], [0, 0, 1]];
        break;
      }
      case 'shear-z': {
        const t = Math.tan(Math.PI / 6);
        matrix = [[1, 0, 0], [0, 1, 0], [t, 0, 1]];
        break;
      }
    }

    // 应用变换
    const transformed = vertices.map(v => {
      const x = v[0] * matrix[0][0] + v[1] * matrix[0][1] + v[2] * matrix[0][2] + translation[0];
      const y = v[0] * matrix[1][0] + v[1] * matrix[1][1] + v[2] * matrix[1][2] + translation[1];
      const z = v[0] * matrix[2][0] + v[1] * matrix[2][1] + v[2] * matrix[2][2] + translation[2];
      return [x, y, z];
    });

    return { vertices: transformed, matrix, translation };
  }, [transformType]);

  // 3D到2D投影
  const project = (point: number[]): [number, number] => {
    const [x, y, z] = point;
    const scale = 80;
    const centerX = 200;
    const centerY = 200;

    switch (viewMode) {
      case '3d':
        // 等距投影
        const px = (x - z * 0.5) * scale + centerX;
        const py = (y - z * 0.5) * scale + centerY;
        return [px, 400 - py];
      case 'xy':
        return [x * scale + centerX, 400 - (y * scale + centerY)];
      case 'xz':
        return [x * scale + centerX, 400 - (z * scale + centerY)];
      case 'yz':
        return [y * scale + centerX, 400 - (z * scale + centerY)];
    }
  };

  const edges = [
    [0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3],
    [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]
  ];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎲 3D立方体几何变换</h3>
        <p className="text-slate-600 text-sm">
          单位立方体在三维空间中的各种仿射变换
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">变换类型</label>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => setTransformType('original')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'original' ? 'bg-slate-500 text-white' : 'bg-slate-100 text-slate-700'}`}>原始</button>
              <button onClick={() => setTransformType('translate')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'translate' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>平移</button>
              <button onClick={() => setTransformType('scale-uniform')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'scale-uniform' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>等比缩放</button>
              <button onClick={() => setTransformType('scale-non-uniform')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'scale-non-uniform' ? 'bg-cyan-500 text-white' : 'bg-cyan-100 text-cyan-700'}`}>非等比缩放</button>
              <button onClick={() => setTransformType('rotate-x')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'rotate-x' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>绕x旋转</button>
              <button onClick={() => setTransformType('rotate-y')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'rotate-y' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>绕y旋转</button>
              <button onClick={() => setTransformType('rotate-z')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'rotate-z' ? 'bg-violet-500 text-white' : 'bg-violet-100 text-violet-700'}`}>绕z旋转</button>
              <button onClick={() => setTransformType('mirror-xy')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'mirror-xy' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>关于xy镜像</button>
              <button onClick={() => setTransformType('mirror-xz')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'mirror-xz' ? 'bg-amber-500 text-white' : 'bg-amber-100 text-amber-700'}`}>关于xz镜像</button>
              <button onClick={() => setTransformType('mirror-yz')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'mirror-yz' ? 'bg-yellow-500 text-white' : 'bg-yellow-100 text-yellow-700'}`}>关于yz镜像</button>
              <button onClick={() => setTransformType('project-xy')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-xy' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>投影xy</button>
              <button onClick={() => setTransformType('project-xz')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-xz' ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-700'}`}>投影xz</button>
              <button onClick={() => setTransformType('project-yz')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-yz' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'}`}>投影yz</button>
              <button onClick={() => setTransformType('project-x')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-x' ? 'bg-lime-500 text-white' : 'bg-lime-100 text-lime-700'}`}>投影x轴</button>
              <button onClick={() => setTransformType('project-y')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-y' ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-700'}`}>投影y轴</button>
              <button onClick={() => setTransformType('project-z')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-z' ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-700'}`}>投影z轴</button>
              <button onClick={() => setTransformType('shear-x')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'shear-x' ? 'bg-sky-500 text-white' : 'bg-sky-100 text-sky-700'}`}>沿x剪切</button>
              <button onClick={() => setTransformType('shear-y')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'shear-y' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>沿y剪切</button>
              <button onClick={() => setTransformType('shear-z')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'shear-z' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>沿z剪切</button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">视图模式</label>
            <div className="grid grid-cols-4 gap-2">
              <button onClick={() => setViewMode('3d')} className={`px-2 py-1.5 rounded text-xs ${viewMode === '3d' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>3D</button>
              <button onClick={() => setViewMode('xy')} className={`px-2 py-1.5 rounded text-xs ${viewMode === 'xy' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>XY</button>
              <button onClick={() => setViewMode('xz')} className={`px-2 py-1.5 rounded text-xs ${viewMode === 'xz' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>XZ</button>
              <button onClick={() => setViewMode('yz')} className={`px-2 py-1.5 rounded text-xs ${viewMode === 'yz' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>YZ</button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">变换矩阵</h4>
          <div className="text-xs font-mono text-blue-700 space-y-1">
            {transformedCube.translation.some(t => t !== 0) && (
              <p>t = [{transformedCube.translation.map(t => t.toFixed(1)).join(', ')}]</p>
            )}
            <p>M = [</p>
            {transformedCube.matrix.map((row, i) => (
              <p key={i} className="ml-4">[{row.map(v => v.toFixed(2).padStart(6)).join(', ')}]</p>
            ))}
            <p>]</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          {viewMode === '3d' && (
            <g opacity="0.3">
              <line x1="200" y1="400" x2="280" y2="400" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arrow-x)" />
              <line x1="200" y1="400" x2="200" y2="320" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrow-y)" />
              <line x1="200" y1="400" x2="160" y2="360" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-z)" />
            </g>
          )}

          {/* 立方体边 */}
          {edges.map(([i, j], idx) => {
            const [x1, y1] = project(transformedCube.vertices[i]);
            const [x2, y2] = project(transformedCube.vertices[j]);
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#3b82f6"
                strokeWidth="2"
              />
            );
          })}

          {/* 顶点 */}
          {transformedCube.vertices.map((v, idx) => {
            const [x, y] = project(v);
            const hue = (v[0] + v[1] + v[2]) / 3 * 120;
            return (
              <circle
                key={idx}
                cx={x}
                cy={y}
                r="4"
                fill={`hsl(${hue}, 70%, 50%)`}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}

          <defs>
            <marker id="arrow-x" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#dc2626" />
            </marker>
            <marker id="arrow-y" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#16a34a" />
            </marker>
            <marker id="arrow-z" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#2563eb" />
            </marker>
          </defs>
        </svg>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔄 刚体变换</h4>
          <p className="text-sm text-blue-800">
            平移和旋转保持距离、角度不变
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-green-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">📐 缩放</h4>
          <p className="text-sm text-green-800">
            改变大小，保持形状（等比）或改变形状（非等比）
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg">
          <h4 className="font-semibold text-orange-900 mb-2">🪞 镜像</h4>
          <p className="text-sm text-orange-800">
            关于坐标平面翻转，改变手性
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">📊 投影</h4>
          <p className="text-sm text-red-800">
            降维到平面或直线，信息压缩
          </p>
        </div>
      </div>
    </div>
  );
}
