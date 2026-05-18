'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GeometricDerivationDemo() {
  const [derivationStep, setDerivationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCentralization, setShowCentralization] = useState(false);
  const [activeView, setActiveView] = useState<'derivation' | 'comparison' | 'matrix'>('derivation');
  
  // 模拟股票数据（AAPL vs S&P500日收益率）
  const stockData = useMemo(() => {
    const data = [];
    const n = 15;
    for (let i = 0; i < n; i++) {
      const sp500 = (Math.random() - 0.5) * 0.06;
      const aapl = 1.2 * sp500 + (Math.random() - 0.5) * 0.04;
      data.push({ x: sp500, y: aapl });
    }
    return data;
  }, []);
  
  // 计算均值
  const means = useMemo(() => {
    const meanX = stockData.reduce((sum, p) => sum + p.x, 0) / stockData.length;
    const meanY = stockData.reduce((sum, p) => sum + p.y, 0) / stockData.length;
    return { meanX, meanY };
  }, [stockData]);
  
  // 中心化数据
  const centralizedData = useMemo(() => {
    return stockData.map(p => ({
      x: p.x - means.meanX,
      y: p.y - means.meanY
    }));
  }, [stockData, means]);
  
  // 计算OLS和TLS系数
  const { olsSlope, olsIntercept, tlsSlope, tlsIntercept, covMatrix } = useMemo(() => {
    const n = centralizedData.length;
    const sumX = centralizedData.reduce((sum, p) => sum + p.x, 0);
    const sumY = centralizedData.reduce((sum, p) => sum + p.y, 0);
    const sumXY = centralizedData.reduce((sum, p) => sum + p.x * p.y, 0);
    const sumX2 = centralizedData.reduce((sum, p) => sum + p.x * p.x, 0);
    const sumY2 = centralizedData.reduce((sum, p) => sum + p.y * p.y, 0);
    
    const meanX = sumX / n;
    const meanY = sumY / n;
    
    // OLS回归（公式26）
    const olsSlope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const olsIntercept = meanY - olsSlope * meanX;
    
    // 协方差矩阵元素（公式22）
    const varX = sumX2 / n;
    const varY = sumY2 / n;
    const covXY = sumXY / n;
    
    // TLS回归（公式25）
    const lambda2 = (varX + varY - Math.sqrt((varX - varY) ** 2 + 4 * covXY ** 2)) / 2;
    const tlsSlope = (varX - lambda2 + Math.sqrt((varX - lambda2) ** 2 + covXY ** 2)) / covXY;
    const tlsIntercept = meanY - tlsSlope * meanX;
    
    return {
      olsSlope,
      olsIntercept,
      tlsSlope,
      tlsIntercept,
      covMatrix: { varX, varY, covXY, lambda2 }
    };
  }, [centralizedData]);
  
  // 公式推导步骤（公式19-28）
  const derivationSteps = [
    {
      title: '步骤1：平面方程定义',
      formula: 'F(x,y) = b₀ + b₁x - y',
      equation: '(19)',
      description: '构造二元一次函数，定义回归平面',
      highlight: 'concept'
    },
    {
      title: '步骤2：法向量',
      formula: 'n = [∂F/∂x, ∂F/∂y]ᵀ = [b₁, -1]ᵀ',
      equation: '(20)',
      description: 'n方向即PCA分解第二主元方向',
      highlight: 'geometry'
    },
    {
      title: '步骤3：数据中心化',
      formula: 'x̃ = x - E(x),  ỹ = y - E(y)',
      equation: '(21)',
      description: '中心化向量，协方差矩阵可通过下式运算得到',
      highlight: 'centralization'
    },
    {
      title: '步骤4：协方差矩阵',
      formula: 'Σ = [x̃ ỹ]ᵀ[x̃ ỹ] = [[x̃ᵀx̃, x̃ᵀỹ], [ỹᵀx̃, ỹᵀỹ]]',
      equation: '(22)',
      description: '2×2对称正定矩阵',
      highlight: 'matrix'
    },
    {
      title: '步骤5：特征值方程',
      formula: 'Σn = λ₂n  ⟹  [[x̃ᵀx̃, x̃ᵀỹ], [ỹᵀx̃, ỹᵀỹ]]n = λ₂n',
      equation: '(23)',
      description: 'n平行于Σ矩阵PCA分解特征值最小特征向量',
      highlight: 'eigen'
    },
    {
      title: '步骤6：联立方程',
      formula: '(x̃ᵀx̃ - λ₂)b₁ + x̃ᵀỹ = λ₂b₁',
      equation: '(24)',
      description: '整理得到如下两个等式',
      highlight: 'equation'
    },
    {
      title: '步骤7：TLS斜率求解',
      formula: 'b₁_TLS = (x̃ᵀx̃ - λ₂I)⁻¹x̃ᵀỹ',
      equation: '(25)',
      description: `当前值: ${tlsSlope.toFixed(4)}`,
      highlight: 'tls'
    },
    {
      title: '步骤8：OLS对比',
      formula: 'b₁_OLS = (x̃ᵀx̃)⁻¹x̃ᵀỹ',
      equation: '(26)',
      description: `当前值: ${olsSlope.toFixed(4)}，差异: ${((tlsSlope/olsSlope - 1) * 100).toFixed(1)}%`,
      highlight: 'ols'
    },
    {
      title: '步骤9：截距求解',
      formula: 'b₀ = E(y) - b₁E(x)',
      equation: '(28)',
      description: '中心化之后，回归直线梯度向量不变',
      highlight: 'final'
    }
  ];
  
  // 播放推导动画
  const playDerivation = () => {
    setIsPlaying(true);
    setDerivationStep(0);
    const interval = setInterval(() => {
      setDerivationStep(prev => {
        if (prev >= derivationSteps.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2500);
  };
  
  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-cyan-900 mb-2">
          图6-9：几何角度看正交回归
        </h3>
        <p className="text-cyan-700">
          中心化过程、协方差矩阵构建、TLS vs OLS对比
        </p>
      </div>
      
      {/* 视图切换 */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { key: 'derivation', label: '公式推导', icon: '📐' },
          { key: 'comparison', label: 'OLS vs TLS', icon: '📊' },
          { key: 'matrix', label: '协方差矩阵', icon: '🔢' }
        ].map(view => (
          <button
            key={view.key}
            onClick={() => setActiveView(view.key as any)}
            className={`p-4 rounded-lg border-2 transition-all ${
              activeView === view.key
                ? 'bg-cyan-100 border-cyan-400 shadow-lg'
                : 'bg-white border-cyan-200 hover:border-cyan-300'
            }`}
          >
            <div className={`text-2xl mb-1`}>{view.icon}</div>
            <div className={`text-sm font-bold ${activeView === view.key ? 'text-cyan-900' : 'text-gray-700'}`}>
              {view.label}
            </div>
          </button>
        ))}
      </div>
      
      <AnimatePresence mode="wait">
        {/* 视图1: 公式推导 */}
        {activeView === 'derivation' && (
          <motion.div
            key="derivation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* 控制面板 */}
            <div className="bg-white rounded-xl p-4 border-2 border-cyan-200">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-cyan-900">
                  🎬 公式推导演示（9步）
                </div>
                <button
                  onClick={playDerivation}
                  disabled={isPlaying}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    isPlaying
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-cyan-600 text-white hover:bg-cyan-700 shadow-md'
                  }`}
                >
                  {isPlaying ? `步骤 ${derivationStep + 1}/9` : '▶ 播放推导'}
                </button>
              </div>
            </div>
            
            {/* 推导步骤 */}
            <div className="grid md:grid-cols-3 gap-3">
              {derivationSteps.map((step, idx) => {
                const isActive = idx === derivationStep;
                const isPassed = idx < derivationStep;
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: isPlaying ? (idx <= derivationStep ? 1 : 0.3) : 1,
                      scale: isActive ? 1.05 : 1
                    }}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      isActive
                        ? 'bg-cyan-100 border-cyan-500 shadow-lg'
                        : isPassed
                        ? 'bg-cyan-50 border-cyan-300'
                        : 'bg-white border-slate-200'
                    }`}
                    onClick={() => setDerivationStep(idx)}
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        isActive ? 'bg-cyan-600 text-white' :
                        isPassed ? 'bg-cyan-400 text-white' :
                        'bg-slate-300 text-slate-600'
                      }`}>
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className={`font-semibold text-sm ${
                          isActive ? 'text-cyan-900' : 'text-slate-700'
                        }`}>
                          {step.title}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-1">
                          公式{step.equation}
                        </div>
                      </div>
                    </div>
                    <div className={`font-mono text-xs mt-2 p-2 rounded ${
                      isActive ? 'bg-white text-cyan-800' : 'bg-slate-50 text-slate-600'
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
        
        {/* 视图2: OLS vs TLS对比 */}
        {activeView === 'comparison' && (
          <motion.div
            key="comparison"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* 中心化开关 */}
            <div className="bg-white rounded-xl p-4 border-2 border-cyan-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCentralization}
                  onChange={(e) => setShowCentralization(e.target.checked)}
                  className="w-5 h-5"
                />
                <span className="text-sm font-bold text-cyan-900">
                  显示中心化过程（公式21）
                </span>
              </label>
            </div>
            
            {/* 散点图对比 */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* 原始数据 */}
              <div className="bg-white rounded-xl p-6 border-2 border-cyan-200">
                <h4 className="text-lg font-bold text-cyan-800 mb-4">
                  {showCentralization ? '原始数据' : '图9: OLS vs TLS对比'}
                </h4>
                <svg width="100%" height="350" viewBox="0 0 400 350">
                  {/* 坐标轴 */}
                  <line x1="50" y1="300" x2="350" y2="300" stroke="#cbd5e1" strokeWidth="2" />
                  <line x1="50" y1="50" x2="50" y2="300" stroke="#cbd5e1" strokeWidth="2" />
                  
                  {/* 均值线（如果显示中心化） */}
                  {showCentralization && (
                    <>
                      <motion.line
                        x1="50"
                        y1={300 - (means.meanY + 0.05) * 2500}
                        x2="350"
                        y2={300 - (means.meanY + 0.05) * 2500}
                        stroke="#f59e0b"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                      />
                      <motion.line
                        x1={50 + (means.meanX + 0.05) * 2500}
                        y1="50"
                        x2={50 + (means.meanX + 0.05) * 2500}
                        y2="300"
                        stroke="#f59e0b"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                      />
                      <text x={50 + (means.meanX + 0.05) * 2500 + 5} y="45" className="text-xs fill-amber-600">
                        E(x)
                      </text>
                      <text x="355" y={300 - (means.meanY + 0.05) * 2500} className="text-xs fill-amber-600">
                        E(y)
                      </text>
                    </>
                  )}
                  
                  {/* OLS回归线 */}
                  <line
                    x1="50"
                    y1={300 - (olsSlope * (-0.05) + olsIntercept + 0.05) * 2500}
                    x2="350"
                    y2={300 - (olsSlope * 0.05 + olsIntercept + 0.05) * 2500}
                    stroke="#3b82f6"
                    strokeWidth="2.5"
                    opacity="0.7"
                  />
                  
                  {/* TLS回归线 */}
                  <line
                    x1="50"
                    y1={300 - (tlsSlope * (-0.05) + tlsIntercept + 0.05) * 2500}
                    x2="350"
                    y2={300 - (tlsSlope * 0.05 + tlsIntercept + 0.05) * 2500}
                    stroke="#9333ea"
                    strokeWidth="2.5"
                    opacity="0.7"
                  />
                  
                  {/* 数据点 */}
                  {stockData.map((point, idx) => {
                    const cx = 50 + (point.x + 0.05) * 2500;
                    const cy = 300 - (point.y + 0.05) * 2500;
                    
                    return (
                      <motion.circle
                        key={idx}
                        cx={cx}
                        cy={cy}
                        r="5"
                        fill="#1e293b"
                        stroke="#fff"
                        strokeWidth="2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                      />
                    );
                  })}
                  
                  {/* 图例 */}
                  <g transform="translate(60, 70)">
                    <line x1="0" y1="0" x2="30" y2="0" stroke="#3b82f6" strokeWidth="2.5" />
                    <text x="35" y="5" className="text-xs fill-blue-600">OLS</text>
                    <line x1="0" y1="20" x2="30" y2="20" stroke="#9333ea" strokeWidth="2.5" />
                    <text x="35" y="25" className="text-xs fill-purple-600">TLS</text>
                  </g>
                  
                  <text x="360" y="305" className="text-xs fill-slate-600">S&P 500</text>
                  <text x="55" y="45" className="text-xs fill-slate-600">AAPL</text>
                </svg>
              </div>
              
              {/* 中心化后数据 */}
              {showCentralization && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl p-6 border-2 border-amber-200"
                >
                  <h4 className="text-lg font-bold text-amber-800 mb-4">
                    中心化后数据
                  </h4>
                  <svg width="100%" height="350" viewBox="0 0 400 350">
                    {/* 坐标轴（原点居中） */}
                    <line x1="50" y1="175" x2="350" y2="175" stroke="#cbd5e1" strokeWidth="2" />
                    <line x1="200" y1="50" x2="200" y2="300" stroke="#cbd5e1" strokeWidth="2" />
                    
                    {/* OLS回归线 */}
                    <line
                      x1="50"
                      y1={175 - olsSlope * (-0.05) * 2500}
                      x2="350"
                      y2={175 - olsSlope * 0.05 * 2500}
                      stroke="#3b82f6"
                      strokeWidth="2.5"
                      opacity="0.7"
                    />
                    
                    {/* TLS回归线 */}
                    <line
                      x1="50"
                      y1={175 - tlsSlope * (-0.05) * 2500}
                      x2="350"
                      y2={175 - tlsSlope * 0.05 * 2500}
                      stroke="#9333ea"
                      strokeWidth="2.5"
                      opacity="0.7"
                    />
                    
                    {/* 中心化数据点 */}
                    {centralizedData.map((point, idx) => {
                      const cx = 200 + point.x * 2500;
                      const cy = 175 - point.y * 2500;
                      
                      return (
                        <motion.circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r="5"
                          fill="#f59e0b"
                          stroke="#fff"
                          strokeWidth="2"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.05 }}
                        />
                      );
                    })}
                    
                    <text x="360" y="180" className="text-xs fill-slate-600">x̃</text>
                    <text x="205" y="45" className="text-xs fill-slate-600">ỹ</text>
                    <text x="205" y="185" className="text-xs fill-slate-600">O</text>
                  </svg>
                  <div className="mt-4 bg-amber-50 rounded-lg p-3 border border-amber-200">
                    <div className="text-sm text-amber-900">
                      <strong>中心化效果：</strong>
                      数据移动到原点，回归线斜率不变，通过原点
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
            
            {/* 系数对比 */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
                <div className="text-sm font-semibold text-blue-900 mb-2">🔵 OLS斜率</div>
                <div className="text-2xl font-bold text-blue-600">
                  {olsSlope.toFixed(4)}
                </div>
                <div className="text-xs text-slate-500 mt-1">公式(26)</div>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                <div className="text-sm font-semibold text-purple-900 mb-2">🟣 TLS斜率</div>
                <div className="text-2xl font-bold text-purple-600">
                  {tlsSlope.toFixed(4)}
                </div>
                <div className="text-xs text-slate-500 mt-1">公式(25)</div>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-amber-200">
                <div className="text-sm font-semibold text-amber-900 mb-2">📊 相对差异</div>
                <div className="text-2xl font-bold text-amber-600">
                  {((tlsSlope / olsSlope - 1) * 100).toFixed(1)}%
                </div>
                <div className="text-xs text-slate-500 mt-1">TLS vs OLS</div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 视图3: 协方差矩阵 */}
        {activeView === 'matrix' && (
          <motion.div
            key="matrix"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl p-6 border-2 border-cyan-200">
              <h4 className="text-lg font-bold text-cyan-800 mb-4">
                协方差矩阵Σ（公式22）
              </h4>
              
              {/* 矩阵可视化 */}
              <div className="flex items-center justify-center mb-6">
                <div className="text-4xl font-bold text-slate-600 mr-2">[</div>
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center border-2 border-blue-400"
                  >
                    <div className="text-center">
                      <div className="text-xs text-blue-800 font-semibold">x̃ᵀx̃</div>
                      <div className="text-lg font-bold text-blue-900 mt-1">
                        {covMatrix.varX.toFixed(4)}
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center border-2 border-green-400"
                  >
                    <div className="text-center">
                      <div className="text-xs text-green-800 font-semibold">x̃ᵀỹ</div>
                      <div className="text-lg font-bold text-green-900 mt-1">
                        {covMatrix.covXY.toFixed(4)}
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center border-2 border-green-400"
                  >
                    <div className="text-center">
                      <div className="text-xs text-green-800 font-semibold">ỹᵀx̃</div>
                      <div className="text-lg font-bold text-green-900 mt-1">
                        {covMatrix.covXY.toFixed(4)}
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 }}
                    className="w-32 h-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center border-2 border-purple-400"
                  >
                    <div className="text-center">
                      <div className="text-xs text-purple-800 font-semibold">ỹᵀỹ</div>
                      <div className="text-lg font-bold text-purple-900 mt-1">
                        {covMatrix.varY.toFixed(4)}
                      </div>
                    </div>
                  </motion.div>
                </div>
                <div className="text-4xl font-bold text-slate-600 ml-2">]</div>
              </div>
              
              {/* 矩阵属性 */}
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-xs font-semibold text-blue-900 mb-1">对称性</div>
                  <div className="text-sm text-blue-700">
                    Σ = Σᵀ（对称矩阵）
                  </div>
                </div>
                
                <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                  <div className="text-xs font-semibold text-green-900 mb-1">正定性</div>
                  <div className="text-sm text-green-700">
                    所有特征值 ≥ 0
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="text-xs font-semibold text-purple-900 mb-1">特征值λ₂</div>
                  <div className="text-sm text-purple-700">
                    {covMatrix.lambda2.toFixed(5)}
                  </div>
                </div>
              </div>
            </div>
            
            {/* 特征值方程 */}
            <div className="bg-white rounded-xl p-6 border-2 border-cyan-200">
              <h4 className="text-lg font-bold text-cyan-800 mb-4">
                特征值方程（公式23-24）
              </h4>
              <div className="bg-slate-50 rounded-lg p-4 font-mono text-sm">
                <div className="mb-2">Σn = λ₂n</div>
                <div className="text-cyan-700">
                  ⟹ [[{covMatrix.varX.toFixed(4)}, {covMatrix.covXY.toFixed(4)}], 
                  [{covMatrix.covXY.toFixed(4)}, {covMatrix.varY.toFixed(4)}]] 
                  [b₁, -1]ᵀ = {covMatrix.lambda2.toFixed(5)} [b₁, -1]ᵀ
                </div>
              </div>
              
              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-xs font-semibold text-blue-900 mb-2">方程1</div>
                  <div className="font-mono text-xs text-blue-700">
                    (x̃ᵀx̃ - λ₂)b₁ + x̃ᵀỹ = λ₂b₁
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="text-xs font-semibold text-purple-900 mb-2">方程2</div>
                  <div className="font-mono text-xs text-purple-700">
                    ỹᵀx̃b₁ + (ỹᵀỹ - λ₂)(-1) = -λ₂
                  </div>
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
            几何角度看，正交回归找到数据的主方向（第一主成分v₁），
            回归线垂直于此方向。代数角度看，通过协方差矩阵Σ的特征值分解，
            最小特征值λ₂对应的特征向量即为法向量n = [b₁, -1]ᵀ。
          </p>
        </div>
        
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
          <p className="text-sm text-amber-900">
            <strong>🎮 交互提示：</strong>
            • 点击"公式推导"观看9步完整推导动画
            • 切换到"OLS vs TLS"查看斜率差异和中心化效果
            • 查看"协方差矩阵"理解Σ的构建和特征值方程
          </p>
        </div>
      </div>
    </div>
  );
}
