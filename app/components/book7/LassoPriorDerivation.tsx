'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LassoPriorDerivation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = [
    {
      title: '拉普拉斯先验假设',
      formula: 'f(θⱼ) = (1/2b) exp(-|θⱼ|/b)',
      explanation: '参数服从拉普拉斯分布，零处有尖峰，这是稀疏性的来源',
      highlight: 'exp(-|θⱼ|/b)',
      color: '#8b5cf6',
      visual: 'laplace'
    },
    {
      title: 'MAP优化目标（公式23）',
      formula: 'argmax [Σ ln f(y⁽ⁱ⁾|θ) + Σ ln f(θⱼ)]',
      explanation: '最大后验 = 最大化似然对数 + 先验对数',
      highlight: 'Σ ln f(θⱼ)',
      color: '#3b82f6',
      visual: 'sum'
    },
    {
      title: '第一部分：似然项（公式24）',
      formula: '-||y - Xθ||²/(2σ²) + n·ln(1/√2πσ²)',
      explanation: '似然部分展开，与岭回归完全相同',
      highlight: '-||y - Xθ||²/(2σ²)',
      color: '#10b981',
      visual: 'ols'
    },
    {
      title: '第二部分：先验项（公式25）',
      formula: '-(1/b)Σ|θⱼ| + D·ln(1/2b)',
      explanation: '拉普拉斯先验展开为L1范数加常数',
      highlight: '-(1/b)Σ|θⱼ|',
      color: '#f59e0b',
      visual: 'l1'
    },
    {
      title: '合并忽略常数（公式26）',
      formula: 'argmax [-||y - Xθ||²/(2σ²) - (1/b)||θ||₁]',
      explanation: '忽略常数项，保留OLS项和L1正则项',
      highlight: '(1/b)||θ||₁',
      color: '#ef4444',
      visual: 'combined'
    },
    {
      title: '转为最小化问题（公式27）',
      formula: 'argmin [||y - Xθ||² + (2σ²/b)||θ||₁]',
      explanation: '最大化问题等价于最小化问题',
      highlight: '(2σ²/b)||θ||₁',
      color: '#8b5cf6',
      visual: 'min'
    },
    {
      title: '定义正则化系数（公式28）',
      formula: 'λ = 2σ²/b',
      explanation: 'λ由噪声σ²和先验参数b共同决定',
      highlight: 'λ = 2σ²/b',
      color: '#3b82f6',
      visual: 'lambda'
    },
    {
      title: '套索回归目标函数（公式29）',
      formula: 'argmin [||y - Xθ||² + λ||θ||₁]',
      explanation: '这就是套索回归的目标函数！与上一章完全一致',
      highlight: 'λ||θ||₁',
      color: '#10b981',
      visual: 'lasso'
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
    }, 2500);
  };

  const currentStepData = steps[currentStep];

  // 可视化辅助图形
  const renderVisual = (type: string) => {
    switch (type) {
      case 'laplace':
        return (
          <svg width="200" height="120" viewBox="0 0 200 120">
            {/* 拉普拉斯分布尖峰 */}
            <path
              d="M 20 100 L 100 20 L 180 100"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="3"
            />
            <circle cx="100" cy="20" r="5" fill="#8b5cf6" />
            <text x="100" y="15" fontSize="10" fill="#8b5cf6" textAnchor="middle">尖峰</text>
            <line x1="20" y1="100" x2="180" y2="100" stroke="#94a3b8" strokeWidth="1" />
          </svg>
        );
      case 'l1':
        return (
          <svg width="200" height="120" viewBox="0 0 200 120">
            {/* L1菱形 */}
            <path
              d="M 100 20 L 160 60 L 100 100 L 40 60 Z"
              fill="#f59e0b"
              fillOpacity="0.2"
              stroke="#f59e0b"
              strokeWidth="2"
            />
            <text x="100" y="65" fontSize="12" fill="#f59e0b" textAnchor="middle">||θ||₁</text>
          </svg>
        );
      case 'lasso':
        return (
          <svg width="200" height="120" viewBox="0 0 200 120">
            {/* OLS椭圆 + L1菱形 */}
            <ellipse cx="120" cy="60" rx="50" ry="35" fill="none" stroke="#3b82f6" strokeWidth="2" opacity="0.5" />
            <path
              d="M 100 20 L 160 60 L 100 100 L 40 60 Z"
              fill="none"
              stroke="#a855f7"
              strokeWidth="2"
              opacity="0.5"
            />
            <circle cx="80" cy="70" r="6" fill="#10b981" />
            <text x="80" y="90" fontSize="10" fill="#10b981" textAnchor="middle">套索解</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-purple-900">
            推导步骤：{currentStep + 1} / {steps.length}
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-white border-2 border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm"
            >
              🔄 重置
            </button>
            
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`px-4 py-2 rounded-lg transition-colors text-sm ${
                currentStep === 0
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-2 border-purple-300 hover:bg-purple-50'
              }`}
            >
              ◀ 上一步
            </button>
            
            <button
              onClick={handlePlay}
              disabled={isPlaying || currentStep === steps.length - 1}
              className={`px-4 py-2 rounded-lg transition-colors text-sm ${
                isPlaying || currentStep === steps.length - 1
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              ▶ 播放
            </button>
            
            <button
              onClick={handleNext}
              disabled={currentStep === steps.length - 1}
              className={`px-4 py-2 rounded-lg transition-colors text-sm ${
                currentStep === steps.length - 1
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-2 border-purple-300 hover:bg-purple-50'
              }`}
            >
              下一步 ▶
            </button>
          </div>
        </div>

        {/* 进度条 */}
        <div className="mt-4 bg-white rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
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

          <div className="grid md:grid-cols-2 gap-6">
            {/* 左侧：公式 */}
            <div>
              {/* 公式展示 */}
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-4">
                <motion.div
                  className="text-2xl font-mono text-center"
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
                <div className="text-sm" style={{ color: currentStepData.color }}>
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
                  <span className="inline-block px-4 py-2 rounded-lg font-mono text-sm" style={{
                    backgroundColor: currentStepData.color,
                    color: 'white'
                  }}>
                    关键：{currentStepData.highlight}
                  </span>
                </motion.div>
              )}
            </div>

            {/* 右侧：可视化辅助图形 */}
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                {renderVisual(currentStepData.visual)}
              </motion.div>
            </div>
          </div>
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
                  ? 'border-purple-400 bg-purple-100 shadow-md'
                  : idx < currentStep
                  ? 'border-green-300 bg-green-50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="font-bold mb-1">{idx + 1}</div>
              <div className={`${
                idx === currentStep ? 'text-purple-900' : idx < currentStep ? 'text-green-700' : 'text-gray-500'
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
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300"
        >
          <h4 className="text-lg font-bold text-purple-900 mb-3 flex items-center gap-2">
            <span className="text-2xl">🎉</span>
            <span>推导完成！核心结论</span>
          </h4>
          <div className="text-sm text-purple-800 space-y-2">
            <div>
              • <strong>拉普拉斯先验：</strong>f(θⱼ) = (1/2b) exp(-|θⱼ|/b) → 零处尖峰
            </div>
            <div>
              • <strong>L1正则项：</strong>先验对数展开为 -(1/b)||θ||₁
            </div>
            <div>
              • <strong>正则化系数：</strong>λ = 2σ²/b（噪声和先验共同决定）
            </div>
            <div>
              • <strong>套索回归：</strong>MAP = argmin [||y - Xθ||² + λ||θ||₁]
            </div>
            <div>
              • <strong>稀疏性来源：</strong>拉普拉斯尖峰 → L1范数 → 参数归零
            </div>
          </div>
        </motion.div>
      )}

      {/* 套索回归路径解释 */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-300">
        <h4 className="text-lg font-bold text-orange-900 mb-4 flex items-center gap-2">
          <span className="text-2xl">📍</span>
          <span>套索回归参数变化轨迹（图12）</span>
        </h4>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* 文字说明 */}
          <div className="text-sm text-orange-800 space-y-2">
            <div>
              <strong>第一段：</strong>OLS解 → y轴（θ₁=0）
              <br />
              • 从OLS起点出发，斜向移动
              <br />
              • 当λ增大到某个值时，θ₀先归零
            </div>
            <div>
              <strong>第二段：</strong>沿y轴 → 原点
              <br />
              • θ₀已经为0，只有θ₁在收缩
              <br />
              • 沿着坐标轴向原点移动
            </div>
            <div>
              <strong>对比岭回归：</strong>
              <br />
              • 岭回归：平滑曲线，直接向原点
              <br />
              • 套索回归：两段折线，沿坐标轴
            </div>
          </div>

          {/* 简化示意图 */}
          <div className="bg-white rounded-lg p-4 border-2 border-orange-200">
            <svg width="280" height="280" viewBox="0 0 280 280">
              {/* 坐标轴 */}
              <line x1="40" y1="240" x2="260" y2="240" stroke="#64748b" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="240" stroke="#64748b" strokeWidth="2" />
              <text x="250" y="260" fontSize="12" fill="#64748b">θ₁</text>
              <text x="20" y="30" fontSize="12" fill="#64748b">θ₀</text>

              {/* OLS椭圆 */}
              <ellipse cx="180" cy="100" rx="60" ry="40" fill="none" stroke="#3b82f6" strokeWidth="2" opacity="0.3" />
              
              {/* L1菱形 */}
              <path
                d="M 140 240 L 240 140 L 140 40 L 40 140 Z"
                fill="none"
                stroke="#a855f7"
                strokeWidth="2"
                strokeDasharray="4"
                opacity="0.3"
              />

              {/* 套索路径（两段） */}
              <motion.path
                d="M 180 100 L 80 180"
                stroke="#f59e0b"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              <motion.path
                d="M 80 180 L 40 240"
                stroke="#f59e0b"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
              />

              {/* 关键点标注 */}
              <circle cx="180" cy="100" r="5" fill="#ef4444" />
              <text x="190" y="105" fontSize="11" fill="#ef4444">OLS</text>

              <circle cx="80" cy="180" r="5" fill="#f59e0b" />
              <text x="90" y="185" fontSize="11" fill="#f59e0b">θ₀=0</text>

              <circle cx="40" cy="240" r="5" fill="#10b981" />
              <text x="50" y="245" fontSize="11" fill="#10b981">(0,0)</text>

              {/* 箭头标注 */}
              <text x="120" y="120" fontSize="10" fill="#f59e0b">第一段</text>
              <text x="50" y="210" fontSize="10" fill="#f59e0b">第二段</text>
            </svg>
          </div>
        </div>
      </div>

      {/* 底部提示 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <p className="text-sm text-blue-900">
          <strong>💡 关键洞察：</strong>
          拉普拉斯先验的尖峰特性导致L1正则项，L1正则项使参数沿坐标轴归零，这就是套索回归稀疏性的贝叶斯解释。
        </p>
      </div>
    </div>
  );
}
