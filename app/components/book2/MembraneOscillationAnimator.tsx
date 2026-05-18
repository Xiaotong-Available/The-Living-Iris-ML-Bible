'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

const MembraneOscillationAnimator = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [mode_m, setModeM] = useState(0);
  const [mode_n, setModeN] = useState(1);
  const [amplitude, setAmplitude] = useState(1);
  const [showWaveform, setShowWaveform] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalSteps = 100;
  const gridSize = 25;

  // 简化的贝塞尔函数近似（仅用于演示）
  const besselJ = (m: number, x: number) => {
    if (Math.abs(x) < 0.01) return m === 0 ? 1 : 0;
    // 简化近似
    const x2 = x / 2;
    if (m === 0) {
      return Math.cos(x) + Math.sin(x) / x;
    } else if (m === 1) {
      return Math.sin(x) / x - Math.cos(x);
    } else {
      return Math.sin(x - m * Math.PI / 2) / Math.sqrt(x);
    }
  };

  // 生成薄膜振荡数据
  const membraneData = useMemo(() => {
    const points = [];
    const t = (currentStep / totalSteps) * 2 * Math.PI;
    
    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize; j++) {
        const x = (i / gridSize - 0.5) * 2;
        const y = (j / gridSize - 0.5) * 2;
        const r = Math.sqrt(x * x + y * y);
        const theta = Math.atan2(y, x);
        
        if (r <= 1) {
          // 薄膜振荡方程解
          const k = 2.4 + mode_n; // 简化的特征值
          const radialPart = besselJ(mode_m, k * r);
          const angularPart = Math.cos(mode_m * theta);
          const timePart = Math.cos(k * t);
          
          const z = amplitude * radialPart * angularPart * timePart * 0.3;
          
          points.push({ x, y, z, r, valid: true });
        } else {
          points.push({ x, y, z: 0, r, valid: false });
        }
      }
    }
    
    return points;
  }, [currentStep, mode_m, mode_n, amplitude, totalSteps, gridSize]);

  // 三维投影
  const project3D = (x: number, y: number, z: number) => {
    const scale = 150;
    const elevRad = 30 * Math.PI / 180;
    const azimRad = 45 * Math.PI / 180;
    
    const x1 = x * Math.cos(azimRad) - y * Math.sin(azimRad);
    const y1 = x * Math.sin(azimRad) + y * Math.cos(azimRad);
    const z1 = z;
    
    const y2 = y1 * Math.cos(elevRad) - z1 * Math.sin(elevRad);
    const z2 = y1 * Math.sin(elevRad) + z1 * Math.cos(elevRad);
    
    return {
      x: 200 + x1 * scale,
      y: 200 - y2 * scale,
      z: z2
    };
  };

  // 播放动画
  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const interval = setInterval(() => {
        setCurrentStep(prev => (prev + 1) % totalSteps);
      }, 50 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    }
  }, [isPlaying, currentStep, speed, totalSteps]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  // 获取颜色
  const getColor = (z: number) => {
    const normalized = (z + amplitude * 0.3) / (amplitude * 0.6);
    const hue = 200 + normalized * 100;
    return `hsl(${hue}, 70%, 60%)`;
  };

  // 排序点
  const sortedPoints = useMemo(() => {
    return membraneData
      .filter(p => p.valid)
      .map(p => ({ ...p, proj: project3D(p.x, p.y, p.z) }))
      .sort((a, b) => a.proj.z - b.proj.z);
  }, [membraneData]);

  // 模态信息
  const getModeInfo = () => {
    if (mode_m === 0 && mode_n === 1) {
      return { name: '基础模态', desc: '最低频率振动' };
    } else if (mode_m === 1 && mode_n === 1) {
      return { name: '第一阶模态', desc: '单节点线' };
    } else if (mode_m === 0 && mode_n === 2) {
      return { name: '径向模态', desc: '同心圆节点' };
    } else if (mode_m === 2 && mode_n === 1) {
      return { name: '双节点模态', desc: '两条节点线' };
    } else {
      return { name: `(${mode_m}, ${mode_n})模态`, desc: '高阶振动' };
    }
  };

  const modeInfo = getModeInfo();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>〰️ 薄膜振荡动画器（Membrane Oscillation Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察圆形薄膜的振荡模式演化
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 边界圆 */}
                <circle
                  cx={200}
                  cy={200}
                  r={150}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth={2}
                  strokeDasharray="4"
                />

                {/* 薄膜振荡 */}
                {showWaveform && sortedPoints.map((point, i) => {
                  const color = getColor(point.z);
                  const size = 2.5;
                  
                  return (
                    <motion.circle
                      key={`membrane-${i}`}
                      cx={point.proj.x}
                      cy={point.proj.y}
                      r={size}
                      fill={color}
                      opacity={0.7}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.1 }}
                    />
                  );
                })}

                {/* 中心标记 */}
                <circle cx={200} cy={200} r={3} fill="#ef4444" />

                {/* 标题 */}
                <text x={200} y={30} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#1e293b">
                  {modeInfo.name}
                </text>
                <text x={200} y={50} textAnchor="middle" fontSize={11} fill="#64748b">
                  m={mode_m}, n={mode_n}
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
                  className="flex-1 px-4 py-2 bg-violet-500 hover:bg-violet-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  {isPlaying ? '⏸ 振荡中...' : '▶️ 播放'}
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
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">👀 观察要点</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 薄膜上下振荡（颜色深浅变化）</li>
                <li>• 节点线：振幅为零的位置</li>
                <li>• (m,n)模态决定振荡模式</li>
                <li>• 周期性往复运动</li>
              </ul>
            </div>
          </div>

          {/* 参数和分析 */}
          <div className="space-y-4">
            {/* 振动模态 */}
            <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl border-2 border-violet-300">
              <h4 className="font-bold text-violet-900 mb-3 text-lg">🎵 振动模态</h4>
              
              <div className="grid grid-cols-2 gap-3 mb-3">
                {[
                  { m: 0, n: 1, label: '基础', emoji: '⭕' },
                  { m: 1, n: 1, label: '一阶', emoji: '➗' },
                  { m: 0, n: 2, label: '径向', emoji: '🎯' },
                  { m: 2, n: 1, label: '双节点', emoji: '✖️' }
                ].map(preset => (
                  <button
                    key={`${preset.m}-${preset.n}`}
                    onClick={() => {
                      setModeM(preset.m);
                      setModeN(preset.n);
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className={`p-2 rounded-lg text-left transition-all text-sm ${
                      mode_m === preset.m && mode_n === preset.n
                        ? 'bg-violet-500 text-white'
                        : 'bg-white hover:bg-violet-50 disabled:opacity-50'
                    }`}
                  >
                    <div className="font-semibold">{preset.emoji} {preset.label}</div>
                    <div className="text-xs opacity-75">m={preset.m}, n={preset.n}</div>
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>角向模数 m</span>
                    <span className="font-mono">{mode_m}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={mode_m}
                    onChange={(e) => {
                      setModeM(parseInt(e.target.value));
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>径向模数 n</span>
                    <span className="font-mono">{mode_n}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="3"
                    step="1"
                    value={mode_n}
                    onChange={(e) => {
                      setModeN(parseInt(e.target.value));
                      handleReset();
                    }}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 振幅控制 */}
            <div className="p-3 bg-blue-50 rounded-lg">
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
                onChange={(e) => setAmplitude(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            {/* 显示选项 */}
            <div>
              <button
                onClick={() => setShowWaveform(!showWaveform)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showWaveform ? 'bg-green-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showWaveform ? '✓ 显示波形' : '○ 显示波形'}
              </button>
            </div>

            {/* 模态信息 */}
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">📊 当前模态</h4>
              <div className="text-sm text-purple-800 space-y-2">
                <div className="p-2 bg-white rounded">
                  <div className="font-semibold">{modeInfo.name}</div>
                  <div className="text-xs mt-1">{modeInfo.desc}</div>
                </div>
                <div className="text-xs">
                  <strong>m</strong>: 角向节点线数量
                  <br/>
                  <strong>n</strong>: 径向节点圆数量
                </div>
              </div>
            </div>

            {/* 物理说明 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">⚛️ 物理原理</h4>
              <div className="text-sm text-amber-800 space-y-1 text-xs">
                <div>• <strong>波动方程</strong>：∂²u/∂t² = c²∇²u</div>
                <div>• <strong>贝塞尔函数</strong>：径向解</div>
                <div>• <strong>驻波</strong>：周期性振荡</div>
                <div>• <strong>节点</strong>：振幅为零的点</div>
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">🎓 薄膜振荡理论</h4>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">〰️</div>
              <div className="font-semibold text-slate-800 mb-1">波动方程</div>
              <div className="text-sm text-slate-600 text-xs">
                二维波动方程描述薄膜振动。
                解包含贝塞尔函数和三角函数。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎵</div>
              <div className="font-semibold text-slate-800 mb-1">振动模态</div>
              <div className="text-sm text-slate-600 text-xs">
                (m,n)表示不同的振动模式。
                每个模态有特定的频率。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <div className="font-semibold text-slate-800 mb-1">节点</div>
              <div className="text-sm text-slate-600 text-xs">
                节点线/圆是振幅恒为零的位置。
                m条径向线，n-1个同心圆。
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-50 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动画观察薄膜振荡的物理过程。
            理解不同模态的振动形态，感受波动方程解的几何意义。
          </div>
        </div>

        {/* Python代码 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">Python实现</div>
          <pre>{`import numpy as np
import matplotlib.pyplot as plt
from scipy.special import jv  # 贝塞尔函数
from mpl_toolkits.mplot3d import Axes3D

# 参数
m, n = ${mode_m}, ${mode_n}  # 模态数
amplitude = ${amplitude}
frames = ${totalSteps}

# 生成网格
theta = np.linspace(0, 2*np.pi, ${gridSize})
r = np.linspace(0, 1, ${gridSize})
R, Theta = np.meshgrid(r, theta)

# 贝塞尔函数的第n个零点（简化）
k = 2.4 + n

# 时间循环
for t_step in range(frames):
    t = (t_step / frames) * 2 * np.pi
    
    # 薄膜振荡方程解
    Z = amplitude * jv(m, k*R) * np.cos(m*Theta) * np.cos(k*t)
    
    # 转换为笛卡尔坐标
    X = R * np.cos(Theta)
    Y = R * np.sin(Theta)
    
    # 绘制
    fig = plt.figure()
    ax = fig.add_subplot(111, projection='3d')
    ax.plot_surface(X, Y, Z, cmap='viridis')
    plt.pause(0.05)
    plt.clf()

plt.show()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default MembraneOscillationAnimator;
