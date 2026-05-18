'use client';
import React, { useState, useMemo } from 'react';

export default function DataMatrixHeatmap() {
  const [nSamples, setNSamples] = useState(12);
  const [nFeatures, setNFeatures] = useState(4);
  const [centered, setCentered] = useState(true);

  // 生成模拟数据矩阵
  const data = useMemo(() => {
    const matrix: number[][] = [];
    
    for (let i = 0; i < nSamples; i++) {
      const row: number[] = [];
      for (let j = 0; j < nFeatures; j++) {
        // 生成相关性数据
        const base = (i - nSamples / 2) * 0.5;
        const noise = (Math.random() - 0.5) * 2;
        const value = base + j * 0.3 + noise;
        row.push(value);
      }
      matrix.push(row);
    }
    
    // 如果需要中心化
    if (centered) {
      // 计算每列均值
      const colMeans = Array(nFeatures).fill(0);
      for (let j = 0; j < nFeatures; j++) {
        for (let i = 0; i < nSamples; i++) {
          colMeans[j] += matrix[i][j];
        }
        colMeans[j] /= nSamples;
      }
      
      // 去中心
      for (let i = 0; i < nSamples; i++) {
        for (let j = 0; j < nFeatures; j++) {
          matrix[i][j] -= colMeans[j];
        }
      }
    }
    
    return matrix;
  }, [nSamples, nFeatures, centered]);

  // 计算数据范围用于颜色映射
  const dataRange = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;
    data.forEach(row => {
      row.forEach(val => {
        min = Math.min(min, val);
        max = Math.max(max, val);
      });
    });
    const absMax = Math.max(Math.abs(min), Math.abs(max));
    return { min: -absMax, max: absMax };
  }, [data]);

  // 值到颜色的映射
  const valueToColor = (value: number) => {
    const normalized = (value - dataRange.min) / (dataRange.max - dataRange.min);
    
    if (normalized < 0.5) {
      // 蓝色到黄色
      const t = normalized * 2;
      const r = Math.round(100 + t * 155);
      const g = Math.round(150 + t * 105);
      const b = Math.round(255 - t * 55);
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      // 黄色到红色
      const t = (normalized - 0.5) * 2;
      const r = 255;
      const g = Math.round(255 - t * 100);
      const b = Math.round(200 - t * 200);
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  // 热图尺寸
  const cellSize = 40;
  const width = nFeatures * cellSize + 100;
  const height = nSamples * cellSize + 100;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          🔥 数据矩阵热图：X_{'{'}n×D{'}'}
        </h3>
        <p className="text-sm text-slate-600">
          可视化原始数据矩阵，红色为正值，蓝色为负值
        </p>
      </div>

      {/* 控制面板 */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            样本数 n
          </label>
          <input
            type="range"
            min="6"
            max="20"
            step="1"
            value={nSamples}
            onChange={(e) => setNSamples(parseInt(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg"
          />
          <div className="text-center mt-1 font-bold text-blue-600">n = {nSamples}</div>
        </div>

        <div className="bg-purple-50 rounded-lg p-3">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            特征数 D
          </label>
          <input
            type="range"
            min="2"
            max="6"
            step="1"
            value={nFeatures}
            onChange={(e) => setNFeatures(parseInt(e.target.value))}
            className="w-full h-2 bg-purple-200 rounded-lg"
          />
          <div className="text-center mt-1 font-bold text-purple-600">D = {nFeatures}</div>
        </div>

        <div className="bg-green-50 rounded-lg p-3 flex flex-col justify-center">
          <button
            onClick={() => setCentered(!centered)}
            className={`w-full py-2 rounded-lg font-medium ${
              centered
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            {centered ? '✓ 已中心化' : '○ 未中心化'}
          </button>
          <div className="text-xs text-center text-slate-600 mt-1">
            E(X) = {centered ? '0' : 'μ'}
          </div>
        </div>
      </div>

      {/* 矩阵信息 */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-slate-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">矩阵形状</div>
          <div className="text-lg font-bold text-slate-800">
            {nSamples} × {nFeatures}
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">数值范围</div>
          <div className="text-sm font-mono text-slate-800">
            [{dataRange.min.toFixed(1)}, {dataRange.max.toFixed(1)}]
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">总元素数</div>
          <div className="text-lg font-bold text-slate-800">
            {nSamples * nFeatures}
          </div>
        </div>
      </div>

      {/* 热图 */}
      <div className="overflow-x-auto">
        <svg width={width} height={height} className="mx-auto">
          {/* 标题 */}
          <text
            x={width / 2}
            y={20}
            textAnchor="middle"
            className="text-base fill-slate-800 font-bold"
          >
            数据矩阵 X {centered && '(中心化)'}
          </text>

          {/* 列标签 */}
          {Array.from({ length: nFeatures }).map((_, j) => (
            <text
              key={`col-${j}`}
              x={50 + j * cellSize + cellSize / 2}
              y={45}
              textAnchor="middle"
              className="text-xs fill-slate-600 font-medium"
            >
              x{j + 1}
            </text>
          ))}

          {/* 行标签 */}
          {Array.from({ length: nSamples }).map((_, i) => (
            <text
              key={`row-${i}`}
              x={35}
              y={60 + i * cellSize + cellSize / 2 + 4}
              textAnchor="end"
              className="text-xs fill-slate-600"
            >
              {i + 1}
            </text>
          ))}

          {/* 热图单元格 */}
          {data.map((row, i) =>
            row.map((value, j) => (
              <g key={`cell-${i}-${j}`}>
                <rect
                  x={50 + j * cellSize}
                  y={60 + i * cellSize}
                  width={cellSize - 1}
                  height={cellSize - 1}
                  fill={valueToColor(value)}
                  stroke="white"
                  strokeWidth="1"
                />
                <text
                  x={50 + j * cellSize + cellSize / 2}
                  y={60 + i * cellSize + cellSize / 2 + 4}
                  textAnchor="middle"
                  className="text-xs fill-slate-700 font-mono"
                  style={{ pointerEvents: 'none' }}
                >
                  {value.toFixed(1)}
                </text>
              </g>
            ))
          )}

          {/* 色标 */}
          <g transform={`translate(${width - 80}, 60)`}>
            <text x="0" y="-10" className="text-xs fill-slate-600 font-medium">
              色标
            </text>
            {Array.from({ length: 20 }).map((_, i) => {
              const value = dataRange.min + (i / 19) * (dataRange.max - dataRange.min);
              return (
                <rect
                  key={i}
                  x="0"
                  y={i * 10}
                  width="20"
                  height="10"
                  fill={valueToColor(value)}
                />
              );
            })}
            <text x="25" y="5" className="text-xs fill-slate-600">
              {dataRange.max.toFixed(1)}
            </text>
            <text x="25" y="105" className="text-xs fill-slate-600">
              {dataRange.min.toFixed(1)}
            </text>
            <text x="25" y="205" className="text-xs fill-slate-600">
              0
            </text>
          </g>
        </svg>
      </div>

      {/* 矩阵解释 */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">📊 按列理解</h4>
          <p className="text-sm text-slate-700 mb-2">
            矩阵 <strong>X</strong> 的每一列代表一个特征向量：
          </p>
          <div className="bg-white rounded p-2 font-mono text-xs text-center mb-2">
            X = [x₁, x₂, ..., x_D]
          </div>
          <p className="text-xs text-slate-600">
            每个特征向量包含所有样本在该特征上的取值
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">📋 按行理解</h4>
          <p className="text-sm text-slate-700 mb-2">
            矩阵 <strong>X</strong> 的每一行代表一个样本：
          </p>
          <div className="bg-white rounded p-2 font-mono text-xs text-center mb-2">
            x⁽¹⁾ = [x₁,₁, x₁,₂, ..., x₁,_D]
          </div>
          <p className="text-xs text-slate-600">
            每个样本是一个D维向量
          </p>
        </div>
      </div>

      {/* 中心化说明 */}
      {centered && (
        <div className="mt-4 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
          <h4 className="font-bold text-green-800 mb-2">✓ 数据已中心化</h4>
          <p className="text-sm text-slate-700">
            质心已移到原点，即 E(<strong>X</strong>) = <strong>0</strong>ᵀ。每列的均值为0，这是PCA的标准预处理步骤。
          </p>
        </div>
      )}

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>观察要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>红色</strong>：正值，数值越大颜色越深</li>
          <li><strong>蓝色</strong>：负值，数值越小颜色越深</li>
          <li><strong>黄色</strong>：接近0的值</li>
          <li>中心化后，正负值分布更均匀</li>
        </ul>
      </div>
    </div>
  );
}
