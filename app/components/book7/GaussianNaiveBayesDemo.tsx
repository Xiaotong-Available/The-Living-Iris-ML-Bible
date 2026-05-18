'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function GaussianNaiveBayesDemo() {
  const [showClass, setShowClass] = useState<1 | 2 | 3>(1);

  // 鸢尾花数据统计（简化）
  const classStats = {
    1: { mean1: 5.0, std1: 0.35, mean2: 3.4, std2: 0.38, color: '#ef4444', name: 'Setosa' },
    2: { mean1: 5.9, std1: 0.52, mean2: 2.8, std2: 0.31, color: '#3b82f6', name: 'Versicolor' },
    3: { mean1: 6.6, std1: 0.64, mean2: 3.0, std2: 0.32, color: '#94a3b8', name: 'Virginica' }
  };

  const currentClass = classStats[showClass];

  // 生成高斯分布曲线
  const generateGaussian = (mean: number, std: number, min: number, max: number) => {
    const points = [];
    for (let x = min; x <= max; x += 0.1) {
      const y = (1 / (std * Math.sqrt(2 * Math.PI))) * Math.exp(-Math.pow(x - mean, 2) / (2 * std * std));
      points.push({ x, y });
    }
    return points;
  };

  const gaussian1 = generateGaussian(currentClass.mean1, currentClass.std1, 4, 8);
  const gaussian2 = generateGaussian(currentClass.mean2, currentClass.std2, 2, 4.5);

  return (
    <div className="space-y-6">
      {/* 类别选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-2 block">
          选择类别查看高斯分布参数
        </label>
        <div className="flex gap-2">
          {([1, 2, 3] as const).map(c => (
            <button
              key={c}
              onClick={() => setShowClass(c)}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                showClass === c
                  ? `bg-${c === 1 ? 'red' : c === 2 ? 'blue' : 'gray'}-600 text-white`
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
              style={showClass === c ? { backgroundColor: classStats[c].color } : {}}
            >
              C{c} ({classStats[c].name})
            </button>
          ))}
        </div>
      </div>

      {/* 主可视化 */}
      <motion.div
        className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        key={showClass}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          高斯朴素贝叶斯：{currentClass.name} (C{showClass})
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-green-200">
          <div className="grid md:grid-cols-2 gap-6">
            {/* x1特征的高斯分布 */}
            <div>
              <h5 className="text-sm font-bold text-slate-700 mb-3">花萼长度 x₁ 条件分布</h5>
              <svg width="280" height="200" viewBox="0 0 280 200">
                {/* 坐标轴 */}
                <line x1="40" y1="170" x2="260" y2="170" stroke="#64748b" strokeWidth="1" />
                <line x1="40" y1="20" x2="40" y2="170" stroke="#64748b" strokeWidth="1" />
                
                {/* x轴刻度 */}
                {[4, 5, 6, 7, 8].map(x => {
                  const xPos = 40 + (x - 4) * 55;
                  return (
                    <g key={x}>
                      <line x1={xPos} y1="170" x2={xPos} y2="173" stroke="#64748b" />
                      <text x={xPos} y="185" fontSize="10" fill="#64748b" textAnchor="middle">{x}</text>
                    </g>
                  );
                })}

                {/* 高斯曲线 */}
                <path
                  d={`M ${gaussian1.map(p => `${40 + (p.x - 4) * 55},${170 - p.y * 1200}`).join(' L ')}`}
                  fill="none"
                  stroke={currentClass.color}
                  strokeWidth="2"
                />
                
                {/* 填充区域 */}
                <path
                  d={`M ${gaussian1.map(p => `${40 + (p.x - 4) * 55},${170 - p.y * 1200}`).join(' L ')} L 260 170 L 40 170 Z`}
                  fill={currentClass.color}
                  opacity="0.2"
                />

                {/* 均值线 */}
                <line
                  x1={40 + (currentClass.mean1 - 4) * 55}
                  y1="20"
                  x2={40 + (currentClass.mean1 - 4) * 55}
                  y2="170"
                  stroke={currentClass.color}
                  strokeWidth="1.5"
                  strokeDasharray="3,3"
                />

                {/* 标注 */}
                <text x="150" y="15" fontSize="11" fill={currentClass.color} textAnchor="middle" fontWeight="bold">
                  N(μ₁={currentClass.mean1}, σ₁²={currentClass.std1.toFixed(2)}²)
                </text>
                
                <text x="150" y="195" fontSize="10" fill="#64748b" textAnchor="middle">花萼长度 (cm)</text>
              </svg>
            </div>

            {/* x2特征的高斯分布 */}
            <div>
              <h5 className="text-sm font-bold text-slate-700 mb-3">花萼宽度 x₂ 条件分布</h5>
              <svg width="280" height="200" viewBox="0 0 280 200">
                {/* 坐标轴 */}
                <line x1="40" y1="170" x2="260" y2="170" stroke="#64748b" strokeWidth="1" />
                <line x1="40" y1="20" x2="40" y2="170" stroke="#64748b" strokeWidth="1" />
                
                {/* x轴刻度 */}
                {[2, 2.5, 3, 3.5, 4, 4.5].map(x => {
                  const xPos = 40 + (x - 2) * 88;
                  return (
                    <g key={x}>
                      <line x1={xPos} y1="170" x2={xPos} y2="173" stroke="#64748b" />
                      <text x={xPos} y="185" fontSize="10" fill="#64748b" textAnchor="middle">{x}</text>
                    </g>
                  );
                })}

                {/* 高斯曲线 */}
                <path
                  d={`M ${gaussian2.map(p => `${40 + (p.x - 2) * 88},${170 - p.y * 1000}`).join(' L ')}`}
                  fill="none"
                  stroke={currentClass.color}
                  strokeWidth="2"
                />
                
                {/* 填充区域 */}
                <path
                  d={`M ${gaussian2.map(p => `${40 + (p.x - 2) * 88},${170 - p.y * 1000}`).join(' L ')} L 260 170 L 40 170 Z`}
                  fill={currentClass.color}
                  opacity="0.2"
                />

                {/* 均值线 */}
                <line
                  x1={40 + (currentClass.mean2 - 2) * 88}
                  y1="20"
                  x2={40 + (currentClass.mean2 - 2) * 88}
                  y2="170"
                  stroke={currentClass.color}
                  strokeWidth="1.5"
                  strokeDasharray="3,3"
                />

                {/* 标注 */}
                <text x="150" y="15" fontSize="11" fill={currentClass.color} textAnchor="middle" fontWeight="bold">
                  N(μ₂={currentClass.mean2}, σ₂²={currentClass.std2.toFixed(2)}²)
                </text>
                
                <text x="150" y="195" fontSize="10" fill="#64748b" textAnchor="middle">花萼宽度 (cm)</text>
              </svg>
            </div>
          </div>

          {/* 似然概率公式 */}
          <div className="mt-6 bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="text-sm text-green-900">
              <strong>似然概率（条件独立假设）：</strong>
              <div className="mt-2 font-mono text-xs bg-white p-3 rounded">
                f(x₁, x₂ | C{showClass}) = f(x₁ | C{showClass}) × f(x₂ | C{showClass})
                <div className="mt-2">
                  = N(x₁; μ₁={currentClass.mean1}, σ₁²={currentClass.std1.toFixed(2)}²) × N(x₂; μ₂={currentClass.mean2}, σ₂²={currentClass.std2.toFixed(2)}²)
                </div>
              </div>
              <div className="mt-2 text-xs">
                <strong>关键：</strong>等高线为正椭圆（轴对齐），反映条件独立假设
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 三类对比 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h5 className="text-lg font-bold text-slate-800 mb-4">三类参数对比</h5>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="p-3 text-left">类别</th>
                <th className="p-3 text-center">μ₁ (x₁均值)</th>
                <th className="p-3 text-center">σ₁ (x₁标准差)</th>
                <th className="p-3 text-center">μ₂ (x₂均值)</th>
                <th className="p-3 text-center">σ₂ (x₂标准差)</th>
              </tr>
            </thead>
            <tbody>
              {([1, 2, 3] as const).map(c => {
                const stats = classStats[c];
                return (
                  <tr key={c} className="border-t">
                    <td className="p-3">
                      <span className="inline-flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: stats.color }}></span>
                        <strong>C{c} ({stats.name})</strong>
                      </span>
                    </td>
                    <td className="p-3 text-center">{stats.mean1.toFixed(2)}</td>
                    <td className="p-3 text-center">{stats.std1.toFixed(2)}</td>
                    <td className="p-3 text-center">{stats.mean2.toFixed(2)}</td>
                    <td className="p-3 text-center">{stats.std2.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 说明 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <div className="text-sm text-green-900 space-y-2">
          <p>
            <strong>💡 高斯朴素贝叶斯关键点：</strong>
          </p>
          <div className="ml-4 space-y-1">
            <div>• <strong>参数估计：</strong>从训练数据计算每个特征在每个类别下的均值μ和标准差σ</div>
            <div>• <strong>高斯分布：</strong>f(x<sub>j</sub> | C<sub>k</sub>) = (1/√(2πσ²)) exp(-(x<sub>j</sub>-μ)²/(2σ²))</div>
            <div>• <strong>条件独立：</strong>f(x | C<sub>k</sub>) = ∏<sub>j</sub> f(x<sub>j</sub> | C<sub>k</sub>)</div>
            <div>• <strong>决策边界：</strong>二次曲线（平滑且存在解析解）</div>
            <div>• <strong>优势：</strong>简单快速，适用于连续型特征</div>
          </div>
        </div>
      </div>
    </div>
  );
}
