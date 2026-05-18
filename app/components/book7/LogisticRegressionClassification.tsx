'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LogisticRegressionClassification() {
  const [viewMode, setViewMode] = useState<'univariate' | 'bivariate'>('univariate');
  const [showProbability, setShowProbability] = useState(true);
  const [rotation3D, setRotation3D] = useState({ x: -15, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // 鸢尾花数据（简化版）
  const irisData = useMemo(() => {
    // 单特征：花萼长度
    const setosa = Array.from({ length: 30 }, (_, i) => ({
      x1: 4.5 + Math.random() * 1.0,
      x2: 2.8 + Math.random() * 0.8,
      y: 0,
      label: 'Setosa'
    }));
    
    const versicolor = Array.from({ length: 30 }, (_, i) => ({
      x1: 5.5 + Math.random() * 1.0,
      x2: 2.8 + Math.random() * 0.6,
      y: 1,
      label: 'Versicolor'
    }));
    
    const virginica = Array.from({ length: 30 }, (_, i) => ({
      x1: 6.5 + Math.random() * 1.0,
      x2: 3.2 + Math.random() * 0.8,
      y: 2,
      label: 'Virginica'
    }));
    
    return [...setosa, ...versicolor, ...virginica];
  }, []);

  // 逻辑回归概率曲线（简化）
  const probabilityCurves = useMemo(() => {
    const curves: { [key: number]: { x: number; p: number }[] } = { 0: [], 1: [], 2: [] };
    
    for (let i = 0; i <= 100; i++) {
      const x = 4 + (i / 100) * 4;
      
      // 简化的softmax概率
      const z0 = -10 * (x - 5);
      const z1 = -10 * Math.abs(x - 6);
      const z2 = 10 * (x - 6.5);
      
      const expZ = [Math.exp(z0), Math.exp(z1), Math.exp(z2)];
      const sumExp = expZ.reduce((a, b) => a + b, 0);
      
      curves[0].push({ x, p: expZ[0] / sumExp });
      curves[1].push({ x, p: expZ[1] / sumExp });
      curves[2].push({ x, p: expZ[2] / sumExp });
    }
    
    return curves;
  }, []);

  // SVG参数
  const width = 600;
  const height = 400;
  const padding = { top: 30, right: 30, bottom: 50, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xScale = (x: number) => ((x - 4) / 4) * chartWidth;
  const yScale = (y: number) => chartHeight - (y * chartHeight);

  const colors = ['#3b82f6', '#10b981', '#f59e0b'];
  const labels = ['Setosa (y=0)', 'Versicolor (y=1)', 'Virginica (y=2)'];

  // 鼠标拖拽处理
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    
    setRotation3D(prev => ({
      x: Math.max(-60, Math.min(0, prev.x + deltaY * 0.3)),
      y: (prev.y + deltaX * 0.3) % 360
    }));
    
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-6">
      {/* 视图切换 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-2 gap-3">
          {[
            { mode: 'univariate' as const, label: '单特征分类', desc: '花萼长度', icon: '📊' },
            { mode: 'bivariate' as const, label: '双特征分类', desc: '花萼长度+宽度', icon: '🗺️' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-4 rounded-lg border-2 transition-all ${
                viewMode === item.mode
                  ? 'bg-blue-100 border-blue-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className={`font-semibold mb-1 ${viewMode === item.mode ? 'text-blue-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-600">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'univariate' && (
          <motion.div
            key="univariate"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* 图31：原始数据分布 */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300">
              <h4 className="text-xl font-bold text-blue-900 mb-4">图31. 鸢尾花花萼长度数据和真实三分类</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
                <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                  {/* 背景区域 */}
                  <rect x={padding.left} y={padding.top + yScale(0.3)} width={chartWidth * 0.25} height={chartHeight * 0.7} fill="#dbeafe" opacity="0.5" />
                  <rect x={padding.left + chartWidth * 0.3} y={padding.top + yScale(1.3)} width={chartWidth * 0.3} height={chartHeight * 0.7} fill="#d1fae5" opacity="0.5" />
                  <rect x={padding.left + chartWidth * 0.65} y={padding.top + yScale(2.3)} width={chartWidth * 0.35} height={chartHeight * 0.7} fill="#fef3c7" opacity="0.5" />

                  {/* 坐标轴 */}
                  <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />
                  <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />

                  {/* 类别水平线 */}
                  {[0, 1, 2].map(cls => (
                    <line
                      key={cls}
                      x1={padding.left}
                      y1={padding.top + yScale(cls / 2)}
                      x2={padding.left + chartWidth}
                      y2={padding.top + yScale(cls / 2)}
                      stroke={colors[cls]}
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                  ))}

                  {/* 数据点 */}
                  {irisData.map((d, i) => (
                    <motion.circle
                      key={i}
                      cx={padding.left + xScale(d.x1)}
                      cy={padding.top + yScale(d.y / 2)}
                      r="5"
                      fill={colors[d.y]}
                      opacity="0.7"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.01, type: 'spring' }}
                    />
                  ))}

                  {/* 标签 */}
                  <text x={padding.left + chartWidth + 10} y={padding.top + yScale(0)} fontSize="11" fill={colors[0]}>{labels[0]}</text>
                  <text x={padding.left + chartWidth + 10} y={padding.top + yScale(0.5)} fontSize="11" fill={colors[1]}>{labels[1]}</text>
                  <text x={padding.left + chartWidth + 10} y={padding.top + yScale(1)} fontSize="11" fill={colors[2]}>{labels[2]}</text>

                  {/* 轴标签 */}
                  <text x={padding.left + chartWidth / 2} y={height - 10} fontSize="13" fill="#475569" textAnchor="middle">Sepal length, x₁</text>
                  <text x={20} y={padding.top + chartHeight / 2} fontSize="13" fill="#475569" transform={`rotate(-90, 20, ${padding.top + chartHeight / 2})`} textAnchor="middle">Real y</text>
                </svg>
              </div>
            </div>

            {/* 图32：概率密度估计 */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
              <h4 className="text-xl font-bold text-purple-900 mb-4">图32. 花萼长度数据分类概率密度估计</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <svg width={width} height={350} viewBox={`0 0 ${width} 350`}>
                  <line x1={padding.left} y1={320} x2={padding.left + chartWidth} y2={320} stroke="#475569" strokeWidth="2" />
                  <line x1={padding.left} y1={20} x2={padding.left} y2={320} stroke="#475569" strokeWidth="2" />

                  {/* 密度曲线 */}
                  {[0, 1, 2].map(cls => {
                    const densityCurve: { x: number; y: number }[] = [];
                    const mean = 4.8 + cls * 0.9;
                    const std = 0.4;
                    
                    for (let i = 0; i <= 100; i++) {
                      const x = 4 + (i / 100) * 4;
                      const density = Math.exp(-0.5 * Math.pow((x - mean) / std, 2)) / (std * Math.sqrt(2 * Math.PI));
                      densityCurve.push({ x, y: density });
                    }

                    const pathD = densityCurve.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${padding.left + xScale(p.x)},${320 - p.y * 800}`
                    ).join(' ');

                    return (
                      <g key={cls}>
                        <motion.path
                          d={`${pathD} L ${padding.left + chartWidth},320 L ${padding.left},320 Z`}
                          fill={colors[cls]}
                          opacity="0.3"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1, delay: cls * 0.2 }}
                        />
                        <motion.path
                          d={pathD}
                          fill="none"
                          stroke={colors[cls]}
                          strokeWidth="3"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1, delay: cls * 0.2 }}
                        />
                      </g>
                    );
                  })}

                  <text x={padding.left + chartWidth / 2} y={345} fontSize="13" fill="#475569" textAnchor="middle">Sepal length, x₁</text>
                  <text x={20} y={170} fontSize="13" fill="#475569" transform={`rotate(-90, 20, 170)`} textAnchor="middle">Probability density</text>
                </svg>

                <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="text-sm text-purple-900">
                    三个类别的数据分布有重叠，可以通过概率密度估计比较合适的分类区间
                  </div>
                </div>
              </div>
            </div>

            {/* 图33：逻辑回归概率 */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
              <h4 className="text-xl font-bold text-green-900 mb-4">图33. 逻辑回归估算得到的分类概率</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-green-200">
                <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                  <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />
                  <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />

                  {/* 概率曲线 */}
                  {[0, 1, 2].map(cls => (
                    <motion.polyline
                      key={cls}
                      points={probabilityCurves[cls].map(p => 
                        `${padding.left + xScale(p.x)},${padding.top + yScale(p.p)}`
                      ).join(' ')}
                      fill="none"
                      stroke={colors[cls]}
                      strokeWidth="3"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, delay: cls * 0.3 }}
                    />
                  ))}

                  {/* 决策边界 */}
                  {[5.3, 6.2].map((x, i) => (
                    <line
                      key={i}
                      x1={padding.left + xScale(x)}
                      y1={padding.top}
                      x2={padding.left + xScale(x)}
                      y2={padding.top + chartHeight}
                      stroke="#1e293b"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                  ))}

                  <text x={padding.left + chartWidth / 2} y={height - 10} fontSize="13" fill="#475569" textAnchor="middle">Sepal length, x₁</text>
                  <text x={20} y={padding.top + chartHeight / 2} fontSize="13" fill="#475569" transform={`rotate(-90, 20, ${padding.top + chartHeight / 2})`} textAnchor="middle">Probability</text>
                </svg>

                <div className="mt-4 bg-green-50 rounded-lg p-3 border border-green-200">
                  <div className="text-sm text-green-900">
                    逻辑回归输出3条S型概率曲线，黑色虚线为决策边界（概率交叉点）
                  </div>
                </div>
              </div>
            </div>

            {/* 图34：分类预测结果 */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-300">
              <h4 className="text-xl font-bold text-amber-900 mb-4">图34. 鸢尾花分类预测结果</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-amber-200">
                <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                  <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />
                  <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />

                  {/* 阶梯状预测 */}
                  <path
                    d={`M ${padding.left} ${padding.top + yScale(0)}
                        L ${padding.left + xScale(5.3)} ${padding.top + yScale(0)}
                        L ${padding.left + xScale(5.3)} ${padding.top + yScale(0.5)}
                        L ${padding.left + xScale(6.2)} ${padding.top + yScale(0.5)}
                        L ${padding.left + xScale(6.2)} ${padding.top + yScale(1)}
                        L ${padding.left + chartWidth} ${padding.top + yScale(1)}`}
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="4"
                  />

                  {/* 数据点 */}
                  {irisData.map((d, i) => (
                    <circle
                      key={i}
                      cx={padding.left + xScale(d.x1)}
                      cy={padding.top + yScale(d.y / 2)}
                      r="4"
                      fill={colors[d.y]}
                      opacity="0.6"
                    />
                  ))}

                  <text x={padding.left + chartWidth / 2} y={height - 10} fontSize="13" fill="#475569" textAnchor="middle">Sepal length, x₁</text>
                  <text x={20} y={padding.top + chartHeight / 2} fontSize="13" fill="#475569" transform={`rotate(-90, 20, ${padding.top + chartHeight / 2})`} textAnchor="middle">Predicted ŷ</text>
                </svg>

                <div className="mt-4 bg-amber-50 rounded-lg p-3 border border-amber-200">
                  <div className="text-sm text-amber-900">
                    根据概率最大值进行分类决策，形成阶梯状分类预测结果
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'bivariate' && (
          <motion.div
            key="bivariate"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* 图35：双特征散点图 */}
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-300">
              <h4 className="text-xl font-bold text-teal-900 mb-4">图35. 鸢尾花双特征数据和分类边际分布</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-teal-200">
                <svg width={600} height={600} viewBox="0 0 600 600">
                  {/* 主散点图 */}
                  <g>
                    <rect x="100" y="100" width="400" height="400" fill="white" stroke="#cbd5e1" strokeWidth="1" />
                    
                    {irisData.map((d, i) => (
                      <motion.circle
                        key={i}
                        cx={100 + ((d.x1 - 4) / 4) * 400}
                        cy={500 - ((d.x2 - 2) / 2) * 400}
                        r="5"
                        fill={colors[d.y]}
                        opacity="0.7"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.01 }}
                      />
                    ))}

                    <text x="300" y="550" fontSize="13" fill="#475569" textAnchor="middle">Sepal length, x₁ (cm)</text>
                    <text x="50" y="300" fontSize="13" fill="#475569" transform="rotate(-90, 50, 300)" textAnchor="middle">Sepal width, x₂ (cm)</text>
                  </g>

                  {/* 顶部边际分布 */}
                  <g>
                    {[0, 1, 2].map(cls => {
                      const data = irisData.filter(d => d.y === cls);
                      const densityCurve: { x: number; y: number }[] = [];
                      
                      for (let i = 0; i <= 50; i++) {
                        const x = 4 + (i / 50) * 4;
                        const density = data.filter(d => Math.abs(d.x1 - x) < 0.2).length;
                        densityCurve.push({ x, y: density });
                      }

                      const pathD = densityCurve.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${100 + ((p.x - 4) / 4) * 400},${100 - p.y * 3}`
                      ).join(' ');

                      return (
                        <path
                          key={cls}
                          d={`${pathD} L ${100 + 400},100 L 100,100 Z`}
                          fill={colors[cls]}
                          opacity="0.4"
                        />
                      );
                    })}
                  </g>

                  {/* 右侧边际分布 */}
                  <g>
                    {[0, 1, 2].map(cls => {
                      const data = irisData.filter(d => d.y === cls);
                      const densityCurve: { x: number; y: number }[] = [];
                      
                      for (let i = 0; i <= 50; i++) {
                        const y = 2 + (i / 50) * 2;
                        const density = data.filter(d => Math.abs(d.x2 - y) < 0.1).length;
                        densityCurve.push({ x: density, y });
                      }

                      const pathD = densityCurve.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${500 + p.x * 3},${500 - ((p.y - 2) / 2) * 400}`
                      ).join(' ');

                      return (
                        <path
                          key={cls}
                          d={`${pathD} L 500,500 L 500,100 Z`}
                          fill={colors[cls]}
                          opacity="0.4"
                        />
                      );
                    })}
                  </g>
                </svg>

                <div className="mt-4 bg-teal-50 rounded-lg p-3 border border-teal-200">
                  <div className="text-sm text-teal-900">
                    双特征散点图显示3个类别的空间分布，顶部和右侧显示各特征的边际密度分布
                  </div>
                </div>
              </div>
            </div>

            {/* 图36-38：分类概率曲面 */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-indigo-900">图36-38. 双特征分类预测曲面</h4>
                <button
                  onClick={() => setRotation3D({ x: -15, y: 0 })}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
                >
                  <span>🔄</span>
                  <span>重置视角</span>
                </button>
              </div>

              <div className="mb-4 bg-white rounded-lg p-3 border border-indigo-200">
                <div className="flex items-center gap-2 text-sm text-indigo-900">
                  <span className="text-lg">💡</span>
                  <div>
                    <strong>交互提示：</strong>在3D曲面上<strong>按住鼠标左键拖动</strong>可以旋转视角，
                    查看不同角度的概率分布。上下拖动调整俯仰角（-60° ~ 0°），左右拖动调整方位角（0° ~ 360°）。
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                {[0, 1, 2].map(cls => (
                  <motion.div
                    key={cls}
                    className="bg-white rounded-xl p-6 border-2 border-indigo-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: cls * 0.3 }}
                  >
                    <div className="text-lg font-bold text-indigo-900 mb-4 text-center">
                      图{36 + cls}. {labels[cls]}
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      {/* 左侧：等高线图 */}
                      <div>
                        <div className="text-xs font-semibold text-indigo-700 mb-2 text-center">等高线图（Contour）</div>
                        <svg width="280" height="280" viewBox="0 0 280 280">
                          <defs>
                            <linearGradient id={`heatmap-${cls}`} x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#1e3a8a" />
                              <stop offset="25%" stopColor="#3b82f6" />
                              <stop offset="50%" stopColor="#fbbf24" />
                              <stop offset="75%" stopColor="#f97316" />
                              <stop offset="100%" stopColor="#991b1b" />
                            </linearGradient>
                          </defs>
                          
                          {/* 热力图背景 */}
                          <rect x="20" y="20" width="240" height="240" fill={`url(#heatmap-${cls})`} opacity="0.8" />
                          
                          {/* 等高线 */}
                          {[0.2, 0.4, 0.6, 0.8].map((level, i) => {
                            const cx = cls === 0 ? 80 : cls === 1 ? 140 : 200;
                            const cy = cls === 0 ? 200 : cls === 1 ? 140 : 80;
                            const radius = (1 - level) * 80;
                            
                            return (
                              <circle
                                key={i}
                                cx={cx}
                                cy={cy}
                                r={radius}
                                fill="none"
                                stroke="white"
                                strokeWidth="2"
                                opacity="0.6"
                              />
                            );
                          })}
                          
                          {/* 坐标轴 */}
                          <line x1="20" y1="260" x2="260" y2="260" stroke="#1e293b" strokeWidth="2" />
                          <line x1="20" y1="20" x2="20" y2="260" stroke="#1e293b" strokeWidth="2" />
                          
                          {/* 轴标签 */}
                          <text x="140" y="275" fontSize="11" fill="#475569" textAnchor="middle">Sepal length, x₁</text>
                          <text x="10" y="140" fontSize="11" fill="#475569" transform="rotate(-90, 10, 140)" textAnchor="middle">Sepal width, x₂</text>
                          
                          {/* 色标 */}
                          <rect x="265" y="20" width="10" height="240" fill={`url(#heatmap-${cls})`} />
                          <text x="278" y="25" fontSize="10" fill="#475569">1.0</text>
                          <text x="278" y="140" fontSize="10" fill="#475569">0.5</text>
                          <text x="278" y="265" fontSize="10" fill="#475569">0.0</text>
                        </svg>
                      </div>
                      
                      {/* 右侧：3D曲面 */}
                      <div>
                        <div className="text-xs font-semibold text-indigo-700 mb-2 text-center">
                          3D曲面（可拖拽旋转 🖱️）
                        </div>
                        <svg 
                          width="280" 
                          height="280" 
                          viewBox="0 0 280 280"
                          onMouseDown={handleMouseDown}
                          onMouseMove={handleMouseMove}
                          onMouseUp={handleMouseUp}
                          onMouseLeave={handleMouseUp}
                          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                          className="select-none"
                        >
                          <defs>
                            <linearGradient id={`surface-gradient-${cls}`} x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#ef4444" />
                              <stop offset="50%" stopColor={colors[cls]} />
                              <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                          </defs>
                          
                          {/* 3D网格曲面（透视投影） */}
                          <g transform={`translate(140, 220) scale(1, -1) rotate(${rotation3D.x}, 0, 0)`}>
                            {/* 绘制网格曲面 */}
                            {Array.from({ length: 15 }, (_, i) => {
                              const paths: string[] = [];
                              
                              for (let j = 0; j < 15; j++) {
                                const x1 = (i - 7) * 15;
                                const z1 = (j - 7) * 15;
                                const x2 = (i - 7) * 15;
                                const z2 = (j - 6) * 15;
                                
                                // 计算高度（简化的概率函数）
                                const dist1 = Math.sqrt(x1 * x1 + z1 * z1);
                                const dist2 = Math.sqrt(x2 * x2 + z2 * z2);
                                
                                let h1 = 0, h2 = 0;
                                if (cls === 0) {
                                  h1 = Math.max(0, 80 - dist1);
                                  h2 = Math.max(0, 80 - dist2);
                                } else if (cls === 1) {
                                  h1 = Math.max(0, 60 - Math.abs(dist1 - 40));
                                  h2 = Math.max(0, 60 - Math.abs(dist2 - 40));
                                } else {
                                  h1 = Math.max(0, dist1 - 20);
                                  h2 = Math.max(0, dist2 - 20);
                                }
                                
                                // 3D旋转和透视投影
                                const cosX = Math.cos(rotation3D.x * Math.PI / 180);
                                const sinX = Math.sin(rotation3D.x * Math.PI / 180);
                                const cosY = Math.cos(rotation3D.y * Math.PI / 180);
                                const sinY = Math.sin(rotation3D.y * Math.PI / 180);
                                
                                // 旋转 + 投影
                                const rotY1 = z1 * cosX - h1 * sinX;
                                const rotH1 = z1 * sinX + h1 * cosX;
                                const rotX1 = x1 * cosY - rotY1 * sinY;
                                const rotZ1 = x1 * sinY + rotY1 * cosY;
                                
                                const rotY2 = z2 * cosX - h2 * sinX;
                                const rotH2 = z2 * sinX + h2 * cosX;
                                const rotX2 = x2 * cosY - rotY2 * sinY;
                                const rotZ2 = x2 * sinY + rotY2 * cosY;
                                
                                const projX1 = rotX1;
                                const projY1 = rotH1 - rotZ1 * 0.3;
                                const projX2 = rotX2;
                                const projY2 = rotH2 - rotZ2 * 0.3;
                                
                                paths.push(`M ${projX1},${projY1} L ${projX2},${projY2}`);
                              }
                              
                              return (
                                <g key={`row-${i}`}>
                                  {paths.map((path, idx) => (
                                    <path
                                      key={idx}
                                      d={path}
                                      stroke={colors[cls]}
                                      strokeWidth="0.8"
                                      fill="none"
                                      opacity="0.4"
                                    />
                                  ))}
                                </g>
                              );
                            })}
                            
                            {/* 纵向网格 */}
                            {Array.from({ length: 15 }, (_, j) => {
                              const paths: string[] = [];
                              
                              for (let i = 0; i < 15; i++) {
                                const x1 = (i - 7) * 15;
                                const z1 = (j - 7) * 15;
                                const x2 = (i - 6) * 15;
                                const z2 = (j - 7) * 15;
                                
                                const dist1 = Math.sqrt(x1 * x1 + z1 * z1);
                                const dist2 = Math.sqrt(x2 * x2 + z2 * z2);
                                
                                let h1 = 0, h2 = 0;
                                if (cls === 0) {
                                  h1 = Math.max(0, 80 - dist1);
                                  h2 = Math.max(0, 80 - dist2);
                                } else if (cls === 1) {
                                  h1 = Math.max(0, 60 - Math.abs(dist1 - 40));
                                  h2 = Math.max(0, 60 - Math.abs(dist2 - 40));
                                } else {
                                  h1 = Math.max(0, dist1 - 20);
                                  h2 = Math.max(0, dist2 - 20);
                                }
                                
                                // 3D旋转和透视投影（与横向网格相同）
                                const cosX = Math.cos(rotation3D.x * Math.PI / 180);
                                const sinX = Math.sin(rotation3D.x * Math.PI / 180);
                                const cosY = Math.cos(rotation3D.y * Math.PI / 180);
                                const sinY = Math.sin(rotation3D.y * Math.PI / 180);
                                
                                const rotY1 = z1 * cosX - h1 * sinX;
                                const rotH1 = z1 * sinX + h1 * cosX;
                                const rotX1 = x1 * cosY - rotY1 * sinY;
                                const rotZ1 = x1 * sinY + rotY1 * cosY;
                                
                                const rotY2 = z2 * cosX - h2 * sinX;
                                const rotH2 = z2 * sinX + h2 * cosX;
                                const rotX2 = x2 * cosY - rotY2 * sinY;
                                const rotZ2 = x2 * sinY + rotY2 * cosY;
                                
                                const projX1 = rotX1;
                                const projY1 = rotH1 - rotZ1 * 0.3;
                                const projX2 = rotX2;
                                const projY2 = rotH2 - rotZ2 * 0.3;
                                
                                paths.push(`M ${projX1},${projY1} L ${projX2},${projY2}`);
                              }
                              
                              return (
                                <g key={`col-${j}`}>
                                  {paths.map((path, idx) => (
                                    <path
                                      key={idx}
                                      d={path}
                                      stroke={colors[cls]}
                                      strokeWidth="0.8"
                                      fill="none"
                                      opacity="0.4"
                                    />
                                  ))}
                                </g>
                              );
                            })}
                          </g>
                          
                          {/* 坐标轴标签 */}
                          <text x="50" y="270" fontSize="10" fill="#475569">Sepal length, x₁</text>
                          <text x="200" y="270" fontSize="10" fill="#475569">Sepal width, x₂</text>
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 bg-indigo-50 rounded-lg p-3 border border-indigo-200">
                <div className="text-sm text-indigo-900">
                  <strong>左图：</strong>等高线图展示概率在2D平面的分布（颜色从蓝色0.0到红色1.0）。
                  <strong>右图：</strong>3D网格曲面展示概率的空间分布，高度代表概率值。
                  比较3个曲面高度，选择概率最大的类别作为预测结果。
                </div>
              </div>
            </div>

            {/* 图39：决策边界 */}
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border-2 border-rose-300">
              <h4 className="text-xl font-bold text-rose-900 mb-4">图39. 利用逻辑回归得到的分类决策边界</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-rose-200">
                <svg width={600} height={500} viewBox="0 0 600 500">
                  {/* 决策区域背景 */}
                  <path d="M 50 50 L 300 50 L 300 450 L 50 300 Z" fill={colors[0]} opacity="0.1" />
                  <path d="M 300 50 L 550 50 L 400 300 L 300 450 Z" fill={colors[2]} opacity="0.1" />
                  <path d="M 50 300 L 300 450 L 400 300 Z" fill={colors[1]} opacity="0.1" />

                  {/* 决策边界 */}
                  <motion.path
                    d="M 300 50 L 300 450"
                    stroke="#1e293b"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1 }}
                  />
                  <motion.path
                    d="M 50 300 L 400 300"
                    stroke="#1e293b"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />

                  {/* 数据点 */}
                  {irisData.map((d, i) => {
                    const cx = 50 + ((d.x1 - 4) / 4) * 500;
                    const cy = 450 - ((d.x2 - 2) / 2) * 400;
                    
                    return (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r="5"
                        fill={colors[d.y]}
                        opacity="0.7"
                      />
                    );
                  })}

                  {/* 类别标签 */}
                  <text x="150" y="150" fontSize="14" fill={colors[0]} fontWeight="bold">{labels[0]}</text>
                  <text x="400" y="150" fontSize="14" fill={colors[2]} fontWeight="bold">{labels[2]}</text>
                  <text x="200" y="400" fontSize="14" fill={colors[1]} fontWeight="bold">{labels[1]}</text>

                  <text x="300" y="490" fontSize="13" fill="#475569" textAnchor="middle">Sepal length, x₁</text>
                  <text x="20" y="250" fontSize="13" fill="#475569" transform="rotate(-90, 20, 250)" textAnchor="middle">Sepal width, x₂</text>
                </svg>

                <div className="mt-4 bg-rose-50 rounded-lg p-3 border border-rose-200">
                  <div className="text-sm text-rose-900">
                    <strong>决策边界：</strong>将特征空间分成不同类别的平面或曲面。
                    在分类问题中，决策边界指的是将不同类别样本分开的平面或曲面。
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-4 border-2 border-slate-200">
        <p className="text-sm text-slate-900">
          <strong>🎯 核心洞察：</strong>逻辑回归虽然名为"回归"，但常用于<strong>分类问题</strong>。
          通过softmax函数将线性组合转换为概率分布，选择概率最大的类别作为预测结果。
          决策边界是不同类别概率相等的位置，对于多分类问题，可以形成复杂的决策区域。
        </p>
      </div>
    </div>
  );
}
