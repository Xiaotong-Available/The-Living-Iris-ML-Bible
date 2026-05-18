'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
}

export default function MatrixRegressionSolver() {
  const [modelType, setModelType] = useState<'no-intercept' | 'with-intercept'>('no-intercept');
  const [showSteps, setShowSteps] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const dataPoints: DataPoint[] = [
    { x: 32, y: 22 }, { x: 110, y: 53 }, { x: 71, y: 39 },
    { x: 79, y: 40 }, { x: 45, y: 25 }, { x: 20, y: 15 }
  ];

  const noInterceptResult = {
    a: 0.5520,
    formula: 'a* = (X^T X)^(-1) X^T y'
  };

  const withInterceptResult = {
    a: 0.4434,
    b: 7.9641,
    formula: '[b, a]^T = (X^T X)^(-1) X^T y'
  };

  const steps = modelType === 'no-intercept' ? [
    {
      title: '步骤1: 构建设计矩阵 X',
      content: 'X = [x₁, x₂, ..., x₁₄]^T',
      math: 'X ∈ ℝ^(14×1)',
      detail: '将鸡的数量作为列向量'
    },
    {
      title: '步骤2: 计算 X^T X',
      content: 'X^T X = Σ xᵢ²',
      math: 'X^T X = 65428',
      detail: '这是一个标量'
    },
    {
      title: '步骤3: 计算 X^T y',
      content: 'X^T y = Σ xᵢyᵢ',
      math: 'X^T y = 36114',
      detail: '特征与目标的协方差'
    },
    {
      title: '步骤4: 求逆运算',
      content: '(X^T X)^(-1) = 1 / 65428',
      math: '(X^T X)^(-1) ≈ 1.529 × 10^(-5)',
      detail: '标量的逆就是倒数'
    },
    {
      title: '步骤5: 最终求解',
      content: 'a* = (X^T X)^(-1) X^T y',
      math: 'a* ≈ 0.5520',
      detail: '这就是最优斜率'
    }
  ] : [
    {
      title: '步骤1: 构建增广矩阵 X',
      content: 'X = [1, x]',
      math: 'X ∈ ℝ^(14×2)',
      detail: '第一列全为1（截距），第二列为x（斜率）'
    },
    {
      title: '步骤2: 计算 X^T X',
      content: 'X^T X = [[n, Σxᵢ], [Σxᵢ, Σxᵢ²]]',
      math: 'X^T X = [[14, 892], [892, 65428]]',
      detail: '2×2对称矩阵'
    },
    {
      title: '步骤3: 计算 X^T y',
      content: 'X^T y = [Σyᵢ, Σxᵢyᵢ]^T',
      math: 'X^T y = [507, 36114]^T',
      detail: '2×1向量'
    },
    {
      title: '步骤4: 矩阵求逆',
      content: '(X^T X)^(-1)',
      math: '[[0.1157, -0.0016], [-0.0016, 0.000025]]',
      detail: '使用高斯消元或其他方法'
    },
    {
      title: '步骤5: 最终求解',
      content: '[b, a]^T = (X^T X)^(-1) X^T y',
      math: 'b ≈ 7.9641, a ≈ 0.4434',
      detail: '得到截距和斜率'
    }
  ];

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">矩阵方法求解回归参数</h3>
        <p className="text-sm text-slate-600">
          使用矩阵运算的统一框架求解最小二乘法
        </p>
      </div>

      <div className="mb-6 flex gap-3">
        <button
          onClick={() => {
            setModelType('no-intercept');
            setCurrentStep(0);
          }}
          className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
            modelType === 'no-intercept'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="text-sm">比例模型</div>
          <div className="text-xs opacity-90">y = ax</div>
        </button>
        <button
          onClick={() => {
            setModelType('with-intercept');
            setCurrentStep(0);
          }}
          className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
            modelType === 'with-intercept'
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="text-sm">线性模型</div>
          <div className="text-xs opacity-90">y = ax + b</div>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className={`p-5 rounded-lg ${
            modelType === 'no-intercept' 
              ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-l-4 border-blue-500'
              : 'bg-gradient-to-br from-green-50 to-emerald-50 border-l-4 border-green-500'
          }`}>
            <h4 className={`font-bold mb-3 ${
              modelType === 'no-intercept' ? 'text-blue-900' : 'text-green-900'
            }`}>
              矩阵公式
            </h4>
            <div className="bg-white p-4 rounded-lg font-mono text-sm mb-3">
              {modelType === 'no-intercept' ? noInterceptResult.formula : withInterceptResult.formula}
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• X: 设计矩阵（特征矩阵）</div>
              <div>• y: 目标向量</div>
              <div>• ^T: 矩阵转置</div>
              <div>• ^(-1): 矩阵逆</div>
            </div>
          </div>

          <div className="bg-slate-50 p-5 rounded-lg">
            <h4 className="font-bold text-slate-800 mb-3">数据示例（前6个点）</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-300">
                    <th className="p-2 text-left">序号</th>
                    <th className="p-2 text-right">x (鸡)</th>
                    <th className="p-2 text-right">y (兔)</th>
                  </tr>
                </thead>
                <tbody>
                  {dataPoints.map((point, idx) => (
                    <tr key={idx} className="border-b border-slate-200">
                      <td className="p-2">{idx + 1}</td>
                      <td className="p-2 text-right font-mono">{point.x}</td>
                      <td className="p-2 text-right font-mono">{point.y}</td>
                    </tr>
                  ))}
                  <tr className="text-slate-500 italic">
                    <td className="p-2" colSpan={3}>... 共14个数据点</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className={`p-4 rounded-lg border-2 ${
            modelType === 'no-intercept' 
              ? 'bg-blue-50 border-blue-300'
              : 'bg-green-50 border-green-300'
          }`}>
            <h4 className={`font-bold mb-2 ${
              modelType === 'no-intercept' ? 'text-blue-900' : 'text-green-900'
            }`}>
              求解结果
            </h4>
            <div className="space-y-2 text-sm">
              {modelType === 'no-intercept' ? (
                <div className="flex justify-between items-center">
                  <span className="text-slate-700">斜率 a*:</span>
                  <span className="font-mono font-bold text-blue-700">{noInterceptResult.a}</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">截距 b*:</span>
                    <span className="font-mono font-bold text-green-700">{withInterceptResult.b}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">斜率 a*:</span>
                    <span className="font-mono font-bold text-green-700">{withInterceptResult.a}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-5 rounded-lg border-l-4 border-rose-500">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-rose-900">计算步骤演示</h4>
              <button
                onClick={() => setShowSteps(!showSteps)}
                className="text-sm px-3 py-1 bg-white rounded-lg text-rose-700 hover:bg-rose-100 transition-all"
              >
                {showSteps ? '隐藏' : '显示'}步骤
              </button>
            </div>

            <AnimatePresence mode="wait">
              {showSteps && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3"
                >
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-slate-800 text-sm">
                        {steps[currentStep].title}
                      </h5>
                      <span className="text-xs text-slate-500">
                        {currentStep + 1} / {steps.length}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="text-slate-600">{steps[currentStep].content}</div>
                      <div className="bg-slate-50 p-3 rounded font-mono text-xs">
                        {steps[currentStep].math}
                      </div>
                      <div className="text-xs text-slate-500 italic">
                        💡 {steps[currentStep].detail}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handlePrevStep}
                      disabled={currentStep === 0}
                      className="flex-1 px-3 py-2 bg-slate-200 hover:bg-slate-300 disabled:bg-slate-100 disabled:text-slate-400 text-slate-700 rounded-lg text-sm font-semibold transition-all"
                    >
                      ← 上一步
                    </button>
                    <button
                      onClick={handleNextStep}
                      disabled={currentStep === steps.length - 1}
                      className="flex-1 px-3 py-2 bg-rose-600 hover:bg-rose-700 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-lg text-sm font-semibold transition-all"
                    >
                      下一步 →
                    </button>
                  </div>

                  <div className="flex gap-1">
                    {steps.map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-1 flex-1 rounded ${
                          idx <= currentStep ? 'bg-rose-500' : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="bg-slate-800 p-4 rounded-lg">
            <h4 className="font-bold text-white mb-3 text-sm">NumPy 实现代码</h4>
            <div className="text-xs font-mono text-slate-300 space-y-1">
              {modelType === 'no-intercept' ? (
                <>
                  <div className="text-green-400"># 比例模型 y = ax</div>
                  <div>x = num_chickens[:, None]</div>
                  <div>y = num_rabbits[:, None]</div>
                  <div className="text-yellow-400"># 计算最优斜率</div>
                  <div>a_star = np.linalg.inv(x.T @ x) @ x.T @ y</div>
                  <div className="text-green-400"># 或使用简化形式</div>
                  <div>a_star = (x.T @ y) / (x.T @ x)</div>
                </>
              ) : (
                <>
                  <div className="text-green-400"># 线性模型 y = ax + b</div>
                  <div>x = num_chickens[:, None]</div>
                  <div>y = num_rabbits[:, None]</div>
                  <div className="text-yellow-400"># 构建增广矩阵</div>
                  <div>X = np.hstack((np.ones_like(x), x))</div>
                  <div className="text-yellow-400"># 求解参数向量</div>
                  <div>sol = np.linalg.inv(X.T @ X) @ X.T @ y</div>
                  <div>b_star = sol[0]  <span className="text-slate-500"># 截距</span></div>
                  <div>a_star = sol[1]  <span className="text-slate-500"># 斜率</span></div>
                </>
              )}
            </div>
          </div>

          <div className="bg-indigo-50 p-4 rounded-lg">
            <h4 className="font-semibold text-indigo-900 mb-2 text-sm">⚡ 矩阵方法优势</h4>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• <strong>统一框架</strong>：相同的公式处理不同模型</li>
              <li>• <strong>高效计算</strong>：利用优化的BLAS库</li>
              <li>• <strong>数值稳定</strong>：避免手动求导的数值误差</li>
              <li>• <strong>易于扩展</strong>：可以直接扩展到多元回归</li>
              <li>• <strong>理论基础</strong>：投影定理的直接应用</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
