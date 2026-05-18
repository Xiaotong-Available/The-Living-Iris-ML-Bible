'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function NearestCentroidClassifier() {
  const [shrinkThreshold, setShrinkThreshold] = useState(0);

  // 简化的鸢尾花数据
  const irisData = [
    // Setosa
    { x1: 5.1, x2: 3.5, class: 0 }, { x1: 4.9, x2: 3.0, class: 0 },
    { x1: 4.7, x2: 3.2, class: 0 }, { x1: 5.0, x2: 3.6, class: 0 },
    { x1: 5.4, x2: 3.9, class: 0 }, { x1: 4.6, x2: 3.4, class: 0 },
    
    // Versicolor
    { x1: 7.0, x2: 3.2, class: 1 }, { x1: 6.4, x2: 3.2, class: 1 },
    { x1: 6.9, x2: 3.1, class: 1 }, { x1: 6.5, x2: 2.8, class: 1 },
    { x1: 6.3, x2: 3.3, class: 1 }, { x1: 5.8, x2: 2.7, class: 1 },
    
    // Virginica
    { x1: 6.3, x2: 3.3, class: 2 }, { x1: 5.8, x2: 2.7, class: 2 },
    { x1: 7.1, x2: 3.0, class: 2 }, { x1: 6.5, x2: 3.0, class: 2 },
    { x1: 7.6, x2: 3.0, class: 2 }, { x1: 7.3, x2: 2.9, class: 2 }
  ];

  const classColors = ['#10b981', '#3b82f6', '#a855f7'];
  const classNames = ['Setosa', 'Versicolor', 'Virginica'];

  // 计算总体质心
  const globalCentroid = useMemo(() => {
    const sumX1 = irisData.reduce((sum, p) => sum + p.x1, 0);
    const sumX2 = irisData.reduce((sum, p) => sum + p.x2, 0);
    return {
      x1: sumX1 / irisData.length,
      x2: sumX2 / irisData.length
    };
  }, []);

  // 计算各类别质心（考虑收缩阈值）
  const centroids = useMemo(() => {
    const cents = [0, 1, 2].map(cls => {
      const classPoints = irisData.filter(p => p.class === cls);
      const sumX1 = classPoints.reduce((sum, p) => sum + p.x1, 0);
      const sumX2 = classPoints.reduce((sum, p) => sum + p.x2, 0);
      const cx1 = sumX1 / classPoints.length;
      const cx2 = sumX2 / classPoints.length;
      
      // 应用收缩阈值：向总体质心靠拢
      const shrinkFactor = shrinkThreshold / 10;
      return {
        x1: cx1 + (globalCentroid.x1 - cx1) * shrinkFactor,
        x2: cx2 + (globalCentroid.x2 - cx2) * shrinkFactor
      };
    });
    return cents;
  }, [shrinkThreshold, globalCentroid]);

  // 最近质心分类
  const nccPredict = (x1: number, x2: number) => {
    const distances = centroids.map((c, idx) => ({
      class: idx,
      dist: Math.sqrt(Math.pow(x1 - c.x1, 2) + Math.pow(x2 - c.x2, 2))
    }));
    distances.sort((a, b) => a.dist - b.dist);
    return distances[0].class;
  };

  // 生成决策边界网格
  const gridSize = 40;
  const grid = useMemo(() => {
    const result: Array<{x1: number, x2: number, class: number}> = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = 4.0 + (i / gridSize) * 4.0;
        const x2 = 2.0 + (j / gridSize) * 2.5;
        const cls = nccPredict(x1, x2);
        result.push({ x1, x2, class: cls });
      }
    }
    return result;
  }, [centroids]);

  return (
    <div className="space-y-6">
      {/* 收缩阈值控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-2 block">
          收缩阈值 (Shrink Threshold) = {shrinkThreshold}
          {shrinkThreshold === 0 && <span className="ml-2 text-blue-600">(无收缩)</span>}
          {shrinkThreshold > 5 && <span className="ml-2 text-orange-600">(高度收缩)</span>}
        </label>
        <input
          type="range"
          min="0"
          max="8"
          step="1"
          value={shrinkThreshold}
          onChange={(e) => setShrinkThreshold(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-600 mt-1">
          <span>0 (无)</span>
          <span>4</span>
          <span>8 (高)</span>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          最近质心分类器（NCC）
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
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
            
            {/* 刻度 */}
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

            {/* 质心间连线（中垂线的基础） */}
            {centroids.map((c1, i) =>
              centroids.slice(i + 1).map((c2, j) => {
                const x1Pos = 50 + ((c1.x1 - 4.0) / 4.0) * 500;
                const y1Pos = 400 - ((c1.x2 - 2.0) / 2.5) * 350;
                const x2Pos = 50 + ((c2.x1 - 4.0) / 4.0) * 500;
                const y2Pos = 400 - ((c2.x2 - 2.0) / 2.5) * 350;
                
                return (
                  <line
                    key={`${i}-${j}`}
                    x1={x1Pos}
                    y1={y1Pos}
                    x2={x2Pos}
                    y2={y2Pos}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                    opacity="0.5"
                  />
                );
              })
            )}

            {/* 数据点 */}
            {irisData.map((point, i) => {
              const xPos = 50 + ((point.x1 - 4.0) / 4.0) * 500;
              const yPos = 400 - ((point.x2 - 2.0) / 2.5) * 350;
              
              return (
                <circle
                  key={i}
                  cx={xPos}
                  cy={yPos}
                  r="4"
                  fill={classColors[point.class]}
                  stroke="white"
                  strokeWidth="1"
                  opacity="0.6"
                />
              );
            })}

            {/* 质心标记 */}
            {centroids.map((c, idx) => {
              const xPos = 50 + ((c.x1 - 4.0) / 4.0) * 500;
              const yPos = 400 - ((c.x2 - 2.0) / 2.5) * 350;
              
              return (
                <g key={idx}>
                  <motion.circle
                    cx={xPos}
                    cy={yPos}
                    r="10"
                    fill={classColors[idx]}
                    stroke="white"
                    strokeWidth="3"
                    animate={{ cx: xPos, cy: yPos }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.circle
                    cx={xPos}
                    cy={yPos}
                    r="4"
                    fill="white"
                    animate={{ cx: xPos, cy: yPos }}
                    transition={{ duration: 0.5 }}
                  />
                  <text
                    x={xPos}
                    y={yPos - 18}
                    fontSize="12"
                    fill={classColors[idx]}
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    μ{idx + 1}
                  </text>
                </g>
              );
            })}

            {/* 总体质心（仅在收缩时显示） */}
            {shrinkThreshold > 0 && (
              <g>
                <circle
                  cx={50 + ((globalCentroid.x1 - 4.0) / 4.0) * 500}
                  cy={400 - ((globalCentroid.x2 - 2.0) / 2.5) * 350}
                  r="8"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
                <text
                  x={50 + ((globalCentroid.x1 - 4.0) / 4.0) * 500}
                  y={400 - ((globalCentroid.x2 - 2.0) / 2.5) * 350 + 20}
                  fontSize="11"
                  fill="#f59e0b"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  μₓ
                </text>
              </g>
            )}

            {/* 图例 */}
            <g transform="translate(430, 70)">
              <rect x="0" y="0" width="150" height="120" fill="white" stroke="#cbd5e1" strokeWidth="1.5" rx="5" />
              {classNames.map((name, idx) => (
                <g key={idx} transform={`translate(15, ${20 + idx * 25})`}>
                  <circle cx="8" cy="0" r="5" fill={classColors[idx]} stroke="white" strokeWidth="1" />
                  <text x="20" y="4" fontSize="11" fill="#64748b">{name}</text>
                </g>
              ))}
              <text x="15" y="100" fontSize="10" fill="#64748b">
                μᵢ = 质心
              </text>
            </g>
          </svg>

          <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
            <div className="text-sm text-blue-900">
              <strong>决策边界：</strong>任意两个质心的中垂线（Voronoi图）
              <br />
              <strong>分类规则：</strong>查询点属于距离最近的质心所代表的类别
              <br />
              <strong>收缩效果：</strong>阈值增大时，类别质心向总体质心μₓ靠拢，边界变化
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <div className="text-sm text-blue-900 space-y-2">
          <p>
            <strong>💡 质心计算：</strong>
            μₖ = (1/count(Cₖ)) Σ x⁽ⁱ⁾，即该类别所有样本点的平均位置
          </p>
          <p>
            <strong>💡 中垂线性质：</strong>
            中垂线上任意点到两个质心的距离相等，因此构成决策边界
          </p>
          <p>
            <strong>💡 收缩阈值：</strong>
            让各类别质心向总体质心收缩，可以调节决策边界的形状
          </p>
        </div>
      </div>
    </div>
  );
}
