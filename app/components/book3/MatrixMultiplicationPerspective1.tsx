'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MatrixMultiplicationPerspective1 = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [highlightRow, setHighlightRow] = useState<number | null>(null);
  const [highlightCol, setHighlightCol] = useState<number | null>(null);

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

  // 计算结果矩阵 C (3×4)
  const calculateC = () => {
    const result: number[][] = [];
    for (let i = 0; i < matrixA.length; i++) {
      result[i] = [];
      for (let j = 0; j < matrixB[0].length; j++) {
        result[i][j] = matrixA[i].reduce((sum, val, k) => sum + val * matrixB[k][j], 0);
      }
    }
    return result;
  };

  const matrixC = calculateC();
  const totalSteps = matrixA.length * matrixB[0].length;

  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1500 / speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed, totalSteps]);

  useEffect(() => {
    if (currentStep < totalSteps) {
      const row = Math.floor(currentStep / matrixB[0].length);
      const col = currentStep % matrixB[0].length;
      setHighlightRow(row);
      setHighlightCol(col);
    } else {
      setHighlightRow(null);
      setHighlightCol(null);
    }
  }, [currentStep, totalSteps]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setHighlightRow(null);
    setHighlightCol(null);
  };

  const getCurrentCalculation = () => {
    if (currentStep >= totalSteps || highlightRow === null || highlightCol === null) return null;
    
    const row = matrixA[highlightRow];
    const col = matrixB.map(r => r[highlightCol]);
    const result = matrixC[highlightRow][highlightCol];
    
    return { row, col, result, rowIdx: highlightRow, colIdx: highlightCol };
  };

  const calc = getCurrentCalculation();

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          矩阵乘法第一视角：行列内积
        </h3>
        <p className="text-slate-600">
          C<sub>i,j</sub> = A的第i行 · B的第j列
        </p>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-semibold transition-colors"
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
            className={`px-3 py-1 rounded ${speed === 0.5 ? 'bg-cyan-600 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            0.5x
          </button>
          <button
            onClick={() => setSpeed(1)}
            className={`px-3 py-1 rounded ${speed === 1 ? 'bg-cyan-600 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            1x
          </button>
          <button
            onClick={() => setSpeed(2)}
            className={`px-3 py-1 rounded ${speed === 2 ? 'bg-cyan-600 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            2x
          </button>
        </div>
        <div className="ml-auto text-sm text-slate-600">
          步骤: {Math.min(currentStep + 1, totalSteps)} / {totalSteps}
        </div>
      </div>

      {/* 矩阵可视化 */}
      <div className="flex items-center justify-center gap-6 mb-6">
        {/* 矩阵 A */}
        <div className="flex flex-col items-center">
          <div className="text-sm font-semibold text-slate-600 mb-2">A (3×2)</div>
          <div className="border-l-2 border-r-2 border-slate-400 px-2 py-1">
            {matrixA.map((row, i) => (
              <div key={i} className="flex gap-2">
                {row.map((val, j) => (
                  <motion.div
                    key={j}
                    className={`w-12 h-12 flex items-center justify-center rounded font-mono text-lg
                      ${highlightRow === i ? 'bg-cyan-500 text-white scale-110' : 'bg-slate-100 text-slate-700'}
                    `}
                    animate={{
                      scale: highlightRow === i ? 1.1 : 1,
                      backgroundColor: highlightRow === i ? '#06b6d4' : '#f1f5f9'
                    }}
                  >
                    {val}
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* @ 符号 */}
        <div className="text-3xl font-bold text-slate-600">@</div>

        {/* 矩阵 B */}
        <div className="flex flex-col items-center">
          <div className="text-sm font-semibold text-slate-600 mb-2">B (2×4)</div>
          <div className="border-l-2 border-r-2 border-slate-400 px-2 py-1">
            {matrixB.map((row, i) => (
              <div key={i} className="flex gap-2">
                {row.map((val, j) => (
                  <motion.div
                    key={j}
                    className={`w-12 h-12 flex items-center justify-center rounded font-mono text-lg
                      ${highlightCol === j ? 'bg-blue-500 text-white scale-110' : 'bg-slate-100 text-slate-700'}
                    `}
                    animate={{
                      scale: highlightCol === j ? 1.1 : 1,
                      backgroundColor: highlightCol === j ? '#3b82f6' : '#f1f5f9'
                    }}
                  >
                    {val}
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* = 符号 */}
        <div className="text-3xl font-bold text-slate-600">=</div>

        {/* 矩阵 C */}
        <div className="flex flex-col items-center">
          <div className="text-sm font-semibold text-slate-600 mb-2">C (3×4)</div>
          <div className="border-l-2 border-r-2 border-slate-400 px-2 py-1">
            {matrixC.map((row, i) => (
              <div key={i} className="flex gap-2">
                {row.map((val, j) => {
                  const stepIdx = i * matrixB[0].length + j;
                  const isComputed = stepIdx < currentStep;
                  const isCurrent = stepIdx === currentStep;
                  
                  return (
                    <motion.div
                      key={j}
                      className={`w-12 h-12 flex items-center justify-center rounded font-mono text-lg
                        ${isCurrent ? 'bg-green-500 text-white scale-110 shadow-lg' : 
                          isComputed ? 'bg-green-100 text-green-800' : 'bg-slate-50 text-slate-400'}
                      `}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{
                        opacity: isComputed || isCurrent ? 1 : 0.3,
                        scale: isCurrent ? 1.1 : 1
                      }}
                    >
                      {isComputed || isCurrent ? val : '?'}
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 计算过程展示 */}
      <AnimatePresence>
        {calc && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border-2 border-cyan-300"
          >
            <div className="text-center">
              <div className="text-sm text-slate-600 mb-2">
                计算 C[{calc.rowIdx + 1},{calc.colIdx + 1}]
              </div>
              <div className="font-mono text-lg mb-3">
                <span className="text-cyan-700">[{calc.row.join(', ')}]</span>
                <span className="mx-2">·</span>
                <span className="text-blue-700">[{calc.col.join(', ')}]</span>
              </div>
              <div className="font-mono text-xl mb-2">
                = {calc.row.map((v, i) => `${v}×${calc.col[i]}`).join(' + ')}
              </div>
              <div className="font-mono text-2xl font-bold text-green-700">
                = {calc.result}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 第一视角：</strong>
        结果矩阵C的每个元素C[i,j]，是由A的第i行向量与B的第j列向量的内积得到。
        动画展示了逐个计算每个元素的过程。
      </div>
    </div>
  );
};

export default MatrixMultiplicationPerspective1;
