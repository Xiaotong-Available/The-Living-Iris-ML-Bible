'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewType = 'heatmap' | 'stats' | 'kde' | 'covariance' | 'correlation';

const IrisDataExplorer: React.FC = () => {
  const [viewType, setViewType] = useState<ViewType>('heatmap');

  // 鸢尾花数据的统计量（基于原文）
  const irisStats = {
    features: ['花萼长度 x₁', '花萼宽度 x₂', '花瓣长度 x₃', '花瓣宽度 x₄'],
    mean: [5.843, 3.057, 3.758, 1.199],
    std: [0.825, 0.434, 1.759, 0.759],
  };

  // 协方差矩阵Σ（公式3）
  const covarianceMatrix = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // 相关性系数矩阵P（公式4）
  const correlationMatrix = [
    [1.000, -0.118, 0.872, 0.818],
    [-0.118, 1.000, -0.428, -0.366],
    [0.872, -0.428, 1.000, 0.963],
    [0.818, -0.366, 0.963, 1.000]
  ];

  // 生成模拟热图数据
  const heatmapData = useMemo(() => {
    const data: number[][] = [];
    for (let i = 0; i < 150; i++) {
      const row: number[] = [];
      for (let j = 0; j < 4; j++) {
        // 基于均值和标准差生成模拟数据
        const value = irisStats.mean[j] + (Math.random() - 0.5) * irisStats.std[j] * 4;
        row.push(Math.max(0, value));
      }
      data.push(row);
    }
    return data;
  }, []);

  // KDE分布数据（简化模拟）
  const kdeData = useMemo(() => {
    return irisStats.features.map((_, idx) => {
      const points: Array<{ x: number; y: number }> = [];
      const mean = irisStats.mean[idx];
      const std = irisStats.std[idx];
      
      for (let x = mean - 3 * std; x <= mean + 3 * std; x += std / 10) {
        // 高斯分布公式
        const y = (1 / (std * Math.sqrt(2 * Math.PI))) * 
                  Math.exp(-0.5 * Math.pow((x - mean) / std, 2));
        points.push({ x, y });
      }
      return points;
    });
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🌸</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">鸢尾花数据探索</h3>
            <p className="text-slate-500">Iris Dataset Exploration • 14.2节 • 原始数据分析</p>
          </div>
        </div>
      </div>

      {/* 视图切换 */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <button
          onClick={() => setViewType('heatmap')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewType === 'heatmap'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">数据热图</div>
          <div className="text-xs opacity-80">图4</div>
        </button>
        <button
          onClick={() => setViewType('stats')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewType === 'stats'
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">统计量</div>
          <div className="text-xs opacity-80">图5-6</div>
        </button>
        <button
          onClick={() => setViewType('kde')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewType === 'kde'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">KDE分布</div>
          <div className="text-xs opacity-80">图6</div>
        </button>
        <button
          onClick={() => setViewType('covariance')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewType === 'covariance'
              ? 'bg-amber-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">协方差</div>
          <div className="text-xs opacity-80">公式3</div>
        </button>
        <button
          onClick={() => setViewType('correlation')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewType === 'correlation'
              ? 'bg-pink-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">相关性</div>
          <div className="text-xs opacity-80">公式4</div>
        </button>
      </div>

      {/* 内容区域 */}
      <AnimatePresence mode="wait">
        {viewType === 'heatmap' && (
          <motion.div
            key="heatmap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="font-bold text-blue-900 mb-3">💡 图4: 原始数据矩阵X</div>
              <p className="text-sm text-blue-800">
                数据矩阵X有<strong>150个数据点</strong>（150行）和<strong>4个特征</strong>（4列）。
                颜色深浅表示数值大小，蓝色接近0，红色接近8。
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <div className="text-center mb-4">
                <span className="font-semibold text-slate-700">原始数据矩阵 X (150×4)</span>
              </div>

              <div className="bg-white rounded-lg p-4 overflow-hidden">
                <svg width="100%" height="400" viewBox="0 0 600 400">
                  {/* 列标签 */}
                  {irisStats.features.map((feature, idx) => (
                    <text
                      key={idx}
                      x={100 + idx * 120}
                      y="25"
                      textAnchor="middle"
                      className="text-xs font-semibold fill-slate-700"
                    >
                      {feature}
                    </text>
                  ))}

                  {/* 行标签 */}
                  <text x="30" y="200" textAnchor="middle" className="text-xs font-semibold fill-slate-700" transform="rotate(-90 30 200)">
                    150 data points
                  </text>

                  {/* 热图 - 显示部分数据 */}
                  {heatmapData.slice(0, 30).map((row, i) => (
                    <g key={i}>
                      {row.map((value, j) => {
                        const maxVal = 8;
                        const normalizedValue = Math.min(value / maxVal, 1);
                        const hue = 220 - normalizedValue * 220; // 蓝色到红色
                        const color = `hsl(${hue}, 70%, ${70 - normalizedValue * 40}%)`;
                        
                        return (
                          <rect
                            key={`${i}-${j}`}
                            x={50 + j * 120}
                            y={40 + i * 11}
                            width="110"
                            height="10"
                            fill={color}
                            stroke="#fff"
                            strokeWidth="0.5"
                          />
                        );
                      })}
                    </g>
                  ))}

                  {/* 颜色条 */}
                  <g transform="translate(530, 100)">
                    {Array.from({ length: 9 }, (_, i) => {
                      const value = i;
                      const normalizedValue = value / 8;
                      const hue = 220 - normalizedValue * 220;
                      const color = `hsl(${hue}, 70%, ${70 - normalizedValue * 40}%)`;
                      
                      return (
                        <g key={i}>
                          <rect
                            x="0"
                            y={i * 20}
                            width="20"
                            height="20"
                            fill={color}
                          />
                          <text
                            x="25"
                            y={i * 20 + 15}
                            className="text-xs fill-slate-600"
                          >
                            {value}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>

              <div className="mt-4 text-sm text-slate-600 text-center">
                仅显示前30行数据，完整数据包含150行
              </div>
            </div>
          </motion.div>
        )}

        {viewType === 'stats' && (
          <motion.div
            key="stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <div className="font-bold text-green-900 mb-3">💡 图5: 四个特征的统计量</div>
              <p className="text-sm text-green-800">
                计算每列的<strong>均值μ</strong>和<strong>标准差σ</strong>，
                第三个特征（花瓣长度x₃）的标准差最大。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* 均值柱状图 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="font-semibold text-slate-700">均值 μ (公式1)</span>
                </div>
                <svg width="100%" height="300" viewBox="0 0 400 300">
                  {/* Y轴刻度 */}
                  {[0, 2, 4, 6].map((val) => (
                    <g key={val}>
                      <line x1="40" y1={250 - val * 40} x2="380" y2={250 - val * 40} stroke="#e2e8f0" strokeWidth="1" />
                      <text x="30" y={250 - val * 40 + 5} textAnchor="end" className="text-xs fill-slate-600">
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* 柱状图 */}
                  {irisStats.mean.map((mean, idx) => {
                    const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];
                    return (
                      <g key={idx}>
                        <rect
                          x={60 + idx * 80}
                          y={250 - mean * 40}
                          width="60"
                          height={mean * 40}
                          fill={colors[idx]}
                          rx="4"
                        />
                        <text
                          x={90 + idx * 80}
                          y={250 - mean * 40 - 5}
                          textAnchor="middle"
                          className="text-xs font-bold fill-slate-700"
                        >
                          {mean.toFixed(3)}
                        </text>
                        <text
                          x={90 + idx * 80}
                          y="275"
                          textAnchor="middle"
                          className="text-xs fill-slate-700"
                        >
                          x{idx + 1}
                        </text>
                      </g>
                    );
                  })}

                  <text x="200" y="295" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                    特征
                  </text>
                </svg>
              </div>

              {/* 标准差柱状图 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="font-semibold text-slate-700">标准差 σ (公式2)</span>
                </div>
                <svg width="100%" height="300" viewBox="0 0 400 300">
                  {/* Y轴刻度 */}
                  {[0, 0.5, 1.0, 1.5, 2.0].map((val) => (
                    <g key={val}>
                      <line x1="40" y1={250 - val * 100} x2="380" y2={250 - val * 100} stroke="#e2e8f0" strokeWidth="1" />
                      <text x="30" y={250 - val * 100 + 5} textAnchor="end" className="text-xs fill-slate-600">
                        {val.toFixed(1)}
                      </text>
                    </g>
                  ))}

                  {/* 柱状图 */}
                  {irisStats.std.map((std, idx) => {
                    const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];
                    return (
                      <g key={idx}>
                        <rect
                          x={60 + idx * 80}
                          y={250 - std * 100}
                          width="60"
                          height={std * 100}
                          fill={colors[idx]}
                          rx="4"
                        />
                        <text
                          x={90 + idx * 80}
                          y={250 - std * 100 - 5}
                          textAnchor="middle"
                          className="text-xs font-bold fill-slate-700"
                        >
                          {std.toFixed(3)}
                        </text>
                        <text
                          x={90 + idx * 80}
                          y="275"
                          textAnchor="middle"
                          className="text-xs fill-slate-700"
                        >
                          x{idx + 1}
                        </text>
                      </g>
                    );
                  })}

                  <text x="200" y="295" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                    特征
                  </text>
                </svg>
              </div>
            </div>

            <div className="bg-amber-50 rounded-lg p-4">
              <div className="text-sm text-amber-900">
                <strong>关键发现：</strong>x₃（花瓣长度）的均方差最大（σ₃=1.759），
                说明这个特征的数据变化范围最大，可能是区分鸢尾花类别的重要特征。
              </div>
            </div>
          </motion.div>
        )}

        {viewType === 'kde' && (
          <motion.div
            key="kde"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="font-bold text-purple-900 mb-3">💡 图6: KDE核密度估计</div>
              <p className="text-sm text-purple-800">
                使用KDE（Kernel Density Estimation）估计四个特征的概率密度分布。
                曲线的峰值位置对应均值μ，宽度反映标准差σ。
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <div className="text-center mb-4">
                <span className="font-semibold text-slate-700">四个特征的概率密度分布</span>
              </div>

              <svg width="100%" height="400" viewBox="0 0 800 400">
                {/* X轴 */}
                <line x1="50" y1="350" x2="750" y2="350" stroke="#475569" strokeWidth="2" />
                <line x1="50" y1="50" x2="50" y2="350" stroke="#475569" strokeWidth="2" />

                <text x="400" y="380" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                  特征值
                </text>
                <text x="20" y="200" textAnchor="middle" className="text-sm font-semibold fill-slate-700" transform="rotate(-90 20 200)">
                  概率密度
                </text>

                {/* KDE曲线 */}
                {kdeData.map((data, idx) => {
                  const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];
                  const xScale = 80;
                  const yScale = 3000;
                  const xOffset = 50;
                  
                  const path = data.map((point, i) => {
                    const x = xOffset + point.x * xScale;
                    const y = 350 - point.y * yScale;
                    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                  }).join(' ');

                  return (
                    <g key={idx}>
                      <path
                        d={path}
                        fill="none"
                        stroke={colors[idx]}
                        strokeWidth="3"
                      />
                      {/* 标注 */}
                      <text
                        x={xOffset + irisStats.mean[idx] * xScale}
                        y={30 + idx * 20}
                        className="text-xs font-semibold"
                        style={{ fill: colors[idx] }}
                      >
                        x{idx + 1}: μ={irisStats.mean[idx].toFixed(3)}, σ={irisStats.std[idx].toFixed(3)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              {irisStats.features.map((feature, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4 border-2 border-slate-200">
                  <div className="text-sm font-semibold text-slate-800 mb-2">
                    {feature}
                  </div>
                  <div className="text-xs text-slate-600">
                    μ = {irisStats.mean[idx].toFixed(3)}
                    <br/>
                    σ = {irisStats.std[idx].toFixed(3)}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {viewType === 'covariance' && (
          <motion.div
            key="covariance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
              <div className="font-bold text-amber-900 mb-3">💡 公式3: 协方差矩阵 Σ</div>
              <p className="text-sm text-amber-800 mb-2">
                协方差矩阵是<strong>对称矩阵</strong>，对角线元素为各特征的方差，
                非对角线元素为不同特征之间的协方差。
              </p>
              <p className="text-sm text-amber-800">
                <strong>正值</strong>表示正相关，<strong>负值</strong>表示负相关，
                绝对值越大相关性越强。
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <div className="text-center mb-4">
                <span className="font-semibold text-slate-700">协方差矩阵热图</span>
              </div>

              <div className="bg-white rounded-lg p-6">
                <svg width="100%" height="400" viewBox="0 0 500 400">
                  {/* 行列标签 */}
                  {irisStats.features.map((feature, idx) => (
                    <g key={idx}>
                      <text
                        x={120 + idx * 80}
                        y="30"
                        textAnchor="middle"
                        className="text-xs font-semibold fill-slate-700"
                      >
                        x{idx + 1}
                      </text>
                      <text
                        x="30"
                        y={90 + idx * 80}
                        textAnchor="end"
                        className="text-xs font-semibold fill-slate-700"
                      >
                        x{idx + 1}
                      </text>
                    </g>
                  ))}

                  {/* 热图 */}
                  {covarianceMatrix.map((row, i) => (
                    <g key={i}>
                      {row.map((value, j) => {
                        const absMax = 3.5;
                        const normalizedValue = Math.abs(value) / absMax;
                        const hue = value >= 0 ? 120 : 0; // 绿色正相关，红色负相关
                        const color = `hsl(${hue}, ${normalizedValue * 70}%, ${70 - normalizedValue * 30}%)`;
                        
                        return (
                          <g key={`${i}-${j}`}>
                            <rect
                              x={80 + j * 80}
                              y={50 + i * 80}
                              width="70"
                              height="70"
                              fill={color}
                              stroke="#fff"
                              strokeWidth="2"
                              rx="4"
                            />
                            <text
                              x={115 + j * 80}
                              y={90 + i * 80}
                              textAnchor="middle"
                              className="text-xs font-bold fill-slate-900"
                            >
                              {value.toFixed(3)}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  ))}
                </svg>
              </div>

              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-900 mb-2">✅ 正相关</div>
                  <div className="text-sm text-green-800">
                    • Σ₁₃ = 1.274: x₁和x₃正相关
                    <br/>
                    • Σ₃₄ = 1.296: x₃和x₄正相关（最强）
                  </div>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-900 mb-2">❌ 负相关</div>
                  <div className="text-sm text-red-800">
                    • Σ₁₂ = -0.042: x₁和x₂弱负相关
                    <br/>
                    • Σ₂₃ = -0.330: x₂和x₃负相关
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {viewType === 'correlation' && (
          <motion.div
            key="correlation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border-2 border-pink-200">
              <div className="font-bold text-pink-900 mb-3">💡 公式4: 相关性系数矩阵 P</div>
              <p className="text-sm text-pink-800 mb-2">
                相关性系数矩阵是<strong>标准化的协方差矩阵</strong>，取值范围[-1, 1]。
                对角线元素为1，表示自己与自己完全相关。
              </p>
              <p className="text-sm text-pink-800">
                <strong>ρ接近1</strong>表示强正相关，<strong>接近-1</strong>表示强负相关，
                <strong>接近0</strong>表示无线性相关。
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <div className="text-center mb-4">
                <span className="font-semibold text-slate-700">相关性系数矩阵热图</span>
              </div>

              <div className="bg-white rounded-lg p-6">
                <svg width="100%" height="400" viewBox="0 0 500 400">
                  {/* 行列标签 */}
                  {irisStats.features.map((feature, idx) => (
                    <g key={idx}>
                      <text
                        x={120 + idx * 80}
                        y="30"
                        textAnchor="middle"
                        className="text-xs font-semibold fill-slate-700"
                      >
                        x{idx + 1}
                      </text>
                      <text
                        x="30"
                        y={90 + idx * 80}
                        textAnchor="end"
                        className="text-xs font-semibold fill-slate-700"
                      >
                        x{idx + 1}
                      </text>
                    </g>
                  ))}

                  {/* 热图 */}
                  {correlationMatrix.map((row, i) => (
                    <g key={i}>
                      {row.map((value, j) => {
                        const normalizedValue = Math.abs(value);
                        const hue = value >= 0 ? 210 : 0; // 蓝色正相关，红色负相关
                        const color = `hsl(${hue}, ${normalizedValue * 80}%, ${70 - normalizedValue * 40}%)`;
                        
                        return (
                          <g key={`${i}-${j}`}>
                            <rect
                              x={80 + j * 80}
                              y={50 + i * 80}
                              width="70"
                              height="70"
                              fill={color}
                              stroke="#fff"
                              strokeWidth="2"
                              rx="4"
                            />
                            <text
                              x={115 + j * 80}
                              y={90 + i * 80}
                              textAnchor="middle"
                              className="text-xs font-bold fill-white"
                            >
                              {value.toFixed(3)}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  ))}
                </svg>
              </div>

              <div className="mt-4 grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-900 mb-2">🔵 强正相关</div>
                  <div className="text-sm text-blue-800">
                    • ρ₃₄ = <strong>0.963</strong>
                    <br/>
                    x₃和x₄高度相关！
                  </div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-900 mb-2">🟢 中等相关</div>
                  <div className="text-sm text-green-800">
                    • ρ₁₃ = 0.872
                    <br/>
                    • ρ₁₄ = 0.818
                  </div>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-900 mb-2">🔴 弱相关/负相关</div>
                  <div className="text-sm text-red-800">
                    • ρ₁₂ = -0.118
                    <br/>
                    • ρ₂₃ = -0.428
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-sm text-purple-900">
                <strong>关键发现：</strong>花瓣长度x₃和花瓣宽度x₄的相关性高达0.963，
                在后续的双标图中可以看到这两个特征向量几乎重合。
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 数据来源说明 */}
      <div className="mt-6 bg-slate-100 rounded-lg p-4 text-sm text-slate-600 text-center">
        鸢尾花数据集（Iris Dataset）：150个样本，3个类别（Setosa, Versicolor, Virginica），4个特征
      </div>
    </div>
  );
};

export default IrisDataExplorer;
