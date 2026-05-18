'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IrisDataExplorerV2: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [pairplotFeatures, setPairplotFeatures] = useState({ x: 0, y: 2 });
  const [showClassification, setShowClassification] = useState(false);

  const irisStats = {
    features: ['花萼长度 x₁', '花萼宽度 x₂', '花瓣长度 x₃', '花瓣宽度 x₄'],
    shortNames: ['x₁', 'x₂', 'x₃', 'x₄'],
    mean: [5.843, 3.057, 3.758, 1.199],
    std: [0.825, 0.434, 1.759, 0.759],
  };

  const covarianceMatrix = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  const correlationMatrix = [
    [1.000, -0.118, 0.872, 0.818],
    [-0.118, 1.000, -0.428, -0.366],
    [0.872, -0.428, 1.000, 0.963],
    [0.818, -0.366, 0.963, 1.000]
  ];

  // 生成模拟数据（基于真实统计量）
  const mockData = useMemo(() => {
    const classes = ['Setosa', 'Versicolor', 'Virginica'];
    const data: Array<{ values: number[]; class: string; classId: number }> = [];
    
    for (let c = 0; c < 3; c++) {
      for (let i = 0; i < 50; i++) {
        const values = irisStats.mean.map((mean, idx) => {
          const offset = c === 0 ? -0.5 : c === 1 ? 0 : 0.5;
          return mean + offset * irisStats.std[idx] + (Math.random() - 0.5) * irisStats.std[idx] * 0.8;
        });
        data.push({ values, class: classes[c], classId: c });
      }
    }
    return data;
  }, []);

  // 计算Pairplot散点数据
  const pairplotData = useMemo(() => {
    return mockData.map(d => ({
      x: d.values[pairplotFeatures.x],
      y: d.values[pairplotFeatures.y],
      class: d.class,
      classId: d.classId
    }));
  }, [mockData, pairplotFeatures]);

  const classColors = ['#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🌸</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">鸢尾花数据交互探索</h3>
            <p className="text-slate-500">Interactive Iris Dataset Explorer • 150样本 × 4特征</p>
          </div>
        </div>
      </div>

      {/* 特征选择器 */}
      <div className="mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-blue-900 font-semibold">👉 选择特征进行联动高亮：</span>
          <button
            onClick={() => setSelectedFeature(null)}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              selectedFeature === null
                ? 'bg-slate-400 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            全部
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {irisStats.features.map((feature, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedFeature(idx)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                selectedFeature === idx
                  ? 'bg-blue-500 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {feature}
            </button>
          ))}
        </div>
      </div>

      {/* 第一行：数据热图和统计量 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 数据热图 */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="font-semibold text-slate-700">图4: 数据矩阵热图（前20行）</span>
          </div>
          
          <div className="bg-white rounded-lg p-4 overflow-hidden">
            <div className="flex gap-1 mb-2">
              {irisStats.shortNames.map((name, idx) => (
                <div
                  key={idx}
                  className={`flex-1 text-center text-xs font-bold py-1 rounded transition-all ${
                    selectedFeature === idx ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {name}
                </div>
              ))}
            </div>
            
            <div className="space-y-0.5">
              {mockData.slice(0, 20).map((row, i) => (
                <motion.div
                  key={i}
                  className="flex gap-1"
                  onMouseEnter={() => setHoveredRow(i)}
                  onMouseLeave={() => setHoveredRow(null)}
                  whileHover={{ scale: 1.02 }}
                >
                  {row.values.map((value, j) => {
                    const maxVal = 8;
                    const normalizedValue = Math.min(value / maxVal, 1);
                    const hue = 220 - normalizedValue * 220;
                    const isHighlighted = selectedFeature === j || hoveredRow === i;
                    
                    return (
                      <div
                        key={j}
                        className={`flex-1 h-8 rounded transition-all ${
                          isHighlighted ? 'ring-2 ring-blue-500' : ''
                        }`}
                        style={{
                          backgroundColor: `hsl(${hue}, 70%, ${70 - normalizedValue * 40}%)`
                        }}
                        title={`${irisStats.features[j]}: ${value.toFixed(2)}`}
                      />
                    );
                  })}
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="mt-3 text-xs text-slate-600 text-center">
            悬停查看数值 • 点击特征名高亮列
          </div>
        </div>

        {/* 统计量 */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="font-semibold text-slate-700">图5-6: 均值μ和标准差σ</span>
          </div>
          
          <div className="space-y-3">
            {irisStats.features.map((feature, idx) => {
              const isSelected = selectedFeature === idx;
              const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];
              
              return (
                <motion.div
                  key={idx}
                  className={`bg-white rounded-lg p-4 transition-all ${
                    isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
                  }`}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedFeature(idx)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: colors[idx] }}
                    />
                    <span className="font-semibold text-slate-800">{feature}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-600">均值 μ</div>
                      <div className="text-xl font-bold" style={{ color: colors[idx] }}>
                        {irisStats.mean[idx].toFixed(3)}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-600">标准差 σ</div>
                      <div className="text-xl font-bold" style={{ color: colors[idx] }}>
                        {irisStats.std[idx].toFixed(3)}
                      </div>
                    </div>
                  </div>
                  
                  {/* 迷你分布图 */}
                  <div className="mt-3 h-12 bg-slate-50 rounded relative overflow-hidden">
                    <svg width="100%" height="100%" preserveAspectRatio="none">
                      <path
                        d={Array.from({ length: 50 }, (_, i) => {
                          const x = (i / 49) * 100;
                          const val = ((i / 49) - 0.5) * 6;
                          const y = 100 - (Math.exp(-0.5 * Math.pow(val / irisStats.std[idx], 2)) * 80);
                          return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke={colors[idx]}
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 第二行：Pairplot交互 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6 border-2 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-purple-900 mb-1">图7-8: 成对特征分析（Pairplot）</div>
            <div className="text-sm text-purple-700">选择两个特征，观察它们之间的关系</div>
          </div>
          <button
            onClick={() => setShowClassification(!showClassification)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showClassification
                ? 'bg-purple-600 text-white'
                : 'bg-white text-purple-700 border-2 border-purple-300'
            }`}
          >
            {showClassification ? '✓ 显示分类' : '显示分类'}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold text-purple-900 mb-2 block">
              X轴特征：
            </label>
            <div className="grid grid-cols-4 gap-2">
              {irisStats.features.map((feature, idx) => (
                <button
                  key={idx}
                  onClick={() => setPairplotFeatures({ ...pairplotFeatures, x: idx })}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    pairplotFeatures.x === idx
                      ? 'bg-purple-500 text-white'
                      : 'bg-white text-slate-700 hover:bg-purple-100'
                  }`}
                >
                  {irisStats.shortNames[idx]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-purple-900 mb-2 block">
              Y轴特征：
            </label>
            <div className="grid grid-cols-4 gap-2">
              {irisStats.features.map((feature, idx) => (
                <button
                  key={idx}
                  onClick={() => setPairplotFeatures({ ...pairplotFeatures, y: idx })}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    pairplotFeatures.y === idx
                      ? 'bg-pink-500 text-white'
                      : 'bg-white text-slate-700 hover:bg-pink-100'
                  }`}
                >
                  {irisStats.shortNames[idx]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6">
          <AnimatePresence mode="wait">
            <motion.svg
              key={`${pairplotFeatures.x}-${pairplotFeatures.y}-${showClassification}`}
              width="100%"
              height="400"
              viewBox="0 0 500 400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* 坐标轴 */}
              <line x1="50" y1="350" x2="470" y2="350" stroke="#475569" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="350" stroke="#475569" strokeWidth="2" />

              {/* 轴标签 */}
              <text x="260" y="385" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                {irisStats.features[pairplotFeatures.x]}
              </text>
              <text x="25" y="200" textAnchor="middle" className="text-sm font-semibold fill-slate-700" transform="rotate(-90 25 200)">
                {irisStats.features[pairplotFeatures.y]}
              </text>

              {/* 散点 */}
              {pairplotData.map((point, i) => {
                const xScale = 400 / 8;
                const yScale = 280 / 8;
                const cx = 50 + point.x * xScale;
                const cy = 350 - point.y * yScale;
                const color = showClassification ? classColors[point.classId] : '#6366f1';

                return (
                  <motion.circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="4"
                    fill={color}
                    opacity="0.6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.002 }}
                    whileHover={{ r: 8, opacity: 1 }}
                  >
                    <title>{`${point.class}: (${point.x.toFixed(2)}, ${point.y.toFixed(2)})`}</title>
                  </motion.circle>
                );
              })}
            </motion.svg>
          </AnimatePresence>

          {showClassification && (
            <div className="mt-4 flex justify-center gap-6">
              {['Setosa', 'Versicolor', 'Virginica'].map((cls, idx) => (
                <div key={cls} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: classColors[idx] }}
                  />
                  <span className="text-sm font-semibold text-slate-700">{cls}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 第三行：协方差和相关性矩阵 */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* 协方差矩阵 */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="font-semibold text-slate-700">公式3: 协方差矩阵 Σ</span>
          </div>

          <div className="bg-white rounded-lg p-4">
            <div className="grid grid-cols-4 gap-1">
              {covarianceMatrix.map((row, i) =>
                row.map((value, j) => {
                  const absMax = 3.5;
                  const normalizedValue = Math.abs(value) / absMax;
                  const hue = value >= 0 ? 120 : 0;
                  const isHighlighted = selectedFeature === i || selectedFeature === j;
                  
                  return (
                    <motion.div
                      key={`${i}-${j}`}
                      className={`aspect-square rounded flex items-center justify-center text-xs font-bold transition-all ${
                        isHighlighted ? 'ring-2 ring-blue-500 scale-110 z-10' : ''
                      }`}
                      style={{
                        backgroundColor: `hsl(${hue}, ${normalizedValue * 70}%, ${70 - normalizedValue * 30}%)`
                      }}
                      whileHover={{ scale: 1.2, zIndex: 20 }}
                      title={`Σ[${i+1},${j+1}] = ${value.toFixed(3)}`}
                    >
                      {value.toFixed(2)}
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-3 text-xs text-slate-600 text-center">
            绿色=正相关 • 红色=负相关 • 悬停查看数值
          </div>
        </div>

        {/* 相关性矩阵 */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="font-semibold text-slate-700">公式4: 相关性系数矩阵 P</span>
          </div>

          <div className="bg-white rounded-lg p-4">
            <div className="grid grid-cols-4 gap-1">
              {correlationMatrix.map((row, i) =>
                row.map((value, j) => {
                  const normalizedValue = Math.abs(value);
                  const hue = value >= 0 ? 210 : 0;
                  const isHighlighted = selectedFeature === i || selectedFeature === j;
                  const isDiagonal = i === j;
                  
                  return (
                    <motion.div
                      key={`${i}-${j}`}
                      className={`aspect-square rounded flex items-center justify-center text-xs font-bold text-white transition-all ${
                        isHighlighted ? 'ring-2 ring-pink-500 scale-110 z-10' : ''
                      } ${isDiagonal ? 'ring-2 ring-yellow-400' : ''}`}
                      style={{
                        backgroundColor: `hsl(${hue}, ${normalizedValue * 80}%, ${70 - normalizedValue * 40}%)`
                      }}
                      whileHover={{ scale: 1.2, zIndex: 20 }}
                      title={`ρ[${i+1},${j+1}] = ${value.toFixed(3)}`}
                    >
                      {value.toFixed(2)}
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-3 space-y-1 text-xs text-slate-600">
            <div className="text-center">蓝色=正相关 • 红色=负相关 • 对角线=1（完全相关）</div>
            <div className="text-center font-semibold text-purple-700">
              关键发现：ρ₃₄ = 0.963（x₃和x₄高度相关！）
            </div>
          </div>
        </div>
      </div>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-200">
        <div className="text-amber-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-amber-800">
          <div>• 点击顶部特征按钮，全局高亮该特征</div>
          <div>• 悬停数据查看详细数值和说明</div>
          <div>• 在Pairplot中选择不同特征对观察关系</div>
        </div>
      </div>
    </div>
  );
};

export default IrisDataExplorerV2;
