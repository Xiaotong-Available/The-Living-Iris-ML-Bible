'use client';

import React, { useState, useMemo } from 'react';

export default function BivariateGaussianExplorer() {
  const [rho, setRho] = useState(0.5);
  const numPoints = 200;

  const { samples, gridPDF } = useMemo(() => {
    // 生成二元高斯分布样本和PDF
    const mu = [0, 0];
    const sigma = [1, 1];
    const covariance = rho;
    
    // 生成随机样本（Box-Muller变换）
    const points: Array<[number, number]> = [];
    for (let i = 0; i < numPoints; i++) {
      const u1 = Math.random();
      const u2 = Math.random();
      const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
      
      // 应用协方差矩阵
      const x = mu[0] + sigma[0] * z0;
      const y = mu[1] + sigma[1] * (rho * z0 + Math.sqrt(1 - rho * rho) * z1);
      points.push([x, y]);
    }
    
    // 生成PDF网格
    const gridSize = 50;
    const pdf: number[][] = [];
    for (let i = 0; i < gridSize; i++) {
      const row: number[] = [];
      for (let j = 0; j < gridSize; j++) {
        const x = -3 + (6 * i) / (gridSize - 1);
        const y = -3 + (6 * j) / (gridSize - 1);
        
        // 二元高斯PDF
        const det = 1 - rho * rho;
        const exponent = -0.5 / det * (x * x - 2 * rho * x * y + y * y);
        const pdfValue = Math.exp(exponent) / (2 * Math.PI * Math.sqrt(det));
        row.push(pdfValue);
      }
      pdf.push(row);
    }
    
    return { samples: points, gridPDF: pdf };
  }, [rho]);

  const maxPDF = Math.max(...gridPDF.flat());

  const getColor = (value: number): string => {
    const normalized = value / maxPDF;
    if (normalized < 0.33) {
      const t = normalized / 0.33;
      const r = Math.round(255 * (1 - t * 0.5));
      const g = Math.round(100 + 155 * t);
      const b = Math.round(100 + 155 * t);
      return `rgb(${r}, ${g}, ${b})`;
    } else if (normalized < 0.67) {
      const t = (normalized - 0.33) / 0.34;
      const r = Math.round(255 * (0.5 - t * 0.3));
      const g = Math.round(255);
      const b = Math.round(255 * (1 - t * 0.3));
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      const t = (normalized - 0.67) / 0.33;
      const r = Math.round(50 + 205 * (1 - t));
      const g = Math.round(255 * (1 - t * 0.5));
      const b = Math.round(200 - 100 * t);
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📊 二元高斯分布探索</h3>
        <p className="text-slate-600 text-sm">
          观察不同相关系数ρ如何影响二元高斯分布的形状和样本点的分布模式
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              相关系数 ρ = {rho.toFixed(2)}
            </label>
            <input
              type="range"
              min="-0.95"
              max="0.95"
              step="0.05"
              value={rho}
              onChange={(e) => setRho(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-0.95</span>
              <span>0</span>
              <span>0.95</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">预设相关系数</label>
            <div className="grid grid-cols-3 gap-2">
              {[-0.8, -0.5, -0.2, 0, 0.2, 0.5, 0.8].map(preset => (
                <button
                  key={preset}
                  onClick={() => setRho(preset)}
                  className={`px-3 py-1.5 rounded text-xs ${
                    Math.abs(rho - preset) < 0.01
                      ? 'bg-blue-500 text-white' 
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  ρ={preset > 0 ? '+' : ''}{preset.toFixed(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">分布特征</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>均值:</strong> μ = (0, 0)</p>
            <p><strong>标准差:</strong> σ_X = σ_Y = 1</p>
            <p><strong>相关系数:</strong> ρ = {rho.toFixed(2)}</p>
            <p className="mt-2 text-blue-600">
              {rho > 0.5 ? '🔴 强正相关：右上倾斜椭圆' :
               rho > 0 ? '🟡 弱正相关：略微右上倾斜' :
               Math.abs(rho) < 0.01 ? '⚪ 零相关：圆形分布' :
               rho > -0.5 ? '🟡 弱负相关：略微左上倾斜' :
               '🔵 强负相关：左上倾斜椭圆'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="-200 -200 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 绘制PDF等高线填充 */}
          {gridPDF.map((row, i) =>
            row.map((value, j) => {
              const x = -3 + (6 * j) / (gridPDF[0].length - 1);
              const y = 3 - (6 * i) / (gridPDF.length - 1);
              const cellSize = 400 / gridPDF.length;
              return (
                <rect
                  key={`${i}-${j}`}
                  x={(x * 200 / 3) - cellSize / 2}
                  y={(y * 200 / 3) - cellSize / 2}
                  width={cellSize}
                  height={cellSize}
                  fill={getColor(value)}
                  opacity="0.6"
                />
              );
            })
          )}

          {/* 坐标轴 */}
          <line x1="-200" y1="0" x2="200" y2="0" stroke="#999" strokeWidth="1" strokeDasharray="4 2" />
          <line x1="0" y1="-200" x2="0" y2="200" stroke="#999" strokeWidth="1" strokeDasharray="4 2" />

          {/* 绘制样本点 */}
          {samples.map((point, idx) => (
            <circle
              key={idx}
              cx={point[0] * 200 / 3}
              cy={-point[1] * 200 / 3}
              r="2"
              fill="#1e40af"
              opacity="0.6"
            />
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">➕ 正相关 (ρ&gt;0)</h4>
          <p className="text-sm text-red-800">
            X增大时Y倾向于增大，
            分布呈右上-左下倾斜的椭圆。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg">
          <h4 className="font-semibold text-slate-900 mb-2">⭕ 零相关 (ρ=0)</h4>
          <p className="text-sm text-slate-800">
            X和Y独立，
            分布呈圆形，各方向标准差相同。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">➖ 负相关 (ρ&lt;0)</h4>
          <p className="text-sm text-blue-800">
            X增大时Y倾向于减小，
            分布呈左上-右下倾斜的椭圆。
          </p>
        </div>
      </div>
    </div>
  );
}
