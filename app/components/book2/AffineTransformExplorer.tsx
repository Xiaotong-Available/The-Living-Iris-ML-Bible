'use client';

import React, { useState, useMemo } from 'react';

type TransformType = 'original' | 'translate' | 'rotate' | 'scale-uniform' | 'scale-non-uniform' | 
  'reflect-x' | 'reflect-y' | 'project-x' | 'project-y' | 'project-line' | 'shear-x' | 'shear-y';

export default function AffineTransformExplorer() {
  const [transformType, setTransformType] = useState<TransformType>('original');
  const [showOriginal, setShowOriginal] = useState(true);

  const { gridPoints, transformedPoints } = useMemo(() => {
    const gridSize = 11;
    const range = 5;
    const points: { x: number; y: number }[] = [];
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = -range + (2 * range * i) / (gridSize - 1);
        const y = -range + (2 * range * j) / (gridSize - 1);
        points.push({ x, y });
      }
    }

    const transformed = points.map(p => {
      let x = p.x;
      let y = p.y;

      switch (transformType) {
        case 'original':
          break;
        case 'translate':
          x += 4.5;
          y += -1.5;
          break;
        case 'rotate': {
          const theta = 30 * Math.PI / 180;
          const cos = Math.cos(theta);
          const sin = Math.sin(theta);
          const newX = x * cos - y * sin;
          const newY = x * sin + y * cos;
          x = newX;
          y = newY;
          break;
        }
        case 'scale-uniform':
          x *= 2;
          y *= 2;
          break;
        case 'scale-non-uniform':
          x *= 2;
          y *= 1.5;
          break;
        case 'reflect-x':
          y *= -1;
          break;
        case 'reflect-y':
          x *= -1;
          break;
        case 'project-x':
          y = 0;
          break;
        case 'project-y':
          x = 0;
          break;
        case 'project-line': {
          const theta = 30 * Math.PI / 180;
          const cos = Math.cos(theta);
          const sin = Math.sin(theta);
          const proj = x * cos + y * sin;
          x = proj * cos;
          y = proj * sin;
          break;
        }
        case 'shear-x':
          x += 1.5 * y;
          break;
        case 'shear-y':
          y += 1.5 * x;
          break;
      }

      return { x, y };
    });

    return { gridPoints: points, transformedPoints: transformed };
  }, [transformType]);

  const scale = 15;
  const centerX = 200;
  const centerY = 200;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🔄 平面网格的仿射变换</h3>
        <p className="text-slate-600 text-sm">
          仿射变换保持直线的平行性，将网格变换为新的网格
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">变换类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setTransformType('original')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'original' ? 'bg-slate-500 text-white' : 'bg-slate-100 text-slate-700'}`}>原始网格</button>
              <button onClick={() => setTransformType('translate')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'translate' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>平移</button>
              <button onClick={() => setTransformType('rotate')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'rotate' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>旋转30°</button>
              <button onClick={() => setTransformType('scale-uniform')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'scale-uniform' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>等比例缩放</button>
              <button onClick={() => setTransformType('scale-non-uniform')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'scale-non-uniform' ? 'bg-cyan-500 text-white' : 'bg-cyan-100 text-cyan-700'}`}>非等比缩放</button>
              <button onClick={() => setTransformType('reflect-x')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'reflect-x' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>横轴镜像</button>
              <button onClick={() => setTransformType('reflect-y')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'reflect-y' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'}`}>纵轴镜像</button>
              <button onClick={() => setTransformType('project-x')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-x' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>投影到x轴</button>
              <button onClick={() => setTransformType('project-y')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-y' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>投影到y轴</button>
              <button onClick={() => setTransformType('project-line')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'project-line' ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-700'}`}>投影到直线</button>
              <button onClick={() => setTransformType('shear-x')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'shear-x' ? 'bg-amber-500 text-white' : 'bg-amber-100 text-amber-700'}`}>沿x剪切</button>
              <button onClick={() => setTransformType('shear-y')} className={`px-2 py-1.5 rounded text-xs ${transformType === 'shear-y' ? 'bg-lime-500 text-white' : 'bg-lime-100 text-lime-700'}`}>沿y剪切</button>
            </div>
          </div>

          {transformType !== 'original' && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showOriginal}
                onChange={(e) => setShowOriginal(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-slate-700">显示原始网格</span>
            </label>
          )}
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">变换矩阵</h4>
          <div className="text-xs font-mono text-blue-700">
            {transformType === 'original' && <p>I = [[1, 0], [0, 1]]</p>}
            {transformType === 'translate' && <p>t = [4.5, -1.5]<br/>x' = x + t</p>}
            {transformType === 'rotate' && <p>R(30°) = [[cos30, -sin30], [sin30, cos30]]</p>}
            {transformType === 'scale-uniform' && <p>S = [[2, 0], [0, 2]]</p>}
            {transformType === 'scale-non-uniform' && <p>S = [[2, 0], [0, 1.5]]</p>}
            {transformType === 'reflect-x' && <p>M = [[1, 0], [0, -1]]</p>}
            {transformType === 'reflect-y' && <p>M = [[-1, 0], [0, 1]]</p>}
            {transformType === 'project-x' && <p>P = [[1, 0], [0, 0]]</p>}
            {transformType === 'project-y' && <p>P = [[0, 0], [0, 1]]</p>}
            {transformType === 'project-line' && <p>P = vv^T, v = [cos30°, sin30°]</p>}
            {transformType === 'shear-x' && <p>T = [[1, 0], [1.5, 1]]</p>}
            {transformType === 'shear-y' && <p>T = [[1, 1.5], [0, 1]]</p>}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="0" y1="200" x2="400" y2="200" stroke="#333" strokeWidth="1" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="#333" strokeWidth="1" />

          {/* 原始网格 */}
          {showOriginal && transformType !== 'original' && (
            <g opacity="0.3">
              {/* 横线 */}
              {Array.from({ length: 11 }, (_, i) => {
                const y = -5 + i;
                const points = gridPoints.filter(p => Math.abs(p.y - y) < 0.1);
                return (
                  <polyline
                    key={`h-orig-${i}`}
                    points={points.map(p => `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
                    fill="none"
                    stroke="#ccc"
                    strokeWidth="0.5"
                  />
                );
              })}
              {/* 竖线 */}
              {Array.from({ length: 11 }, (_, i) => {
                const x = -5 + i;
                const points = gridPoints.filter(p => Math.abs(p.x - x) < 0.1);
                return (
                  <polyline
                    key={`v-orig-${i}`}
                    points={points.map(p => `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
                    fill="none"
                    stroke="#ccc"
                    strokeWidth="0.5"
                  />
                );
              })}
            </g>
          )}

          {/* 变换后的网格 */}
          <g>
            {/* 横线 */}
            {Array.from({ length: 11 }, (_, i) => {
              const startIdx = i * 11;
              const points = transformedPoints.slice(startIdx, startIdx + 11);
              return (
                <polyline
                  key={`h-trans-${i}`}
                  points={points.map(p => `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
                  fill="none"
                  stroke="#0070C0"
                  strokeWidth="1"
                />
              );
            })}
            {/* 竖线 */}
            {Array.from({ length: 11 }, (_, i) => {
              const points = transformedPoints.filter((_, idx) => idx % 11 === i);
              return (
                <polyline
                  key={`v-trans-${i}`}
                  points={points.map(p => `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
                  fill="none"
                  stroke="#0070C0"
                  strokeWidth="1"
                />
              );
            })}
          </g>

          {/* 网格点 */}
          {transformedPoints.map((p, idx) => {
            const hue = (idx / transformedPoints.length) * 360;
            return (
              <circle
                key={`point-${idx}`}
                cx={centerX + p.x * scale}
                cy={centerY - p.y * scale}
                r="2"
                fill={`hsl(${hue}, 70%, 50%)`}
              />
            );
          })}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔄 刚体变换</h4>
          <p className="text-sm text-blue-800">
            平移和旋转保持距离和角度不变，
            网格形状和大小不变。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="font-semibold text-indigo-900 mb-2">📐 相似变换</h4>
          <p className="text-sm text-indigo-800">
            加上缩放，保持形状不变，
            但大小可能改变。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🎨 仿射变换</h4>
          <p className="text-sm text-purple-800">
            保持平行性，直线仍是直线，
            但角度和比例可能改变。
          </p>
        </div>
      </div>
    </div>
  );
}
