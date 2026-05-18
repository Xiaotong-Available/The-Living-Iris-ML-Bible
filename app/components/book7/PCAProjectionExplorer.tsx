'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PCAProjectionExplorer: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'heatmap' | 'stats' | 'kde' | 'matrices' | 'pairplot'>('heatmap');
  const [showCentered, setShowCentered] = useState(false);
  const [showClassification, setShowClassification] = useState(false);
  const [pairplotPCs, setPairplotPCs] = useState({ x: 0, y: 1 });
  const [animateProjection, setAnimateProjection] = useState(false);

  // 原始数据统计量
  const originalStats = {
    mean: [5.843, 3.057, 3.758, 1.199],
    std: [0.825, 0.434, 1.759, 0.759],
  };

  // 转换数据统计量（公式13-16）
  const transformedStats = {
    mean: [5.502, 5.326, -0.631, 0.033],
    std: [2.056, 0.492, 0.279, 0.154],
    variance: [4.228, 0.242, 0.078, 0.023],
  };

  // 生成模拟转换数据
  const mockTransformedData = useMemo(() => {
    const classes = ['Setosa', 'Versicolor', 'Virginica'];
    const data: Array<{ values: number[]; class: string; classId: number }> = [];
    
    for (let c = 0; c < 3; c++) {
      for (let i = 0; i < 50; i++) {
        const values = transformedStats.mean.map((mean, idx) => {
          const offset = c === 0 ? -1 : c === 1 ? 0 : 1;
          return (showCentered ? 0 : mean) + offset * transformedStats.std[idx] + (Math.random() - 0.5) * transformedStats.std[idx];
        });
        data.push({ values, class: classes[c], classId: c });
      }
    }
    return data;
  }, [showCentered]);

  // Pairplot数据
  const pairplotData = useMemo(() => {
    return mockTransformedData.map(d => ({
      x: d.values[pairplotPCs.x],
      y: d.values[pairplotPCs.y],
      class: d.class,
      classId: d.classId
    }));
  }, [mockTransformedData, pairplotPCs]);

  const classColors = ['#ef4444', '#10b981', '#3b82f6'];
  const pcColors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b'];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">PCA投影结果分析</h3>
            <p className="text-slate-500">Projection Results • 14.5节 • 转换数据Z的统计分析</p>
          </div>
        </div>
      </div>

      {/* 视图切换 */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {[
          { id: 'heatmap', label: '转换数据', icon: '🔥', desc: '图18' },
          { id: 'stats', label: '统计量对比', icon: '📈', desc: '公式13-16' },
          { id: 'kde', label: 'KDE分布', icon: '📉', desc: '图19-20' },
          { id: 'matrices', label: '协方差矩阵', icon: '🎯', desc: '图21' },
          { id: 'pairplot', label: 'Pairplot', icon: '🔮', desc: '图22-23' },
        ].map(view => (
          <button
            key={view.id}
            onClick={() => setSelectedView(view.id as any)}
            className={`px-4 py-3 rounded-xl transition-all ${
              selectedView === view.id
                ? 'bg-indigo-500 text-white shadow-lg scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-indigo-100'
            }`}
          >
            <div className="text-2xl mb-1">{view.icon}</div>
            <div className="font-bold text-sm">{view.label}</div>
            <div className="text-xs opacity-80">{view.desc}</div>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* 视图1: 转换数据热图 */}
        {selectedView === 'heatmap' && (
          <motion.div
            key="heatmap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6 border-2 border-indigo-200">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-bold text-indigo-900 mb-1">图18: 转换数据矩阵 Z（150×4）</div>
                  <div className="text-sm text-indigo-700">
                    原始数据X通过特征向量矩阵V投影到主成分空间
                  </div>
                </div>
                <button
                  onClick={() => setAnimateProjection(!animateProjection)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    animateProjection
                      ? 'bg-red-500 text-white'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {animateProjection ? '⏸ 暂停投影' : '▶ 播放投影动画'}
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* 投影过程动画 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="font-semibold text-slate-700">投影变换：Z = XV</span>
                </div>

                <svg width="100%" height="300" viewBox="0 0 500 300">
                  {/* X矩阵 */}
                  <g>
                    <text x="80" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                      X (150×4)
                    </text>
                    <rect x="30" y="50" width="100" height="200" fill="#3b82f6" opacity="0.3" rx="8" />
                    <text x="80" y="160" textAnchor="middle" className="text-xs fill-slate-600">
                      原始数据
                    </text>
                  </g>

                  {/* 乘号 */}
                  <text x="160" y="150" textAnchor="middle" className="text-2xl font-bold fill-slate-700">
                    ×
                  </text>

                  {/* V矩阵 */}
                  <g>
                    <text x="230" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                      V (4×4)
                    </text>
                    <rect x="200" y="50" width="60" height="200" fill="#8b5cf6" opacity="0.3" rx="8" />
                    <text x="230" y="160" textAnchor="middle" className="text-xs fill-slate-600">
                      特征向量
                    </text>
                  </g>

                  {/* 等号 */}
                  <text x="300" y="150" textAnchor="middle" className="text-2xl font-bold fill-slate-700">
                    =
                  </text>

                  {/* Z矩阵 */}
                  <g>
                    <text x="400" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                      Z (150×4)
                    </text>
                    <motion.rect
                      x="350"
                      y="50"
                      width="100"
                      height="200"
                      fill="#10b981"
                      opacity="0.3"
                      rx="8"
                      animate={animateProjection ? { opacity: [0.3, 0.8, 0.3] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <text x="400" y="160" textAnchor="middle" className="text-xs fill-slate-600">
                      转换数据
                    </text>
                  </g>

                  {/* 流动线 */}
                  {animateProjection && (
                    <>
                      <motion.circle
                        r="6"
                        fill="#3b82f6"
                        initial={{ cx: 130, cy: 150 }}
                        animate={{ cx: 200, cy: 150 }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      <motion.circle
                        r="6"
                        fill="#8b5cf6"
                        initial={{ cx: 260, cy: 150 }}
                        animate={{ cx: 350, cy: 150 }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                      />
                    </>
                  )}
                </svg>
              </div>

              {/* 转换数据热图 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="font-semibold text-slate-700">转换后的数据（前20行）</span>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="flex gap-1 mb-2">
                    {['PC1', 'PC2', 'PC3', 'PC4'].map((pc, idx) => (
                      <div
                        key={idx}
                        className="flex-1 text-center text-xs font-bold py-1 rounded bg-indigo-100 text-indigo-900"
                      >
                        {pc}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-0.5">
                    {mockTransformedData.slice(0, 20).map((row, i) => (
                      <motion.div
                        key={i}
                        className="flex gap-1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.02 }}
                      >
                        {row.values.map((value, j) => {
                          const maxVal = 10;
                          const normalizedValue = (value + maxVal) / (2 * maxVal);
                          const hue = 220 - normalizedValue * 220;
                          
                          return (
                            <div
                              key={j}
                              className="flex-1 h-8 rounded"
                              style={{
                                backgroundColor: `hsl(${hue}, 70%, ${70 - normalizedValue * 40}%)`
                              }}
                              title={`PC${j + 1}: ${value.toFixed(2)}`}
                            />
                          );
                        })}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 text-xs text-slate-600 text-center">
                  蓝色≈0，红色接近±8
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 视图2: 统计量对比 */}
        {selectedView === 'stats' && (
          <motion.div
            key="stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-6 border-2 border-green-200">
              <div className="font-bold text-green-900 mb-2">💡 公式13-16: 转换数据的统计量</div>
              <div className="text-sm text-green-800">
                • <strong>质心μ_Z</strong> = [5.502, 5.326, -0.631, 0.033] (公式13)
                <br />
                • <strong>均方差σ_Z</strong> = [2.056, 0.492, 0.279, 0.154] (公式15)
                <br />
                • <strong>方差σ²_Z</strong> = [4.228, 0.242, 0.078, 0.023] = 特征值Λ (公式16)
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* 原始数据统计量 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="font-semibold text-slate-700">原始数据 X 统计量</span>
                </div>

                <div className="space-y-3">
                  {originalStats.mean.map((mean, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="font-semibold text-slate-800">x{idx + 1}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-slate-600">均值 μ</div>
                          <div className="text-lg font-bold text-blue-600">
                            {mean.toFixed(3)}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-600">标准差 σ</div>
                          <div className="text-lg font-bold text-blue-600">
                            {originalStats.std[idx].toFixed(3)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 转换数据统计量 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="font-semibold text-slate-700">转换数据 Z 统计量</span>
                </div>

                <div className="space-y-3">
                  {transformedStats.mean.map((mean, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: pcColors[idx] }}
                        />
                        <span className="font-semibold text-slate-800">PC{idx + 1}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <div className="text-slate-600 text-xs">均值</div>
                          <div className="text-base font-bold" style={{ color: pcColors[idx] }}>
                            {mean.toFixed(3)}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-600 text-xs">标准差</div>
                          <div className="text-base font-bold" style={{ color: pcColors[idx] }}>
                            {transformedStats.std[idx].toFixed(3)}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-600 text-xs">方差</div>
                          <div className="text-base font-bold" style={{ color: pcColors[idx] }}>
                            {transformedStats.variance[idx].toFixed(3)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
              <div className="text-amber-900 font-semibold mb-2">🔑 关键发现</div>
              <div className="text-sm text-amber-800">
                • PC1的方差最大（4.228），是主要的信息载体
                <br />
                • PC4的方差最小（0.023），可以考虑舍弃
                <br />
                • 方差递减：PC1 &gt; PC2 &gt; PC3 &gt; PC4
              </div>
            </div>
          </motion.div>
        )}

        {/* 视图3: KDE分布 */}
        {selectedView === 'kde' && (
          <motion.div
            key="kde"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6 border-2 border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-purple-900 mb-1">
                    图{showCentered ? '20' : '19'}: 转换数据Z的KDE分布
                  </div>
                  <div className="text-sm text-purple-700">
                    {showCentered ? '中心化后（sklearn默认）' : '原始投影结果'}
                  </div>
                </div>
                <button
                  onClick={() => setShowCentered(!showCentered)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    showCentered
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-purple-700 border-2 border-purple-300'
                  }`}
                >
                  {showCentered ? '✓ 中心化' : '中心化'}
                </button>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <svg width="100%" height="400" viewBox="0 0 800 400">
                {/* 坐标轴 */}
                <line x1="80" y1="350" x2="750" y2="350" stroke="#475569" strokeWidth="2" />
                <line x1="80" y1="50" x2="80" y2="350" stroke="#475569" strokeWidth="2" />

                {/* X轴标签 */}
                <text x="415" y="385" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                  主成分值
                </text>
                <text x="50" y="200" textAnchor="middle" className="text-sm font-semibold fill-slate-700" transform="rotate(-90 50 200)">
                  概率密度 PDF
                </text>

                {/* KDE曲线 */}
                {transformedStats.mean.map((mean, idx) => {
                  const std = transformedStats.std[idx];
                  const actualMean = showCentered ? 0 : mean;
                  const points: Array<{ x: number; y: number }> = [];
                  
                  for (let x = actualMean - 3 * std; x <= actualMean + 3 * std; x += std / 10) {
                    const y = (1 / (std * Math.sqrt(2 * Math.PI))) * 
                              Math.exp(-0.5 * Math.pow((x - actualMean) / std, 2));
                    points.push({ x, y });
                  }

                  const xScale = showCentered ? 50 : 40;
                  const yScale = 2000;
                  const xOffset = showCentered ? 415 : 80;

                  const path = points.map((point, i) => {
                    const x = xOffset + point.x * xScale;
                    const y = 350 - point.y * yScale;
                    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                  }).join(' ');

                  return (
                    <g key={idx}>
                      <motion.path
                        d={path}
                        fill={pcColors[idx]}
                        fillOpacity="0.3"
                        stroke={pcColors[idx]}
                        strokeWidth="3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.2 }}
                      />
                      {/* 标注 */}
                      <text
                        x={xOffset + actualMean * xScale}
                        y={30 + idx * 20}
                        className="text-xs font-semibold"
                        style={{ fill: pcColors[idx] }}
                      >
                        PC{idx + 1}: μ={actualMean.toFixed(2)}, σ={std.toFixed(3)}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {showCentered && (
                <div className="mt-4 bg-purple-50 rounded-lg p-4">
                  <div className="text-sm text-purple-900">
                    <strong>⚠️ 注意：</strong>sklearn的PCA会自动中心化数据，
                    使得转换后数据的均值为0。图20显示的就是这种情况。
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* 视图4: 协方差和相关性矩阵 */}
        {selectedView === 'matrices' && (
          <motion.div
            key="matrices"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 mb-6 border-2 border-amber-200">
              <div className="font-bold text-amber-900 mb-2">图21: 转换数据Z的协方差和相关性矩阵</div>
              <div className="text-sm text-amber-800">
                协方差矩阵是<strong>对角矩阵</strong>，非对角线元素为0，说明主成分之间<strong>线性无关</strong>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* 协方差矩阵 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="font-semibold text-slate-700">协方差矩阵（对角矩阵）</span>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <div className="grid grid-cols-4 gap-2">
                    {Array.from({ length: 16 }, (_, idx) => {
                      const i = Math.floor(idx / 4);
                      const j = idx % 4;
                      const isDiagonal = i === j;
                      const value = isDiagonal ? transformedStats.variance[i] : 0;
                      
                      return (
                        <motion.div
                          key={idx}
                          className={`aspect-square rounded flex items-center justify-center text-xs font-bold ${
                            isDiagonal ? 'text-white' : 'bg-slate-100 text-slate-400'
                          }`}
                          style={{
                            backgroundColor: isDiagonal ? pcColors[i] : undefined
                          }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.02 }}
                          whileHover={isDiagonal ? { scale: 1.2 } : {}}
                        >
                          {isDiagonal ? value.toFixed(3) : '0'}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 text-sm text-slate-600">
                  对角线：PC1(4.228) &gt; PC2(0.242) &gt; PC3(0.078) &gt; PC4(0.023)
                </div>
              </div>

              {/* 相关性矩阵 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="font-semibold text-slate-700">相关性系数矩阵（单位矩阵）</span>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <div className="grid grid-cols-4 gap-2">
                    {Array.from({ length: 16 }, (_, idx) => {
                      const i = Math.floor(idx / 4);
                      const j = idx % 4;
                      const isDiagonal = i === j;
                      
                      return (
                        <motion.div
                          key={idx}
                          className={`aspect-square rounded flex items-center justify-center text-xs font-bold ${
                            isDiagonal ? 'bg-red-500 text-white' : 'bg-blue-900 text-white'
                          }`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.02 }}
                          whileHover={{ scale: 1.2 }}
                        >
                          {isDiagonal ? '1' : '0'}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 text-sm text-slate-600">
                  完美的单位矩阵I，说明主成分之间<strong>完全正交</strong>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-green-50 rounded-lg p-4 border-2 border-green-200">
              <div className="text-green-900 font-semibold mb-2">✅ PCA的核心成就</div>
              <div className="text-sm text-green-800">
                • 原始数据X的特征之间相关（协方差矩阵非对角）
                <br />
                • 转换数据Z的主成分之间<strong>线性无关</strong>（协方差矩阵对角）
                <br />
                • 这就是PCA的"去相关"效果！
              </div>
            </div>
          </motion.div>
        )}

        {/* 视图5: Pairplot */}
        {selectedView === 'pairplot' && (
          <motion.div
            key="pairplot"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 mb-6 border-2 border-pink-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-pink-900 mb-1">
                    图{showClassification ? '23' : '22'}: 转换数据Z成对特征分析
                  </div>
                  <div className="text-sm text-pink-700">
                    {showClassification ? '按鸢尾花类别着色' : '不分类展示'}
                  </div>
                </div>
                <button
                  onClick={() => setShowClassification(!showClassification)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    showClassification
                      ? 'bg-pink-600 text-white'
                      : 'bg-white text-pink-700 border-2 border-pink-300'
                  }`}
                >
                  {showClassification ? '✓ 显示分类' : '显示分类'}
                </button>
              </div>
            </div>

            {/* PC选择器 */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 rounded-lg p-4">
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  X轴主成分：
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 1, 2, 3].map(pc => (
                    <button
                      key={pc}
                      onClick={() => setPairplotPCs({ ...pairplotPCs, x: pc })}
                      className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                        pairplotPCs.x === pc
                          ? 'text-white shadow-lg'
                          : 'bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                      style={{
                        backgroundColor: pairplotPCs.x === pc ? pcColors[pc] : undefined
                      }}
                    >
                      PC{pc + 1}
                    </button>
                  ))}
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  Y轴主成分：
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 1, 2, 3].map(pc => (
                    <button
                      key={pc}
                      onClick={() => setPairplotPCs({ ...pairplotPCs, y: pc })}
                      className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                        pairplotPCs.y === pc
                          ? 'text-white shadow-lg'
                          : 'bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                      style={{
                        backgroundColor: pairplotPCs.y === pc ? pcColors[pc] : undefined
                      }}
                    >
                      PC{pc + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 散点图 */}
            <div className="bg-white rounded-lg p-6">
              <AnimatePresence mode="wait">
                <motion.svg
                  key={`${pairplotPCs.x}-${pairplotPCs.y}-${showClassification}`}
                  width="100%"
                  height="500"
                  viewBox="0 0 600 500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* 坐标轴 */}
                  <line x1="80" y1="420" x2="550" y2="420" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="80" x2="80" y2="420" stroke="#475569" strokeWidth="2" />

                  {/* 轴标签 */}
                  <text x="315" y="460" textAnchor="middle" className="text-base font-semibold fill-slate-700">
                    PC{pairplotPCs.x + 1}
                  </text>
                  <text x="40" y="250" textAnchor="middle" className="text-base font-semibold fill-slate-700" transform="rotate(-90 40 250)">
                    PC{pairplotPCs.y + 1}
                  </text>

                  {/* 散点 */}
                  {pairplotData.map((point, i) => {
                    const xScale = 40;
                    const yScale = 40;
                    const cx = 315 + point.x * xScale;
                    const cy = 250 - point.y * yScale;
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
                        transition={{ delay: i * 0.003 }}
                        whileHover={{ r: 8, opacity: 1 }}
                      >
                        <title>
                          {showClassification ? `${point.class}: ` : ''}
                          PC{pairplotPCs.x + 1}={point.x.toFixed(2)}, PC{pairplotPCs.y + 1}={point.y.toFixed(2)}
                        </title>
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

            <div className="mt-6 bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
              <div className="text-purple-900 font-semibold mb-2">🔍 观察发现</div>
              <div className="text-sm text-purple-800">
                • PC1-PC2平面上三个类别已有明显分离
                <br />
                • Setosa（红色）与其他两类完全分离
                <br />
                • PC3和PC4的方差很小，对分类贡献不大
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
        <div className="text-blue-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-blue-800">
          <div>• 切换5个视图探索投影结果的不同方面</div>
          <div>• 在KDE和Pairplot中切换中心化/分类显示</div>
          <div>• 播放投影动画观察X→Z的变换过程</div>
        </div>
      </div>
    </div>
  );
};

export default PCAProjectionExplorer;
