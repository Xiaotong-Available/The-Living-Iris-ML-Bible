'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const LinearSystemVisualizer = () => {
  const [animateIntersection, setAnimateIntersection] = useState(false);

  // 鸡兔同笼问题
  const totalAnimals = 35;
  const totalLegs = 94;
  const solution = { chickens: 23, rabbits: 12 };

  const xArray = Array.from({ length: 31 }, (_, i) => i);
  const yLine1 = xArray.map(x => totalAnimals - x);
  const yLine2 = xArray.map(x => (totalLegs - 2 * x) / 4);

  const width = 600;
  const height = 450;
  const padding = 50;
  const xMax = 30;
  const yMax = 30;

  const toSvgX = (x: number) => padding + (x / xMax) * (width - 2 * padding);
  const toSvgY = (y: number) => height - padding - (y / yMax) * (height - 2 * padding);

  React.useEffect(() => {
    const timer = setTimeout(() => setAnimateIntersection(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          线性方程组：鸡兔同笼问题
        </h3>
        <p className="text-slate-600">
          用几何方法求解经典的鸡兔同笼问题
        </p>
      </div>

      {/* 问题描述 */}
      <div className="mb-6 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-500 rounded-r-lg">
        <h4 className="font-semibold text-amber-900 mb-2">📖 问题</h4>
        <p className="text-amber-800">
          笼中有若干只鸡和兔。已知共有 <strong>{totalAnimals}</strong> 只动物，
          共有 <strong>{totalLegs}</strong> 条腿。问笼中有多少只鸡和多少只兔？
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 图形显示 */}
        <div className="bg-slate-50 p-4 rounded-lg">
          <svg width={width} height={height} className="w-full h-auto border border-slate-200 rounded">
            {/* 网格 */}
            {Array.from({ length: 7 }, (_, i) => i * 5).map(val => (
              <g key={`grid-${val}`}>
                <line
                  x1={toSvgX(val)}
                  y1={padding}
                  x2={toSvgX(val)}
                  y2={height - padding}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />
                <line
                  x1={padding}
                  y1={toSvgY(val)}
                  x2={width - padding}
                  y2={toSvgY(val)}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* 坐标轴 */}
            <line
              x1={toSvgX(0)}
              y1={padding}
              x2={toSvgX(0)}
              y2={height - padding}
              stroke="#1e293b"
              strokeWidth="2"
            />
            <line
              x1={padding}
              y1={toSvgY(0)}
              x2={width - padding}
              y2={toSvgY(0)}
              stroke="#1e293b"
              strokeWidth="2"
            />

            {/* 刻度 */}
            {Array.from({ length: 7 }, (_, i) => i * 5).map(val => (
              <g key={`tick-${val}`}>
                <text
                  x={toSvgX(val)}
                  y={toSvgY(0) + 20}
                  fontSize="10"
                  fill="#64748b"
                  textAnchor="middle"
                >
                  {val}
                </text>
                <text
                  x={toSvgX(0) - 20}
                  y={toSvgY(val) + 4}
                  fontSize="10"
                  fill="#64748b"
                  textAnchor="middle"
                >
                  {val}
                </text>
              </g>
            ))}

            {/* 直线1: x₁ + x₂ = 35 */}
            <motion.path
              d={`M ${xArray.map((x, i) => 
                yLine1[i] >= 0 && yLine1[i] <= yMax 
                  ? `${toSvgX(x)},${toSvgY(yLine1[i])}` 
                  : null
              ).filter(p => p).join(' L ')}`}
              stroke="#0070C0"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5 }}
            />

            {/* 直线2: 2x₁ + 4x₂ = 94 */}
            <motion.path
              d={`M ${xArray.map((x, i) => 
                yLine2[i] >= 0 && yLine2[i] <= yMax 
                  ? `${toSvgX(x)},${toSvgY(yLine2[i])}` 
                  : null
              ).filter(p => p).join(' L ')}`}
              stroke="#22c55e"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />

            {/* 交点及辅助线 */}
            {animateIntersection && (
              <>
                <motion.line
                  x1={toSvgX(solution.chickens)}
                  y1={toSvgY(0)}
                  x2={toSvgX(solution.chickens)}
                  y2={toSvgY(solution.rabbits)}
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <motion.line
                  x1={toSvgX(0)}
                  y1={toSvgY(solution.rabbits)}
                  x2={toSvgX(solution.chickens)}
                  y2={toSvgY(solution.rabbits)}
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <motion.circle
                  cx={toSvgX(solution.chickens)}
                  cy={toSvgY(solution.rabbits)}
                  r="8"
                  fill="#ef4444"
                  stroke="#fff"
                  strokeWidth="3"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                />
                <motion.text
                  x={toSvgX(solution.chickens) + 15}
                  y={toSvgY(solution.rabbits) - 10}
                  fontSize="12"
                  fill="#ef4444"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  ({solution.chickens}, {solution.rabbits})
                </motion.text>
              </>
            )}

            {/* 轴标签 */}
            <text
              x={width / 2}
              y={height - 10}
              fontSize="14"
              fill="#1e293b"
              textAnchor="middle"
              fontWeight="bold"
            >
              x₁ (鸡的数量)
            </text>
            <text
              x={15}
              y={height / 2}
              fontSize="14"
              fill="#1e293b"
              transform={`rotate(-90, 15, ${height / 2})`}
              textAnchor="middle"
              fontWeight="bold"
            >
              x₂ (兔的数量)
            </text>
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-900 mb-3">方程组</h4>
            <div className="space-y-3">
              <div className="bg-white p-3 rounded">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 bg-blue-600 rounded"></div>
                  <span className="font-semibold text-blue-900">方程1：动物总数</span>
                </div>
                <div className="font-mono text-sm">
                  x₁ + x₂ = {totalAnimals}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  鸡的数量 + 兔的数量 = 总数
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 bg-green-600 rounded"></div>
                  <span className="font-semibold text-green-900">方程2：腿的总数</span>
                </div>
                <div className="font-mono text-sm">
                  2x₁ + 4x₂ = {totalLegs}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  2×鸡数 + 4×兔数 = 总腿数
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: animateIntersection ? 1 : 0, scale: animateIntersection ? 1 : 0.9 }}
            transition={{ delay: 1.5 }}
            className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 p-4 rounded-lg"
          >
            <h4 className="text-lg font-semibold text-red-900 mb-3">
              ✓ 解（交点）
            </h4>
            <div className="bg-white p-4 rounded">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-700">
                    {solution.chickens}
                  </div>
                  <div className="text-sm text-slate-600">只鸡</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-700">
                    {solution.rabbits}
                  </div>
                  <div className="text-sm text-slate-600">只兔</div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">验算</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-2 rounded">
                <strong>动物总数：</strong>
                <span className="ml-2 font-mono">
                  {solution.chickens} + {solution.rabbits} = {solution.chickens + solution.rabbits}
                </span>
                <span className="ml-2 text-green-600">✓</span>
              </div>
              <div className="bg-white p-2 rounded">
                <strong>腿的总数：</strong>
                <span className="ml-2 font-mono">
                  2×{solution.chickens} + 4×{solution.rabbits} = {2 * solution.chickens + 4 * solution.rabbits}
                </span>
                <span className="ml-2 text-green-600">✓</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-2">几何解法</h4>
            <div className="text-xs text-green-800 space-y-1">
              <div>• 每个方程对应平面上的一条直线</div>
              <div>• 两条直线的交点就是方程组的解</div>
              <div>• 交点坐标同时满足两个方程</div>
              <div>• 这是解析几何的核心思想</div>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 线性方程组的几何意义：</strong>
        二元一次方程组的解对应两条直线的交点。这个经典的鸡兔同笼问题展示了
        如何用几何方法直观地理解代数问题。解析几何建立了数与形之间的桥梁。
      </div>
    </div>
  );
};

export default LinearSystemVisualizer;
