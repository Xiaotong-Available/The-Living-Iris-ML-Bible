'use client';

import React, { useState, useMemo } from 'react';

type StepType = 'original' | 'v-rotate' | 'vs-scale' | 'complete' | 'direct';
type ViewAngle = '3d' | 'xy' | 'xz' | 'yz';

export default function SVD3x3Demo() {
  const [step, setStep] = useState<StepType>('original');
  const [viewAngle, setViewAngle] = useState<ViewAngle>('3d');

  // 固定矩阵 A = [[0,1,1], [1,0,1], [-1,-1,0]]
  const A = [[0, 1, 1], [1, 0, 1], [-1, -1, 0]];
  
  // SVD分解（使用图14的值）
  const sqrt2 = Math.sqrt(2);
  const sqrt6 = Math.sqrt(6);
  const sqrt3 = Math.sqrt(3);
  
  const U = [
    [-sqrt2/2, sqrt6/6, sqrt3/3],
    [-sqrt2/2, -sqrt6/6, sqrt3/3],
    [0, sqrt6/3, -sqrt3/3]
  ];
  
  const S = [[1, 0, 0], [0, 1, 0], [0, 0, 2]];
  
  const V = [
    [-sqrt2/2, -sqrt6/6, sqrt3/3],
    [sqrt2/2, -sqrt6/6, sqrt3/3],
    [0, sqrt6/3, sqrt3/3]
  ];

  // 生成RGB立方体的三个外框线（简化版）
  const cubeData = useMemo(() => {
    const faces: Array<{x: number; y: number; z: number; color: string; origX: number; origY: number; origZ: number}> = [];
    const n = 7;
    
    // 红色x面 (x=1)
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      faces.push({ x: 1, y: t, z: 0, color: '#ef4444', origX: 1, origY: t, origZ: 0 });
    }
    
    // 绿色y面 (y=1)
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      faces.push({ x: t, y: 1, z: 0, color: '#22c55e', origX: t, origY: 1, origZ: 0 });
    }
    
    // 蓝色z面 (z=1，但起点在(1,0,z))
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      faces.push({ x: 1, y: 0, z: t, color: '#3b82f6', origX: 1, origY: 0, origZ: t });
    }
    
    return faces;
  }, []);

  const transformedData = useMemo(() => {
    const transform = (p: {x: number; y: number; z: number}, matrix: number[][]) => {
      const x = p.x * matrix[0][0] + p.y * matrix[0][1] + p.z * matrix[0][2];
      const y = p.x * matrix[1][0] + p.y * matrix[1][1] + p.z * matrix[1][2];
      const z = p.x * matrix[2][0] + p.y * matrix[2][1] + p.z * matrix[2][2];
      return { x, y, z };
    };

    const matMul = (m1: number[][], m2: number[][]): number[][] => {
      const result: number[][] = [];
      for (let i = 0; i < 3; i++) {
        result[i] = [];
        for (let j = 0; j < 3; j++) {
          result[i][j] = m1[i][0] * m2[0][j] + m1[i][1] * m2[1][j] + m1[i][2] * m2[2][j];
        }
      }
      return result;
    };

    const transpose = (m: number[][]): number[][] => [
      [m[0][0], m[1][0], m[2][0]],
      [m[0][1], m[1][1], m[2][1]],
      [m[0][2], m[1][2], m[2][2]]
    ];

    let matrix: number[][];
    
    if (step === 'original') {
      return cubeData;
    } else if (step === 'v-rotate') {
      matrix = transpose(V);
    } else if (step === 'vs-scale') {
      matrix = matMul(transpose(V), transpose(S));
    } else if (step === 'complete') {
      matrix = matMul(matMul(transpose(V), transpose(S)), transpose(U));
    } else { // direct
      matrix = transpose(A);
    }

    return cubeData.map(p => ({
      ...p,
      ...transform(p, matrix)
    }));
  }, [cubeData, step]);

  const project = (x: number, y: number, z: number): [number, number] => {
    const scale = 60;
    const centerX = 250;
    const centerY = 250;

    switch (viewAngle) {
      case '3d':
        // 等距投影
        const px = (x - z * 0.5) * scale + centerX;
        const py = (y - z * 0.5) * scale + centerY;
        return [px, 500 - py];
      case 'xy':
        return [x * scale + centerX, 500 - (y * scale + centerY)];
      case 'xz':
        return [x * scale + centerX, 500 - (z * scale + centerY)];
      case 'yz':
        return [y * scale + centerX, 500 - (z * scale + centerY)];
    }
  };

  const getStepDescription = () => {
    switch (step) {
      case 'original':
        return 'RGB立方体三个彩色外框线';
      case 'v-rotate':
        return 'V^T旋转：三维空间坐标系旋转';
      case 'vs-scale':
        return 'V^T·Σ^T：沿主轴缩放（σ₃=2最大）';
      case 'complete':
        return 'U·Σ·V^T：完整SVD，最后三维旋转';
      case 'direct':
        return '直接变换A：验证分解正确性';
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-cyan-800 mb-2">
          28.3 可视化3×3方阵SVD
        </h3>
        <p className="text-sm text-cyan-600">三维空间线性变换分解：旋转 → 缩放 → 旋转</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-bold text-slate-700 mb-3">视角选择</label>
          <div className="grid grid-cols-4 gap-2">
            {[
              { key: '3d', label: '3D透视' },
              { key: 'xy', label: 'XY俯视' },
              { key: 'xz', label: 'XZ侧视' },
              { key: 'yz', label: 'YZ正视' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setViewAngle(key as ViewAngle)}
                className={`px-3 py-2 rounded-lg font-semibold text-xs transition-all ${
                  viewAngle === key
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-bold text-slate-700 mb-3">SVD分解步骤</label>
          <div className="space-y-2">
            {[
              { key: 'original', label: '原始RGB立方体', color: 'slate' },
              { key: 'v-rotate', label: 'V^T 三维旋转', color: 'blue' },
              { key: 'vs-scale', label: 'V^T·Σ^T 三维缩放', color: 'indigo' },
              { key: 'complete', label: 'U·Σ·V^T 完成', color: 'cyan' },
              { key: 'direct', label: '直接变换A（验证）', color: 'teal' },
            ].map(({ key, label, color }) => (
              <button
                key={key}
                onClick={() => setStep(key as StepType)}
                className={`w-full px-3 py-2 rounded-lg font-semibold text-sm transition-all text-left ${
                  step === key
                    ? `bg-${color}-500 text-white shadow-lg`
                    : `bg-${color}-100 text-${color}-700 hover:bg-${color}-200`
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 mb-6">
        <div className="flex justify-center">
          <svg width="500" height="500" viewBox="0 0 500 500" className="border-2 border-cyan-200 rounded-lg">
            {/* 坐标轴 */}
            {viewAngle === '3d' && (
              <g opacity="0.3">
                <line x1="250" y1="500" x2="330" y2="500" stroke="#dc2626" strokeWidth="2" />
                <line x1="250" y1="500" x2="250" y2="420" stroke="#16a34a" strokeWidth="2" />
                <line x1="250" y1="500" x2="220" y2="470" stroke="#2563eb" strokeWidth="2" />
              </g>
            )}
            
            {/* 变换后的点 */}
            {transformedData.map((point, idx) => {
              const [x, y] = project(point.x, point.y, point.z);
              
              return (
                <circle
                  key={idx}
                  cx={x}
                  cy={y}
                  r="4"
                  fill={point.color}
                  opacity="0.8"
                  stroke="white"
                  strokeWidth="1"
                />
              );
            })}
          </svg>
        </div>
        <div className="mt-3 text-center">
          <p className="text-sm font-semibold text-cyan-800">{getStepDescription()}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-cyan-800 mb-2">矩阵 A</h4>
          <pre className="text-xs font-mono text-cyan-700">
{`A = [[0,  1,  1],
     [1,  0,  1],
     [-1, -1, 0]]`}
          </pre>
          <p className="text-xs text-cyan-600 mt-2">det(A) = -2，包含镜像变换</p>
        </div>
        
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-cyan-800 mb-2">奇异值</h4>
          <pre className="text-xs font-mono text-cyan-700">
{`σ₁ = 2
σ₂ = 1  
σ₃ = 1`}
          </pre>
          <p className="text-xs text-cyan-600 mt-2">σ₁最大，该方向拉伸最显著</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg p-4">
        <h4 className="text-sm font-bold text-cyan-900 mb-2">🎯 三维SVD分解的几何意义</h4>
        <div className="grid grid-cols-3 gap-3 text-xs text-cyan-800">
          <div>
            <strong>V^T旋转：</strong>在输入3D空间找到主方向坐标系
          </div>
          <div>
            <strong>Σ缩放：</strong>沿三个正交主轴分别拉伸/压缩
          </div>
          <div>
            <strong>U旋转：</strong>在输出3D空间完成最终姿态调整
          </div>
        </div>
      </div>

      <div className="mt-4 bg-cyan-600 text-white rounded-lg p-4">
        <div className="text-xs font-mono">
          <div><strong>Python核心代码：</strong></div>
          <pre className="mt-2 text-green-300">{`# RGB立方体三个外框线
X_red = np.column_stack([np.ones(n), np.linspace(0,1,n), np.zeros(n)])
X_green = np.column_stack([np.linspace(0,1,n), np.ones(n), np.zeros(n)])
X_blue = np.column_stack([np.ones(n), np.zeros(n), np.linspace(0,1,n)])
X = np.vstack([X_red, X_green, X_blue])

# SVD分解
U, s, Vt = np.linalg.svd(A)

# 四个不同视角
fig, axes = plt.subplots(2, 2, subplot_kw={'projection': '3d'})
for ax, (elev, azim) in zip(axes.flat, views):
    ax.scatter(Y[:,0], Y[:,1], Y[:,2], c=colors)
    ax.view_init(elev=elev, azim=azim)`}</pre>
        </div>
      </div>
    </div>
  );
}
