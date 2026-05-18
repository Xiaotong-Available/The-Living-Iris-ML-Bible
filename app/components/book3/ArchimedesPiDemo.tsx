'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IterationData {
  n: number;
  upper: number;
  lower: number;
}

const ArchimedesPiDemo = () => {
  const [currentIteration, setCurrentIteration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const nValues = [6, 12, 24, 48, 96];

  // 计算迭代数据
  const calculateIterations = (): IterationData[] => {
    const data: IterationData[] = [];
    let A_i = 6 * Math.tan(Math.PI / 6); // 初始上界
    let B_i = 6 * Math.sin(Math.PI / 6); // 初始下界

    for (const n of nValues) {
      data.push({ n, upper: A_i, lower: B_i });
      // 更新上下界
      const A_next = (2 * A_i * B_i) / (A_i + B_i);
      const B_next = Math.sqrt(A_i * B_i);
      A_i = A_next;
      B_i = B_next;
    }
    return data;
  };

  const iterationData = calculateIterations();

  useEffect(() => {
    if (isPlaying && currentIteration < iterationData.length - 1) {
      const timer = setTimeout(() => {
        setCurrentIteration(prev => prev + 1);
      }, 2000 / speed);
      return () => clearTimeout(timer);
    } else if (currentIteration >= iterationData.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentIteration, speed, iterationData.length]);

  const handleReset = () => {
    setCurrentIteration(0);
    setIsPlaying(false);
  };

  const currentData = iterationData[currentIteration];
  const error = currentData.upper - currentData.lower;
  const midpoint = (currentData.upper + currentData.lower) / 2;

  // SVG图表参数
  const width = 500;
  const height = 250;
  const padding = 60;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  // 缩放函数
  const xScale = (index: number) => padding + (index / (nValues.length - 1)) * chartWidth;
  const yScale = (value: number) => height - padding - ((value - 3.0) / (3.3 - 3.0)) * chartHeight;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          阿基米德迭代法估算圆周率
        </h3>
        <p className="text-slate-600">
          通过递推公式不断缩小π的上下界区间
        </p>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex flex-wrap items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={currentIteration >= iterationData.length - 1}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            currentIteration >= iterationData.length - 1
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          {isPlaying ? '暂停' : currentIteration >= iterationData.length - 1 ? '已完成' : '播放'}
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
        >
          重置
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">速度:</span>
          {[0.5, 1, 2].map(s => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-3 py-1 rounded ${
                speed === s ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className="ml-auto text-sm text-slate-600">
          迭代: {currentIteration + 1} / {iterationData.length}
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
            {iterationData.slice(0, currentIteration + 1).map((d, i) => {
              if (i === 0) return null;
              const prevD = iterationData[i - 1];
              return (
                <motion.polygon
                  key={i}
                  points={`
                    ${xScale(i - 1)},${yScale(prevD.lower)}
                    ${xScale(i)},${yScale(d.lower)}
                    ${xScale(i)},${yScale(d.upper)}
                    ${xScale(i - 1)},${yScale(prevD.upper)}
                  `}
                  fill="rgba(34, 197, 94, 0.15)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              );
            })}

            {/* 下界折线 */}
            {iterationData.slice(0, currentIteration + 1).map((d, i) => {
              if (i === 0) return null;
              const prevD = iterationData[i - 1];
              return (
                <motion.line
                  key={`lower-${i}`}
                  x1={xScale(i - 1)}
                  y1={yScale(prevD.lower)}
                  x2={xScale(i)}
                  y2={yScale(d.lower)}
                  stroke="#3b82f6"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              );
            })}

            {/* 上界折线 */}
            {iterationData.slice(0, currentIteration + 1).map((d, i) => {
              if (i === 0) return null;
              const prevD = iterationData[i - 1];
              return (
                <motion.line
                  key={`upper-${i}`}
                  x1={xScale(i - 1)}
                  y1={yScale(prevD.upper)}
                  x2={xScale(i)}
                  y2={yScale(d.upper)}
                  stroke="#22c55e"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              );
            })}

            {/* 数据点 */}
            {iterationData.slice(0, currentIteration + 1).map((d, i) => (
              <g key={`point-${i}`}>
                <circle cx={xScale(i)} cy={yScale(d.lower)} r="4" fill="#3b82f6" />
                <circle cx={xScale(i)} cy={yScale(d.upper)} r="4" fill="#22c55e" />
                <text x={xScale(i)} y={height - padding + 20} fontSize="10" fill="#64748b" textAnchor="middle">
                  {d.n}
                </text>
              </g>
            ))}

            {/* 轴标签 */}
            <text x={width / 2} y={height - 10} fontSize="12" fill="#64748b" textAnchor="middle">
              边数 n
            </text>
            <text x={15} y={height / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 15, ${height / 2})`} textAnchor="middle">
              π估计值
            </text>

            {/* Y轴刻度 */}
            {[3.0, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3].map(val => (
              <g key={val}>
                <line
                  x1={padding - 5}
                  y1={yScale(val)}
                  x2={padding}
                  y2={yScale(val)}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                <text x={padding - 10} y={yScale(val) + 4} fontSize="10" fill="#64748b" textAnchor="end">
                  {val.toFixed(2)}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* 迭代信息 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">
              当前迭代 #{currentIteration + 1}
            </h4>
            <div className="text-center">
              <div className="text-4xl font-mono font-bold text-slate-700 mb-2">
                n = {currentData.n}
              </div>
              <div className="text-sm text-slate-600">正{currentData.n}边形</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-900 mb-3">下界 B<sub>n</sub></h4>
            <div className="space-y-2 text-sm">
              <div className="font-mono text-xl text-blue-700">
                {currentData.lower.toFixed(10)}
              </div>
              <div className="text-xs text-slate-600">
                更新公式: B<sub>n+1</sub> = √(A<sub>n</sub> × B<sub>n</sub>)
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-3">上界 A<sub>n</sub></h4>
            <div className="space-y-2 text-sm">
              <div className="font-mono text-xl text-green-700">
                {currentData.upper.toFixed(10)}
              </div>
              <div className="text-xs text-slate-600">
                更新公式: A<sub>n+1</sub> = 2A<sub>n</sub>B<sub>n</sub> / (A<sub>n</sub> + B<sub>n</sub>)
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">收敛分析</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">真实π:</span>
                <span className="font-mono">{Math.PI.toFixed(10)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">中点估计:</span>
                <span className="font-mono text-purple-700">{midpoint.toFixed(10)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">区间宽度:</span>
                <span className="font-mono">{error.toFixed(10)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">中点误差:</span>
                <span className="font-mono">{Math.abs(midpoint - Math.PI).toFixed(10)}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-orange-900 mb-2">迭代进度</h4>
            <div className="space-y-2">
              {iterationData.map((d, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 text-xs ${
                    i === currentIteration ? 'font-bold' : 'opacity-50'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    i <= currentIteration ? 'bg-orange-500 text-white' : 'bg-slate-300 text-slate-600'
                  }`}>
                    {i + 1}
                  </div>
                  <span>n={d.n}</span>
                  <span className="ml-auto font-mono">{((d.upper + d.lower) / 2).toFixed(6)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-green-50 rounded-lg text-sm text-green-900">
        <strong>💡 阿基米德方法：</strong>
        通过倍边法（每次将边数翻倍）和递推公式不断更新上下界。随着迭代进行，上下界快速收敛。
        阿基米德用96边形将π精确到了3.14附近，这在公元前3世纪是了不起的成就！
      </div>
    </div>
  );
};

export default ArchimedesPiDemo;
