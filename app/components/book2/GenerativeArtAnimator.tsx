'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type Pattern = 'triangle' | 'spiral' | 'wave' | 'random';

const GenerativeArtAnimator = () => {
  const [pattern, setPattern] = useState<Pattern>('triangle');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [lines, setLines] = useState<{ x1: number; y1: number; x2: number; y2: number; color: string }[]>([]);
  const [totalSteps, setTotalSteps] = useState(20);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 生成不同模式的线条
  const generateLine = (step: number, patternType: Pattern) => {
    const centerX = 200;
    const centerY = 200;
    
    if (patternType === 'triangle') {
      // 等边三角形艺术
      const angle = (step / totalSteps) * Math.PI * 2;
      const radius = 80 + step * 3;
      const x1 = centerX + Math.cos(angle) * radius;
      const y1 = centerY + Math.sin(angle) * radius;
      const x2 = centerX + Math.cos(angle + Math.PI * 2/3) * radius;
      const y2 = centerY + Math.sin(angle + Math.PI * 2/3) * radius;
      const hue = (step / totalSteps) * 360;
      return { x1, y1, x2, y2, color: `hsl(${hue}, 70%, 50%)` };
    } else if (patternType === 'spiral') {
      // 螺旋线
      const angle = (step / totalSteps) * Math.PI * 8;
      const radius = step * 4;
      const x1 = centerX + Math.cos(angle) * radius;
      const y1 = centerY + Math.sin(angle) * radius;
      const x2 = centerX + Math.cos(angle + 0.1) * (radius + 5);
      const y2 = centerY + Math.sin(angle + 0.1) * (radius + 5);
      const hue = (step / totalSteps) * 360;
      return { x1, y1, x2, y2, color: `hsl(${hue}, 80%, 60%)` };
    } else if (patternType === 'wave') {
      // 波浪线艺术
      const x = 20 + (step / totalSteps) * 360;
      const freq = 0.05 * step;
      const y1 = centerY + Math.sin(x * freq) * 80;
      const y2 = centerY + Math.cos(x * freq) * 80;
      const hue = (step / totalSteps) * 360;
      return { x1: x, y1, x2: x, y2, color: `hsl(${hue}, 75%, 55%)` };
    } else {
      // 随机线条
      const angle1 = Math.random() * Math.PI * 2;
      const angle2 = Math.random() * Math.PI * 2;
      const r1 = 50 + Math.random() * 100;
      const r2 = 50 + Math.random() * 100;
      const x1 = centerX + Math.cos(angle1) * r1;
      const y1 = centerY + Math.sin(angle1) * r1;
      const x2 = centerX + Math.cos(angle2) * r2;
      const y2 = centerY + Math.sin(angle2) * r2;
      const hue = Math.random() * 360;
      return { x1, y1, x2, y2, color: `hsl(${hue}, 70%, 50%)` };
    }
  };

  // 播放控制
  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const interval = setInterval(() => {
        const newLine = generateLine(currentStep, pattern);
        setLines(prev => [...prev, newLine]);
        setCurrentStep(prev => prev + 1);
      }, 100 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, totalSteps, pattern, speed]);

  const handleReset = () => {
    setIsPlaying(false);
    setLines([]);
    setCurrentStep(0);
  };

  const handlePlay = () => {
    if (currentStep >= totalSteps) {
      handleReset();
    }
    setIsPlaying(true);
  };

  const handlePatternChange = (newPattern: Pattern) => {
    setPattern(newPattern);
    handleReset();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>✨ 生成艺术动画器（Generative Art Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察线条逐步生成几何艺术的动态过程
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-gradient-to-br from-slate-50 to-white">
                {/* 中心参考点 */}
                <circle cx={200} cy={200} r={2} fill="#94a3b8" opacity={0.5} />

                {/* 逐步绘制线条 */}
                <AnimatePresence>
                  {lines.map((line, i) => (
                    <motion.line
                      key={`line-${i}`}
                      x1={line.x1}
                      y1={line.y1}
                      x2={line.x2}
                      y2={line.y2}
                      stroke={line.color}
                      strokeWidth={2}
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.8 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  ))}
                </AnimatePresence>

                {/* 当前绘制位置高亮 */}
                {isPlaying && lines.length > 0 && (
                  <motion.circle
                    cx={lines[lines.length - 1].x2}
                    cy={lines[lines.length - 1].y2}
                    r={6}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth={2}
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                )}
              </svg>

              {/* 进度指示器 */}
              <div className="absolute top-2 left-2 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                步骤: {currentStep} / {totalSteps}
              </div>

              {/* 模式标签 */}
              <div className="absolute top-2 right-2 bg-white/90 px-3 py-1 rounded text-sm font-semibold">
                {pattern === 'triangle' && '🔺 三角形'}
                {pattern === 'spiral' && '🌀 螺旋'}
                {pattern === 'wave' && '🌊 波浪'}
                {pattern === 'random' && '🎲 随机'}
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
                  {currentStep >= totalSteps ? '🔄 重新开始' : isPlaying ? '⏸ 绘制中...' : '▶️ 播放'}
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
                  max="3"
                  step="0.5"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>线条数量</span>
                  <span>{totalSteps}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="5"
                  value={totalSteps}
                  onChange={(e) => setTotalSteps(parseInt(e.target.value))}
                  disabled={isPlaying || currentStep > 0}
                  className="w-full"
                />
              </div>
            </div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🎨 观察要点</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 注意每条线的生成位置和角度</li>
                <li>• 观察颜色如何随步骤变化（色相渐变）</li>
                <li>• 暂停后可以仔细查看中间状态</li>
                <li>• 不同模式展示不同的数学规律</li>
              </ul>
            </div>
          </div>

          {/* 模式选择和分析 */}
          <div className="space-y-4">
            {/* 模式选择 */}
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-300">
              <h4 className="font-bold text-indigo-900 mb-3 text-lg">🎭 艺术模式</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { 
                    value: 'triangle', 
                    label: '🔺 三角形艺术', 
                    desc: '等边三角形旋转生成',
                    formula: 'r(θ) = 80 + 3t'
                  },
                  { 
                    value: 'spiral', 
                    label: '🌀 螺旋线', 
                    desc: '阿基米德螺旋',
                    formula: 'r(θ) = 4t, θ = 8πt'
                  },
                  { 
                    value: 'wave', 
                    label: '🌊 波浪线', 
                    desc: '正弦余弦组合',
                    formula: 'y = sin(x·t) ± cos(x·t)'
                  },
                  { 
                    value: 'random', 
                    label: '🎲 随机线条', 
                    desc: '随机生成艺术',
                    formula: 'Random(θ, r)'
                  }
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => handlePatternChange(mode.value as Pattern)}
                    disabled={isPlaying}
                    className={`p-3 rounded-lg text-left transition-all ${
                      pattern === mode.value
                        ? 'bg-indigo-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-indigo-50 disabled:opacity-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{mode.label}</div>
                    <div className="text-xs opacity-75 mt-1">{mode.desc}</div>
                    <div className="text-[10px] font-mono mt-1 opacity-60">{mode.formula}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 实时统计 */}
            <motion.div
              key={`stats-${currentStep}`}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-300"
            >
              <h4 className="font-bold text-green-900 mb-3">📊 生成统计</h4>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-white rounded">
                  <span className="text-slate-700 text-sm">已绘制线条</span>
                  <span className="text-xl font-bold text-green-900">{lines.length}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded">
                  <span className="text-slate-700 text-sm">完成度</span>
                  <span className="text-xl font-bold text-green-900">
                    {((currentStep / totalSteps) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded">
                  <span className="text-slate-700 text-sm">当前颜色</span>
                  <div className="flex items-center gap-2">
                    {lines.length > 0 && (
                      <>
                        <div 
                          className="w-6 h-6 rounded border-2 border-slate-300"
                          style={{ backgroundColor: lines[lines.length - 1].color }}
                        />
                        <span className="text-xs font-mono text-slate-600">
                          HSL {((currentStep / totalSteps) * 360).toFixed(0)}°
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* 进度条 */}
              <div className="mt-3 bg-white rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>

            {/* 数学原理 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📐 数学原理</h4>
              <div className="text-sm text-amber-800 space-y-2">
                {pattern === 'triangle' && (
                  <div>
                    <strong>等边三角形</strong>：三个顶点相隔120°，
                    通过旋转角度θ和递增半径r创造螺旋效果。
                  </div>
                )}
                {pattern === 'spiral' && (
                  <div>
                    <strong>阿基米德螺旋</strong>：半径r与角度θ成正比，
                    公式 r = aθ，a控制螺旋密度。
                  </div>
                )}
                {pattern === 'wave' && (
                  <div>
                    <strong>波浪线</strong>：使用sin和cos函数，
                    频率随步骤增加，产生复杂波纹效果。
                  </div>
                )}
                {pattern === 'random' && (
                  <div>
                    <strong>随机艺术</strong>：随机角度和半径，
                    利用概率分布创造意外的美感。
                  </div>
                )}
              </div>
            </div>

            {/* 艺术技巧 */}
            <div className="p-4 bg-pink-50 rounded-lg">
              <h4 className="font-semibold text-pink-900 mb-2">🎨 生成艺术技巧</h4>
              <ul className="text-sm text-pink-800 space-y-1">
                <li>• <strong>色彩渐变</strong>：使用HSL色相循环</li>
                <li>• <strong>几何规律</strong>：基于数学公式</li>
                <li>• <strong>分层叠加</strong>：透明度0.8产生混色</li>
                <li>• <strong>对称美感</strong>：中心对称设计</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">📚 生成艺术（Generative Art）</h4>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎲</div>
              <div className="font-semibold text-slate-800 mb-1">算法驱动</div>
              <div className="text-sm text-slate-600">
                通过代码和数学公式自动生成艺术作品，而非手工绘制
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🔄</div>
              <div className="font-semibold text-slate-800 mb-1">随机性与确定性</div>
              <div className="text-sm text-slate-600">
                结合数学规律和随机元素，每次运行产生独特作品
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">✨</div>
              <div className="font-semibold text-slate-800 mb-1">参数化设计</div>
              <div className="text-sm text-slate-600">
                调整参数即可创造无限变化的视觉效果
              </div>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg">
            <h5 className="font-semibold text-indigo-900 mb-2">🎯 应用领域</h5>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-indigo-800">
              <div>• NFT数字艺术作品</div>
              <div>• 数据可视化美化</div>
              <div>• 建筑设计参数化</div>
              <div>• 品牌视觉识别系统</div>
              <div>• 游戏程序化生成</div>
              <div>• 交互装置艺术</div>
            </div>
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch08原文）</div>
          <pre>{`# ===== 示例4：参考线（axhline/axvline） =====
import matplotlib.pyplot as plt
import numpy as np

x_array = np.linspace(0, 4*np.pi, 101)
y_array = np.sin(x_array)

fig, ax = plt.subplots(figsize=(5, 3))
plt.plot(x_array, y_array, color='#0088FF')

# 水平参考线
plt.axhline(y=1, color='r', ls='--')
plt.axhline(y=0, color='r', ls='--')
plt.axhline(y=-1, color='r', ls='--')

# 竖直参考线
plt.axvline(x=np.pi, color='r', ls='--')
plt.axvline(x=2*np.pi, color='r', ls='--')
plt.axvline(x=3*np.pi, color='r', ls='--')

ax.set_xlabel('x')
ax.set_ylabel('f(x)')
plt.show()


# ===== 示例5：填充区域（fill_between） =====
# 填充曲线下方区域
fig, ax = plt.subplots(figsize=(5, 3))
plt.plot(x_array, y_array, color='#0088FF', linewidth=2)
plt.fill_between(x_array, y_array, 0, 
                 where=(y_array > 0), 
                 color='#0088FF', 
                 alpha=0.3)

ax.set_xlabel('x')
ax.set_ylabel('f(x)')
plt.show()


# ===== 示例6：多条曲线填充 =====
y1 = np.sin(x_array)
y2 = np.sin(2*x_array) * 0.5

fig, ax = plt.subplots(figsize=(5, 3))
plt.plot(x_array, y1, color='#0088FF', label='sin(x)')
plt.plot(x_array, y2, color='#FF6B00', label='0.5·sin(2x)')

# 填充两曲线之间区域
plt.fill_between(x_array, y1, y2, 
                 where=(y1 >= y2),
                 color='#0088FF', 
                 alpha=0.2)
plt.fill_between(x_array, y1, y2, 
                 where=(y1 < y2),
                 color='#FF6B00', 
                 alpha=0.2)

plt.legend()
plt.show()


# ===== 示例7：指定范围的参考线（hlines/vlines） =====
fig, ax = plt.subplots(figsize=(5, 3))
plt.plot(x_array, y_array, color='#0088FF')

# 指定范围的水平线
ax.hlines(y=1, xmin=np.pi/2-1, xmax=np.pi/2+1, 
         linewidth=2, color='r', ls='--')
ax.hlines(y=-1, xmin=3*np.pi/2-1, xmax=3*np.pi/2+1, 
         linewidth=2, color='r', ls='--')

# 指定范围的竖直线
ax.vlines(x=np.pi, ymin=-0.5, ymax=0.5, 
         linewidth=2, color='g', ls=':')

plt.show()


# 💡 关键学习点：
# 1. axhline()/axvline()：绘制贯穿全图的参考线
# 2. hlines()/vlines()：绘制指定范围的参考线
# 3. fill_between()：填充曲线下方或两曲线之间区域
# 4. where参数：条件填充，只填充满足条件的部分`}</pre>
            </div>
          </CardContent>
        </Card>
      );
};
export default GenerativeArtAnimator;
