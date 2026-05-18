'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BinaryClassificationFormula() {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "步骤1: 二分类问题设定",
      formula: "ŷ(q) = max{Σ I(y⁽ⁱ⁾=C₁), Σ I(y⁽ⁱ⁾=C₂)}",
      description: "查询点q的预测分类，在C₁（红色●）和C₂（蓝色●）中选择票数最多的",
      visual: "setup"
    },
    {
      title: "步骤2: 找k个最近邻",
      formula: "k = 4",
      description: "以查询点q为中心，圈定4个最近的样本点：x⁽¹⁾, x⁽²⁾, x⁽³⁾, x⁽⁴⁾",
      visual: "neighbors"
    },
    {
      title: "步骤3: 统计各类别票数",
      formula: "Σ I(y⁽ⁱ⁾=C₁) = 3, Σ I(y⁽ⁱ⁾=C₂) = 1",
      description: "4个邻居中：3个属于C₁（红色●），1个属于C₂（蓝色●）",
      visual: "voting"
    },
    {
      title: "步骤4: 多数票胜出",
      formula: "ŷ(q) = max{3, 1} = C₁",
      description: "红色●票数更多（3 > 1），因此预测查询点q属于C₁（红色●）",
      visual: "result"
    }
  ];

  const queryPoint = { x: 300, y: 200 };
  const dataPoints = [
    { x: 250, y: 170, class: 0, dist: 1 },
    { x: 270, y: 190, class: 0, dist: 2 },
    { x: 260, y: 220, class: 0, dist: 3 },
    { x: 290, y: 230, class: 1, dist: 4 },
    { x: 200, y: 180, class: 0, dist: 5 },
    { x: 350, y: 210, class: 1, dist: 6 },
    { x: 330, y: 240, class: 1, dist: 7 },
    { x: 180, y: 220, class: 1, dist: 8 },
  ];

  const neighbors = dataPoints.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* 步骤控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-slate-700">
            公式推导步骤 ({step + 1} / {steps.length})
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
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded text-sm transition-colors"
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
                idx <= step ? 'bg-blue-500' : 'bg-slate-200'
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
          <div className="bg-blue-50 rounded-lg p-4 mb-4 border-2 border-blue-200">
            <div className="font-mono text-lg text-center text-blue-900">
              {steps[step].formula}
            </div>
          </div>

          <p className="text-slate-700 mb-4">{steps[step].description}</p>

          {/* 可视化 */}
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
            <svg width="600" height="400" viewBox="0 0 600 400">
              {/* 近邻圆圈（步骤2-4） */}
              {step >= 1 && (
                <motion.circle
                  cx={queryPoint.x}
                  cy={queryPoint.y}
                  r={80}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  initial={{ r: 0, opacity: 0 }}
                  animate={{ r: 80, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
              )}

              {/* 数据点 */}
              {dataPoints.map((point, idx) => {
                const isNeighbor = idx < 4;
                const showConnection = step >= 2 && isNeighbor;
                const highlight = step >= 3 && isNeighbor;

                return (
                  <g key={idx}>
                    {/* 连线 */}
                    {showConnection && (
                      <motion.line
                        x1={queryPoint.x}
                        y1={queryPoint.y}
                        x2={point.x}
                        y2={point.y}
                        stroke={point.class === 0 ? '#ef4444' : '#3b82f6'}
                        strokeWidth="2"
                        strokeDasharray="3,3"
                        opacity="0.4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: idx * 0.1 }}
                      />
                    )}

                    {/* 数据点 */}
                    <motion.circle
                      cx={point.x}
                      cy={point.y}
                      r={isNeighbor && step >= 1 ? 8 : 6}
                      fill={point.class === 0 ? '#ef4444' : '#3b82f6'}
                      stroke="white"
                      strokeWidth="2"
                      opacity={!isNeighbor && step >= 1 ? 0.3 : 1}
                      animate={{
                        r: isNeighbor && step >= 1 ? 8 : 6,
                        opacity: !isNeighbor && step >= 1 ? 0.3 : 1
                      }}
                    />

                    {/* 标注 */}
                    {isNeighbor && step >= 2 && (
                      <text
                        x={point.x}
                        y={point.y - 15}
                        fontSize="11"
                        fill={point.class === 0 ? '#ef4444' : '#3b82f6'}
                        textAnchor="middle"
                        fontWeight="bold"
                      >
                        x⁽{idx + 1}⁾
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
                  fill={step === 3 ? '#ef4444' : '#94a3b8'}
                  fillOpacity="0.3"
                  stroke={step === 3 ? '#ef4444' : '#94a3b8'}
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
                {step === 3 && (
                  <text
                    x={queryPoint.x}
                    y={queryPoint.y + 30}
                    fontSize="12"
                    fill="#ef4444"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    预测: C₁ (红色)
                  </text>
                )}
              </g>

              {/* 投票统计（步骤3） */}
              {step === 2 && (
                <g transform="translate(420, 80)">
                  <rect width="160" height="140" fill="white" stroke="#cbd5e1" rx="5" strokeWidth="2" />
                  <text x="80" y="25" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
                    投票统计
                  </text>
                  
                  <g transform="translate(20, 45)">
                    <circle cx="10" cy="0" r="6" fill="#ef4444" />
                    <text x="25" y="4" fontSize="12" fill="#64748b">C₁ (红色)</text>
                    <text x="110" y="4" fontSize="14" fill="#ef4444" fontWeight="bold">3 票</text>
                  </g>

                  <g transform="translate(20, 75)">
                    <circle cx="10" cy="0" r="6" fill="#3b82f6" />
                    <text x="25" y="4" fontSize="12" fill="#64748b">C₂ (蓝色)</text>
                    <text x="110" y="4" fontSize="14" fill="#3b82f6" fontWeight="bold">1 票</text>
                  </g>

                  <line x1="20" y1="95" x2="140" y2="95" stroke="#cbd5e1" strokeWidth="1" />

                  <text x="80" y="115" fontSize="12" fill="#10b981" textAnchor="middle" fontWeight="bold">
                    胜出: C₁ (3 {'>'} 1)
                  </text>
                </g>
              )}

              {/* 图例 */}
              <g transform="translate(20, 320)">
                <rect width="140" height="70" fill="white" stroke="#cbd5e1" rx="5" />
                <circle cx="20" cy="20" r="6" fill="#ef4444" />
                <text x="35" y="24" fontSize="12" fill="#64748b">Class C₁</text>
                <circle cx="20" cy="45" r="6" fill="#3b82f6" />
                <text x="35" y="49" fontSize="12" fill="#64748b">Class C₂</text>
              </g>
            </svg>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 指示函数说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <p className="text-sm text-blue-900 mb-2">
          <strong>💡 指示函数 I 的作用：</strong>
        </p>
        <div className="text-sm text-blue-800 space-y-1 ml-4">
          <div>• I(y⁽ⁱ⁾ = Cₖ) = 1，当第i个邻居属于类别Cₖ</div>
          <div>• I(y⁽ⁱ⁾ = Cₖ) = 0，当第i个邻居不属于类别Cₖ</div>
          <div>• Σ I(y⁽ⁱ⁾ = Cₖ) = 统计属于Cₖ的邻居总数（"一人一票"）</div>
          <div>• max{'{'} ... {'}'} = 选择票数最多的类别作为预测结果</div>
        </div>
      </div>
    </div>
  );
}
