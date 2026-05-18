'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
}

const generateData = (type: 'good' | 'heteroscedastic' | 'nonlinear' | 'outliers'): DataPoint[] => {
  const n = 30;
  const data: DataPoint[] = [];
  
  for (let i = 0; i < n; i++) {
    const x = (i + 1) / n * 10;
    let y: number;
    const noise = (Math.random() - 0.5) * 2;
    
    switch(type) {
      case 'good':
        y = 2 + 1.5 * x + noise;
        break;
      case 'heteroscedastic':
        y = 2 + 1.5 * x + noise * x * 0.5;
        break;
      case 'nonlinear':
        y = 2 + 0.3 * x * x + noise;
        break;
      case 'outliers':
        y = 2 + 1.5 * x + noise;
        if (i === 5 || i === 20) y += 8;
        break;
    }
    data.push({ x, y });
  }
  return data;
};

const calculateRegression = (data: DataPoint[]) => {
  const n = data.length;
  const xMean = data.reduce((sum, p) => sum + p.x, 0) / n;
  const yMean = data.reduce((sum, p) => sum + p.y, 0) / n;
  
  const sumXY = data.reduce((sum, p) => sum + (p.x - xMean) * (p.y - yMean), 0);
  const sumX2 = data.reduce((sum, p) => sum + (p.x - xMean) ** 2, 0);
  const b1 = sumXY / sumX2;
  const b0 = yMean - b1 * xMean;
  
  const yPred = data.map(p => b0 + b1 * p.x);
  const residuals = data.map((p, i) => p.y - yPred[i]);
  
  const SST = data.reduce((sum, p) => sum + (p.y - yMean) ** 2, 0);
  const SSR = yPred.reduce((sum, y) => sum + (y - yMean) ** 2, 0);
  const SSE = residuals.reduce((sum, r) => sum + r ** 2, 0);
  
  const R2 = SSR / SST;
  const adjR2 = 1 - (1 - R2) * (n - 1) / (n - 2);
  const MSE = SSE / (n - 2);
  const RMSE = Math.sqrt(MSE);
  
  return { b0, b1, yPred, residuals, R2, adjR2, SST, SSR, SSE, MSE, RMSE, xMean, yMean };
};

export default function RegressionDiagnosticsDashboard() {
  const [datasetType, setDatasetType] = useState<'good' | 'heteroscedastic' | 'nonlinear' | 'outliers'>('good');
  
  const data = generateData(datasetType);
  const stats = calculateRegression(data);
  
  // SVG参数
  const padding = 40;
  const width = 280;
  const height = 220;
  
  const xMin = Math.min(...data.map(p => p.x));
  const xMax = Math.max(...data.map(p => p.x));
  const yMin = Math.min(...data.map(p => p.y));
  const yMax = Math.max(...data.map(p => p.y));
  
  const xScale = (x: number) => padding + ((x - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const yScale = (y: number) => height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);
  
  const residualMax = Math.max(...stats.residuals.map(r => Math.abs(r)));
  const residualScale = (r: number) => height - padding - ((r + residualMax) / (2 * residualMax)) * (height - 2 * padding);

  const datasets = [
    { id: 'good', name: '良好拟合', icon: '✅', color: 'green' },
    { id: 'heteroscedastic', name: '异方差', icon: '⚠️', color: 'orange' },
    { id: 'nonlinear', name: '非线性', icon: '📈', color: 'red' },
    { id: 'outliers', name: '含异常值', icon: '🎯', color: 'purple' }
  ];

  const getDiagnostics = (): string[] => {
    const issues: string[] = [];
    if (stats.R2 < 0.7) issues.push('拟合度较低');
    if (datasetType === 'heteroscedastic') issues.push('残差方差不齐');
    if (datasetType === 'nonlinear') issues.push('可能存在非线性关系');
    if (datasetType === 'outliers') issues.push('检测到异常值');
    return issues.length > 0 ? issues : ['模型诊断良好'];
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          🔬 回归诊断仪表板
        </h3>
        <p className="text-purple-100 text-sm">
          探索不同数据特征对回归分析的影响
        </p>
      </div>

      <div className="p-6">
        {/* 数据集选择 */}
        <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {datasets.map((ds) => (
            <motion.button
              key={ds.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDatasetType(ds.id as any)}
              className={`p-3 rounded-lg font-semibold transition-all border-2 ${
                datasetType === ds.id
                  ? `border-${ds.color}-500 bg-${ds.color}-50`
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="text-2xl mb-1">{ds.icon}</div>
              <div className={`text-sm ${datasetType === ds.id ? `text-${ds.color}-700` : 'text-slate-600'}`}>
                {ds.name}
              </div>
            </motion.button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* 散点图 + 回归线 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">散点图与回归线</h4>
            <svg width={width} height={height} className="bg-white rounded border border-slate-200">
              <defs>
                <pattern id="grid-reg" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width={width} height={height} fill="url(#grid-reg)" />
              
              {/* 坐标轴 */}
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
              <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
              
              {/* 回归线 */}
              <line
                x1={xScale(xMin)}
                y1={yScale(stats.b0 + stats.b1 * xMin)}
                x2={xScale(xMax)}
                y2={yScale(stats.b0 + stats.b1 * xMax)}
                stroke="#3b82f6"
                strokeWidth="2"
              />
              
              {/* 数据点 */}
              {data.map((point, i) => (
                <g key={i}>
                  <line
                    x1={xScale(point.x)}
                    y1={yScale(point.y)}
                    x2={xScale(point.x)}
                    y2={yScale(stats.yPred[i])}
                    stroke="#ef4444"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                  <circle
                    cx={xScale(point.x)}
                    cy={yScale(point.y)}
                    r={Math.abs(stats.residuals[i]) > 3 * stats.RMSE ? 5 : 3}
                    fill={Math.abs(stats.residuals[i]) > 3 * stats.RMSE ? '#dc2626' : '#1e293b'}
                    opacity="0.7"
                  />
                </g>
              ))}
              
              <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs" fill="#64748b">x</text>
              <text x={10} y={height / 2} textAnchor="middle" className="text-xs" fill="#64748b">y</text>
            </svg>
          </div>

          {/* 残差图 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">残差 vs 拟合值</h4>
            <svg width={width} height={height} className="bg-white rounded border border-slate-200">
              <rect width={width} height={height} fill="url(#grid-reg)" />
              
              {/* 坐标轴 */}
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
              <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
              
              {/* 零线 */}
              <line
                x1={padding}
                y1={residualScale(0)}
                x2={width - padding}
                y2={residualScale(0)}
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="5,5"
              />
              
              {/* 残差点 */}
              {stats.residuals.map((r, i) => (
                <circle
                  key={i}
                  cx={xScale(data[i].x)}
                  cy={residualScale(r)}
                  r={Math.abs(r) > 3 * stats.RMSE ? 5 : 3}
                  fill={Math.abs(r) > 3 * stats.RMSE ? '#dc2626' : '#6366f1'}
                  opacity="0.7"
                />
              ))}
              
              <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs" fill="#64748b">拟合值</text>
              <text x={10} y={height / 2} textAnchor="middle" className="text-xs" fill="#64748b">残差</text>
            </svg>
          </div>

          {/* 残差分布 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3 text-sm">残差分布</h4>
            <svg width={width} height={height} className="bg-white rounded border border-slate-200">
              <rect width={width} height={height} fill="url(#grid-reg)" />
              
              {/* 坐标轴 */}
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
              <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
              
              {/* 简单直方图 */}
              {(() => {
                const bins = 8;
                const binWidth = (2 * residualMax) / bins;
                const counts = new Array(bins).fill(0);
                
                stats.residuals.forEach(r => {
                  const binIndex = Math.min(Math.floor((r + residualMax) / binWidth), bins - 1);
                  if (binIndex >= 0) counts[binIndex]++;
                });
                
                const maxCount = Math.max(...counts);
                const barWidth = (width - 2 * padding) / bins;
                
                return counts.map((count, i) => (
                  <rect
                    key={i}
                    x={padding + i * barWidth}
                    y={height - padding - (count / maxCount) * (height - 2 * padding)}
                    width={barWidth * 0.9}
                    height={(count / maxCount) * (height - 2 * padding)}
                    fill="#8b5cf6"
                    opacity="0.7"
                  />
                ));
              })()}
              
              <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs" fill="#64748b">残差值</text>
              <text x={10} y={height / 2} textAnchor="middle" className="text-xs" fill="#64748b">频数</text>
            </svg>
          </div>
        </div>

        {/* 统计量面板 */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
            <div className="text-xs text-blue-600 mb-1">决定系数</div>
            <div className="text-2xl font-bold text-blue-700">R² = {stats.R2.toFixed(4)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
            <div className="text-xs text-green-600 mb-1">修正R²</div>
            <div className="text-2xl font-bold text-green-700">{stats.adjR2.toFixed(4)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4 border border-purple-200">
            <div className="text-xs text-purple-600 mb-1">均方误差</div>
            <div className="text-2xl font-bold text-purple-700">MSE = {stats.MSE.toFixed(3)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-4 border border-rose-200">
            <div className="text-xs text-rose-600 mb-1">均方根误差</div>
            <div className="text-2xl font-bold text-rose-700">RMSE = {stats.RMSE.toFixed(3)}</div>
          </div>
        </div>

        {/* 回归方程 */}
        <div className="mt-6 bg-slate-50 rounded-xl p-4 border border-slate-200">
          <div className="font-semibold text-slate-800 mb-2">回归方程</div>
          <div className="text-lg font-mono text-slate-700">
            ŷ = {stats.b0.toFixed(3)} + {stats.b1.toFixed(3)}x
          </div>
        </div>

        {/* 诊断结果 */}
        <div className="mt-6 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-5 border-2 border-amber-200">
          <div className="flex items-start gap-3">
            <span className="text-3xl">🔍</span>
            <div className="flex-1">
              <div className="font-bold text-amber-900 mb-2">诊断结果</div>
              <ul className="space-y-1">
                {getDiagnostics().map((issue, i) => (
                  <li key={i} className="text-sm text-amber-800 flex items-start gap-2">
                    <span className="text-amber-600 mt-0.5">•</span>
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 探索建议 */}
        <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-blue-900 mb-1">探索建议</div>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• 切换不同数据集，观察残差图的模式变化</li>
                <li>• 良好拟合：残差应随机分布在零线两侧</li>
                <li>• 异方差：残差方差随x增大而变化</li>
                <li>• 非线性：残差图呈现曲线模式</li>
                <li>• 异常值：远离其他点的红色点</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
