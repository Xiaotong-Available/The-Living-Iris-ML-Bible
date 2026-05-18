'use client';

import React, { useState, useMemo } from 'react';

type MatrixType = 'ellipse-up' | 'ellipse-up-rot' | 'ellipse-down' | 'ellipse-down-rot' 
  | 'valley' | 'ridge' | 'hyperbolic' | 'hyperbolic-rot';

export default function RayleighQuotient2DExplorer() {
  const [matrixType, setMatrixType] = useState<MatrixType>('ellipse-up');
  const [viewMode, setViewMode] = useState<'contour' | 'polar'>('contour');

  const { Q, eigenvalues, eigenvectors, description, polarFunc } = useMemo(() => {
    let matrix: number[][];
    let desc: string;
    let polar: string;
    
    switch (matrixType) {
      case 'ellipse-up':
        matrix = [[1, 0], [0, 2]];
        desc = '开口朝上正椭圆面（正定）';
        polar = 'sin²(θ) + 1';
        break;
      case 'ellipse-up-rot':
        matrix = [[1.5, 0.5], [0.5, 1.5]];
        desc = '开口朝上旋转椭圆面（正定）';
        polar = '0.5·sin(2θ) + 1.5';
        break;
      case 'ellipse-down':
        matrix = [[-1, 0], [0, -2]];
        desc = '开口朝下正椭圆面（负定）';
        polar = 'cos²(θ) - 2';
        break;
      case 'ellipse-down-rot':
        matrix = [[-1.5, -0.5], [-0.5, -1.5]];
        desc = '开口朝下旋转椭圆面（负定）';
        polar = '-0.5·sin(2θ) - 1.5';
        break;
      case 'valley':
        matrix = [[1, -1], [-1, 1]];
        desc = '旋转山谷（半正定）';
        polar = '1 - sin(2θ)';
        break;
      case 'ridge':
        matrix = [[-1, 1], [1, -1]];
        desc = '旋转山脊（半负定）';
        polar = 'sin(2θ) - 1';
        break;
      case 'hyperbolic':
        matrix = [[1, 0], [0, -1]];
        desc = '双曲面（不定）';
        polar = 'cos(2θ)';
        break;
      case 'hyperbolic-rot':
        matrix = [[0, 2], [2, 0]];
        desc = '旋转双曲面（不定）';
        polar = '2·sin(2θ)';
        break;
    }

    // 计算特征值和特征向量
    const trace = matrix[0][0] + matrix[1][1];
    const det = matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    const discriminant = trace * trace - 4 * det;
    const lambda1 = (trace + Math.sqrt(discriminant)) / 2;
    const lambda2 = (trace - Math.sqrt(discriminant)) / 2;

    // 简化的特征向量计算
    let v1: [number, number], v2: [number, number];
    if (Math.abs(matrix[0][1]) < 0.001) {
      v1 = [1, 0];
      v2 = [0, 1];
    } else {
      const angle = Math.atan2(2 * matrix[0][1], matrix[0][0] - matrix[1][1]) / 2;
      v1 = [Math.cos(angle), Math.sin(angle)];
      v2 = [-Math.sin(angle), Math.cos(angle)];
    }

    return {
      Q: matrix,
      eigenvalues: [lambda1, lambda2],
      eigenvectors: [v1, v2],
      description: desc,
      polarFunc: polar
    };
  }, [matrixType]);

  // 计算瑞利商
  const rayleighQuotient = (x1: number, x2: number): number => {
    const numerator = Q[0][0] * x1 * x1 + 2 * Q[0][1] * x1 * x2 + Q[1][1] * x2 * x2;
    const denominator = x1 * x1 + x2 * x2;
    return numerator / denominator;
  };

  // 生成等高线数据
  const contourData = useMemo(() => {
    const points: Array<{ x: number; y: number; value: number }> = [];
    const gridSize = 40;
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = -2 + (4 * i) / (gridSize - 1);
        const y = -2 + (4 * j) / (gridSize - 1);
        if (x * x + y * y > 0.01) {
          const value = rayleighQuotient(x, y);
          points.push({ x, y, value });
        }
      }
    }
    return points;
  }, [Q]);

  // 极坐标数据
  const polarData = useMemo(() => {
    const points: Array<{ theta: number; value: number; x: number; y: number }> = [];
    const numPoints = 100;
    for (let i = 0; i < numPoints; i++) {
      const theta = (2 * Math.PI * i) / numPoints;
      const x = Math.cos(theta);
      const y = Math.sin(theta);
      const value = rayleighQuotient(x, y);
      points.push({ theta, value, x, y });
    }
    return points;
  }, [Q]);

  const getColor = (value: number): string => {
    const minVal = Math.min(...eigenvalues);
    const maxVal = Math.max(...eigenvalues);
    const normalized = (value - minVal) / (maxVal - minVal);
    
    // RdYlBu_r色谱
    if (normalized < 0.5) {
      const t = normalized * 2;
      const r = Math.round(255 * (1 - t * 0.5));
      const g = Math.round(255 * (0.5 + t * 0.5));
      const b = Math.round(255 * (0.5 + t * 0.5));
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      const t = (normalized - 0.5) * 2;
      const r = Math.round(255 * (0.5 - t * 0.5));
      const g = Math.round(255 * (0.5 - t * 0.5));
      const b = Math.round(255 * (1 - t * 0.2));
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📈 二元瑞利商可视化</h3>
        <p className="text-slate-600 text-sm">
          R(x) = x^T Q x / x^T x，观察不同矩阵Q如何影响瑞利商的形状
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">矩阵类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setMatrixType('ellipse-up')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'ellipse-up' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>
                正椭圆面↑
              </button>
              <button onClick={() => setMatrixType('ellipse-up-rot')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'ellipse-up-rot' ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-700'}`}>
                旋转椭圆↑
              </button>
              <button onClick={() => setMatrixType('ellipse-down')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'ellipse-down' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>
                正椭圆面↓
              </button>
              <button onClick={() => setMatrixType('ellipse-down-rot')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'ellipse-down-rot' ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-700'}`}>
                旋转椭圆↓
              </button>
              <button onClick={() => setMatrixType('valley')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'valley' ? 'bg-cyan-500 text-white' : 'bg-cyan-100 text-cyan-700'}`}>
                山谷
              </button>
              <button onClick={() => setMatrixType('ridge')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'ridge' ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-700'}`}>
                山脊
              </button>
              <button onClick={() => setMatrixType('hyperbolic')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'hyperbolic' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                双曲面
              </button>
              <button onClick={() => setMatrixType('hyperbolic-rot')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'hyperbolic-rot' ? 'bg-violet-500 text-white' : 'bg-violet-100 text-violet-700'}`}>
                旋转双曲面
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">视图模式</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setViewMode('contour')} className={`px-3 py-2 rounded text-sm ${viewMode === 'contour' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                等高线视图
              </button>
              <button onClick={() => setViewMode('polar')} className={`px-3 py-2 rounded text-sm ${viewMode === 'polar' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                极坐标视图
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">{description}</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>矩阵Q:</strong> [[{Q[0][0]}, {Q[0][1]}], [{Q[1][0]}, {Q[1][1]}]]</p>
            <p><strong>特征值:</strong> λ₁ = {eigenvalues[0].toFixed(2)}, λ₂ = {eigenvalues[1].toFixed(2)}</p>
            <p><strong>瑞利商范围:</strong> [{Math.min(...eigenvalues).toFixed(2)}, {Math.max(...eigenvalues).toFixed(2)}]</p>
            {viewMode === 'polar' && (
              <p className="mt-2"><strong>极坐标形式:</strong> f(θ) = {polarFunc}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        {viewMode === 'contour' ? (
          <svg width="400" height="400" viewBox="-200 -200 400 400" className="border border-slate-300 rounded-lg bg-white">
            {/* 坐标轴 */}
            <line x1="-200" y1="0" x2="200" y2="0" stroke="#ddd" strokeWidth="1" />
            <line x1="0" y1="-200" x2="0" y2="200" stroke="#ddd" strokeWidth="1" />

            {/* 等高线点 */}
            {contourData.map((point, idx) => (
              <circle
                key={idx}
                cx={point.x * 50}
                cy={-point.y * 50}
                r="2"
                fill={getColor(point.value)}
                opacity="0.6"
              />
            ))}

            {/* 单位圆 */}
            <circle cx="0" cy="0" r="50" fill="none" stroke="#333" strokeWidth="2" />

            {/* 特征向量 */}
            {eigenvectors.map((v, idx) => (
              <line
                key={idx}
                x1="0"
                y1="0"
                x2={v[0] * 50}
                y2={-v[1] * 50}
                stroke="#000"
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />
            ))}

            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#000" />
              </marker>
            </defs>
          </svg>
        ) : (
          <div className="flex gap-4">
            <svg width="200" height="200" viewBox="-100 -100 200 200" className="border border-slate-300 rounded-lg bg-white">
              {/* 单位圆上的点，颜色映射 */}
              {polarData.map((point, idx) => (
                <circle
                  key={idx}
                  cx={point.x * 80}
                  cy={-point.y * 80}
                  r="3"
                  fill={getColor(point.value)}
                />
              ))}
              <circle cx="0" cy="0" r="80" fill="none" stroke="#333" strokeWidth="1" />
            </svg>

            <svg width="300" height="200" viewBox="0 0 300 200" className="border border-slate-300 rounded-lg bg-white">
              {/* 坐标轴 */}
              <line x1="0" y1="100" x2="300" y2="100" stroke="#ddd" strokeWidth="1" />
              
              {/* 特征值范围阴影 */}
              <rect
                x="0"
                y={100 - Math.max(...eigenvalues) * 30}
                width="300"
                height={(Math.max(...eigenvalues) - Math.min(...eigenvalues)) * 30}
                fill="#DEEAF6"
                opacity="0.5"
              />

              {/* 曲线 */}
              <polyline
                points={polarData.map((p, i) => `${(i / polarData.length) * 300},${100 - p.value * 30}`).join(' ')}
                fill="none"
                stroke="#2563eb"
                strokeWidth="2"
              />

              {/* 刻度标签 */}
              <text x="10" y="15" fontSize="10" fill="#666">θ: 0 → 2π</text>
            </svg>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">🔵 正定/负定</h4>
          <p className="text-sm text-green-800">
            所有特征值同号，椭圆面。
            瑞利商始终为正或负。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">⭕ 半正定/半负定</h4>
          <p className="text-sm text-cyan-800">
            有零特征值，山谷或山脊。
            某方向瑞利商为0。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔄 不定</h4>
          <p className="text-sm text-purple-800">
            特征值有正有负，双曲面。
            瑞利商可正可负。
          </p>
        </div>
      </div>
    </div>
  );
}
