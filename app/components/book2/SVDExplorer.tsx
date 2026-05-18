'use client';

import React, { useState, useMemo } from 'react';

type MatrixType = '2x2' | '3x3' | '3x2-tall' | '2x3-wide';
type StepType = 'original' | 'v-rotate' | 'vs-scale' | 'vsu-complete' | 'direct';

export default function SVDExplorer() {
  const [matrixType, setMatrixType] = useState<MatrixType>('2x2');
  const [step, setStep] = useState<StepType>('original');

  const { gridPoints, transformedPoints, svdInfo, is3D } = useMemo(() => {
    let A: number[][];
    let inputDim: number;
    let outputDim: number;
    let gridSize = 11;
    
    // 定义不同类型的矩阵
    switch (matrixType) {
      case '2x2':
        A = [[1.25, -0.75], [-0.75, 1.25]];
        inputDim = 2;
        outputDim = 2;
        break;
      case '3x3':
        A = [[0, 1, 1], [1, 0, 1], [-1, -1, 0]];
        inputDim = 3;
        outputDim = 3;
        break;
      case '3x2-tall':
        A = [[0, 1], [1, 1], [1, 0]];
        inputDim = 2;
        outputDim = 3;
        break;
      case '2x3-wide':
        A = [[0, 1, 1], [1, 1, 0]];
        inputDim = 3;
        outputDim = 2;
        break;
    }

    // 生成输入空间的网格点
    const points: number[][] = [];
    if (inputDim === 2) {
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          const x = -5 + (10 * i) / (gridSize - 1);
          const y = -5 + (10 * j) / (gridSize - 1);
          points.push([x, y]);
        }
      }
    } else {
      // 3D: 单位立方体的三个面
      const num = 7;
      for (let face = 0; face < 3; face++) {
        for (let i = 0; i < num; i++) {
          const t = i / (num - 1);
          if (face === 0) points.push([t, 1, 0]); // x面
          if (face === 1) points.push([1, t, 0]); // y面
          if (face === 2) points.push([1, 0, t]); // z面
        }
      }
    }

    // SVD分解（简化计算，使用预定义值）
    let U: number[][], S: number[][], V: number[][];
    
    if (matrixType === '2x2') {
      const sqrt2 = Math.sqrt(2);
      U = [[sqrt2/2, sqrt2/2], [-sqrt2/2, sqrt2/2]];
      S = [[2, 0], [0, 0.5]];
      V = U;
    } else if (matrixType === '3x3') {
      const sqrt2 = Math.sqrt(2), sqrt6 = Math.sqrt(6), sqrt3 = Math.sqrt(3);
      U = [[sqrt2/2, sqrt6/6, sqrt3/3], [-sqrt2/2, sqrt6/6, sqrt3/3], [0, sqrt6/3, -sqrt3/3]];
      S = [[1, 0, 0], [0, 1, 0], [0, 0, 2]];
      V = [[-sqrt2/2, -sqrt6/6, sqrt3/3], [sqrt2/2, -sqrt6/6, sqrt3/3], [0, sqrt6/3, sqrt3/3]];
    } else if (matrixType === '3x2-tall') {
      const sqrt2 = Math.sqrt(2), sqrt6 = Math.sqrt(6), sqrt3 = Math.sqrt(3);
      U = [[sqrt2/2, sqrt6/6], [0, sqrt6/3], [-sqrt2/2, sqrt6/6]];
      S = [[sqrt3, 0], [0, 1], [0, 0]];
      V = [[-sqrt2/2, sqrt2/2], [sqrt2/2, sqrt2/2]];
    } else { // 2x3-wide
      const sqrt2 = Math.sqrt(2), sqrt6 = Math.sqrt(6), sqrt3 = Math.sqrt(3);
      U = [[-sqrt2/2, sqrt2/2], [sqrt2/2, sqrt2/2]];
      S = [[sqrt3, 0, 0], [0, 1, 0]];
      V = [[sqrt2/2, sqrt6/6], [0, sqrt6/3], [-sqrt2/2, sqrt6/6]];
    }

    // 矩阵乘法
    const matMul = (a: number[][], b: number[][]): number[][] => {
      const result: number[][] = [];
      for (let i = 0; i < a.length; i++) {
        result[i] = [];
        for (let j = 0; j < b[0].length; j++) {
          let sum = 0;
          for (let k = 0; k < a[0].length; k++) {
            sum += a[i][k] * b[k][j];
          }
          result[i][j] = sum;
        }
      }
      return result;
    };

    const transpose = (m: number[][]): number[][] => {
      return m[0].map((_, i) => m.map(row => row[i]));
    };

    // 应用变换
    const applyTransform = (point: number[], matrix: number[][]): number[] => {
      return matrix.map(row => 
        row.reduce((sum, val, i) => sum + val * point[i], 0)
      );
    };

    let transformed: number[][];
    switch (step) {
      case 'original':
        transformed = points;
        break;
      case 'v-rotate':
        transformed = points.map(p => applyTransform(p, transpose(V)));
        break;
      case 'vs-scale':
        const VS = matMul(transpose(V), transpose(S));
        transformed = points.map(p => applyTransform(p, VS));
        break;
      case 'vsu-complete':
        const VSU = matMul(matMul(transpose(V), transpose(S)), transpose(U));
        transformed = points.map(p => applyTransform(p, VSU));
        break;
      case 'direct':
        transformed = points.map(p => applyTransform(p, transpose(A)));
        break;
    }

    return {
      gridPoints: points,
      transformedPoints: transformed,
      svdInfo: { U, S, V, A },
      is3D: outputDim === 3 || (step !== 'original' && step !== 'v-rotate' && matrixType === '3x2-tall')
    };
  }, [matrixType, step]);

  // 2D/3D投影函数
  const project2D = (point: number[]): [number, number] => {
    if (point.length === 2) {
      return [point[0] * 15 + 200, 200 - point[1] * 15];
    } else {
      // 3D等距投影到2D
      const scale = 25;
      const x = (point[0] - point[2] * 0.5) * scale + 200;
      const y = (point[1] - point[2] * 0.5) * scale + 200;
      return [x, 400 - y];
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🔢 SVD奇异值分解可视化</h3>
        <p className="text-slate-600 text-sm">
          A = U·Σ·V^T，通过三步骤揭示矩阵的几何本质
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">矩阵类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { setMatrixType('2x2'); setStep('original'); }} className={`px-3 py-2 rounded text-sm ${matrixType === '2x2' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                2×2 方阵
              </button>
              <button onClick={() => { setMatrixType('3x3'); setStep('original'); }} className={`px-3 py-2 rounded text-sm ${matrixType === '3x3' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>
                3×3 方阵
              </button>
              <button onClick={() => { setMatrixType('3x2-tall'); setStep('original'); }} className={`px-3 py-2 rounded text-sm ${matrixType === '3x2-tall' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                3×2 细高
              </button>
              <button onClick={() => { setMatrixType('2x3-wide'); setStep('original'); }} className={`px-3 py-2 rounded text-sm ${matrixType === '2x3-wide' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>
                2×3 矮胖
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">分解步骤</label>
            <div className="space-y-2">
              <button onClick={() => setStep('original')} className={`w-full px-3 py-2 rounded text-sm ${step === 'original' ? 'bg-slate-500 text-white' : 'bg-slate-100 text-slate-700'}`}>
                原始数据
              </button>
              <button onClick={() => setStep('v-rotate')} className={`w-full px-3 py-2 rounded text-sm ${step === 'v-rotate' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                步骤1: V旋转
              </button>
              <button onClick={() => setStep('vs-scale')} className={`w-full px-3 py-2 rounded text-sm ${step === 'vs-scale' ? 'bg-violet-500 text-white' : 'bg-violet-100 text-violet-700'}`}>
                步骤2: V旋转 + Σ缩放
              </button>
              <button onClick={() => setStep('vsu-complete')} className={`w-full px-3 py-2 rounded text-sm ${step === 'vsu-complete' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                步骤3: 完整SVD (U·Σ·V^T)
              </button>
              <button onClick={() => setStep('direct')} className={`w-full px-3 py-2 rounded text-sm ${step === 'direct' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'}`}>
                对比: 直接变换 (A)
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">当前状态</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>矩阵维度:</strong> {matrixType === '2x2' ? '2×2' : matrixType === '3x3' ? '3×3' : matrixType === '3x2-tall' ? '3×2 (2D→3D)' : '2×3 (3D→2D)'}</p>
            <p><strong>当前步骤:</strong> {
              step === 'original' ? '原始数据' :
              step === 'v-rotate' ? 'V旋转（输入空间坐标系旋转）' :
              step === 'vs-scale' ? 'V旋转 + Σ缩放（沿主轴拉伸）' :
              step === 'vsu-complete' ? 'U·Σ·V^T（完整SVD分解）' :
              '直接应用矩阵A'
            }</p>
            {(step === 'vsu-complete' || step === 'direct') && (
              <p className="text-xs text-green-700 mt-2">✓ SVD分解结果应与直接变换完全一致</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="0" y1="200" x2="400" y2="200" stroke="#ddd" strokeWidth="1" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="#ddd" strokeWidth="1" />

          {/* 网格点 */}
          {transformedPoints.map((point, idx) => {
            const [x, y] = project2D(point);
            const origPoint = gridPoints[idx];
            const hue = is3D ? 
              (origPoint.length === 3 ? (origPoint[0] + origPoint[1] + origPoint[2]) / 3 * 120 : 
              (origPoint[0] + origPoint[1]) / 10 * 180) :
              (origPoint[0] + origPoint[1]) / 10 * 180;
            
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

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="font-semibold text-indigo-900 mb-2">🔄 V旋转</h4>
          <p className="text-sm text-indigo-800">
            在输入空间中旋转坐标系，
            找到数据的主方向。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">📏 Σ缩放</h4>
          <p className="text-sm text-purple-800">
            沿主轴方向缩放，
            奇异值决定拉伸/压缩程度。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-violet-900 mb-2">🔄 U旋转</h4>
          <p className="text-sm text-violet-800">
            在输出空间中旋转坐标系，
            完成最终变换。
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 关键洞察：</strong>
          {matrixType === '2x2' && ' 方阵SVD将任意2D线性变换分解为：旋转→缩放→旋转。'}
          {matrixType === '3x3' && ' 3D空间的线性变换也遵循相同模式：旋转→缩放→旋转。'}
          {matrixType === '3x2-tall' && ' 细高矩阵实现升维：2D旋转→缩放+补零(升到3D)→3D旋转。'}
          {matrixType === '2x3-wide' && ' 矮胖矩阵实现降维：3D旋转→缩放+投影(降到2D)→2D旋转。'}
        </p>
      </div>
    </div>
  );
}
