'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WeightedVotingFormula() {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "步骤1: 等权重投票问题",
      formula: "ŷ(q) = arg max Σ I(y⁽ⁱ⁾=Cₖ)",
      description: "等权重投票：所有邻居一人一票，不考虑距离远近",
      visual: "uniform"
    },
    {
      title: "步骤2: 加权投票思想",
      formula: "ŷ(q) = arg max Σ wᵢ · I(y⁽ⁱ⁾=Cₖ)",
      description: "加权投票：给每个邻居分配权重wᵢ，距离越近权重越大",
      visual: "weighted"
    },
    {
      title: "步骤3: 权重计算方法",
      formula: "wᵢ = (max(d_NN) - dᵢ) / (max(d_NN) - min(d_NN))",
      description: "归一化权重：最近邻权重接近1，最远邻权重接近0",
      visual: "calculation"
    },
    {
      title: "步骤4: 加权投票结果",
      formula: "距离近的邻居投票权重更大",
      description: "通过加权，距离查询点越近的邻居，对分类结果的影响力越大",
      visual: "result"
    }
  ];

  const queryPoint = { x: 300, y: 200 };
  
  // 4个邻居数据
  const neighbors = [
    { x: 280, y: 190, class: 0, dist: 22, label: 'x⁽¹⁾' },
    { x: 310, y: 220, class: 1, dist: 28, label: 'x⁽²⁾' },
    { x: 270, y: 210, class: 0, dist: 32, label: 'x⁽³⁾' },
    { x: 320, y: 180, class: 0, dist: 30, label: 'x⁽⁴⁾' }
  ];

  const maxDist = Math.max(...neighbors.map(n => n.dist));
  const minDist = Math.min(...neighbors.map(n => n.dist));

  // 计算归一化权重
  const neighborsWithWeights = neighbors.map(n => ({
    ...n,
    weight: (maxDist - n.dist) / (maxDist - minDist)
  }));

  // 等权投票
  const uniformVotes = {
    C1: neighbors.filter(n => n.class === 0).length,
    C2: neighbors.filter(n => n.class === 1).length
  };

  // 加权投票
  const weightedVotes = {
    C1: neighborsWithWeights.filter(n => n.class === 0).reduce((sum, n) => sum + n.weight, 0),
    C2: neighborsWithWeights.filter(n => n.class === 1).reduce((sum, n) => sum + n.weight, 0)
  };

  return (
    <div className="space-y-6">
      {/* 步骤控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-slate-700">
            加权投票公式推导 ({step + 1} / {steps.length})
          </h4>
          <div className="flex gap-2">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="px-3 py-1 bg-slate-200 hover:bg-slate-300 disabled:bg-slate-100 disabled:text-slate-400 rounded text-sm transition-colors"
            >
              ← 上一步
            </button>
            <button
              onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
              disabled={step === steps.length - 1}
              className="px-3 py-1 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded text-sm transition-colors"
            >
              下一步 →
            </button>
          </div>
        </div>

        {/* 进度条 */}
        <div className="flex gap-1">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 flex-1 rounded transition-colors ${
                idx <= step ? 'bg-purple-500' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 主内容 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          <h4 className="text-xl font-bold text-slate-900 mb-2">
            {steps[step].title}
          </h4>
          
          {/* 公式展示 */}
          <div className="bg-purple-50 rounded-lg p-4 mb-4 border-2 border-purple-200">
            <div className="font-mono text-lg text-center text-purple-900">
              {steps[step].formula}
            </div>
          </div>

          <p className="text-slate-700 mb-4">{steps[step].description}</p>

          {/* 可视化 */}
          <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
            <svg width="600" height="400" viewBox="0 0 600 400">
              {/* 近邻圆圈 */}
              <circle
                cx={queryPoint.x}
                cy={queryPoint.y}
                r={maxDist}
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5,5"
                opacity="0.3"
              />

              {/* 数据点和连线 */}
              {neighborsWithWeights.map((point, idx) => {
                const showWeight = step >= 1;
                const lineWidth = step >= 2 ? 1 + point.weight * 4 : 2;

                return (
                  <g key={idx}>
                    {/* 连线 */}
                    <motion.line
                      x1={queryPoint.x}
                      y1={queryPoint.y}
                      x2={point.x}
                      y2={point.y}
                      stroke={point.class === 0 ? '#ef4444' : '#3b82f6'}
                      strokeWidth={lineWidth}
                      opacity="0.6"
                      animate={{ strokeWidth: lineWidth }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* 数据点 */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="8"
                      fill={point.class === 0 ? '#ef4444' : '#3b82f6'}
                      stroke="white"
                      strokeWidth="2"
                    />

                    {/* 标签 */}
                    <text
                      x={point.x}
                      y={point.y - 15}
                      fontSize="11"
                      fill={point.class === 0 ? '#ef4444' : '#3b82f6'}
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      {point.label}
                    </text>

                    {/* 权重标注 */}
                    {showWeight && step >= 2 && (
                      <text
                        x={point.x}
                        y={point.y + 25}
                        fontSize="10"
                        fill="#7c3aed"
                        textAnchor="middle"
                        fontWeight="bold"
                      >
                        w={point.weight.toFixed(2)}
                      </text>
                    )}

                    {/* 距离标注 */}
                    {step >= 2 && (
                      <text
                        x={(queryPoint.x + point.x) / 2}
                        y={(queryPoint.y + point.y) / 2 - 5}
                        fontSize="9"
                        fill="#64748b"
                        textAnchor="middle"
                      >
                        d={point.dist}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* 查询点 */}
              <g>
                <circle
                  cx={queryPoint.x}
                  cy={queryPoint.y}
                  r="12"
                  fill="#a855f7"
                  fillOpacity="0.3"
                  stroke="#a855f7"
                  strokeWidth="3"
                />
                <text
                  x={queryPoint.x}
                  y={queryPoint.y - 20}
                  fontSize="14"
                  fill="#64748b"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  q
                </text>
              </g>

              {/* 投票对比面板 */}
              {step >= 3 && (
                <g transform="translate(400, 80)">
                  <rect width="180" height="200" fill="white" stroke="#cbd5e1" rx="5" strokeWidth="2" />
                  <text x="90" y="20" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
                    投票对比
                  </text>
                  
                  {/* 等权投票 */}
                  <text x="90" y="45" fontSize="11" fill="#64748b" textAnchor="middle">
                    等权投票
                  </text>
                  <g transform="translate(20, 55)">
                    <text x="0" y="0" fontSize="10" fill="#ef4444">C₁: {uniformVotes.C1} 票</text>
                    <text x="0" y="16" fontSize="10" fill="#3b82f6">C₂: {uniformVotes.C2} 票</text>
                  </g>

                  <line x1="20" y1="90" x2="160" y2="90" stroke="#cbd5e1" strokeWidth="1" />

                  {/* 加权投票 */}
                  <text x="90" y="110" fontSize="11" fill="#64748b" textAnchor="middle">
                    加权投票
                  </text>
                  <g transform="translate(20, 120)">
                    <text x="0" y="0" fontSize="10" fill="#ef4444">C₁: {weightedVotes.C1.toFixed(2)}</text>
                    <text x="0" y="16" fontSize="10" fill="#3b82f6">C₂: {weightedVotes.C2.toFixed(2)}</text>
                  </g>

                  <line x1="20" y1="155" x2="160" y2="155" stroke="#cbd5e1" strokeWidth="1" />

                  {/* 预测结果 */}
                  <text x="90" y="175" fontSize="11" fill="#10b981" textAnchor="middle" fontWeight="bold">
                    {weightedVotes.C1 > weightedVotes.C2 ? '预测: C₁ (红色)' : '预测: C₂ (蓝色)'}
                  </text>
                  <text x="90" y="190" fontSize="9" fill="#64748b" textAnchor="middle">
                    权重改变结果！
                  </text>
                </g>
              )}
            </svg>

            {/* 权重计算示例 */}
            {step === 2 && (
              <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>权重计算示例：</strong>
                  <div className="mt-2 space-y-1 font-mono text-xs">
                    <div>max(d_NN) = {maxDist}, min(d_NN) = {minDist}</div>
                    <div className="h-px bg-purple-200 my-2"></div>
                    {neighborsWithWeights.map((n, idx) => (
                      <div key={idx}>
                        w{idx+1} = ({maxDist} - {n.dist}) / ({maxDist} - {minDist}) = <strong>{n.weight.toFixed(3)}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-xs">
                    距离最近的邻居权重接近1，最远的接近0
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 公式说明 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <p className="text-sm text-purple-900 mb-2">
          <strong>💡 加权投票的优势：</strong>
        </p>
        <div className="text-sm text-purple-800 space-y-1 ml-4">
          <div>• <strong>距离感知：</strong>距离近的邻居对预测影响更大（符合直觉）</div>
          <div>• <strong>归一化权重：</strong>wᵢ = (max(d_NN) - dᵢ) / (max(d_NN) - min(d_NN))</div>
          <div>• <strong>最近邻：</strong>w → 1（权重最大）</div>
          <div>• <strong>最远邻：</strong>w → 0（权重最小）</div>
          <div>• <strong>sklearn参数：</strong>weights='distance'（距离倒数加权）</div>
        </div>
      </div>
    </div>
  );
}
