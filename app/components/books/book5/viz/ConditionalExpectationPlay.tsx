'use client';
import { useState } from 'react';

// 动物笼子示例数据
const animalData = {
  chickens: { count: 6, weights: [1.8, 2.0, 2.1, 1.9, 2.2, 2.0], color: '#f59e0b' },
  rabbits: { count: 4, weights: [3.8, 4.2, 4.0, 4.0], color: '#8b5cf6' }
};

export default function ConditionalExpectationPlay() {
  const [showCalculation, setShowCalculation] = useState(false);

  // 计算条件期望
  const chickenMean = animalData.chickens.weights.reduce((a, b) => a + b, 0) / animalData.chickens.count;
  const rabbitMean = animalData.rabbits.weights.reduce((a, b) => a + b, 0) / animalData.rabbits.count;
  
  // 计算总体期望（全期望定理）
  const totalCount = animalData.chickens.count + animalData.rabbits.count;
  const chickenProp = animalData.chickens.count / totalCount;
  const rabbitProp = animalData.rabbits.count / totalCount;
  const totalMean = chickenMean * chickenProp + rabbitMean * rabbitProp;

  const width = 600, height = 300;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const maxWeight = 5;
  const scaleX = (w: number) => margin.left + (w / maxWeight) * chartW;
  const scaleY = (idx: number, total: number) => margin.top + (idx / total) * chartH;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">📊 条件期望 (Conditional Expectation)</h3>
        <p className="text-sm text-slate-500">理解条件期望与全期望定理</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：说明 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">笼子里的动物</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                  <span className="text-sm">鸡 (Chickens)</span>
                </div>
                <span className="text-sm font-bold text-amber-600">{animalData.chickens.count} 只 (60%)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-purple-500"></div>
                  <span className="text-sm">兔 (Rabbits)</span>
                </div>
                <span className="text-sm font-bold text-purple-600">{animalData.rabbits.count} 只 (40%)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowCalculation(!showCalculation)}
            className={`w-full px-4 py-2 rounded-lg text-sm transition ${
              showCalculation ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showCalculation ? '隐藏计算' : '显示计算'}
          </button>

          {/* 条件期望 */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">条件期望</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-amber-700">E(体重 | 鸡)</span>
                <span className="font-bold text-amber-900">{chickenMean.toFixed(2)} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-700">E(体重 | 兔)</span>
                <span className="font-bold text-purple-900">{rabbitMean.toFixed(2)} kg</span>
              </div>
            </div>
          </div>

          {/* 全期望定理 */}
          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">全期望定理</div>
            <div className="text-xs text-indigo-700 font-mono">
              E(体重) = E[E(体重|类型)]
            </div>
            {showCalculation && (
              <div className="mt-3 text-xs text-indigo-600 space-y-1">
                <div>= {chickenMean.toFixed(2)} × {(chickenProp * 100).toFixed(0)}% + {rabbitMean.toFixed(2)} × {(rabbitProp * 100).toFixed(0)}%</div>
                <div className="font-bold text-indigo-800">= {totalMean.toFixed(2)} kg</div>
              </div>
            )}
          </div>
        </div>

        {/* 右侧：可视化 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              体重分布可视化
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-cond" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cond)" />

              {/* 鸡的数据点 */}
              {animalData.chickens.weights.map((w, i) => (
                <g key={`chicken-${i}`}>
                  <circle
                    cx={scaleX(w)}
                    cy={scaleY(i, animalData.chickens.count)}
                    r={6}
                    fill={animalData.chickens.color}
                    opacity={0.7}
                  />
                  <text
                    x={scaleX(w) + 10}
                    y={scaleY(i, animalData.chickens.count) + 4}
                    fontSize="10"
                    fill="#78350f"
                  >
                    🐔 {w.toFixed(1)}kg
                  </text>
                </g>
              ))}

              {/* 兔的数据点 */}
              {animalData.rabbits.weights.map((w, i) => (
                <g key={`rabbit-${i}`}>
                  <circle
                    cx={scaleX(w)}
                    cy={scaleY(i + 6, totalCount)}
                    r={6}
                    fill={animalData.rabbits.color}
                    opacity={0.7}
                  />
                  <text
                    x={scaleX(w) + 10}
                    y={scaleY(i + 6, totalCount) + 4}
                    fontSize="10"
                    fill="#581c87"
                  >
                    🐰 {w.toFixed(1)}kg
                  </text>
                </g>
              ))}

              {/* 条件期望线 - 鸡 */}
              <line
                x1={scaleX(chickenMean)}
                y1={margin.top}
                x2={scaleX(chickenMean)}
                y2={margin.top + chartH * 0.5}
                stroke={animalData.chickens.color}
                strokeWidth={3}
                strokeDasharray="5,5"
              />
              <text
                x={scaleX(chickenMean)}
                y={margin.top - 5}
                textAnchor="middle"
                fontSize="11"
                fontWeight="bold"
                fill={animalData.chickens.color}
              >
                E(体重|鸡)
              </text>

              {/* 条件期望线 - 兔 */}
              <line
                x1={scaleX(rabbitMean)}
                y1={margin.top + chartH * 0.5}
                x2={scaleX(rabbitMean)}
                y2={margin.top + chartH}
                stroke={animalData.rabbits.color}
                strokeWidth={3}
                strokeDasharray="5,5"
              />
              <text
                x={scaleX(rabbitMean)}
                y={height - margin.bottom + 15}
                textAnchor="middle"
                fontSize="11"
                fontWeight="bold"
                fill={animalData.rabbits.color}
              >
                E(体重|兔)
              </text>

              {/* 总体期望线 */}
              <line
                x1={scaleX(totalMean)}
                y1={margin.top}
                x2={scaleX(totalMean)}
                y2={margin.top + chartH}
                stroke="#4f46e5"
                strokeWidth={2}
              />
              <text
                x={scaleX(totalMean)}
                y={margin.top + chartH / 2}
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#4f46e5"
                transform={`rotate(-90, ${scaleX(totalMean)}, ${margin.top + chartH / 2})`}
              >
                E(体重) = {totalMean.toFixed(2)}
              </text>

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[0, 1, 2, 3, 4, 5].map(v => (
                <g key={v}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 18} textAnchor="middle" fontSize="10" fill="#64748b">{v}</text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="12" fill="#374151">体重 (kg)</text>
            </svg>
          </div>

          {/* 解释 */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-sm font-medium text-amber-700 mb-1">🐔 条件：只考虑鸡</div>
              <div className="text-xs text-amber-600">
                条件期望 = {chickenMean.toFixed(2)} kg<br/>
                鸡的平均体重
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">🐰 条件：只考虑兔</div>
              <div className="text-xs text-purple-600">
                条件期望 = {rabbitMean.toFixed(2)} kg<br/>
                兔的平均体重
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>条件期望</strong>是在给定某个条件下的期望值。
        <strong>全期望定理</strong>告诉我们：总体期望 = 各条件期望的加权平均。
        权重是各条件的概率：{chickenMean.toFixed(2)} × 60% + {rabbitMean.toFixed(2)} × 40% = {totalMean.toFixed(2)} kg
      </div>
    </div>
  );
}
