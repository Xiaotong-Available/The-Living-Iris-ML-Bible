'use client';

import React, { useState, useMemo } from 'react';

export default function DirichletExplorer() {
  const [alpha1, setAlpha1] = useState(2);
  const [alpha2, setAlpha2] = useState(2);
  const [alpha3, setAlpha3] = useState(2);

  // 计算Dirichlet PDF（简化版）
  const { pdfData, maxPDF } = useMemo(() => {
    const gridSize = 60;
    const pdf: number[][] = [];
    let max = 0;

    for (let i = 0; i < gridSize; i++) {
      const row: number[] = [];
      for (let j = 0; j < gridSize; j++) {
        // 在等边三角形内的重心坐标
        const theta1 = i / (gridSize - 1);
        const theta2 = j / (gridSize - 1);
        const theta3 = 1 - theta1 - theta2;

        if (theta3 >= 0 && theta3 <= 1 && theta1 >= 0 && theta2 >= 0) {
          // Dirichlet PDF（未归一化）
          const value = Math.pow(theta1, alpha1 - 1) * 
                       Math.pow(theta2, alpha2 - 1) * 
                       Math.pow(theta3, alpha3 - 1);
          row.push(isFinite(value) ? value : 0);
          max = Math.max(max, isFinite(value) ? value : 0);
        } else {
          row.push(NaN);
        }
      }
      pdf.push(row);
    }

    return { pdfData: pdf, maxPDF: max };
  }, [alpha1, alpha2, alpha3]);

  // 获取颜色
  const getColor = (value: number): string => {
    if (isNaN(value)) return 'transparent';
    const normalized = value / maxPDF;
    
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

  // 计算分布特征
  const stats = useMemo(() => {
    const sum = alpha1 + alpha2 + alpha3;
    const mean1 = alpha1 / sum;
    const mean2 = alpha2 / sum;
    const mean3 = alpha3 / sum;

    // 模式（当所有αᵢ>1时）
    let mode1 = 0, mode2 = 0, mode3 = 0;
    if (alpha1 > 1 && alpha2 > 1 && alpha3 > 1) {
      const modeSum = sum - 3;
      mode1 = (alpha1 - 1) / modeSum;
      mode2 = (alpha2 - 1) / modeSum;
      mode3 = (alpha3 - 1) / modeSum;
    }

    return { mean1, mean2, mean3, mode1, mode2, mode3, hasMode: alpha1 > 1 && alpha2 > 1 && alpha3 > 1 };
  }, [alpha1, alpha2, alpha3]);

  const presets = [
    { name: '均匀', alpha: [1, 1, 1] },
    { name: '对称集中', alpha: [4, 4, 4] },
    { name: '偏θ₁', alpha: [4, 1, 1] },
    { name: '偏θ₂', alpha: [1, 4, 1] },
    { name: '偏θ₃', alpha: [1, 1, 4] },
    { name: '混合1', alpha: [2, 4, 8] },
  ];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🔺 Dirichlet分布探索器</h3>
        <p className="text-slate-600 text-sm">
          调整参数α = (α₁, α₂, α₃)，观察Dirichlet分布在三角形单纯形上的形状变化
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              α₁ = {alpha1.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="8"
              step="0.5"
              value={alpha1}
              onChange={(e) => setAlpha1(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              α₂ = {alpha2.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="8"
              step="0.5"
              value={alpha2}
              onChange={(e) => setAlpha2(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              α₃ = {alpha3.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="8"
              step="0.5"
              value={alpha3}
              onChange={(e) => setAlpha3(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">预设参数</label>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setAlpha1(preset.alpha[0]);
                    setAlpha2(preset.alpha[1]);
                    setAlpha3(preset.alpha[2]);
                  }}
                  className="px-3 py-1.5 rounded text-xs bg-blue-100 text-blue-700 hover:bg-blue-200"
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">分布特征</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>参数α:</strong> ({alpha1}, {alpha2}, {alpha3})</p>
            <p><strong>均值E[θ]:</strong> ({stats.mean1.toFixed(3)}, {stats.mean2.toFixed(3)}, {stats.mean3.toFixed(3)})</p>
            {stats.hasMode && (
              <p><strong>模式Mode:</strong> ({stats.mode1.toFixed(3)}, {stats.mode2.toFixed(3)}, {stats.mode3.toFixed(3)})</p>
            )}
            <p className="mt-2 text-blue-600">
              {alpha1 === alpha2 && alpha2 === alpha3 && alpha1 === 1 ? '📊 均匀分布' :
               alpha1 === alpha2 && alpha2 === alpha3 && alpha1 > 1 ? '🎯 中心集中（对称）' :
               alpha1 > alpha2 + alpha3 ? '↗️ 偏向θ₁顶点' :
               alpha2 > alpha1 + alpha3 ? '↖️ 偏向θ₂顶点' :
               alpha3 > alpha1 + alpha2 ? '↓ 偏向θ₃顶点' :
               '🔄 混合分布'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="500" height="450" viewBox="0 0 500 450" className="border border-slate-300 rounded-lg bg-white">
          {/* 绘制等边三角形热图 */}
          {pdfData.map((row, i) =>
            row.map((value, j) => {
              if (isNaN(value)) return null;
              
              const theta1 = i / (pdfData.length - 1);
              const theta2 = j / (pdfData.length - 1);
              
              // 映射到等边三角形坐标
              const x = 50 + theta1 * 400;
              const y = 400 - theta2 * 346.4;
              
              return (
                <circle
                  key={`${i}-${j}`}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={getColor(value)}
                  opacity="0.6"
                />
              );
            })
          )}

          {/* 三角形边界 */}
          <line x1="50" y1="400" x2="450" y2="400" stroke="#000" strokeWidth="2" />
          <line x1="50" y1="400" x2="250" y2="53.6" stroke="#000" strokeWidth="2" />
          <line x1="450" y1="400" x2="250" y2="53.6" stroke="#000" strokeWidth="2" />

          {/* 顶点标签 */}
          <text x="250" y="40" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#dc2626">θ₂</text>
          <text x="35" y="420" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#16a34a">θ₃</text>
          <text x="465" y="420" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#2563eb">θ₁</text>
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">📐 单纯形约束</h4>
          <p className="text-sm text-red-800">
            θ₁ + θ₂ + θ₃ = 1<br/>
            θᵢ ≥ 0<br/>
            定义域是等边三角形内部
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎯 参数作用</h4>
          <p className="text-sm text-blue-800">
            α = 1: 均匀分布<br/>
            α &gt; 1: 向中心集中<br/>
            α &lt; 1: 向边界/顶点集中
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">📊 对称性</h4>
          <p className="text-sm text-purple-800">
            α₁ = α₂ = α₃: 对称分布<br/>
            αᵢ不等: 偏向某顶点<br/>
            调整α控制偏向程度
          </p>
        </div>
      </div>
    </div>
  );
}
