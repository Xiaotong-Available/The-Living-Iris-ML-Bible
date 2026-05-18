'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function IrisRegressionDemo() {
  const [k, setK] = useState(8);
  const [weightMode, setWeightMode] = useState<'uniform' | 'distance'>('uniform');

  // 鸢尾花数据（花萼长度 x₁ 和宽度 x₂）
  const irisData = [
    // Setosa (C₁) - 红色
    { x1: 5.1, x2: 3.5, class: 0 }, { x1: 4.9, x2: 3.0, class: 0 }, { x1: 4.7, x2: 3.2, class: 0 },
    { x1: 4.6, x2: 3.1, class: 0 }, { x1: 5.0, x2: 3.6, class: 0 }, { x1: 5.4, x2: 3.9, class: 0 },
    { x1: 4.6, x2: 3.4, class: 0 }, { x1: 5.0, x2: 3.4, class: 0 }, { x1: 4.4, x2: 2.9, class: 0 },
    { x1: 4.9, x2: 3.1, class: 0 }, { x1: 5.4, x2: 3.7, class: 0 }, { x1: 4.8, x2: 3.4, class: 0 },
    { x1: 4.8, x2: 3.0, class: 0 }, { x1: 5.8, x2: 4.0, class: 0 }, { x1: 5.7, x2: 4.4, class: 0 },
    { x1: 5.4, x2: 3.9, class: 0 }, { x1: 5.1, x2: 3.5, class: 0 }, { x1: 5.7, x2: 3.8, class: 0 },
    
    // Versicolor (C₂) - 蓝色
    { x1: 7.0, x2: 3.2, class: 1 }, { x1: 6.4, x2: 3.2, class: 1 }, { x1: 6.9, x2: 3.1, class: 1 },
    { x1: 5.5, x2: 2.3, class: 1 }, { x1: 6.5, x2: 2.8, class: 1 }, { x1: 5.7, x2: 2.8, class: 1 },
    { x1: 6.3, x2: 3.3, class: 1 }, { x1: 4.9, x2: 2.4, class: 1 }, { x1: 6.6, x2: 2.9, class: 1 },
    { x1: 5.2, x2: 2.7, class: 1 }, { x1: 5.0, x2: 2.0, class: 1 }, { x1: 5.9, x2: 3.0, class: 1 },
    { x1: 6.0, x2: 2.2, class: 1 }, { x1: 6.1, x2: 2.9, class: 1 }, { x1: 5.6, x2: 2.9, class: 1 },
    { x1: 6.7, x2: 3.1, class: 1 }, { x1: 5.6, x2: 3.0, class: 1 }, { x1: 5.8, x2: 2.7, class: 1 },
    
    // Virginica (C₃) - 灰色
    { x1: 6.3, x2: 3.3, class: 2 }, { x1: 5.8, x2: 2.7, class: 2 }, { x1: 7.1, x2: 3.0, class: 2 },
    { x1: 6.3, x2: 2.9, class: 2 }, { x1: 6.5, x2: 3.0, class: 2 }, { x1: 7.6, x2: 3.0, class: 2 },
    { x1: 4.9, x2: 2.5, class: 2 }, { x1: 7.3, x2: 2.9, class: 2 }, { x1: 6.7, x2: 2.5, class: 2 },
    { x1: 7.2, x2: 3.6, class: 2 }, { x1: 6.5, x2: 3.2, class: 2 }, { x1: 6.4, x2: 2.7, class: 2 },
    { x1: 6.8, x2: 3.0, class: 2 }, { x1: 5.7, x2: 2.5, class: 2 }, { x1: 5.8, x2: 2.8, class: 2 },
    { x1: 6.4, x2: 3.2, class: 2 }, { x1: 6.5, x2: 3.0, class: 2 }, { x1: 7.7, x2: 3.8, class: 2 }
  ];

  const colors = ['#ef4444', '#3b82f6', '#94a3b8'];
  const classNames = ['Setosa', 'Versicolor', 'Virginica'];

  // 计算回归曲线（x₁ → x₂）
  const xMin = 4.4, xMax = 8.0;
  const numPoints = 40;
  const regressionCurve = [];

  for (let i = 0; i < numPoints; i++) {
    const x1 = xMin + (xMax - xMin) * i / (numPoints - 1);
    
    // 计算到所有点的距离
    const distances = irisData.map((p, idx) => ({
      ...p,
      idx,
      dist: Math.abs(p.x1 - x1)
    })).sort((a, b) => a.dist - b.dist);

    const neighbors = distances.slice(0, k);

    let prediction: number;
    if (weightMode === 'uniform') {
      prediction = neighbors.reduce((sum, n) => sum + n.x2, 0) / k;
    } else {
      const weights = neighbors.map(n => 1 / (n.dist + 0.01));
      const sumWeights = weights.reduce((sum, w) => sum + w, 0);
      prediction = neighbors.reduce((sum, n, i) => sum + weights[i] * n.x2, 0) / sumWeights;
    }

    regressionCurve.push({ x1, x2: prediction });
  }

  // SVG坐标转换
  const xScale = (x: number) => 50 + (x - 4) * 125;
  const yScale = (y: number) => 450 - (y - 2) * 125;

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-2 gap-4">
          {/* k值控制 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              近邻数量 k = {k}
            </label>
            <input
              type="range"
              min="1"
              max="20"
              value={k}
              onChange={(e) => setK(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-600 mt-1">
              <span>1</span>
              <span>20</span>
            </div>
          </div>

          {/* 权重模式 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              权重模式
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setWeightMode('uniform')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  weightMode === 'uniform'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                等权重
              </button>
              <button
                onClick={() => setWeightMode('distance')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  weightMode === 'distance'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                距离加权
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          鸢尾花数据集：花萼长度 → 花萼宽度
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
          <svg width="650" height="500" viewBox="0 0 650 500">
            {/* 坐标轴 */}
            <line x1="50" y1="450" x2="600" y2="450" stroke="#64748b" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="450" stroke="#64748b" strokeWidth="2" />
            
            {/* x轴刻度 */}
            {[4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8].map(x => (
              <g key={x}>
                <line x1={xScale(x)} y1="450" x2={xScale(x)} y2="455" stroke="#64748b" />
                <text x={xScale(x)} y="470" fontSize="10" fill="#64748b" textAnchor="middle">
                  {x.toFixed(1)}
                </text>
              </g>
            ))}

            {/* y轴刻度 */}
            {[2, 2.5, 3, 3.5, 4, 4.5].map(y => (
              <g key={y}>
                <line x1="45" y1={yScale(y)} x2="50" y2={yScale(y)} stroke="#64748b" />
                <text x="35" y={yScale(y) + 4} fontSize="10" fill="#64748b" textAnchor="end">
                  {y.toFixed(1)}
                </text>
              </g>
            ))}

            {/* 轴标签 */}
            <text x="325" y="490" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold">
              Sepal length, x₁ (cm)
            </text>
            <text x="15" y="250" fontSize="12" fill="#64748b" textAnchor="middle" transform="rotate(-90, 15, 250)" fontWeight="bold">
              Sepal width, x₂ (cm)
            </text>

            {/* 回归曲线 */}
            <motion.path
              d={`M ${regressionCurve.map((p, i) => 
                `${i === 0 ? '' : 'L '}${xScale(p.x1)},${yScale(p.x2)}`
              ).join(' ')}`}
              fill="none"
              stroke={weightMode === 'uniform' ? '#3b82f6' : '#a855f7'}
              strokeWidth="3"
              key={`${k}-${weightMode}`}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8 }}
            />

            {/* 数据点 */}
            {irisData.map((point, idx) => (
              <circle
                key={idx}
                cx={xScale(point.x1)}
                cy={yScale(point.x2)}
                r="4"
                fill={colors[point.class]}
                opacity="0.6"
              />
            ))}

            {/* 标题 */}
            <text x="325" y="25" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              k-NN回归 (k={k}, weights={weightMode})
            </text>

            {/* 图例 */}
            <g transform="translate(450, 80)">
              <rect width="140" height="100" fill="white" stroke="#cbd5e1" rx="5" opacity="0.95" />
              <text x="70" y="18" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="bold">
                鸢尾花类别
              </text>
              {classNames.map((name, idx) => (
                <g key={idx} transform={`translate(10, ${35 + idx * 20})`}>
                  <circle cx="8" cy="0" r="5" fill={colors[idx]} opacity="0.6" />
                  <text x="20" y="4" fontSize="10" fill="#64748b">{name}</text>
                </g>
              ))}
            </g>
          </svg>

          {/* 说明 */}
          <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="text-sm text-blue-900">
              <strong>回归任务：</strong>
              <div className="mt-2 space-y-1">
                <div>• <strong>输入：</strong>花萼长度 x₁（cm）</div>
                <div>• <strong>输出：</strong>花萼宽度 x₂（cm）</div>
                <div>• <strong>方法：</strong>对于每个x₁值，找k个最近邻，预测x₂为这些邻居x₂值的{weightMode === 'uniform' ? '平均' : '加权平均'}</div>
                <div>• <strong>曲线：</strong>{weightMode === 'uniform' ? '蓝色' : '紫色'}回归曲线展示x₁→x₂的关系</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 对比说明 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200">
          <div className="text-sm text-blue-900">
            <p className="font-semibold mb-2">等权重回归 (uniform)</p>
            <div className="space-y-1">
              <div>• 每个邻居贡献相等</div>
              <div>• 曲线相对平滑</div>
              <div>• k小时有阶梯感</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
          <div className="text-sm text-purple-900">
            <p className="font-semibold mb-2">距离加权 (distance)</p>
            <div className="space-y-1">
              <div>• 近邻贡献大，远邻贡献小</div>
              <div>• 曲线更加平滑</div>
              <div>• 更符合直觉</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
