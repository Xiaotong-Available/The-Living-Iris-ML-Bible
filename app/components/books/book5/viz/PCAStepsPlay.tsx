'use client';
import React, { useState } from 'react';

export default function PCAStepsPlay() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      num: 1,
      title: '原始数据矩阵',
      desc: '收集样本数据，形成 X (n×D)',
      formula: 'X_{n×D}',
      details: 'n个样本，每个样本D个特征',
      bgColor: 'bg-blue-500',
      textColor: 'text-blue-600',
      borderColor: 'border-blue-200',
      lightBg: 'bg-blue-50',
      icon: '📊'
    },
    {
      num: 2,
      title: '数据中心化',
      desc: '计算均值并去中心化',
      formula: 'X_c = X - E(X)',
      details: '将数据质心移到原点，E(X_c) = 0',
      bgColor: 'bg-green-500',
      textColor: 'text-green-600',
      borderColor: 'border-green-200',
      lightBg: 'bg-green-50',
      icon: '🎯'
    },
    {
      num: 3,
      title: '计算协方差矩阵',
      desc: '度量特征间的相关性',
      formula: 'Σ = (X_c^T X_c) / (n-1)',
      details: 'Σ_{D×D} 为实对称矩阵',
      bgColor: 'bg-purple-500',
      textColor: 'text-purple-600',
      borderColor: 'border-purple-200',
      lightBg: 'bg-purple-50',
      icon: '📈'
    },
    {
      num: 4,
      title: '特征值分解',
      desc: '分解协方差矩阵',
      formula: 'Σ = VΛV^T',
      details: 'V: 特征向量矩阵，Λ: 特征值对角矩阵',
      bgColor: 'bg-orange-500',
      textColor: 'text-orange-600',
      borderColor: 'border-orange-200',
      lightBg: 'bg-orange-50',
      icon: '🔬'
    },
    {
      num: 5,
      title: '特征值排序',
      desc: '选择前p个最大特征值',
      formula: 'λ₁ ≥ λ₂ ≥ ... ≥ λ_D',
      details: '特征值越大，对应方向方差越大',
      bgColor: 'bg-red-500',
      textColor: 'text-red-600',
      borderColor: 'border-red-200',
      lightBg: 'bg-red-50',
      icon: '📉'
    },
    {
      num: 6,
      title: '降维投影',
      desc: '投影到主成分空间',
      formula: 'Z_{n×p} = X_c V_{D×p}',
      details: '得到p维降维数据，p < D',
      bgColor: 'bg-pink-500',
      textColor: 'text-pink-600',
      borderColor: 'border-pink-200',
      lightBg: 'bg-pink-50',
      icon: '🎬'
    }
  ];

  const currentStepData = steps[currentStep];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          🔄 PCA六步流程：从数据到降维
        </h3>
        <p className="text-sm text-slate-600">
          逐步理解主成分分析的完整流程
        </p>
      </div>

      {/* 步骤进度条 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <button
                onClick={() => setCurrentStep(idx)}
                className={`flex flex-col items-center ${
                  currentStep === idx ? 'scale-110' : 'scale-100'
                } transition-transform`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-lg ${
                    currentStep === idx
                      ? step.bgColor
                      : currentStep > idx
                      ? 'bg-green-400'
                      : 'bg-gray-300'
                  }`}
                >
                  {step.num}
                </div>
                <div className="text-xs text-slate-600 mt-1 text-center max-w-[60px]">
                  步骤{step.num}
                </div>
              </button>
              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded ${
                    currentStep > idx ? 'bg-green-400' : 'bg-gray-300'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 当前步骤详情 */}
      <div className={`${currentStepData.lightBg} border-2 ${currentStepData.borderColor} rounded-xl p-6 mb-4`}>
        <div className="flex items-start gap-4">
          <div className="text-6xl">{currentStepData.icon}</div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className={`${currentStepData.bgColor} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                步骤 {currentStepData.num}
              </span>
              <h4 className={`text-xl font-bold ${currentStepData.textColor}`}>
                {currentStepData.title}
              </h4>
            </div>
            <p className="text-slate-700 mb-3">{currentStepData.desc}</p>
            <div className="bg-white rounded-lg p-3 border border-slate-200 mb-2">
              <div className="text-xs text-slate-500 mb-1">数学表达式：</div>
              <div className="font-mono text-lg text-slate-800">{currentStepData.formula}</div>
            </div>
            <div className="text-sm text-slate-600">
              💡 {currentStepData.details}
            </div>
          </div>
        </div>
      </div>

      {/* 导航按钮 */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className={`px-6 py-2 rounded-lg font-medium ${
            currentStep === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          ← 上一步
        </button>

        <div className="text-sm text-slate-600">
          {currentStep + 1} / {steps.length}
        </div>

        <button
          onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
          disabled={currentStep === steps.length - 1}
          className={`px-6 py-2 rounded-lg font-medium ${
            currentStep === steps.length - 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          下一步 →
        </button>
      </div>

      {/* 所有步骤概览 */}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <h4 className="text-sm font-bold text-slate-700 mb-3">📋 完整流程概览</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`p-2 rounded-lg text-left text-xs border-2 transition-all ${
                currentStep === idx
                  ? `${step.borderColor} ${step.lightBg}`
                  : 'border-transparent bg-slate-50 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{step.icon}</span>
                <div>
                  <div className="font-bold text-slate-800">{step.num}. {step.title}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{step.desc}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>使用提示</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>点击进度条上的步骤编号快速跳转</li>
          <li>使用"上一步"/"下一步"按钮顺序学习</li>
          <li>每个步骤都有数学公式和详细说明</li>
          <li>底部概览可快速查看所有步骤</li>
        </ul>
      </div>
    </div>
  );
}
