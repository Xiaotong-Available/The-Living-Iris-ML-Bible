'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function LogisticFunctionExplorer() {
  const [b0, setB0] = useState(0);
  const [b1, setB1] = useState(1);
  const [show2D, setShow2D] = useState(true);

  // 逻辑函数
  const logistic = (x: number) => 1 / (1 + Math.exp(-(b0 + b1 * x)));

  // 生成数据点
  const dataPoints: { x: number; y: number }[] = [];
  for (let i = 0; i <= 100; i++) {
    const x = (i / 100) * 6 - 3;
    dataPoints.push({ x, y: logistic(x) });
  }

  // 找到y=0.5的位置
  const midpoint = -b0 / b1;

  // SVG参数
  const width = 600;
  const height = 400;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = -3;
  const xMax = 3;
  const yMin = -0.1;
  const yMax = 1.1;

  const xScale = (x: number) => ((x - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (y: number) => chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-purple-900 mb-2">逻辑函数探索器</h3>
        <p className="text-purple-700">
          调整参数b₀和b₁，观察逻辑函数形状的变化
        </p>
      </div>

      {/* 控制面板 */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* b0控制 */}
        <div className="bg-white rounded-xl p-4 border-2 border-purple-200">
          <label className="text-sm font-semibold text-purple-900 mb-2 block">
            b₀ (位置参数): {b0.toFixed(2)}
          </label>
          <input
            type="range"
            min="-3"
            max="3"
            step="0.1"
            value={b0}
            onChange={(e) => setB0(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-purple-700 mt-1">
            <span>-3 (左移)</span>
            <span>3 (右移)</span>
          </div>
          <div className="mt-2 bg-purple-50 rounded p-2 border border-purple-200">
            <div className="text-xs text-purple-800">
              <strong>中点位置：</strong> x = -b₀/b₁ = {midpoint.toFixed(2)}
            </div>
          </div>
        </div>

        {/* b1控制 */}
        <div className="bg-white rounded-xl p-4 border-2 border-purple-200">
          <label className="text-sm font-semibold text-purple-900 mb-2 block">
            b₁ (陡峭程度): {b1.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.5"
            max="5"
            step="0.1"
            value={b1}
            onChange={(e) => setB1(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-purple-700 mt-1">
            <span>0.5 (平缓)</span>
            <span>5 (陡峭)</span>
          </div>
          <div className="mt-2 bg-purple-50 rounded p-2 border border-purple-200">
            <div className="text-xs text-purple-800">
              <strong>斜率：</strong>b₁越大，曲线越陡峭
            </div>
          </div>
        </div>
      </div>

      {/* 公式显示 */}
      <div className="bg-white rounded-xl p-4 border-2 border-purple-200 mb-6">
        <h5 className="font-semibold text-purple-900 mb-3">逻辑函数公式</h5>
        <div className="font-mono text-lg bg-purple-50 p-4 rounded border border-purple-200 text-center">
          f(x) = 1 / (1 + exp(-(b₀ + b₁x))) = 1 / (1 + exp(-({b0.toFixed(2)} + {b1.toFixed(2)}x)))
        </div>
      </div>

      {/* 逻辑函数曲线 */}
      <div className="bg-white rounded-xl p-6 border-2 border-purple-200 mb-6">
        <h4 className="text-lg font-bold text-purple-900 mb-4">逻辑函数曲线</h4>
        
        <svg width={width} height={height} className="w-full" viewBox={`0 0 ${width} ${height}`}>
          {/* 网格线 */}
          <g>
            {[-2, -1, 0, 1, 2].map(val => (
              <line
                key={`v-${val}`}
                x1={padding.left + xScale(val)}
                y1={padding.top}
                x2={padding.left + xScale(val)}
                y2={padding.top + chartHeight}
                stroke="#e5e7eb"
                strokeDasharray="3,3"
              />
            ))}
            {[0, 0.25, 0.5, 0.75, 1].map(val => (
              <line
                key={`h-${val}`}
                x1={padding.left}
                y1={padding.top + yScale(val)}
                x2={padding.left + chartWidth}
                y2={padding.top + yScale(val)}
                stroke="#e5e7eb"
                strokeDasharray="3,3"
              />
            ))}
          </g>

          {/* 坐标轴 */}
          <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
          <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />

          {/* y=0.5参考线 */}
          <line
            x1={padding.left}
            y1={padding.top + yScale(0.5)}
            x2={padding.left + chartWidth}
            y2={padding.top + yScale(0.5)}
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="5,5"
          />

          {/* 中点垂直线 */}
          {midpoint >= xMin && midpoint <= xMax && (
            <motion.line
              x1={padding.left + xScale(midpoint)}
              y1={padding.top}
              x2={padding.left + xScale(midpoint)}
              y2={padding.top + chartHeight}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          )}

          {/* 逻辑函数曲线 */}
          <motion.polyline
            points={dataPoints.map(p => `${padding.left + xScale(p.x)},${padding.top + yScale(p.y)}`).join(' ')}
            fill="none"
            stroke="#a855f7"
            strokeWidth="4"
            key={`${b0}-${b1}`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />

          {/* 中点标记 */}
          {midpoint >= xMin && midpoint <= xMax && (
            <motion.circle
              cx={padding.left + xScale(midpoint)}
              cy={padding.top + yScale(0.5)}
              r="6"
              fill="#ef4444"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            />
          )}

          {/* 坐标轴标签 */}
          <text x={padding.left + chartWidth / 2} y={height - 10} fontSize="12" fill="#64748b" textAnchor="middle">x</text>
          <text x={10} y={padding.top + chartHeight / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 10, ${padding.top + chartHeight / 2})`} textAnchor="middle">f(x)</text>
        </svg>
      </div>

      {/* 特性说明 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
          <h5 className="font-semibold text-blue-900 mb-2">📊 函数特性</h5>
          <div className="text-sm text-blue-800 space-y-1">
            <div>• S型曲线，取值范围 [0, 1]</div>
            <div>• 当x→-∞时，f(x)→0</div>
            <div>• 当x→+∞时，f(x)→1</div>
            <div>• 函数连续且处处可导</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-4 border-2 border-orange-300">
          <h5 className="font-semibold text-orange-900 mb-2">🎯 参数作用</h5>
          <div className="text-sm text-orange-800 space-y-1">
            <div>• <strong>b₀</strong>：控制曲线左右位置</div>
            <div>• <strong>b₁</strong>：控制曲线陡峭程度</div>
            <div>• <strong>中点</strong>：f(x)=0.5处，x = -b₀/b₁</div>
            <div>• 适用于二分类问题</div>
          </div>
        </div>
      </div>

      {/* 底部说明 */}
      <div className="mt-6 bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
        <p className="text-sm text-purple-900">
          <strong>🎯 核心思想：</strong>逻辑函数将线性模型(b₀ + b₁x)通过sigmoid变换映射到[0,1]区间。
          这种S形曲线非常适合描述概率，常用于二分类问题（y=0或1）。
          函数输出可以解释为"属于类别1的概率"，中点位置x=-b₀/b₁是决策边界。
        </p>
      </div>
    </div>
  );
}
