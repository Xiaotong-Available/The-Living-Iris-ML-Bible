'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

const PartialDerivativeAnimator = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [direction, setDirection] = useState<'x' | 'y'>('x');
  const [basePoint, setBasePoint] = useState({ x: 0, y: 0 });
  const [showTangent, setShowTangent] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalSteps = 50;

  // 函数：z = x^2 + y^2
  const f = (x: number, y: number) => {
    return (x * x + y * y) / 4;
  };

  // 偏导数
  const partial_x = (x: number, y: number) => x / 2;
  const partial_y = (x: number, y: number) => y / 2;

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

  // 投影函数（简化）
  const project = (x: number, y: number, z: number) => {
    const scale = 60;
    return {
      x: 200 + (x + y * 0.5) * scale,
      y: 300 - (z + y * 0.3) * scale
    };
  };

  // 生成切线点
  const getTangentLine = () => {
    const t = (currentStep / totalSteps) * 2 - 1;
    const points = [];
    
    if (direction === 'x') {
      // 沿x方向，y固定
      for (let i = -1; i <= 1; i += 0.1) {
        const x = basePoint.x + i;
        const y = basePoint.y;
        const z = f(basePoint.x, basePoint.y) + partial_x(basePoint.x, basePoint.y) * i;
        points.push(project(x, y, z));
      }
    } else {
      // 沿y方向，x固定
      for (let i = -1; i <= 1; i += 0.1) {
        const x = basePoint.x;
        const y = basePoint.y + i;
        const z = f(basePoint.x, basePoint.y) + partial_y(basePoint.x, basePoint.y) * i;
        points.push(project(x, y, z));
      }
    }
    
    return points;
  };

  // 当前探索点
  const currentPoint = () => {
    const t = (currentStep / totalSteps) * 2 - 1;
    if (direction === 'x') {
      return {
        x: basePoint.x + t,
        y: basePoint.y,
        z: f(basePoint.x + t, basePoint.y)
      };
    } else {
      return {
        x: basePoint.x,
        y: basePoint.y + t,
        z: f(basePoint.x, basePoint.y + t)
      };
    }
  };

  const current = currentPoint();
  const tangentPoints = showTangent ? getTangentLine() : [];

  // 偏导数值
  const derivativeValue = direction === 'x' 
    ? partial_x(basePoint.x, basePoint.y)
    : partial_y(basePoint.x, basePoint.y);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>∂ 偏导数动画器（Partial Derivative Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察函数在不同方向上的变化率
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 坐标系 */}
                <line x1={100} y1={300} x2={300} y2={300} stroke="#cbd5e1" strokeWidth={2} />
                <line x1={100} y1={300} x2={100} y2={100} stroke="#cbd5e1" strokeWidth={2} />
                
                {/* 坐标轴标签 */}
                <text x={310} y={305} fontSize={12} fill="#64748b">x</text>
                <text x={95} y={90} fontSize={12} fill="#64748b">z</text>
                
                {/* 函数曲线（背景） */}
                <g opacity={0.3}>
                  {direction === 'x' && (
                    <path
                      d={Array.from({ length: 50 }, (_, i) => {
                        const x = -2 + i * 0.08;
                        const z = f(x, basePoint.y);
                        const p = project(x, basePoint.y, z);
                        return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth={2}
                    />
                  )}
                  {direction === 'y' && (
                    <path
                      d={Array.from({ length: 50 }, (_, i) => {
                        const y = -2 + i * 0.08;
                        const z = f(basePoint.x, y);
                        const p = project(basePoint.x, y, z);
                        return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth={2}
                    />
                  )}
                </g>

                {/* 切线 */}
                {showTangent && tangentPoints.length > 1 && (
                  <motion.polyline
                    points={tangentPoints.map(p => `${p.x},${p.y}`).join(' ')}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                )}

                {/* 基准点 */}
                <circle
                  {...project(basePoint.x, basePoint.y, f(basePoint.x, basePoint.y))}
                  r={5}
                  fill="#ef4444"
                  stroke="white"
                  strokeWidth={2}
                />

                {/* 当前探索点 */}
                {currentStep > 0 && (
                  <motion.circle
                    {...project(current.x, current.y, current.z)}
                    r={6}
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth={2}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  />
                )}

                {/* 方向指示 */}
                <text x={200} y={30} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#1e293b">
                  {direction === 'x' ? '∂f/∂x 方向' : '∂f/∂y 方向'}
                </text>

                {/* 偏导数值 */}
                <text x={200} y={50} textAnchor="middle" fontSize={12} fill="#64748b">
                  导数值: {derivativeValue.toFixed(2)}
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
                  disabled={isPlaying && currentStep < totalSteps}
                  className="flex-1 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  {currentStep >= totalSteps ? '🔄 重新开始' : isPlaying ? '⏸ 探索中...' : '▶️ 播放'}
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
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">👀 观察要点</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 红点是基准点 (x₀, y₀, f(x₀,y₀))</li>
                <li>• 蓝点沿{direction === 'x' ? 'x' : 'y'}方向移动</li>
                <li>• 橙色虚线是切线（斜率=偏导数）</li>
                <li>• 切线斜率反映函数变化率</li>
              </ul>
            </div>
          </div>

          {/* 参数和分析 */}
          <div className="space-y-4">
            {/* 方向选择 */}
            <div className="p-4 bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl border-2 border-cyan-300">
              <h4 className="font-bold text-cyan-900 mb-3 text-lg">📐 偏导数方向</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'x', label: '∂f/∂x', desc: '沿x轴方向，y固定' },
                  { value: 'y', label: '∂f/∂y', desc: '沿y轴方向，x固定' }
                ].map(dir => (
                  <button
                    key={dir.value}
                    onClick={() => {
                      setDirection(dir.value as 'x' | 'y');
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      direction === dir.value
                        ? 'bg-cyan-500 text-white shadow-lg'
                        : 'bg-white hover:bg-cyan-50 disabled:opacity-50'
                    }`}
                  >
                    <div className="font-semibold">{dir.label}</div>
                    <div className="text-xs opacity-75 mt-1">{dir.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 基准点控制 */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">📍 基准点</h4>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>x₀</span>
                    <span className="font-mono">{basePoint.x.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="-1"
                    max="1"
                    step="0.5"
                    value={basePoint.x}
                    onChange={(e) => {
                      setBasePoint({ ...basePoint, x: parseFloat(e.target.value) });
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>y₀</span>
                    <span className="font-mono">{basePoint.y.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="-1"
                    max="1"
                    step="0.5"
                    value={basePoint.y}
                    onChange={(e) => {
                      setBasePoint({ ...basePoint, y: parseFloat(e.target.value) });
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 显示选项 */}
            <div>
              <button
                onClick={() => setShowTangent(!showTangent)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showTangent ? 'bg-amber-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showTangent ? '✓ 显示切线' : '○ 显示切线'}
              </button>
            </div>

            {/* 偏导数信息 */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">📊 偏导数值</h4>
              <div className="text-sm text-green-800 space-y-2">
                <div className="p-2 bg-white rounded">
                  <div className="font-mono text-xs">
                    ∂f/∂x = x/2
                  </div>
                  <div className="mt-1">
                    在 ({basePoint.x}, {basePoint.y}): <strong>{partial_x(basePoint.x, basePoint.y).toFixed(2)}</strong>
                  </div>
                </div>
                <div className="p-2 bg-white rounded">
                  <div className="font-mono text-xs">
                    ∂f/∂y = y/2
                  </div>
                  <div className="mt-1">
                    在 ({basePoint.x}, {basePoint.y}): <strong>{partial_y(basePoint.x, basePoint.y).toFixed(2)}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* 梯度向量 */}
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">∇ 梯度向量</h4>
              <div className="text-sm text-purple-800">
                <div className="font-mono text-xs bg-white p-2 rounded">
                  ∇f = ({partial_x(basePoint.x, basePoint.y).toFixed(2)}, {partial_y(basePoint.x, basePoint.y).toFixed(2)})
                </div>
                <div className="mt-2 text-xs">
                  梯度指向函数增长最快的方向
                </div>
              </div>
            </div>

            {/* 偏导数说明 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📚 偏导数概念</h4>
              <div className="text-sm text-amber-800 space-y-1 text-xs">
                <div>• <strong>∂f/∂x</strong>：保持y不变，f对x的变化率</div>
                <div>• <strong>∂f/∂y</strong>：保持x不变，f对y的变化率</div>
                <div>• <strong>切线斜率</strong>：等于该点的偏导数值</div>
                <div>• <strong>梯度</strong>：由两个偏导数组成的向量</div>
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">🎓 偏导数理论</h4>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">∂</div>
              <div className="font-semibold text-slate-800 mb-1">偏导数定义</div>
              <div className="text-sm text-slate-600 text-xs">
                偏导数是多元函数在某一方向上的瞬时变化率。
                保持其他变量不变，只考虑一个变量的变化。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">∇</div>
              <div className="font-semibold text-slate-800 mb-1">梯度向量</div>
              <div className="text-sm text-slate-600 text-xs">
                梯度是由所有偏导数组成的向量，指向函数增长最快的方向。
                梯度下降算法的核心。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">📈</div>
              <div className="font-semibold text-slate-800 mb-1">应用</div>
              <div className="text-sm text-slate-600 text-xs">
                • 优化算法（梯度下降）
                <br/>
                • 神经网络反向传播
                <br/>
                • 物理场分析
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-50 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过观察点沿不同方向移动，理解偏导数的几何意义。
            切线的斜率直观展示了函数在该方向的变化率。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch14原文）</div>
          <pre>{`# ===== 示例：可视化偏导数（沿x和y方向切线） =====
import numpy as np
from sympy import lambdify, diff, exp
from sympy.abc import x, y
from matplotlib import pyplot as plt

# 创建网格数据
num = 301
x_array = np.linspace(-3, 3, num)
y_array = np.linspace(-3, 3, num)
xx, yy = np.meshgrid(x_array, y_array)

# 定义二元函数（MATLAB经典peaks函数）
f_xy = 3*(1-x)**2*exp(-(x**2) - (y+1)**2) \\
    - 10*(x/5 - x**3 - y**5)*exp(-x**2-y**2) \\
    - 1/3*exp(-(x+1)**2 - y**2)

f_xy_fcn = lambdify([x, y], f_xy)
f_xy_zz = f_xy_fcn(xx, yy)

# 计算偏导数（符号计算）
df_dx = f_xy.diff(x)  # 对x求偏导
df_dy = f_xy.diff(y)  # 对y求偏导

df_dx_fcn = lambdify([x, y], df_dx)
df_dy_fcn = lambdify([x, y], df_dy)

# 定义切点网格
x_s = np.linspace(-2.4, 2.4, 9)
y_s = np.linspace(-2.4, 2.4, 9)
xx_s, yy_s = np.meshgrid(x_s, y_s)


# ===== 沿x方向切线 =====
def plot_d_x_tangent(x_t, y_t, df_dx_fcn, f_xy_fcn, color, ax):
    # 计算切线斜率（偏导数）
    k = df_dx_fcn(x_t, y_t)
    # 切点z坐标
    z_t = f_xy_fcn(x_t, y_t)
    # 切线x轴数组
    x_array = np.linspace(x_t-0.6, x_t+0.6, 10)
    # 切线函数：z = k*(x - x_t) + z_t
    z_array = k*(x_array - x_t) + z_t
    
    # 绘制切线
    ax.plot(x_array, x_array*0 + y_t, z_array, 
           color=color, lw=0.2)
    # 绘制切点
    ax.plot(x_t, y_t, z_t, color=color, 
           marker='.', markersize=5)

fig, ax = plt.subplots(subplot_kw={'projection': '3d'})

# 绘制曲面（只显示沿x方向的网格线）
ax.plot_wireframe(xx, yy, f_xy_zz,
                 color=[0.5, 0.5, 0.5],
                 rstride=15, cstride=0,
                 linewidth=0.25)

# 绘制多条沿x方向的切线
colors = plt.cm.rainbow(np.linspace(0, 1, len(xx_s.ravel())))

for i in range(len(xx_s.ravel())):
    x_t = xx_s.ravel()[i]
    y_t = yy_s.ravel()[i]
    color = colors[i, :]
    plot_d_x_tangent(x_t, y_t, df_dx_fcn, f_xy_fcn, color, ax)

ax.set_proj_type('ortho')
ax.view_init(azim=-135, elev=30)
ax.grid(False)
plt.show()


# ===== 沿y方向切线 =====
def plot_d_y_tangent(x_t, y_t, df_dy_fcn, f_xy_fcn, color, ax):
    k = df_dy_fcn(x_t, y_t)
    z_t = f_xy_fcn(x_t, y_t)
    
    y_array = np.linspace(y_t-0.6, y_t+0.6, 10)
    z_array = k*(y_array - y_t) + z_t
    
    ax.plot(y_array*0 + x_t, y_array, z_array, 
           color=color, lw=0.2)
    ax.plot(x_t, y_t, z_t, color=color, 
           marker='.', markersize=5)

fig, ax = plt.subplots(subplot_kw={'projection': '3d'})

# 绘制曲面（只显示沿y方向的网格线）
ax.plot_wireframe(xx, yy, f_xy_zz,
                 color=[0.5, 0.5, 0.5],
                 rstride=0, cstride=15,
                 linewidth=0.25)

colors = plt.cm.rainbow(np.linspace(0, 1, len(yy_s.ravel())))

for i in range(len(yy_s.ravel())):
    x_t = xx_s.ravel()[i]
    y_t = yy_s.ravel()[i]
    color = colors[i, :]
    plot_d_y_tangent(x_t, y_t, df_dy_fcn, f_xy_fcn, color, ax)

ax.set_proj_type('ortho')
ax.view_init(azim=-135, elev=30)
ax.grid(False)
plt.show()


# 💡 关键学习点：
# 1. sympy.diff()：符号求导，计算偏导数
# 2. lambdify()：将符号表达式转为数值函数
# 3. 偏导数几何意义：曲面沿某方向的切线斜率
# 4. ∂f/∂x：固定y，沿x方向的变化率
# 5. ∂f/∂y：固定x，沿y方向的变化率`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default PartialDerivativeAnimator;
