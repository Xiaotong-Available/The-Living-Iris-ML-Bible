'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DataPoint {
  observation: number;
  x1: number;
  x2: number;
  total: number;
  feet: number;
}

export default function LeastSquaresVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResiduals, setShowResiduals] = useState(true);

  const dataPoints: DataPoint[] = [
    { observation: 1, x1: 15, x2: 17.5, total: 30, feet: 90 },
    { observation: 2, x1: 15, x2: 17.5, total: 35, feet: 110 }
  ];

  const solution = { x1: 15, x2: 17.5 };

  const steps = [
    {
      title: '过定方程组',
      description: '4个方程，2个未知数，通常无精确解',
      equations: [
        'x₁ + x₂ = 30',
        'x₁ + x₂ = 35',
        '2x₁ + 4x₂ = 90',
        '2x₁ + 4x₂ = 110'
      ]
    },
    {
      title: '构建矩阵形式',
      description: 'Ax = b，其中 A 是 4×2 矩阵',
      matrix: true
    },
    {
      title: '最小二乘目标',
      description: 'minimize ||Ax - b||²',
      formula: '最小化残差的平方和'
    },
    {
      title: '求解公式',
      description: 'x = (AᵀA)⁻¹Aᵀb',
      calculation: true
    },
    {
      title: '得到解',
      description: `x₁ ≈ ${solution.x1}, x₂ ≈ ${solution.x2}`,
      showSolution: true
    },
    {
      title: '残差分析',
      description: '计算每个方程的误差',
      residuals: true
    }
  ];

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 2500);
      return () => clearTimeout(timer);
    } else if (currentStep >= steps.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep]);

  const calculateResiduals = () => {
    const residuals: Array<{
      equation: string;
      predicted: number;
      actual: number;
      error: number;
    }> = [];
    
    residuals.push({
      equation: 'x₁ + x₂ = 30',
      predicted: solution.x1 + solution.x2,
      actual: 30,
      error: (solution.x1 + solution.x2) - 30
    });
    
    residuals.push({
      equation: 'x₁ + x₂ = 35',
      predicted: solution.x1 + solution.x2,
      actual: 35,
      error: (solution.x1 + solution.x2) - 35
    });
    
    residuals.push({
      equation: '2x₁ + 4x₂ = 90',
      predicted: 2 * solution.x1 + 4 * solution.x2,
      actual: 90,
      error: (2 * solution.x1 + 4 * solution.x2) - 90
    });
    
    residuals.push({
      equation: '2x₁ + 4x₂ = 110',
      predicted: 2 * solution.x1 + 4 * solution.x2,
      actual: 110,
      error: (2 * solution.x1 + 4 * solution.x2) - 110
    });

    return residuals;
  };

  const residuals = calculateResiduals();
  const totalSquaredError = residuals.reduce((sum, r) => sum + r.error ** 2, 0);

  const handlePlayPause = () => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">最小二乘法可视化</h3>
        <p className="text-sm text-slate-600">
          观察如何求解过定方程组
        </p>
      </div>

      <div className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-lg font-bold text-purple-900">
                  步骤 {currentStep + 1}/{steps.length}: {currentStepData.title}
                </h4>
                <div className="text-sm text-purple-700">
                  {Math.round((currentStep / (steps.length - 1)) * 100)}%
                </div>
              </div>
              <p className="text-sm text-slate-700">{currentStepData.description}</p>
            </div>

            {currentStep === 0 && (
              <div className="space-y-2">
                {currentStepData.equations?.map((eq, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    className={`p-3 rounded-lg font-mono text-sm ${
                      idx < 2 ? 'bg-blue-100 text-blue-900' : 'bg-green-100 text-green-900'
                    }`}
                  >
                    方程 {idx + 1}: {eq}
                  </motion.div>
                ))}
              </div>
            )}

            {currentStepData.matrix && (
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <div className="text-xs text-slate-600 mb-2">矩阵 A (4×2)</div>
                  <div className="bg-white p-4 rounded-lg border-2 border-purple-300">
                    <div className="font-mono text-sm space-y-1">
                      <div>[1  1]</div>
                      <div>[1  1]</div>
                      <div>[2  4]</div>
                      <div>[2  4]</div>
                    </div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-slate-400">×</div>
                <div className="text-center">
                  <div className="text-xs text-slate-600 mb-2">向量 x (2×1)</div>
                  <div className="bg-white p-4 rounded-lg border-2 border-blue-300">
                    <div className="font-mono text-sm space-y-1">
                      <div>[x₁]</div>
                      <div>[x₂]</div>
                    </div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-slate-400">=</div>
                <div className="text-center">
                  <div className="text-xs text-slate-600 mb-2">向量 b (4×1)</div>
                  <div className="bg-white p-4 rounded-lg border-2 border-rose-300">
                    <div className="font-mono text-sm space-y-1">
                      <div>[30]</div>
                      <div>[35]</div>
                      <div>[90]</div>
                      <div>[110]</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStepData.formula && (
              <div className="bg-white p-6 rounded-lg border-2 border-indigo-300">
                <div className="text-center space-y-3">
                  <div className="text-sm text-slate-600">优化目标函数</div>
                  <div className="font-mono text-2xl text-indigo-900 font-bold">
                    minimize ||Ax - b||²
                  </div>
                  <div className="text-sm text-slate-600">
                    找到使残差平方和最小的 x
                  </div>
                </div>
              </div>
            )}

            {currentStepData.calculation && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border-2 border-blue-300">
                  <div className="text-sm font-semibold text-blue-900 mb-2">1. 计算 AᵀA</div>
                  <div className="font-mono text-sm text-center">
                    AᵀA = [2×2 矩阵]
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-green-300">
                  <div className="text-sm font-semibold text-green-900 mb-2">2. 求逆 (AᵀA)⁻¹</div>
                  <div className="font-mono text-sm text-center">
                    计算 2×2 矩阵的逆
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-purple-300">
                  <div className="text-sm font-semibold text-purple-900 mb-2">3. 计算 Aᵀb</div>
                  <div className="font-mono text-sm text-center">
                    Aᵀb = [2×1 向量]
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-rose-300">
                  <div className="text-sm font-semibold text-rose-900 mb-2">4. 最终相乘</div>
                  <div className="font-mono text-sm text-center">
                    x = (AᵀA)⁻¹Aᵀb
                  </div>
                </div>
              </div>
            )}

            {currentStepData.showSolution && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-2 border-green-400"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-900 mb-3">
                    ✓ 最小二乘解
                  </div>
                  <div className="font-mono text-xl text-slate-700 mb-2">
                    x₁ = {solution.x1.toFixed(1)} (鸡)
                  </div>
                  <div className="font-mono text-xl text-slate-700">
                    x₂ = {solution.x2.toFixed(1)} (兔)
                  </div>
                  <div className="mt-4 text-sm text-slate-600">
                    注意：不是整数解，因为这是最优近似
                  </div>
                </div>
              </motion.div>
            )}

            {currentStepData.residuals && showResiduals && (
              <div className="space-y-3">
                {residuals.map((r, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.15 }}
                    className={`p-4 rounded-lg ${
                      Math.abs(r.error) < 5 
                        ? 'bg-green-50 border-l-4 border-green-500' 
                        : 'bg-amber-50 border-l-4 border-amber-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-mono text-sm font-semibold">{r.equation}</div>
                      <div className={`text-sm font-bold ${
                        Math.abs(r.error) < 5 ? 'text-green-700' : 'text-amber-700'
                      }`}>
                        误差: {r.error.toFixed(2)}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-600">
                      <div>预测: {r.predicted.toFixed(2)}</div>
                      <div>实际: {r.actual}</div>
                      <div className="ml-auto">
                        残差²: {(r.error ** 2).toFixed(2)}
                      </div>
                    </div>
                    <div className="mt-2 bg-white rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(Math.abs(r.error) * 10, 100)}%` }}
                        transition={{ duration: 0.5, delay: idx * 0.15 + 0.3 }}
                        className={Math.abs(r.error) < 5 ? 'bg-green-500 h-full' : 'bg-amber-500 h-full'}
                      />
                    </div>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="p-4 bg-indigo-50 rounded-lg border-2 border-indigo-400 text-center"
                >
                  <div className="text-sm font-semibold text-indigo-900 mb-1">
                    总残差平方和
                  </div>
                  <div className="font-mono text-2xl font-bold text-indigo-700">
                    Σ(残差²) = {totalSquaredError.toFixed(2)}
                  </div>
                  <div className="text-xs text-indigo-600 mt-1">
                    最小二乘法使这个值最小
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <button
            onClick={() => currentStep > 0 && setCurrentStep(prev => prev - 1)}
            disabled={currentStep === 0}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handlePlayPause}
            className="px-6 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-all"
          >
            {isPlaying ? '暂停' : currentStep >= steps.length - 1 ? '重播' : '播放'}
          </button>

          <button
            onClick={() => currentStep < steps.length - 1 && setCurrentStep(prev => prev + 1)}
            disabled={currentStep >= steps.length - 1}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold transition-all"
          >
            重置
          </button>
        </div>

        {currentStepData.residuals && (
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showResiduals}
              onChange={(e) => setShowResiduals(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm font-semibold">显示残差</span>
          </label>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h4 className="font-semibold text-purple-900 mb-2">🎯 核心思想</h4>
          <p className="text-sm text-slate-700">
            无法完美满足所有方程时，找最接近的解
          </p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h4 className="font-semibold text-blue-900 mb-2">📊 优化目标</h4>
          <p className="text-sm text-slate-700">
            最小化所有残差的平方和，不是绝对值和
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <h4 className="font-semibold text-green-900 mb-2">🚀 实际应用</h4>
          <p className="text-sm text-slate-700">
            线性回归、数据拟合、参数估计的基础
          </p>
        </div>
      </div>
    </div>
  );
}
