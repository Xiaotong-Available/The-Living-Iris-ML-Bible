'use client';
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type StatType = 'mean' | 'std' | 'max' | 'min';

export default function RollingWindowSimulator() {
  const [windowLength, setWindowLength] = useState(50);
  const [statType, setStatType] = useState<StatType>('mean');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showGuide, setShowGuide] = useState(false);

  const timeSeriesData = useMemo(() => {
    const n = 300;
    const data: number[] = [];
    let value = 100;
    for (let i = 0; i < n; i++) {
      value += (Math.random() - 0.5) * 10;
      if (i === 150) value += 30;
      data.push(value);
    }
    return data;
  }, []);

  const rollingStats = useMemo(() => {
    const result: number[] = [];
    for (let i = windowLength - 1; i < timeSeriesData.length; i++) {
      const window = timeSeriesData.slice(i - windowLength + 1, i + 1);
      let stat = 0;
      if (statType === 'mean') {
        stat = window.reduce((a, b) => a + b, 0) / window.length;
      } else if (statType === 'std') {
        const mean = window.reduce((a, b) => a + b, 0) / window.length;
        const variance = window.reduce((a, b) => a + (b - mean) ** 2, 0) / window.length;
        stat = Math.sqrt(variance);
      } else if (statType === 'max') {
        stat = Math.max(...window);
      } else if (statType === 'min') {
        stat = Math.min(...window);
      }
      result.push(stat);
    }
    return result;
  }, [timeSeriesData, windowLength, statType]);

  const maxSteps = timeSeriesData.length - windowLength;

  useEffect(() => {
    if (isPlaying && currentStep < maxSteps) {
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= maxSteps - 1) {
            setIsPlaying(false);
            return maxSteps - 1;
          }
          return prev + 1;
        });
      }, 800 / speed);
      return () => clearInterval(interval);
    }
  }, [isPlaying, currentStep, maxSteps, speed]);

  const reset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const stepForward = useCallback(() => {
    if (currentStep < maxSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, maxSteps]);

  const stepBackward = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const width = 900;
  const height = 400;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const yMin = Math.min(...timeSeriesData, ...rollingStats) * 0.95;
  const yMax = Math.max(...timeSeriesData, ...rollingStats) * 1.05;

  const xScale = (i: number) => padding.left + (i / (timeSeriesData.length - 1)) * chartWidth;
  const yScale = (v: number) => padding.top + chartHeight - ((v - yMin) / (yMax - yMin)) * chartHeight;

  const windowStart = currentStep;
  const windowEnd = currentStep + windowLength;

  const progressPercent = (currentStep / maxSteps) * 100;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              移动窗口模拟器
            </h3>
            <p className="text-blue-100 text-sm">
              观察窗口如何滑动并计算统计量
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowGuide(!showGuide)}
            className="px-3 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg text-sm flex items-center gap-2"
          >
            <span>💡</span>
            {showGuide ? '隐藏引导' : '显示引导'}
          </motion.button>
        </div>
      </div>

      <div className="p-6">
        <AnimatePresence>
          {showGuide && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  🎯
                </motion.span>
                <div>
                  <h4 className="font-bold text-blue-800 mb-2">如何使用</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>播放按钮：</strong>自动播放窗口滑动动画</li>
                    <li>• <strong>步进按钮：</strong>单步控制窗口移动</li>
                    <li>• <strong>窗口长度：</strong>调节回望窗口的长度（影响平滑度）</li>
                    <li>• <strong>统计量类型：</strong>切换计算均值、标准差、最大值或最小值</li>
                    <li>• <strong>速度控制：</strong>调节动画播放速度</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-6 grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                窗口长度 L = {windowLength}
              </label>
            </div>
            <input
              type="range"
              min="20"
              max="150"
              step="10"
              value={windowLength}
              onChange={(e) => {
                setWindowLength(parseInt(e.target.value));
                setCurrentStep(0);
              }}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>20（响应快）</span>
              <span>150（平滑）</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                动画速度 = {speed.toFixed(1)}x
              </label>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5x</span>
              <span>2.0x</span>
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-3 items-center">
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                isPlaying
                  ? 'bg-orange-500 text-white'
                  : 'bg-blue-500 text-white'
              }`}
            >
              <span>{isPlaying ? '⏸️' : '▶️'}</span>
              {isPlaying ? '暂停' : '播放'}
            </motion.button>

            <button
              onClick={reset}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium transition-colors"
            >
              🔄 重置
            </button>
          </div>

          <div className="flex gap-1">
            <button
              onClick={stepBackward}
              disabled={currentStep === 0}
              className="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ◀️
            </button>
            <button
              onClick={stepForward}
              disabled={currentStep >= maxSteps - 1}
              className="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ▶️
            </button>
          </div>

          <div className="flex gap-2 ml-auto">
            {['mean', 'std', 'max', 'min'].map((type) => (
              <button
                key={type}
                onClick={() => {
                  setStatType(type as StatType);
                  setCurrentStep(0);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  statType === type
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-400'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type === 'mean' && '均值'}
                {type === 'std' && '标准差'}
                {type === 'max' && '最大值'}
                {type === 'min' && '最小值'}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mb-4">
          <div className="bg-slate-200 h-2 rounded-full overflow-hidden">
            <motion.div
              className="bg-blue-500 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>步骤: {currentStep + 1} / {maxSteps}</span>
            <span>进度: {progressPercent.toFixed(1)}%</span>
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              移动窗口：{statType === 'mean' ? '均值' : statType === 'std' ? '标准差' : statType === 'max' ? '最大值' : '最小值'}计算
            </text>

            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            <path
              d={timeSeriesData.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(v)}`).join(' ')}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={2}
            />

            <motion.rect
              x={xScale(windowStart)}
              y={padding.top}
              width={xScale(windowEnd) - xScale(windowStart)}
              height={chartHeight}
              fill="rgba(59, 130, 246, 0.1)"
              stroke="#3b82f6"
              strokeWidth={2}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />

            {timeSeriesData.slice(windowStart, windowEnd).map((v, i) => (
              <motion.circle
                key={windowStart + i}
                cx={xScale(windowStart + i)}
                cy={yScale(v)}
                r={3}
                fill="#3b82f6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.2 }}
              />
            ))}

            <AnimatePresence>
              {currentStep > 0 && (
                <motion.path
                  d={rollingStats.slice(0, currentStep + 1).map((v, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${yScale(v)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#f97316"
                  strokeWidth={3}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </AnimatePresence>

            {currentStep > 0 && (
              <motion.circle
                cx={xScale(windowLength - 1 + currentStep)}
                cy={yScale(rollingStats[currentStep])}
                r={5}
                fill="#f97316"
                stroke="white"
                strokeWidth={2}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
            )}

            <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              时间 (t)
            </text>
            <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
              数值
            </text>
          </svg>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
          <h4 className="font-bold text-blue-800 mb-4">📊 移动窗口工作原理</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">核心机制</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>窗口滑动：</strong>从左向右逐步移动</div>
                <div>• <strong>局部计算：</strong>每个位置计算窗口内统计量</div>
                <div>• <strong>输出序列：</strong>统计量连成新的时间序列</div>
                <div>• <strong>长度影响：</strong>输出长度 = 原始长度 - 窗口长度 + 1</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-green-700 mb-3 text-sm">参数权衡</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>窗口短（L=20）：</strong>响应快，但曲线波动大</div>
                <div>• <strong>窗口长（L=150）：</strong>曲线平滑，但响应慢</div>
                <div>• <strong>均值：</strong>最常用，平滑数据</div>
                <div>• <strong>标准差：</strong>衡量波动率</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
          <div className="flex gap-3">
            <motion.span
              className="text-blue-500 text-xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              💡
            </motion.span>
            <div>
              <div className="font-bold text-blue-800 mb-2">为什么要用移动窗口？</div>
              <div className="text-xs text-blue-700 space-y-1">
                <div>• <strong>平滑数据：</strong>消除短期噪音，突出长期趋势</div>
                <div>• <strong>动态分析：</strong>观察统计特征随时间的变化</div>
                <div>• <strong>异常检测：</strong>±2σ带检测超出正常范围的数据</div>
                <div>• <strong>广泛应用：</strong>股票技术分析、信号处理、时间序列预测</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
