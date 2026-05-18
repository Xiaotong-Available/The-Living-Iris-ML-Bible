'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function GaussianKernelCovarianceExplorer() {
  const [lengthScale, setLengthScale] = useState(1);
  const [selectedRow, setSelectedRow] = useState(25);
  const [viewMode, setViewMode] = useState<'heatmap' | 'surface' | 'row'>('heatmap');

  const xRange = { min: -8, max: 8 };
  const numPoints = 50;

  const { xPoints, covMatrix, rowDistribution } = useMemo(() => {
    const xPoints = Array.from({ length: numPoints }, (_, i) => 
      xRange.min + (i / (numPoints - 1)) * (xRange.max - xRange.min)
    );

    const gaussianKernel = (x1: number, x2: number) => {
      return Math.exp(-0.5 * Math.pow((x1 - x2) / lengthScale, 2));
    };

    const covMatrix = xPoints.map(xi => 
      xPoints.map(xj => gaussianKernel(xi, xj))
    );

    const rowDistribution = covMatrix[selectedRow];

    return { xPoints, covMatrix, rowDistribution };
  }, [lengthScale, selectedRow]);

  const width = 1000;
  const height = 600;
  const padding = { top: 50, right: 40, bottom: 60, left: 60 };

  const heatmapSize = 400;
  const cellSize = heatmapSize / numPoints;

  const renderHeatmap = () => (
    <div className="space-y-4">
      <div className="flex justify-center">
        <svg width={heatmapSize + 100} height={heatmapSize + 100} className="border-2 border-slate-200 rounded-lg bg-white">
          <text x={(heatmapSize + 100) / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
            协方差矩阵热图（无限大矩阵的离散化）
          </text>

          <g transform={`translate(50, 50)`}>
            {covMatrix.map((row, i) => (
              row.map((value, j) => (
                <rect
                  key={`${i}-${j}`}
                  x={j * cellSize}
                  y={i * cellSize}
                  width={cellSize}
                  height={cellSize}
                  fill={`rgba(59, 130, 246, ${value})`}
                  stroke="none"
                  className={i === selectedRow || j === selectedRow ? 'stroke-red-500 stroke-2' : ''}
                />
              ))
            ))}

            <line x1={0} y1={0} x2={heatmapSize} y2={heatmapSize} stroke="#fbbf24" strokeWidth={3} strokeDasharray="5,5" />

            <text x={heatmapSize / 2} y={heatmapSize + 30} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              xⱼ →
            </text>
            <text x={-30} y={heatmapSize / 2} textAnchor="middle" transform={`rotate(-90, -30, ${heatmapSize / 2})`} className="text-xs fill-slate-600 font-medium">
              xᵢ →
            </text>

            <text x={heatmapSize + 10} y={heatmapSize / 2} className="text-xs fill-yellow-600 font-bold">
              对角线：方差
            </text>
          </g>
        </svg>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
        <div className="font-semibold text-blue-800 mb-2">选择行索引（观察协方差矩阵的某一行）</div>
        <input
          type="range"
          min="0"
          max={numPoints - 1}
          value={selectedRow}
          onChange={(e) => setSelectedRow(parseInt(e.target.value))}
          className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-xs text-slate-600 mt-2">
          <span>x = {xPoints[0].toFixed(1)}</span>
          <span className="font-bold text-blue-700">当前: x = {xPoints[selectedRow].toFixed(1)}</span>
          <span>x = {xPoints[numPoints - 1].toFixed(1)}</span>
        </div>
      </div>
    </div>
  );

  const renderSurface = () => {
    const surfaceWidth = 600;
    const surfaceHeight = 500;
    const step = 5;
    
    return (
      <div className="flex justify-center">
        <svg width={surfaceWidth} height={surfaceHeight} className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-white to-slate-50">
          <text x={surfaceWidth / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
            协方差矩阵3D曲面（透视投影）
          </text>

          <g transform={`translate(${surfaceWidth / 2}, ${surfaceHeight / 2 + 50})`}>
            {Array.from({ length: Math.floor(numPoints / step) }).map((_, i) => {
              const row = i * step;
              return (
                <motion.path
                  key={`row-${i}`}
                  d={Array.from({ length: Math.floor(numPoints / step) }).map((_, j) => {
                    const col = j * step;
                    const x = (col - numPoints / 2) * 4;
                    const y = (row - numPoints / 2) * 4 * 0.5;
                    const z = covMatrix[row][col] * 100;
                    
                    const projX = x - y * 0.5;
                    const projY = -z + y * 0.3;
                    
                    return `${j === 0 ? 'M' : 'L'} ${projX} ${projY}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth={1}
                  opacity={0.6}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.02 }}
                />
              );
            })}

            {Array.from({ length: Math.floor(numPoints / step) }).map((_, j) => {
              const col = j * step;
              return (
                <motion.path
                  key={`col-${j}`}
                  d={Array.from({ length: Math.floor(numPoints / step) }).map((_, i) => {
                    const row = i * step;
                    const x = (col - numPoints / 2) * 4;
                    const y = (row - numPoints / 2) * 4 * 0.5;
                    const z = covMatrix[row][col] * 100;
                    
                    const projX = x - y * 0.5;
                    const projY = -z + y * 0.3;
                    
                    return `${i === 0 ? 'M' : 'L'} ${projX} ${projY}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth={1}
                  opacity={0.4}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: j * 0.02 }}
                />
              );
            })}

            <text x={-250} y={200} className="text-xs fill-slate-600 font-medium">xᵢ</text>
            <text x={250} y={150} className="text-xs fill-slate-600 font-medium">xⱼ</text>
            <text x={0} y={-150} className="text-xs fill-slate-600 font-medium">k(xᵢ, xⱼ)</text>
          </g>
        </svg>
      </div>
    );
  };

  const renderRowDistribution = () => {
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = 300;
    const maxVal = Math.max(...rowDistribution);

    return (
      <div className="space-y-4">
        <div className="flex justify-center">
          <svg width={width} height={chartHeight + 100} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              协方差矩阵第{selectedRow}行：k(x={xPoints[selectedRow].toFixed(1)}, xⱼ)
            </text>

            <g transform={`translate(${padding.left}, ${padding.top})`}>
              <line x1={0} y1={chartHeight} x2={chartWidth} y2={chartHeight} stroke="#94a3b8" strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={chartHeight} stroke="#94a3b8" strokeWidth={2} />

              <motion.path
                d={xPoints.map((x, i) => {
                  const sx = (i / (numPoints - 1)) * chartWidth;
                  const sy = chartHeight - (rowDistribution[i] / maxVal) * (chartHeight - 20);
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
                d={xPoints.map((x, i) => {
                  const sx = (i / (numPoints - 1)) * chartWidth;
                  const sy = chartHeight - (rowDistribution[i] / maxVal) * (chartHeight - 20);
                  return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
                }).join(' ') + ` L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`}
                fill="#3b82f6"
                fillOpacity={0.2}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              <circle
                cx={(selectedRow / (numPoints - 1)) * chartWidth}
                cy={chartHeight - (rowDistribution[selectedRow] / maxVal) * (chartHeight - 20)}
                r={6}
                fill="#ef4444"
                stroke="white"
                strokeWidth={2}
              />

              <line
                x1={(selectedRow / (numPoints - 1)) * chartWidth}
                y1={0}
                x2={(selectedRow / (numPoints - 1)) * chartWidth}
                y2={chartHeight}
                stroke="#ef4444"
                strokeWidth={2}
                strokeDasharray="5,5"
                opacity={0.5}
              />

              <text x={chartWidth / 2} y={chartHeight + 40} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                xⱼ
              </text>
              <text x={-10} y={-10} className="text-xs fill-slate-600 font-medium">
                k(xᵢ, xⱼ)
              </text>

              <text 
                x={(selectedRow / (numPoints - 1)) * chartWidth} 
                y={-10} 
                textAnchor="middle" 
                className="text-xs fill-red-600 font-bold"
              >
                xᵢ = {xPoints[selectedRow].toFixed(1)}
              </text>
            </g>
          </svg>
        </div>

        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">📊</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">协方差矩阵的每一行含义</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>物理意义：</strong>第i行表示位置xᵢ与所有其他位置xⱼ的协方差</div>
                <div>• <strong>峰值位置：</strong>在xⱼ = xᵢ处达到最大值（方差）</div>
                <div>• <strong>衰减特性：</strong>随|xⱼ - xᵢ|增大而指数衰减</div>
                <div>• <strong>对称性：</strong>第i行 = 第i列（协方差矩阵对称）</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              高斯核协方差矩阵：无限维结构
            </h3>
            <p className="text-blue-100 text-sm">
              探索协方差矩阵的方差（对角线）与协方差（非对角线）
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>Length Scale: l = {lengthScale.toFixed(1)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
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
            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0.5 (快速衰减)</span>
            <span>3.0 (缓慢衰减)</span>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-3 gap-4">
          <button
            onClick={() => setViewMode('heatmap')}
            className={`p-4 rounded-xl border-2 transition-all ${
              viewMode === 'heatmap'
                ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white border-blue-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold mb-1">🔲 热图视图</div>
            <div className="text-xs opacity-90">协方差矩阵结构</div>
          </button>

          <button
            onClick={() => setViewMode('surface')}
            className={`p-4 rounded-xl border-2 transition-all ${
              viewMode === 'surface'
                ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white border-blue-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold mb-1">📐 3D曲面</div>
            <div className="text-xs opacity-90">立体视角</div>
          </button>

          <button
            onClick={() => setViewMode('row')}
            className={`p-4 rounded-xl border-2 transition-all ${
              viewMode === 'row'
                ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white border-blue-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold mb-1">📊 单行分析</div>
            <div className="text-xs opacity-90">观察某一行</div>
          </button>
        </div>

        <div className="mb-6">
          {viewMode === 'heatmap' && renderHeatmap()}
          {viewMode === 'surface' && renderSurface()}
          {viewMode === 'row' && renderRowDistribution()}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🎯 方差 vs 协方差</h4>
            <div className="text-xs text-slate-700 space-y-3">
              <div className="bg-white rounded-lg p-3">
                <div className="font-semibold text-purple-700 mb-2">对角线元素（方差）</div>
                <div className="space-y-1">
                  <div>• k(xᵢ, xᵢ) = 1（标准化核）</div>
                  <div>• 所有位置方差相同</div>
                  <div>• 体现"先验不确定性"</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-3">
                <div className="font-semibold text-blue-700 mb-2">非对角元素（协方差）</div>
                <div className="space-y-1">
                  <div>• k(xᵢ, xⱼ) = exp(-|xᵢ-xⱼ|²/2l²)</div>
                  <div>• 距离越近，协方差越大</div>
                  <div>• l控制衰减速度</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 高斯核公式解读</h4>
            <div className="bg-white rounded-lg p-4 mb-3">
              <div className="font-mono text-center mb-2">
                k(xᵢ, xⱼ) = exp(-|xᵢ - xⱼ|² / (2l²))
              </div>
            </div>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>|xᵢ - xⱼ|：</strong>两点距离</div>
              <div>• <strong>l（Length Scale）：</strong>影响范围参数</div>
              <div>• <strong>指数衰减：</strong>距离↑ → 协方差↓</div>
              <div>• <strong>l越大：</strong>影响范围越广，曲线越平滑</div>
              <div>• <strong>l越小：</strong>局部性越强，曲线越灵活</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4 border border-orange-300">
          <div className="flex gap-3">
            <span className="text-orange-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-orange-900 mb-2">为什么叫"无限大"协方差矩阵？</div>
              <div className="text-xs text-orange-800 space-y-1">
                <div>• <strong>连续区间：</strong>理论上x ∈ ℝ，有无穷多个点</div>
                <div>• <strong>离散化：</strong>实践中选择有限个点（如50个）进行计算</div>
                <div>• <strong>矩阵维度：</strong>50×50矩阵只是无限矩阵的"窗口"</div>
                <div>• <strong>核心思想：</strong>任意两点xᵢ和xⱼ都通过核函数k(xᵢ, xⱼ)建立协方差关系</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-4 border border-cyan-200">
          <div className="flex gap-3">
            <span className="text-cyan-600 text-xl">🔍</span>
            <div>
              <div className="font-bold text-cyan-900 mb-2">关键洞察</div>
              <div className="text-xs text-cyan-800 space-y-1">
                <div>• <strong>热图视图：</strong>对角线最亮（方差=1），离对角线越远越暗（协方差↓）</div>
                <div>• <strong>3D曲面：</strong>沿对角线形成"山脊"，垂直对角线方向快速衰减</div>
                <div>• <strong>单行分析：</strong>每一行都是以xᵢ为中心的高斯型函数</div>
                <div>• <strong>Length Scale：</strong>l↑ → 矩阵更"模糊" → 函数更平滑</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
