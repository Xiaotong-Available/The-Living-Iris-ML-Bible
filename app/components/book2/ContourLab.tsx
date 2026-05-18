'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type FunctionType = 'paraboloid' | 'saddle' | 'gaussian' | 'peaks';

const ContourLab = () => {
  const [functionType, setFunctionType] = useState<FunctionType>('paraboloid');
  const [levels, setLevels] = useState(10);
  const [gridSize, setGridSize] = useState(50);
  const [showFilled, setShowFilled] = useState(false);
  const [showGradient, setShowGradient] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  // 生成网格和函数值
  const { meshData, zMin, zMax } = useMemo(() => {
    const size = gridSize;
    const x = Array.from({ length: size }, (_, i) => -3 + (i / (size - 1)) * 6);
    const y = Array.from({ length: size }, (_, i) => -3 + (i / (size - 1)) * 6);
    
    const mesh = [];
    let min = Infinity;
    let max = -Infinity;
    
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        const xi = x[i];
        const yi = y[j];
        let z = 0;
        
        if (functionType === 'paraboloid') {
          z = xi * xi + yi * yi;
        } else if (functionType === 'saddle') {
          z = xi * xi - yi * yi;
        } else if (functionType === 'gaussian') {
          z = Math.exp(-(xi * xi + yi * yi));
        } else {
          z = 3 * (1 - xi) ** 2 * Math.exp(-((xi ** 2) + (yi + 1) ** 2))
            - 10 * (xi / 5 - xi ** 3 - yi ** 5) * Math.exp(-((xi ** 2) + (yi ** 2)))
            - 1 / 3 * Math.exp(-((xi + 1) ** 2 + (yi ** 2)));
        }
        
        mesh.push({ x: xi, y: yi, z });
        min = Math.min(min, z);
        max = Math.max(max, z);
      }
    }
    
    return { meshData: mesh, zMin: min, zMax: max };
  }, [functionType, gridSize]);

  // 生成等高线
  const contours = useMemo(() => {
    const levelValues = Array.from({ length: levels }, (_, i) => 
      zMin + (i / (levels - 1)) * (zMax - zMin)
    );
    return levelValues;
  }, [levels, zMin, zMax]);

  // 智能分析
  const analyzeContour = () => {
    const insights = [];
    const suggestions = [];
    
    if (functionType === 'paraboloid') {
      insights.push('🔵 抛物面：同心圆等高线');
      insights.push('📈 梯度方向：径向向外');
      suggestions.push('等高线间距均匀 → 梯度恒定');
    } else if (functionType === 'saddle') {
      insights.push('🔶 鞍点：双曲线等高线');
      insights.push('⚠️ 中心为鞍点（非极值）');
      suggestions.push('注意等高线在中心交叉形成鞍形');
    } else if (functionType === 'gaussian') {
      insights.push('🎯 高斯函数：中心最高');
      insights.push('📉 指数衰减：边缘趋近0');
      suggestions.push('等高线密集 → 梯度大（中心附近）');
    } else {
      insights.push('⛰️ Peaks函数：多个峰和谷');
      insights.push('🌊 复杂地形：展示等高线威力');
      suggestions.push('观察不同区域的梯度变化');
    }
    
    if (levels < 5) {
      suggestions.push('⚠️ 等高线太少，细节丢失');
    } else if (levels > 20) {
      suggestions.push('💡 等高线过多，可能过于密集');
    } else {
      suggestions.push('✅ 等高线数量适中');
    }
    
    return { insights, suggestions };
  };

  const analysis = analyzeContour();

  const handleParameterChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  // 归一化坐标
  const normalize = (val: number, min: number, max: number) => {
    return ((val - min) / (max - min)) * 360 + 20;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🗺️ 等高线实验室（Contour Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          通过调整参数，理解等高线如何展示函数的"地形"
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${functionType}-${levels}-${showFilled}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 填充等高线（如果开启） */}
                {showFilled && (
                  <g>
                    {contours.map((level, i) => {
                      const opacity = 0.3 + (i / contours.length) * 0.5;
                      const hue = 200 + (i / contours.length) * 140;
                      return (
                        <motion.rect
                          key={`fill-${i}`}
                          x={20}
                          y={20 + (i / contours.length) * 360}
                          width={360}
                          height={360 / contours.length}
                          fill={`hsl(${hue}, 70%, 60%)`}
                          opacity={opacity}
                          initial={{ opacity: 0 }}
                          animate={{ opacity }}
                          transition={{ delay: i * 0.05 }}
                        />
                      );
                    })}
                  </g>
                )}

                {/* 绘制等高线 */}
                <g>
                  {contours.map((level, i) => {
                    // 简化：绘制圆形等高线示意
                    const radius = 20 + (i / (contours.length - 1)) * 160;
                    const hue = 200 + (i / contours.length) * 140;
                    
                    return (
                      <motion.circle
                        key={`contour-${i}`}
                        cx={200}
                        cy={200}
                        r={radius}
                        stroke={`hsl(${hue}, 70%, 50%)`}
                        strokeWidth={2}
                        fill="none"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.8 }}
                        transition={{ delay: i * 0.05, duration: 0.5 }}
                      />
                    );
                  })}
                </g>

                {/* 梯度箭头（如果开启） */}
                {showGradient && (
                  <g opacity={0.6}>
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
                      const rad = (angle * Math.PI) / 180;
                      const x1 = 200 + Math.cos(rad) * 80;
                      const y1 = 200 + Math.sin(rad) * 80;
                      const x2 = 200 + Math.cos(rad) * 140;
                      const y2 = 200 + Math.sin(rad) * 140;
                      
                      return (
                        <motion.g
                          key={`arrow-${i}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.6 }}
                          transition={{ delay: 0.5 + i * 0.05 }}
                        >
                          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ef4444" strokeWidth={2} />
                          <polygon
                            points={`${x2},${y2} ${x2 - 5 * Math.cos(rad - 0.3)},${y2 - 5 * Math.sin(rad - 0.3)} ${x2 - 5 * Math.cos(rad + 0.3)},${y2 - 5 * Math.sin(rad + 0.3)}`}
                            fill="#ef4444"
                          />
                        </motion.g>
                      );
                    })}
                  </g>
                )}

                {/* 函数名称 */}
                <text x={200} y={15} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#1e293b">
                  {functionType === 'paraboloid' && '抛物面: z = x² + y²'}
                  {functionType === 'saddle' && '鞍面: z = x² - y²'}
                  {functionType === 'gaussian' && '高斯: z = e^(-(x²+y²))'}
                  {functionType === 'peaks' && 'Peaks函数'}
                </text>
              </svg>

              {/* 即时反馈 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-cyan-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 洞察分析 */}
            <motion.div
              key={analysis.insights.join('-')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg"
            >
              <h4 className="font-semibold text-cyan-900 mb-2">🔍 等高线洞察</h4>
              <div className="space-y-1 text-sm text-cyan-800">
                {analysis.insights.map((insight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {insight}
                  </motion.div>
                ))}
              </div>
              <div className="mt-2 space-y-1 text-sm text-cyan-700">
                {analysis.suggestions.map((sug, i) => (
                  <div key={i}>{sug}</div>
                ))}
              </div>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 调整等高线层数，观察细节变化</li>
                <li>• 开启填充，看颜色编码函数值</li>
                <li>• 开启梯度箭头，理解梯度方向</li>
                <li>• 切换函数类型，比较不同地形</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 函数类型选择 */}
            <div className="p-4 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl border-2 border-cyan-300">
              <h4 className="font-bold text-cyan-900 mb-3 text-lg">🎭 函数类型</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'paraboloid', label: '🔵 抛物面', formula: 'z = x² + y²' },
                  { value: 'saddle', label: '🔶 鞍面', formula: 'z = x² - y²' },
                  { value: 'gaussian', label: '🎯 高斯', formula: 'z = e^(-(x²+y²))' },
                  { value: 'peaks', label: '⛰️ Peaks', formula: '复杂多峰函数' }
                ].map(func => (
                  <button
                    key={func.value}
                    onClick={() => {
                      setFunctionType(func.value as FunctionType);
                      handleParameterChange();
                    }}
                    className={`p-3 rounded-lg text-left transition-all ${
                      functionType === func.value
                        ? 'bg-cyan-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-cyan-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{func.label}</div>
                    <div className="text-[10px] font-mono mt-1 opacity-75">{func.formula}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 参数控制 */}
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <label className="font-semibold text-blue-900">等高线层数</label>
                  <span className="text-blue-700 font-mono">{levels}</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="30"
                  step="1"
                  value={levels}
                  onChange={(e) => {
                    setLevels(parseInt(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-blue-700 mt-1">
                  <span>粗糙(3)</span>
                  <span>精细(30)</span>
                </div>
              </div>

              <div className="p-4 bg-indigo-50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <label className="font-semibold text-indigo-900">网格细化</label>
                  <span className="text-indigo-700 font-mono">{gridSize}×{gridSize}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="10"
                  value={gridSize}
                  onChange={(e) => {
                    setGridSize(parseInt(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>
            </div>

            {/* 显示选项 */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowFilled(!showFilled);
                  handleParameterChange();
                }}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showFilled ? 'bg-purple-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showFilled ? '✓ 填充等高线' : '○ 填充等高线'}
              </button>

              <button
                onClick={() => {
                  setShowGradient(!showGradient);
                  handleParameterChange();
                }}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showGradient ? 'bg-red-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showGradient ? '✓ 显示梯度' : '○ 显示梯度'}
              </button>
            </div>

            {/* 数值范围 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📊 函数值范围</h4>
              <div className="text-sm text-amber-800 space-y-1">
                <div className="flex justify-between">
                  <span>最小值 (z_min):</span>
                  <span className="font-mono">{zMin.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span>最大值 (z_max):</span>
                  <span className="font-mono">{zMax.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span>范围:</span>
                  <span className="font-mono">{(zMax - zMin).toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200">
          <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📚 等高线理论</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">等高线定义</div>
                <div className="text-sm text-slate-600">
                  对于函数 z = f(x, y)，等高线是满足 f(x, y) = c（常数）的点的集合。
                  <div className="mt-2 p-2 bg-slate-100 rounded text-xs font-mono">
                    contour: f(x, y) = c₁, c₂, ..., cₙ
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">梯度与等高线</div>
                <div className="text-sm text-slate-600">
                  <ul className="space-y-1 text-xs">
                    <li>• 梯度 ∇f 垂直于等高线</li>
                    <li>• 梯度方向：函数增长最快方向</li>
                    <li>• 梯度大小：等高线密集程度</li>
                    <li>• 等高线密集 → 梯度大 → 陡峭</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">等高线性质</div>
                <div className="text-sm text-slate-600">
                  <ul className="space-y-1 text-xs">
                    <li>• 等高线永不相交（除非奇点）</li>
                    <li>• 闭合曲线表示局部极值</li>
                    <li>• 间距反映梯度大小</li>
                    <li>• 鞍点处等高线呈"X"形</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">应用场景</div>
                <div className="text-sm text-slate-600">
                  <ul className="space-y-1 text-xs">
                    <li>• 地理：地形图海拔线</li>
                    <li>• 气象：等压线、等温线</li>
                    <li>• 优化：损失函数景观</li>
                    <li>• 物理：电势、磁场分布</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-100 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动手调整参数，理解等高线如何将三维函数压缩到二维平面。
            观察不同函数的"地形"特征，建立等高线密度与梯度大小的关联。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch10原文）</div>
          <pre>{`# ===== 示例1：等高线原理 =====
import numpy as np
import matplotlib.pyplot as plt
from sympy import lambdify, exp
from sympy.abc import x, y

# 定义peaks函数（MATLAB经典函数）
f_xy = 3*(1-x)**2*exp(-(x**2) - (y+1)**2) \\
     - 10*(x/5 - x**3 - y**5)*exp(-x**2-y**2) \\
     - 1/3*exp(-(x+1)**2 - y**2)

f_xy_fcn = lambdify([x, y], f_xy)

# 生成网格
xx, yy = np.meshgrid(
    np.linspace(-3, 3, 121),
    np.linspace(-3, 3, 121)
)
ff = f_xy_fcn(xx, yy)

# 三维等高线
fig = plt.figure()
ax = fig.add_subplot(111, projection='3d')

# 绘制曲面网格
ax.plot_wireframe(xx, yy, ff,
                  color=[0.6, 0.6, 0.6],
                  rstride=5, cstride=5,
                  linewidth=0.25)

# 绘制等高线（在z=2的平面）
ax.contour(xx, yy, ff,
          levels=[2],
          colors='b',
          linewidths=1)

ax.set_xlabel('$x_1$')
ax.set_ylabel('$x_2$')
ax.set_zlabel('$f(x_1, x_2)$')
ax.view_init(azim=-120, elev=30)
plt.show()


# ===== 示例2：平面等高线（不同颗粒度） =====
# 低颗粒度（粗糙）
xx_coarse, yy_coarse = np.meshgrid(
    np.linspace(-3, 3, 7),
    np.linspace(-3, 3, 7)
)
ff_coarse = f_xy_fcn(xx_coarse, yy_coarse)

fig, ax = plt.subplots()
ax.scatter(xx_coarse, yy_coarse, marker='.', color='k')
CS = ax.contour(xx_coarse, yy_coarse, ff_coarse,
               levels=np.linspace(-8, 9, 18),
               cmap='RdYlBu_r',
               linewidths=1)
ax.set_xlabel('$x_1$')
ax.set_ylabel('$x_2$')
plt.show()

# 高颗粒度（精细）
xx_fine, yy_fine = np.meshgrid(
    np.linspace(-3, 3, 101),
    np.linspace(-3, 3, 101)
)
ff_fine = f_xy_fcn(xx_fine, yy_fine)

fig, ax = plt.subplots()
CS = ax.contour(xx_fine, yy_fine, ff_fine,
               levels=np.linspace(-8, 9, 18),
               cmap='RdYlBu_r',
               linewidths=1)
ax.clabel(CS, inline=True, fontsize=8)
plt.show()


# ===== 示例3：填充等高线（contourf） =====
fig, ax = plt.subplots()
CS = ax.contourf(xx_fine, yy_fine, ff_fine,
                levels=np.linspace(-8, 8, 17),
                cmap='RdYlBu_r')
fig.colorbar(CS)
ax.set_xlabel('$x_1$')
ax.set_ylabel('$x_2$')
plt.show()


# 💡 关键学习点：
# 1. meshgrid()生成二维网格：点数越多，等高线越平滑
# 2. contour()绘制等高线：levels参数控制等高线数量
# 3. contourf()绘制填充等高线：展示数值分布
# 4. clabel()添加等高线标签：显示具体数值
# 5. 颗粒度影响：网格太粗会导致等高线失真`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContourLab;
