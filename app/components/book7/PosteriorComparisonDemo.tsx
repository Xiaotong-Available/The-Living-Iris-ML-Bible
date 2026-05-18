'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function PosteriorComparisonDemo() {
  const [queryX, setQueryX] = useState(5.5);

  // 简化的鸢尾花数据（二分类）
  const data = {
    C1: Array.from({ length: 15 }, (_, i) => ({ x: 4.5 + i * 0.15, count: Math.exp(-Math.pow(4.5 + i * 0.15 - 5, 2) / 0.3) })),
    C2: Array.from({ length: 15 }, (_, i) => ({ x: 4.5 + i * 0.15, count: Math.exp(-Math.pow(4.5 + i * 0.15 - 6.5, 2) / 0.3) }))
  };

  // 计算后验概率（简化）
  const posteriorC1 = Math.exp(-Math.pow(queryX - 5, 2) / 0.3);
  const posteriorC2 = Math.exp(-Math.pow(queryX - 6.5, 2) / 0.3);
  const total = posteriorC1 + posteriorC2;
  const normPosteriorC1 = posteriorC1 / total;
  const normPosteriorC2 = posteriorC2 / total;

  const predicted = normPosteriorC1 > normPosteriorC2 ? 'C₁' : normPosteriorC1 < normPosteriorC2 ? 'C₂' : '边界';

  return (
    <div className="space-y-6">
      {/* 查询点控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-2 block">
          查询点位置 x = {queryX.toFixed(2)}
        </label>
        <input
          type="range"
          min="4.5"
          max="7"
          step="0.1"
          value={queryX}
          onChange={(e) => setQueryX(parseFloat(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-600 mt-1">
          <span>4.5</span>
          <span>5.75</span>
          <span>7.0</span>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          后验概率比较：二分类决策
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
          <svg width="600" height="400" viewBox="0 0 600 400">
            {/* 坐标轴 */}
            <line x1="50" y1="350" x2="550" y2="350" stroke="#64748b" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="350" stroke="#64748b" strokeWidth="2" />

            {/* x轴刻度 */}
            {[4.5, 5, 5.5, 6, 6.5, 7].map(x => {
              const xPos = 50 + (x - 4.5) * 200;
              return (
                <g key={x}>
                  <line x1={xPos} y1="350" x2={xPos} y2="355" stroke="#64748b" />
                  <text x={xPos} y="370" fontSize="11" fill="#64748b" textAnchor="middle">{x.toFixed(1)}</text>
                </g>
              );
            })}

            {/* y轴刻度 */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(y => {
              const yPos = 350 - y * 280;
              return (
                <g key={y}>
                  <line x1="45" y1={yPos} x2="50" y2={yPos} stroke="#64748b" />
                  <text x="35" y={yPos + 4} fontSize="11" fill="#64748b" textAnchor="end">{y.toFixed(1)}</text>
                </g>
              );
            })}

            {/* 轴标签 */}
            <text x="300" y="390" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">x (特征值)</text>
            <text x="20" y="200" fontSize="13" fill="#64748b" textAnchor="middle" transform="rotate(-90, 20, 200)" fontWeight="bold">后验概率</text>

            {/* C1后验概率曲线 */}
            <path
              d={`M ${data.C1.map((p, i) => `${50 + (p.x - 4.5) * 200},${350 - p.count * 280}`).join(' L ')}`}
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
            />

            {/* C2后验概率曲线 */}
            <path
              d={`M ${data.C2.map((p, i) => `${50 + (p.x - 4.5) * 200},${350 - p.count * 280}`).join(' L ')}`}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
            />

            {/* 查询点垂直线 */}
            <motion.line
              x1={50 + (queryX - 4.5) * 200}
              y1="50"
              x2={50 + (queryX - 4.5) * 200}
              y2="350"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="5,5"
              key={queryX}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />

            {/* 查询点处的后验概率值 */}
            <motion.circle
              cx={50 + (queryX - 4.5) * 200}
              cy={350 - normPosteriorC1 * 280}
              r="6"
              fill="#ef4444"
              stroke="white"
              strokeWidth="2"
              key={`c1-${queryX}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            />
            <motion.circle
              cx={50 + (queryX - 4.5) * 200}
              cy={350 - normPosteriorC2 * 280}
              r="6"
              fill="#3b82f6"
              stroke="white"
              strokeWidth="2"
              key={`c2-${queryX}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            />

            {/* 图例 */}
            <g transform="translate(420, 80)">
              <rect width="150" height="90" fill="white" stroke="#cbd5e1" rx="5" opacity="0.95" />
              <text x="75" y="20" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold">后验概率</text>
              
              <line x1="20" y1="40" x2="50" y2="40" stroke="#ef4444" strokeWidth="3" />
              <text x="60" y="44" fontSize="11" fill="#ef4444">f(C₁|x)</text>
              
              <line x1="20" y1="60" x2="50" y2="60" stroke="#3b82f6" strokeWidth="3" />
              <text x="60" y="64" fontSize="11" fill="#3b82f6">f(C₂|x)</text>
            </g>

            {/* 决策标注 */}
            <text x="300" y="30" fontSize="14" fill="#10b981" textAnchor="middle" fontWeight="bold">
              x = {queryX.toFixed(2)} → 预测: {predicted}
            </text>
          </svg>

          {/* 概率值显示 */}
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className={`rounded-lg p-3 border-2 ${normPosteriorC1 > normPosteriorC2 ? 'bg-red-100 border-red-300' : 'bg-red-50 border-red-200'}`}>
              <div className="text-sm text-red-900">
                <strong>f<sub>Y|χ</sub>(C₁ | x={queryX.toFixed(2)}):</strong>
                <div className="text-2xl font-bold text-red-700 mt-1">
                  {normPosteriorC1.toFixed(3)}
                  {normPosteriorC1 > normPosteriorC2 && <span className="ml-2 text-green-600">✓</span>}
                </div>
                <div className="text-xs text-red-600 mt-1">{(normPosteriorC1 * 100).toFixed(1)}%</div>
              </div>
            </div>

            <div className={`rounded-lg p-3 border-2 ${normPosteriorC2 > normPosteriorC1 ? 'bg-blue-100 border-blue-300' : 'bg-blue-50 border-blue-200'}`}>
              <div className="text-sm text-blue-900">
                <strong>f<sub>Y|χ</sub>(C₂ | x={queryX.toFixed(2)}):</strong>
                <div className="text-2xl font-bold text-blue-700 mt-1">
                  {normPosteriorC2.toFixed(3)}
                  {normPosteriorC2 > normPosteriorC1 && <span className="ml-2 text-green-600">✓</span>}
                </div>
                <div className="text-xs text-blue-600 mt-1">{(normPosteriorC2 * 100).toFixed(1)}%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <div className="text-sm text-blue-900 space-y-2">
          <p>
            <strong>💡 分类原理：</strong>
          </p>
          <div className="ml-4 space-y-1">
            <div>• <strong>决策规则：</strong>比较f<sub>Y|χ</sub>(C₁ | x)和f<sub>Y|χ</sub>(C₂ | x)的大小</div>
            <div>• <strong>f(C₁|x) &gt; f(C₂|x)：</strong>预测为C₁（红色类别）</div>
            <div>• <strong>f(C₁|x) &lt; f(C₂|x)：</strong>预测为C₂（蓝色类别）</div>
            <div>• <strong>f(C₁|x) = f(C₂|x)：</strong>决策边界上</div>
          </div>
          <p className="mt-2">
            <strong>后验概率归一化：</strong>f(C₁|x) + f(C₂|x) = 1（二分类）
          </p>
        </div>
      </div>
    </div>
  );
}
