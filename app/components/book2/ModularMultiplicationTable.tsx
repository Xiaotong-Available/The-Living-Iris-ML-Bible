'use client';

import React, { useState, useMemo } from 'react';

export default function ModularMultiplicationTable() {
  const [mod, setMod] = useState(12);
  const [showValues, setShowValues] = useState(true);

  // 生成模数乘法表
  const tableData = useMemo(() => {
    const data: number[][] = [];
    for (let i = 0; i < mod; i++) {
      const row: number[] = [];
      for (let j = 0; j < mod; j++) {
        row.push((i * j) % mod);
      }
      data.push(row);
    }
    return data;
  }, [mod]);

  // 获取颜色
  const getColor = (value: number): string => {
    const normalized = value / (mod - 1);
    const r = Math.round(255 * (1 - normalized * 0.5));
    const g = Math.round(200 + 55 * normalized);
    const b = Math.round(150 + 105 * normalized);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const cellSize = mod <= 20 ? 30 : mod <= 50 ? 15 : 8;
  const fontSize = mod <= 20 ? 10 : mod <= 50 ? 8 : 6;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📊 模数乘法表</h3>
        <p className="text-slate-600 text-sm">
          table[i][j] = (i × j) mod m，揭示模运算的周期性和对称性
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              模数 m = {mod}
            </label>
            <input
              type="range"
              min="3"
              max="90"
              value={mod}
              onChange={(e) => setMod(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>3</span>
              <span>45</span>
              <span>90</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">预设模数</label>
            <div className="grid grid-cols-4 gap-2">
              {[5, 12, 24, 36, 60, 90].map(preset => (
                <button
                  key={preset}
                  onClick={() => setMod(preset)}
                  className={`px-3 py-1.5 rounded text-xs ${
                    mod === preset 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  m={preset}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showValues}
                onChange={(e) => setShowValues(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-slate-700">显示数值（m ≤ 20时推荐）</span>
            </label>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">表格信息</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>模数:</strong> {mod}</p>
            <p><strong>表格大小:</strong> {mod} × {mod}</p>
            <p><strong>对角线:</strong> i² mod {mod}</p>
            <p className="mt-2 text-blue-600">
              观察对称性：table[i][j] = table[j][i]
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4 overflow-auto">
        <svg 
          width={Math.min(600, mod * cellSize + 40)} 
          height={Math.min(600, mod * cellSize + 40)} 
          viewBox={`0 0 ${mod * cellSize + 40} ${mod * cellSize + 40}`}
          className="border border-slate-300 rounded-lg bg-white"
        >
          {/* 绘制表格 */}
          {tableData.map((row, i) => (
            row.map((value, j) => (
              <g key={`${i}-${j}`}>
                <rect
                  x={20 + j * cellSize}
                  y={20 + i * cellSize}
                  width={cellSize}
                  height={cellSize}
                  fill={getColor(value)}
                  stroke="#fff"
                  strokeWidth="0.5"
                />
                {showValues && mod <= 20 && (
                  <text
                    x={20 + j * cellSize + cellSize / 2}
                    y={20 + i * cellSize + cellSize / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={fontSize}
                    fill="#333"
                  >
                    {value}
                  </text>
                )}
              </g>
            ))
          ))}
          
          {/* 坐标轴标签 */}
          {mod <= 20 && (
            <>
              {Array.from({ length: mod }, (_, i) => (
                <text
                  key={`x-${i}`}
                  x={20 + i * cellSize + cellSize / 2}
                  y={15}
                  textAnchor="middle"
                  fontSize={8}
                  fill="#666"
                >
                  {i}
                </text>
              ))}
              {Array.from({ length: mod }, (_, i) => (
                <text
                  key={`y-${i}`}
                  x={15}
                  y={20 + i * cellSize + cellSize / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={8}
                  fill="#666"
                >
                  {i}
                </text>
              ))}
            </>
          )}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">🔄 对称性</h4>
          <p className="text-sm text-green-800">
            乘法交换律：i×j = j×i<br/>
            因此表格关于主对角线对称。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎯 第0行/列</h4>
          <p className="text-sm text-blue-800">
            任何数乘以0 mod m = 0<br/>
            第0行和第0列全为0（最浅色）。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">⭐ 对角线</h4>
          <p className="text-sm text-purple-800">
            对角线元素 = i² mod m<br/>
            展示平方数的模运算模式。
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 与模数乘法图案的联系：</strong>
          在圆形模数乘法可视化中，不同的k值对应此表格的不同列。
          例如，k=2对应第2列，展示2×0, 2×1, 2×2, ... 的模运算结果。
          表格中的周期性和对称性解释了为什么某些k值产生特定的几何图案。
        </p>
      </div>
    </div>
  );
}
