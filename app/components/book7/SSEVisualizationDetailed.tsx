'use client';
import React, { useState } from 'react';

interface DataPoint {
  x: number;
  y: number;
}

export default function SSEVisualizationDetailed() {
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  
  const data: DataPoint[] = [
    { x: 1, y: 2.1 }, { x: 2, y: 3.8 }, { x: 3, y: 4.2 },
    { x: 4, y: 6.1 }, { x: 5, y: 7.8 }, { x: 6, y: 8.2 }, { x: 7, y: 9.9 }
  ];
  
  const n = data.length;
  const yMean = data.reduce((sum, p) => sum + p.y, 0) / n;
  const xMean = data.reduce((sum, p) => sum + p.x, 0) / n;
  
  const sumXY = data.reduce((sum, p) => sum + (p.x - xMean) * (p.y - yMean), 0);
  const sumX2 = data.reduce((sum, p) => sum + (p.x - xMean) ** 2, 0);
  const b1 = sumXY / sumX2;
  const b0 = yMean - b1 * xMean;
  
  const yPred = data.map(p => ({ x: p.x, y: b0 + b1 * p.x }));
  const residuals = data.map((p, i) => p.y - yPred[i].y);
  
  const SSE = residuals.reduce((sum, r) => sum + r ** 2, 0);
  const k = 2;
  const D = 1;
  const DFE = n - k;
  const MSE = SSE / DFE;
  const RMSE = Math.sqrt(MSE);
  
  const padding = 50;
  const width = 500;
  const height = 400;
  const plotWidth = width - 2 * padding;
  const plotHeight = height - 2 * padding;
  
  const xScale = (x: number) => padding + ((x - 0.5) / 7.5) * plotWidth;
  const yScale = (y: number) => height - padding - ((y - 0) / 12) * plotHeight;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-violet-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          ❌ 残差平方和 SSE 详解
        </h3>
        <p className="text-purple-100 text-sm">
          Sum of Squares for Error · 模型无法解释的变异
        </p>
      </div>

      <div className="p-6">
        {/* 公式定义 */}
        <div className="mb-6 bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6 border-2 border-purple-200">
          <h4 className="font-bold text-purple-900 mb-4 text-lg">📝 SSE 定义</h4>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <div className="text-sm text-purple-700 mb-2">残差平方和</div>
              <div className="font-mono text-2xl text-purple-900 text-center py-3">
                SSE = Σ (ε<sup>(i)</sup>)<sup>2</sup> = Σ (y<sup>(i)</sup> - ŷ<sup>(i)</sup>)<sup>2</sup>
              </div>
              <div className="text-xs text-purple-600 text-center mt-2">
                实际值y与预测值ŷ的偏差平方和
              </div>
            </div>
            
            <div className="bg-purple-100 rounded-lg p-3 border border-purple-300">
              <div className="text-sm text-purple-800">
                <strong>相信大家对残差平方和SSE已经很熟悉。</strong>比如，在最小二乘法中，我们通过最小化残差平方和SSE优化回归参数。
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* 几何可视化 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3">图10. 残差平方和SSE</h4>
            <svg width={width} height={height} className="bg-white rounded border border-slate-200">
              <defs>
                <pattern id="grid-sse" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width={width} height={height} fill="url(#grid-sse)" />
              
              {/* 坐标轴 */}
              <line x1={padding} y1={yScale(0)} x2={width - padding} y2={yScale(0)} stroke="#64748b" strokeWidth="2" />
              <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#64748b" strokeWidth="2" />
              
              {/* 均值线（虚线） */}
              <line
                x1={padding}
                y1={yScale(yMean)}
                x2={width - padding}
                y2={yScale(yMean)}
                stroke="#f59e0b"
                strokeWidth="1"
                strokeDasharray="5,5"
                opacity="0.3"
              />
              
              {/* 回归线 */}
              <line
                x1={xScale(0.5)}
                y1={yScale(b0 + b1 * 0.5)}
                x2={xScale(7.5)}
                y2={yScale(b0 + b1 * 7.5)}
                stroke="#3b82f6"
                strokeWidth="2"
              />
              <text x={width - padding - 80} y={yScale(b0 + b1 * 7)} className="text-xs" fill="#3b82f6">
                ŷ = b₀ + b₁x
              </text>
              
              {/* 残差 */}
              {data.map((point, i) => {
                const isHighlighted = highlightIndex === i;
                const residual = residuals[i];
                const squareSize = Math.abs(yScale(yPred[i].y) - yScale(point.y));
                
                return (
                  <g 
                    key={i} 
                    onMouseEnter={() => setHighlightIndex(i)}
                    onMouseLeave={() => setHighlightIndex(null)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* 残差线段 */}
                    <line
                      x1={xScale(point.x)}
                      y1={yScale(point.y)}
                      x2={xScale(point.x)}
                      y2={yScale(yPred[i].y)}
                      stroke={isHighlighted ? '#a855f7' : '#c084fc'}
                      strokeWidth={isHighlighted ? 3 : 2}
                      opacity={isHighlighted ? 1 : 0.6}
                    />
                    
                    {/* 正方形表示 ε² = (y - ŷ)² */}
                    {isHighlighted && (
                      <rect
                        x={xScale(point.x) - squareSize / 2}
                        y={Math.min(yScale(point.y), yScale(yPred[i].y))}
                        width={squareSize}
                        height={squareSize}
                        fill="#fbbf24"
                        opacity="0.3"
                        stroke="#f59e0b"
                        strokeWidth="2"
                      />
                    )}
                    
                    {/* 数据点 */}
                    <circle
                      cx={xScale(point.x)}
                      cy={yScale(point.y)}
                      r={isHighlighted ? 6 : 4}
                      fill={isHighlighted ? '#dc2626' : '#1e293b'}
                    />
                    
                    {/* 预测点 */}
                    <circle
                      cx={xScale(point.x)}
                      cy={yScale(yPred[i].y)}
                      r={3}
                      fill="#3b82f6"
                      opacity="0.7"
                    />
                    
                    {/* Error标签 */}
                    {isHighlighted && i === 0 && (
                      <>
                        <rect
                          x={xScale(point.x) - 60}
                          y={yScale(point.y) - 35}
                          width={50}
                          height={20}
                          fill="#fbbf24"
                        />
                        <text
                          x={xScale(point.x) - 35}
                          y={yScale(point.y) - 22}
                          className="text-xs font-bold"
                          fill="white"
                        >
                          Error
                        </text>
                      </>
                    )}
                    
                    {/* 标注 */}
                    {isHighlighted && (
                      <text
                        x={xScale(point.x) + 10}
                        y={yScale(point.y) - 10}
                        className="text-xs font-mono"
                        fill="#a855f7"
                      >
                        ε² = {(residual ** 2).toFixed(2)}
                      </text>
                    )}
                  </g>
                );
              })}
              
              <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs" fill="#64748b">x</text>
              <text x={15} y={height / 2} textAnchor="middle" className="text-xs" fill="#64748b">y</text>
            </svg>
            <div className="text-xs text-center text-slate-600 mt-2">
              悬停在数据点上查看残差 ε = y - ŷ 的几何表示
            </div>
          </div>

          {/* 统计量计算 */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border-2 border-purple-200">
              <div className="font-bold text-purple-900 mb-3">SSE 计算过程</div>
              <div className="space-y-2 text-sm">
                {data.map((point, i) => {
                  const residual = residuals[i];
                  const squared = residual ** 2;
                  return (
                    <div 
                      key={i}
                      className={`flex justify-between p-2 rounded transition-all ${
                        highlightIndex === i 
                          ? 'bg-purple-200 font-bold' 
                          : 'bg-white'
                      }`}
                      onMouseEnter={() => setHighlightIndex(i)}
                      onMouseLeave={() => setHighlightIndex(null)}
                    >
                      <span className="text-purple-700">点 {i + 1}:</span>
                      <span className="font-mono text-purple-900">
                        ({point.y.toFixed(1)} - {yPred[i].y.toFixed(1)})² = {squared.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
                <div className="border-t-2 border-purple-300 pt-2 mt-2">
                  <div className="flex justify-between font-bold text-purple-900">
                    <span>SSE =</span>
                    <span className="font-mono">{SSE.toFixed(3)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border-2 border-amber-200">
              <div className="font-bold text-amber-900 mb-3">自由度与均方</div>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-amber-200">
                  <div className="font-semibold text-amber-900 mb-1">残差自由度 DFE</div>
                  <div className="font-mono text-amber-700">
                    DFE = n - k = n - D - 1 = {DFE}
                  </div>
                  <div className="text-xs text-amber-600 mt-1">
                    样本数 - 参数数 = {n} - {k} = {DFE}
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-3 border border-amber-200">
                  <div className="font-semibold text-amber-900 mb-1">残差均值 MSE</div>
                  <div className="font-mono text-amber-700">
                    MSE = SSE / DFE = {MSE.toFixed(3)}
                  </div>
                  <div className="text-xs text-amber-600 mt-1">
                    = SSE / (n-k) = SSE / (n-D-1)
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-amber-200">
                  <div className="font-semibold text-amber-900 mb-1">均方根残差 RMSE</div>
                  <div className="font-mono text-amber-700">
                    RMSE = √MSE = {RMSE.toFixed(3)}
                  </div>
                  <div className="text-xs text-amber-600 mt-1">
                    = √(SSE/DFE) = √(SSE/(n-p))
                  </div>
                </div>

                <div className="bg-amber-100 rounded-lg p-3 border border-amber-300">
                  <div className="font-semibold text-amber-900 mb-1">代码5示例</div>
                  <div className="font-mono text-xs text-amber-800 space-y-1">
                    <div>SSE = ((y_df - y_hat)**2).sum()</div>
                    <div>DFE = n - DFR - 1</div>
                    <div>MSE = SSE/DFE</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 向量范数表示 */}
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 border-2 border-rose-200">
          <h4 className="font-bold text-rose-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">📐</span>
            向量范数表示
          </h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 border border-rose-200">
              <div className="font-semibold text-rose-900 mb-2">向量表达</div>
              <div className="space-y-2 text-sm text-rose-800">
                <div>定义残差向量：</div>
                <div className="font-mono bg-rose-50 p-2 rounded">
                  ε = y - ŷ = [ε⁽¹⁾, ε⁽²⁾, ..., ε⁽ⁿ⁾]ᵀ
                </div>
                <div className="mt-3">则 SSE 是残差向量的欧几里得范数的平方：</div>
                <div className="font-mono bg-rose-50 p-2 rounded">
                  SSE = ||y - ŷ||² = ||ε||²
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-rose-200">
              <div className="font-semibold text-rose-900 mb-2">几何意义</div>
              <div className="space-y-2 text-sm text-rose-800">
                <div>• 向量长度 = √SSE = {Math.sqrt(SSE).toFixed(3)}</div>
                <div>• SSE 度量了模型<strong>无法解释</strong>的变异</div>
                <div>• 对于OLS一元线性回归，我们期待图中蓝色正方形面积之和最小</div>
                <div className="mt-3 p-2 bg-rose-50 rounded">
                  <strong>关键：</strong><br/>
                  SSE越小 → 拟合越好 → R²越高
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 探索提示 */}
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-1">关键理解</div>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• SSE 衡量模型无法解释的变异（残差）</li>
                <li>• 几何上：每个残差 ε = y - ŷ 对应一个黄色正方形面积</li>
                <li>• OLS目标：最小化这些正方形面积之和</li>
                <li>• 统计上：MSE = SSE/DFE 是无偏方差估计</li>
                <li>• RMSE与原始数据单位相同，更易解释</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
