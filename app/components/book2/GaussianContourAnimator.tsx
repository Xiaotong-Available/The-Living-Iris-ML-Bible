'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

const GaussianContourAnimator = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [sigma1, setSigma1] = useState(1);
  const [sigma2, setSigma2] = useState(1);
  const [correlation, setCorrelation] = useState(0);
  const [showEllipse, setShowEllipse] = useState(true);
  const [contourLevels, setContourLevels] = useState(5);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalSteps = 60;

  // 计算协方差矩阵
  const covarianceMatrix = useMemo(() => {
    const cov12 = correlation * sigma1 * sigma2;
    return {
      c11: sigma1 * sigma1,
      c12: cov12,
      c21: cov12,
      c22: sigma2 * sigma2
    };
  }, [sigma1, sigma2, correlation]);

  // 计算多元高斯概率密度
  const gaussianPDF = (x: number, y: number) => {
    const { c11, c12, c22 } = covarianceMatrix;
    const det = c11 * c22 - c12 * c12;
    
    if (det <= 0) return 0;
    
    const invC11 = c22 / det;
    const invC12 = -c12 / det;
    const invC22 = c11 / det;
    
    const exponent = -0.5 * (invC11 * x * x + 2 * invC12 * x * y + invC22 * y * y);
    return Math.exp(exponent) / (2 * Math.PI * Math.sqrt(det));
  };

  // 生成等高线椭圆
  const ellipsePoints = useMemo(() => {
    const levels = Array.from({ length: contourLevels }, (_, i) => 
      0.5 + i * 0.5
    );
    
    const ellipses: Array<{level: number, points: Array<{x: number, y: number}>}> = [];
    
    levels.forEach(k => {
      const points: Array<{x: number, y: number}> = [];
      
      for (let angle = 0; angle <= 2 * Math.PI; angle += 0.05) {
        // 椭圆参数方程（考虑旋转）
        const { c11, c12, c22 } = covarianceMatrix;
        
        // 特征值和特征向量（简化计算）
        const trace = c11 + c22;
        const det = c11 * c22 - c12 * c12;
        const lambda1 = (trace + Math.sqrt(trace * trace - 4 * det)) / 2;
        const lambda2 = (trace - Math.sqrt(trace * trace - 4 * det)) / 2;
        
        const theta = c12 === 0 ? 0 : Math.atan2(lambda1 - c11, c12);
        
        const a = k * Math.sqrt(lambda1);
        const b = k * Math.sqrt(lambda2);
        
        const x = a * Math.cos(angle) * Math.cos(theta) - b * Math.sin(angle) * Math.sin(theta);
        const y = a * Math.cos(angle) * Math.sin(theta) + b * Math.sin(angle) * Math.cos(theta);
        
        points.push({ x, y });
      }
      
      ellipses.push({ level: k, points });
    });
    
    return ellipses;
  }, [covarianceMatrix, contourLevels]);

  // 采样点（动画展示）
  const samplePoints = useMemo(() => {
    const points: Array<{x: number, y: number, z: number}> = [];
    const visibleCount = Math.floor((currentStep / totalSteps) * 100);
    
    for (let i = 0; i < visibleCount; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const r = Math.sqrt(-2 * Math.log(Math.random()));
      
      const z1 = r * Math.cos(angle);
      const z2 = r * Math.sin(angle);
      
      const x = sigma1 * z1;
      const y = sigma2 * (correlation * z1 + Math.sqrt(1 - correlation * correlation) * z2);
      const z = gaussianPDF(x, y);
      
      points.push({ x, y, z });
    }
    
    return points;
  }, [currentStep, sigma1, sigma2, correlation, totalSteps]);

  // 播放动画
  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const interval = setInterval(() => {
        setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      }, 50 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed, totalSteps]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const handlePlay = () => {
    if (currentStep >= totalSteps) {
      handleReset();
    }
    setIsPlaying(true);
  };

  // 坐标转换
  const scalePoint = (x: number, y: number) => {
    const scale = 50;
    return {
      x: 200 + x * scale,
      y: 200 - y * scale
    };
  };

  // 获取颜色
  const getEllipseColor = (index: number) => {
    const hue = 200 - (index / contourLevels) * 80;
    return `hsl(${hue}, 70%, 60%)`;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>📈 三元高斯分布动画器（Gaussian Contour Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察多元正态分布的等高线和样本生成
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 坐标轴 */}
                <line x1={50} y1={200} x2={350} y2={200} stroke="#cbd5e1" strokeWidth={2} />
                <line x1={200} y1={50} x2={200} y2={350} stroke="#cbd5e1" strokeWidth={2} />
                <text x={360} y={205} fontSize={12} fill="#64748b">x</text>
                <text x={195} y={40} fontSize={12} fill="#64748b">y</text>

                {/* 等高线椭圆 */}
                {showEllipse && ellipsePoints.map((ellipse, i) => {
                  const scaledPoints = ellipse.points.map(p => scalePoint(p.x, p.y));
                  return (
                    <motion.polyline
                      key={`ellipse-${i}`}
                      points={scaledPoints.map(p => `${p.x},${p.y}`).join(' ')}
                      fill="none"
                      stroke={getEllipseColor(i)}
                      strokeWidth={2}
                      opacity={0.6}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    />
                  );
                })}

                {/* 采样点 */}
                {samplePoints.map((point, i) => {
                  const scaled = scalePoint(point.x, point.y);
                  return (
                    <motion.circle
                      key={`sample-${i}`}
                      cx={scaled.x}
                      cy={scaled.y}
                      r={2}
                      fill="#3b82f6"
                      opacity={0.6}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  );
                })}

                {/* 标题 */}
                <text x={200} y={30} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#1e293b">
                  三元高斯分布等高线
                </text>
              </svg>

              {/* 进度指示器 */}
              <div className="absolute top-2 right-2 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                {currentStep}/{totalSteps}
              </div>
            </div>

            {/* 控制面板 */}
            <div className="p-4 bg-slate-50 rounded-lg space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlay}
                  disabled={isPlaying}
                  className="flex-1 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  {isPlaying ? '⏸ 生成中...' : currentStep >= totalSteps ? '🔄 重新开始' : '▶️ 播放'}
                </button>
                <button
                  onClick={() => setIsPlaying(false)}
                  disabled={!isPlaying}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  ⏸ 暂停
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
                >
                  🔄 重置
                </button>
              </div>

              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>速度</span>
                  <span>{speed}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* 观察要点 */}
            <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg">
              <h4 className="font-semibold text-emerald-900 mb-2">👀 观察要点</h4>
              <ul className="space-y-1 text-sm text-emerald-800">
                <li>• 等高线为椭圆形状</li>
                <li>• 采样点逐个生成，围绕中心分布</li>
                <li>• 相关性影响椭圆的倾斜角度</li>
                <li>• σ₁、σ₂决定椭圆的长短轴</li>
              </ul>
            </div>
          </div>

          {/* 参数和分析 */}
          <div className="space-y-4">
            {/* 分布参数 */}
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-300">
              <h4 className="font-bold text-emerald-900 mb-3 text-lg">📊 分布参数</h4>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>标准差 σ₁</span>
                    <span className="font-mono">{sigma1.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.25"
                    value={sigma1}
                    onChange={(e) => {
                      setSigma1(parseFloat(e.target.value));
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>标准差 σ₂</span>
                    <span className="font-mono">{sigma2.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.25"
                    value={sigma2}
                    onChange={(e) => {
                      setSigma2(parseFloat(e.target.value));
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>相关系数 ρ</span>
                    <span className="font-mono">{correlation.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="-0.9"
                    max="0.9"
                    step="0.1"
                    value={correlation}
                    onChange={(e) => {
                      setCorrelation(parseFloat(e.target.value));
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 等高线层数 */}
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>等高线层数</span>
                <span className="font-mono">{contourLevels}</span>
              </div>
              <input
                type="range"
                min="3"
                max="8"
                step="1"
                value={contourLevels}
                onChange={(e) => setContourLevels(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            {/* 显示选项 */}
            <div>
              <button
                onClick={() => setShowEllipse(!showEllipse)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showEllipse ? 'bg-teal-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showEllipse ? '✓ 显示等高线' : '○ 显示等高线'}
              </button>
            </div>

            {/* 协方差矩阵 */}
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">📐 协方差矩阵</h4>
              <div className="text-sm text-purple-800 space-y-2">
                <div className="p-2 bg-white rounded font-mono text-xs">
                  Σ = [{covarianceMatrix.c11.toFixed(2)}, {covarianceMatrix.c12.toFixed(2)}]
                  <br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;[{covarianceMatrix.c21.toFixed(2)}, {covarianceMatrix.c22.toFixed(2)}]
                </div>
                <div className="text-xs">
                  对角元素：方差
                  <br/>
                  非对角元素：协方差
                </div>
              </div>
            </div>

            {/* 椭圆特性 */}
            <div className="p-4 bg-indigo-50 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-2">🎯 椭圆特性</h4>
              <div className="text-sm text-indigo-800 space-y-1 text-xs">
                <div>• <strong>长轴</strong>：最大方差方向</div>
                <div>• <strong>短轴</strong>：最小方差方向</div>
                <div>• <strong>倾斜角</strong>：由相关系数决定</div>
                <div>• <strong>面积</strong>：与行列式相关</div>
              </div>
            </div>

            {/* 统计信息 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📊 统计信息</h4>
              <div className="text-sm text-amber-800 space-y-1">
                <div>样本数: {samplePoints.length}</div>
                <div>均值: (0, 0)</div>
                <div>协方差: {(correlation * sigma1 * sigma2).toFixed(2)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">🎓 多元高斯分布理论</h4>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">📈</div>
              <div className="font-semibold text-slate-800 mb-1">概率密度函数</div>
              <div className="text-sm text-slate-600 text-xs">
                二元高斯分布的概率密度函数由均值向量μ和协方差矩阵Σ完全决定。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">⭕</div>
              <div className="font-semibold text-slate-800 mb-1">等高线椭圆</div>
              <div className="text-sm text-slate-600 text-xs">
                等概率密度曲线是椭圆，方程为(x-μ)ᵀΣ⁻¹(x-μ)=k²。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🔄</div>
              <div className="font-semibold text-slate-800 mb-1">相关性</div>
              <div className="text-sm text-slate-600 text-xs">
                ρ=0时椭圆轴对齐坐标轴，ρ≠0时椭圆倾斜，反映变量相关性。
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-50 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动画观察多元高斯分布的样本生成过程。
            理解协方差矩阵如何决定等高线椭圆的形状和方向。
          </div>
        </div>

        {/* Python代码 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">Python实现</div>
          <pre>{`import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import multivariate_normal

# 参数
mu = np.array([0, 0])
sigma1, sigma2 = ${sigma1}, ${sigma2}
rho = ${correlation}

# 协方差矩阵
cov = np.array([[sigma1**2, rho*sigma1*sigma2],
                [rho*sigma1*sigma2, sigma2**2]])

# 生成网格
x = np.linspace(-4, 4, 100)
y = np.linspace(-4, 4, 100)
X, Y = np.meshgrid(x, y)
pos = np.dstack((X, Y))

# 计算概率密度
rv = multivariate_normal(mu, cov)
Z = rv.pdf(pos)

# 绘制等高线
plt.figure(figsize=(8, 8))
plt.contour(X, Y, Z, levels=${contourLevels})

# 生成样本
samples = rv.rvs(size=100)
plt.scatter(samples[:, 0], samples[:, 1], alpha=0.5)

plt.xlabel('X')
plt.ylabel('Y')
plt.title('三元高斯分布等高线')
plt.axis('equal')
plt.grid(True, alpha=0.3)
plt.show()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default GaussianContourAnimator;
