'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Step = 'init' | 'likelihood' | 'evidence' | 'posterior' | 'update_alpha' | 'update_mu' | 'update_sigma' | 'complete';

const EMStepByStepDemo: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>('init');
  const [showFormulas, setShowFormulas] = useState(true);

  const steps: Array<{id: Step, title: string, type: 'E' | 'M' | 'init' | 'complete'}> = [
    { id: 'init', title: '初始化参数θ⁽⁰⁾', type: 'init' },
    { id: 'likelihood', title: 'E步骤：计算似然f(x|Cₖ)', type: 'E' },
    { id: 'evidence', title: 'E步骤：计算证据f(x)', type: 'E' },
    { id: 'posterior', title: 'E步骤：计算后验p(Cₖ|x)', type: 'E' },
    { id: 'update_alpha', title: 'M步骤：更新先验αₖ', type: 'M' },
    { id: 'update_mu', title: 'M步骤：更新均值μₖ', type: 'M' },
    { id: 'update_sigma', title: 'M步骤：更新标准差σₖ', type: 'M' },
    { id: 'complete', title: '新参数θ⁽¹⁾', type: 'complete' }
  ];

  const currentStepIndex = steps.findIndex(s => s.id === currentStep);

  const getStepContent = () => {
    switch (currentStep) {
      case 'init':
        return {
          description: '从参数的初始猜测开始。对于K=2个簇：',
          formula: 'θ⁽⁰⁾ = {α₁⁽⁰⁾, α₂⁽⁰⁾, μ₁⁽⁰⁾, μ₂⁽⁰⁾, σ₁⁽⁰⁾, σ₂⁽⁰⁾}',
          example: 'α₁ = 0.5, α₂ = 0.5\nμ₁ = -1, μ₂ = 1\nσ₁ = 0.05, σ₂ = 0.05',
          color: 'slate'
        };
      case 'likelihood':
        return {
          description: '使用高斯PDF计算每个簇的似然：',
          formula: 'f(x|Cₖ, θ) = 1/(σₖ√(2π)) · exp(-(x-μₖ)²/(2σₖ²))',
          example: '对于x = 0.5：\nf(0.5|C₁) = N(0.5|-1, 0.05²) ≈ 0.0001\nf(0.5|C₂) = N(0.5|1, 0.05²) ≈ 1.2',
          color: 'blue'
        };
      case 'evidence':
        return {
          description: '通过加权和计算证据（混合密度）：',
          formula: 'f(x|θ) = Σₖ αₖ · f(x|Cₖ, θ)',
          example: '对于x = 0.5：\nf(0.5) = 0.5×0.0001 + 0.5×1.2\n      = 0.6001',
          color: 'purple'
        };
      case 'posterior':
        return {
          description: '应用贝叶斯定理获得后验概率（E步骤输出）：',
          formula: 'p(Cₖ|x, θ) = [αₖ · f(x|Cₖ, θ)] / f(x|θ)',
          example: '对于x = 0.5：\np(C₁|0.5) = (0.5×0.0001)/0.6001 ≈ 0.0001\np(C₂|0.5) = (0.5×1.2)/0.6001 ≈ 0.9999',
          color: 'indigo'
        };
      case 'update_alpha':
        return {
          description: '使用后验作为隶属度分数更新先验概率：',
          formula: 'α₁⁽¹⁾ = (1/n) Σᵢ p(C₁|xᵢ, θ⁽⁰⁾)',
          example: 'α₁ = C₁的平均后验\n   = 0.49379\nα₂ = 1 - α₁ = 0.50621',
          color: 'green'
        };
      case 'update_mu':
        return {
          description: '使用加权平均更新均值（后验作为权重）：',
          formula: 'μ₁⁽¹⁾ = [Σᵢ p(C₁|xᵢ)·xᵢ] / [Σᵢ p(C₁|xᵢ)]',
          example: 'μ₁ = 使用p(C₁|x)权重的加权均值\n   = -0.11073\nμ₂ = 使用p(C₂|x)权重的加权均值\n   = 0.38248',
          color: 'amber'
        };
      case 'update_sigma':
        return {
          description: '使用加权方差更新标准差：',
          formula: 'σ₁⁽¹⁾ = √{[Σᵢ p(C₁|xᵢ)·(xᵢ-μ₁)²] / [Σᵢ p(C₁|xᵢ)]}',
          example: 'σ₁ = √(C₁的加权方差)\n   = 2.8303\nσ₂ = √(C₂的加权方差)\n   = 2.5922',
          color: 'rose'
        };
      case 'complete':
        return {
          description: '新参数θ⁽¹⁾已准备好进行下一次迭代。重复E步骤和M步骤直到收敛。',
          formula: 'θ⁽¹⁾ = {α₁⁽¹⁾, α₂⁽¹⁾, μ₁⁽¹⁾, μ₂⁽¹⁾, σ₁⁽¹⁾, σ₂⁽¹⁾}',
          example: '更新后的值：\nα₁=0.494, α₂=0.506\nμ₁=-0.111, μ₂=0.382\nσ₁=2.830, σ₂=2.592',
          color: 'emerald'
        };
    }
  };

  const content = getStepContent();
  const colorMap = {
    slate: { bg: 'from-slate-50 to-zinc-50', border: 'border-slate-300', text: 'text-slate-900', badge: 'bg-slate-600' },
    blue: { bg: 'from-blue-50 to-cyan-50', border: 'border-blue-300', text: 'text-blue-900', badge: 'bg-blue-600' },
    purple: { bg: 'from-purple-50 to-violet-50', border: 'border-purple-300', text: 'text-purple-900', badge: 'bg-purple-600' },
    indigo: { bg: 'from-indigo-50 to-blue-50', border: 'border-indigo-300', text: 'text-indigo-900', badge: 'bg-indigo-600' },
    green: { bg: 'from-green-50 to-emerald-50', border: 'border-green-300', text: 'text-green-900', badge: 'bg-green-600' },
    amber: { bg: 'from-amber-50 to-orange-50', border: 'border-amber-300', text: 'text-amber-900', badge: 'bg-amber-600' },
    rose: { bg: 'from-rose-50 to-pink-50', border: 'border-rose-300', text: 'text-rose-900', badge: 'bg-rose-600' },
    emerald: { bg: 'from-emerald-50 to-teal-50', border: 'border-emerald-300', text: 'text-emerald-900', badge: 'bg-emerald-600' }
  };

  const colors = colorMap[content.color];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📝</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">EM算法：逐步分解</h3>
            <p className="text-slate-500">E步骤和M步骤公式的详细演练</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-slate-50 to-zinc-50 rounded-xl p-6 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-bold text-slate-900">
            进度：步骤 {currentStepIndex + 1} / {steps.length}
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showFormulas}
              onChange={(e) => setShowFormulas(e.target.checked)}
              className="w-4 h-4"
            />
            显示公式
          </label>
        </div>

        <div className="relative">
          <div className="absolute top-4 left-0 right-0 h-1 bg-slate-200 rounded"></div>
          <div 
            className="absolute top-4 left-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded transition-all duration-500"
            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          ></div>
          
          <div className="relative flex justify-between">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`flex flex-col items-center gap-2 transition-all ${
                  index === currentStepIndex ? 'scale-110' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  index === currentStepIndex
                    ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg'
                    : index < currentStepIndex
                    ? 'bg-green-500 text-white'
                    : 'bg-white border-2 border-slate-300 text-slate-600'
                }`}>
                  {index < currentStepIndex ? '✓' : index + 1}
                </div>
                <div className="text-xs text-center max-w-[80px]">
                  {step.type === 'E' ? '🔵 E' : step.type === 'M' ? '🟢 M' : step.type === 'init' ? '⚪' : '✅'}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => {
              const prevIndex = Math.max(0, currentStepIndex - 1);
              setCurrentStep(steps[prevIndex].id);
            }}
            disabled={currentStepIndex === 0}
            className="px-6 py-3 bg-white hover:bg-slate-100 disabled:bg-slate-50 disabled:text-slate-400 text-slate-700 rounded-lg font-semibold transition-all border-2 border-slate-300"
          >
            ← 上一步
          </button>
          <button
            onClick={() => {
              const nextIndex = Math.min(steps.length - 1, currentStepIndex + 1);
              setCurrentStep(steps[nextIndex].id);
            }}
            disabled={currentStepIndex === steps.length - 1}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-slate-400 disabled:to-slate-500 text-white rounded-lg font-semibold transition-all"
          >
            下一步 →
          </button>
          <button
            onClick={() => setCurrentStep('init')}
            className="px-6 py-3 bg-white hover:bg-slate-100 text-slate-700 rounded-lg font-semibold transition-all border-2 border-slate-300"
          >
            ↺ 重置
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className={`bg-gradient-to-r ${colors.bg} rounded-xl p-8 border-2 ${colors.border}`}
        >
          <div className="flex items-start gap-4 mb-6">
            <div className={`px-4 py-2 ${colors.badge} text-white rounded-lg font-bold`}>
              {steps.find(s => s.id === currentStep)?.type === 'E' ? 'E-STEP' : 
               steps.find(s => s.id === currentStep)?.type === 'M' ? 'M-STEP' : 
               steps.find(s => s.id === currentStep)?.type === 'init' ? 'INIT' : 'DONE'}
            </div>
            <div>
              <h4 className={`text-2xl font-bold ${colors.text} mb-2`}>
                {steps.find(s => s.id === currentStep)?.title}
              </h4>
              <p className="text-slate-700">
                {content.description}
              </p>
            </div>
          </div>

          {showFormulas && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4"
            >
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="text-sm font-semibold text-slate-600 mb-2">公式：</div>
                <div className="text-lg font-mono bg-slate-50 p-4 rounded border-2 border-slate-200">
                  {content.formula}
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="text-sm font-semibold text-slate-600 mb-2">示例计算：</div>
                <pre className="text-sm font-mono bg-slate-50 p-4 rounded border-2 border-slate-200 whitespace-pre-wrap">
                  {content.example}
                </pre>
              </div>
            </motion.div>
          )}

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {steps.find(s => s.id === currentStep)?.type === 'E' && (
              <div className="bg-blue-100 p-4 rounded-lg">
                <div className="font-semibold text-blue-900 mb-2">💡 E步骤目的</div>
                <div className="text-sm text-blue-800">
                  使用当前参数θ计算后验概率p(Cₖ|x)。
                  这些充当"隶属度分数"，表示每个点属于每个簇的可能性。
                </div>
              </div>
            )}

            {steps.find(s => s.id === currentStep)?.type === 'M' && (
              <div className="bg-green-100 p-4 rounded-lg">
                <div className="font-semibold text-green-900 mb-2">💡 M步骤目的</div>
                <div className="text-sm text-green-800">
                  更新参数θ以最大化对数似然L(θ)。
                  使用来自E步骤的后验概率作为权重来计算新的均值、方差和先验。
                </div>
              </div>
            )}

            <div className={`${colors.bg} p-4 rounded-lg border ${colors.border}`}>
              <div className={`font-semibold ${colors.text} mb-2`}>🎯 关键洞察</div>
              <div className="text-sm text-slate-700">
                {currentStep === 'likelihood' && '似然f(x|Cₖ)描述在给定簇Cₖ参数的情况下x的概率。'}
                {currentStep === 'evidence' && '证据f(x)对后验进行归一化，确保它们之和为1。'}
                {currentStep === 'posterior' && '后验p(Cₖ|x)翻转了问题：给定x，它来自哪个簇？'}
                {currentStep === 'update_alpha' && '新的α反映数据中实际的簇比例。'}
                {currentStep === 'update_mu' && '新的μ向分配点的加权质心移动。'}
                {currentStep === 'update_sigma' && '新的σ捕获分配点的加权散布。'}
                {currentStep === 'init' && '初始猜测可以是随机的或使用K-Means初始化。'}
                {currentStep === 'complete' && '迭代E→M直到L(θ)收敛（变化<阈值）。'}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
          <div className="text-sm font-bold text-blue-900 mb-2">🔵 E步骤总结</div>
          <div className="text-xs text-blue-800 space-y-1">
            <div>1. 计算似然f(x|Cₖ)</div>
            <div>2. 计算证据f(x)</div>
            <div>3. 计算后验p(Cₖ|x)</div>
            <div className="pt-2 border-t border-blue-200">
              <strong>输出：</strong>软簇分配
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
          <div className="text-sm font-bold text-green-900 mb-2">🟢 M步骤总结</div>
          <div className="text-xs text-green-800 space-y-1">
            <div>1. 使用后验更新先验α</div>
            <div>2. 更新均值μ（加权平均）</div>
            <div>3. 更新标准差σ（加权方差）</div>
            <div className="pt-2 border-t border-green-200">
              <strong>输出：</strong>新参数θ
            </div>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
          <div className="text-sm font-bold text-purple-900 mb-2">🔁 迭代流程</div>
          <div className="text-xs text-purple-800 space-y-1">
            <div>θ⁽ⁱ⁾ → E步骤 → p(Cₖ|x)</div>
            <div>p(Cₖ|x) → M步骤 → θ⁽ⁱ⁺¹⁾</div>
            <div>重复直到收敛</div>
            <div className="pt-2 border-t border-purple-200">
              <strong>目标：</strong>最大化L(θ)
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <p className="text-sm text-blue-900">
          <strong>🔄 为什么EM有效：</strong>
          E步骤和M步骤形成坐标上升算法。E步骤计算关于后验分布的对数似然期望值。M步骤最大化这个期望对数似然。每次迭代保证不会降低L(θ)，确保收敛到局部最大值。
        </p>
      </div>
    </div>
  );
};

export default EMStepByStepDemo;
