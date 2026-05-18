'use client';

import React, { useState } from 'react';

type TransformType = 'original' | 'translate' | 'scale-uniform' | 'rotate-xy' | 'rotate-xyz-1' | 'rotate-xyz-2';

export default function Transform3DFourViews() {
  const [transformType, setTransformType] = useState<TransformType>('original');

  const applyTransform = (vertices: number[][]) => {
    let matrix: number[][] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    let translation = [0, 0, 0];

    switch (transformType) {
      case 'translate':
        translation = [0.5, -0.5, 0.2];
        break;
      case 'scale-uniform': {
        const s = 1.5;
        matrix = [[s, 0, 0], [0, s, 0], [0, 0, s]];
        break;
      }
      case 'rotate-xy': {
        // 先绕x旋转30度，再绕y旋转30度
        const ax = Math.PI / 6;
        const ay = Math.PI / 6;
        const Rx = [[1, 0, 0], [0, Math.cos(ax), -Math.sin(ax)], [0, Math.sin(ax), Math.cos(ax)]];
        const Ry = [[Math.cos(ay), 0, Math.sin(ay)], [0, 1, 0], [-Math.sin(ay), 0, Math.cos(ay)]];
        
        // Ry * Rx
        matrix = [
          [Ry[0][0]*Rx[0][0] + Ry[0][1]*Rx[1][0] + Ry[0][2]*Rx[2][0], 
           Ry[0][0]*Rx[0][1] + Ry[0][1]*Rx[1][1] + Ry[0][2]*Rx[2][1],
           Ry[0][0]*Rx[0][2] + Ry[0][1]*Rx[1][2] + Ry[0][2]*Rx[2][2]],
          [Ry[1][0]*Rx[0][0] + Ry[1][1]*Rx[1][0] + Ry[1][2]*Rx[2][0],
           Ry[1][0]*Rx[0][1] + Ry[1][1]*Rx[1][1] + Ry[1][2]*Rx[2][1],
           Ry[1][0]*Rx[0][2] + Ry[1][1]*Rx[1][2] + Ry[1][2]*Rx[2][2]],
          [Ry[2][0]*Rx[0][0] + Ry[2][1]*Rx[1][0] + Ry[2][2]*Rx[2][0],
           Ry[2][0]*Rx[0][1] + Ry[2][1]*Rx[1][1] + Ry[2][2]*Rx[2][1],
           Ry[2][0]*Rx[0][2] + Ry[2][1]*Rx[1][2] + Ry[2][2]*Rx[2][2]]
        ];
        break;
      }
      case 'rotate-xyz-1': {
        // x(30°) -> y(45°) -> z(60°)
        const ax = Math.PI / 6, ay = Math.PI / 4, az = Math.PI / 3;
        const Rx = [[1, 0, 0], [0, Math.cos(ax), -Math.sin(ax)], [0, Math.sin(ax), Math.cos(ax)]];
        const Ry = [[Math.cos(ay), 0, Math.sin(ay)], [0, 1, 0], [-Math.sin(ay), 0, Math.cos(ay)]];
        const Rz = [[Math.cos(az), -Math.sin(az), 0], [Math.sin(az), Math.cos(az), 0], [0, 0, 1]];
        
        // Rz * Ry * Rx
        const temp = [
          [Ry[0][0]*Rx[0][0] + Ry[0][1]*Rx[1][0] + Ry[0][2]*Rx[2][0], 
           Ry[0][0]*Rx[0][1] + Ry[0][1]*Rx[1][1] + Ry[0][2]*Rx[2][1],
           Ry[0][0]*Rx[0][2] + Ry[0][1]*Rx[1][2] + Ry[0][2]*Rx[2][2]],
          [Ry[1][0]*Rx[0][0] + Ry[1][1]*Rx[1][0] + Ry[1][2]*Rx[2][0],
           Ry[1][0]*Rx[0][1] + Ry[1][1]*Rx[1][1] + Ry[1][2]*Rx[2][1],
           Ry[1][0]*Rx[0][2] + Ry[1][1]*Rx[1][2] + Ry[1][2]*Rx[2][2]],
          [Ry[2][0]*Rx[0][0] + Ry[2][1]*Rx[1][0] + Ry[2][2]*Rx[2][0],
           Ry[2][0]*Rx[0][1] + Ry[2][1]*Rx[1][1] + Ry[2][2]*Rx[2][1],
           Ry[2][0]*Rx[0][2] + Ry[2][1]*Rx[1][2] + Ry[2][2]*Rx[2][2]]
        ];
        
        matrix = [
          [Rz[0][0]*temp[0][0] + Rz[0][1]*temp[1][0] + Rz[0][2]*temp[2][0], 
           Rz[0][0]*temp[0][1] + Rz[0][1]*temp[1][1] + Rz[0][2]*temp[2][1],
           Rz[0][0]*temp[0][2] + Rz[0][1]*temp[1][2] + Rz[0][2]*temp[2][2]],
          [Rz[1][0]*temp[0][0] + Rz[1][1]*temp[1][0] + Rz[1][2]*temp[2][0],
           Rz[1][0]*temp[0][1] + Rz[1][1]*temp[1][1] + Rz[1][2]*temp[2][1],
           Rz[1][0]*temp[0][2] + Rz[1][1]*temp[1][2] + Rz[1][2]*temp[2][2]],
          [Rz[2][0]*temp[0][0] + Rz[2][1]*temp[1][0] + Rz[2][2]*temp[2][0],
           Rz[2][0]*temp[0][1] + Rz[2][1]*temp[1][1] + Rz[2][2]*temp[2][1],
           Rz[2][0]*temp[0][2] + Rz[2][1]*temp[1][2] + Rz[2][2]*temp[2][2]]
        ];
        break;
      }
      case 'rotate-xyz-2': {
        // x(60°) -> y(45°) -> z(30°)
        const ax = Math.PI / 3, ay = Math.PI / 4, az = Math.PI / 6;
        const Rx = [[1, 0, 0], [0, Math.cos(ax), -Math.sin(ax)], [0, Math.sin(ax), Math.cos(ax)]];
        const Ry = [[Math.cos(ay), 0, Math.sin(ay)], [0, 1, 0], [-Math.sin(ay), 0, Math.cos(ay)]];
        const Rz = [[Math.cos(az), -Math.sin(az), 0], [Math.sin(az), Math.cos(az), 0], [0, 0, 1]];
        
        const temp = [
          [Ry[0][0]*Rx[0][0] + Ry[0][1]*Rx[1][0] + Ry[0][2]*Rx[2][0], 
           Ry[0][0]*Rx[0][1] + Ry[0][1]*Rx[1][1] + Ry[0][2]*Rx[2][1],
           Ry[0][0]*Rx[0][2] + Ry[0][1]*Rx[1][2] + Ry[0][2]*Rx[2][2]],
          [Ry[1][0]*Rx[0][0] + Ry[1][1]*Rx[1][0] + Ry[1][2]*Rx[2][0],
           Ry[1][0]*Rx[0][1] + Ry[1][1]*Rx[1][1] + Ry[1][2]*Rx[2][1],
           Ry[1][0]*Rx[0][2] + Ry[1][1]*Rx[1][2] + Ry[1][2]*Rx[2][2]],
          [Ry[2][0]*Rx[0][0] + Ry[2][1]*Rx[1][0] + Ry[2][2]*Rx[2][0],
           Ry[2][0]*Rx[0][1] + Ry[2][1]*Rx[1][1] + Ry[2][2]*Rx[2][1],
           Ry[2][0]*Rx[0][2] + Ry[2][1]*Rx[1][2] + Ry[2][2]*Rx[2][2]]
        ];
        
        matrix = [
          [Rz[0][0]*temp[0][0] + Rz[0][1]*temp[1][0] + Rz[0][2]*temp[2][0], 
           Rz[0][0]*temp[0][1] + Rz[0][1]*temp[1][1] + Rz[0][2]*temp[2][1],
           Rz[0][0]*temp[0][2] + Rz[0][1]*temp[1][2] + Rz[0][2]*temp[2][2]],
          [Rz[1][0]*temp[0][0] + Rz[1][1]*temp[1][0] + Rz[1][2]*temp[2][0],
           Rz[1][0]*temp[0][1] + Rz[1][1]*temp[1][1] + Rz[1][2]*temp[2][1],
           Rz[1][0]*temp[0][2] + Rz[1][1]*temp[1][2] + Rz[1][2]*temp[2][2]],
          [Rz[2][0]*temp[0][0] + Rz[2][1]*temp[1][0] + Rz[2][2]*temp[2][0],
           Rz[2][0]*temp[0][1] + Rz[2][1]*temp[1][1] + Rz[2][2]*temp[2][1],
           Rz[2][0]*temp[0][2] + Rz[2][1]*temp[1][2] + Rz[2][2]*temp[2][2]]
        ];
        break;
      }
    }

    return vertices.map(v => {
      const x = v[0] * matrix[0][0] + v[1] * matrix[0][1] + v[2] * matrix[0][2] + translation[0];
      const y = v[0] * matrix[1][0] + v[1] * matrix[1][1] + v[2] * matrix[1][2] + translation[1];
      const z = v[0] * matrix[2][0] + v[1] * matrix[2][1] + v[2] * matrix[2][2] + translation[2];
      return [x, y, z];
    });
  };

  // 单位立方体顶点
  const cubeVertices = [
    [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0],
    [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]
  ];

  const edges = [
    [0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3],
    [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]
  ];

  const transformed = applyTransform(cubeVertices);

  // 四种视图投影
  const project3D = (p: number[]) => {
    const scale = 60;
    return [200 + (p[0] - p[2] * 0.5) * scale, 200 - (p[1] - p[2] * 0.5) * scale];
  };
  
  const projectXY = (p: number[]) => {
    const scale = 60;
    return [200 + p[0] * scale, 200 - p[1] * scale];
  };
  
  const projectXZ = (p: number[]) => {
    const scale = 60;
    return [200 + p[0] * scale, 200 - p[2] * scale];
  };
  
  const projectYZ = (p: number[]) => {
    const scale = 60;
    return [200 + p[1] * scale, 200 - p[2] * scale];
  };

  const renderView = (projectFn: (p: number[]) => number[], title: string) => (
    <div className="flex flex-col items-center">
      <div className="text-sm font-semibold text-slate-700 mb-2">{title}</div>
      <svg width="250" height="250" viewBox="0 0 400 400" className="border border-slate-200 rounded-lg bg-white">
        {edges.map(([i, j], idx) => {
          const [x1, y1] = projectFn(transformed[i]);
          const [x2, y2] = projectFn(transformed[j]);
          return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3b82f6" strokeWidth="2" />;
        })}
        {transformed.map((v, idx) => {
          const [x, y] = projectFn(v);
          return <circle key={idx} cx={x} cy={y} r="4" fill="#ef4444" stroke="white" strokeWidth="2" />;
        })}
      </svg>
    </div>
  );

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-indigo-800 mb-2">
          四视图：工程制图标准观察法
        </h3>
        <p className="text-sm text-indigo-600">3D透视 + xy俯视 + xz侧视 + yz正视</p>
      </div>

      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <label className="block text-sm font-bold text-slate-700 mb-3">变换类型</label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { key: 'original', label: '原始', color: 'slate' },
            { key: 'translate', label: '平移', color: 'blue' },
            { key: 'scale-uniform', label: '等比缩放', color: 'green' },
            { key: 'rotate-xy', label: '绕x→y旋转', color: 'purple' },
            { key: 'rotate-xyz-1', label: 'x(30°)→y(45°)→z(60°)', color: 'indigo' },
            { key: 'rotate-xyz-2', label: 'x(60°)→y(45°)→z(30°)', color: 'violet' },
          ].map(({ key, label, color }) => (
            <button
              key={key}
              onClick={() => setTransformType(key as TransformType)}
              className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                transformType === key
                  ? `bg-${color}-500 text-white shadow-lg`
                  : `bg-${color}-100 text-${color}-700 hover:bg-${color}-200`
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {renderView(project3D, '3D透视 (elev=35°, azim=35°)')}
        {renderView(projectXY, 'xy俯视 (elev=90°)')}
        {renderView(projectXZ, 'xz侧视 (elev=0°, azim=-90°)')}
        {renderView(projectYZ, 'yz正视 (elev=0°, azim=0°)')}
      </div>

      <div className="bg-white rounded-lg p-4">
        <h4 className="text-sm font-bold text-indigo-800 mb-2">💡 旋转顺序的重要性</h4>
        <p className="text-sm text-indigo-700 mb-2">
          <strong>矩阵不可交换</strong>：R<sub>x</sub> · R<sub>y</sub> ≠ R<sub>y</sub> · R<sub>x</sub>
        </p>
        <p className="text-xs text-indigo-600">
          • Data @ R<sub>x</sub><sup>T</sup> @ R<sub>y</sub><sup>T</sup> 表示先绕x旋转，再绕y旋转<br/>
          • 改变旋转顺序，最终姿态完全不同<br/>
          • 欧拉角定理：任意3D旋转可分解为三次轴旋转
        </p>
      </div>

      <div className="mt-4 bg-indigo-600 text-white rounded-lg p-4">
        <div className="text-xs font-mono">
          <div><strong>Python代码：</strong></div>
          <pre className="mt-2 text-green-300">{`fig, axes = plt.subplots(2, 2, figsize=(10, 10), 
                         subplot_kw={'projection': '3d'})

# 四个视角
views = [(35, 35), (90, -90), (0, -90), (0, 0)]
for ax, (elev, azim) in zip(axes.flat, views):
    ax.scatter(X, Y, Z, c=colors)
    ax.view_init(elev=elev, azim=azim)
    ax.set_proj_type('ortho')`}</pre>
        </div>
      </div>
    </div>
  );
}
