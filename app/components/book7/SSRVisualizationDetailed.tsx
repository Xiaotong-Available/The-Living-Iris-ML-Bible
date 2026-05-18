'use client';
import React, { useState } from 'react';

interface DataPoint {
  x: number;
  y: number;
}

export default function SSRVisualizationDetailed() {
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
  
  const SSR = yPred.reduce((sum, p) => sum + (p.y - yMean) ** 2, 0);
  const k = 2;
  const D = 1;
  const DFR = k - 1;
  const MSR = SSR / DFR;
  
  const padding = 50;
  const width = 500;
  const height = 400;
  const plotWidth = width - 2 * padding;
  const plotHeight = height - 2 * padding;
  
  const xScale = (x: number) => padding + ((x - 0.5) / 7.5) * plotWidth;
  const yScale = (y: number) => height - padding - ((y - 0) / 12) * plotHeight;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          ✅ 回归平方和 SSR 详解
        </h3>
        <p className="text-green-100 text-sm">
          Sum of Squares for Regression · 模型解释的变异
        </p>
      </div>

      <div className="p-6">
        {/* 公式定义 */}
        <div className="mb-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
          <h4 className="font-bold text-green-900 mb-4 text-lg">📝 SSR 定义</h4>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-green-200">
              <div className="text-sm text-green-700 mb-2">回归平方和</div>
              <div className="font-mono text-2xl text-green-900 text-center py-3">
                SSR = Σ (ŷ<sup>(i)</sup> - ȳ)<sup>2</sup>
              </div>
              <div className="text-xs text-green-600 text-center mt-2">
                预测值ŷ与期望值ȳ的偏差平方和
              </div>
            </div>
            
            <div className="bg-amber-50 rounded-lg p-3 border-l-4 border-amber-500">
              <div className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">⚠️</span>
                <div className="text-sm text-amber-800">
                  <strong>注意：</strong>图中所有正方形的一个顶点都在回归直线上
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* 几何可视化 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3">图9. 回归平方和</h4>
            <svg width={width} height={height} className="bg-white rounded border border-slate-200">
              <defs>
                <pattern id="grid-ssr" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width={width} height={height} fill="url(#grid-ssr)" />
              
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
              />
              <text x={width - padding - 80} y={yScale(b0 + b1 * 7)} className="text-xs" fill="#3b82f6">
                ŷ = b₀ + b₁x
              </text>
              
              {/* 预测点和回归离差 */}
              {yPred.map((point, i) => {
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
                    {/* 回归离差线段 */}
                    <line
                      x1={xScale(point.x)}
                      y1={yScale(point.y)}
                      x2={xScale(point.x)}
                      y2={yScale(yMean)}
                      stroke={isHighlighted ? '#10b981' : '#34d399'}
                      strokeWidth={isHighlighted ? 3 : 2}
                      opacity={isHighlighted ? 1 : 0.6}
                    />
                    
                    {/* 正方形表示 (ŷ - ȳ)² */}
                    {isHighlighted && (
                      <rect
                        x={xScale(point.x) - squareSize / 2}
                        y={Math.min(yScale(point.y), yScale(yMean))}
                        width={squareSize}
                        height={squareSize}
                        fill="#10b981"
                        opacity="0.2"
                        stroke="#10b981"
                        strokeWidth="2"
                      />
                    )}
                    
                    {/* 预测点 */}
                    <circle
                      cx={xScale(point.x)}
                      cy={yScale(point.y)}
                      r={isHighlighted ? 6 : 4}
                      fill={isHighlighted ? '#059669' : '#3b82f6'}
                    />
                    
                    {/* 标注 */}
                    {isHighlighted && (
                      <text
                        x={xScale(point.x) + 10}
                        y={yScale(point.y) - 10}
                        className="text-xs font-mono"
                        fill="#059669"
                      >
                        (ŷ-ȳ)² = {(deviation ** 2).toFixed(2)}
                      </text>
                    )}
                  </g>
                );
              })}
              
              {/* 数据点 */}
              {data.map((point, i) => (
                <circle
                  key={`data-${i}`}
                  cx={xScale(point.x)}
                  cy={yScale(point.y)}
                  r={3}
                  fill="#1e293b"
                  opacity="0.5"
                />
              ))}
              
              <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs" fill="#64748b">x</text>
              <text x={15} y={height / 2} textAnchor="middle" className="text-xs" fill="#64748b">y</text>
            </svg>
            <div className="text-xs text-center text-slate-600 mt-2">
              悬停在预测点上查看 (ŷ - ȳ)² 的几何表示
            </div>
          </div>

          {/* 统计量计算 */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
              <div className="font-bold text-green-900 mb-3">SSR 计算过程</div>
              <div className="space-y-2 text-sm">
                {yPred.map((point, i) => {
                  const deviation = point.y - yMean;
                  const squared = deviation ** 2;
                  return (
                    <div 
                      key={i}
                      className={`flex justify-between p-2 rounded transition-all ${
                        highlightIndex === i 
                          ? 'bg-green-200 font-bold' 
                          : 'bg-white'
                      }`}
                      onMouseEnter={() => setHighlightIndex(i)}
                      onMouseLeave={() => setHighlightIndex(null)}
                    >
                      <span className="text-green-700">点 {i + 1}:</span>
                      <span className="font-mono text-green-900">
                        ({point.y.toFixed(1)} - {yMean.toFixed(1)})² = {squared.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
                <div className="border-t-2 border-green-300 pt-2 mt-2">
                  <div className="flex justify-between font-bold text-green-900">
                    <span>SSR =</span>
                    <span className="font-mono">{SSR.toFixed(3)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-200">
              <div className="font-bold text-blue-900 mb-3">自由度与均方</div>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">回归自由度 DFR</div>
                  <div className="font-mono text-blue-700">DFR = k - 1 = D = {DFR}</div>
                  <div className="text-xs text-blue-600 mt-1">
                    k = 回归模型参数个数，本例中 D = 1
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">平均回归平方 MSR</div>
                  <div className="font-mono text-blue-700">
                    MSR = SSR / DFR = {MSR.toFixed(3)}
                  </div>
                  <div className="text-xs text-blue-600 mt-1">
                    = SSR / (k-1) = SSR / D
                  </div>
                </div>

                <div className="bg-blue-100 rounded-lg p-3 border border-blue-300">
                  <div className="font-semibold text-blue-900 mb-1">代码4示例</div>
                  <div className="font-mono text-xs text-blue-800 space-y-1">
                    <div>y_hat = results.fittedvalues</div>
                    <div>SSR = ((y_hat - y_mean)**2).sum()</div>
                    <div>DFR = 1</div>
                    <div>MSR = SSR/DFR</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 向量范数表示 */}
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-200">
          <h4 className="font-bold text-teal-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">📐</span>
            向量范数表示
          </h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 border border-teal-200">
              <div className="font-semibold text-teal-900 mb-2">向量表达</div>
              <div className="space-y-2 text-sm text-teal-800">
                <div>定义预测值偏差向量：</div>
                <div className="font-mono bg-teal-50 p-2 rounded">
                  ŷ - ȳ·1 = [ŷ⁽¹⁾-ȳ, ŷ⁽²⁾-ȳ, ..., ŷ⁽ⁿ⁾-ȳ]ᵀ
                </div>
                <div className="mt-3">则 SSR 是该向量的欧几里得范数的平方：</div>
                <div className="font-mono bg-teal-50 p-2 rounded">
                  SSR = ||ŷ - ȳ·1||²
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-teal-200">
              <div className="font-semibold text-teal-900 mb-2">几何意义</div>
              <div className="space-y-2 text-sm text-teal-800">
                <div>• 向量长度 = √SSR = {Math.sqrt(SSR).toFixed(3)}</div>
                <div>• SSR 度量了<strong>模型预测值</strong>偏离均值的程度</div>
                <div>• 预测值在回归线上，反映了X对Y的解释</div>
                <div className="mt-3 p-2 bg-teal-50 rounded">
                  <strong>关键：</strong><br/>
                  SSR越大 → 模型解释力越强 → R²越高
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
                <li>• SSR 衡量回归模型解释的变异（考虑X的影响）</li>
                <li>• 几何上：每个回归离差 (ŷ - ȳ) 对应一个绿色正方形面积</li>
                <li>• 所有正方形的一个顶点都在回归直线上</li>
                <li>• 统计上：MSR = SSR/DFR 用于F检验</li>
                <li>• SSR越接近SST，模型解释能力越强</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
