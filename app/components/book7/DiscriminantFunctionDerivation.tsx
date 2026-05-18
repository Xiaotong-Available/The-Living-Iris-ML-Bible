'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DiscriminantFunctionDerivation() {
  const [currentStep, setCurrentStep] = useState(0);

  const derivationSteps = [
    {
      title: '步骤1：定义判别函数',
      content: '对于类别Ck，定义判别函数gk(x)为联合概率密度的自然对数',
      formula: 'gₖ(x) = ln[pY(Cₖ) · fX|Y(x|Cₖ)]',
      explanation: '取对数是为了将乘法转换为加法，简化计算',
      highlight: 'ln运算去掉exp()，简化高斯分布表达式'
    },
    {
      title: '步骤2：代入多元高斯分布',
      content: '将多元高斯分布的概率密度函数代入判别函数',
      formula: 'gₖ(x) = ln[pY(Cₖ)] + ln[exp(-½(x-μₖ)ᵀΣₖ⁻¹(x-μₖ)) / √((2π)ᴰ|Σₖ|)]',
      explanation: 'D是特征维度，|Σₖ|是协方差矩阵的行列式',
      highlight: '多元高斯分布标准形式'
    },
    {
      title: '步骤3：展开对数',
      content: '利用对数运算法则展开表达式',
      formula: 'gₖ(x) = -½(x-μₖ)ᵀΣₖ⁻¹(x-μₖ) - D/2·ln(2π) - ½ln|Σₖ| + ln pY(Cₖ)',
      explanation: 'ln(AB) = ln(A) + ln(B)，ln(exp(x)) = x',
      highlight: 'exp()被消去，留下二次型'
    },
    {
      title: '步骤4：二分类决策边界',
      content: '对于二分类(K=2)，决策边界满足g₁(x) = g₂(x)',
      formula: 'g₁(x) = g₂(x) ⟹ -½(x-μ₁)ᵀΣ₁⁻¹(x-μ₁) + ln p(C₁) = -½(x-μ₂)ᵀΣ₂⁻¹(x-μ₂) + ln p(C₂)',
      explanation: '决策边界是两个判别函数相等的点的集合',
      highlight: '常数项-D/2·ln(2π)被消去'
    },
    {
      title: '步骤5：整理得到决策边界方程',
      content: '移项整理，得到决策边界的一般形式',
      formula: '½(x-μ₁)ᵀΣ₁⁻¹(x-μ₁) - ½(x-μ₂)ᵀΣ₂⁻¹(x-μ₂) = ln[p(C₂)/p(C₁)] + ½[ln|Σ₂| - ln|Σ₁|]',
      explanation: '这是一个关于x的二次方程，决策边界形态取决于Σ₁和Σ₂的关系',
      highlight: 'Σ₁ = Σ₂时二次项消去 → 直线（LDA）'
    },
    {
      title: '步骤6：LDA特殊情况',
      content: '当Σ₁ = Σ₂时，二次项消去，决策边界退化为直线',
      formula: '(μ₂ - μ₁)ᵀΣ⁻¹x = ½[(μ₂)ᵀΣ⁻¹μ₂ - (μ₁)ᵀΣ⁻¹μ₁] + ln[p(C₂)/p(C₁)]',
      explanation: '这是一个线性方程，决策边界为直线',
      highlight: 'LDA的决策边界有解析解'
    }
  ];

  const totalSteps = derivationSteps.length;

  return (
    <div className="space-y-6">
      {/* 进度控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold text-slate-700">
            推导进度：步骤 {currentStep + 1} / {totalSteps}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-colors"
            >
              ← 上一步
            </button>
            <button
              onClick={() => setCurrentStep(Math.min(totalSteps - 1, currentStep + 1))}
              disabled={currentStep === totalSteps - 1}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors"
            >
              下一步 →
            </button>
          </div>
        </div>

        {/* 步骤指示器 */}
        <div className="flex gap-2">
          {derivationSteps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`flex-1 h-2 rounded-full transition-all ${
                idx === currentStep
                  ? 'bg-indigo-600'
                  : idx < currentStep
                  ? 'bg-indigo-300'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 推导展示 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
            {/* 标题 */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-indigo-100 text-indigo-700 rounded-full font-bold">
                {currentStep + 1}
              </div>
              <h4 className="text-xl font-bold text-slate-900">
                {derivationSteps[currentStep].title}
              </h4>
            </div>

            {/* 说明 */}
            <p className="text-slate-700 mb-4 leading-relaxed">
              {derivationSteps[currentStep].content}
            </p>

            {/* 公式展示 */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-4 border-2 border-blue-200">
              <div className="text-center font-mono text-lg text-slate-800 leading-relaxed">
                {derivationSteps[currentStep].formula.split('').map((char, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.01 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* 解释 */}
            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200 mb-4">
              <div className="text-sm text-amber-900">
                <strong>💡 解释：</strong>{derivationSteps[currentStep].explanation}
              </div>
            </div>

            {/* 关键亮点 */}
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="text-sm text-green-900">
                <strong>✨ 关键点：</strong>{derivationSteps[currentStep].highlight}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 可视化辅助 */}
      {currentStep === 5 && (
        <motion.div
          className="bg-white rounded-xl p-6 border-2 border-purple-200"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <h5 className="text-lg font-bold text-purple-900 mb-4">LDA决策边界几何意义</h5>
          <svg width="600" height="300" viewBox="0 0 600 300" className="mx-auto">
            {/* 背景 */}
            <rect width="600" height="300" fill="#f8fafc" />
            
            {/* 两个质心 */}
            <circle cx="200" cy="150" r="8" fill="#3b82f6" />
            <circle cx="400" cy="150" r="8" fill="#ef4444" />
            
            {/* 连线 */}
            <line x1="200" y1="150" x2="400" y2="150" stroke="#64748b" strokeWidth="2" strokeDasharray="4,4" />
            
            {/* 决策边界（中垂线） */}
            <line x1="300" y1="50" x2="300" y2="250" stroke="#10b981" strokeWidth="3" />
            
            {/* 标注 */}
            <text x="200" y="180" fontSize="14" fill="#3b82f6" textAnchor="middle" fontWeight="bold">μ₁</text>
            <text x="400" y="180" fontSize="14" fill="#ef4444" textAnchor="middle" fontWeight="bold">μ₂</text>
            <text x="300" y="40" fontSize="14" fill="#10b981" textAnchor="middle" fontWeight="bold">决策边界</text>
            
            {/* 法向量 */}
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
              </marker>
            </defs>
            <line x1="300" y1="150" x2="380" y2="150" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
            <text x="340" y="140" fontSize="12" fill="#8b5cf6" fontWeight="bold">w = μ₂ - μ₁</text>
            
            {/* 说明 */}
            <text x="300" y="280" fontSize="12" fill="#64748b" textAnchor="middle">
              当p(C₁) = p(C₂)时，决策边界是μ₁和μ₂的中垂线
            </text>
          </svg>
        </motion.div>
      )}

      {/* 总结 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="text-sm text-indigo-900 space-y-2">
          <p><strong>📐 判别函数推导核心要点：</strong></p>
          <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">取对数的作用</div>
              <div className="text-slate-700">
                • 乘法→加法，简化计算<br/>
                • 去掉exp()，保留二次型<br/>
                • 不改变单调性，不影响分类结果
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">决策边界形态</div>
              <div className="text-slate-700">
                • Σ₁ = Σ₂ → 直线（LDA）<br/>
                • Σ₁ ≠ Σ₂ → 二次曲线（QDA）<br/>
                • 先验p(Ck)影响常数项
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">LDA几何意义</div>
              <div className="text-slate-700">
                • 法向量：w = μ₂ - μ₁<br/>
                • p(C₁) = p(C₂) → 中垂线<br/>
                • p(C₁) {'>'} p(C₂) → 远离μ₁
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">QDA特点</div>
              <div className="text-slate-700">
                • 保留二次项<br/>
                • 圆、椭圆、双曲线<br/>
                • 更灵活但可能过拟合
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
