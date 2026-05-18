'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function PosteriorComputationVisualizer() {
  const [numSamples, setNumSamples] = useState(5);
  const [lengthScale, setLengthScale] = useState(1);
  const [showMatrixSteps, setShowMatrixSteps] = useState(false);

  const samplePoints = useMemo(() => {
    return Array.from({ length: numSamples }, (_, i) => {
      const x = -6 + (i / (numSamples - 1)) * 12;
      const y = Math.sin(x * 0.5) + (Math.random() - 0.5) * 0.3;
      return { x, y };
    });
  }, [numSamples]);

  const xRange = { min: -8, max: 8 };
  const numPredPoints = 50;

  const rbfKernel = (x1: number, x2: number) => {
    return Math.exp(-0.5 * Math.pow((x1 - x2) / lengthScale, 2));
  };

  const { K11, K22, K12, K21, K11_inv, posterior } = useMemo(() => {
    const x1 = samplePoints.map(p => p.x);
    const y1 = samplePoints.map(p => p.y);

    const xPred = Array.from({ length: numPredPoints }, (_, i) => 
      xRange.min + (i / (numPredPoints - 1)) * (xRange.max - xRange.min)
    );

    const K11 = x1.map(xi => x1.map(xj => rbfKernel(xi, xj) + (xi === xj ? 0.01 : 0)));
    const K22 = xPred.map(xi => xPred.map(xj => rbfKernel(xi, xj)));
    const K12 = x1.map(xi => xPred.map(xj => rbfKernel(xi, xj)));
    const K21 = K12[0].map((_, colIndex) => K12.map(row => row[colIndex]));

    const K11_inv = invertMatrix(K11);

    const meanPost = K21.map(row => 
      row.reduce((sum, val, idx) => sum + val * K11_inv[idx].reduce((s, v, j) => s + v * y1[j], 0), 0)
    );

    const K21_K11inv = K21.map(row => 
      K11_inv[0].map((_, colIdx) => 
        row.reduce((sum, val, idx) => sum + val * K11_inv[idx][colIdx], 0)
      )
    );

    const K21_K11inv_K12 = K21_K11inv.map(row => 
      K12[0].map((_, colIdx) => 
        row.reduce((sum, val, idx) => sum + val * K12[idx][colIdx], 0)
      )
    );

    const covPost = K22.map((row, i) => 
      row.map((val, j) => val - K21_K11inv_K12[i][j])
    );

    const stdPost = covPost.map((row, i) => Math.sqrt(Math.max(row[i], 0)));

    return { 
      K11, K22, K12, K21, K11_inv,
      posterior: { xPred, meanPost, stdPost, covPost, K21_K11inv, K21_K11inv_K12 }
    };
  }, [samplePoints, lengthScale]);

  function invertMatrix(matrix: number[][]): number[][] {
    const n = matrix.length;
    const augmented = matrix.map((row, i) => 
      [...row, ...Array(n).fill(0).map((_, j) => i === j ? 1 : 0)]
    );

    for (let i = 0; i < n; i++) {
      let maxRow = i;
      for (let k = i + 1; k < n; k++) {
        if (Math.abs(augmented[k][i]) > Math.abs(augmented[maxRow][i])) {
          maxRow = k;
        }
      }
      [augmented[i], augmented[maxRow]] = [augmented[maxRow], augmented[i]];

      const pivot = augmented[i][i];
      if (Math.abs(pivot) < 1e-10) continue;
      
      for (let j = 0; j < 2 * n; j++) {
        augmented[i][j] /= pivot;
      }

      for (let k = 0; k < n; k++) {
        if (k !== i) {
          const factor = augmented[k][i];
          for (let j = 0; j < 2 * n; j++) {
            augmented[k][j] -= factor * augmented[i][j];
          }
        }
      }
    }

    return augmented.map(row => row.slice(n));
  }

  const renderMatrixHeatmap = (matrix: number[][], title: string, maxSize = 200) => {
    const n = matrix.length;
    const m = matrix[0]?.length || 0;
    const cellSize = Math.min(maxSize / Math.max(n, m), 20);
    
    const maxVal = Math.max(...matrix.flat().map(v => Math.abs(v)));
    
    return (
      <div className="flex flex-col items-center">
        <div className="text-xs font-semibold text-slate-700 mb-2">{title}</div>
        <svg width={m * cellSize + 10} height={n * cellSize + 10}>
          {matrix.map((row, i) => (
            row.map((value, j) => {
              const intensity = Math.abs(value) / maxVal;
              const color = value >= 0 
                ? `rgba(59, 130, 246, ${intensity})`
                : `rgba(239, 68, 68, ${intensity})`;
              
              return (
                <rect
                  key={`${i}-${j}`}
                  x={j * cellSize + 5}
                  y={i * cellSize + 5}
                  width={cellSize - 1}
                  height={cellSize - 1}
                  fill={color}
                  stroke="#fff"
                  strokeWidth={0.5}
                />
              );
            })
          ))}
        </svg>
        <div className="text-xs text-slate-500 mt-1">{n} × {m}</div>
      </div>
    );
  };

  const width = 1000;
  const height = 500;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const yMin = -3;
  const yMax = 3;

  const xScale = (x: number) => padding.left + ((x - xRange.min) / (xRange.max - xRange.min)) * chartWidth;
  const yScale = (y: number) => padding.top + chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              后验计算过程：矩阵运算可视化
            </h3>
            <p className="text-green-100 text-sm">
              观察协方差矩阵的"塌陷"现象
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>样本点: {numSamples}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                样本点数量 = {numSamples}
              </label>
            </div>
            <input
              type="range"
              min="3"
              max="7"
              step="1"
              value={numSamples}
              onChange={(e) => setNumSamples(parseInt(e.target.value))}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>3个点</span>
              <span>7个点</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Length Scale l = {lengthScale.toFixed(1)}
              </label>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={lengthScale}
              onChange={(e) => setLengthScale(parseFloat(e.target.value))}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5</span>
              <span>3.0</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showMatrixSteps}
              onChange={(e) => setShowMatrixSteps(e.target.checked)}
              className="w-4 h-4 accent-green-500"
            />
            显示矩阵运算步骤（计算过程详解）
          </label>
        </div>

        {showMatrixSteps && (
          <div className="mb-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-300">
            <h4 className="font-bold text-blue-800 mb-6 text-center text-lg">贝叶斯更新的矩阵运算流程</h4>
            
            <div className="grid md:grid-cols-5 gap-4 mb-8">
              {renderMatrixHeatmap(K21, 'K₂₁', 150)}
              <div className="flex items-center justify-center text-2xl text-blue-600">@</div>
              {renderMatrixHeatmap(K11_inv, 'K₁₁⁻¹', 150)}
              <div className="flex items-center justify-center text-2xl text-blue-600">=</div>
              {renderMatrixHeatmap(posterior.K21_K11inv, 'K₂₁K₁₁⁻¹', 150)}
            </div>

            <div className="text-center mb-4 text-sm text-blue-700 font-semibold">↓ 继续计算</div>

            <div className="grid md:grid-cols-5 gap-4 mb-8">
              {renderMatrixHeatmap(posterior.K21_K11inv, 'K₂₁K₁₁⁻¹', 150)}
              <div className="flex items-center justify-center text-2xl text-blue-600">@</div>
              {renderMatrixHeatmap(K12, 'K₁₂', 150)}
              <div className="flex items-center justify-center text-2xl text-blue-600">=</div>
              {renderMatrixHeatmap(posterior.K21_K11inv_K12, 'K₂₁K₁₁⁻¹K₁₂', 150)}
            </div>

            <div className="text-center mb-4 text-sm text-blue-700 font-semibold">↓ 最终步骤</div>

            <div className="grid md:grid-cols-5 gap-4">
              {renderMatrixHeatmap(K22, 'K₂₂ (先验)', 150)}
              <div className="flex items-center justify-center text-2xl text-red-600">−</div>
              {renderMatrixHeatmap(posterior.K21_K11inv_K12, 'K₂₁K₁₁⁻¹K₁₂', 150)}
              <div className="flex items-center justify-center text-2xl text-green-600">=</div>
              {renderMatrixHeatmap(posterior.covPost, 'Σ_post (后验)', 150)}
            </div>

            <div className="mt-6 bg-white rounded-xl p-4">
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>K₁₁⁻¹：</strong>样本协方差矩阵的逆，维度 {numSamples}×{numSamples}</div>
                <div>• <strong>K₂₁K₁₁⁻¹：</strong>中间结果，维度 {numPredPoints}×{numSamples}</div>
                <div>• <strong>K₂₁K₁₁⁻¹K₁₂：</strong>修正项，维度 {numPredPoints}×{numPredPoints}</div>
                <div>• <strong>后验协方差：</strong>Σ_post = K₂₂ - K₂₁K₁₁⁻¹K₁₂（不确定性减少）</div>
              </div>
            </div>
          </div>
        )}

        <div className="mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              后验分布：不确定性在样本点处塌陷
            </text>

            <line x1={padding.left} y1={yScale(0)} x2={padding.left + chartWidth} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3,3" />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            <motion.path
              d={posterior.xPred.map((x, i) => 
                `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(posterior.meanPost[i] + 2 * posterior.stdPost[i])}`
              ).join(' ') + ' L ' + posterior.xPred.slice().reverse().map((x, i) => 
                `${xScale(x)} ${yScale(posterior.meanPost[numPredPoints - 1 - i] - 2 * posterior.stdPost[numPredPoints - 1 - i])}`
              ).join(' L ') + ' Z'}
              fill="#10b981"
              fillOpacity={0.15}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />

            <motion.path
              d={posterior.xPred.map((x, i) => 
                `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(posterior.meanPost[i] + posterior.stdPost[i])}`
              ).join(' ') + ' L ' + posterior.xPred.slice().reverse().map((x, i) => 
                `${xScale(x)} ${yScale(posterior.meanPost[numPredPoints - 1 - i] - posterior.stdPost[numPredPoints - 1 - i])}`
              ).join(' L ') + ' Z'}
              fill="#10b981"
              fillOpacity={0.3}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />

            <motion.path
              d={posterior.xPred.map((x, i) => 
                `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(posterior.meanPost[i])}`
              ).join(' ')}
              fill="none"
              stroke="#10b981"
              strokeWidth={3}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5 }}
            />

            {samplePoints.map((point, idx) => (
              <g key={idx}>
                <motion.circle
                  cx={xScale(point.x)}
                  cy={yScale(point.y)}
                  r={6}
                  fill="#ef4444"
                  stroke="#fff"
                  strokeWidth={2}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
                <motion.line
                  x1={xScale(point.x)}
                  y1={padding.top}
                  x2={xScale(point.x)}
                  y2={padding.top + chartHeight}
                  stroke="#ef4444"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.3}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ duration: 0.5 }}
                />
              </g>
            ))}

            <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              输入 x
            </text>
            <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
              输出 y
            </text>
          </svg>
        </div>

        <div className="mb-6">
          <svg width={width} height={300} className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-white to-slate-50">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              后验标准差：观察"塌陷"现象
            </text>

            <g transform={`translate(${padding.left}, 50)`}>
              <line x1={0} y1={200} x2={chartWidth} y2={200} stroke="#94a3b8" strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={200} stroke="#94a3b8" strokeWidth={2} />

              <motion.path
                d={posterior.xPred.map((x, i) => {
                  const sx = ((x - xRange.min) / (xRange.max - xRange.min)) * chartWidth;
                  const sy = 200 - posterior.stdPost[i] * 60;
                  return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
                }).join(' ')}
                fill="none"
                stroke="#3b82f6"
                strokeWidth={3}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />

              <motion.path
                d={posterior.xPred.map((x, i) => {
                  const sx = ((x - xRange.min) / (xRange.max - xRange.min)) * chartWidth;
                  const sy = 200 - posterior.stdPost[i] * 60;
                  return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
                }).join(' ') + ` L ${chartWidth} 200 L 0 200 Z`}
                fill="#3b82f6"
                fillOpacity={0.2}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              {samplePoints.map((point, idx) => {
                const sx = ((point.x - xRange.min) / (xRange.max - xRange.min)) * chartWidth;
                const closestIdx = Math.round(((point.x - xRange.min) / (xRange.max - xRange.min)) * (numPredPoints - 1));
                const sy = 200 - posterior.stdPost[closestIdx] * 60;
                
                return (
                  <g key={idx}>
                    <line x1={sx} y1={0} x2={sx} y2={200} stroke="#ef4444" strokeWidth={2} strokeDasharray="5,5" opacity={0.5} />
                    <circle cx={sx} cy={sy} r={5} fill="#ef4444" stroke="white" strokeWidth={2} />
                  </g>
                );
              })}

              <text x={chartWidth / 2} y={230} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                输入 x
              </text>
              <text x={-10} y={100} textAnchor="middle" transform="rotate(-90, -10, 100)" className="text-xs fill-slate-600 font-medium">
                后验标准差 σ_post
              </text>
            </g>
          </svg>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 "塌陷"现象解读</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>样本点处：</strong>后验标准差 ≈ 0（不确定性消失）</div>
              <div>• <strong>远离样本点：</strong>后验标准差接近先验（不确定性回升）</div>
              <div>• <strong>数学原理：</strong>Σ_post = K₂₂ - K₂₁K₁₁⁻¹K₁₂</div>
              <div>• <strong>直观理解：</strong>"丝带"在样本点被扎紧，远处重新飘动</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🔢 矩阵运算要点</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>K₁₁求逆：</strong>计算复杂度O(n³)，n为样本数</div>
              <div>• <strong>矩阵乘法：</strong>K₂₁ @ K₁₁⁻¹ @ K₁₂</div>
              <div>• <strong>矩阵减法：</strong>K₂₂ - K₂₁K₁₁⁻¹K₁₂</div>
              <div>• <strong>对角元素：</strong>提取后验方差，开方得标准差</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-4 border border-cyan-200">
          <div className="flex gap-3">
            <span className="text-cyan-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-cyan-900 mb-2">关键洞察</div>
              <div className="text-xs text-cyan-800 space-y-1">
                <div>• <strong>贝叶斯更新本质：</strong>用数据"修正"先验协方差K₂₂</div>
                <div>• <strong>修正项K₂₁K₁₁⁻¹K₁₂：</strong>衡量样本点对预测点不确定性的减少量</div>
                <div>• <strong>样本点越多：</strong>后验协方差矩阵越"稀疏"（对角线外更接近0）</div>
                <div>• <strong>Length Scale影响：</strong>l越大，样本点影响范围越广，塌陷区域越宽</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
