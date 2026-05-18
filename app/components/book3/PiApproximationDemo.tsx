'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const PiApproximationDemo = () => {
  const [currentN, setCurrentN] = useState(6);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const minN = 6;
  const maxN = 50;

  useEffect(() => {
    if (isPlaying && currentN < maxN) {
      const timer = setTimeout(() => {
        setCurrentN(prev => Math.min(prev + 1, maxN));
      }, 100 / speed);
      return () => clearTimeout(timer);
    } else if (currentN >= maxN) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentN, speed]);

  const handleReset = () => {
    setCurrentN(minN);
    setIsPlaying(false);
  };

  // 计算π的上下界
  const calculateBounds = (n: number) => {
    const lower = n * Math.sin(Math.PI / n);
    const upper = n * Math.tan(Math.PI / n);
    return { lower, upper };
  };

  // 生成数据点
  const generateData = () => {
    const data = [];
    for (let n = minN; n <= currentN; n++) {
      const { lower, upper } = calculateBounds(n);
      data.push({ n, lower, upper });
    }
    return data;
  };

  const data = generateData();
  const { lower: currentLower, upper: currentUpper } = calculateBounds(currentN);
  const error = currentUpper - currentLower;

  // SVG图表参数
  const width = 400;
  const height = 200;
  const padding = 40;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  // 缩放函数
  const xScale = (n: number) => padding + ((n - minN) / (maxN - minN)) * chartWidth;
  const yScale = (value: number) => height - padding - ((value - 2.8) / (3.5 - 2.8)) * chartHeight;

  // 生成路径
  const lowerPath = data.map((d, i) => 
    `${i === 0 ? 'M' : 'L'} ${xScale(d.n)} ${yScale(d.lower)}`
  ).join(' ');
  
  const upperPath = data.map((d, i) => 
    `${i === 0 ? 'M' : 'L'} ${xScale(d.n)} ${yScale(d.upper)}`
  ).join(' ');

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          用正多边形估算圆周率
        </h3>
        <p className="text-slate-600">
          观察π的上界和下界如何随着多边形边数增加而收敛
        </p>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex flex-wrap items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={currentN >= maxN}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            currentN >= maxN
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isPlaying ? '暂停' : currentN >= maxN ? '已完成' : '播放'}
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
        >
          重置
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">速度:</span>
          {[0.5, 1, 2, 5].map(s => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-3 py-1 rounded ${
                speed === s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 ml-auto">
          <span className="text-sm text-slate-600">边数 n:</span>
          <input
            type="range"
            min={minN}
            max={maxN}
            value={currentN}
            onChange={(e) => setCurrentN(Number(e.target.value))}
            className="w-32"
          />
          <span className="font-mono text-lg font-bold text-blue-700 w-12">{currentN}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 图表 */}
        <div className="bg-slate-50 p-4 rounded-lg">
          <svg width={width} height={height} className="w-full h-auto">
            {/* 坐标轴 */}
            <line
              x1={padding}
              y1={height - padding}
              x2={width - padding}
              y2={height - padding}
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <line
              x1={padding}
              y1={padding}
              x2={padding}
              y2={height - padding}
              stroke="#94a3b8"
              strokeWidth="2"
            />

            {/* π参考线 */}
            <line
              x1={padding}
              y1={yScale(Math.PI)}
              x2={width - padding}
              y2={yScale(Math.PI)}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text x={width - padding + 5} y={yScale(Math.PI) + 4} fontSize="12" fill="#ef4444">
              π
            </text>

            {/* 填充区域 */}
            <motion.path
              d={`${lowerPath} L ${xScale(currentN)} ${yScale(currentUpper)} ${upperPath.split('M')[1].split('').reverse().join('')} Z`}
              fill="rgba(59, 130, 246, 0.2)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />

            {/* 下界曲线 */}
            <motion.path
              d={lowerPath}
              stroke="#3b82f6"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            />

            {/* 上界曲线 */}
            <motion.path
              d={upperPath}
              stroke="#22c55e"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            />

            {/* 当前点标注 */}
            <circle cx={xScale(currentN)} cy={yScale(currentLower)} r="4" fill="#3b82f6" />
            <circle cx={xScale(currentN)} cy={yScale(currentUpper)} r="4" fill="#22c55e" />

            {/* 轴标签 */}
            <text x={width / 2} y={height - 10} fontSize="12" fill="#64748b" textAnchor="middle">
              边数 n
            </text>
            <text x={15} y={height / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 15, ${height / 2})`} textAnchor="middle">
              π估计值
            </text>

            {/* 刻度 */}
            {[10, 20, 30, 40, 50].map(n => (
              <g key={n}>
                <line
                  x1={xScale(n)}
                  y1={height - padding}
                  x2={xScale(n)}
                  y2={height - padding + 5}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                <text x={xScale(n)} y={height - padding + 15} fontSize="10" fill="#64748b" textAnchor="middle">
                  {n}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* 数据面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-red-900 mb-3">真实值</h4>
            <div className="font-mono text-2xl text-red-600">
              π = {Math.PI.toFixed(8)}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-900 mb-3">下界估计（内接多边形）</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">公式:</span>
                <span className="font-mono text-xs">n × sin(π/n)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">值:</span>
                <span className="font-mono text-blue-700 text-lg">{currentLower.toFixed(8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">误差:</span>
                <span className="font-mono text-xs">{(Math.PI - currentLower).toFixed(8)}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-3">上界估计（外接多边形）</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">公式:</span>
                <span className="font-mono text-xs">n × tan(π/n)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">值:</span>
                <span className="font-mono text-green-700 text-lg">{currentUpper.toFixed(8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">误差:</span>
                <span className="font-mono text-xs">{(currentUpper - Math.PI).toFixed(8)}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">估计区间</h4>
            <div className="space-y-2 text-sm">
              <div className="font-mono text-center text-purple-700">
                {currentLower.toFixed(6)} &lt; π &lt; {currentUpper.toFixed(6)}
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">区间宽度:</span>
                <span className="font-mono">{error.toFixed(8)}</span>
              </div>
              <div className="mt-2">
                <div className="text-xs text-slate-600 mb-1">收敛进度</div>
                <div className="relative h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="absolute h-full bg-gradient-to-r from-purple-400 to-pink-500"
                    initial={{ width: '0%' }}
                    animate={{ width: `${Math.min(100, ((currentN - minN) / (maxN - minN)) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 数学原理：</strong>
        随着正多边形边数n趋向无穷，内接多边形周长从下方逼近2π，外接多边形周长从上方逼近2π。
        当n→∞时，lim[n×sin(π/n)] = π，lim[n×tan(π/n)] = π。
      </div>
    </div>
  );
};

export default PiApproximationDemo;
