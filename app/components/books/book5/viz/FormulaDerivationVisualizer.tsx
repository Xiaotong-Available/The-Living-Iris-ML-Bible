'use client';
import { useState } from 'react';

export default function FormulaDerivationVisualizer() {
  const [formula, setFormula] = useState<'variance' | 'covariance'>('variance');
  const [step, setStep] = useState(0);

  const varianceSteps = [
    { title: '定义', content: 'Var(X) = E[(X - μ)²]', desc: '方差是偏差平方的期望' },
    { title: '展开', content: 'Var(X) = E[X² - 2Xμ + μ²]', desc: '将 (X-μ)² 展开' },
    { title: '线性性', content: 'Var(X) = E[X²] - 2μE[X] + μ²', desc: '期望的线性性质' },
    { title: '简化', content: 'Var(X) = E[X²] - 2μ·μ + μ²', desc: '因为 E[X] = μ' },
    { title: '结果', content: 'Var(X) = E[X²] - μ²', desc: '平方的期望 - 期望的平方' },
  ];

  const covarianceSteps = [
    { title: '定义', content: 'Cov(X,Y) = E[(X-μₓ)(Y-μᵧ)]', desc: '协方差是偏差乘积的期望' },
    { title: '展开', content: 'Cov(X,Y) = E[XY - Xμᵧ - Yμₓ + μₓμᵧ]', desc: '展开乘积' },
    { title: '线性性', content: 'Cov(X,Y) = E[XY] - μᵧE[X] - μₓE[Y] + μₓμᵧ', desc: '期望的线性性' },
    { title: '简化', content: 'Cov(X,Y) = E[XY] - μᵧμₓ - μₓμᵧ + μₓμᵧ', desc: '代入 E[X]=μₓ, E[Y]=μᵧ' },
    { title: '结果', content: 'Cov(X,Y) = E[XY] - μₓμᵧ', desc: '乘积的期望 - 期望的乘积' },
  ];

  const steps = formula === 'variance' ? varianceSteps : covarianceSteps;
  const currentStep = steps[step];

  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">📐 公式推导可视化器</h3>
        <p className="text-sm text-slate-500">分步理解统计公式</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择公式</div>
            <div className="space-y-2">
              {[
                { key: 'variance' as const, label: '方差公式' },
                { key: 'covariance' as const, label: '协方差公式' },
              ].map(f => (
                <button
                  key={f.key}
                  onClick={() => { setFormula(f.key); setStep(0); }}
                  className={`w-full px-3 py-2 rounded-lg text-sm transition ${
                    formula === f.key ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-sky-100 rounded-lg p-4">
            <div className="text-sm font-medium text-sky-800 mb-2">推导步骤</div>
            <div className="space-y-1">
              {steps.map((s, i) => (
                <div key={i} className={`text-xs p-2 rounded ${step === i ? 'bg-sky-200 font-medium' : 'text-sky-700'}`}>
                  {i + 1}. {s.title}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-center mb-4">
              <div className="inline-block px-3 py-1 bg-sky-100 rounded-full text-sm font-medium text-sky-700 mb-3">
                步骤 {step + 1} / {steps.length}: {currentStep.title}
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-6 mb-4">
              <div className="font-mono text-lg text-center text-slate-800">
                {currentStep.content}
              </div>
            </div>

            <div className="text-sm text-slate-600 text-center mb-4">
              💡 {currentStep.desc}
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-medium"
              >
                上一步
              </button>
              <button
                onClick={() => setStep(0)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-sm font-medium"
              >
                重置
              </button>
              <button
                onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
                disabled={step === steps.length - 1}
                className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-medium"
              >
                下一步
              </button>
            </div>
          </div>

          {step === steps.length - 1 && (
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4 border-2 border-green-300">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">✅</span>
                <div className="text-sm font-bold text-green-800">推导完成！</div>
              </div>
              <div className="text-xs text-green-700">
                理解了公式推导的每一步，可以重新开始或选择其他公式。
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        通过分步推导，理解统计公式的来源和数学意义。每一步都有几何或代数解释。
      </div>
    </div>
  );
}
