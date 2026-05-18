'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type FunctionType = 'gaussian' | 'paraboloid' | 'saddle' | 'wave';
type RenderMode = 'surface' | 'wireframe' | 'contour';

const SurfaceLab = () => {
  const [functionType, setFunctionType] = useState<FunctionType>('gaussian');
  const [renderMode, setRenderMode] = useState<RenderMode>('surface');
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(45);
  const [meshDensity, setMeshDensity] = useState(20);
  const [showProjection, setShowProjection] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  // 参数
  const [sigma, setSigma] = useState(1);
  const [amplitude, setAmplitude] = useState(1);

  // 生成网格数据
  const surfaceData = useMemo(() => {
    const points = [];
    const step = 4 / meshDensity;
    
    for (let i = 0; i <= meshDensity; i++) {
      for (let j = 0; j <= meshDensity; j++) {
        const x = -2 + i * step;
        const y = -2 + j * step;
        let z = 0;
        
        if (functionType === 'gaussian') {
          z = amplitude * Math.exp(-(x*x + y*y) / (2 * sigma * sigma));
        } else if (functionType === 'paraboloid') {
          z = amplitude * (x*x + y*y) / 4;
        } else if (functionType === 'saddle') {
          z = amplitude * (x*x - y*y) / 4;
        } else if (functionType === 'wave') {
          z = amplitude * Math.sin(Math.sqrt(x*x + y*y) * 2);
        }
        
        points.push({ x, y, z });
      }
    }
    
    return points;
  }, [functionType, meshDensity, sigma, amplitude]);

  // 三维到二维投影
  const project3D = (x: number, y: number, z: number) => {
    const elevRad = (elevation * Math.PI) / 180;
    const azimRad = (azimuth * Math.PI) / 180;
    
    const x1 = x * Math.cos(azimRad) - y * Math.sin(azimRad);
    const y1 = x * Math.sin(azimRad) + y * Math.cos(azimRad);
    const z1 = z;
    
    const y2 = y1 * Math.cos(elevRad) - z1 * Math.sin(elevRad);
    const z2 = y1 * Math.sin(elevRad) + z1 * Math.cos(elevRad);
    
    const scale = 80;
    const distance = 5;
    const perspective = distance / (distance - z2);
    
    return {
      x: 200 + x1 * scale * perspective,
      y: 200 - y2 * scale * perspective,
      z: z2
    };
  };

  // 获取颜色
  const getColor = (z: number) => {
    const maxZ = amplitude;
    const normalized = (z + maxZ) / (2 * maxZ);
    const hue = 200 + normalized * 100;
    return `hsl(${hue}, 70%, 60%)`;
  };

  // 智能分析
  const analyzeSurface = () => {
    const insights = [];
    const tips = [];
    
    if (functionType === 'gaussian') {
      insights.push('🔔 高斯曲面：钟形对称');
      insights.push(`σ = ${sigma}：控制曲面宽度`);
      tips.push('中心最高，四周平滑下降');
    } else if (functionType === 'paraboloid') {
      insights.push('🥣 抛物面：碗状曲面');
      tips.push('所有点都是极小值的候选');
    } else if (functionType === 'saddle') {
      insights.push('🏔️ 鞍点曲面：马鞍形状');
      tips.push('原点是鞍点（非极值点）');
    } else if (functionType === 'wave') {
      insights.push('🌊 波形曲面：振荡模式');
      tips.push('半径越大，振荡越快');
    }
    
    if (renderMode === 'wireframe') {
      tips.push('线框模式：清晰看到网格结构');
    } else if (renderMode === 'contour') {
      tips.push('等高线模式：展示等值曲线');
    }
    
    return { insights, tips };
  };

  const analysis = analyzeSurface();

  const handleParameterChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  // 投影的曲面点（排序）
  const projectedPoints = useMemo(() => {
    return surfaceData
      .map(p => ({ ...p, proj: project3D(p.x, p.y, p.z) }))
      .sort((a, b) => a.proj.z - b.proj.z);
  }, [surfaceData, elevation, azimuth]);

  // 绘制网格
  const renderMesh = () => {
    const lines = [];
    const n = meshDensity + 1;
    
    // 横向线
    for (let i = 0; i < n; i++) {
      const linePoints = [];
      for (let j = 0; j < n; j++) {
        const idx = i * n + j;
        if (projectedPoints[idx]) {
          linePoints.push(projectedPoints[idx].proj);
        }
      }
      if (linePoints.length > 1) {
        lines.push(linePoints);
      }
    }
    
    // 纵向线
    for (let j = 0; j < n; j++) {
      const linePoints = [];
      for (let i = 0; i < n; i++) {
        const idx = i * n + j;
        if (projectedPoints[idx]) {
          linePoints.push(projectedPoints[idx].proj);
        }
      }
      if (linePoints.length > 1) {
        lines.push(linePoints);
      }
    }
    
    return lines;
  };

  const meshLines = renderMode === 'wireframe' ? renderMesh() : [];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🌊 三维曲面实验室（Surface Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          探索三维曲面的形态和参数影响
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${functionType}-${renderMode}-${elevation}-${azimuth}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-gradient-to-br from-slate-900 to-slate-800">
                {/* 坐标轴 */}
                <g opacity={0.3}>
                  <line {...project3D(-2, 0, 0)} {...project3D(2, 0, 0)} stroke="#ef4444" strokeWidth={1} />
                  <line {...project3D(0, -2, 0)} {...project3D(0, 2, 0)} stroke="#10b981" strokeWidth={1} />
                  <line {...project3D(0, 0, -0.5)} {...project3D(0, 0, amplitude)} stroke="#3b82f6" strokeWidth={1} />
                </g>

                {/* 投影 */}
                {showProjection && (
                  <g opacity={0.2}>
                    {projectedPoints.map((point, i) => {
                      const baseProj = project3D(point.x, point.y, -0.5);
                      return (
                        <circle
                          key={`proj-${i}`}
                          cx={baseProj.x}
                          cy={baseProj.y}
                          r={1}
                          fill="#64748b"
                        />
                      );
                    })}
                  </g>
                )}

                {/* 绘制曲面 */}
                {renderMode === 'surface' && (
                  projectedPoints.map((point, i) => (
                    <motion.circle
                      key={`point-${i}`}
                      cx={point.proj.x}
                      cy={point.proj.y}
                      r={2}
                      fill={getColor(point.z)}
                      opacity={0.8}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.002, duration: 0.2 }}
                    />
                  ))
                )}

                {/* 线框模式 */}
                {renderMode === 'wireframe' && (
                  meshLines.map((line, i) => (
                    <motion.polyline
                      key={`line-${i}`}
                      points={line.map(p => `${p.x},${p.y}`).join(' ')}
                      fill="none"
                      stroke="#60a5fa"
                      strokeWidth={1}
                      opacity={0.6}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: i * 0.01 }}
                    />
                  ))
                )}

                {/* 等高线模式 */}
                {renderMode === 'contour' && (
                  projectedPoints.map((point, i) => (
                    <circle
                      key={`contour-${i}`}
                      cx={point.proj.x}
                      cy={point.proj.y}
                      r={1.5}
                      fill="none"
                      stroke={getColor(point.z)}
                      strokeWidth={1}
                      opacity={0.8}
                    />
                  ))
                )}

                <text x={200} y={30} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#e2e8f0">
                  {functionType === 'gaussian' && 'z = exp(-(x²+y²)/(2σ²))'}
                  {functionType === 'paraboloid' && 'z = (x²+y²)/4'}
                  {functionType === 'saddle' && 'z = (x²-y²)/4'}
                  {functionType === 'wave' && 'z = sin(√(x²+y²)·2)'}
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
              <h4 className="font-semibold text-cyan-900 mb-2">🔍 曲面洞察</h4>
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
                {analysis.tips.map((tip, i) => (
                  <div key={i}>{tip}</div>
                ))}
              </div>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• 切换函数类型，观察不同曲面形态</li>
                <li>• 调整视角，从多个角度观察曲面</li>
                <li>• 改变渲染模式，理解网格结构</li>
                <li>• 开启投影，看曲面在平面的映射</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 函数类型 */}
            <div className="p-4 bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl border-2 border-cyan-300">
              <h4 className="font-bold text-cyan-900 mb-3 text-lg">📊 函数类型</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'gaussian', label: '🔔 高斯', desc: '钟形曲面' },
                  { value: 'paraboloid', label: '🥣 抛物面', desc: '碗状曲面' },
                  { value: 'saddle', label: '🏔️ 鞍点', desc: '马鞍形状' },
                  { value: 'wave', label: '🌊 波形', desc: '振荡模式' }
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
                    <div className="text-xs opacity-75 mt-1">{func.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 渲染模式 */}
            <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-300">
              <h4 className="font-bold text-blue-900 mb-3">🎨 渲染模式</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'surface', label: '🌊 实心曲面', desc: 'plot_surface' },
                  { value: 'wireframe', label: '📐 线框', desc: 'plot_wireframe' },
                  { value: 'contour', label: '🗺️ 等高线', desc: 'contour3D' }
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => {
                      setRenderMode(mode.value as RenderMode);
                      handleParameterChange();
                    }}
                    className={`w-full p-2 rounded-lg text-left transition-all text-sm ${
                      renderMode === mode.value
                        ? 'bg-blue-500 text-white'
                        : 'bg-white hover:bg-blue-50'
                    }`}
                  >
                    <span className="font-semibold">{mode.label}</span>
                    <span className="text-xs opacity-75 ml-2">{mode.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 视角控制 */}
            <div className="space-y-3">
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>仰角</span>
                  <span className="font-mono">{elevation}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  step="5"
                  value={elevation}
                  onChange={(e) => {
                    setElevation(parseInt(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>

              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>方位角</span>
                  <span className="font-mono">{azimuth}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="15"
                  value={azimuth}
                  onChange={(e) => {
                    setAzimuth(parseInt(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>
            </div>

            {/* 参数控制 */}
            {functionType === 'gaussian' && (
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>标准差 σ</span>
                  <span className="font-mono">{sigma.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.25"
                  value={sigma}
                  onChange={(e) => {
                    setSigma(parseFloat(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>
            )}

            <div className="p-3 bg-amber-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>振幅</span>
                <span className="font-mono">{amplitude.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.25"
                value={amplitude}
                onChange={(e) => {
                  setAmplitude(parseFloat(e.target.value));
                  handleParameterChange();
                }}
                className="w-full"
              />
            </div>

            <div className="p-3 bg-pink-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>网格密度</span>
                <span className="font-mono">{meshDensity}</span>
              </div>
              <input
                type="range"
                min="10"
                max="30"
                step="5"
                value={meshDensity}
                onChange={(e) => {
                  setMeshDensity(parseInt(e.target.value));
                  handleParameterChange();
                }}
                className="w-full"
              />
            </div>

            {/* 显示选项 */}
            <div>
              <button
                onClick={() => {
                  setShowProjection(!showProjection);
                  handleParameterChange();
                }}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showProjection ? 'bg-indigo-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showProjection ? '✓ 显示投影' : '○ 显示投影'}
              </button>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl border-2 border-cyan-200">
          <h4 className="font-semibold text-cyan-900 mb-4 text-lg">📚 三维曲面理论</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">网格生成</div>
                <div className="text-sm text-slate-600 text-xs">
                  meshgrid生成X, Y网格坐标，Z = f(X, Y)计算高度。
                  网格密度决定曲面平滑程度。
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">曲面形态</div>
                <div className="text-sm text-slate-600 text-xs">
                  • <strong>高斯</strong>：中心峰值，对称衰减
                  <br/>
                  • <strong>抛物面</strong>：碗状，有全局最小值
                  <br/>
                  • <strong>鞍点</strong>：马鞍形，原点既非极大也非极小
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">渲染方式</div>
                <div className="text-sm text-slate-600 text-xs">
                  • <strong>surface</strong>：实心曲面，展示连续性
                  <br/>
                  • <strong>wireframe</strong>：线框，清晰看到网格
                  <br/>
                  • <strong>contour</strong>：等高线，平面投影
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">应用场景</div>
                <div className="text-sm text-slate-600 text-xs">
                  ✓ 机器学习损失函数可视化
                  <br/>
                  ✓ 地形高程图
                  <br/>
                  ✓ 概率密度函数
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-cyan-100 rounded text-sm text-cyan-900">
            <strong>🎯 学习目标</strong>：通过调整参数和视角，理解三维曲面的几何特征。
            观察不同函数的形态差异，建立函数与曲面的直觉联系。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch14原文）</div>
          <pre>{`# ===== 示例1：三维线图（螺旋线） =====
import numpy as np
import matplotlib.pyplot as plt

# 创建参数方程数据
theta = np.linspace(-24 * np.pi, 24 * np.pi, 1000)
z = np.linspace(-2, 2, 1000)
r = z**2 + 1  # 半径随z变化

# 参数方程
x = r * np.sin(theta)
y = r * np.cos(theta)

# 绘制三维线图
fig = plt.figure(figsize=(5, 5))
ax = fig.add_subplot(projection='3d')
ax.plot(x, y, z)

ax.set_proj_type('ortho')
ax.set_xlabel('x')
ax.set_ylabel('y')
ax.set_zlabel('z')
ax.grid(False)
plt.show()


# ===== 示例2：一元高斯分布概率密度（随μ变化） =====
from matplotlib import cm

def gaussian_1D(x_array, mu, sigma):
    z = (x_array - mu) / sigma
    factor = 1 / sigma / np.sqrt(2 * np.pi)
    PDF_array = factor * np.exp(-z**2 / 2)
    return PDF_array

# 创建数据
x_array = np.linspace(-8, 8, 121)
mu_array = np.arange(-4, 4 + 1)
num_lines = len(mu_array)

fig, ax = plt.subplots(subplot_kw={'projection': '3d'})

colors = cm.rainbow(np.linspace(0, 1, num_lines))

for mu_idx, color_idx in zip(mu_array, colors):
    ax.plot(x_array,                    # x 坐标
           x_array*0 + mu_idx,          # y 坐标
           gaussian_1D(x_array, mu_idx, 1),  # z 坐标
           color=color_idx)

ax.set(xlim=[x_array.min(), x_array.max()],
      ylim=[mu_array.min(), mu_array.max()])
ax.view_init(azim=-145, elev=15)
ax.set_proj_type('ortho')
ax.set_xlabel('$x$')
ax.set_ylabel(r'$\\mu$')
ax.set_zlabel('$f_X(x)$')
ax.set_box_aspect((1, 1, 1))
ax.grid(False)
plt.show()


# ===== 示例3：曲面与投影曲线 =====
# 生成网格数据
grid = np.linspace(-3, 3)
xx1, xx2 = np.meshgrid(np.linspace(-3, 3), np.linspace(-3, 3))
ff = np.exp(-xx1**2 - xx2**2)  # 高斯函数

fig, ax = plt.subplots(subplot_kw={'projection': '3d'})

# 绘制曲面
ax.plot_wireframe(xx1, xx2, ff,
                 color=[0.3, 0.3, 0.3],
                 linewidth=0.25)

# 绘制投影曲线
ax.plot(grid,
       np.sqrt(np.pi) * np.exp(-grid**2),
       zs=3, zdir='x')  # x坐标固定为3
ax.plot(grid,
       np.sqrt(np.pi) * np.exp(-grid**2),
       zs=3, zdir='y')  # y坐标固定为3

ax.view_init(azim=-120, elev=30)
ax.set_xlabel('$x_1$')
ax.set_ylabel('$x_2$')
ax.set_zlabel('$f(x_1,x_2)$')
ax.set_proj_type('ortho')
ax.set_box_aspect((1, 1, 1))
ax.grid(False)
plt.show()


# 💡 关键学习点：
# 1. plot()绘制三维线图：参数方程生成螺旋线
# 2. zs/zdir参数：控制投影方向（'x', 'y', 'z'）
# 3. plot_wireframe()：绘制网格曲面
# 4. 多条曲线叠加：展示参数变化趋势
# 5. set_proj_type('ortho')：正交投影`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default SurfaceLab;
