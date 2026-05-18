'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

const LineGranularityLab = () => {
  const [granularity, setGranularity] = useState(50);
  const [functionType, setFunctionType] = useState<'sin' | 'complex' | 'sharp'>('sin');
  const [showPoints, setShowPoints] = useState(false);
  const [lineWidth, setLineWidth] = useState(2);
  const [showFeedback, setShowFeedback] = useState(false);

  // 生成函数数据
  const generateData = (n: number, type: string) => {
    const data = [];
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 4 * Math.PI;
      let y;
      if (type === 'sin') {
        y = Math.sin(x);
      } else if (type === 'complex') {
        y = Math.sin(x) * Math.exp(-x / 10) + Math.cos(x * 2) * 0.3;
      } else {
        // sharp - 尖锐变化
        y = Math.sin(x * 3) * (1 + Math.abs(Math.sin(x / 2)));
      }
      data.push({ x, y });
    }
    return data;
  };

  const data = useMemo(() => generateData(granularity, functionType), [granularity, functionType]);

  // 归一化到画布坐标
  const normalize = (val: number, min: number, max: number, canvasSize: number) => {
    return ((val - min) / (max - min)) * (canvasSize - 40) + 20;
  };

  const xMin = 0, xMax = 4 * Math.PI;
  const yMin = -2, yMax = 2;

  // 智能分析
  const analyzeGranularity = () => {
    const issues = [];
    const suggestions = [];
    let score = 50;

    if (functionType === 'sin') {
      if (granularity < 20) {
        issues.push('⚠️ 采样点过少，正弦波失真');
        suggestions.push('建议至少30个点以平滑展示正弦函数');
      } else if (granularity >= 30 && granularity <= 100) {
        score = 100;
        suggestions.push('✅ 采样点数适中，曲线平滑');
      } else if (granularity > 100) {
        issues.push('💡 采样点过多，计算冗余');
        suggestions.push('对于简单函数，50-100个点已足够');
      }
    } else if (functionType === 'sharp') {
      if (granularity < 50) {
        issues.push('⚠️ 尖锐变化处失真严重');
        suggestions.push('快速变化函数需要更多采样点（建议100+）');
      } else if (granularity >= 100) {
        score = 100;
        suggestions.push('✅ 高采样率，捕捉细节变化');
      }
    } else {
      if (granularity < 30) {
        issues.push('⚠️ 复杂函数需要更多采样点');
      } else if (granularity >= 50 && granularity <= 150) {
        score = 100;
        suggestions.push('✅ 采样适当，兼顾平滑度和效率');
      }
    }

    return { issues, suggestions, score: Math.max(0, score - issues.length * 20) };
  };

  const analysis = analyzeGranularity();

  const handleGranularityChange = (value: number) => {
    setGranularity(value);
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>📊 线图颗粒度实验室（Line Granularity Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          通过调整采样点数，理解颗粒度对曲线平滑度的影响
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${granularity}-${functionType}-${showPoints}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={400} height={300} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 坐标轴 */}
                <line x1={20} y1={150} x2={380} y2={150} stroke="#cbd5e1" strokeWidth={1} />
                <line x1={20} y1={20} x2={20} y2={280} stroke="#cbd5e1" strokeWidth={1} />

                {/* 刻度 */}
                {[0, 1, 2, 3, 4].map(i => (
                  <g key={`tick-x-${i}`}>
                    <line
                      x1={20 + (i / 4) * 360}
                      y1={150}
                      x2={20 + (i / 4) * 360}
                      y2={155}
                      stroke="#94a3b8"
                      strokeWidth={1}
                    />
                    <text
                      x={20 + (i / 4) * 360}
                      y={168}
                      textAnchor="middle"
                      fontSize={10}
                      fill="#64748b"
                    >
                      {(i * Math.PI).toFixed(1)}
                    </text>
                  </g>
                ))}

                {/* 绘制曲线 */}
                <AnimatePresence mode="wait">
                  <motion.path
                    key={`line-${granularity}-${functionType}`}
                    d={data.map((point, i) => {
                      const x = normalize(point.x, xMin, xMax, 400);
                      const y = normalize(-point.y, yMin, yMax, 300);
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    stroke="#3b82f6"
                    strokeWidth={lineWidth}
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                  />
                </AnimatePresence>

                {/* 采样点 */}
                {showPoints && data.map((point, i) => (
                  <motion.circle
                    key={`point-${i}`}
                    cx={normalize(point.x, xMin, xMax, 400)}
                    cy={normalize(-point.y, yMin, yMax, 300)}
                    r={3}
                    fill="#ef4444"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.01, duration: 0.2 }}
                  />
                ))}

                {/* 采样点数标注 */}
                <text x={200} y={15} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#1e293b">
                  {granularity} 个采样点
                </text>
              </svg>

              {/* 即时反馈 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-blue-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg">
              <h4 className="font-semibold text-cyan-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-cyan-800">
                <li>• 拖动滑块改变采样点数，观察曲线变化</li>
                <li>• 点数太少→曲线失真；点数太多→计算冗余</li>
                <li>• 切换函数类型，体验不同函数的采样需求</li>
                <li>• 开启"显示点"查看实际采样位置</li>
              </ul>
            </div>
          </div>

          {/* 控制和分析区域 */}
          <div className="space-y-4">
            {/* 智能评分 */}
            <motion.div
              key={`analysis-${granularity}-${functionType}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl border-2 ${
                analysis.score >= 80
                  ? 'bg-green-50 border-green-500'
                  : analysis.score >= 50
                  ? 'bg-amber-50 border-amber-500'
                  : 'bg-red-50 border-red-500'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="text-2xl">
                  {analysis.score >= 80 ? '✅' : analysis.score >= 50 ? '⚠️' : '❌'}
                </div>
                <div>
                  <div className="font-bold text-lg">颗粒度评分: {analysis.score}/100</div>
                  <div className="text-xs opacity-75">
                    当前: {granularity}点 × {functionType}函数
                  </div>
                </div>
              </div>

              {analysis.issues.length > 0 && (
                <div className="space-y-1 mb-2 text-sm">
                  {analysis.issues.map((issue, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      {issue}
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="space-y-1 text-sm">
                {analysis.suggestions.map((sug, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (analysis.issues.length + i) * 0.1 }}
                  >
                    {sug}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 颗粒度控制 */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between mb-2">
                <label className="font-semibold text-blue-900">采样点数</label>
                <span className="text-blue-700 font-mono">{granularity}</span>
              </div>
              <input
                type="range"
                min="5"
                max="200"
                step="5"
                value={granularity}
                onChange={(e) => handleGranularityChange(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-blue-700 mt-1">
                <span>粗糙(5)</span>
                <span>平滑(200)</span>
              </div>
            </div>

            {/* 函数类型 */}
            <div className="p-4 bg-purple-50 rounded-lg">
              <label className="font-semibold text-purple-900 mb-2 block">函数类型</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'sin', label: '正弦波', desc: '简单' },
                  { value: 'complex', label: '复合函数', desc: '中等' },
                  { value: 'sharp', label: '尖锐变化', desc: '困难' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => setFunctionType(type.value as any)}
                    className={`p-2 rounded-lg text-xs transition-all ${
                      functionType === type.value
                        ? 'bg-purple-500 text-white'
                        : 'bg-white hover:bg-purple-100'
                    }`}
                  >
                    <div className="font-semibold">{type.label}</div>
                    <div className="text-[10px] opacity-75">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 显示选项 */}
            <div className="space-y-3">
              <button
                onClick={() => setShowPoints(!showPoints)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showPoints
                    ? 'bg-red-500 text-white'
                    : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showPoints ? '✓ 显示采样点' : '○ 显示采样点'}
              </button>

              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>线条粗细</span>
                  <span>{lineWidth}px</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="0.5"
                  value={lineWidth}
                  onChange={(e) => setLineWidth(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* 性能提示 */}
            <div className="p-3 bg-amber-50 rounded-lg text-sm">
              <h4 className="font-semibold text-amber-900 mb-1">⚡ 性能考量</h4>
              <div className="text-amber-800 text-xs space-y-1">
                <div>当前数据点: {granularity}</div>
                <div>计算复杂度: O(n)</div>
                <div>渲染元素: {showPoints ? granularity + 1 : 1}</div>
                {granularity > 150 && (
                  <div className="text-amber-900 font-semibold mt-2">
                    ⚠️ 高采样率会增加计算开销
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200">
          <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📚 采样理论（Sampling Theory）</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">Nyquist-Shannon 采样定理</div>
                <div className="text-sm text-slate-600">
                  要完整还原信号，<strong>采样率必须至少是信号最高频率的2倍</strong>。
                  对于正弦波 sin(x)，理论上每周期至少需要2个点，但实际需要更多以保证平滑。
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">采样点数建议</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• <strong>简单函数</strong>（如sin、cos）：30-50点</li>
                  <li>• <strong>中等复杂度</strong>：50-100点</li>
                  <li>• <strong>快速变化/尖锐</strong>：100-200点</li>
                  <li>• <strong>平滑艺术曲线</strong>：200+点</li>
                </ul>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">欠采样问题</div>
                <div className="text-sm text-slate-600">
                  采样点太少会导致<strong>锯齿状曲线</strong>、<strong>失真</strong>、
                  甚至<strong>混叠（Aliasing）</strong>——高频信号被错误地表示为低频。
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">过采样权衡</div>
                <div className="text-sm text-slate-600">
                  采样点过多虽然曲线更平滑，但会：
                  <ul className="mt-1 space-y-1">
                    <li>• 增加计算时间</li>
                    <li>• 占用更多内存</li>
                    <li>• 文件体积变大</li>
                  </ul>
                  需要在<strong>视觉质量</strong>和<strong>性能</strong>间平衡。
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-100 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动手调整采样点数，建立"采样率→曲线质量"的直觉。
            理解采样定理的实际意义，学会为不同函数选择合适的颗粒度。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch08原文）</div>
          <pre>{`# ===== 示例1：线图颗粒度对比 =====
import matplotlib.pyplot as plt
import numpy as np

# 低颗粒度：9个点
x_low = np.linspace(0, 4*np.pi, 9)
y_low = np.sin(x_low)

fig, ax = plt.subplots(figsize=(5, 3))
plt.plot(x_low, y_low, '.--', ms=10, color='#0088FF')
ax.set_xlim((0, 4*np.pi))
ax.set_ylim((-1.2, 1.2))
ax.set_xlabel('x')
ax.set_ylabel('f(x)')
plt.show()

# 合理颗粒度：101个点
x_fine = np.linspace(0, 4*np.pi, 101)
y_fine = np.sin(x_fine)

fig, ax = plt.subplots(figsize=(5, 3))
plt.plot(x_fine, y_fine, color='#0088FF')  # 平滑曲线
ax.set_xlim((0, 4*np.pi))
ax.set_ylim((-1.2, 1.2))
ax.set_xlabel('x')
ax.set_ylabel('f(x)')
plt.show()


# ===== 示例2：阶跃图（step函数） =====
x_coarse = np.linspace(0, 4*np.pi, 25)
y_coarse = np.sin(x_coarse)

x_reference = np.linspace(0, 4*np.pi, 101)
y_reference = np.sin(x_reference)

fig, ax = plt.subplots(figsize=(5, 3))
plt.plot(x_reference, y_reference, '--', color='#888888')  # 参考线
plt.step(x_coarse, y_coarse, '.-', ms=10, color='#0088FF')  # 阶跃
# where参数：'pre'(向前填充), 'mid'(中间), 'post'(向后填充)

ax.set_xlabel('x')
ax.set_ylabel('f(x)')
plt.show()


# ===== 示例3：火柴梗图（stem函数） =====
# 绘制等差数列
n_array = np.arange(1, 21)
a_n = 1 + (n_array - 1) * 2  # 首项1，公差2

fig, ax = plt.subplots(figsize=(5, 3))
plt.stem(n_array, a_n)
ax.set_xlabel('$n$')
ax.set_ylabel('n-th term, $a_n$')
plt.show()

# 绘制二项分布PMF
from scipy.stats import binom
k_array = np.arange(0, 21)
pmf = binom.pmf(k_array, n=20, p=0.4)

plt.stem(k_array, pmf)
plt.xlabel('$x$')
plt.ylabel('PMF, $f_X(x)$')
plt.show()


# 💡 关键学习点：
# 1. linspace()控制采样点数：点数越多，曲线越平滑
# 2. plot()样式：'.-'点+虚线，'.--'点+虚线，纯线条
# 3. step()绘制阶跃图：where参数控制填充方向
# 4. stem()绘制火柴梗图：适合离散数据（数列、PMF）`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default LineGranularityLab;
