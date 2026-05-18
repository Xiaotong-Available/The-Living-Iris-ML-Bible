'use client';

import React, { useState, useMemo } from 'react';

type ViewMode = 'column' | 'row' | 'data';
type StepType = 'original' | 'v-rotate' | 'vs-scale' | 'complete' | 'direct';

export default function SVD2x2Demo() {
  const [viewMode, setViewMode] = useState<ViewMode>('data');
  const [step, setStep] = useState<StepType>('original');

  // 固定矩阵 A = [[5/4, -3/4], [-3/4, 5/4]]
  const A = [[5/4, -3/4], [-3/4, 5/4]];
  
  // SVD分解：U, S, V
  const sqrt2 = Math.sqrt(2);
  const U = [[-sqrt2/2, sqrt2/2], [-sqrt2/2, -sqrt2/2]];
  const S = [[2, 0], [0, 0.5]];
  const V = [[-sqrt2/2, -sqrt2/2], [sqrt2/2, -sqrt2/2]];

  const gridData = useMemo(() => {
    // 生成11x11的正交网格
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
    const transform = (p: {x: number; y: number}, matrix: number[][]) => {
      const x = p.x * matrix[0][0] + p.y * matrix[0][1];
      const y = p.x * matrix[1][0] + p.y * matrix[1][1];
      return { x, y };
    };

    const matMul = (m1: number[][], m2: number[][]): number[][] => {
      return [
        [m1[0][0] * m2[0][0] + m1[0][1] * m2[1][0], m1[0][0] * m2[0][1] + m1[0][1] * m2[1][1]],
        [m1[1][0] * m2[0][0] + m1[1][1] * m2[1][0], m1[1][0] * m2[0][1] + m1[1][1] * m2[1][1]]
      ];
    };

    const transpose = (m: number[][]): number[][] => [[m[0][0], m[1][0]], [m[0][1], m[1][1]]];

    let matrix: number[][];
    switch (step) {
      case 'original':
        return gridData;
      case 'v-rotate':
        matrix = transpose(V);
        break;
      case 'vs-scale':
        matrix = matMul(transpose(V), transpose(S));
        break;
      case 'complete':
        matrix = matMul(matMul(transpose(V), transpose(S)), transpose(U));
        break;
      case 'direct':
        matrix = transpose(A);
        break;
    }

    return gridData.map(p => ({
      ...p,
      ...transform(p, matrix)
    }));
  }, [gridData, step]);

  const project = (x: number, y: number): [number, number] => {
    const scale = 15;
    return [250 + x * scale, 250 - y * scale];
  };

  // 获取当前步骤的说明文字
  const getStepDescription = () => {
    switch (step) {
      case 'original':
        return '原始11×11正交网格，颜色映射RdYlBu';
      case 'v-rotate':
        return 'V^T旋转：在输入空间旋转坐标系';
      case 'vs-scale':
        return 'V^T·Σ^T：旋转后沿主轴缩放（σ₁=2，σ₂=0.5）';
      case 'complete':
        return 'U·Σ·V^T：完整SVD，最后在输出空间旋转';
      case 'direct':
        return '直接变换A：验证SVD分解正确性';
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-purple-800 mb-2">
          28.2 可视化2×2方阵SVD
        </h3>
        <p className="text-sm text-purple-600">A = U·Σ·V^T 分解为三步：旋转 → 缩放 → 旋转</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-bold text-slate-700 mb-3">视角模式</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setViewMode('column')}
              className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                viewMode === 'column'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              }`}
            >
              列向量
            </button>
            <button
              onClick={() => setViewMode('row')}
              className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                viewMode === 'row'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              行向量
            </button>
            <button
              onClick={() => setViewMode('data')}
              className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                viewMode === 'data'
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
              }`}
            >
              数据矩阵
            </button>
          </div>
          <div className="mt-3 p-3 bg-slate-50 rounded-lg">
            <p className="text-xs text-slate-700">
              {viewMode === 'column' && '列向量：矩阵A将坐标轴基向量x映射到列向量y'}
              {viewMode === 'row' && '行向量：转置后看作行向量x^T映射到y^T'}
              {viewMode === 'data' && '数据矩阵：平面散点集X的列排成矩阵形式'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-bold text-slate-700 mb-3">SVD分解步骤</label>
          <div className="space-y-2">
            {[
              { key: 'original', label: '原始数据', color: 'slate' },
              { key: 'v-rotate', label: 'V^T 旋转', color: 'indigo' },
              { key: 'vs-scale', label: 'V^T·Σ^T 缩放', color: 'violet' },
              { key: 'complete', label: 'U·Σ·V^T 完成', color: 'purple' },
              { key: 'direct', label: '直接变换A（验证）', color: 'pink' },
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
          <svg width="500" height="500" viewBox="0 0 500 500" className="border-2 border-purple-200 rounded-lg">
            {/* 坐标轴 */}
            <line x1="0" y1="250" x2="500" y2="250" stroke="#ddd" strokeWidth="1" />
            <line x1="250" y1="0" x2="250" y2="500" stroke="#ddd" strokeWidth="1" />
            
            {/* 网格点 */}
            {transformedData.map((point, idx) => {
              const [x, y] = project(point.x, point.y);
              // 颜色映射：根据原始位置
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
          <p className="text-sm font-semibold text-purple-800">{getStepDescription()}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-purple-800 mb-2">矩阵 A</h4>
          <pre className="text-xs font-mono text-purple-700">
{`A = [[5/4, -3/4],
     [-3/4, 5/4]]`}
          </pre>
          <p className="text-xs text-purple-600 mt-2">对称矩阵，特征值=奇异值</p>
        </div>
        
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-purple-800 mb-2">SVD分解</h4>
          <pre className="text-xs font-mono text-purple-700">
{`U = [[-√2/2,  √2/2],
     [-√2/2, -√2/2]]
     
Σ = [[2,   0],
     [0, 0.5]]
     
V = U (对称矩阵)`}
          </pre>
        </div>
      </div>

      <div className="mt-6 bg-purple-600 text-white rounded-lg p-4">
        <div className="text-xs font-mono">
          <div><strong>Python核心代码：</strong></div>
          <pre className="mt-2 text-green-300">{`# 生成网格
x = np.linspace(-5, 5, 11)
X1, X2 = np.meshgrid(x, x)
X = np.column_stack([X1.ravel(), X2.ravel()])

# SVD分解
U, s, Vt = np.linalg.svd(A)

# 分步变换
Y_v = X @ V
Y_vs = Y_v @ np.diag(s)
Y_complete = Y_vs @ U.T  # = X @ A.T`}</pre>
        </div>
      </div>
    </div>
  );
}
