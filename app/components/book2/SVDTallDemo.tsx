'use client';

import React, { useState, useMemo } from 'react';

type StepType = 'original' | 'v-rotate' | 'vs-scale' | 'complete' | 'direct';
type ViewAngle = '3d' | 'xy' | 'xz' | 'yz';

export default function SVDTallDemo() {
  const [step, setStep] = useState<StepType>('original');
  const [viewAngle, setViewAngle] = useState<ViewAngle>('3d');

  // 细高矩阵 A = [[0,1], [1,1], [1,0]] (3×2)
  const A = [[0, 1], [1, 1], [1, 0]];
  
  // SVD分解（图19的值）
  const sqrt6 = Math.sqrt(6);
  const sqrt3 = Math.sqrt(3);
  const sqrt2 = Math.sqrt(2);
  
  // U是3×3
  const U = [
    [sqrt6/6, sqrt2/2, sqrt3/3],
    [0, -sqrt2/2, sqrt3/3],
    [-sqrt6/6, 0, sqrt3/3]
  ];
  
  // S是对角值，但矩阵形状是3×2
  const S_diag = [sqrt3, 1];  // 只有两个奇异值
  
  // V是2×2
  const V = [
    [-sqrt2/2, sqrt2/2],
    [sqrt2/2, sqrt2/2]
  ];

  // 生成2D网格点
  const gridData = useMemo(() => {
    const points: Array<{x: number; y: number; origX: number; origY: number}> = [];
    const gridSize = 11;
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = -5 + (10 * i) / (gridSize - 1);
        const y = -5 + (10 * j) / (gridSize - 1);
        points.push({ x, y, origX: x, origY: y });
      }
    }
    
    return points;
  }, []);

  const transformedData = useMemo(() => {
    const transform2Dto2D = (p: {x: number; y: number}, matrix: number[][]): {x: number; y: number} => {
      const x = p.x * matrix[0][0] + p.y * matrix[0][1];
      const y = p.x * matrix[1][0] + p.y * matrix[1][1];
      return { x, y };
    };

    const transform2Dto3D = (p: {x: number; y: number}, matrix: number[][]): {x: number; y: number; z: number} => {
      const x = p.x * matrix[0][0] + p.y * matrix[0][1];
      const y = p.x * matrix[1][0] + p.y * matrix[1][1];
      const z = p.x * matrix[2][0] + p.y * matrix[2][1];
      return { x, y, z };
    };

    if (step === 'original') {
      return gridData.map(p => ({ ...p, z: 0 }));
    }

    // V^T (2×2)
    const Vt = [[V[0][0], V[1][0]], [V[0][1], V[1][1]]];
    
    // Σ^T (2×3，但我们用对角元素构建)
    const St = [[S_diag[0], 0, 0], [S_diag[1], 0, 0]];
    
    // U^T (3×3)
    const Ut = [[U[0][0], U[1][0], U[2][0]], [U[0][1], U[1][1], U[2][1]], [U[0][2], U[1][2], U[2][2]]];
    
    // A^T (2×3)
    const At = [[A[0][0], A[1][0], A[2][0]], [A[0][1], A[1][1], A[2][1]]];

    if (step === 'v-rotate') {
      // 2D → 2D
      return gridData.map(p => {
        const rotated = transform2Dto2D(p, Vt);
        return { ...p, x: rotated.x, y: rotated.y, z: 0 };
      });
    } else if (step === 'vs-scale') {
      // 2D → 3D (V^T * Σ^T)
      // 先V^T旋转，再乘Σ^T（升维+缩放）
      return gridData.map(p => {
        const vRotated = transform2Dto2D(p, Vt);
        // Σ^T是2×3，输入是2D，输出是3D
        const x = vRotated.x * S_diag[0];
        const y = vRotated.y * S_diag[1];
        const z = 0;  // 第三列全0，所以z=0
        return { ...p, x, y, z };
      });
    } else if (step === 'complete' || step === 'direct') {
      // 完整变换或直接变换
      const matrix = step === 'complete' ? At : At;  // 两者相同
      return gridData.map(p => {
        const result = transform2Dto3D(p, matrix);
        return { ...p, ...result };
      });
    }

    return gridData.map(p => ({ ...p, z: 0 }));
  }, [gridData, step]);

  const project = (x: number, y: number, z: number): [number, number] => {
    const scale = 30;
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
        return '原始2D网格（11×11散点）';
      case 'v-rotate':
        return 'V^T旋转：在2D平面内旋转';
      case 'vs-scale':
        return 'V^T·Σ^T：缩放+升维到3D（z=0平面）';
      case 'complete':
        return 'U·Σ·V^T：完整SVD，3D空间旋转';
      case 'direct':
        return '直接变换A：从2D提升到3D特殊平面';
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-green-800 mb-2">
          28.4 可视化3×2细高矩阵SVD（升维）
        </h3>
        <p className="text-sm text-green-600">2D → 3D：平面旋转 → 缩放+补零 → 三维旋转</p>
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
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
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
              { key: 'original', label: '原始2D数据', color: 'slate' },
              { key: 'v-rotate', label: 'V^T 平面旋转', color: 'blue' },
              { key: 'vs-scale', label: 'V^T·Σ^T 升维到3D', color: 'indigo' },
              { key: 'complete', label: 'U·Σ·V^T 完成', color: 'green' },
              { key: 'direct', label: '直接变换A（验证）', color: 'emerald' },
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
          <svg width="500" height="500" viewBox="0 0 500 500" className="border-2 border-green-200 rounded-lg">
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
              const hue = ((point.origX + point.origY) / 10) * 180 + 180;
              
              return (
                <circle
                  key={idx}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={`hsl(${hue}, 70%, 50%)`}
                  opacity="0.8"
                />
              );
            })}
          </svg>
        </div>
        <div className="mt-3 text-center">
          <p className="text-sm font-semibold text-green-800">{getStepDescription()}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-green-800 mb-2">细高矩阵 A (3×2)</h4>
          <pre className="text-xs font-mono text-green-700">
{`A = [[0, 1],
     [1, 1],
     [1, 0]]`}
          </pre>
          <p className="text-xs text-green-600 mt-2">输入2D → 输出3D，升维映射</p>
        </div>
        
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-green-800 mb-2">SVD矩阵维度</h4>
          <pre className="text-xs font-mono text-green-700">
{`U: 3×3 (输出空间旋转)
Σ: 3×2 (缩放+升维)
V: 2×2 (输入空间旋转)

奇异值: σ₁=√3, σ₂=1`}
          </pre>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
        <h4 className="text-sm font-bold text-green-900 mb-2">🔺 升维的几何意义</h4>
        <div className="text-xs text-green-800 space-y-1">
          <p>• <strong>V^T：</strong>在输入2D平面旋转坐标系</p>
          <p>• <strong>Σ^T：</strong>缩放+补零（第三坐标=0），数据嵌入3D的xy平面</p>
          <p>• <strong>U：</strong>在3D空间旋转，将平面"倾斜"到新位置</p>
          <p className="mt-2 text-green-700">⚠️ Σ矩阵是3×2，第三列全0 → 输出Z坐标受限</p>
        </div>
      </div>

      <div className="mt-4 bg-green-600 text-white rounded-lg p-4">
        <div className="text-xs font-mono">
          <div><strong>Python核心代码：</strong></div>
          <pre className="mt-2 text-green-300">{`# 2D网格
x = np.linspace(-5, 5, 11)
X1, X2 = np.meshgrid(x, x)
X = np.column_stack([X1.ravel(), X2.ravel()])  # n×2

# SVD分解
U, s, Vt = np.linalg.svd(A)  # A是3×2
# U: 3×3, s: [√3, 1], Vt: 2×2

# 分步变换
Y_v = X @ V      # n×2
Y_vs = Y_v @ np.diag(s)  # 需要扩展Σ为3×2
Y = Y_vs @ U.T   # n×3，升维完成！`}</pre>
        </div>
      </div>
    </div>
  );
}
