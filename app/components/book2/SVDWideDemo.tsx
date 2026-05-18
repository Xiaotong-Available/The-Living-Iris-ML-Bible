'use client';

import React, { useState, useMemo } from 'react';

type StepType = 'original' | 'v-rotate' | 'vs-scale' | 'complete' | 'direct';
type ViewAngle = '3d' | 'xy' | 'xz' | 'yz';

export default function SVDWideDemo() {
  const [step, setStep] = useState<StepType>('original');
  const [viewAngle, setViewAngle] = useState<ViewAngle>('3d');

  // 矮胖矩阵 A = [[0,1,1], [1,1,0]] (2×3)
  const A = [[0, 1, 1], [1, 1, 0]];
  
  // SVD分解（图25的值）
  const sqrt6 = Math.sqrt(6);
  const sqrt3 = Math.sqrt(3);
  const sqrt2 = Math.sqrt(2);
  
  // U是2×2
  const U = [
    [-sqrt2/2, sqrt2/2],
    [sqrt2/2, sqrt2/2]
  ];
  
  // S是对角值，但矩阵形状是2×3
  const S_diag = [sqrt3, 1];  // 只有两个奇异值
  
  // V是3×3
  const V = [
    [sqrt6/6, sqrt2/2, sqrt3/3],
    [0, -sqrt2/2, sqrt3/3],
    [-sqrt6/6, 0, sqrt3/3]
  ];

  // 生成RGB立方体的三个外框线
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
    
    // 蓝色z面 (x=1, y=0, z变化)
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      faces.push({ x: 1, y: 0, z: t, color: '#3b82f6', origX: 1, origY: 0, origZ: t });
    }
    
    return faces;
  }, []);

  const transformedData = useMemo(() => {
    const transform3Dto3D = (p: {x: number; y: number; z: number}, matrix: number[][]): {x: number; y: number; z: number} => {
      const x = p.x * matrix[0][0] + p.y * matrix[0][1] + p.z * matrix[0][2];
      const y = p.x * matrix[1][0] + p.y * matrix[1][1] + p.z * matrix[1][2];
      const z = p.x * matrix[2][0] + p.y * matrix[2][1] + p.z * matrix[2][2];
      return { x, y, z };
    };

    const transform3Dto2D = (p: {x: number; y: number; z: number}, matrix: number[][]): {x: number; y: number} => {
      const x = p.x * matrix[0][0] + p.y * matrix[0][1] + p.z * matrix[0][2];
      const y = p.x * matrix[1][0] + p.y * matrix[1][1] + p.z * matrix[1][2];
      return { x, y };
    };

    if (step === 'original') {
      return cubeData;
    }

    // V^T (3×3)
    const Vt = [
      [V[0][0], V[1][0], V[2][0]],
      [V[0][1], V[1][1], V[2][1]],
      [V[0][2], V[1][2], V[2][2]]
    ];
    
    // Σ^T (3×2，但我们用对角元素构建)
    // A^T (3×2)
    const At = [[A[0][0], A[1][0]], [A[0][1], A[1][1]], [A[0][2], A[1][2]]];

    if (step === 'v-rotate') {
      // 3D → 3D
      return cubeData.map(p => {
        const rotated = transform3Dto3D(p, Vt);
        return { ...p, ...rotated };
      });
    } else if (step === 'vs-scale') {
      // 3D → 2D (V^T * Σ^T)
      // 先V^T旋转，再降维+缩放
      return cubeData.map(p => {
        const vRotated = transform3Dto3D(p, Vt);
        // Σ^T是3×2，第三列=0
        const x = vRotated.x * S_diag[0];
        const y = vRotated.y * S_diag[1];
        const z = 0;  // 降维到2D，z消失
        return { ...p, x, y, z };
      });
    } else if (step === 'complete' || step === 'direct') {
      // 完整变换或直接变换：3D → 2D
      return cubeData.map(p => {
        const result = transform3Dto2D(p, At);
        return { ...p, x: result.x, y: result.y, z: 0 };
      });
    }

    return cubeData;
  }, [cubeData, step]);

  const project = (x: number, y: number, z: number): [number, number] => {
    const scale = 60;
    const centerX = 250;
    const centerY = 250;

    switch (viewAngle) {
      case '3d':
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
        return '原始RGB立方体三条外框线';
      case 'v-rotate':
        return 'V^T旋转：在3D空间旋转坐标系';
      case 'vs-scale':
        return 'V^T·Σ^T：缩放+降维到2D（z=0）';
      case 'complete':
        return 'U·Σ·V^T：完整SVD，在2D平面旋转';
      case 'direct':
        return '直接变换A：从3D压缩到2D平面';
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-orange-800 mb-2">
          28.5 可视化2×3矮胖矩阵SVD（降维）
        </h3>
        <p className="text-sm text-orange-600">3D → 2D：三维旋转 → 缩放+投影 → 平面旋转</p>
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
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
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
              { key: 'original', label: '原始3D数据', color: 'slate' },
              { key: 'v-rotate', label: 'V^T 三维旋转', color: 'blue' },
              { key: 'vs-scale', label: 'V^T·Σ^T 降维到2D', color: 'indigo' },
              { key: 'complete', label: 'U·Σ·V^T 完成', color: 'orange' },
              { key: 'direct', label: '直接变换A（验证）', color: 'amber' },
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
          <svg width="500" height="500" viewBox="0 0 500 500" className="border-2 border-orange-200 rounded-lg">
            {/* 坐标轴 */}
            {viewAngle === '3d' && (
              <g opacity="0.3">
                <line x1="250" y1="500" x2="330" y2="500" stroke="#dc2626" strokeWidth="2" />
                <line x1="250" y1="500" x2="250" y2="420" stroke="#16a34a" strokeWidth="2" />
                <line x1="250" y1="500" x2="220" y2="470" stroke="#2563eb" strokeWidth="2" />
              </g>
            )}
            
            {/* 散点 */}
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
          <p className="text-sm font-semibold text-orange-800">{getStepDescription()}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-orange-800 mb-2">矮胖矩阵 A (2×3)</h4>
          <pre className="text-xs font-mono text-orange-700">
{`A = [[0, 1, 1],
     [1, 1, 0]]`}
          </pre>
          <p className="text-xs text-orange-600 mt-2">输入3D → 输出2D，降维映射</p>
        </div>
        
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-orange-800 mb-2">SVD矩阵维度</h4>
          <pre className="text-xs font-mono text-orange-700">
{`U: 2×2 (输出空间旋转)
Σ: 2×3 (缩放+降维)
V: 3×3 (输入空间旋转)

奇异值: σ₁=√3, σ₂=1`}
          </pre>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg p-4">
        <h4 className="text-sm font-bold text-orange-900 mb-2">📉 降维的几何意义</h4>
        <div className="text-xs text-orange-800 space-y-1">
          <p>• <strong>V^T：</strong>在输入3D空间旋转，找到主方向</p>
          <p>• <strong>Σ^T：</strong>缩放+投影（第三列=0），丢弃一个维度的信息</p>
          <p>• <strong>U：</strong>在2D平面旋转，完成最终布局</p>
          <p className="mt-2 text-orange-700">⚠️ Σ矩阵是2×3，第三列全0 → Z方向信息被丢弃（PCA原理）</p>
        </div>
      </div>

      <div className="mt-4 bg-orange-600 text-white rounded-lg p-4">
        <div className="text-xs font-mono">
          <div><strong>Python核心代码：</strong></div>
          <pre className="mt-2 text-amber-300">{`# RGB立方体三条外框线
X_red = np.column_stack([np.ones(n), np.linspace(0,1,n), np.zeros(n)])
X_green = np.column_stack([np.linspace(0,1,n), np.ones(n), np.zeros(n)])
X_blue = np.column_stack([np.ones(n), np.zeros(n), np.linspace(0,1,n)])
X = np.vstack([X_red, X_green, X_blue])  # n×3

# SVD分解
U, s, Vt = np.linalg.svd(A)  # A是2×3
# U: 2×2, s: [√3, 1], Vt: 3×3

# 分步变换
Y_v = X @ V      # n×3
Y_vs = Y_v @ np.diag(s)  # 需要Σ为2×3，第三列为0
Y = Y_vs @ U.T   # n×2，降维完成！

# 这就是PCA的数学基础`}</pre>
        </div>
      </div>
    </div>
  );
}
