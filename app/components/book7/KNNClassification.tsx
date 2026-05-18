'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function KNNClassification() {
  const [k, setK] = useState(4);

  // 简化的鸢尾花数据（花萼长度x1, 花萼宽度x2）
  const irisData = [
    // Setosa (C1)
    { x1: 5.1, x2: 3.5, class: 0 }, { x1: 4.9, x2: 3.0, class: 0 },
    { x1: 4.7, x2: 3.2, class: 0 }, { x1: 5.0, x2: 3.6, class: 0 },
    { x1: 5.4, x2: 3.9, class: 0 }, { x1: 4.6, x2: 3.4, class: 0 },
    { x1: 5.0, x2: 3.4, class: 0 }, { x1: 4.4, x2: 2.9, class: 0 },
    
    // Versicolor (C2)
    { x1: 7.0, x2: 3.2, class: 1 }, { x1: 6.4, x2: 3.2, class: 1 },
    { x1: 6.9, x2: 3.1, class: 1 }, { x1: 6.5, x2: 2.8, class: 1 },
    { x1: 6.3, x2: 3.3, class: 1 }, { x1: 5.8, x2: 2.7, class: 1 },
    { x1: 6.0, x2: 2.9, class: 1 }, { x1: 6.1, x2: 2.8, class: 1 },
    
    // Virginica (C3)
    { x1: 6.3, x2: 3.3, class: 2 }, { x1: 5.8, x2: 2.7, class: 2 },
    { x1: 7.1, x2: 3.0, class: 2 }, { x1: 6.5, x2: 3.0, class: 2 },
    { x1: 7.6, x2: 3.0, class: 2 }, { x1: 7.3, x2: 2.9, class: 2 },
    { x1: 6.7, x2: 2.5, class: 2 }, { x1: 7.2, x2: 3.6, class: 2 }
  ];

  const classColors = ['#10b981', '#3b82f6', '#a855f7'];
  const classNames = ['Setosa', 'Versicolor', 'Virginica'];

  // k-NN分类函数
  const knnPredict = (x1: number, x2: number) => {
    const distances = irisData.map(point => ({
      ...point,
      dist: Math.sqrt(Math.pow(x1 - point.x1, 2) + Math.pow(x2 - point.x2, 2))
    }));
    
    distances.sort((a, b) => a.dist - b.dist);
    const neighbors = distances.slice(0, k);
    
    const votes = [0, 0, 0];
    neighbors.forEach(n => votes[n.class]++);
    
    return votes.indexOf(Math.max(...votes));
  };

  // 生成决策边界网格
  const gridSize = 40;
  const grid = useMemo(() => {
    const result: Array<{x1: number, x2: number, class: number}> = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = 4.0 + (i / gridSize) * 4.0;
        const x2 = 2.0 + (j / gridSize) * 2.5;
        const cls = knnPredict(x1, x2);
        result.push({ x1, x2, class: cls });
      }
    }
    return result;
  }, [k]);

  return (
    <div className="space-y-6">
      {/* k值控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-2 block">
          近邻数量 k = {k}
        </label>
        <input
          type="range"
          min="1"
          max="20"
          step="1"
          value={k}
          onChange={(e) => setK(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-600 mt-1">
          <span>1</span>
          <span>10</span>
          <span>20</span>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          鸢尾花三分类决策边界（k = {k}）
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-teal-200">
          <svg width="600" height="450" viewBox="0 0 600 450">
            {/* 决策边界背景 */}
            {grid.map((point, i) => {
              const xPos = 50 + ((point.x1 - 4.0) / 4.0) * 500;
              const yPos = 400 - ((point.x2 - 2.0) / 2.5) * 350;
              const size = 500 / gridSize;
              
              return (
                <rect
                  key={i}
                  x={xPos}
                  y={yPos}
                  width={size}
                  height={size}
                  fill={classColors[point.class]}
                  opacity="0.15"
                />
              );
            })}

            {/* 坐标轴 */}
            <line x1="50" y1="400" x2="550" y2="400" stroke="#64748b" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="400" stroke="#64748b" strokeWidth="2" />
            
            {/* 刻度标签 */}
            <text x="50" y="420" fontSize="11" fill="#64748b" textAnchor="middle">4.0</text>
            <text x="300" y="420" fontSize="11" fill="#64748b" textAnchor="middle">6.0</text>
            <text x="550" y="420" fontSize="11" fill="#64748b" textAnchor="middle">8.0</text>
            <text x="30" y="403" fontSize="11" fill="#64748b" textAnchor="end">2.0</text>
            <text x="30" y="228" fontSize="11" fill="#64748b" textAnchor="end">3.0</text>
            <text x="30" y="53" fontSize="11" fill="#64748b" textAnchor="end">4.5</text>
            
            {/* 坐标轴标签 */}
            <text x="300" y="440" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
              Sepal length, x₁ (cm)
            </text>
            <text x="20" y="225" fontSize="14" fill="#64748b" textAnchor="middle" transform="rotate(-90, 20, 225)" fontWeight="bold">
              Sepal width, x₂ (cm)
            </text>

            {/* 数据点 */}
            {irisData.map((point, i) => {
              const xPos = 50 + ((point.x1 - 4.0) / 4.0) * 500;
              const yPos = 400 - ((point.x2 - 2.0) / 2.5) * 350;
              
              return (
                <motion.circle
                  key={i}
                  cx={xPos}
                  cy={yPos}
                  r="5"
                  fill={classColors[point.class]}
                  stroke="white"
                  strokeWidth="1.5"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                />
              );
            })}

            {/* 图例 */}
            <g transform="translate(430, 70)">
              <rect x="0" y="0" width="150" height="100" fill="white" stroke="#cbd5e1" strokeWidth="1.5" rx="5" />
              {classNames.map((name, idx) => (
                <g key={idx} transform={`translate(15, ${20 + idx * 25})`}>
                  <circle cx="8" cy="0" r="5" fill={classColors[idx]} stroke="white" strokeWidth="1" />
                  <text x="20" y="4" fontSize="12" fill="#64748b">{name}, C{idx + 1}</text>
                </g>
              ))}
            </g>
          </svg>

          <div className="mt-4 bg-teal-50 rounded-lg p-3 border border-teal-200">
            <div className="text-sm text-teal-900">
              <strong>决策边界：</strong>不同颜色区域代表不同类别的分类区域
              <br />
              <strong>特征：</strong>花萼长度（x₁）和花萼宽度（x₂）
              <br />
              <strong>非线性：</strong>k-NN的决策边界形状不规则，无法用简单函数描述
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 border-2 border-teal-200">
        <p className="text-sm text-teal-900">
          <strong>💡 观察要点：</strong>
          调整k值可以看到决策边界的变化。k小时边界精细但可能过拟合，k大时边界平滑但可能欠拟合。
        </p>
      </div>
    </div>
  );
}
