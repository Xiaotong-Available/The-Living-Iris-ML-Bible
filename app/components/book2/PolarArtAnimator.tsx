'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type ArtPattern = 'flower' | 'mandala' | 'spiral-art' | 'geometric';

const PolarArtAnimator = () => {
  const [pattern, setPattern] = useState<ArtPattern>('flower');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [paths, setPaths] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [totalSteps, setTotalSteps] = useState(30);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 生成极坐标艺术路径
  const generatePath = (step: number, patternType: ArtPattern) => {
    const points = [];
    const segments = 200;
    
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments);
      let theta = 0;
      let r = 0;
      
      if (patternType === 'flower') {
        // 花瓣艺术：r = sin(n·θ) with varying n
        theta = t * 2 * Math.PI;
        const n = 5 + step * 0.3;
        r = 80 * (1 + 0.5 * Math.sin(n * theta));
      } else if (patternType === 'mandala') {
        // 曼陀罗：多层玫瑰线组合
        theta = t * 2 * Math.PI;
        const layers = 3;
        r = 60;
        for (let k = 1; k <= layers; k++) {
          r += 20 * Math.sin(k * 6 * theta + step * 0.1);
        }
      } else if (patternType === 'spiral-art') {
        // 螺旋艺术：r = a·θ + sin(b·θ)
        theta = t * 4 * Math.PI;
        r = step * 2 + 50 * Math.sin(8 * theta);
      } else {
        // 几何图案：多边形变形
        const sides = 6;
        theta = t * 2 * Math.PI;
        r = 80 + 30 * Math.cos(sides * theta + step * 0.2);
      }
      
      // 转换为笛卡尔坐标
      const x = 200 + r * Math.cos(theta);
      const y = 200 + r * Math.sin(theta);
      points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
    }
    
    // 闭合路径
    points.push('Z');
    return points.join(' ');
  };

  // 生成颜色
  const generateColor = (step: number) => {
    const hue = (step / totalSteps) * 360;
    return `hsl(${hue}, 70%, 60%)`;
  };

  // 播放控制
  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const interval = setInterval(() => {
        const newPath = generatePath(currentStep, pattern);
        const newColor = generateColor(currentStep);
        setPaths(prev => [...prev, newPath]);
        setColors(prev => [...prev, newColor]);
        setCurrentStep(prev => prev + 1);
      }, 150 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, totalSteps, pattern, speed]);

  const handleReset = () => {
    setIsPlaying(false);
    setPaths([]);
    setColors([]);
    setCurrentStep(0);
  };

  const handlePlay = () => {
    if (currentStep >= totalSteps) {
      handleReset();
    }
    setIsPlaying(true);
  };

  const handlePatternChange = (newPattern: ArtPattern) => {
    setPattern(newPattern);
    handleReset();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>✨ 极坐标艺术动画器（Polar Art Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察极坐标艺术图案的逐层生成过程
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-gradient-to-br from-slate-900 to-slate-800">
                {/* 极坐标参考网格 */}
                <g opacity={0.2}>
                  {[1, 2, 3].map(r => (
                    <circle
                      key={`ref-${r}`}
                      cx={200}
                      cy={200}
                      r={r * 60}
                      stroke="#94a3b8"
                      strokeWidth={0.5}
                      fill="none"
                    />
                  ))}
                </g>

                {/* 逐层绘制路径 */}
                <AnimatePresence>
                  {paths.map((path, i) => (
                    <motion.path
                      key={`path-${i}`}
                      d={path}
                      stroke={colors[i]}
                      strokeWidth={1.5}
                      fill="none"
                      opacity={0.6}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.6 }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  ))}
                </AnimatePresence>

                {/* 中心点 */}
                <circle cx={200} cy={200} r={2} fill="#fff" opacity={0.5} />
              </svg>

              {/* 进度指示器 */}
              <div className="absolute top-2 left-2 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                层数: {currentStep} / {totalSteps}
              </div>

              {/* 模式标签 */}
              <div className="absolute top-2 right-2 bg-white/90 px-3 py-1 rounded text-sm font-semibold">
                {pattern === 'flower' && '🌸 花瓣'}
                {pattern === 'mandala' && '🕉 曼陀罗'}
                {pattern === 'spiral-art' && '🌀 螺旋'}
                {pattern === 'geometric' && '⬡ 几何'}
              </div>
            </div>

            {/* 控制面板 */}
            <div className="p-4 bg-slate-50 rounded-lg space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlay}
                  disabled={isPlaying}
                  className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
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
                  <span>层数</span>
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
            <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-2">🎨 观察要点</h4>
              <ul className="space-y-1 text-sm text-indigo-800">
                <li>• 注意每层图案如何基于极坐标函数生成</li>
                <li>• 观察颜色渐变（HSL色相循环）</li>
                <li>• 不同模式展示不同的对称性</li>
                <li>• 暂停后可仔细查看中间状态</li>
              </ul>
            </div>
          </div>

          {/* 模式选择和分析 */}
          <div className="space-y-4">
            {/* 艺术模式选择 */}
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-300">
              <h4 className="font-bold text-purple-900 mb-3 text-lg">🎭 艺术模式</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { 
                    value: 'flower', 
                    label: '🌸 花瓣艺术', 
                    desc: '动态花瓣展开',
                    formula: 'r = f(sin(nθ))'
                  },
                  { 
                    value: 'mandala', 
                    label: '🕉 曼陀罗', 
                    desc: '多层玫瑰线',
                    formula: 'r = Σ sin(kθ)'
                  },
                  { 
                    value: 'spiral-art', 
                    label: '🌀 螺旋艺术', 
                    desc: '振荡螺旋',
                    formula: 'r = aθ + sin(bθ)'
                  },
                  { 
                    value: 'geometric', 
                    label: '⬡ 几何图案', 
                    desc: '多边形变形',
                    formula: 'r = a + cos(nθ)'
                  }
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => handlePatternChange(mode.value as ArtPattern)}
                    disabled={isPlaying}
                    className={`p-3 rounded-lg text-left transition-all ${
                      pattern === mode.value
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-purple-50 disabled:opacity-50'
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
              className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-300"
            >
              <h4 className="font-bold text-blue-900 mb-3">📊 生成统计</h4>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-white rounded">
                  <span className="text-slate-700 text-sm">已绘制层数</span>
                  <span className="text-xl font-bold text-blue-900">{paths.length}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded">
                  <span className="text-slate-700 text-sm">完成度</span>
                  <span className="text-xl font-bold text-blue-900">
                    {((currentStep / totalSteps) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded">
                  <span className="text-slate-700 text-sm">当前色相</span>
                  <div className="flex items-center gap-2">
                    {colors.length > 0 && (
                      <>
                        <div 
                          className="w-6 h-6 rounded border-2 border-slate-300"
                          style={{ backgroundColor: colors[colors.length - 1] }}
                        />
                        <span className="text-xs font-mono text-slate-600">
                          {((currentStep / totalSteps) * 360).toFixed(0)}°
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* 进度条 */}
              <div className="mt-3 bg-white rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-400 to-cyan-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>

            {/* 极坐标对称性 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">🔄 对称性原理</h4>
              <div className="text-sm text-amber-800 space-y-2">
                {pattern === 'flower' && (
                  <div>花瓣艺术展示<strong>旋转对称性</strong>，每个花瓣相隔相等角度分布。</div>
                )}
                {pattern === 'mandala' && (
                  <div>曼陀罗具有<strong>多重对称性</strong>，多层玫瑰线叠加产生复杂图案。</div>
                )}
                {pattern === 'spiral-art' && (
                  <div>螺旋艺术结合<strong>径向增长</strong>和<strong>周期振荡</strong>。</div>
                )}
                {pattern === 'geometric' && (
                  <div>几何图案基于<strong>正多边形</strong>的极坐标表示。</div>
                )}
              </div>
            </div>

            {/* 艺术技巧 */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">✨ 生成艺术技巧</h4>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• <strong>参数化</strong>：通过公式参数控制形状</li>
                <li>• <strong>叠加</strong>：多层图案透明叠加</li>
                <li>• <strong>色彩</strong>：HSL色相渐变</li>
                <li>• <strong>对称</strong>：极坐标天然对称</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">📚 极坐标生成艺术</h4>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold text-slate-800 mb-1">对称美学</div>
              <div className="text-sm text-slate-600">
                极坐标系统天然具有旋转对称性，适合创造规律美的艺术作品
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🔢</div>
              <div className="font-semibold text-slate-800 mb-1">数学公式</div>
              <div className="text-sm text-slate-600">
                通过调整函数参数（如sin的频率、振幅），产生无限变化
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🌈</div>
              <div className="font-semibold text-slate-800 mb-1">颜色编码</div>
              <div className="text-sm text-slate-600">
                使用HSL色彩空间，通过色相循环产生渐变效果
              </div>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg">
            <h5 className="font-semibold text-indigo-900 mb-2">🌍 自然界中的极坐标</h5>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-indigo-800">
              <div>• 🌻 向日葵种子排列（斐波那契螺旋）</div>
              <div>• 🐚 鹦鹉螺壳（对数螺旋）</div>
              <div>• ❄️ 雪花晶体（六重对称）</div>
              <div>• 🌸 花瓣排列（旋转对称）</div>
              <div>• 🕸️ 蜘蛛网（径向+环形结构）</div>
              <div>• 🌀 银河系旋臂（螺旋结构）</div>
            </div>
          </div>
        </div>

        {/* Python代码 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">Python极坐标艺术代码</div>
          <pre>{`import numpy as np
import matplotlib.pyplot as plt

fig, ax = plt.subplots(subplot_kw={'projection': 'polar'}, 
                       figsize=(8, 8), facecolor='black')

# 多层图案叠加
n_layers = ${totalSteps}
for i in range(n_layers):
    theta = np.linspace(0, 2*np.pi, 200)
    
    # 花瓣艺术公式
    n = 5 + i * 0.3
    r = 1 + 0.5 * np.sin(n * theta)
    
    # 颜色渐变
    color = plt.cm.hsv(i / n_layers)
    
    ax.plot(theta, r, color=color, linewidth=1.5, alpha=0.6)

ax.set_ylim(0, 2)
ax.axis('off')
plt.tight_layout()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default PolarArtAnimator;
