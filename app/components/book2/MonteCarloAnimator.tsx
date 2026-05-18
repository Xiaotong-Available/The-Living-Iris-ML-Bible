'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

const MonteCarloAnimator = () => {
  const [points, setPoints] = useState<{ x: number; y: number; inside: boolean }[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [targetPoints, setTargetPoints] = useState(1000);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const insideCount = points.filter(p => p.inside).length;
  const piEstimate = points.length > 0 ? (4 * insideCount) / points.length : 0;
  const error = Math.abs(piEstimate - Math.PI);
  const errorPercent = (error / Math.PI) * 100;

  // 生成随机点
  const generatePoint = () => {
    const x = Math.random() * 2 - 1;
    const y = Math.random() * 2 - 1;
    const inside = x * x + y * y <= 1;
    return { x, y, inside };
  };

  // 播放/暂停控制
  useEffect(() => {
    if (isPlaying && currentStep < targetPoints) {
      const interval = setInterval(() => {
        const newPoint = generatePoint();
        setPoints(prev => [...prev, newPoint]);
        setCurrentStep(prev => prev + 1);
      }, 100 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    } else if (currentStep >= targetPoints) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, targetPoints, speed]);

  const handleReset = () => {
    setIsPlaying(false);
    setPoints([]);
    setCurrentStep(0);
  };

  const handlePlay = () => {
    if (currentStep >= targetPoints) {
      handleReset();
    }
    setIsPlaying(true);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎲 蒙特卡洛动画器（Monte Carlo Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察随机撒点过程，理解统计估算原理
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 正方形边界 */}
                <rect x={0} y={0} width={400} height={400} fill="#f8fafc" />
                
                {/* 单位圆 */}
                <circle cx={200} cy={200} r={180} fill="none" stroke="#64748b" strokeWidth={2} />
                
                {/* 数据点（动画进入） */}
                <AnimatePresence>
                  {points.map((point, i) => {
                    const x = (point.x + 1) * 180 + 20;
                    const y = (1 - point.y) * 180 + 20;
                    return (
                      <motion.circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={2}
                        fill={point.inside ? '#3b82f6' : '#f59e0b'}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.6 }}
                        transition={{ duration: 0.2 }}
                      />
                    );
                  })}
                </AnimatePresence>

                {/* 当前撒点位置高亮 */}
                {isPlaying && points.length > 0 && (
                  <motion.circle
                    cx={(points[points.length - 1].x + 1) * 180 + 20}
                    cy={(1 - points[points.length - 1].y) * 180 + 20}
                    r={8}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth={2}
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </svg>

              {/* 进度指示器 */}
              <div className="absolute top-2 left-2 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                步骤: {currentStep} / {targetPoints}
              </div>
            </div>

            {/* 控制面板 */}
            <div className="p-4 bg-slate-50 rounded-lg space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlay}
                  disabled={isPlaying}
                  className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  {currentStep >= targetPoints ? '🔄 重新开始' : isPlaying ? '⏸ 播放中...' : '▶️ 播放'}
                </button>
                <button
                  onClick={() => setIsPlaying(false)}
                  disabled={!isPlaying}
                  className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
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
                  max="5"
                  step="0.5"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>目标点数</span>
                  <span>{targetPoints}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="100"
                  value={targetPoints}
                  onChange={(e) => setTargetPoints(parseInt(e.target.value))}
                  disabled={isPlaying || currentStep > 0}
                  className="w-full"
                />
              </div>
            </div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🔍 观察要点</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 注意蓝色点（圆内）和橙色点（圆外）的比例</li>
                <li>• 观察π估计值如何随点数增加而收敛</li>
                <li>• 点数越多，估计越准确（误差↓）</li>
                <li>• 暂停后可以仔细查看当前状态</li>
              </ul>
            </div>
          </div>

          {/* 统计和分析区域 */}
          <div className="space-y-4">
            {/* 实时统计 */}
            <motion.div
              key={`stats-${currentStep}`}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-300"
            >
              <h4 className="font-bold text-blue-900 mb-4 text-lg">📊 实时统计</h4>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <span className="text-slate-700">总点数</span>
                  <span className="text-2xl font-bold text-slate-900">{points.length}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-blue-100 rounded-lg">
                  <span className="text-blue-800">圆内点数</span>
                  <span className="text-2xl font-bold text-blue-900">{insideCount}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-orange-100 rounded-lg">
                  <span className="text-orange-800">圆外点数</span>
                  <span className="text-2xl font-bold text-orange-900">{points.length - insideCount}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-green-100 rounded-lg">
                  <span className="text-green-800">圆内比例</span>
                  <span className="text-2xl font-bold text-green-900">
                    {points.length > 0 ? ((insideCount / points.length) * 100).toFixed(2) : 0}%
                  </span>
                </div>
              </div>
            </motion.div>

            {/* π估计 */}
            <motion.div
              key={`pi-${piEstimate.toFixed(5)}`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`p-6 rounded-xl border-2 ${
                points.length > 0 && errorPercent < 1
                  ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-400'
                  : points.length > 0 && errorPercent < 5
                  ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-400'
                  : 'bg-gradient-to-br from-red-50 to-rose-50 border-red-400'
              }`}
            >
              <h4 className="font-bold text-slate-900 mb-4 text-lg">🎯 π 估计值</h4>
              
              <div className="text-center mb-4">
                <div className="text-5xl font-bold text-slate-900 mb-2">
                  {piEstimate.toFixed(5)}
                </div>
                <div className="text-sm text-slate-600">
                  真实值: π = 3.14159...
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between p-2 bg-white/70 rounded">
                  <span>绝对误差</span>
                  <span className="font-mono">{error.toFixed(5)}</span>
                </div>
                <div className="flex justify-between p-2 bg-white/70 rounded">
                  <span>相对误差</span>
                  <span className="font-mono">{errorPercent.toFixed(2)}%</span>
                </div>
              </div>

              <div className="mt-3 p-3 bg-white/50 rounded text-xs">
                <strong>计算公式：</strong>
                <div className="font-mono mt-1">
                  π ≈ 4 × (圆内点数 / 总点数)
                  <br/>
                  π ≈ 4 × ({insideCount} / {points.length})
                  <br/>
                  π ≈ {piEstimate.toFixed(5)}
                </div>
              </div>
            </motion.div>

            {/* 收敛性分析 */}
            {points.length > 50 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-indigo-50 rounded-lg"
              >
                <h4 className="font-semibold text-indigo-900 mb-2">📈 收敛性</h4>
                <div className="text-sm text-indigo-800 space-y-1">
                  <div>当前点数: {points.length}</div>
                  <div>误差: {errorPercent.toFixed(2)}%</div>
                  <div className="mt-2 p-2 bg-white rounded text-xs">
                    <strong>理论：</strong>误差 ∝ 1/√N
                    <br/>
                    点数×4 → 精度×2
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* 算法原理 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">📚 蒙特卡洛方法原理</h4>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">1️⃣</div>
              <div className="font-semibold text-slate-800 mb-1">生成随机点</div>
              <div className="text-sm text-slate-600">
                在[-1,1]×[-1,1]正方形内均匀撒点
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">2️⃣</div>
              <div className="font-semibold text-slate-800 mb-1">判断内外</div>
              <div className="text-sm text-slate-600">
                计算距离: d = √(x²+y²)
                <br/>
                若 d ≤ 1 则在圆内
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">3️⃣</div>
              <div className="font-semibold text-slate-800 mb-1">统计估算</div>
              <div className="text-sm text-slate-600">
                π ≈ 4 × (圆内点数 / 总点数)
              </div>
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg">
            <h5 className="font-semibold text-blue-900 mb-2">🎓 为什么这个方法有效？</h5>
            <div className="text-sm text-blue-800 space-y-1">
              <div>• 圆面积 = π × r² = π × 1² = π</div>
              <div>• 正方形面积 = (2r)² = 4</div>
              <div>• 圆/正方形面积比 = π/4</div>
              <div>• 均匀撒点时，圆内点数比例 ≈ π/4</div>
              <div>• 因此：π ≈ 4 × (圆内点数/总点数)</div>
            </div>
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">Python绘图代码（蒙特卡洛模拟）</div>
          <pre>{`# 蒙特卡洛方法估计π（使用scatter绘图）
import matplotlib.pyplot as plt
import numpy as np

# 生成随机点
n_points = 10000
x = np.random.uniform(-1, 1, n_points)
y = np.random.uniform(-1, 1, n_points)

# 判断是否在单位圆内
inside = (x**2 + y**2) <= 1

# 创建图形
fig, ax = plt.subplots(figsize=(6, 6))

# 绘制圆内的点（蓝色）
plt.scatter(x[inside], y[inside], 
           c='#3b82f6', s=1, alpha=0.6, label='圆内')

# 绘制圆外的点（红色）
plt.scatter(x[~inside], y[~inside], 
           c='#ef4444', s=1, alpha=0.6, label='圆外')

# 绘制单位圆
circle = plt.Circle((0, 0), 1, 
                    color='gray', 
                    fill=False, 
                    linewidth=2)
ax.add_patch(circle)

# 估计π
pi_estimate = 4 * np.sum(inside) / n_points
error = abs(pi_estimate - np.pi)

# 添加标题和标签
plt.title(f'蒙特卡洛估计π\\n'
         f'π ≈ {pi_estimate:.6f} (误差: {error:.6f})', 
         fontsize=12)
plt.xlabel('X')
plt.ylabel('Y')
plt.axis('equal')
plt.grid(True, alpha=0.3)
plt.legend(loc='upper right')

plt.xlim(-1.1, 1.1)
plt.ylim(-1.1, 1.1)
plt.show()

# 关键学习点：
# 1. scatter()绘制大量散点：用c参数控制颜色
# 2. 布尔索引：inside和~inside分离数据
# 3. 蒙特卡洛方法：随机采样估计π
# 4. 样本量越大，估计越准确`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default MonteCarloAnimator;
