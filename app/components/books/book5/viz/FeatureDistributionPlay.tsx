'use client';
import React, { useState, useMemo } from 'react';

export default function FeatureDistributionPlay() {
  const [showPCA, setShowPCA] = useState(false);
  const [nSamples, setNSamples] = useState(50);

  // 生成原始数据（4个相关特征）
  const originalData = useMemo(() => {
    const data: number[][] = [[], [], [], []];
    
    for (let i = 0; i < nSamples; i++) {
      const base = (Math.random() - 0.5) * 10;
      data[0].push(base + (Math.random() - 0.5) * 2);
      data[1].push(base * 0.8 + (Math.random() - 0.5) * 2);
      data[2].push(base * 0.6 + (Math.random() - 0.5) * 2.5);
      data[3].push(base * 0.4 + (Math.random() - 0.5) * 3);
    }
    
    return data;
  }, [nSamples]);

  // 计算PCA变换后的数据
  const pcaData = useMemo(() => {
    // 简化的PCA：这里使用模拟的主成分变换
    const data: number[][] = [[], [], [], []];
    
    for (let i = 0; i < nSamples; i++) {
      // PC1: 最大方差方向
      const pc1 = originalData[0][i] * 0.5 + originalData[1][i] * 0.5 + 
                  originalData[2][i] * 0.4 + originalData[3][i] * 0.3;
      data[0].push(pc1);
      
      // PC2: 次大方差方向
      const pc2 = originalData[0][i] * 0.4 - originalData[1][i] * 0.3 + 
                  originalData[2][i] * 0.2 - originalData[3][i] * 0.1;
      data[1].push(pc2);
      
      // PC3: 更小方差
      const pc3 = (Math.random() - 0.5) * 2;
      data[2].push(pc3);
      
      // PC4: 最小方差
      const pc4 = (Math.random() - 0.5) * 1;
      data[3].push(pc4);
    }
    
    return data;
  }, [originalData, nSamples]);

  const currentData = showPCA ? pcaData : originalData;

  // 计算每个特征的统计量
  const stats = useMemo(() => {
    return currentData.map((feature, idx) => {
      const mean = feature.reduce((sum, val) => sum + val, 0) / feature.length;
      const variance = feature.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / (feature.length - 1);
      const std = Math.sqrt(variance);
      const min = Math.min(...feature);
      const max = Math.max(...feature);
      
      return { idx, mean, variance, std, min, max };
    });
  }, [currentData]);

  // 生成直方图数据
  const getHistogram = (data: number[], bins: number = 15) => {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const binWidth = (max - min) / bins;
    const histogram = Array(bins).fill(0);
    
    data.forEach(val => {
      const binIdx = Math.min(Math.floor((val - min) / binWidth), bins - 1);
      histogram[binIdx]++;
    });
    
    return { histogram, min, max, binWidth };
  };

  // SVG配置
  const width = 180;
  const height = 150;
  const margin = { top: 20, right: 10, bottom: 30, left: 10 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          📊 特征分布对比：原始 vs PCA
        </h3>
        <p className="text-sm text-slate-600">
          观察PCA如何重新分配方差到各主成分
        </p>
      </div>

      {/* 控制面板 */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            样本数量
          </label>
          <input
            type="range"
            min="30"
            max="100"
            step="10"
            value={nSamples}
            onChange={(e) => setNSamples(parseInt(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg"
          />
          <div className="text-center mt-1 font-bold text-blue-600">n = {nSamples}</div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 flex items-center justify-center">
          <button
            onClick={() => setShowPCA(!showPCA)}
            className={`w-full py-3 rounded-lg font-bold text-lg transition-all ${
              showPCA
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
            }`}
          >
            {showPCA ? '🎯 PCA变换后' : '📊 原始特征'}
          </button>
        </div>
      </div>

      {/* 统计摘要 */}
      <div className="mb-4 overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-2 py-2 text-left">特征</th>
              <th className="px-2 py-2 text-right">均值 μ</th>
              <th className="px-2 py-2 text-right">标准差 σ</th>
              <th className="px-2 py-2 text-right">方差 σ²</th>
              <th className="px-2 py-2 text-right">范围</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((stat, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : ''}>
                <td className="px-2 py-2 font-medium">
                  {showPCA ? `z${idx + 1} (PC${idx + 1})` : `x${idx + 1}`}
                </td>
                <td className="px-2 py-2 text-right font-mono">{stat.mean.toFixed(2)}</td>
                <td className="px-2 py-2 text-right font-mono font-bold text-blue-600">
                  {stat.std.toFixed(2)}
                </td>
                <td className="px-2 py-2 text-right font-mono">{stat.variance.toFixed(2)}</td>
                <td className="px-2 py-2 text-right font-mono text-xs">
                  [{stat.min.toFixed(1)}, {stat.max.toFixed(1)}]
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 分布图 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {currentData.map((featureData, idx) => {
          const { histogram, min, max } = getHistogram(featureData);
          const maxCount = Math.max(...histogram);
          const stat = stats[idx];
          
          return (
            <div key={idx} className="border border-slate-200 rounded-lg p-2 bg-slate-50">
              <div className="text-center mb-1">
                <div className="font-bold text-slate-800 text-sm">
                  {showPCA ? `PC${idx + 1}` : `x${idx + 1}`}
                </div>
                <div className="text-xs text-slate-600">
                  σ = {stat.std.toFixed(2)}
                </div>
              </div>
              
              <svg width={width} height={height} className="mx-auto">
                {/* 直方图 */}
                {histogram.map((count, i) => {
                  const barHeight = (count / maxCount) * plotHeight;
                  const x = margin.left + (i / histogram.length) * plotWidth;
                  const barWidth = plotWidth / histogram.length - 1;
                  
                  return (
                    <rect
                      key={i}
                      x={x}
                      y={margin.top + plotHeight - barHeight}
                      width={barWidth}
                      height={barHeight}
                      fill={showPCA ? (
                        idx === 0 ? '#ef4444' : 
                        idx === 1 ? '#3b82f6' : 
                        idx === 2 ? '#10b981' : '#94a3b8'
                      ) : '#8b5cf6'}
                      opacity={0.7}
                    />
                  );
                })}
                
                {/* 均值线 */}
                {Math.abs(stat.mean) < 0.01 && (
                  <line
                    x1={margin.left + plotWidth / 2}
                    y1={margin.top}
                    x2={margin.left + plotWidth / 2}
                    y2={margin.top + plotHeight}
                    stroke="#ef4444"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                  />
                )}
                
                {/* X轴 */}
                <line
                  x1={margin.left}
                  y1={margin.top + plotHeight}
                  x2={margin.left + plotWidth}
                  y2={margin.top + plotHeight}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                
                {/* 标签 */}
                <text
                  x={margin.left}
                  y={height - 5}
                  className="text-xs fill-slate-500"
                >
                  {min.toFixed(1)}
                </text>
                <text
                  x={width - margin.right}
                  y={height - 5}
                  textAnchor="end"
                  className="text-xs fill-slate-500"
                >
                  {max.toFixed(1)}
                </text>
              </svg>
            </div>
          );
        })}
      </div>

      {/* 对比说明 */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">📊 原始特征 X</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 各特征标准差<strong>相近</strong></li>
            <li>• 特征间存在<strong>相关性</strong></li>
            <li>• 方差分布较为<strong>均匀</strong></li>
            <li>• 无法直观判断重要性</li>
          </ul>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">🎯 PCA变换 Z</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• PC1方差<strong>最大</strong>（最重要）</li>
            <li>• PC2-PC4方差<strong>递减</strong></li>
            <li>• 主成分间<strong>互不相关</strong></li>
            <li>• 方差差异<strong>显著</strong></li>
          </ul>
        </div>
      </div>

      {/* 关键发现 */}
      <div className={`mt-4 border-l-4 rounded-r-lg p-4 ${
        showPCA 
          ? 'bg-purple-50 border-purple-500' 
          : 'bg-blue-50 border-blue-500'
      }`}>
        <h4 className="font-bold text-slate-800 mb-2">
          {showPCA ? '🔬 PCA效果' : '📈 原始数据特点'}
        </h4>
        <p className="text-sm text-slate-700">
          {showPCA ? (
            <>
              经过PCA变换后，数据方差被<strong>重新分配</strong>到各个主成分：
              <strong className="text-red-600"> PC1</strong>（红色）捕获最多方差，
              <strong className="text-blue-600"> PC2</strong>（蓝色）次之，
              而<strong className="text-slate-600"> PC3、PC4</strong>（绿色、灰色）方差很小，可以舍弃。
            </>
          ) : (
            <>
              原始数据的4个特征标准差较为接近，难以判断哪个特征更重要。
              特征之间可能存在<strong>冗余</strong>和<strong>相关性</strong>。
            </>
          )}
        </p>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>核心要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>PCA将数据投影到新坐标系，使方差<strong>从大到小</strong>排列</li>
          <li>第一主成分PC1解释<strong>最多方差</strong>，最为重要</li>
          <li>后续主成分方差逐渐减小，可以<strong>舍弃</strong>实现降维</li>
          <li>切换按钮观察变换前后的差异</li>
        </ul>
      </div>
    </div>
  );
}
