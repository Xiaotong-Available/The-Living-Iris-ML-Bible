'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
}

const generateStockData = (n: number = 252): DataPoint[] => {
  const data: DataPoint[] = [];
  const beta = 1.2;
  const alpha = 0.0005;
  
  for (let i = 0; i < n; i++) {
    const x = (Math.random() - 0.5) * 0.2;
    const noise = (Math.random() - 0.5) * 0.08;
    const y = alpha + beta * x + noise;
    data.push({ x, y });
  }
  return data;
};

export default function DataScatterVisualization() {
  const [showDensity, setShowDensity] = useState(false);
  
  const data = generateStockData();
  
  const xMean = data.reduce((sum, p) => sum + p.x, 0) / data.length;
  const yMean = data.reduce((sum, p) => sum + p.y, 0) / data.length;
  
  const xVar = data.reduce((sum, p) => sum + (p.x - xMean) ** 2, 0) / (data.length - 1);
  const yVar = data.reduce((sum, p) => sum + (p.y - yMean) ** 2, 0) / (data.length - 1);
  const xStd = Math.sqrt(xVar);
  const yStd = Math.sqrt(yVar);
  
  const cov = data.reduce((sum, p) => sum + (p.x - xMean) * (p.y - yMean), 0) / (data.length - 1);
  const corr = cov / (xStd * yStd);
  
  const sumXY = data.reduce((sum, p) => sum + (p.x - xMean) * (p.y - yMean), 0);
  const sumX2 = data.reduce((sum, p) => sum + (p.x - xMean) ** 2, 0);
  const b1 = sumXY / sumX2;
  const b0 = yMean - b1 * xMean;
  
  const padding = 60;
  const width = 400;
  const height = 400;
  const plotSize = width - 2 * padding;
  
  const xMin = Math.min(...data.map(p => p.x));
  const xMax = Math.max(...data.map(p => p.x));
  const yMin = Math.min(...data.map(p => p.y));
  const yMax = Math.max(...data.map(p => p.y));
  
  const xScale = (x: number) => padding + ((x - xMin) / (xMax - xMin)) * plotSize;
  const yScale = (y: number) => height - padding - ((y - yMin) / (yMax - yMin)) * plotSize;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          📈 日收益率数据关系
        </h3>
        <p className="text-indigo-100 text-sm">
          散点图 · 边缘分布 · 协方差矩阵
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-slate-600">
            数据集：252个交易日收益率
          </div>
          <button
            onClick={() => setShowDensity(!showDensity)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showDensity 
                ? 'bg-purple-600 text-white' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showDensity ? '显示散点图' : '显示密度图'}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* 散点图 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">
              {showDensity ? '(b) 核密度估计' : '(a) 散点图与边缘分布'}
            </h4>
            <svg width={width} height={height} className="bg-white rounded border border-slate-200">
              {/* 坐标轴 */}
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
              <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
              
              {/* 轴标签 */}
              <text x={width / 2} y={height - 20} textAnchor="middle" className="text-xs" fill="#64748b">
                S&P 500 daily return, x
              </text>
              <text x={20} y={height / 2} textAnchor="middle" className="text-xs" fill="#64748b" transform={`rotate(-90, 20, ${height / 2})`}>
                AAPL daily return, y
              </text>
              
              {!showDensity ? (
                <>
                  {/* 散点 */}
                  {data.map((point, i) => (
                    <circle
                      key={i}
                      cx={xScale(point.x)}
                      cy={yScale(point.y)}
                      r={2}
                      fill="#3b82f6"
                      opacity="0.5"
                    />
                  ))}
                  
                  {/* 顶部边缘分布（直方图） */}
                  {(() => {
                    const bins = 20;
                    const binWidth = (xMax - xMin) / bins;
                    const counts = new Array(bins).fill(0);
                    data.forEach(p => {
                      const binIndex = Math.min(Math.floor((p.x - xMin) / binWidth), bins - 1);
                      counts[binIndex]++;
                    });
                    const maxCount = Math.max(...counts);
                    const histHeight = 40;
                    
                    return counts.map((count, i) => (
                      <rect
                        key={`hist-x-${i}`}
                        x={padding + (i * plotSize / bins)}
                        y={padding - histHeight + (1 - count / maxCount) * histHeight}
                        width={plotSize / bins * 0.9}
                        height={(count / maxCount) * histHeight}
                        fill="#1e293b"
                        opacity="0.7"
                      />
                    ));
                  })()}
                  
                  {/* 右侧边缘分布 */}
                  {(() => {
                    const bins = 20;
                    const binWidth = (yMax - yMin) / bins;
                    const counts = new Array(bins).fill(0);
                    data.forEach(p => {
                      const binIndex = Math.min(Math.floor((p.y - yMin) / binWidth), bins - 1);
                      counts[binIndex]++;
                    });
                    const maxCount = Math.max(...counts);
                    const histWidth = 40;
                    
                    return counts.map((count, i) => (
                      <rect
                        key={`hist-y-${i}`}
                        x={width - padding}
                        y={height - padding - ((i + 1) * plotSize / bins)}
                        width={(count / maxCount) * histWidth}
                        height={plotSize / bins * 0.9}
                        fill="#1e293b"
                        opacity="0.7"
                      />
                    ));
                  })()}
                </>
              ) : (
                <>
                  {/* 密度估计的简化表示 */}
                  <defs>
                    <radialGradient id="density-grad">
                      <stop offset="0%" stopColor="#1e40af" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.1" />
                    </radialGradient>
                  </defs>
                  
                  <ellipse
                    cx={xScale(xMean)}
                    cy={yScale(yMean)}
                    rx={plotSize * 0.25}
                    ry={plotSize * 0.25}
                    fill="url(#density-grad)"
                  />
                  
                  {/* 顶部密度曲线 */}
                  <path
                    d={`M ${padding} ${padding - 30} Q ${width / 2} ${padding - 50} ${width - padding} ${padding - 30}`}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                  
                  {/* 右侧密度曲线 */}
                  <path
                    d={`M ${width - padding + 30} ${padding} Q ${width - padding + 50} ${height / 2} ${width - padding + 30} ${height - padding}`}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                </>
              )}
            </svg>
          </div>

          {/* 统计矩阵 */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-200">
              <h4 className="font-bold text-blue-900 mb-3">协方差矩阵 Cov[y, x]</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-red-100 rounded p-3 text-center border border-red-300">
                  <div className="font-mono text-red-900">var<sub>y,y</sub></div>
                  <div className="font-bold text-red-700">{yVar.toFixed(5)}</div>
                </div>
                <div className="bg-blue-100 rounded p-3 text-center border border-blue-300">
                  <div className="font-mono text-blue-900">cov<sub>y,x</sub></div>
                  <div className="font-bold text-blue-700">{cov.toFixed(5)}</div>
                </div>
                <div className="bg-blue-100 rounded p-3 text-center border border-blue-300">
                  <div className="font-mono text-blue-900">cov<sub>x,y</sub></div>
                  <div className="font-bold text-blue-700">{cov.toFixed(5)}</div>
                </div>
                <div className="bg-red-100 rounded p-3 text-center border border-red-300">
                  <div className="font-mono text-red-900">var<sub>x,x</sub></div>
                  <div className="font-bold text-red-700">{xVar.toFixed(5)}</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-5 border-2 border-pink-200">
              <h4 className="font-bold text-pink-900 mb-3">相关系数矩阵 ρ</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-blue-100 rounded p-3 text-center border border-blue-300">
                  <div className="font-mono text-blue-900">ρ<sub>y,y</sub></div>
                  <div className="font-bold text-blue-700">1.00</div>
                </div>
                <div className="bg-red-100 rounded p-3 text-center border border-red-300">
                  <div className="font-mono text-red-900">ρ<sub>y,x</sub></div>
                  <div className="font-bold text-red-700">{corr.toFixed(2)}</div>
                </div>
                <div className="bg-red-100 rounded p-3 text-center border border-red-300">
                  <div className="font-mono text-red-900">ρ<sub>x,y</sub></div>
                  <div className="font-bold text-red-700">{corr.toFixed(2)}</div>
                </div>
                <div className="bg-blue-100 rounded p-3 text-center border border-blue-300">
                  <div className="font-mono text-blue-900">ρ<sub>x,x</sub></div>
                  <div className="font-bold text-blue-700">1.00</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border-2 border-purple-200">
              <h4 className="font-bold text-purple-900 mb-3">角度矩阵 θ</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-blue-100 rounded p-3 text-center border border-blue-300">
                  <div className="font-mono text-blue-900">θ<sub>y,y</sub></div>
                  <div className="font-bold text-blue-700">0°</div>
                </div>
                <div className="bg-red-100 rounded p-3 text-center border border-red-300">
                  <div className="font-mono text-red-900">θ<sub>y,x</sub></div>
                  <div className="font-bold text-red-700">{(Math.acos(corr) * 180 / Math.PI).toFixed(0)}°</div>
                </div>
                <div className="bg-red-100 rounded p-3 text-center border border-red-300">
                  <div className="font-mono text-red-900">θ<sub>x,y</sub></div>
                  <div className="font-bold text-red-700">{(Math.acos(corr) * 180 / Math.PI).toFixed(0)}°</div>
                </div>
                <div className="bg-blue-100 rounded p-3 text-center border border-blue-300">
                  <div className="font-mono text-blue-900">θ<sub>x,x</sub></div>
                  <div className="font-bold text-blue-700">0°</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 标准差向量空间角度解释 */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
          <h4 className="font-bold text-amber-900 mb-4">📐 标准差向量空间角度解释</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <svg width="280" height="280" className="bg-white rounded border border-amber-200">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
                  </marker>
                  <marker id="arrowhead-blue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
                  </marker>
                </defs>
                
                {/* 坐标轴 */}
                <line x1="40" y1="240" x2="260" y2="240" stroke="#94a3b8" strokeWidth="1" />
                <line x1="40" y1="40" x2="40" y2="240" stroke="#94a3b8" strokeWidth="1" />
                
                {/* σ_Y 向量 */}
                <line
                  x1="40"
                  y1="240"
                  x2="40"
                  y2="80"
                  stroke="#dc2626"
                  strokeWidth="3"
                  markerEnd="url(#arrowhead)"
                />
                <text x="50" y="70" fill="#dc2626" className="text-sm font-bold">σ<tspan dy="3" className="text-xs">Y</tspan></text>
                <text x="50" y="160" fill="#dc2626" className="text-xs">{yStd.toFixed(4)}</text>
                
                {/* σ_X 向量 */}
                <line
                  x1="40"
                  y1="240"
                  x2="180"
                  y2="240"
                  stroke="#2563eb"
                  strokeWidth="3"
                  markerEnd="url(#arrowhead-blue)"
                />
                <text x="110" y="260" fill="#2563eb" className="text-sm font-bold">σ<tspan dy="3" className="text-xs">X</tspan></text>
                <text x="110" y="275" fill="#2563eb" className="text-xs">{xStd.toFixed(4)}</text>
                
                {/* 角度弧 */}
                <path
                  d={`M 80 240 A 40 40 0 0 1 40 ${240 - 40 * Math.sin(Math.acos(corr))}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
                <text x="90" y="210" fill="#f59e0b" className="text-sm font-bold">
                  θ<tspan dy="3" className="text-xs">XY</tspan> = {(Math.acos(corr) * 180 / Math.PI).toFixed(0)}°
                </text>
              </svg>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold text-amber-900 mb-1">向量表示</div>
                <div className="text-amber-800">
                  • 两个标准差向量的夹角 θ<sub>XY</sub><br/>
                  • cos(θ) = 相关系数 ρ<br/>
                  • 夹角越小，相关性越强
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold text-amber-900 mb-1">几何意义</div>
                <div className="text-amber-800">
                  • ρ = {corr.toFixed(2)} ↔ θ = {(Math.acos(corr) * 180 / Math.PI).toFixed(0)}°<br/>
                  • ρ = 1 时，θ = 0°（完全正相关）<br/>
                  • ρ = 0 时，θ = 90°（不相关）
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold text-amber-900 mb-1">回归意义</div>
                <div className="text-amber-800 font-mono text-xs">
                  斜率 β = cov(X,Y) / var(X)<br/>
                  = {b1.toFixed(3)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-blue-900 mb-1">关键洞察</div>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• 协方差矩阵描述了变量间的线性关系强度</li>
                <li>• 相关系数 ρ 标准化了协方差，取值范围 [-1, 1]</li>
                <li>• 角度解释：相关系数可视为"标准差向量"夹角的余弦</li>
                <li>• 夹角越小（接近0°），y和x的变化越同步</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
