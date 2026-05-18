'use client';

import React, { useState, useMemo } from 'react';

type MatrixType = 'positive-definite' | 'semi-positive' | 'negative-definite' | 'semi-negative'
  | 'indefinite-1' | 'indefinite-2' | 'indefinite-3' | 'indefinite-4';

export default function RayleighQuotient3DExplorer() {
  const [matrixType, setMatrixType] = useState<MatrixType>('positive-definite');

  const { Q, eigenvalues, description, range } = useMemo(() => {
    let matrix: number[][];
    let desc: string;
    let eigenvals: [number, number, number];
    
    switch (matrixType) {
      case 'positive-definite':
        matrix = [[1, 0, 0], [0, 2, 0], [0, 0, 3]];
        eigenvals = [1, 2, 3];
        desc = '正定矩阵';
        break;
      case 'semi-positive':
        matrix = [[1, 0, 0], [0, 0, 0], [0, 0, 3]];
        eigenvals = [0, 1, 3];
        desc = '半正定矩阵';
        break;
      case 'negative-definite':
        matrix = [[-1, 0, 0], [0, -2, 0], [0, 0, -3]];
        eigenvals = [-3, -2, -1];
        desc = '负定矩阵';
        break;
      case 'semi-negative':
        matrix = [[-1, 0, 0], [0, 0, 0], [0, 0, -3]];
        eigenvals = [-3, -1, 0];
        desc = '半负定矩阵';
        break;
      case 'indefinite-1':
        matrix = [[0, 1, 0], [1, 0, 0], [0, 0, 0]];
        eigenvals = [-1, 0, 1];
        desc = '不定矩阵（一个零特征值）';
        break;
      case 'indefinite-2':
        matrix = [[1, 0, 0], [0, -2, 0], [0, 0, 3]];
        eigenvals = [-2, 1, 3];
        desc = '不定矩阵';
        break;
      case 'indefinite-3':
        matrix = [[1, 0, 0], [0, 1, 0], [0, 0, -1]];
        eigenvals = [-1, 1, 1];
        desc = '不定矩阵（两个相等特征值）';
        break;
      case 'indefinite-4':
        matrix = [[1, 0, 0], [0, 0, 0], [0, 0, -1]];
        eigenvals = [-1, 0, 1];
        desc = '不定矩阵（对称零特征值）';
        break;
    }

    const minVal = Math.min(...eigenvals);
    const maxVal = Math.max(...eigenvals);

    return {
      Q: matrix,
      eigenvalues: eigenvals,
      description: desc,
      range: [minVal, maxVal] as [number, number]
    };
  }, [matrixType]);

  // 生成球面数据（简化版）
  const sphereData = useMemo(() => {
    const points: Array<{ x: number; y: number; z: number; value: number; theta: number; phi: number }> = [];
    const thetaSteps = 20;
    const phiSteps = 40;

    for (let i = 0; i <= thetaSteps; i++) {
      for (let j = 0; j <= phiSteps; j++) {
        const theta = (Math.PI * i) / thetaSteps;
        const phi = (2 * Math.PI * j) / phiSteps;
        
        const x = Math.sin(theta) * Math.cos(phi);
        const y = Math.sin(theta) * Math.sin(phi);
        const z = Math.cos(theta);

        // 计算瑞利商 x^T Q x（单位球面上，||x||=1）
        const value = Q[0][0] * x * x + Q[1][1] * y * y + Q[2][2] * z * z +
                     2 * Q[0][1] * x * y + 2 * Q[0][2] * x * z + 2 * Q[1][2] * y * z;

        points.push({ x, y, z, value, theta, phi });
      }
    }
    return points;
  }, [Q]);

  const getColor = (value: number): string => {
    const normalized = (value - range[0]) / (range[1] - range[0]);
    
    // RdYlBu_r色谱
    if (normalized < 0.5) {
      const t = normalized * 2;
      const r = Math.round(255 * (1 - t * 0.3));
      const g = Math.round(100 + 155 * t);
      const b = Math.round(100 + 155 * t);
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      const t = (normalized - 0.5) * 2;
      const r = Math.round(255 * (0.7 - t * 0.6));
      const g = Math.round(255 * (0.7 - t * 0.6));
      const b = Math.round(200 + 55 * (1 - t));
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  // 3D到2D投影（等距投影）
  const project = (x: number, y: number, z: number): [number, number] => {
    const scale = 80;
    const px = (x - z * 0.5) * scale + 200;
    const py = (y - z * 0.5) * scale + 200;
    return [px, 400 - py];
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌐 三元瑞利商在单位球面上</h3>
        <p className="text-slate-600 text-sm">
          在单位球面上：R(x) = x^T Q x（因为||x||=1），用颜色映射瑞利商值
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">矩阵类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setMatrixType('positive-definite')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'positive-definite' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>
                正定
              </button>
              <button onClick={() => setMatrixType('semi-positive')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'semi-positive' ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-700'}`}>
                半正定
              </button>
              <button onClick={() => setMatrixType('negative-definite')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'negative-definite' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>
                负定
              </button>
              <button onClick={() => setMatrixType('semi-negative')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'semi-negative' ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-700'}`}>
                半负定
              </button>
              <button onClick={() => setMatrixType('indefinite-1')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'indefinite-1' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                不定-1
              </button>
              <button onClick={() => setMatrixType('indefinite-2')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'indefinite-2' ? 'bg-violet-500 text-white' : 'bg-violet-100 text-violet-700'}`}>
                不定-2
              </button>
              <button onClick={() => setMatrixType('indefinite-3')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'indefinite-3' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                不定-3
              </button>
              <button onClick={() => setMatrixType('indefinite-4')} className={`px-2 py-1.5 rounded text-xs ${matrixType === 'indefinite-4' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                不定-4
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">{description}</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>特征值:</strong> λ₁={eigenvalues[0]}, λ₂={eigenvalues[1]}, λ₃={eigenvalues[2]}</p>
            <p><strong>瑞利商范围:</strong> [{range[0]}, {range[1]}]</p>
            <p className="mt-2 text-xs text-blue-600">
              球面上每个点的颜色表示该方向的瑞利商值
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴参考线 */}
          <line x1="0" y1="200" x2="400" y2="200" stroke="#eee" strokeWidth="0.5" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="#eee" strokeWidth="0.5" />

          {/* 球面点（等距投影） */}
          {sphereData.map((point, idx) => {
            const [px, py] = project(point.x, point.y, point.z);
            return (
              <circle
                key={idx}
                cx={px}
                cy={py}
                r="2"
                fill={getColor(point.value)}
                opacity="0.7"
              />
            );
          })}

          {/* 坐标轴 */}
          <line x1="200" y1="200" x2="280" y2="200" stroke="#dc2626" strokeWidth="2" />
          <line x1="200" y1="200" x2="200" y2="120" stroke="#16a34a" strokeWidth="2" />
          <line x1="200" y1="200" x2="160" y2="160" stroke="#2563eb" strokeWidth="2" />
          
          <text x="285" y="205" fontSize="12" fill="#dc2626">x</text>
          <text x="205" y="115" fontSize="12" fill="#16a34a">y</text>
          <text x="145" y="155" fontSize="12" fill="#2563eb">z</text>
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">✅ 正定/半正定</h4>
          <p className="text-sm text-green-800">
            瑞利商≥0，球面颜色偏暖色。
            半正定时某方向值为0（冷色）。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">❌ 负定/半负定</h4>
          <p className="text-sm text-red-800">
            瑞利商≤0，球面颜色偏冷色。
            半负定时某方向值为0。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔄 不定</h4>
          <p className="text-sm text-purple-800">
            瑞利商可正可负，球面呈现
            冷暖色混合分布。
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 几何意义：</strong>
          单位球面上每个点x对应一个方向。瑞利商R(x) = x^T Q x告诉我们沿该方向的"二次型能量"。
          最大值λ_max和最小值λ_min分别对应Q的最大和最小特征值，出现在对应的特征向量方向。
        </p>
      </div>
    </div>
  );
}
