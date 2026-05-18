'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UninformativePriorDerivation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = [
    {
      title: '无信息先验假设',
      formula: 'f(θ) = 1',
      explanation: '没有先验信息时，使用常数（均匀分布）作为先验分布',
      highlight: 'f(θ) = 1',
      color: '#8b5cf6'
    },
    {
      title: '贝叶斯定理',
      formula: 'f(θ|y) ∝ f(y|θ) × f(θ)',
      explanation: '后验分布正比于似然乘以先验',
      highlight: 'f(y|θ) × f(θ)',
      color: '#3b82f6'
    },
    {
      title: '代入先验 f(θ) = 1',
      formula: 'f(θ|y) ∝ f(y|θ) × 1 = f(y|θ)',
      explanation: '先验为常数时，后验只依赖于似然',
      highlight: 'f(y|θ)',
      color: '#10b981'
    },
    {
      title: 'MAP优化目标',
      formula: 'θ_MAP = argmax f(θ|y) = argmax f(y|θ)',
      explanation: '最大后验估计等价于最大似然估计',
      highlight: 'argmax f(y|θ)',
      color: '#f59e0b'
    },
    {
      title: 'MLE等价形式',
      formula: 'θ_MLE = argmax ln f(y;θ)',
      explanation: '取对数避免数值下溢，不改变最优解',
      highlight: 'ln f(y;θ)',
      color: '#ef4444'
    },
    {
      title: '似然函数展开',
      formula: 'ln f(y|θ) = -1/(2σ²) Σ(y⁽ⁱ⁾ - Xθ)² + Constant',
      explanation: '假设误差服从正态分布，展开似然对数',
      highlight: 'Σ(y⁽ⁱ⁾ - Xθ)²',
      color: '#8b5cf6'
    },
    {
      title: '忽略常数项',
      formula: 'θ_MAP = argmin ||y - Xθ||²',
      explanation: '忽略常数后，最大化问题转为最小化残差平方和',
      highlight: '||y - Xθ||²',
      color: '#10b981'
    },
    {
      title: '等价于OLS',
      formula: 'θ_MAP = θ_OLS = (XᵀX)⁻¹Xᵀy',
      explanation: '与普通最小二乘法完全一致！',
      highlight: 'θ_MAP = θ_OLS',
      color: '#ef4444'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handlePlay = () => {
    setIsPlaying(true);
    let step = currentStep;
    const interval = setInterval(() => {
      step++;
      if (step >= steps.length) {
        clearInterval(interval);
        setIsPlaying(false);
        return;
      }
      setCurrentStep(step);
    }, 2000);
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-indigo-900">
            公式推导步骤：{currentStep + 1} / {steps.length}
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-white border-2 border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              title="重置"
            >
              🔄
            </button>
            
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentStep === 0
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-2 border-indigo-300 hover:bg-indigo-50'
              }`}
              title="上一步"
            >
              ◀
            </button>
            
            <button
              onClick={handlePlay}
              disabled={isPlaying || currentStep === steps.length - 1}
              className={`px-4 py-2 rounded-lg transition-colors ${
                isPlaying || currentStep === steps.length - 1
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
              title="自动播放"
            >
              ▶ 播放
            </button>
            
            <button
              onClick={handleNext}
              disabled={currentStep === steps.length - 1}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentStep === steps.length - 1
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-2 border-indigo-300 hover:bg-indigo-50'
              }`}
              title="下一步"
            >
              ▶
            </button>
          </div>
        </div>

        {/* 进度条 */}
        <div className="mt-4 bg-white rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* 公式展示区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-8 border-2 border-slate-300"
        >
          {/* 步骤标题 */}
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              className="flex items-center justify-center w-10 h-10 rounded-full text-white font-bold"
              style={{ backgroundColor: currentStepData.color }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {currentStep + 1}
            </motion.div>
            <h4 className="text-2xl font-bold text-slate-900">
              {currentStepData.title}
            </h4>
          </div>

          {/* 公式展示 */}
          <div className="bg-white rounded-xl p-8 border-2 border-slate-200 mb-6">
            <motion.div
              className="text-3xl font-mono text-center"
              style={{ color: currentStepData.color }}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              {currentStepData.formula}
            </motion.div>
          </div>

          {/* 解释说明 */}
          <motion.div
            className="rounded-lg p-4 border-l-4"
            style={{ 
              backgroundColor: `${currentStepData.color}15`,
              borderColor: currentStepData.color
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-lg" style={{ color: currentStepData.color.replace('0.', '').replace('#', '#') }}>
              💡 <strong>说明：</strong>{currentStepData.explanation}
            </div>
          </motion.div>

          {/* 关键高亮 */}
          {currentStepData.highlight && (
            <motion.div
              className="mt-4 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="inline-block px-4 py-2 rounded-lg font-mono text-lg" style={{
                backgroundColor: currentStepData.color,
                color: 'white'
              }}>
                关键：{currentStepData.highlight}
              </span>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 步骤缩略图 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <h5 className="text-sm font-bold text-slate-700 mb-3">推导路线图</h5>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`p-2 rounded-lg border-2 transition-all text-xs ${
                idx === currentStep
                  ? 'border-indigo-400 bg-indigo-100 shadow-md'
                  : idx < currentStep
                  ? 'border-green-300 bg-green-50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="font-bold mb-1">{idx + 1}</div>
              <div className={`${
                idx === currentStep ? 'text-indigo-900' : idx < currentStep ? 'text-green-700' : 'text-gray-500'
              }`}>
                {step.title.substring(0, 4)}...
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 最终结论 */}
      {currentStep === steps.length - 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6 border-2 border-green-300"
        >
          <h4 className="text-lg font-bold text-green-900 mb-3 flex items-center gap-2">
            <span className="text-2xl">🎉</span>
            <span>推导完成！核心结论</span>
          </h4>
          <div className="text-sm text-green-800 space-y-2">
            <div>
              • <strong>无信息先验：</strong>f(θ) = 1 → 对参数没有偏好
            </div>
            <div>
              • <strong>MAP = MLE：</strong>最大后验估计等于最大似然估计
            </div>
            <div>
              • <strong>MAP = OLS：</strong>进一步等价于普通最小二乘法
            </div>
            <div>
              • <strong>意义：</strong>OLS可以看作贝叶斯推断在无信息先验下的特例
            </div>
          </div>
        </motion.div>
      )}

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <p className="text-sm text-blue-900">
          <strong>💡 提示：</strong>
          点击"播放"按钮自动演示完整推导过程，或使用◀ ▶按钮逐步查看。
          点击下方步骤缩略图可跳转到任意步骤。
        </p>
      </div>
    </div>
  );
}
