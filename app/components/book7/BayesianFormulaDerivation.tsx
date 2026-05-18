'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BayesianFormulaDerivation() {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "步骤1：后验概率定义",
      formula: "f_{Y|χ}(C_k | x)",
      description: "给定特征x，样本属于类别C_k的概率",
      highlight: "posterior",
      content: (
        <div className="space-y-3">
          <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
            <div className="text-center font-mono text-xl text-blue-900">
              f<sub>Y|χ</sub>(C<sub>k</sub> | x)
            </div>
          </div>
          <div className="text-sm text-slate-700">
            <strong>后验概率（Posterior）：</strong>给定观测数据x后，样本属于类别C<sub>k</sub>的概率
          </div>
        </div>
      )
    },
    {
      title: "步骤2：贝叶斯定理",
      formula: "后验 = 联合 / 证据",
      description: "利用贝叶斯定理分解后验概率",
      highlight: "bayes",
      content: (
        <div className="space-y-3">
          <motion.div 
            className="bg-purple-100 rounded-lg p-4 border-2 border-purple-300"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            <div className="text-center space-y-2">
              <div className="font-mono text-lg text-purple-900">
                f<sub>Y|χ</sub>(C<sub>k</sub> | x) = 
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="inline-block ml-2"
                >
                  f<sub>Y,χ</sub>(C<sub>k</sub>, x) / f<sub>χ</sub>(x)
                </motion.span>
              </div>
              <div className="flex justify-center gap-4 text-xs text-purple-700">
                <span>后验</span>
                <span>=</span>
                <span>联合 / 证据</span>
              </div>
            </div>
          </motion.div>
          <div className="text-sm text-slate-700">
            <strong>贝叶斯定理：</strong>连接后验、联合和证据因子
          </div>
        </div>
      )
    },
    {
      title: "步骤3：联合概率分解",
      formula: "联合 = 似然 × 先验",
      description: "联合概率可以分解为似然和先验的乘积",
      highlight: "joint",
      content: (
        <div className="space-y-3">
          <motion.div 
            className="bg-green-100 rounded-lg p-4 border-2 border-green-300"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            <div className="text-center space-y-2">
              <div className="font-mono text-lg text-green-900">
                f<sub>Y,χ</sub>(C<sub>k</sub>, x) = 
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="inline-block ml-2"
                >
                  p<sub>Y</sub>(C<sub>k</sub>) · f<sub>χ|Y</sub>(x | C<sub>k</sub>)
                </motion.span>
              </div>
              <div className="flex justify-center gap-4 text-xs text-green-700">
                <span>联合</span>
                <span>=</span>
                <span>先验 × 似然</span>
              </div>
            </div>
          </motion.div>
          <div className="text-sm text-slate-700">
            <strong>概率链式法则：</strong>联合 = 先验 × 似然
          </div>
        </div>
      )
    },
    {
      title: "步骤4：后验正比于联合",
      formula: "后验 ∝ 联合",
      description: "证据因子对所有类别相同，可以省略",
      highlight: "proportional",
      content: (
        <div className="space-y-3">
          <motion.div 
            className="bg-orange-100 rounded-lg p-4 border-2 border-orange-300"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            <div className="text-center space-y-2">
              <div className="font-mono text-lg text-orange-900">
                f<sub>Y|χ</sub>(C<sub>k</sub> | x) 
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mx-2"
                >
                  ∝
                </motion.span>
                f<sub>Y,χ</sub>(C<sub>k</sub>, x)
              </div>
              <div className="text-xs text-orange-700">
                证据因子f<sub>χ</sub>(x)对所有类别相同
              </div>
            </div>
          </motion.div>
          <div className="text-sm text-slate-700">
            <strong>关键洞察：</strong>比较后验大小时，证据因子可以忽略
          </div>
        </div>
      )
    },
    {
      title: "步骤5：完整公式链",
      formula: "后验 ∝ 先验 × 似然",
      description: "最终得到朴素贝叶斯的核心公式",
      highlight: "complete",
      content: (
        <div className="space-y-3">
          <motion.div 
            className="bg-gradient-to-r from-blue-100 via-purple-100 to-green-100 rounded-lg p-4 border-2 border-indigo-300"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            <div className="text-center space-y-3">
              <div className="font-mono text-base text-indigo-900">
                f<sub>Y|χ</sub>(C<sub>k</sub> | x) 
                <span className="mx-2">∝</span>
                p<sub>Y</sub>(C<sub>k</sub>) · f<sub>χ|Y</sub>(x | C<sub>k</sub>)
              </div>
              <div className="flex justify-center gap-3 text-xs">
                <span className="text-blue-700">后验</span>
                <span className="text-gray-600">∝</span>
                <span className="text-green-700">先验</span>
                <span className="text-gray-600">×</span>
                <span className="text-purple-700">似然</span>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-sm font-bold text-indigo-900 pt-2 border-t border-indigo-200"
              >
                ŷ = arg max<sub>C<sub>k</sub></sub> [p<sub>Y</sub>(C<sub>k</sub>) · f<sub>χ|Y</sub>(x | C<sub>k</sub>)]
              </motion.div>
            </div>
          </motion.div>
          <div className="text-sm text-slate-700">
            <strong>朴素贝叶斯核心：</strong>最大化后验概率 = 最大化"先验×似然"
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* 步骤控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-slate-700">
            贝叶斯公式推导 ({step + 1} / {steps.length})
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
            <motion.div
              key={idx}
              className={`h-2 flex-1 rounded transition-colors ${
                idx <= step ? 'bg-blue-500' : 'bg-slate-200'
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: idx * 0.1 }}
            />
          ))}
        </div>
      </div>

      {/* 公式演示 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          <h4 className="text-xl font-bold text-slate-900 mb-2">
            {steps[step].title}
          </h4>
          <p className="text-slate-600 mb-4">{steps[step].description}</p>
          
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
            {steps[step].content}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 公式总结 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="text-sm text-indigo-900 space-y-2">
          <p><strong>💡 贝叶斯公式链完整推导：</strong></p>
          <div className="ml-4 space-y-1 text-xs">
            <div>1️⃣ <strong>定义后验：</strong>f<sub>Y|χ</sub>(C<sub>k</sub> | x) - 给定x，属于C<sub>k</sub>的概率</div>
            <div>2️⃣ <strong>贝叶斯定理：</strong>后验 = 联合 / 证据</div>
            <div>3️⃣ <strong>分解联合：</strong>联合 = 先验 × 似然</div>
            <div>4️⃣ <strong>忽略证据：</strong>后验 ∝ 联合（证据对所有类别相同）</div>
            <div>5️⃣ <strong>最终公式：</strong>后验 ∝ 先验 × 似然</div>
          </div>
          <div className="mt-3 pt-3 border-t border-indigo-200">
            <strong>决策规则：</strong>ŷ = arg max [先验 × 似然]
          </div>
        </div>
      </div>
    </div>
  );
}
