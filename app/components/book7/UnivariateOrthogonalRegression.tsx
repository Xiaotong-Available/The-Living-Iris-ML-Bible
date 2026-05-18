'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UnivariateOrthogonalRegression() {
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);
  const [derivationStep, setDerivationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFormulas, setShowFormulas] = useState(true);
  const [manualSlope, setManualSlope] = useState<number | null>(null);
  
  // 示例数据点（中心化后）
  const dataPoints = [
    { x: -0.03, y: -0.04 },
    { x: -0.02, y: -0.025 },
    { x: -0.01, y: -0.013 },
    { x: 0, y: 0.001 },
    { x: 0.01, y: 0.014 },
    { x: 0.02, y: 0.027 },
    { x: 0.03, y: 0.041 },
    { x: 0.04, y: 0.053 }
  ];
  
  // 计算TLS回归系数
  const { b1TLS, b0TLS, eigenvalues, covMatrix } = useMemo(() => {
    const n = dataPoints.length;
    const sumX = dataPoints.reduce((sum, p) => sum + p.x, 0);
    const sumY = dataPoints.reduce((sum, p) => sum + p.y, 0);
    const sumXY = dataPoints.reduce((sum, p) => sum + p.x * p.y, 0);
    const sumX2 = dataPoints.reduce((sum, p) => sum + p.x * p.x, 0);
    const sumY2 = dataPoints.reduce((sum, p) => sum + p.y * p.y, 0);
    
    const meanX = sumX / n;
    const meanY = sumY / n;
    
    // 协方差矩阵元素
    const varX = sumX2 / n - meanX * meanX;
    const varY = sumY2 / n - meanY * meanY;
    const covXY = sumXY / n - meanX * meanY;
    
    // 计算k（公式12）
    const k = (varY - varX - Math.sqrt((varY - varX) ** 2 + 4 * covXY ** 2)) / (2 * covXY);
    
    // TLS斜率（公式14）
    const b1TLS = (varY - varX + Math.sqrt((varY - varX) ** 2 + 4 * covXY ** 2)) / (2 * covXY);
    const b0TLS = meanY - b1TLS * meanX;
    
    // 特征值（公式17）
    const lambda1 = (varX + varY + Math.sqrt((varX - varY) ** 2 + 4 * covXY ** 2)) / 2;
    const lambda2 = (varX + varY - Math.sqrt((varX - varY) ** 2 + 4 * covXY ** 2)) / 2;
    
    return {
      b1TLS,
      b0TLS,
      eigenvalues: { lambda1, lambda2 },
      covMatrix: { varX, varY, covXY }
    };
  }, [dataPoints]);
  
  // 当前使用的斜率（手动调整或TLS）
  const currentSlope = manualSlope !== null ? manualSlope : b1TLS;
  
  // 计算正交距离
  const getOrthogonalDistance = (point: { x: number; y: number }, slope: number) => {
    const a = slope;
    const b = -1;
    const c = 0;
    return Math.abs(a * point.x + b * point.y + c) / Math.sqrt(a * a + b * b);
  };
  
  // 计算总目标函数
  const objectiveFunction = useMemo(() => {
    return dataPoints.reduce((sum, p) => {
      const d = getOrthogonalDistance(p, currentSlope);
      return sum + d * d;
    }, 0);
  }, [currentSlope, dataPoints]);
  
  // 公式推导步骤
  const derivationSteps = [
    {
      title: '步骤1：定义目标函数',
      formula: 'f(b₀,b₁) = ||d||² = dᵀd',
      description: '最小化所有数据点到回归线的正交距离平方和',
      visual: 'objective'
    },
    {
      title: '步骤2：对b₀求偏导',
      formula: '∂f/∂b₀ = 2n·b₀ + 2b₁·Σx - 2Σy = 0',
      description: '令偏导数为0，求解b₀',
      visual: 'partial_b0'
    },
    {
      title: '步骤3：解出b₀',
      formula: 'b₀ = E(y) - b₁·E(x)',
      description: 'b₀由b₁和均值确定（与OLS相同）',
      visual: 'b0_solution'
    },
    {
      title: '步骤4：对b₁求偏导',
      formula: '∂f/∂b₁ = 2(b₁·Σx² + b₀·Σx - Σxy) = 0',
      description: '代入b₀，得到关于b₁的方程',
      visual: 'partial_b1'
    },
    {
      title: '步骤5：构造二次方程',
      formula: 'k·b₁² - 2σ_xy·b₁ + k = 0',
      description: 'k = σ_y² - σ_x²',
      visual: 'quadratic'
    },
    {
      title: '步骤6：求解b₁（两个根）',
      formula: `b₁ = ${b1TLS.toFixed(4)} 或 ${(1/b1TLS).toFixed(4)}`,
      description: '选择第一主成分方向（较大特征值）',
      visual: 'b1_solution'
    },
    {
      title: '步骤7：与PCA的关系',
      formula: 'b₁ = v₁方向 = 第一主成分',
      description: `λ₁=${eigenvalues.lambda1.toFixed(5)}, λ₂=${eigenvalues.lambda2.toFixed(5)}`,
      visual: 'pca_connection'
    },
    {
      title: '步骤8：最终回归线',
      formula: `y = ${b1TLS.toFixed(4)}x + ${b0TLS.toFixed(5)}`,
      description: 'TLS回归线通过数据中心，沿第一主成分方向',
      visual: 'final'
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
    }, 2000);
  };
  
  return (
    <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 border-2 border-green-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-green-900 mb-2">
          图5：一元正交回归几何与推导
        </h3>
        <p className="text-green-700">
          交互式探索正交距离最小化过程和公式推导
        </p>
      </div>
      
      {/* 控制面板 */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 border-2 border-green-200">
          <div className="text-sm font-bold text-green-900 mb-2">🎬 推导动画</div>
          <button
            onClick={playDerivation}
            disabled={isPlaying}
            className={`w-full px-4 py-2 rounded-lg font-semibold transition-all ${
              isPlaying
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700 shadow-md'
            }`}
          >
            {isPlaying ? `步骤 ${derivationStep + 1}/${derivationSteps.length}` : '▶ 播放推导过程'}
          </button>
          <div className="mt-2 text-xs text-green-700">
            从目标函数到最终解的8步推导
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 border-2 border-green-200">
          <div className="text-sm font-bold text-green-900 mb-2">🎯 手动调整斜率</div>
          <div className="text-xs text-green-700 mb-2">
            当前: {currentSlope.toFixed(4)} {manualSlope === null ? '(TLS最优)' : '(手动)'}
          </div>
          <input
            type="range"
            min="0.5"
            max="2.5"
            step="0.01"
            value={currentSlope}
            onChange={(e) => setManualSlope(parseFloat(e.target.value))}
            className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
          />
          <button
            onClick={() => setManualSlope(null)}
            className="w-full mt-2 px-3 py-1 bg-green-600 text-white rounded text-xs font-semibold hover:bg-green-700"
          >
            🔄 重置到最优解
          </button>
        </div>
        
        <div className="bg-white rounded-xl p-4 border-2 border-green-200">
          <div className="text-sm font-bold text-green-900 mb-2">📊 目标函数</div>
          <div className="text-2xl font-bold text-green-600">
            {objectiveFunction.toFixed(6)}
          </div>
          <div className="text-xs text-green-700 mt-1">
            f(b₁) = Σd²
          </div>
          <div className={`text-xs font-semibold mt-2 ${manualSlope === null ? 'text-green-600' : 'text-amber-600'}`}>
            {manualSlope === null ? '✅ 已达到最小值' : '⚠️ 可以更优'}
          </div>
        </div>
      </div>
      
      {/* 主可视化区域 */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* 左侧：几何可视化 */}
        <div className="bg-white rounded-xl p-6 border-2 border-green-200">
          <h4 className="text-lg font-bold text-green-800 mb-4 text-center">
            正交距离几何示意（点击数据点查看详情）
          </h4>
          <svg width="100%" height="400" viewBox="0 0 400 400" className="mx-auto">
            {/* 坐标轴 */}
            <line x1="200" y1="50" x2="200" y2="350" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="200" x2="350" y2="200" stroke="#cbd5e1" strokeWidth="2" />
            
            {/* 回归线 */}
            <line
              x1="50"
              y1={200 - currentSlope * (-0.05) * 4000}
              x2="350"
              y2={200 - currentSlope * 0.05 * 4000}
              stroke="#10b981"
              strokeWidth="3"
              opacity="0.8"
            />
            
            {/* 数据点和正交距离 */}
            {dataPoints.map((point, idx) => {
              const cx = 200 + point.x * 4000;
              const cy = 200 - point.y * 4000;
              
              // 计算投影点
              const a = currentSlope;
              const b = -1;
              const denom = a * a + b * b;
              const projX = (b * (b * point.x - a * point.y)) / denom;
              const projY = (a * (-b * point.x + a * point.y)) / denom;
              const cxProj = 200 + projX * 4000;
              const cyProj = 200 - projY * 4000;
              
              const distance = getOrthogonalDistance(point, currentSlope);
              const isSelected = selectedPoint === idx;
              
              return (
                <g key={idx}>
                  {/* 正交距离线 */}
                  <motion.line
                    x1={cx}
                    y1={cy}
                    x2={cxProj}
                    y2={cyProj}
                    stroke={isSelected ? "#f59e0b" : "#f97316"}
                    strokeWidth={isSelected ? "3" : "2"}
                    strokeDasharray="4,4"
                    initial={{ pathLength: 0 }}
                    animate={{ 
                      pathLength: derivationStep >= 1 ? 1 : 0,
                      opacity: isSelected ? 1 : 0.6
                    }}
                    transition={{ delay: idx * 0.05 }}
                  />
                  
                  {/* 投影点 */}
                  {derivationStep >= 1 && (
                    <circle
                      cx={cxProj}
                      cy={cyProj}
                      r="3"
                      fill="#10b981"
                      opacity="0.5"
                    />
                  )}
                  
                  {/* 数据点 */}
                  <motion.circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? "8" : "6"}
                    fill={isSelected ? "#f59e0b" : "#1e293b"}
                    stroke="#fff"
                    strokeWidth="2"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedPoint(selectedPoint === idx ? null : idx)}
                    whileHover={{ scale: 1.3 }}
                  />
                  
                  {/* 距离标注 */}
                  {(isSelected || derivationStep >= 1) && (
                    <text
                      x={(cx + cxProj) / 2 + 10}
                      y={(cy + cyProj) / 2 - 5}
                      className="text-[10px] fill-orange-600 font-mono font-bold"
                    >
                      d={distance.toFixed(4)}
                    </text>
                  )}
                </g>
              );
            })}
            
            {/* 坐标轴标签 */}
            <text x="360" y="205" className="text-xs fill-slate-600">x</text>
            <text x="205" y="45" className="text-xs fill-slate-600">y</text>
            <text x="210" y="215" className="text-xs fill-slate-600">O</text>
          </svg>
          
          <div className="mt-4 bg-green-50 rounded-lg p-3 border border-green-200">
            <div className="text-sm text-green-900">
              <strong>📐 几何意义：</strong>
              TLS最小化数据点到回归线的<strong>正交距离</strong>（垂直距离），
              而非OLS的纵向距离。点击数据点查看其正交距离d。
            </div>
          </div>
        </div>
        
        {/* 右侧：公式推导 */}
        <div className="bg-white rounded-xl p-6 border-2 border-green-200">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-bold text-green-800">
              公式推导过程（共8步）
            </h4>
            <button
              onClick={() => setShowFormulas(!showFormulas)}
              className="px-3 py-1 bg-green-600 text-white rounded text-xs font-semibold hover:bg-green-700"
            >
              {showFormulas ? '隐藏公式' : '显示公式'}
            </button>
          </div>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {derivationSteps.map((step, idx) => {
              const isActive = idx === derivationStep;
              const isPassed = idx < derivationStep;
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: isPlaying ? (idx <= derivationStep ? 1 : 0.3) : 1,
                    x: 0,
                    scale: isActive ? 1.02 : 1
                  }}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    isActive
                      ? 'bg-green-100 border-green-500 shadow-md'
                      : isPassed
                      ? 'bg-green-50 border-green-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                  onClick={() => setDerivationStep(idx)}
                >
                  <div className="flex items-start gap-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      isActive ? 'bg-green-600 text-white' :
                      isPassed ? 'bg-green-400 text-white' :
                      'bg-slate-300 text-slate-600'
                    }`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className={`font-semibold text-sm ${
                        isActive ? 'text-green-900' : 'text-slate-700'
                      }`}>
                        {step.title}
                      </div>
                      {showFormulas && (
                        <div className={`font-mono text-xs mt-1 ${
                          isActive ? 'text-green-800' : 'text-slate-600'
                        }`}>
                          {step.formula}
                        </div>
                      )}
                      <div className="text-xs text-slate-600 mt-1">
                        {step.description}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* 底部信息卡片 */}
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border-2 border-green-200">
          <div className="text-sm font-semibold text-green-900 mb-2">🔢 协方差矩阵</div>
          <div className="font-mono text-xs space-y-1">
            <div>σ_x² = {covMatrix.varX.toFixed(5)}</div>
            <div>σ_y² = {covMatrix.varY.toFixed(5)}</div>
            <div>σ_xy = {covMatrix.covXY.toFixed(5)}</div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border-2 border-green-200">
          <div className="text-sm font-semibold text-green-900 mb-2">🎯 PCA特征值</div>
          <div className="font-mono text-xs space-y-1">
            <div className="text-green-700">λ₁ = {eigenvalues.lambda1.toFixed(5)} (最大)</div>
            <div className="text-slate-600">λ₂ = {eigenvalues.lambda2.toFixed(5)}</div>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">
            b₁对应λ₂方向（次要主成分）
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border-2 border-green-200">
          <div className="text-sm font-semibold text-green-900 mb-2">📈 TLS回归方程</div>
          <div className="font-mono text-xs">
            y = {b1TLS.toFixed(4)}x + {b0TLS.toFixed(5)}
          </div>
          <div className="text-[10px] text-slate-500 mt-1">
            通过中心，沿第一主成分
          </div>
        </div>
      </div>
      
      {/* 核心洞察 */}
      <div className="mt-6 space-y-3">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <p className="text-sm text-blue-900">
            <strong>💡 核心洞察：</strong>
            一元TLS回归等价于PCA的第二主成分方向。回归线垂直于数据散布的主方向（第一主成分），
            最小化正交距离等价于最大化沿次要方向的方差。
          </p>
        </div>
        
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
          <p className="text-sm text-amber-900">
            <strong>🎮 交互提示：</strong>
            • 点击"播放推导过程"观看8步公式推导动画
            • 拖动斜率滑块观察目标函数变化
            • 点击数据点查看其正交距离
            • 对比手动调整和TLS最优解的差异
          </p>
        </div>
      </div>
    </div>
  );
}
