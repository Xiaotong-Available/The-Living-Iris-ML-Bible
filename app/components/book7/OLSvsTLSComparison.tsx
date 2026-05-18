'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const OLSvsTLSComparison: React.FC = () => {
  const [showOLS, setShowOLS] = useState(true);
  const [showTLS, setShowTLS] = useState(true);
  const [noiseLevel, setNoiseLevel] = useState(0.5);
  const [draggedPoint, setDraggedPoint] = useState<number | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationStep, setOptimizationStep] = useState(0);
  const [showResiduals, setShowResiduals] = useState(true);
  
  // 生成基础数据点（基于噪声水平）
  const baseDataPoints = useMemo(() => {
    const trueSlope = 1.3;
    const points: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < 10; i++) {
      const x = (i - 5) * 0.01;
      const yTrue = trueSlope * x;
      const noise = (Math.random() - 0.5) * 2 * noiseLevel * 0.02;
      points.push({ x, y: yTrue + noise });
    }
    return points;
  }, [noiseLevel]);
  
  const [dataPoints, setDataPoints] = useState<Array<{ x: number; y: number }>>(baseDataPoints);
  
  // 重置数据点
  React.useEffect(() => {
    setDataPoints(baseDataPoints);
  }, [baseDataPoints]);

  // 动态计算OLS和TLS回归系数
  const { olsSlope, olsIntercept, tlsSlope, tlsIntercept, rSquared } = useMemo(() => {
    const n = dataPoints.length;
    const sumX = dataPoints.reduce((sum, p) => sum + p.x, 0);
    const sumY = dataPoints.reduce((sum, p) => sum + p.y, 0);
    const sumXY = dataPoints.reduce((sum, p) => sum + p.x * p.y, 0);
    const sumX2 = dataPoints.reduce((sum, p) => sum + p.x * p.x, 0);
    const sumY2 = dataPoints.reduce((sum, p) => sum + p.y * p.y, 0);
    
    const meanX = sumX / n;
    const meanY = sumY / n;
    
    // OLS回归
    const olsSlope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const olsIntercept = meanY - olsSlope * meanX;
    
    // TLS回归（通过PCA）
    const varX = sumX2 / n - meanX * meanX;
    const varY = sumY2 / n - meanY * meanY;
    const covXY = sumXY / n - meanX * meanY;
    
    const lambda = (varX - varY + Math.sqrt((varX - varY) ** 2 + 4 * covXY ** 2)) / 2;
    const tlsSlope = (lambda - varX + Math.sqrt((lambda - varX) ** 2 + covXY ** 2)) / covXY || 
                     covXY / (lambda - varY + Math.sqrt((lambda - varY) ** 2 + covXY ** 2));
    const tlsIntercept = meanY - tlsSlope * meanX;
    
    // 计算R²
    const yPred = dataPoints.map(p => olsSlope * p.x + olsIntercept);
    const ssTot = dataPoints.reduce((sum, p) => sum + (p.y - meanY) ** 2, 0);
    const ssRes = dataPoints.reduce((sum, p, i) => sum + (p.y - yPred[i]) ** 2, 0);
    const rSquared = 1 - ssRes / ssTot;
    
    return { olsSlope, olsIntercept, tlsSlope, tlsIntercept, rSquared };
  }, [dataPoints]);

  const getOLSY = (x: number) => olsSlope * x + olsIntercept;
  const getTLSY = (x: number) => tlsSlope * x + tlsIntercept;

  const getOLSDistance = (point: { x: number; y: number }) => {
    const yPred = getOLSY(point.x);
    return Math.abs(point.y - yPred);
  };

  const getTLSDistance = (point: { x: number; y: number }) => {
    const a = tlsSlope;
    const b = -1;
    const c = tlsIntercept;
    return Math.abs(a * point.x + b * point.y + c) / Math.sqrt(a * a + b * b);
  };

  const xRange = [-0.06, 0.08];
  
  // 优化动画步骤
  const optimizationSteps = [
    '初始猜测回归线',
    '计算每个点的残差',
    '最小化残差平方和',
    '收敛到最优解'
  ];
  
  // 播放优化动画
  const playOptimization = () => {
    setIsOptimizing(true);
    setOptimizationStep(0);
    const interval = setInterval(() => {
      setOptimizationStep(prev => {
        if (prev >= optimizationSteps.length - 1) {
          clearInterval(interval);
          setIsOptimizing(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
  };
  
  // 处理数据点拖拽
  const handlePointDrag = (index: number, newX: number, newY: number) => {
    const updatedPoints = [...dataPoints];
    updatedPoints[index] = { 
      x: Math.max(-0.06, Math.min(0.08, newX)), 
      y: Math.max(-0.08, Math.min(0.1, newY)) 
    };
    setDataPoints(updatedPoints);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📐</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">图1-4：OLS vs TLS 交互式回归对比</h3>
            <p className="text-slate-500">拖动数据点、调整噪声、观察残差变化</p>
          </div>
        </div>
      </div>
      
      {/* 控制面板 */}
      <div className="mb-6 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-300">
          <label className="block text-sm font-bold text-amber-900 mb-2">
            🎚️ 噪声强度：{noiseLevel.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="2"
            step="0.1"
            value={noiseLevel}
            onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
            className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="text-xs text-amber-700 mt-2">
            调整噪声观察OLS与TLS斜率差异变化
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
          <div className="text-sm font-bold text-green-900 mb-2">🎬 优化过程演示</div>
          <button
            onClick={playOptimization}
            disabled={isOptimizing}
            className={`w-full px-4 py-2 rounded-lg font-semibold transition-all ${
              isOptimizing
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700 shadow-md'
            }`}
          >
            {isOptimizing ? `步骤 ${optimizationStep + 1}/${optimizationSteps.length}` : '▶ 播放优化动画'}
          </button>
          {isOptimizing && (
            <div className="text-xs text-green-700 mt-2 text-center">
              {optimizationSteps[optimizationStep]}
            </div>
          )}
        </div>
        
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-4 border-2 border-indigo-300">
          <div className="text-sm font-bold text-indigo-900 mb-2">🎯 显示选项</div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showResiduals}
                onChange={(e) => setShowResiduals(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-indigo-900">显示残差线</span>
            </label>
            <button
              onClick={() => setDataPoints(baseDataPoints)}
              className="w-full px-3 py-1 bg-indigo-600 text-white rounded text-sm font-semibold hover:bg-indigo-700"
            >
              🔄 重置数据点
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setShowOLS(!showOLS)}
          className={`px-4 py-2 rounded-lg transition-all ${
            showOLS
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          🔵 OLS（普通最小二乘）
        </button>
        <button
          onClick={() => setShowTLS(!showTLS)}
          className={`px-4 py-2 rounded-lg transition-all ${
            showTLS
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          🟣 TLS（全最小二乘）
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl p-6 border-2 border-blue-200">
          <div className="text-center mb-4">
            <h4 className="text-lg font-bold text-blue-800">OLS：仅考虑纵向误差</h4>
            <p className="text-sm text-blue-600">最小化 Σ(y - ŷ)²</p>
          </div>
          <svg width="100%" height="350" viewBox="0 0 400 350" className="bg-white rounded-lg">
            <defs>
              <marker id="arrow-ols" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
              </marker>
            </defs>

            <line x1="200" y1="50" x2="200" y2="300" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="175" x2="350" y2="175" stroke="#cbd5e1" strokeWidth="2" />

            {showOLS && (
              <line
                x1="50"
                y1={175 - getOLSY(xRange[0]) * 2000}
                x2="350"
                y2={175 - getOLSY(xRange[1]) * 2000}
                stroke="#3b82f6"
                strokeWidth="3"
                opacity="0.8"
              />
            )}

            {dataPoints.map((point, idx) => {
              const cx = 200 + point.x * 2000;
              const cy = 175 - point.y * 2000;
              const yPred = getOLSY(point.x);
              const cyPred = 175 - yPred * 2000;
              const residual = getOLSDistance(point);

              return (
                <g key={idx}>
                  {showOLS && showResiduals && (
                    <motion.line
                      x1={cx}
                      y1={cy}
                      x2={cx}
                      y2={cyPred}
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeDasharray="4,4"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: isOptimizing && optimizationStep >= 1 ? 1 : 0 }}
                      transition={{ delay: idx * 0.05 }}
                    />
                  )}
                  <motion.circle 
                    cx={cx} 
                    cy={cy} 
                    r="6" 
                    fill="#1e293b" 
                    stroke="#fff" 
                    strokeWidth="2"
                    whileHover={{ scale: 1.5, fill: "#3b82f6" }}
                    animate={{
                      scale: isOptimizing && optimizationStep >= 1 ? [1, 1.3, 1] : 1
                    }}
                    transition={{ delay: idx * 0.05, duration: 0.5 }}
                    style={{ cursor: 'grab' }}
                    onMouseDown={() => setDraggedPoint(idx)}
                  />
                  {showResiduals && (
                    <text 
                      x={cx + 10} 
                      y={cy - 10} 
                      className="text-[10px] fill-red-600 font-mono"
                    >
                      {(residual * 1000).toFixed(1)}
                    </text>
                  )}
                </g>
              );
            })}

            <text x="360" y="180" className="text-xs fill-slate-600">x</text>
            <text x="205" y="45" className="text-xs fill-slate-600">y</text>
          </svg>
          <div className="mt-4 text-sm text-slate-700 space-y-1">
            <div><strong>回归方程：</strong>y = {olsSlope.toFixed(4)}x + {olsIntercept.toFixed(5)}</div>
            <div><strong>R²：</strong>{rSquared.toFixed(4)}</div>
            <div><strong>特点：</strong>仅最小化y方向残差，假设x无误差</div>
            <div className="text-xs text-slate-500">✅ 适用于：x为自变量且无测量误差</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-slate-50 rounded-xl p-6 border-2 border-purple-200">
          <div className="text-center mb-4">
            <h4 className="text-lg font-bold text-purple-800">TLS：考虑正交距离</h4>
            <p className="text-sm text-purple-600">最小化 Σd²（垂直距离）</p>
          </div>
          <svg width="100%" height="350" viewBox="0 0 400 350" className="bg-white rounded-lg">
            <defs>
              <marker id="arrow-tls" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#9333ea" />
              </marker>
            </defs>

            <line x1="200" y1="50" x2="200" y2="300" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="175" x2="350" y2="175" stroke="#cbd5e1" strokeWidth="2" />

            {showTLS && (
              <line
                x1="50"
                y1={175 - getTLSY(xRange[0]) * 2000}
                x2="350"
                y2={175 - getTLSY(xRange[1]) * 2000}
                stroke="#9333ea"
                strokeWidth="3"
                opacity="0.8"
              />
            )}

            {dataPoints.map((point, idx) => {
              const cx = 200 + point.x * 2000;
              const cy = 175 - point.y * 2000;
              
              const a = tlsSlope;
              const b = -1;
              const c = tlsIntercept;
              const denom = a * a + b * b;
              const projX = (b * (b * point.x - a * point.y) - a * c) / denom;
              const projY = (a * (-b * point.x + a * point.y) - b * c) / denom;
              const cxProj = 200 + projX * 2000;
              const cyProj = 175 - projY * 2000;
              const distance = getTLSDistance(point);

              return (
                <g key={idx}>
                  {showTLS && showResiduals && (
                    <motion.line
                      x1={cx}
                      y1={cy}
                      x2={cxProj}
                      y2={cyProj}
                      stroke="#f97316"
                      strokeWidth="2"
                      strokeDasharray="4,4"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: isOptimizing && optimizationStep >= 1 ? 1 : 0 }}
                      transition={{ delay: idx * 0.05 }}
                    />
                  )}
                  <motion.circle 
                    cx={cx} 
                    cy={cy} 
                    r="6" 
                    fill="#1e293b" 
                    stroke="#fff" 
                    strokeWidth="2"
                    whileHover={{ scale: 1.5, fill: "#9333ea" }}
                    animate={{
                      scale: isOptimizing && optimizationStep >= 1 ? [1, 1.3, 1] : 1
                    }}
                    transition={{ delay: idx * 0.05, duration: 0.5 }}
                    style={{ cursor: 'grab' }}
                  />
                  {showResiduals && (
                    <text 
                      x={cx + 10} 
                      y={cy - 10} 
                      className="text-[10px] fill-orange-600 font-mono"
                    >
                      {(distance * 1000).toFixed(1)}
                    </text>
                  )}
                </g>
              );
            })}

            <text x="360" y="180" className="text-xs fill-slate-600">x</text>
            <text x="205" y="45" className="text-xs fill-slate-600">y</text>
          </svg>
          <div className="mt-4 text-sm text-slate-700 space-y-1">
            <div><strong>回归方程：</strong>y = {tlsSlope.toFixed(4)}x + {tlsIntercept.toFixed(5)}</div>
            <div><strong>与PCA关系：</strong>TLS = PCA第二主成分方向</div>
            <div><strong>特点：</strong>最小化正交距离，x和y都有误差</div>
            <div className="text-xs text-slate-500">✅ 适用于：x和y都存在测量误差（如股票收益率）</div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-slate-50 rounded-lg p-4 border-2 border-slate-200">
          <div className="text-sm font-semibold text-slate-700 mb-2">📏 斜率差异</div>
          <div className="text-2xl font-bold text-blue-600">{olsSlope.toFixed(4)}</div>
          <div className="text-xs text-slate-500">vs</div>
          <div className="text-2xl font-bold text-purple-600">{tlsSlope.toFixed(4)}</div>
          <div className="text-xs text-slate-600 mt-2">
            TLS斜率更陡（{((tlsSlope / olsSlope - 1) * 100).toFixed(1)}% 差异）
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 border-2 border-slate-200">
          <div className="text-sm font-semibold text-slate-700 mb-2">🎯 平均误差</div>
          <div className="text-lg text-blue-600">
            OLS: {(dataPoints.reduce((sum, p) => sum + getOLSDistance(p), 0) / dataPoints.length * 1000).toFixed(2)}
          </div>
          <div className="text-lg text-purple-600">
            TLS: {(dataPoints.reduce((sum, p) => sum + getTLSDistance(p), 0) / dataPoints.length * 1000).toFixed(2)}
          </div>
          <div className="text-xs text-slate-600 mt-2">单位：×10⁻³</div>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 border-2 border-slate-200">
          <div className="text-sm font-semibold text-slate-700 mb-2">🔑 关键区别</div>
          <div className="text-xs text-slate-600 space-y-1">
            <div>• OLS假设x无误差</div>
            <div>• TLS认为x、y都有误差</div>
            <div>• TLS与PCA主成分相关</div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <p className="text-sm text-blue-900">
            <strong>💡 核心洞察：</strong>当x存在测量误差时，OLS会低估真实斜率。
            TLS通过PCA找到数据的主方向，更适合x、y都有误差的情况（如股票收益率分析）。
          </p>
        </div>
        
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
          <p className="text-sm text-amber-900">
            <strong>🎮 交互提示：</strong>
            • 拖动数据点观察回归线实时变化
            • 调整噪声强度观察OLS与TLS差异
            • 点击"播放优化动画"查看残差最小化过程
            • 残差数值实时显示在数据点旁（单位：×10⁻³）
          </p>
        </div>
      </div>
    </div>
  );
};

export default OLSvsTLSComparison;
