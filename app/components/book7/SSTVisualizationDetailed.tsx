'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
}

export default function SSTVisualizationDetailed() {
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
  
  const SST = data.reduce((sum, p) => sum + (p.y - yMean) ** 2, 0);
  const DFT = n - 1;
  const MST = SST / DFT;
  
  const padding = 50;
  const width = 500;
  const height = 400;
  const plotWidth = width - 2 * padding;
  const plotHeight = height - 2 * padding;
  
  const xScale = (x: number) => padding + ((x - 0.5) / 7.5) * plotWidth;
  const yScale = (y: number) => height - padding - ((y - 0) / 12) * plotHeight;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-600 to-teal-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          📐 总离差平方和 SST 详解
        </h3>
        <p className="text-cyan-100 text-sm">
          Sum of Squares for Total · 几何与统计双重视角
        </p>
      </div>

      <div className="p-6">
        {/* 公式定义 */}
        <div className="mb-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
          <h4 className="font-bold text-cyan-900 mb-4 text-lg">📝 SST 定义</h4>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-cyan-200">
              <div className="text-sm text-cyan-700 mb-2">总离差平方和</div>
              <div className="font-mono text-2xl text-cyan-900 text-center py-3">
                SST = Σ (y<sup>(i)</sup> - ȳ)<sup>2</sup>
              </div>
              <div className="text-xs text-cyan-600 text-center mt-2">
                i = 1, 2, ..., n
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-cyan-200">
                <div className="text-sm text-cyan-700 mb-2">期望值 ȳ</div>
                <div className="font-mono text-xl text-cyan-900">
                  ȳ = (1/n) Σ y<sup>(i)</sup>
                </div>
                <div className="text-sm text-cyan-600 mt-2">
                  = {yMean.toFixed(3)}
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 border border-cyan-200">
                <div className="text-sm text-cyan-700 mb-2">样本数</div>
                <div className="font-mono text-xl text-cyan-900">
                  n = {n}
                </div>
                <div className="text-sm text-cyan-600 mt-2">
                  数据点个数
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* 几何可视化 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3">几何视角：正方形面积和</h4>
            <svg width={width} height={height} className="bg-white rounded border border-slate-200">
              <defs>
                <pattern id="grid-sst" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width={width} height={height} fill="url(#grid-sst)" />
              
              {/* 坐标轴 */}
              <line x1={padding} y1={yScale(0)} x2={width - padding} y2={yScale(0)} stroke="#64748b" strokeWidth="2" />
              <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#64748b" strokeWidth="2" />
              
              {/* 均值线 */}
              <line
                x1={padding}
                y1={yScale(yMean)}
                x2={width - padding}
                y2={yScale(yMean)}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              <text x={width - padding + 5} y={yScale(yMean) + 5} className="text-xs" fill="#f59e0b">ȳ</text>
              
              {/* 回归线 */}
              <line
                x1={xScale(0.5)}
                y1={yScale(b0 + b1 * 0.5)}
                x2={xScale(7.5)}
                y2={yScale(b0 + b1 * 7.5)}
                stroke="#3b82f6"
                strokeWidth="2"
                opacity="0.5"
              />
              
              {/* 数据点和离差 */}
              {data.map((point, i) => {
                const isHighlighted = highlightIndex === i;
                const deviation = point.y - yMean;
                const squareSize = Math.abs(yScale(yMean) - yScale(point.y));
                
                return (
                  <g 
                    key={i} 
                    onMouseEnter={() => setHighlightIndex(i)}
                    onMouseLeave={() => setHighlightIndex(null)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* 离差线段 */}
                    <line
                      x1={xScale(point.x)}
                      y1={yScale(point.y)}
                      x2={xScale(point.x)}
                      y2={yScale(yMean)}
                      stroke={isHighlighted ? '#ef4444' : '#f87171'}
                      strokeWidth={isHighlighted ? 3 : 2}
                      opacity={isHighlighted ? 1 : 0.6}
                    />
                    
                    {/* 正方形表示 (y - ȳ)² */}
                    {isHighlighted && (
                      <rect
                        x={xScale(point.x) - squareSize / 2}
                        y={Math.min(yScale(point.y), yScale(yMean))}
                        width={squareSize}
                        height={squareSize}
                        fill="#ef4444"
                        opacity="0.2"
                        stroke="#ef4444"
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
                    
                    {/* 标注 */}
                    {isHighlighted && (
                      <text
                        x={xScale(point.x) + 10}
                        y={yScale(point.y) - 10}
                        className="text-xs font-mono"
                        fill="#dc2626"
                      >
                        (y-ȳ)² = {(deviation ** 2).toFixed(2)}
                      </text>
                    )}
                  </g>
                );
              })}
              
              <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs" fill="#64748b">x</text>
              <text x={15} y={height / 2} textAnchor="middle" className="text-xs" fill="#64748b">y</text>
            </svg>
            <div className="text-xs text-center text-slate-600 mt-2">
              悬停在数据点上查看 (y - ȳ)² 的几何表示
            </div>
          </div>

          {/* 统计量计算 */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-5 border-2 border-red-200">
              <div className="font-bold text-red-900 mb-3">SST 计算过程</div>
              <div className="space-y-2 text-sm">
                {data.map((point, i) => {
                  const deviation = point.y - yMean;
                  const squared = deviation ** 2;
                  return (
                    <div 
                      key={i}
                      className={`flex justify-between p-2 rounded transition-all ${
                        highlightIndex === i 
                          ? 'bg-red-200 font-bold' 
                          : 'bg-white'
                      }`}
                      onMouseEnter={() => setHighlightIndex(i)}
                      onMouseLeave={() => setHighlightIndex(null)}
                    >
                      <span className="text-red-700">点 {i + 1}:</span>
                      <span className="font-mono text-red-900">
                        ({point.y.toFixed(1)} - {yMean.toFixed(1)})² = {squared.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
                <div className="border-t-2 border-red-300 pt-2 mt-2">
                  <div className="flex justify-between font-bold text-red-900">
                    <span>SST =</span>
                    <span className="font-mono">{SST.toFixed(3)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-200">
              <div className="font-bold text-blue-900 mb-3">自由度与均方</div>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">总离差自由度 DFT</div>
                  <div className="font-mono text-blue-700">DFT = n - 1 = {DFT}</div>
                  <div className="text-xs text-blue-600 mt-1">
                    样本数减1（因为使用了样本均值）
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">平均总离差 MST</div>
                  <div className="font-mono text-blue-700">
                    MST = SST / DFT = {MST.toFixed(3)}
                  </div>
                  <div className="text-xs text-blue-600 mt-1">
                    = var(Y) (样本方差)
                  </div>
                </div>

                <div className="bg-blue-100 rounded-lg p-3 border border-blue-300">
                  <div className="font-semibold text-blue-900 mb-1">关键关系</div>
                  <div className="font-mono text-xs text-blue-800">
                    MST = var(Y) = Σ(yᵢ - ȳ)² / (n-1)
                  </div>
                  <div className="text-xs text-blue-600 mt-2">
                    平均总离差就是Y的样本方差
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 向量范数表示 */}
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6 border-2 border-purple-200">
          <h4 className="font-bold text-purple-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">📏</span>
            向量范数表示
          </h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <div className="font-semibold text-purple-900 mb-2">向量表达</div>
              <div className="space-y-2 text-sm text-purple-800">
                <div>定义偏差向量：</div>
                <div className="font-mono bg-purple-50 p-2 rounded">
                  y - ȳ·1 = [y⁽¹⁾-ȳ, y⁽²⁾-ȳ, ..., y⁽ⁿ⁾-ȳ]ᵀ
                </div>
                <div className="mt-3">则 SST 是该向量的欧几里得范数的平方：</div>
                <div className="font-mono bg-purple-50 p-2 rounded">
                  SST = ||y - ȳ·1||² = (y - ȳ·1)ᵀ(y - ȳ·1)
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <div className="font-semibold text-purple-900 mb-2">几何意义</div>
              <div className="space-y-2 text-sm text-purple-800">
                <div>• 向量长度 = √SST = {Math.sqrt(SST).toFixed(3)}</div>
                <div>• SST 度量了数据点偏离均值的总体程度</div>
                <div>• 可视为n维空间中的"距离"</div>
                <div className="mt-3 p-2 bg-purple-50 rounded">
                  <strong>勾股定理预告：</strong><br/>
                  SST² = SSR² + SSE²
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
                <li>• SST 衡量因变量Y的总变异（不考虑X的影响）</li>
                <li>• 几何上：每个偏差 (y - ȳ) 对应一个正方形面积</li>
                <li>• 统计上：SST/(n-1) = MST = var(Y) 样本方差</li>
                <li>• 向量上：SST 是偏差向量的范数平方</li>
                <li>• 后续会将SST分解为SSR（模型解释）+ SSE（残差）</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
