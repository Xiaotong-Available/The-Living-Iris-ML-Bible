'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MatrixMultiplicationPerspective2 = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // 定义矩阵 A (3×2) 和 B (2×4)
  const matrixA = [
    [1, 2],
    [3, 4],
    [5, 6]
  ];
  
  const matrixB = [
    [1, 2, 3, 4],
    [5, 6, 7, 8]
  ];

  const p = 2; // A的列数 = B的行数

  // 计算 C_k = A[:,k] @ B[k,:]
  const calculateCk = (k: number) => {
    const colA = matrixA.map(row => row[k]);
    const rowB = matrixB[k];
    const result: number[][] = [];
    
    for (let i = 0; i < colA.length; i++) {
      result[i] = [];
      for (let j = 0; j < rowB.length; j++) {
        result[i][j] = colA[i] * rowB[j];
      }
    }
    return result;
  };

  const C1 = calculateCk(0);
  const C2 = calculateCk(1);

  // 计算最终结果 C = C1 + C2
  const matrixC = C1.map((row, i) => row.map((val, j) => val + C2[i][j]));

  const totalSteps = 3; // 显示C1, C2, C1+C2

  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 2000 / speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const renderMatrix = (matrix: number[][], label: string, highlight: boolean = false) => (
    <div className="flex flex-col items-center">
      <div className="text-sm font-semibold text-slate-600 mb-2">{label}</div>
      <div className="border-l-2 border-r-2 border-slate-400 px-2 py-1">
        {matrix.map((row, i) => (
          <div key={i} className="flex gap-1">
            {row.map((val, j) => (
              <motion.div
                key={j}
                className={`w-10 h-10 flex items-center justify-center rounded font-mono text-sm
                  ${highlight ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-700'}
                `}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ 
                  scale: highlight ? 1.05 : 1,
                  opacity: 1,
                  backgroundColor: highlight ? '#22c55e' : '#f1f5f9'
                }}
                transition={{ duration: 0.3 }}
              >
                {val}
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const renderVector = (vector: number[], isColumn: boolean, color: string) => {
    if (isColumn) {
      return (
        <div className="border-l-2 border-r-2 border-slate-400 px-1 py-1">
          {vector.map((val, i) => (
            <div key={i} className={`w-8 h-8 flex items-center justify-center rounded font-mono text-sm ${color}`}>
              {val}
            </div>
          ))}
        </div>
      );
    } else {
      return (
        <div className="border-t-2 border-b-2 border-slate-400 px-1 py-1 flex gap-1">
          {vector.map((val, i) => (
            <div key={i} className={`w-8 h-8 flex items-center justify-center rounded font-mono text-sm ${color}`}>
              {val}
            </div>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          矩阵乘法第二视角：列向量×行向量的和
        </h3>
        <p className="text-slate-600">
          C = A[:,1]⊗B[1,:] + A[:,2]⊗B[2,:] + ... + A[:,p]⊗B[p,:]
        </p>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
        >
          {isPlaying ? '暂停' : currentStep >= totalSteps ? '完成' : '播放'}
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
        >
          重置
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">速度:</span>
          <button
            onClick={() => setSpeed(0.5)}
            className={`px-3 py-1 rounded ${speed === 0.5 ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            0.5x
          </button>
          <button
            onClick={() => setSpeed(1)}
            className={`px-3 py-1 rounded ${speed === 1 ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            1x
          </button>
          <button
            onClick={() => setSpeed(2)}
            className={`px-3 py-1 rounded ${speed === 2 ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            2x
          </button>
        </div>
        <div className="ml-auto text-sm text-slate-600">
          步骤: {currentStep} / {totalSteps}
        </div>
      </div>

      {/* 分解展示 */}
      <div className="space-y-8">
        {/* C1 = A[:,0] ⊗ B[0,:] */}
        <AnimatePresence>
          {currentStep >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-cyan-50 rounded-lg"
            >
              <div className="text-sm font-semibold text-cyan-800 mb-3">
                步骤1: C₁ = A[:,1] ⊗ B[1,:]
              </div>
              <div className="flex items-center justify-center gap-4">
                {renderVector(matrixA.map(row => row[0]), true, 'bg-cyan-200 text-cyan-900')}
                <span className="text-2xl">⊗</span>
                {renderVector(matrixB[0], false, 'bg-blue-200 text-blue-900')}
                <span className="text-2xl">=</span>
                {renderMatrix(C1, 'C₁', currentStep === 1)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* C2 = A[:,1] ⊗ B[1,:] */}
        <AnimatePresence>
          {currentStep >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-purple-50 rounded-lg"
            >
              <div className="text-sm font-semibold text-purple-800 mb-3">
                步骤2: C₂ = A[:,2] ⊗ B[2,:]
              </div>
              <div className="flex items-center justify-center gap-4">
                {renderVector(matrixA.map(row => row[1]), true, 'bg-purple-200 text-purple-900')}
                <span className="text-2xl">⊗</span>
                {renderVector(matrixB[1], false, 'bg-pink-200 text-pink-900')}
                <span className="text-2xl">=</span>
                {renderMatrix(C2, 'C₂', currentStep === 2)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* C = C1 + C2 */}
        <AnimatePresence>
          {currentStep >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-green-50 rounded-lg border-2 border-green-300"
            >
              <div className="text-sm font-semibold text-green-800 mb-3">
                步骤3: C = C₁ + C₂
              </div>
              <div className="flex items-center justify-center gap-4">
                {renderMatrix(C1, 'C₁')}
                <span className="text-2xl font-bold">+</span>
                {renderMatrix(C2, 'C₂')}
                <span className="text-2xl font-bold">=</span>
                {renderMatrix(matrixC, 'C', true)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-purple-50 rounded-lg text-sm text-purple-900">
        <strong>💡 第二视角：</strong>
        矩阵乘法可以分解为p个"列向量×行向量"的外积之和。每个外积产生一个m×n的矩阵C_k，
        最终结果C是所有C_k的和。这个视角揭示了矩阵乘法的线性组合本质。
      </div>
    </div>
  );
};

export default MatrixMultiplicationPerspective2;
