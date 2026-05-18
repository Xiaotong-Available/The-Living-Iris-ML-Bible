'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BinomialCoefficientsDemo = () => {
  const [n, setN] = useState(4);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const nValues = [4, 5, 6, 8, 9, 12, 13, 20, 30];

  useEffect(() => {
    if (isPlaying) {
      const currentIndex = nValues.indexOf(n);
      if (currentIndex < nValues.length - 1) {
        const timer = setTimeout(() => {
          setN(nValues[currentIndex + 1]);
        }, 1500 / speed);
        return () => clearTimeout(timer);
      } else {
        setIsPlaying(false);
      }
    }
  }, [isPlaying, n, speed]);

  const handleReset = () => {
    setN(4);
    setIsPlaying(false);
  };

  // 计算二项式系数
  const calculateCoefficients = (n: number): number[] => {
    const coeffs: number[] = [];
    for (let k = 0; k <= n; k++) {
      coeffs.push(binomialCoefficient(n, k));
    }
    return coeffs;
  };

  const binomialCoefficient = (n: number, k: number): number => {
    if (k === 0 || k === n) return 1;
    let result = 1;
    for (let i = 0; i < k; i++) {
      result *= (n - i) / (i + 1);
    }
    return Math.round(result);
  };

  const coefficients = calculateCoefficients(n);
  const maxCoeff = Math.max(...coefficients);

  // SVG图表参数
  const width = 500;
  const height = 300;
  const padding = 40;
  const barWidth = Math.min(30, (width - 2 * padding) / (n + 1));

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          二项式系数分布
        </h3>
        <p className="text-slate-600">
          观察 (x + 1)<sup>n</sup> 展开式系数如何随n增大而形成对称的钟形分布
        </p>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex flex-wrap items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={n >= 30}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            n >= 30
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-700 text-white'
          }`}
        >
          {isPlaying ? '暂停' : n >= 30 ? '已完成' : '播放'}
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
                speed === s ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm text-slate-600">n = </span>
          <select
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="px-3 py-2 border border-slate-300 rounded-lg font-mono"
          >
            {nValues.map(val => (
              <option key={val} value={val}>{val}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 条形图 */}
        <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
          <svg width={width} height={height}>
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

            {/* 条形图 */}
            {coefficients.map((coeff, k) => {
              const x = padding + k * barWidth + barWidth / 2;
              const barHeight = ((height - 2 * padding) * coeff) / maxCoeff;
              const y = height - padding - barHeight;

              return (
                <g key={k}>
                  <motion.rect
                    x={x - barWidth * 0.4}
                    y={y}
                    width={barWidth * 0.8}
                    height={barHeight}
                    fill={k === Math.floor(n / 2) ? '#a855f7' : '#8b5cf6'}
                    initial={{ height: 0, y: height - padding }}
                    animate={{ height: barHeight, y }}
                    transition={{ duration: 0.5, delay: k * 0.05 }}
                  />
                  
                  {/* 系数值标注（小n时显示） */}
                  {n <= 13 && (
                    <motion.text
                      x={x}
                      y={y - 5}
                      fontSize="10"
                      fill="#7c3aed"
                      textAnchor="middle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: k * 0.05 + 0.3 }}
                    >
                      {coeff}
                    </motion.text>
                  )}

                  {/* k值标注 */}
                  <text
                    x={x}
                    y={height - padding + 15}
                    fontSize="9"
                    fill="#64748b"
                    textAnchor="middle"
                  >
                    {k}
                  </text>
                </g>
              );
            })}

            {/* 轴标签 */}
            <text
              x={width / 2}
              y={height - 5}
              fontSize="12"
              fill="#64748b"
              textAnchor="middle"
            >
              k (幂次)
            </text>
            <text
              x={15}
              y={height / 2}
              fontSize="12"
              fill="#64748b"
              transform={`rotate(-90, 15, ${height / 2})`}
              textAnchor="middle"
            >
              系数值
            </text>
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-purple-900 mb-3">
              二项式展开
            </h4>
            <div className="bg-white p-3 rounded font-mono text-sm text-center">
              (x + 1)<sup>{n}</sup>
            </div>
            <div className="mt-3 text-xs text-slate-600">
              展开后有 {n + 1} 项，系数遵循帕斯卡三角形规律
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-900 mb-3">系数统计</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">项数:</span>
                <span className="font-mono font-bold">{n + 1}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">最大系数:</span>
                <span className="font-mono font-bold text-purple-700">{maxCoeff}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">中心位置:</span>
                <span className="font-mono">k = {Math.floor(n / 2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">系数和:</span>
                <span className="font-mono">2<sup>{n}</sup> = {Math.pow(2, n)}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-3">帕斯卡三角形规律</h4>
            <div className="space-y-2 text-xs">
              <div className="bg-white p-2 rounded">
                <strong>递推公式:</strong>
                <div className="font-mono mt-1">C(n,k) = C(n-1,k-1) + C(n-1,k)</div>
              </div>
              <div className="bg-white p-2 rounded">
                <strong>对称性:</strong>
                <div className="font-mono mt-1">C(n,k) = C(n,n-k)</div>
              </div>
              <div className="bg-white p-2 rounded">
                <strong>计算公式:</strong>
                <div className="font-mono mt-1">C(n,k) = n! / (k!(n-k)!)</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-orange-900 mb-2">分布特征</h4>
            <div className="text-xs text-orange-800">
              {n < 8 && '✦ n较小时，系数分布呈现离散的对称形状'}
              {n >= 8 && n < 15 && '✦ n增大时，分布逐渐呈现钟形特征'}
              {n >= 15 && '✦ n很大时，系数分布近似正态分布（二项分布→正态分布）'}
            </div>
          </div>
        </div>
      </div>

      {/* 部分系数展示（小n时） */}
      {n <= 13 && (
        <div className="mt-6 p-4 bg-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-purple-900 mb-3">系数列表</h4>
          <div className="flex flex-wrap gap-2">
            {coefficients.map((coeff, k) => (
              <motion.div
                key={k}
                className="px-3 py-2 bg-white rounded border-2 border-purple-200"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: k * 0.05 }}
              >
                <div className="text-xs text-slate-600">C({n},{k})</div>
                <div className="font-mono font-bold text-purple-700">{coeff}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 数学洞察：</strong>
        二项式系数不仅在代数展开中重要，更与概率论中的二项分布密切相关。
        当n趋向无穷时，二项分布逐渐逼近正态分布，这是中心极限定理的一个体现。
      </div>
    </div>
  );
};

export default BinomialCoefficientsDemo;
