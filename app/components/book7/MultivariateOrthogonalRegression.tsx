'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MultivariateOrthogonalRegression() {
  const [viewMode, setViewMode] = useState<'matrix' | 'geometry' | 'workflow' | 'comparison'>('matrix');
  const [matrixStep, setMatrixStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // 模拟股票数据
  const stockNames = ['TSLA', 'WMT', 'MCD', 'USB', 'YUM', 'NFLX', 'JPM', 'PEP', 'P', 'GM', 'COST'];
  const olsCoeffs = [0.029, 0.015, 0.169, 0.057, 0.040, 0.111, 0.131, 0.066, 0.016, 0.041, 0.259, 0.210];
  const tlsCoeffs = [0.025, -0.032, 0.170, 0.041, 0.021, 0.107, 0.148, 0.048, 0.016, 0.037, 0.259, 0.220];
  
  // 矩阵运算步骤
  const matrixSteps = [
    {
      title: '步骤1：数据中心化',
      formula: 'X̃ = X - E(X), ỹ = y - E(y)',
      equation: '(48)',
      description: 'D维自变量和因变量全部中心化',
      highlight: 'centralize'
    },
    {
      title: '步骤2：构造增广矩阵',
      formula: '[X̃, ỹ] → n×(D+1)矩阵',
      equation: '(49)',
      description: '将X和y合并为增广数据矩阵',
      highlight: 'augment'
    },
    {
      title: '步骤3：计算协方差矩阵',
      formula: 'Σ_(D+1)×(D+1) = [X̃,ỹ]ᵀ[X̃,ỹ]',
      equation: '(50)',
      description: '(D+1)×(D+1)对称正定矩阵',
      highlight: 'covariance'
    },
    {
      title: '步骤4：特征值分解',
      formula: 'Σ = VΛV⁻¹',
      equation: '(51-52)',
      description: 'λ₁ ≥ λ₂ ≥ ... ≥ λ_(D+1)',
      highlight: 'eigen'
    },
    {
      title: '步骤5：选择最小特征向量',
      formula: 'v_(D+1) 对应 λ_(D+1)',
      equation: '(54)',
      description: 'n平行于v_(D+1)，垂直于超平面',
      highlight: 'select'
    },
    {
      title: '步骤6：提取法向量',
      formula: 'n = [b₁, b₂, ..., b_D, -1]ᵀ',
      equation: '(54)',
      description: '法向量的D+1个分量',
      highlight: 'normal'
    },
    {
      title: '步骤7：求解回归系数',
      formula: 'b_tls = (XᵀX - λ_(D+1)I)⁻¹Xᵀy',
      equation: '(56-57)',
      description: '当λ_(D+1)≠0时，X和y共线性强',
      highlight: 'solve'
    },
    {
      title: '步骤8：计算截距',
      formula: 'b₀ = E(y) - [E(x₁),...,E(x_D)]b',
      equation: '(61)',
      description: '回归超平面通过数据中心',
      highlight: 'intercept'
    }
  ];
  
  // 播放动画
  const playAnimation = () => {
    setIsPlaying(true);
    setMatrixStep(0);
    const interval = setInterval(() => {
      setMatrixStep(prev => {
        if (prev >= matrixSteps.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2500);
  };
  
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">
          17.5 多元正交回归
        </h3>
        <p className="text-indigo-700">
          将正交回归推广到D维自变量矩阵X，构造(D+1)维超平面
        </p>
      </div>
      
      {/* 视图切换 */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { key: 'matrix', label: '矩阵运算', icon: '🔢' },
          { key: 'geometry', label: '几何角度', icon: '📐' },
          { key: 'workflow', label: '运算流程', icon: '🔄' },
          { key: 'comparison', label: 'OLS vs TLS', icon: '📊' }
        ].map(view => (
          <button
            key={view.key}
            onClick={() => setViewMode(view.key as any)}
            className={`p-3 rounded-lg border-2 transition-all ${
              viewMode === view.key
                ? 'bg-indigo-100 border-indigo-400 shadow-lg'
                : 'bg-white border-indigo-200 hover:border-indigo-300'
            }`}
          >
            <div className="text-xl mb-1">{view.icon}</div>
            <div className={`text-xs font-bold ${viewMode === view.key ? 'text-indigo-900' : 'text-gray-700'}`}>
              {view.label}
            </div>
          </button>
        ))}
      </div>
      
      <AnimatePresence mode="wait">
        {/* 视图1: 矩阵运算过程（图14）*/}
        {viewMode === 'matrix' && (
          <motion.div
            key="matrix"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* 控制面板 */}
            <div className="bg-white rounded-xl p-4 border-2 border-indigo-200">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-indigo-900">
                  🎬 矩阵运算流程（8步）
                </div>
                <button
                  onClick={playAnimation}
                  disabled={isPlaying}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    isPlaying
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
                  }`}
                >
                  {isPlaying ? `步骤 ${matrixStep + 1}/8` : '▶ 播放流程'}
                </button>
              </div>
            </div>
            
            {/* 图14：矩阵运算可视化 */}
            <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
              <h4 className="text-lg font-bold text-indigo-800 mb-4">
                图14：协方差矩阵与特征值分解
              </h4>
              
              <div className="flex items-center justify-center gap-6 mb-6">
                {/* [X, y] 矩阵 */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: matrixStep >= 0 ? 1 : 0.5, opacity: matrixStep >= 0 ? 1 : 0.3 }}
                  className="text-center"
                >
                  <div className="text-xs text-indigo-700 font-semibold mb-2">[X̃, ỹ]</div>
                  <div className="grid grid-rows-5 gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex gap-1">
                        {Array.from({ length: 4 }).map((_, j) => (
                          <div
                            key={j}
                            className={`w-8 h-6 rounded ${
                              j < 3 ? 'bg-blue-300' : 'bg-red-300'
                            }`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">n×(D+1)</div>
                </motion.div>
                
                {/* 箭头1 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: matrixStep >= 2 ? 1 : 0.3 }}
                  className="text-center"
                >
                  <div className="text-xs text-green-700 font-semibold mb-1">Compute</div>
                  <div className="text-xs text-green-700 font-semibold mb-1">covariance matrix</div>
                  <div className="text-3xl text-green-600">→</div>
                </motion.div>
                
                {/* Σ 矩阵 */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: matrixStep >= 2 ? 1 : 0.5, opacity: matrixStep >= 2 ? 1 : 0.3 }}
                  className="text-center"
                >
                  <div className="text-xs text-indigo-700 font-semibold mb-2">Σ</div>
                  <div className="grid grid-rows-4 gap-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="flex gap-1">
                        {Array.from({ length: 4 }).map((_, j) => {
                          const intensity = Math.max(0.3, 1 - Math.abs(i - j) * 0.2);
                          return (
                            <div
                              key={j}
                              className="w-9 h-7 rounded flex items-center justify-center"
                              style={{
                                backgroundColor: `rgba(34, 197, 94, ${intensity})`
                              }}
                            >
                              <span className="text-[8px] text-white">■</span>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">(D+1)×(D+1)</div>
                </motion.div>
                
                {/* 箭头2 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: matrixStep >= 3 ? 1 : 0.3 }}
                  className="text-center"
                >
                  <div className="text-xs text-purple-700 font-semibold mb-1">Eigen</div>
                  <div className="text-xs text-purple-700 font-semibold mb-1">decomposition</div>
                  <div className="text-3xl text-purple-600">→</div>
                </motion.div>
                
                {/* V 矩阵 */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: matrixStep >= 3 ? 1 : 0.5, opacity: matrixStep >= 3 ? 1 : 0.3 }}
                  className="text-center"
                >
                  <div className="text-xs text-indigo-700 font-semibold mb-2">V</div>
                  <div className="grid grid-rows-4 gap-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="flex gap-1">
                        {Array.from({ length: 4 }).map((_, j) => (
                          <div
                            key={j}
                            className={`w-9 h-7 rounded ${
                              j === 3 ? 'bg-amber-400' : 'bg-emerald-400'
                            }`}
                            style={{
                              opacity: j === 3 ? 1 : 0.5 - j * 0.1
                            }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">
                    <span className="text-amber-600 font-bold">v_(D+1)</span>
                  </div>
                </motion.div>
              </div>
              
              <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-200">
                <div className="text-sm text-indigo-900">
                  <strong>📌 关键步骤：</strong>
                  增广矩阵[X̃,ỹ]经过协方差运算得到(D+1)×(D+1)矩阵Σ，
                  特征值分解后，最小特征值λ_(D+1)对应的特征向量v_(D+1)即为法向量n的方向。
                </div>
              </div>
            </div>
            
            {/* 推导步骤 */}
            <div className="grid md:grid-cols-2 gap-3">
              {matrixSteps.map((step, idx) => {
                const isActive = idx === matrixStep;
                const isPassed = idx < matrixStep;
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: isPlaying ? (idx <= matrixStep ? 1 : 0.3) : 1,
                      scale: isActive ? 1.03 : 1
                    }}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      isActive
                        ? 'bg-indigo-100 border-indigo-500 shadow-lg'
                        : isPassed
                        ? 'bg-indigo-50 border-indigo-300'
                        : 'bg-white border-slate-200'
                    }`}
                    onClick={() => setMatrixStep(idx)}
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isActive ? 'bg-indigo-600 text-white' :
                        isPassed ? 'bg-indigo-400 text-white' :
                        'bg-slate-300 text-slate-600'
                      }`}>
                        {idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`font-semibold text-sm ${
                          isActive ? 'text-indigo-900' : 'text-slate-700'
                        }`}>
                          {step.title}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-1">
                          公式{step.equation}
                        </div>
                      </div>
                    </div>
                    <div className={`font-mono text-xs mt-2 p-2 rounded break-words ${
                      isActive ? 'bg-white text-indigo-800' : 'bg-slate-50 text-slate-600'
                    }`}>
                      {step.formula}
                    </div>
                    <div className="text-xs text-slate-600 mt-2">
                      {step.description}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
        
        {/* 视图2: 几何角度（图15）*/}
        {viewMode === 'geometry' && (
          <motion.div
            key="geometry"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
              <h4 className="text-lg font-bold text-indigo-800 mb-4">
                图15：几何角度看多元正交回归
              </h4>
              
              {/* 简化的几何示意图 */}
              <svg width="100%" height="400" viewBox="0 0 600 400">
                {/* 上方：D维超平面 */}
                <g>
                  <text x="300" y="30" className="text-sm fill-blue-700 font-bold" textAnchor="middle">
                    D维超平面（由v₁, v₂, ..., v_D张成）
                  </text>
                  
                  {/* 蓝色平面 */}
                  <motion.path
                    d="M 150 80 L 450 80 L 420 180 L 120 180 Z"
                    fill="#93c5fd"
                    opacity="0.4"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 0.2 }}
                  />
                  
                  {/* x1, x2, ..., xD 向量 */}
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i}>
                      <motion.line
                        x1="285"
                        y1="130"
                        x2={285 + (i - 1.5) * 50}
                        y2={90 + i * 15}
                        stroke="#3b82f6"
                        strokeWidth="2"
                        markerEnd="url(#arrow-blue)"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                      />
                      <text
                        x={285 + (i - 1.5) * 50}
                        y={85 + i * 15}
                        className="text-xs fill-blue-600"
                        textAnchor="middle"
                      >
                        x{i === 3 ? '_D' : i + 1}
                      </text>
                    </g>
                  ))}
                  
                  {/* y 向量（红色）*/}
                  <motion.line
                    x1="285"
                    y1="130"
                    x2="285"
                    y2="50"
                    stroke="#ef4444"
                    strokeWidth="3"
                    markerEnd="url(#arrow-red)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.8 }}
                  />
                  <text x="290" y="45" className="text-sm fill-red-600 font-bold">y</text>
                </g>
                
                {/* 中间：正交化箭头 */}
                <g>
                  <motion.path
                    d="M 300 200 L 300 230"
                    stroke="#10b981"
                    strokeWidth="3"
                    markerEnd="url(#arrow-green)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.2 }}
                  />
                  <rect x="260" y="205" width="80" height="20" fill="#ecfdf5" stroke="#10b981" rx="5" />
                  <text x="300" y="218" className="text-xs fill-green-700 font-bold" textAnchor="middle">
                    Orthogonalize
                  </text>
                </g>
                
                {/* 下方：回归超平面 */}
                <g>
                  <text x="300" y="260" className="text-sm fill-emerald-700 font-bold" textAnchor="middle">
                    D维回归超平面H̄（由v₁, ..., v_D, ŷ张成）
                  </text>
                  
                  {/* 绿色平面 */}
                  <motion.path
                    d="M 150 280 L 450 280 L 420 370 L 120 370 Z"
                    fill="#86efac"
                    opacity="0.4"
                    stroke="#10b981"
                    strokeWidth="2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 1.4 }}
                  />
                  
                  {/* v1, v2, ... vD 向量 */}
                  {[0, 1, 2].map((i) => (
                    <motion.line
                      key={i}
                      x1="285"
                      y1="325"
                      x2={285 + (i - 1) * 60}
                      y2={290 + i * 20}
                      stroke="#10b981"
                      strokeWidth="2"
                      markerEnd="url(#arrow-green2)"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 1.6 + i * 0.1 }}
                    />
                  ))}
                  <text x="165" y="285" className="text-xs fill-green-600">v₁</text>
                  <text x="280" y="295" className="text-xs fill-green-600">v₂</text>
                  <text x="360" y="310" className="text-xs fill-green-600">v_D</text>
                  
                  {/* 法向量 n（黄色）*/}
                  <motion.line
                    x1="400"
                    y1="325"
                    x2="400"
                    y2="270"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    markerEnd="url(#arrow-amber)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.9 }}
                  />
                  <text x="405" y="295" className="text-sm fill-amber-600 font-bold">n // v_(D+1)</text>
                  
                  {/* ŷ 向量 */}
                  <motion.line
                    x1="285"
                    y1="325"
                    x2="350"
                    y2="325"
                    stroke="#ec4899"
                    strokeWidth="2"
                    markerEnd="url(#arrow-pink)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 2.1 }}
                  />
                  <text x="355" y="320" className="text-xs fill-pink-600 font-bold">ŷ</text>
                </g>
                
                {/* 箭头定义 */}
                <defs>
                  <marker id="arrow-blue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                  </marker>
                  <marker id="arrow-red" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
                  </marker>
                  <marker id="arrow-green" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                  </marker>
                  <marker id="arrow-green2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                  </marker>
                  <marker id="arrow-amber" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                  </marker>
                  <marker id="arrow-pink" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ec4899" />
                  </marker>
                </defs>
              </svg>
              
              <div className="mt-4 space-y-3">
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-sm text-blue-900">
                    <strong>🔵 原始数据空间：</strong>
                    [x₁, x₂, ..., x_D, y]构成D维超平面，数据点围绕此平面分布
                  </div>
                </div>
                
                <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                  <div className="text-sm text-green-900">
                    <strong>🟢 回归超平面H̄：</strong>
                    经过正交化后，前D个主成分[v₁, ..., v_D]张成回归超平面，
                    预测值ŷ位于此平面上
                  </div>
                </div>
                
                <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                  <div className="text-sm text-amber-900">
                    <strong>🟡 法向量n：</strong>
                    平行于最小特征向量v_(D+1)，垂直于回归超平面，
                    n = [b₁, b₂, ..., b_D, -1]ᵀ
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 视图3: 运算流程（图16）*/}
        {viewMode === 'workflow' && (
          <motion.div
            key="workflow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
              <h4 className="text-lg font-bold text-indigo-800 mb-4">
                图16：多元正交回归运算数据关系
              </h4>
              
              {/* 流程图 */}
              <div className="flex items-center justify-center gap-4">
                {/* y */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-red-200 flex items-center justify-center border-2 border-red-400">
                    <span className="text-lg font-bold text-red-700">y</span>
                  </div>
                </motion.div>
                
                {/* 箭头1：中心化 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col items-center"
                >
                  <div className="px-3 py-1 bg-green-100 border border-green-400 rounded text-xs font-semibold text-green-700">
                    Centralize
                  </div>
                  <div className="text-2xl text-green-600">→</div>
                </motion.div>
                
                {/* [X, y] */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="flex gap-2">
                    {/* X */}
                    <div className="grid grid-cols-3 gap-1">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="w-6 h-6 bg-blue-300 rounded" />
                      ))}
                    </div>
                    {/* y */}
                    <div className="grid grid-cols-1 gap-1">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="w-6 h-6 bg-pink-300 rounded" />
                      ))}
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 font-mono">[X̃, ỹ]</div>
                </motion.div>
                
                {/* 箭头2：正交化 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-col items-center"
                >
                  <div className="px-3 py-1 bg-purple-100 border border-purple-400 rounded text-xs font-semibold text-purple-700">
                    Orthogonalize
                  </div>
                  <div className="text-2xl text-purple-600">→</div>
                </motion.div>
                
                {/* 主成分 */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.0 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className={`w-8 h-20 rounded ${
                          i === 2 ? 'bg-amber-300 border-2 border-amber-500' : 'bg-cyan-200'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-slate-600">
                    <span className="text-cyan-600">v₁ v₂</span>{' '}
                    <span className="text-amber-600 font-bold">v_(D+1)</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Principal components</div>
                </motion.div>
                
                {/* 箭头3：推导 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="flex flex-col items-center"
                >
                  <div className="px-3 py-1 bg-blue-100 border border-blue-400 rounded text-xs font-semibold text-blue-700">
                    Derive
                  </div>
                  <div className="text-2xl text-blue-600">→</div>
                </motion.div>
                
                {/* ŷ */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.4 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-pink-200 flex items-center justify-center border-2 border-pink-400">
                    <span className="text-lg font-bold text-pink-700">ŷ</span>
                  </div>
                  <div className="text-xs text-pink-600 mt-1 font-mono">
                    b₁x₁+...+b_Dx_D
                  </div>
                </motion.div>
              </div>
              
              <div className="mt-6 bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                <div className="text-sm text-indigo-900 space-y-2">
                  <div><strong>📌 数据流向：</strong></div>
                  <div>1. <strong>中心化：</strong>y和[x₁,...,x_D]分别减去均值</div>
                  <div>2. <strong>正交化：</strong>对[X̃,ỹ]进行PCA，得到D+1个正交向量</div>
                  <div>3. <strong>推导：</strong>最后一个主成分v_(D+1)垂直于超平面，提取法向量n</div>
                  <div>4. <strong>回归方程：</strong>ŷ = b₁x₁ + b₂x₂ + ... + b_Dx_D</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 视图4: OLS vs TLS对比（图17）*/}
        {viewMode === 'comparison' && (
          <motion.div
            key="comparison"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
              <h4 className="text-lg font-bold text-indigo-800 mb-4">
                图17：比较多元TLS回归和多元OLS回归系数
              </h4>
              
              {/* 柱状图 */}
              <svg width="100%" height="350" viewBox="0 0 800 350">
                {/* 坐标轴 */}
                <line x1="80" y1="280" x2="750" y2="280" stroke="#94a3b8" strokeWidth="2" />
                <line x1="80" y1="50" x2="80" y2="280" stroke="#94a3b8" strokeWidth="2" />
                
                {/* Y轴标签 */}
                <text x="40" y="55" className="text-xs fill-slate-600">0.25</text>
                <text x="40" y="110" className="text-xs fill-slate-600">0.20</text>
                <text x="40" y="165" className="text-xs fill-slate-600">0.15</text>
                <text x="40" y="220" className="text-xs fill-slate-600">0.10</text>
                <text x="40" y="275" className="text-xs fill-slate-600">0.05</text>
                <text x="50" y="295" className="text-xs fill-slate-600">0.00</text>
                
                <text x="20" y="165" className="text-xs fill-slate-700 font-semibold" transform="rotate(-90 20 165)">
                  Coefficients
                </text>
                
                {/* 图例 */}
                <g transform="translate(650, 60)">
                  <rect x="0" y="0" width="30" height="15" fill="#f97316" />
                  <text x="35" y="12" className="text-xs fill-slate-700">OLS</text>
                  <rect x="0" y="20" width="30" height="15" fill="#3b82f6" />
                  <text x="35" y="32" className="text-xs fill-slate-700">TLS</text>
                </g>
                
                {/* 柱状图 */}
                {stockNames.map((name, idx) => {
                  const x = 100 + idx * 55;
                  const olsHeight = Math.max(5, Math.abs(olsCoeffs[idx]) * 800);
                  const tlsHeight = Math.max(5, Math.abs(tlsCoeffs[idx]) * 800);
                  const olsY = olsCoeffs[idx] >= 0 ? 280 - olsHeight : 280;
                  const tlsY = tlsCoeffs[idx] >= 0 ? 280 - tlsHeight : 280;
                  
                  return (
                    <g key={name}>
                      {/* OLS柱 */}
                      <motion.rect
                        x={x - 8}
                        y={olsY}
                        width="12"
                        height={olsHeight}
                        fill="#f97316"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        style={{ transformOrigin: `${x - 2}px 280px` }}
                      />
                      
                      {/* TLS柱 */}
                      <motion.rect
                        x={x + 4}
                        y={tlsY}
                        width="12"
                        height={tlsHeight}
                        fill="#3b82f6"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: idx * 0.05 + 0.1 }}
                        style={{ transformOrigin: `${x + 10}px 280px` }}
                      />
                      
                      {/* X轴标签 */}
                      <text
                        x={x}
                        y="295"
                        className="text-[10px] fill-slate-600"
                        textAnchor="middle"
                        transform={`rotate(-45 ${x} 295)`}
                      >
                        {name}
                      </text>
                    </g>
                  );
                })}
              </svg>
              
              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                  <div className="text-sm text-orange-900">
                    <strong>🟧 OLS（橙色）：</strong>
                    最小化y方向残差，假设X无误差。
                    适用于自变量测量精确的情况。
                  </div>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-sm text-blue-900">
                    <strong>🟦 TLS（蓝色）：</strong>
                    最小化正交距离，考虑X和y都有误差。
                    系数差异反映了X误差的影响程度。
                  </div>
                </div>
              </div>
              
              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>💡 观察要点：</strong>
                  对于COST和COST'两只股票，TLS和OLS系数相近，说明X和y线性相关性强；
                  而对于TSLA、WMT等股票，系数差异较大，说明X存在较大测量误差或噪声。
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* 核心洞察 */}
      <div className="mt-6 space-y-3">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <p className="text-sm text-blue-900">
            <strong>💡 核心洞察：</strong>
            多元正交回归是一元和二元的自然推广。增广矩阵[X̃,ỹ]的维度为n×(D+1)，
            协方差矩阵Σ的维度为(D+1)×(D+1)，法向量n = [b₁,...,b_D,-1]ᵀ平行于最小特征向量v_(D+1)。
            当λ_(D+1)→0时，TLS趋近OLS，说明X和y完全线性相关。
          </p>
        </div>
        
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
          <p className="text-sm text-amber-900">
            <strong>🎮 交互提示：</strong>
            • 在"矩阵运算"中播放8步推导动画，理解从数据到系数的完整流程
            • 切换到"几何角度"观察D维超平面的正交化过程
            • 查看"运算流程"了解中心化→正交化→推导的数据变换
            • 对比"OLS vs TLS"系数差异，理解X误差对回归结果的影响
          </p>
        </div>
      </div>
    </div>
  );
}
