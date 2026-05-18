'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KNNRegressionFormula() {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "步骤1: 分类 vs 回归",
      formula: "分类: y ∈ {C₁, C₂, ...}  →  回归: y ∈ ℝ",
      description: "分类问题输出离散标签，回归问题输出连续数值",
      visual: "compare"
    },
    {
      title: "步骤2: k-NN回归思想",
      formula: "查询点的预测值 = k个最近邻输出值的平均",
      description: "找k个最近邻，计算它们输出值（y值）的平均作为预测",
      visual: "idea"
    },
    {
      title: "步骤3: 等权重回归公式",
      formula: "ŷ(q) = (1/k) Σ y⁽ⁱ⁾,  i ∈ kNN(q)",
      description: "k个邻居的y值简单平均，每个邻居权重相等",
      visual: "uniform"
    },
    {
      title: "步骤4: 加权回归公式",
      formula: "ŷ(q) = (Σ wᵢ·y⁽ⁱ⁾) / (Σ wᵢ),  i ∈ kNN(q)",
      description: "距离近的邻居权重更大，加权平均更合理",
      visual: "weighted"
    }
  ];

  // 示例数据
  const dataPoints = [
    { x: 1, y: 5, label: 'x⁽¹⁾', dist: 3.5 },
    { x: 2, y: 3, label: 'x⁽²⁾', dist: 2.5 },
    { x: 3, y: 4, label: 'x⁽³⁾', dist: 1.5 }
  ];

  const queryX = 4.5;
  const uniformPred = dataPoints.reduce((sum, p) => sum + p.y, 0) / dataPoints.length;
  
  const weights = dataPoints.map(p => 1 / (p.dist + 0.1));
  const sumWeights = weights.reduce((sum, w) => sum + w, 0);
  const weightedPred = dataPoints.reduce((sum, p, i) => sum + weights[i] * p.y, 0) / sumWeights;

  return (
    <div className="space-y-6">
      {/* 步骤控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-slate-700">
            k-NN回归公式推导 ({step + 1} / {steps.length})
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
            <div className="font-mono text-base text-center text-purple-900">
              {steps[step].formula}
            </div>
          </div>

          <p className="text-slate-700 mb-4">{steps[step].description}</p>

          {/* 可视化 */}
          <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
            {/* 步骤1: 分类vs回归对比 */}
            {step === 0 && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <h5 className="text-sm font-bold text-blue-900 mb-3">分类问题</h5>
                  <div className="space-y-2 text-sm text-blue-800">
                    <div>• 输出：离散标签（C₁, C₂, ...）</div>
                    <div>• 方法：投票（等权或加权）</div>
                    <div>• 示例：鸢尾花分类</div>
                  </div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <h5 className="text-sm font-bold text-purple-900 mb-3">回归问题</h5>
                  <div className="space-y-2 text-sm text-purple-800">
                    <div>• 输出：连续数值（y ∈ ℝ）</div>
                    <div>• 方法：平均（等权或加权）</div>
                    <div>• 示例：预测房价、温度</div>
                  </div>
                </div>
              </div>
            )}

            {/* 步骤2-4: 回归示意图 */}
            {step >= 1 && (
              <svg width="550" height="350" viewBox="0 0 550 350">
                {/* 坐标轴 */}
                <line x1="50" y1="300" x2="500" y2="300" stroke="#64748b" strokeWidth="2" />
                <line x1="50" y1="50" x2="50" y2="300" stroke="#64748b" strokeWidth="2" />
                
                {/* x轴刻度 */}
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <g key={i}>
                    <line x1={50 + i * 80} y1="300" x2={50 + i * 80} y2="305" stroke="#64748b" />
                    <text x={50 + i * 80} y="320" fontSize="11" fill="#64748b" textAnchor="middle">{i}</text>
                  </g>
                ))}

                {/* y轴刻度 */}
                {[0, 1, 2, 3, 4, 5, 6].map(i => (
                  <g key={i}>
                    <line x1="45" y1={300 - i * 40} x2="50" y2={300 - i * 40} stroke="#64748b" />
                    <text x="35" y={304 - i * 40} fontSize="11" fill="#64748b" textAnchor="end">{i}</text>
                  </g>
                ))}

                {/* 标签 */}
                <text x="275" y="340" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">x₁</text>
                <text x="20" y="175" fontSize="13" fill="#64748b" textAnchor="middle" transform="rotate(-90, 20, 175)" fontWeight="bold">y</text>

                {/* 数据点和连线 */}
                {dataPoints.map((point, idx) => {
                  const xPos = 50 + point.x * 80;
                  const yPos = 300 - point.y * 40;
                  const qPos = 50 + queryX * 80;

                  return (
                    <g key={idx}>
                      {/* 到查询点的连线 */}
                      {step >= 2 && (
                        <motion.line
                          x1={qPos}
                          y1={300}
                          x2={xPos}
                          y2={yPos}
                          stroke="#a855f7"
                          strokeWidth={step === 3 ? 1 + weights[idx] / sumWeights * 3 : 1.5}
                          strokeDasharray="2,2"
                          opacity="0.4"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.4 }}
                          transition={{ delay: idx * 0.1 }}
                        />
                      )}

                      {/* 数据点 */}
                      <circle
                        cx={xPos}
                        cy={yPos}
                        r="6"
                        fill="#3b82f6"
                        stroke="white"
                        strokeWidth="2"
                      />
                      <text
                        x={xPos}
                        y={yPos - 12}
                        fontSize="10"
                        fill="#3b82f6"
                        textAnchor="middle"
                        fontWeight="bold"
                      >
                        {point.label}
                      </text>
                      <text
                        x={xPos + 15}
                        y={yPos + 5}
                        fontSize="9"
                        fill="#64748b"
                        fontWeight="bold"
                      >
                        y={point.y}
                      </text>

                      {/* 权重标注（步骤4） */}
                      {step === 3 && (
                        <text
                          x={(qPos + xPos) / 2}
                          y={(300 + yPos) / 2 - 10}
                          fontSize="9"
                          fill="#a855f7"
                          textAnchor="middle"
                        >
                          w={weights[idx].toFixed(2)}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* 查询点 */}
                {step >= 2 && (
                  <g>
                    <line
                      x1={50 + queryX * 80}
                      y1="50"
                      x2={50 + queryX * 80}
                      y2="300"
                      stroke="#a855f7"
                      strokeWidth="1.5"
                      strokeDasharray="5,5"
                      opacity="0.3"
                    />
                    <circle
                      cx={50 + queryX * 80}
                      cy="300"
                      r="8"
                      fill="#a855f7"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <text
                      x={50 + queryX * 80}
                      y="318"
                      fontSize="11"
                      fill="#a855f7"
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      Q
                    </text>

                    {/* 预测值标注 */}
                    {step >= 2 && (
                      <g>
                        <line
                          x1={50 + queryX * 80}
                          y1={300 - (step === 2 ? uniformPred : weightedPred) * 40}
                          x2={50 + queryX * 80}
                          y2={300}
                          stroke="#10b981"
                          strokeWidth="2"
                        />
                        <circle
                          cx={50 + queryX * 80}
                          cy={300 - (step === 2 ? uniformPred : weightedPred) * 40}
                          r="6"
                          fill="#10b981"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <text
                          x={50 + queryX * 80 + 30}
                          y={300 - (step === 2 ? uniformPred : weightedPred) * 40 + 5}
                          fontSize="11"
                          fill="#10b981"
                          fontWeight="bold"
                        >
                          ŷ={(step === 2 ? uniformPred : weightedPred).toFixed(2)}
                        </text>
                      </g>
                    )}
                  </g>
                )}

                {/* k=3标注 */}
                {step >= 2 && (
                  <text x="275" y="30" fontSize="12" fill="#3b82f6" textAnchor="middle" fontWeight="bold">
                    k = 3 近邻
                  </text>
                )}
              </svg>
            )}

            {/* 计算示例 */}
            {step === 2 && (
              <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>等权重计算：</strong>
                  <div className="mt-2 font-mono text-xs space-y-1">
                    <div>ŷ(q) = (1/k) × (y⁽¹⁾ + y⁽²⁾ + y⁽³⁾)</div>
                    <div>= (1/3) × ({dataPoints[0].y} + {dataPoints[1].y} + {dataPoints[2].y})</div>
                    <div>= (1/3) × {dataPoints.reduce((sum, p) => sum + p.y, 0)}</div>
                    <div className="text-base font-bold text-purple-700">= {uniformPred.toFixed(2)}</div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>加权计算：</strong>
                  <div className="mt-2 font-mono text-xs space-y-1">
                    <div>wᵢ = 1/dᵢ (距离倒数)</div>
                    {dataPoints.map((p, i) => (
                      <div key={i}>w{i+1} = 1/{p.dist.toFixed(1)} = {weights[i].toFixed(3)}</div>
                    ))}
                    <div className="h-px bg-purple-200 my-2"></div>
                    <div>ŷ(q) = (Σ wᵢ·y⁽ⁱ⁾) / (Σ wᵢ)</div>
                    <div>= ({weights.map((w, i) => `${w.toFixed(2)}×${dataPoints[i].y}`).join(' + ')}) / {sumWeights.toFixed(2)}</div>
                    <div className="text-base font-bold text-purple-700">= {weightedPred.toFixed(2)}</div>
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
          <strong>💡 k-NN回归核心要点：</strong>
        </p>
        <div className="text-sm text-purple-800 space-y-1 ml-4">
          <div>• <strong>等权公式：</strong>ŷ(q) = (1/k) Σ y⁽ⁱ⁾，简单平均</div>
          <div>• <strong>加权公式：</strong>ŷ(q) = (Σ wᵢ·y⁽ⁱ⁾) / (Σ wᵢ)，距离近权重大</div>
          <div>• <strong>sklearn参数：</strong>weights='uniform' 或 'distance'</div>
          <div>• <strong>函数：</strong>KNeighborsRegressor(n_neighbors=k, weights='uniform')</div>
        </div>
      </div>
    </div>
  );
}
