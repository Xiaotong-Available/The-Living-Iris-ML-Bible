'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type SolutionMethod = 'inverse' | 'gaussian' | 'lu';

interface MatrixStep {
  matrix: number[][];
  vector: number[];
  operation: string;
  highlight?: { row: number; col: number };
}

export default function LinearSystemSolver() {
  const [method, setMethod] = useState<SolutionMethod>('gaussian');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [steps, setSteps] = useState<MatrixStep[]>([]);
  
  const A = [[1, 1], [2, 4]];
  const b = [35, 94];
  const solution = [23, 12];

  useEffect(() => {
    generateSteps();
  }, [method]);

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1500 / speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= steps.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed, steps.length]);

  const generateSteps = () => {
    const newSteps: MatrixStep[] = [];

    if (method === 'gaussian') {
      newSteps.push({
        matrix: [[1, 1], [2, 4]],
        vector: [35, 94],
        operation: '初始增广矩阵 [A|b]'
      });

      newSteps.push({
        matrix: [[1, 1], [2, 4]],
        vector: [35, 94],
        operation: 'R₂ = R₂ - 2×R₁ (消元)',
        highlight: { row: 1, col: 0 }
      });

      newSteps.push({
        matrix: [[1, 1], [0, 2]],
        vector: [35, 24],
        operation: '消元后：第二行第一列归零'
      });

      newSteps.push({
        matrix: [[1, 1], [0, 2]],
        vector: [35, 24],
        operation: 'R₂ = R₂ / 2 (归一化)',
        highlight: { row: 1, col: 1 }
      });

      newSteps.push({
        matrix: [[1, 1], [0, 1]],
        vector: [35, 12],
        operation: '归一化后：x₂ = 12'
      });

      newSteps.push({
        matrix: [[1, 1], [0, 1]],
        vector: [35, 12],
        operation: 'R₁ = R₁ - R₂ (回代)',
        highlight: { row: 0, col: 1 }
      });

      newSteps.push({
        matrix: [[1, 0], [0, 1]],
        vector: [23, 12],
        operation: '✓ 解得：x₁ = 23, x₂ = 12'
      });
    } else if (method === 'inverse') {
      newSteps.push({
        matrix: [[1, 1], [2, 4]],
        vector: [35, 94],
        operation: '原矩阵 A 和向量 b'
      });

      newSteps.push({
        matrix: [[1, 1], [2, 4]],
        vector: [35, 94],
        operation: '计算行列式: det(A) = 1×4 - 1×2 = 2'
      });

      newSteps.push({
        matrix: [[4, -1], [-2, 1]],
        vector: [35, 94],
        operation: '伴随矩阵: adj(A) = [[4, -1], [-2, 1]]'
      });

      newSteps.push({
        matrix: [[2, -0.5], [-1, 0.5]],
        vector: [35, 94],
        operation: 'A⁻¹ = adj(A) / det(A)'
      });

      newSteps.push({
        matrix: [[2, -0.5], [-1, 0.5]],
        vector: [35, 94],
        operation: 'x = A⁻¹ × b'
      });

      newSteps.push({
        matrix: [[1, 0], [0, 1]],
        vector: [23, 12],
        operation: '✓ 解得：x = [23, 12]ᵀ'
      });
    } else if (method === 'lu') {
      newSteps.push({
        matrix: [[1, 1], [2, 4]],
        vector: [35, 94],
        operation: 'LU分解: A = L × U'
      });

      newSteps.push({
        matrix: [[1, 0], [2, 1]],
        vector: [35, 94],
        operation: '下三角矩阵 L'
      });

      newSteps.push({
        matrix: [[1, 1], [0, 2]],
        vector: [35, 94],
        operation: '上三角矩阵 U'
      });

      newSteps.push({
        matrix: [[1, 0], [2, 1]],
        vector: [35, 24],
        operation: '前代：L × y = b，求y'
      });

      newSteps.push({
        matrix: [[1, 1], [0, 2]],
        vector: [35, 24],
        operation: '回代：U × x = y，求x'
      });

      newSteps.push({
        matrix: [[1, 0], [0, 1]],
        vector: [23, 12],
        operation: '✓ 解得：x = [23, 12]ᵀ'
      });
    }

    setSteps(newSteps);
    setCurrentStep(0);
  };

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

  const handleStepForward = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleStepBackward = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const currentStepData = steps[currentStep] || steps[0];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">线性方程组求解器</h3>
        <p className="text-sm text-slate-600">
          观察不同方法求解 Ax = b 的步进过程
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setMethod('gaussian')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            method === 'gaussian'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          高斯消元法
        </button>
        <button
          onClick={() => setMethod('inverse')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            method === 'inverse'
              ? 'bg-green-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          矩阵求逆法
        </button>
        <button
          onClick={() => setMethod('lu')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            method === 'lu'
              ? 'bg-purple-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          LU分解法
        </button>
      </div>

      <div className="mb-6 bg-slate-50 p-6 rounded-lg">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-4">
              <div className="text-sm font-semibold text-slate-700 mb-3">
                步骤 {currentStep + 1} / {steps.length}: {currentStepData.operation}
              </div>
            </div>

            <div className="flex items-center justify-center gap-8">
              <div className="flex flex-col items-center">
                <div className="text-xs text-slate-500 mb-2">矩阵 A</div>
                <div className="bg-white p-4 rounded-lg border-2 border-blue-200">
                  {currentStepData.matrix.map((row, i) => (
                    <div key={i} className="flex gap-2 mb-1 last:mb-0">
                      {row.map((val, j) => (
                        <motion.div
                          key={`${i}-${j}`}
                          className={`w-16 h-16 flex items-center justify-center font-mono text-lg font-bold rounded ${
                            currentStepData.highlight?.row === i && currentStepData.highlight?.col === j
                              ? 'bg-yellow-200 text-yellow-900 ring-2 ring-yellow-400'
                              : currentStepData.highlight?.row === i
                              ? 'bg-blue-100 text-blue-900'
                              : 'bg-slate-50 text-slate-700'
                          }`}
                          animate={
                            currentStepData.highlight?.row === i && currentStepData.highlight?.col === j
                              ? { scale: [1, 1.1, 1] }
                              : {}
                          }
                          transition={{ duration: 0.5 }}
                        >
                          {val.toFixed(val % 1 === 0 ? 0 : 1)}
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-3xl font-bold text-slate-400">×</div>

              <div className="flex flex-col items-center">
                <div className="text-xs text-slate-500 mb-2">向量 x</div>
                <div className="bg-white p-4 rounded-lg border-2 border-green-200">
                  <div className="flex flex-col gap-2">
                    <div className="w-16 h-16 flex items-center justify-center font-mono text-lg font-bold rounded bg-slate-50 text-slate-700">
                      x₁
                    </div>
                    <div className="w-16 h-16 flex items-center justify-center font-mono text-lg font-bold rounded bg-slate-50 text-slate-700">
                      x₂
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-3xl font-bold text-slate-400">=</div>

              <div className="flex flex-col items-center">
                <div className="text-xs text-slate-500 mb-2">向量 b</div>
                <div className="bg-white p-4 rounded-lg border-2 border-rose-200">
                  {currentStepData.vector.map((val, i) => (
                    <motion.div
                      key={i}
                      className={`w-16 h-16 flex items-center justify-center font-mono text-lg font-bold rounded mb-2 last:mb-0 ${
                        currentStepData.highlight?.row === i
                          ? 'bg-rose-100 text-rose-900'
                          : 'bg-slate-50 text-slate-700'
                      }`}
                    >
                      {val.toFixed(val % 1 === 0 ? 0 : 1)}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {currentStep === steps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-4 bg-green-50 border-2 border-green-300 rounded-lg text-center"
              >
                <div className="text-lg font-bold text-green-900 mb-2">
                  ✓ 求解完成！
                </div>
                <div className="text-sm text-green-800">
                  鸡有 <span className="font-bold text-blue-700">{solution[0]}</span> 只，
                  兔有 <span className="font-bold text-red-700">{solution[1]}</span> 只
                </div>
                <div className="text-xs text-green-700 mt-2">
                  验证：{solution[0]} + {solution[1]} = {solution[0] + solution[1]} ✓ | 
                  2×{solution[0]} + 4×{solution[1]} = {2 * solution[0] + 4 * solution[1]} ✓
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={handleStepBackward}
            disabled={currentStep === 0}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            title="上一步"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handlePlayPause}
            className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all"
          >
            {isPlaying ? '暂停' : currentStep >= steps.length - 1 ? '重播' : '播放'}
          </button>

          <button
            onClick={handleStepForward}
            disabled={currentStep >= steps.length - 1}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            title="下一步"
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

        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">速度:</span>
          <button
            onClick={() => setSpeed(0.5)}
            className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
              speed === 0.5 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            0.5x
          </button>
          <button
            onClick={() => setSpeed(1)}
            className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
              speed === 1 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            1x
          </button>
          <button
            onClick={() => setSpeed(2)}
            className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
              speed === 2 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2x
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h4 className="font-semibold text-blue-900 mb-2">🔍 观察要点</h4>
          <p className="text-sm text-slate-700">
            注意消元和回代的操作对矩阵结构的影响
          </p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h4 className="font-semibold text-purple-900 mb-2">⚡ 效率对比</h4>
          <p className="text-sm text-slate-700">
            高斯消元最常用，矩阵求逆适合理论推导
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <h4 className="font-semibold text-green-900 mb-2">💡 核心洞察</h4>
          <p className="text-sm text-slate-700">
            所有方法本质都是将矩阵化为单位矩阵
          </p>
        </div>
      </div>
    </div>
  );
}
