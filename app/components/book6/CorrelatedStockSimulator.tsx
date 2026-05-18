'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type Stock = {
  name: string;
  mu: number;
  sigma: number;
  color: string;
};

export default function CorrelatedStockSimulator() {
  const [numStocks, setNumStocks] = useState(3);
  const [numPaths, setNumPaths] = useState(50);
  const [numDays, setNumDays] = useState(252);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showCholesky, setShowCholesky] = useState(true);

  const stocks: Stock[] = [
    { name: 'Stock A', mu: 0.15, sigma: 0.25, color: '#3b82f6' },
    { name: 'Stock B', mu: 0.12, sigma: 0.20, color: '#ef4444' },
    { name: 'Stock C', mu: 0.18, sigma: 0.30, color: '#10b981' },
    { name: 'Stock D', mu: 0.10, sigma: 0.18, color: '#f59e0b' },
    { name: 'Stock E', mu: 0.14, sigma: 0.22, color: '#8b5cf6' },
  ];

  const selectedStocks = stocks.slice(0, numStocks);

  const randomNormal = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  const generateCorrelationMatrix = useMemo(() => {
    const rho = Array(numStocks).fill(0).map(() =>
      Array(numStocks).fill(0).map(() => (Math.random() * 0.4 + 0.3) * (Math.random() > 0.5 ? 1 : -1))
    );
    for (let i = 0; i < numStocks; i++) {
      rho[i][i] = 1;
      for (let j = 0; j < i; j++) {
        rho[i][j] = rho[j][i];
      }
    }
    return rho;
  }, [numStocks]);

  const covarianceMatrix = useMemo(() => {
    const cov = Array(numStocks).fill(0).map((_, i) =>
      Array(numStocks).fill(0).map((_, j) => {
        return selectedStocks[i].sigma * selectedStocks[j].sigma * generateCorrelationMatrix[i][j];
      })
    );
    return cov;
  }, [numStocks, selectedStocks, generateCorrelationMatrix]);

  const choleskyDecomposition = useMemo(() => {
    const L = Array(numStocks).fill(0).map(() => Array(numStocks).fill(0));
    
    for (let i = 0; i < numStocks; i++) {
      for (let j = 0; j <= i; j++) {
        let sum = 0;
        for (let k = 0; k < j; k++) {
          sum += L[i][k] * L[j][k];
        }
        
        if (i === j) {
          L[i][j] = Math.sqrt(Math.max(covarianceMatrix[i][i] - sum, 0.001));
        } else {
          L[i][j] = (covarianceMatrix[i][j] - sum) / Math.max(L[j][j], 0.001);
        }
      }
    }
    return L;
  }, [covarianceMatrix, numStocks]);

  const simulatedPaths = useMemo(() => {
    const dt = 1 / 252;
    const paths: number[][][] = [];

    for (let path = 0; path < numPaths; path++) {
      const stockPaths: number[][] = Array(numStocks).fill(0).map(() => [100]);
      
      for (let t = 1; t <= numDays; t++) {
        const Z = Array(numStocks).fill(0).map(() => randomNormal());
        const dW = Array(numStocks).fill(0);
        
        for (let i = 0; i < numStocks; i++) {
          for (let j = 0; j <= i; j++) {
            dW[i] += choleskyDecomposition[i][j] * Z[j];
          }
        }
        
        for (let i = 0; i < numStocks; i++) {
          const mu = selectedStocks[i].mu;
          const sigma = selectedStocks[i].sigma;
          const logReturn = (mu - 0.5 * sigma ** 2) * dt + Math.sqrt(dt) * dW[i];
          stockPaths[i].push(stockPaths[i][t - 1] * Math.exp(logReturn));
        }
      }
      paths.push(stockPaths);
    }
    
    return paths;
  }, [numStocks, numPaths, numDays, selectedStocks, choleskyDecomposition]);

  const width = 1000;
  const height = 400;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const allPrices = simulatedPaths.flat(2);
  const yMin = Math.min(...allPrices) * 0.95;
  const yMax = Math.max(...allPrices) * 1.05;

  const xScale = (day: number) => padding.left + (day / numDays) * chartWidth;
  const yScale = (price: number) => padding.top + chartHeight - ((price - yMin) / (yMax - yMin)) * chartHeight;

  const heatmapSize = 300;
  const cellSize = (heatmapSize - 40) / numStocks;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-teal-200 overflow-hidden">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              相关股价蒙特卡洛模拟器
            </h3>
            <p className="text-teal-100 text-sm">
              多资产组合模拟（图32-35复现）
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>股票数: {numStocks}</div>
              <div>路径数: {numPaths}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                股票数量: {numStocks}
              </label>
            </div>
            <input
              type="range"
              min="2"
              max="5"
              step="1"
              value={numStocks}
              onChange={(e) => setNumStocks(parseInt(e.target.value))}
              className="w-full h-2 bg-teal-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>2</span>
              <span>5</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                模拟路径: {numPaths}
              </label>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="10"
              value={numPaths}
              onChange={(e) => setNumPaths(parseInt(e.target.value))}
              className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>10</span>
              <span>100</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                模拟天数: {numDays}
              </label>
            </div>
            <input
              type="range"
              min="50"
              max="252"
              step="50"
              value={numDays}
              onChange={(e) => setNumDays(parseInt(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>50</span>
              <span>252</span>
            </div>
          </div>
        </div>

        <div className="mb-6 flex gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showHeatmap}
              onChange={(e) => setShowHeatmap(e.target.checked)}
              className="w-4 h-4 accent-teal-500"
            />
            显示协方差矩阵热图（图33）
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showCholesky}
              onChange={(e) => setShowCholesky(e.target.checked)}
              className="w-4 h-4 accent-cyan-500"
            />
            显示Cholesky分解（图34）
          </label>
        </div>

        {(showHeatmap || showCholesky) && (
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {showHeatmap && (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                <h4 className="font-bold text-purple-800 mb-4 text-center">协方差矩阵 Σ（图33左）</h4>
                <svg width={heatmapSize} height={heatmapSize} className="mx-auto">
                  {covarianceMatrix.map((row, i) => (
                    row.map((value, j) => {
                      const maxVal = Math.max(...covarianceMatrix.flat().map(Math.abs));
                      const intensity = Math.abs(value) / maxVal;
                      const color = value >= 0 
                        ? `rgba(59, 130, 246, ${intensity})`
                        : `rgba(239, 68, 68, ${intensity})`;
                      
                      return (
                        <g key={`${i}-${j}`}>
                          <motion.rect
                            x={20 + j * cellSize}
                            y={20 + i * cellSize}
                            width={cellSize - 2}
                            height={cellSize - 2}
                            fill={color}
                            stroke="#fff"
                            strokeWidth={1}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: (i + j) * 0.05 }}
                          />
                          {cellSize > 40 && (
                            <text
                              x={20 + j * cellSize + cellSize / 2}
                              y={20 + i * cellSize + cellSize / 2}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              className="text-[10px] fill-slate-700 font-semibold"
                            >
                              {value.toFixed(2)}
                            </text>
                          )}
                        </g>
                      );
                    })
                  ))}
                  {selectedStocks.map((stock, i) => (
                    <g key={`label-${i}`}>
                      <text
                        x={20 + i * cellSize + cellSize / 2}
                        y={12}
                        textAnchor="middle"
                        className="text-[10px] fill-slate-600 font-semibold"
                      >
                        {stock.name}
                      </text>
                      <text
                        x={12}
                        y={20 + i * cellSize + cellSize / 2}
                        textAnchor="end"
                        dominantBaseline="middle"
                        className="text-[10px] fill-slate-600 font-semibold"
                      >
                        {stock.name}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            )}

            {showCholesky && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <h4 className="font-bold text-green-800 mb-4 text-center">Cholesky分解 L（图34）</h4>
                <svg width={heatmapSize} height={heatmapSize} className="mx-auto">
                  {choleskyDecomposition.map((row, i) => (
                    row.map((value, j) => {
                      const maxVal = Math.max(...choleskyDecomposition.flat().map(Math.abs));
                      const intensity = Math.abs(value) / maxVal;
                      const isLowerTriangle = i >= j;
                      
                      return (
                        <g key={`${i}-${j}`}>
                          <motion.rect
                            x={20 + j * cellSize}
                            y={20 + i * cellSize}
                            width={cellSize - 2}
                            height={cellSize - 2}
                            fill={isLowerTriangle ? `rgba(16, 185, 129, ${intensity})` : '#f1f5f9'}
                            stroke="#fff"
                            strokeWidth={1}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: (i + j) * 0.05 }}
                          />
                          {isLowerTriangle && cellSize > 40 && (
                            <text
                              x={20 + j * cellSize + cellSize / 2}
                              y={20 + i * cellSize + cellSize / 2}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              className="text-[10px] fill-slate-700 font-semibold"
                            >
                              {value.toFixed(2)}
                            </text>
                          )}
                        </g>
                      );
                    })
                  ))}
                  {selectedStocks.map((stock, i) => (
                    <g key={`label-${i}`}>
                      <text
                        x={20 + i * cellSize + cellSize / 2}
                        y={12}
                        textAnchor="middle"
                        className="text-[10px] fill-slate-600 font-semibold"
                      >
                        {stock.name}
                      </text>
                      <text
                        x={12}
                        y={20 + i * cellSize + cellSize / 2}
                        textAnchor="end"
                        dominantBaseline="middle"
                        className="text-[10px] fill-slate-600 font-semibold"
                      >
                        {stock.name}
                      </text>
                    </g>
                  ))}
                </svg>
                <div className="text-xs text-slate-600 text-center mt-2">
                  Σ = L @ Lᵀ（下三角矩阵）
                </div>
              </div>
            )}
          </div>
        )}

        <div className="bg-white rounded-xl p-4 border border-slate-200 mb-6">
          <h4 className="font-bold text-slate-800 mb-3 text-center">相关股价模拟轨迹（图35）</h4>
          <div className="flex justify-center">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-gradient-to-br from-white to-slate-50">
              <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
                {numStocks}只相关股票 × {numPaths}条路径（{numDays}天）
              </text>

              <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
              <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

              {[80, 100, 120, 140].map((price) => (
                <g key={price}>
                  <line x1={padding.left} y1={yScale(price)} x2={padding.left + chartWidth} y2={yScale(price)} stroke="#e5e7eb" strokeWidth={1} strokeDasharray="3,3" />
                  <text x={padding.left - 5} y={yScale(price) + 4} textAnchor="end" className="text-xs fill-slate-600">
                    ${price}
                  </text>
                </g>
              ))}

              {simulatedPaths.slice(0, Math.min(numPaths, 50)).map((pathSet, pathIdx) => (
                pathSet.map((stockPath, stockIdx) => (
                  <motion.path
                    key={`${pathIdx}-${stockIdx}`}
                    d={stockPath.map((price, day) => `${day === 0 ? 'M' : 'L'} ${xScale(day)} ${yScale(price)}`).join(' ')}
                    fill="none"
                    stroke={selectedStocks[stockIdx].color}
                    strokeWidth={1}
                    opacity={0.15}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: pathIdx * 0.01 }}
                  />
                ))
              ))}

              <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                交易日
              </text>
              <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
                股价 ($)
              </text>

              <g transform={`translate(${padding.left + chartWidth - 100}, ${padding.top + 10})`}>
                <rect x={0} y={0} width={95} height={20 + numStocks * 18} fill="white" fillOpacity={0.95} stroke="#cbd5e1" strokeWidth={1} rx={4} />
                <text x={8} y={15} className="text-xs fill-slate-700 font-semibold">图例</text>
                {selectedStocks.map((stock, i) => (
                  <g key={i}>
                    <line x1={8} y1={28 + i * 18} x2={28} y2={28 + i * 18} stroke={stock.color} strokeWidth={2} />
                    <text x={35} y={32 + i * 18} className="text-xs fill-slate-600">{stock.name}</text>
                  </g>
                ))}
              </g>
            </svg>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {selectedStocks.map((stock) => (
            <motion.div
              key={stock.name}
              className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-4 border border-slate-200"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: stock.color }}></div>
                <div className="font-bold text-slate-800">{stock.name}</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• µ = {(stock.mu * 100).toFixed(1)}%（年化收益）</div>
                <div>• σ = {(stock.sigma * 100).toFixed(1)}%（年化波动）</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-200">
          <div className="flex gap-3">
            <span className="text-teal-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-teal-900 mb-2">核心洞察</div>
              <div className="text-xs text-teal-800 space-y-1">
                <div>• <strong>图33：</strong>协方差矩阵热图展示股票间相关性（蓝色正相关，红色负相关）</div>
                <div>• <strong>图34：</strong>Cholesky分解得到下三角矩阵L（绿色），用于生成相关随机数</div>
                <div>• <strong>图35：</strong>多条相关股价模拟轨迹，同色路径属于同一股票</div>
                <div>• <strong>相关性体现：</strong>正相关股票倾向同涨同跌，负相关股票反向运动</div>
                <div>• <strong>风险分散：</strong>低相关或负相关资产组合可降低整体风险</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
