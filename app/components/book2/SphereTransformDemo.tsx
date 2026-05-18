'use client';

import React, { useState, useMemo } from 'react';

type TransformType = 'original' | 'scale-uniform' | 'scale-non-uniform' | 'scale-flatten' | 'scale-rotate' | 'scale-shear';

export default function SphereTransformDemo() {
  const [transformType, setTransformType] = useState<TransformType>('original');

  const generateSphere = useMemo(() => {
    const points: number[][] = [];
    const resolution = 30;
    
    for (let i = 0; i <= resolution; i++) {
      const theta = (i / resolution) * Math.PI; // 0 to π
      for (let j = 0; j <= resolution; j++) {
        const phi = (j / resolution) * 2 * Math.PI; // 0 to 2π
        const x = Math.sin(theta) * Math.cos(phi);
        const y = Math.sin(theta) * Math.sin(phi);
        const z = Math.cos(theta);
        points.push([x, y, z]);
      }
    }
    
    return points;
  }, []);

  const transformedSphere = useMemo(() => {
    let matrix: number[][] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

    switch (transformType) {
      case 'scale-uniform':
        matrix = [[3, 0, 0], [0, 3, 0], [0, 0, 3]];
        break;
      case 'scale-non-uniform':
        matrix = [[0.5, 0, 0], [0, 1.5, 0], [0, 0, 2.5]];
        break;
      case 'scale-flatten':
        matrix = [[0, 0, 0], [0, 3, 0], [0, 0, 2]];
        break;
      case 'scale-rotate': {
        // 先z方向拉伸3倍
        const S = [[1, 0, 0], [0, 1, 0], [0, 0, 3]];
        
        // 再三次旋转
        const ax = Math.PI / 6, ay = Math.PI / 4, az = Math.PI / 3;
        const Rx = [[1, 0, 0], [0, Math.cos(ax), -Math.sin(ax)], [0, Math.sin(ax), Math.cos(ax)]];
        const Ry = [[Math.cos(ay), 0, Math.sin(ay)], [0, 1, 0], [-Math.sin(ay), 0, Math.cos(ay)]];
        const Rz = [[Math.cos(az), -Math.sin(az), 0], [Math.sin(az), Math.cos(az), 0], [0, 0, 1]];
        
        // Rz * Ry * Rx * S
        const temp1 = [
          [Rx[0][0]*S[0][0] + Rx[0][1]*S[1][0] + Rx[0][2]*S[2][0], 
           Rx[0][0]*S[0][1] + Rx[0][1]*S[1][1] + Rx[0][2]*S[2][1],
           Rx[0][0]*S[0][2] + Rx[0][1]*S[1][2] + Rx[0][2]*S[2][2]],
          [Rx[1][0]*S[0][0] + Rx[1][1]*S[1][0] + Rx[1][2]*S[2][0],
           Rx[1][0]*S[0][1] + Rx[1][1]*S[1][1] + Rx[1][2]*S[2][1],
           Rx[1][0]*S[0][2] + Rx[1][1]*S[1][2] + Rx[1][2]*S[2][2]],
          [Rx[2][0]*S[0][0] + Rx[2][1]*S[1][0] + Rx[2][2]*S[2][0],
           Rx[2][0]*S[0][1] + Rx[2][1]*S[1][1] + Rx[2][2]*S[2][1],
           Rx[2][0]*S[0][2] + Rx[2][1]*S[1][2] + Rx[2][2]*S[2][2]]
        ];
        
        const temp2 = [
          [Ry[0][0]*temp1[0][0] + Ry[0][1]*temp1[1][0] + Ry[0][2]*temp1[2][0], 
           Ry[0][0]*temp1[0][1] + Ry[0][1]*temp1[1][1] + Ry[0][2]*temp1[2][1],
           Ry[0][0]*temp1[0][2] + Ry[0][1]*temp1[1][2] + Ry[0][2]*temp1[2][2]],
          [Ry[1][0]*temp1[0][0] + Ry[1][1]*temp1[1][0] + Ry[1][2]*temp1[2][0],
           Ry[1][0]*temp1[0][1] + Ry[1][1]*temp1[1][1] + Ry[1][2]*temp1[2][1],
           Ry[1][0]*temp1[0][2] + Ry[1][1]*temp1[1][2] + Ry[1][2]*temp1[2][2]],
          [Ry[2][0]*temp1[0][0] + Ry[2][1]*temp1[1][0] + Ry[2][2]*temp1[2][0],
           Ry[2][0]*temp1[0][1] + Ry[2][1]*temp1[1][1] + Ry[2][2]*temp1[2][1],
           Ry[2][0]*temp1[0][2] + Ry[2][1]*temp1[1][2] + Ry[2][2]*temp1[2][2]]
        ];
        
        matrix = [
          [Rz[0][0]*temp2[0][0] + Rz[0][1]*temp2[1][0] + Rz[0][2]*temp2[2][0], 
           Rz[0][0]*temp2[0][1] + Rz[0][1]*temp2[1][1] + Rz[0][2]*temp2[2][1],
           Rz[0][0]*temp2[0][2] + Rz[0][1]*temp2[1][2] + Rz[0][2]*temp2[2][2]],
          [Rz[1][0]*temp2[0][0] + Rz[1][1]*temp2[1][0] + Rz[1][2]*temp2[2][0],
           Rz[1][0]*temp2[0][1] + Rz[1][1]*temp2[1][1] + Rz[1][2]*temp2[2][1],
           Rz[1][0]*temp2[0][2] + Rz[1][1]*temp2[1][2] + Rz[1][2]*temp2[2][2]],
          [Rz[2][0]*temp2[0][0] + Rz[2][1]*temp2[1][0] + Rz[2][2]*temp2[2][0],
           Rz[2][0]*temp2[0][1] + Rz[2][1]*temp2[1][1] + Rz[2][2]*temp2[2][1],
           Rz[2][0]*temp2[0][2] + Rz[2][1]*temp2[1][2] + Rz[2][2]*temp2[2][2]]
        ];
        break;
      }
      case 'scale-shear': {
        // z方向拉伸3倍，再沿x剪切30度
        const S = [[1, 0, 0], [0, 1, 0], [0, 0, 3]];
        const t = Math.tan(Math.PI / 6);
        const T = [[1, t, 0], [0, 1, 0], [0, 0, 1]];
        
        matrix = [
          [T[0][0]*S[0][0] + T[0][1]*S[1][0] + T[0][2]*S[2][0], 
           T[0][0]*S[0][1] + T[0][1]*S[1][1] + T[0][2]*S[2][1],
           T[0][0]*S[0][2] + T[0][1]*S[1][2] + T[0][2]*S[2][2]],
          [T[1][0]*S[0][0] + T[1][1]*S[1][0] + T[1][2]*S[2][0],
           T[1][0]*S[0][1] + T[1][1]*S[1][1] + T[1][2]*S[2][1],
           T[1][0]*S[0][2] + T[1][1]*S[1][2] + T[1][2]*S[2][2]],
          [T[2][0]*S[0][0] + T[2][1]*S[1][0] + T[2][2]*S[2][0],
           T[2][0]*S[0][1] + T[2][1]*S[1][1] + T[2][2]*S[2][1],
           T[2][0]*S[0][2] + T[2][1]*S[1][2] + T[2][2]*S[2][2]]
        ];
        break;
      }
    }

    return generateSphere.map(p => {
      const x = p[0] * matrix[0][0] + p[1] * matrix[0][1] + p[2] * matrix[0][2];
      const y = p[0] * matrix[1][0] + p[1] * matrix[1][1] + p[2] * matrix[1][2];
      const z = p[0] * matrix[2][0] + p[1] * matrix[2][1] + p[2] * matrix[2][2];
      return [x, y, z];
    });
  }, [generateSphere, transformType]);

  const project = (p: number[]) => {
    const scale = 40;
    return [250 + (p[0] - p[2] * 0.5) * scale, 250 - (p[1] - p[2] * 0.5) * scale];
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-purple-800 mb-2">
          单位球体变换：完美对称性的几何展示
        </h3>
        <p className="text-sm text-purple-600">等比缩放保持球形，非等比变为椭球，投影变为椭圆</p>
      </div>

      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <label className="block text-sm font-bold text-slate-700 mb-3">变换类型</label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { key: 'original', label: '单位球', desc: 'x²+y²+z²=1' },
            { key: 'scale-uniform', label: '等比缩放×3', desc: '仍为球形' },
            { key: 'scale-non-uniform', label: '非等比缩放', desc: '变为椭球' },
            { key: 'scale-flatten', label: '压扁到yz平面', desc: 'x=0变椭圆' },
            { key: 'scale-rotate', label: 'z×3 → 三次旋转', desc: '复合变换' },
            { key: 'scale-shear', label: 'z×3 → x剪切30°', desc: '倾斜椭球' },
          ].map(({ key, label, desc }) => (
            <button
              key={key}
              onClick={() => setTransformType(key as TransformType)}
              className={`px-3 py-3 rounded-lg font-semibold text-xs transition-all text-left ${
                transformType === key
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
              }`}
            >
              <div>{label}</div>
              <div className="text-[10px] opacity-75 mt-1">{desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="500" height="500" viewBox="0 0 500 500" className="border-2 border-purple-200 rounded-xl bg-white">
          {/* 坐标轴 */}
          <g opacity="0.3">
            <line x1="250" y1="500" x2="400" y2="500" stroke="#dc2626" strokeWidth="2" />
            <line x1="250" y1="500" x2="250" y2="350" stroke="#16a34a" strokeWidth="2" />
            <line x1="250" y1="500" x2="175" y2="425" stroke="#2563eb" strokeWidth="2" />
          </g>

          {/* 球面点 */}
          {transformedSphere.map((p, i) => {
            const [x, y] = project(p);
            const hue = (p[2] + 3) / 6 * 240;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="1.5"
                fill={`hsl(${hue}, 70%, 50%)`}
                opacity="0.6"
              />
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-purple-800 mb-2">🎯 椭球方程</h4>
          <p className="text-xs text-purple-700">
            (x/a)² + (y/b)² + (z/c)² = 1<br/>
            a, b, c是三个半轴长度
          </p>
        </div>
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-purple-800 mb-2">📊 应用</h4>
          <p className="text-xs text-purple-700">
            • 多元高斯分布的等密度面<br/>
            • PCA降维的几何理解<br/>
            • 协方差矩阵可视化
          </p>
        </div>
      </div>

      <div className="mt-4 bg-purple-600 text-white rounded-lg p-4">
        <div className="text-xs font-mono">
          <div><strong>Python代码：</strong></div>
          <pre className="mt-2 text-green-300">{`# 生成单位球
theta = np.linspace(0, np.pi, 101)
phi = np.linspace(0, 2*np.pi, 101)
Theta, Phi = np.meshgrid(theta, phi)

x = np.sin(Theta) * np.cos(Phi)
y = np.sin(Theta) * np.sin(Phi)
z = np.cos(Theta)

# 应用变换矩阵
points = np.vstack([x.flatten(), y.flatten(), z.flatten()])
transformed = M @ points

ax.plot_surface(X, Y, Z, cmap='RdYlBu')`}</pre>
        </div>
      </div>
    </div>
  );
}
