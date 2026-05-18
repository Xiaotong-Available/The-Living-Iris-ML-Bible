'use client';

import React, { useState, useMemo } from 'react';

type GallerySet = 'set1' | 'set2' | 'symmetric';

export default function DirichletGallery() {
  const [gallerySet, setGallerySet] = useState<GallerySet>('set1');

  // 预设参数组（对应教材图19、图20）
  const presets = {
    set1: [
      { alpha: [2, 1, 1], label: 'α=(2,1,1)' },
      { alpha: [1, 2, 1], label: 'α=(1,2,1)' },
      { alpha: [1, 1, 2], label: 'α=(1,1,2)' },
      { alpha: [1, 2, 2], label: 'α=(1,2,2)' },
      { alpha: [2, 1, 2], label: 'α=(2,1,2)' },
      { alpha: [2, 2, 1], label: 'α=(2,2,1)' },
      { alpha: [4, 2, 1], label: 'α=(4,2,1)' },
      { alpha: [2, 1, 4], label: 'α=(2,1,4)' },
      { alpha: [2, 4, 1], label: 'α=(2,4,1)' },
      { alpha: [1, 2, 4], label: 'α=(1,2,4)' },
      { alpha: [1, 4, 2], label: 'α=(1,4,2)' },
      { alpha: [4, 1, 2], label: 'α=(4,1,2)' },
    ],
    set2: [
      { alpha: [4, 2, 2], label: 'α=(4,2,2)' },
      { alpha: [2, 4, 2], label: 'α=(2,4,2)' },
      { alpha: [2, 2, 4], label: 'α=(2,2,4)' },
      { alpha: [1, 1, 1], label: 'α=(1,1,1)' },
      { alpha: [2, 2, 2], label: 'α=(2,2,2)' },
      { alpha: [4, 4, 4], label: 'α=(4,4,4)' },
      { alpha: [4, 2, 8], label: 'α=(4,2,8)' },
      { alpha: [2, 8, 4], label: 'α=(2,8,4)' },
      { alpha: [2, 4, 8], label: 'α=(2,4,8)' },
      { alpha: [8, 4, 2], label: 'α=(8,4,2)' },
      { alpha: [4, 8, 2], label: 'α=(4,8,2)' },
      { alpha: [8, 2, 4], label: 'α=(8,2,4)' },
    ],
    symmetric: [
      { alpha: [0.5, 0.5, 0.5], label: 'α=(0.5,0.5,0.5)' },
      { alpha: [1, 1, 1], label: 'α=(1,1,1)' },
      { alpha: [2, 2, 2], label: 'α=(2,2,2)' },
      { alpha: [4, 4, 4], label: 'α=(4,4,4)' },
      { alpha: [8, 8, 8], label: 'α=(8,8,8)' },
      { alpha: [16, 16, 16], label: 'α=(16,16,16)' },
    ],
  };

  const currentPresets = presets[gallerySet];

  // 计算单个Dirichlet分布
  const computePDF = (alpha: number[], gridSize: number = 30) => {
    const data: Array<{ x: number; y: number; value: number }> = [];
    let maxVal = 0;
    const [a1, a2, a3] = alpha;

    // 等边三角形顶点
    const r1 = [0, 0];
    const r2 = [1, 0];
    const r3 = [0.5, Math.sqrt(3) / 2];

    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize - i; j++) {
        const theta1 = i / gridSize;
        const theta2 = j / gridSize;
        const theta3 = 1 - theta1 - theta2;

        if (theta3 >= 0 && theta1 > 0.001 && theta2 > 0.001 && theta3 > 0.001) {
          const value = Math.pow(theta1, a1 - 1) * 
                       Math.pow(theta2, a2 - 1) * 
                       Math.pow(theta3, a3 - 1);
          
          if (isFinite(value) && value > 0) {
            // 重心坐标转直角坐标
            const x = theta1 * r1[0] + theta2 * r2[0] + theta3 * r3[0];
            const y = theta1 * r1[1] + theta2 * r2[1] + theta3 * r3[1];
            data.push({ x, y, value });
            maxVal = Math.max(maxVal, value);
          }
        }
      }
    }

    return { data, maxVal };
  };

  // 颜色映射（RdYlBu_r风格）
  const getColor = (value: number, maxVal: number): string => {
    if (maxVal === 0) return 'rgb(49, 54, 149)';
    const normalized = Math.min(1, value / maxVal);
    
    // 深蓝 -> 浅蓝 -> 黄 -> 橙 -> 红
    if (normalized < 0.2) {
      return `rgb(49, 54, ${149 + Math.round(normalized * 5 * 50)})`;
    } else if (normalized < 0.4) {
      const t = (normalized - 0.2) / 0.2;
      return `rgb(${49 + Math.round(t * 100)}, ${54 + Math.round(t * 150)}, ${199 - Math.round(t * 50)})`;
    } else if (normalized < 0.6) {
      const t = (normalized - 0.4) / 0.2;
      return `rgb(${149 + Math.round(t * 106)}, ${204 + Math.round(t * 51)}, ${149 - Math.round(t * 100)})`;
    } else if (normalized < 0.8) {
      const t = (normalized - 0.6) / 0.2;
      return `rgb(255, ${255 - Math.round(t * 100)}, ${49 - Math.round(t * 49)})`;
    } else {
      const t = (normalized - 0.8) / 0.2;
      return `rgb(${255 - Math.round(t * 50)}, ${155 - Math.round(t * 100)}, 0)`;
    }
  };

  // 渲染单个三角形分布图
  const renderTriangle = (alpha: number[], label: string, size: number = 120) => {
    const { data, maxVal } = computePDF(alpha, 25);
    const scale = size;
    const height = size * Math.sqrt(3) / 2;

    return (
      <div className="bg-white rounded-lg p-2 shadow-sm">
        <div className="text-center mb-1">
          <span className="text-xs font-semibold text-indigo-800">{label}</span>
        </div>
        <svg width={size} height={height + 10} viewBox={`0 0 ${size} ${height + 10}`}>
          {/* 三角形背景 */}
          <polygon 
            points={`0,${height} ${size},${height} ${size/2},0`}
            fill="#1e3a5f"
            stroke="#1e3a5f"
            strokeWidth="1"
          />
          
          {/* 数据点 */}
          {data.map((d, idx) => (
            <circle
              key={idx}
              cx={d.x * scale}
              cy={height - d.y * scale}
              r={size > 100 ? 2.5 : 2}
              fill={getColor(d.value, maxVal)}
              opacity="0.85"
            />
          ))}
          
          {/* 顶点标签 */}
          <text x={size/2} y={height + 10} textAnchor="middle" fontSize="8" fill="#666">θ₃</text>
          <text x={-2} y={height + 8} textAnchor="start" fontSize="8" fill="#666">θ₁</text>
          <text x={size + 2} y={height + 8} textAnchor="end" fontSize="8" fill="#666">θ₂</text>
        </svg>
      </div>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-indigo-800 mb-2">
          🎨 Dirichlet分布画廊
        </h3>
        <p className="text-sm text-indigo-600">
          重心坐标系三角形上的Dirichlet分布，展示不同α参数的影响
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setGallerySet('set1')}
          className={`px-4 py-2 rounded-lg font-semibold ${
            gallerySet === 'set1'
              ? 'bg-indigo-500 text-white shadow-lg'
              : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
          }`}
        >
          第1组（偏向型）
        </button>
        <button
          onClick={() => setGallerySet('set2')}
          className={`px-4 py-2 rounded-lg font-semibold ${
            gallerySet === 'set2'
              ? 'bg-indigo-500 text-white shadow-lg'
              : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
          }`}
        >
          第2组（集中型）
        </button>
        <button
          onClick={() => setGallerySet('symmetric')}
          className={`px-4 py-2 rounded-lg font-semibold ${
            gallerySet === 'symmetric'
              ? 'bg-indigo-500 text-white shadow-lg'
              : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
          }`}
        >
          对称型
        </button>
      </div>

      <div className={`grid gap-3 mb-6 ${
        gallerySet === 'symmetric' ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-3 md:grid-cols-4'
      }`}>
        {currentPresets.map((preset, idx) => (
          <div key={idx}>
            {renderTriangle(preset.alpha, preset.label, gallerySet === 'symmetric' ? 140 : 120)}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-indigo-900 text-sm mb-1">📊 第1组：偏向分布</h4>
          <p className="text-xs text-indigo-700">
            参数不对称，分布偏向某个或两个顶点
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-indigo-900 text-sm mb-1">🎯 第2组：集中分布</h4>
          <p className="text-xs text-indigo-700">
            参数较大，分布向中心或某方向集中
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-indigo-900 text-sm mb-1">⚖️ 对称型：均匀到集中</h4>
          <p className="text-xs text-indigo-700">
            α相等，从边界集中(α&lt;1)到中心集中(α&gt;1)
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-indigo-100 rounded-lg">
        <p className="text-sm text-indigo-900">
          <strong>💡 观察规律：</strong>
          αᵢ越大，分布越偏向θᵢ顶点。
          当所有α相等时：α&lt;1时分布向顶点集中，α=1时均匀分布，α&gt;1时向中心集中。
          颜色从深蓝（低PDF）到红色（高PDF）表示概率密度大小。
        </p>
      </div>
    </div>
  );
}
