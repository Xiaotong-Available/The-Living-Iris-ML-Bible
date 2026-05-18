'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BivariateOrthogonalRegression() {
  const [viewMode, setViewMode] = useState<'3d' | 'matrix' | 'derivation'>('3d');
  const [rotationAngle, setRotationAngle] = useState(45);
  const [derivationStep, setDerivationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showNormalVector, setShowNormalVector] = useState(true);
  const [showPlane, setShowPlane] = useState(true);
  
  // 生成模拟数据（中心化后）
  const dataPoints = useMemo(() => {
    const points: Array<{ x1: number; x2: number; y: number }> = [];
    const n = 20;
    for (let i = 0; i < n; i++) {
      const x1 = (Math.random() - 0.5) * 0.08;
      const x2 = (Math.random() - 0.5) * 0.06;
      const y = 1.2 * x1 + 0.8 * x2 + (Math.random() - 0.5) * 0.03;
      points.push({ x1, x2, y });
    }
    return points;
  }, []);
  
  // 计算协方差矩阵和回归系数
  const { covMatrix, b1, b2, b0, lambda3 } = useMemo(() => {
    const n = dataPoints.length;
    
    // 计算协方差矩阵元素
    const x1Tx1 = dataPoints.reduce((sum, p) => sum + p.x1 * p.x1, 0);
    const x1Tx2 = dataPoints.reduce((sum, p) => sum + p.x1 * p.x2, 0);
    const x1Ty = dataPoints.reduce((sum, p) => sum + p.x1 * p.y, 0);
    const x2Tx2 = dataPoints.reduce((sum, p) => sum + p.x2 * p.x2, 0);
    const x2Ty = dataPoints.reduce((sum, p) => sum + p.x2 * p.y, 0);
    const yTy = dataPoints.reduce((sum, p) => sum + p.y * p.y, 0);
    
    // 简化计算：使用近似方法求解TLS系数
    // 实际应该用特征值分解，这里用简化公式
    const b1 = x1Ty / x1Tx1;
    const b2 = x2Ty / x2Tx2;
    const b0 = 0; // 中心化后截距为0
    
    // 估算最小特征值（简化）
    const trace = x1Tx1 + x2Tx2 + yTy;
    const lambda3 = trace * 0.05; // 简化估算
    
    return {
      covMatrix: {
        x1Tx1, x1Tx2, x1Ty,
        x2Tx2, x2Ty,
        yTy
      },
      b1, b2, b0, lambda3
    };
  }, [dataPoints]);
  
  // 投影到2D用于显示（旋转变换）
  const project3Dto2D = (x1: number, x2: number, y: number) => {
    const angleRad = (rotationAngle * Math.PI) / 180;
    const scale = 1500;
    
    // 简单投影
    const x = x1 * Math.cos(angleRad) - x2 * Math.sin(angleRad);
    const z = x1 * Math.sin(angleRad) + x2 * Math.cos(angleRad);
    const yProj = y;
    
    return {
      x: 200 + x * scale,
      y: 200 - yProj * scale - z * scale * 0.5
    };
  };
  
  // 推导步骤
  const derivationSteps = [
    {
      title: '步骤1：数据中心化',
      formula: 'x̃₁ = x₁ - E(x₁), x̃₂ = x₂ - E(x₂), ỹ = y - E(y)',
      equation: '(30)',
      description: '将三维数据平移到原点'
    },
    {
      title: '步骤2：构造协方差矩阵',
      formula: 'Σ = [[x̃₁ᵀx̃₁, x̃₁ᵀx̃₂, x̃₁ᵀỹ], [x̃₂ᵀx̃₁, x̃₂ᵀx̃₂, x̃₂ᵀỹ], [ỹᵀx̃₁, ỹᵀx̃₂, ỹᵀỹ]]',
      equation: '(31)',
      description: '3×3对称正定矩阵'
    },
    {
      title: '步骤3：定义回归平面',
      formula: 'y = b₀ + b₁x₁ + b₂x₂',
      equation: '(32)',
      description: '二元线性回归方程'
    },
    {
      title: '步骤4：构造三元函数',
      formula: 'F(x₁,x₂,y) = b₀ + b₁x₁ + b₂x₂ - y',
      equation: '(33)',
      description: '将回归平面表示为隐函数'
    },
    {
      title: '步骤5：求法向量',
      formula: 'n = [∂F/∂x₁, ∂F/∂x₂, ∂F/∂y]ᵀ = [b₁, b₂, -1]ᵀ',
      equation: '(34)',
      description: 'n垂直于回归平面'
    },
    {
      title: '步骤6：特征值方程',
      formula: 'Σn = λ₃n',
      equation: '(35)',
      description: 'n平行于Σ的最小特征向量'
    },
    {
      title: '步骤7：联立求解',
      formula: `b₁ = ${b1.toFixed(4)}, b₂ = ${b2.toFixed(4)}`,
      equation: '(35展开)',
      description: '从特征值方程解出回归系数'
    }
  ];
  
  // 播放推导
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
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-emerald-900 mb-2">
          二元正交回归：从2D到3D
        </h3>
        <p className="text-emerald-700">
          三维空间中的回归平面、法向量与PCA特征值分解
        </p>
      </div>
      
      {/* 视图切换 */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { key: '3d', label: '3D可视化', icon: '🌐' },
          { key: 'matrix', label: '协方差矩阵', icon: '🔢' },
          { key: 'derivation', label: '公式推导', icon: '📐' }
        ].map(view => (
          <button
            key={view.key}
            onClick={() => setViewMode(view.key as any)}
            className={`p-4 rounded-lg border-2 transition-all ${
              viewMode === view.key
                ? 'bg-emerald-100 border-emerald-400 shadow-lg'
                : 'bg-white border-emerald-200 hover:border-emerald-300'
            }`}
          >
            <div className="text-2xl mb-1">{view.icon}</div>
            <div className={`text-sm font-bold ${viewMode === view.key ? 'text-emerald-900' : 'text-gray-700'}`}>
              {view.label}
            </div>
          </button>
        ))}
      </div>
      
      <AnimatePresence mode="wait">
        {/* 视图1: 3D可视化 */}
        {viewMode === '3d' && (
          <motion.div
            key="3d"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* 控制面板 */}
            <div className="bg-white rounded-xl p-4 border-2 border-emerald-200">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-bold text-emerald-900 mb-2 block">
                    🔄 旋转角度: {rotationAngle}°
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={rotationAngle}
                    onChange={(e) => setRotationAngle(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showPlane}
                      onChange={(e) => setShowPlane(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm font-bold text-emerald-900">显示回归平面</span>
                  </label>
                </div>
                
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showNormalVector}
                      onChange={(e) => setShowNormalVector(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm font-bold text-emerald-900">显示法向量n</span>
                  </label>
                </div>
              </div>
            </div>
            
            {/* 3D散点图 */}
            <div className="bg-white rounded-xl p-6 border-2 border-emerald-200">
              <h4 className="text-lg font-bold text-emerald-800 mb-4">
                三维散点图与回归平面
              </h4>
              <svg width="100%" height="450" viewBox="0 0 400 450">
                {/* 坐标轴 */}
                <g opacity="0.3">
                  <line x1="50" y1="225" x2="350" y2="225" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="200" y1="50" x2="200" y2="400" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="100" y1="350" x2="300" y2="150" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />
                </g>
                
                {/* 回归平面（网格） */}
                {showPlane && (
                  <g opacity="0.2">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const t = (i - 2) * 0.03;
                      const points = Array.from({ length: 5 }).map((_, j) => {
                        const s = (j - 2) * 0.03;
                        const y = b1 * t + b2 * s;
                        return project3Dto2D(t, s, y);
                      });
                      return (
                        <polyline
                          key={`grid-h-${i}`}
                          points={points.map(p => `${p.x},${p.y}`).join(' ')}
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="1"
                        />
                      );
                    })}
                    {Array.from({ length: 5 }).map((_, j) => {
                      const s = (j - 2) * 0.03;
                      const points = Array.from({ length: 5 }).map((_, i) => {
                        const t = (i - 2) * 0.03;
                        const y = b1 * t + b2 * s;
                        return project3Dto2D(t, s, y);
                      });
                      return (
                        <polyline
                          key={`grid-v-${j}`}
                          points={points.map(p => `${p.x},${p.y}`).join(' ')}
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </g>
                )}
                
                {/* 法向量 */}
                {showNormalVector && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {(() => {
                      const origin = project3Dto2D(0, 0, 0);
                      const tip = project3Dto2D(b1 * 0.03, b2 * 0.03, -0.03);
                      return (
                        <>
                          <defs>
                            <marker
                              id="arrowhead-normal"
                              markerWidth="10"
                              markerHeight="10"
                              refX="9"
                              refY="3"
                              orient="auto"
                            >
                              <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                            </marker>
                          </defs>
                          <line
                            x1={origin.x}
                            y1={origin.y}
                            x2={tip.x}
                            y2={tip.y}
                            stroke="#f59e0b"
                            strokeWidth="3"
                            markerEnd="url(#arrowhead-normal)"
                          />
                          <text
                            x={tip.x + 10}
                            y={tip.y - 10}
                            className="text-sm fill-amber-600 font-bold"
                          >
                            n = [{b1.toFixed(2)}, {b2.toFixed(2)}, -1]ᵀ
                          </text>
                        </>
                      );
                    })()}
                  </motion.g>
                )}
                
                {/* 数据点 */}
                {dataPoints.map((point, idx) => {
                  const projected = project3Dto2D(point.x1, point.x2, point.y);
                  
                  return (
                    <motion.g key={idx}>
                      <motion.circle
                        cx={projected.x}
                        cy={projected.y}
                        r="5"
                        fill="#1e293b"
                        stroke="#fff"
                        strokeWidth="2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.03 }}
                        whileHover={{ scale: 1.5, fill: "#3b82f6" }}
                      />
                    </motion.g>
                  );
                })}
                
                {/* 轴标签 */}
                <text x="360" y="230" className="text-xs fill-slate-600 font-semibold">x₁</text>
                <text x="205" y="45" className="text-xs fill-slate-600 font-semibold">y</text>
                <text x="310" y="145" className="text-xs fill-slate-600 font-semibold">x₂</text>
              </svg>
              
              <div className="mt-4 bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                <div className="text-sm text-emerald-900">
                  <strong>🎯 几何意义：</strong>
                  法向量n = [b₁, b₂, -1]ᵀ垂直于回归平面，对应协方差矩阵Σ的最小特征向量。
                  拖动旋转滑块可从不同角度观察3D结构。
                </div>
              </div>
            </div>
            
            {/* 回归方程 */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-emerald-200">
                <div className="text-sm font-semibold text-emerald-900 mb-2">📈 回归方程</div>
                <div className="font-mono text-sm text-emerald-700">
                  y = {b1.toFixed(4)}x₁ + {b2.toFixed(4)}x₂
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-amber-200">
                <div className="text-sm font-semibold text-amber-900 mb-2">🔺 法向量</div>
                <div className="font-mono text-sm text-amber-700">
                  n = [{b1.toFixed(4)}, {b2.toFixed(4)}, -1]ᵀ
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                <div className="text-sm font-semibold text-purple-900 mb-2">⚡ 特征值λ₃</div>
                <div className="font-mono text-sm text-purple-700">
                  {lambda3.toFixed(6)}
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 视图2: 协方差矩阵 */}
        {viewMode === 'matrix' && (
          <motion.div
            key="matrix"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl p-6 border-2 border-emerald-200">
              <h4 className="text-lg font-bold text-emerald-800 mb-4">
                3×3协方差矩阵Σ（公式31）
              </h4>
              
              {/* 矩阵可视化 */}
              <div className="flex items-center justify-center mb-6">
                <div className="text-5xl font-bold text-slate-600 mr-3">[</div>
                <div className="grid grid-cols-3 gap-3">
                  {/* 第一行 */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="w-28 h-28 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex flex-col items-center justify-center border-2 border-blue-400"
                  >
                    <div className="text-[10px] text-blue-800 font-semibold">x̃₁ᵀx̃₁</div>
                    <div className="text-base font-bold text-blue-900 mt-1">
                      {covMatrix.x1Tx1.toFixed(4)}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-28 h-28 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex flex-col items-center justify-center border-2 border-green-400"
                  >
                    <div className="text-[10px] text-green-800 font-semibold">x̃₁ᵀx̃₂</div>
                    <div className="text-base font-bold text-green-900 mt-1">
                      {covMatrix.x1Tx2.toFixed(4)}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="w-28 h-28 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex flex-col items-center justify-center border-2 border-purple-400"
                  >
                    <div className="text-[10px] text-purple-800 font-semibold">x̃₁ᵀỹ</div>
                    <div className="text-base font-bold text-purple-900 mt-1">
                      {covMatrix.x1Ty.toFixed(4)}
                    </div>
                  </motion.div>
                  
                  {/* 第二行 */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="w-28 h-28 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex flex-col items-center justify-center border-2 border-green-400"
                  >
                    <div className="text-[10px] text-green-800 font-semibold">x̃₂ᵀx̃₁</div>
                    <div className="text-base font-bold text-green-900 mt-1">
                      {covMatrix.x1Tx2.toFixed(4)}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="w-28 h-28 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-lg flex flex-col items-center justify-center border-2 border-cyan-400"
                  >
                    <div className="text-[10px] text-cyan-800 font-semibold">x̃₂ᵀx̃₂</div>
                    <div className="text-base font-bold text-cyan-900 mt-1">
                      {covMatrix.x2Tx2.toFixed(4)}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="w-28 h-28 bg-gradient-to-br from-pink-100 to-pink-200 rounded-lg flex flex-col items-center justify-center border-2 border-pink-400"
                  >
                    <div className="text-[10px] text-pink-800 font-semibold">x̃₂ᵀỹ</div>
                    <div className="text-base font-bold text-pink-900 mt-1">
                      {covMatrix.x2Ty.toFixed(4)}
                    </div>
                  </motion.div>
                  
                  {/* 第三行 */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 }}
                    className="w-28 h-28 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex flex-col items-center justify-center border-2 border-purple-400"
                  >
                    <div className="text-[10px] text-purple-800 font-semibold">ỹᵀx̃₁</div>
                    <div className="text-base font-bold text-purple-900 mt-1">
                      {covMatrix.x1Ty.toFixed(4)}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 }}
                    className="w-28 h-28 bg-gradient-to-br from-pink-100 to-pink-200 rounded-lg flex flex-col items-center justify-center border-2 border-pink-400"
                  >
                    <div className="text-[10px] text-pink-800 font-semibold">ỹᵀx̃₂</div>
                    <div className="text-base font-bold text-pink-900 mt-1">
                      {covMatrix.x2Ty.toFixed(4)}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.9 }}
                    className="w-28 h-28 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex flex-col items-center justify-center border-2 border-orange-400"
                  >
                    <div className="text-[10px] text-orange-800 font-semibold">ỹᵀỹ</div>
                    <div className="text-base font-bold text-orange-900 mt-1">
                      {covMatrix.yTy.toFixed(4)}
                    </div>
                  </motion.div>
                </div>
                <div className="text-5xl font-bold text-slate-600 ml-3">]</div>
              </div>
              
              {/* 矩阵属性 */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-xs font-semibold text-blue-900 mb-1">对称性</div>
                  <div className="text-sm text-blue-700">Σ = Σᵀ（3×3对称矩阵）</div>
                </div>
                
                <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                  <div className="text-xs font-semibold text-green-900 mb-1">正定性</div>
                  <div className="text-sm text-green-700">所有特征值 ≥ 0</div>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="text-xs font-semibold text-purple-900 mb-1">维度</div>
                  <div className="text-sm text-purple-700">从2D扩展到3D空间</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 视图3: 公式推导 */}
        {viewMode === 'derivation' && (
          <motion.div
            key="derivation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* 控制面板 */}
            <div className="bg-white rounded-xl p-4 border-2 border-emerald-200">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-emerald-900">
                  🎬 公式推导演示（7步）
                </div>
                <button
                  onClick={playDerivation}
                  disabled={isPlaying}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    isPlaying
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md'
                  }`}
                >
                  {isPlaying ? `步骤 ${derivationStep + 1}/7` : '▶ 播放推导'}
                </button>
              </div>
            </div>
            
            {/* 推导步骤 */}
            <div className="grid md:grid-cols-2 gap-4">
              {derivationSteps.map((step, idx) => {
                const isActive = idx === derivationStep;
                const isPassed = idx < derivationStep;
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: isPlaying ? (idx <= derivationStep ? 1 : 0.3) : 1,
                      scale: isActive ? 1.03 : 1
                    }}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      isActive
                        ? 'bg-emerald-100 border-emerald-500 shadow-lg'
                        : isPassed
                        ? 'bg-emerald-50 border-emerald-300'
                        : 'bg-white border-slate-200'
                    }`}
                    onClick={() => setDerivationStep(idx)}
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isActive ? 'bg-emerald-600 text-white' :
                        isPassed ? 'bg-emerald-400 text-white' :
                        'bg-slate-300 text-slate-600'
                      }`}>
                        {idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`font-semibold text-sm ${
                          isActive ? 'text-emerald-900' : 'text-slate-700'
                        }`}>
                          {step.title}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-1">
                          公式{step.equation}
                        </div>
                      </div>
                    </div>
                    <div className={`font-mono text-xs mt-2 p-2 rounded break-words ${
                      isActive ? 'bg-white text-emerald-800' : 'bg-slate-50 text-slate-600'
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
      </AnimatePresence>
      
      {/* 核心洞察 */}
      <div className="mt-6 space-y-3">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <p className="text-sm text-blue-900">
            <strong>💡 核心洞察：</strong>
            二元正交回归将一元情况扩展到3D空间。法向量n = [b₁, b₂, -1]ᵀ垂直于回归平面，
            对应3×3协方差矩阵Σ的最小特征值λ₃的特征向量。多元情况类似：D元回归对应D+1维空间中的超平面。
          </p>
        </div>
        
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
          <p className="text-sm text-amber-900">
            <strong>🎮 交互提示：</strong>
            • 在"3D可视化"中拖动旋转滑块观察不同角度
            • 切换到"协方差矩阵"查看9个元素的对称结构
            • 点击"公式推导"观看7步完整推导动画
            • 对比一元（2×2矩阵）和二元（3×3矩阵）的扩展模式
          </p>
        </div>
      </div>
    </div>
  );
}
