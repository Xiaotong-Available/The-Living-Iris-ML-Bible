'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type ArtMode = 'circles' | 'ellipses' | 'squares' | 'mixed';

const GeometricArtAnimator = () => {
  const [artMode, setArtMode] = useState<ArtMode>('circles');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [totalShapes, setTotalShapes] = useState(20);
  const [colorMode, setColorMode] = useState<'rainbow' | 'gradient' | 'monochrome'>('rainbow');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 生成图形数据
  const shapes = Array.from({ length: totalShapes }, (_, i) => {
    const angle = (i / totalShapes) * 2 * Math.PI;
    const radius = 50 + i * 8;
    
    let x, y, size, rotation;
    
    if (artMode === 'circles') {
      x = 200 + Math.cos(angle) * radius;
      y = 200 + Math.sin(angle) * radius;
      size = 20 + i * 2;
      rotation = 0;
    } else if (artMode === 'ellipses') {
      x = 200 + Math.cos(angle) * radius;
      y = 200 + Math.sin(angle) * radius;
      size = 15 + i * 1.5;
      rotation = (i * 360) / totalShapes;
    } else if (artMode === 'squares') {
      const gridSize = Math.ceil(Math.sqrt(totalShapes));
      const row = Math.floor(i / gridSize);
      const col = i % gridSize;
      x = 50 + col * (300 / gridSize);
      y = 50 + row * (300 / gridSize);
      size = 20;
      rotation = i * 18;
    } else {
      // mixed
      x = 200 + Math.cos(angle) * radius;
      y = 200 + Math.sin(angle) * radius;
      size = 15 + Math.sin(i) * 10;
      rotation = i * 15;
    }
    
    return { x, y, size, rotation, index: i };
  });

  // 获取颜色
  const getColor = (index: number) => {
    if (colorMode === 'rainbow') {
      const hue = (index / totalShapes) * 360;
      return `hsl(${hue}, 70%, 60%)`;
    } else if (colorMode === 'gradient') {
      const lightness = 30 + (index / totalShapes) * 40;
      return `hsl(200, 70%, ${lightness}%)`;
    } else {
      return `hsl(220, 70%, ${50 + (index % 2) * 20}%)`;
    }
  };

  // 播放动画
  useEffect(() => {
    if (isPlaying && currentStep < totalShapes) {
      const interval = setInterval(() => {
        setCurrentStep(prev => Math.min(prev + 1, totalShapes));
      }, 100 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    } else if (currentStep >= totalShapes) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, totalShapes, speed]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const handlePlay = () => {
    if (currentStep >= totalShapes) {
      handleReset();
    }
    setIsPlaying(true);
  };

  const handleModeChange = (newMode: ArtMode) => {
    setArtMode(newMode);
    handleReset();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>✨ 几何艺术动画器（Geometric Art Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察几何图形逐步生成艺术图案的过程
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-gradient-to-br from-slate-900 to-slate-800">
                {/* 背景装饰 */}
                <rect width={400} height={400} fill="url(#bgGradient)" />
                <defs>
                  <radialGradient id="bgGradient">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </radialGradient>
                </defs>

                {/* 绘制图形 */}
                <g>
                  {shapes.slice(0, currentStep).map((shape, i) => {
                    const color = getColor(shape.index);
                    
                    return (
                      <motion.g
                        key={`shape-${artMode}-${i}`}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.7 }}
                        transition={{ duration: 0.5, type: "spring" }}
                      >
                        {artMode === 'circles' && (
                          <circle
                            cx={shape.x}
                            cy={shape.y}
                            r={shape.size}
                            fill="none"
                            stroke={color}
                            strokeWidth={2}
                            opacity={0.8}
                          />
                        )}
                        
                        {artMode === 'ellipses' && (
                          <ellipse
                            cx={shape.x}
                            cy={shape.y}
                            rx={shape.size}
                            ry={shape.size * 0.5}
                            fill="none"
                            stroke={color}
                            strokeWidth={2}
                            transform={`rotate(${shape.rotation} ${shape.x} ${shape.y})`}
                            opacity={0.8}
                          />
                        )}
                        
                        {artMode === 'squares' && (
                          <rect
                            x={shape.x - shape.size}
                            y={shape.y - shape.size}
                            width={shape.size * 2}
                            height={shape.size * 2}
                            fill={color}
                            fillOpacity={0.6}
                            stroke={color}
                            strokeWidth={1}
                            transform={`rotate(${shape.rotation} ${shape.x} ${shape.y})`}
                          />
                        )}
                        
                        {artMode === 'mixed' && (
                          <>
                            {i % 3 === 0 && (
                              <circle
                                cx={shape.x}
                                cy={shape.y}
                                r={shape.size}
                                fill="none"
                                stroke={color}
                                strokeWidth={2}
                                opacity={0.7}
                              />
                            )}
                            {i % 3 === 1 && (
                              <rect
                                x={shape.x - shape.size}
                                y={shape.y - shape.size}
                                width={shape.size * 2}
                                height={shape.size * 2}
                                fill="none"
                                stroke={color}
                                strokeWidth={2}
                                transform={`rotate(${shape.rotation} ${shape.x} ${shape.y})`}
                                opacity={0.7}
                              />
                            )}
                            {i % 3 === 2 && (
                              <polygon
                                points={`${shape.x},${shape.y - shape.size} ${shape.x + shape.size},${shape.y + shape.size} ${shape.x - shape.size},${shape.y + shape.size}`}
                                fill="none"
                                stroke={color}
                                strokeWidth={2}
                                opacity={0.7}
                              />
                            )}
                          </>
                        )}
                      </motion.g>
                    );
                  })}
                </g>

                {/* 进度显示 */}
                <text x={200} y={30} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#e2e8f0">
                  {artMode === 'circles' && '同心圆艺术'}
                  {artMode === 'ellipses' && '旋转椭圆艺术'}
                  {artMode === 'squares' && '旋转正方形艺术'}
                  {artMode === 'mixed' && '混合几何艺术'}
                </text>
              </svg>

              {/* 进度指示器 */}
              <div className="absolute top-2 right-2 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                {currentStep}/{totalShapes}
              </div>
            </div>

            {/* 控制面板 */}
            <div className="p-4 bg-slate-50 rounded-lg space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlay}
                  disabled={isPlaying && currentStep < totalShapes}
                  className="flex-1 px-4 py-2 bg-pink-500 hover:bg-pink-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  {currentStep >= totalShapes ? '🔄 重新开始' : isPlaying ? '⏸ 生成中...' : '▶️ 播放'}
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

              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>图形数量</span>
                  <span>{totalShapes}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="40"
                  step="5"
                  value={totalShapes}
                  onChange={(e) => {
                    setTotalShapes(parseInt(e.target.value));
                    handleReset();
                  }}
                  disabled={isPlaying}
                  className="w-full"
                />
              </div>
            </div>

            {/* 观察要点 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">👀 观察要点</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 图形逐个出现，形成完整图案</li>
                <li>• 注意颜色渐变和位置规律</li>
                <li>• 观察旋转、缩放如何创造美感</li>
                <li>• 数学公式驱动的艺术创作</li>
              </ul>
            </div>
          </div>

          {/* 参数和分析 */}
          <div className="space-y-4">
            {/* 艺术模式选择 */}
            <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl border-2 border-pink-300">
              <h4 className="font-bold text-pink-900 mb-3 text-lg">🎨 艺术模式</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'circles', label: '⭕ 同心圆', desc: '螺旋排列' },
                  { value: 'ellipses', label: '🥚 旋转椭圆', desc: '扇形展开' },
                  { value: 'squares', label: '□ 旋转正方形', desc: '网格旋转' },
                  { value: 'mixed', label: '✨ 混合图形', desc: '多样组合' }
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => handleModeChange(mode.value as ArtMode)}
                    disabled={isPlaying}
                    className={`p-3 rounded-lg text-left transition-all ${
                      artMode === mode.value
                        ? 'bg-pink-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-pink-50 disabled:opacity-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{mode.label}</div>
                    <div className="text-xs opacity-75 mt-1">{mode.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 颜色模式 */}
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-300">
              <h4 className="font-bold text-indigo-900 mb-3">🌈 颜色模式</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'rainbow', label: '🌈 彩虹', desc: '色相渐变' },
                  { value: 'gradient', label: '🔵 渐变', desc: '明度渐变' },
                  { value: 'monochrome', label: '⚪ 单色', desc: '简约风格' }
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => {
                      setColorMode(mode.value as typeof colorMode);
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className={`w-full p-2 rounded-lg text-left transition-all text-sm ${
                      colorMode === mode.value
                        ? 'bg-indigo-500 text-white'
                        : 'bg-white hover:bg-indigo-50 disabled:opacity-50'
                    }`}
                  >
                    <span className="font-semibold">{mode.label}</span>
                    <span className="text-xs opacity-75 ml-2">{mode.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 生成原理 */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">⚙️ 生成原理</h4>
              <div className="text-sm text-green-800 space-y-2">
                {artMode === 'circles' && (
                  <>
                    <div><strong>同心圆模式</strong></div>
                    <div className="text-xs">
                      • x = 200 + cos(θ) × r
                      <br/>
                      • y = 200 + sin(θ) × r
                      <br/>
                      • 半径r随索引递增
                    </div>
                  </>
                )}
                {artMode === 'ellipses' && (
                  <>
                    <div><strong>旋转椭圆模式</strong></div>
                    <div className="text-xs">
                      • 椭圆沿圆周分布
                      <br/>
                      • 每个椭圆旋转不同角度
                      <br/>
                      • 创造扇形放射效果
                    </div>
                  </>
                )}
                {artMode === 'squares' && (
                  <>
                    <div><strong>旋转正方形模式</strong></div>
                    <div className="text-xs">
                      • 网格布局
                      <br/>
                      • 每个正方形旋转18°递增
                      <br/>
                      • 形成视觉动态感
                    </div>
                  </>
                )}
                {artMode === 'mixed' && (
                  <>
                    <div><strong>混合模式</strong></div>
                    <div className="text-xs">
                      • 圆、方、三角形交替
                      <br/>
                      • 螺旋排列
                      <br/>
                      • 丰富的视觉层次
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* 数学美学 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📐 数学美学</h4>
              <ul className="text-sm text-amber-800 space-y-1">
                <li>• <strong>对称性</strong>：旋转对称、镜像对称</li>
                <li>• <strong>重复性</strong>：周期性模式</li>
                <li>• <strong>渐变性</strong>：大小、颜色渐变</li>
                <li>• <strong>规律性</strong>：数学公式驱动</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">🎨 生成艺术理论</h4>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🔢</div>
              <div className="font-semibold text-slate-800 mb-1">算法驱动</div>
              <div className="text-sm text-slate-600">
                通过数学公式和循环生成图案，每个参数控制不同的视觉效果
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎭</div>
              <div className="font-semibold text-slate-800 mb-1">参数化设计</div>
              <div className="text-sm text-slate-600">
                调整参数即可生成无限变化的图案，探索参数空间的艺术可能
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">✨</div>
              <div className="font-semibold text-slate-800 mb-1">规律与随机</div>
              <div className="text-sm text-slate-600">
                规律性创造秩序美，适当随机性增加生动感和自然感
              </div>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg">
            <h5 className="font-semibold text-indigo-900 mb-2">🎓 关键要素</h5>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-indigo-800">
              <div>
                <strong>位置控制</strong>: 
                <br/>• 圆周分布：极坐标
                <br/>• 网格分布：笛卡尔坐标
                <br/>• 螺旋分布：阿基米德螺线
              </div>
              <div>
                <strong>视觉编码</strong>:
                <br/>• 颜色：色相、饱和度、明度
                <br/>• 大小：线性或非线性缩放
                <br/>• 旋转：角度递增或函数映射
              </div>
            </div>
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch12原文）</div>
          <pre>{`# ===== 示例1：正圆旋转生成艺术 =====
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.transforms import Affine2D

fig, ax = plt.subplots(figsize=(8, 8))
ax.set_aspect('equal')
ax.plot(0, 0, color='r', marker='o', markersize=10)

range_array = np.arange(200)
delta_angle = 5  # 每次旋转5度

colors = plt.cm.RdYlBu(np.linspace(0, 1, len(range_array)))

for i in range_array:
    deg = delta_angle * i
    width = 0.05 + i * 0.05  # 半径逐渐增大
    point_of_rotation = np.array([-width/2, -width/2])
    
    circle = plt.Circle(point_of_rotation, radius=width,
                       fill=False, edgecolor=colors[i],
                       transform=Affine2D().rotate_deg_around(0, 0, deg) + ax.transData)
    ax.add_patch(circle)

plt.axis('off')
plt.show()


# ===== 示例2：固定半径旋转（花瓣形） =====
fig, ax = plt.subplots(figsize=(8, 8))
ax.set_aspect('equal')
ax.plot(0, 0, color='r', marker='o', markersize=10)

range_array = np.arange(100)
delta_angle = 3.6  # 每次旋转3.6度（100次旋转360度）

colors = plt.cm.hsv(np.linspace(0, 1, len(range_array)))

for i in range_array:
    deg = delta_angle * i
    width = 2  # 固定半径
    point_of_rotation = np.array([0, -width])
    
    circle = plt.Circle(point_of_rotation, radius=width,
                       fill=False, edgecolor=colors[i],
                       transform=Affine2D().rotate_deg_around(0, 0, deg) + ax.transData)
    ax.add_patch(circle)

plt.axis('off')
plt.show()


# ===== 示例3：填充透明圆（曼陀罗效果） =====
fig, ax = plt.subplots(figsize=(8, 8))
ax.set_aspect('equal')
ax.plot(0, 0, color='b', marker='o', markersize=10)

range_array = np.arange(36)
delta_angle = 10  # 每次旋转10度

colors = plt.cm.hsv(np.linspace(0, 1, len(range_array)))

for i in range_array:
    deg = delta_angle * i
    width = 2
    point_of_rotation = np.array([0, -width])
    
    circle = plt.Circle(point_of_rotation, radius=width,
                       fill=True, edgecolor='b',
                       facecolor=colors[i],
                       alpha=0.1,  # 半透明
                       transform=Affine2D().rotate_deg_around(0, 0, deg) + ax.transData)
    ax.add_patch(circle)

plt.axis('off')
plt.show()


# 💡 关键学习点：
# 1. Affine2D().rotate_deg_around(x, y, deg)：绕指定点旋转
# 2. fill=False：只绘制边框，fill=True：填充内部
# 3. alpha参数控制透明度，多层叠加产生艺术效果
# 4. plt.cm色谱：RdYlBu（红黄蓝）、hsv（色相环）
# 5. 通过控制旋转角度、半径变化创造不同艺术图案`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default GeometricArtAnimator;
