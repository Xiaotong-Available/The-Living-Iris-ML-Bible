'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const VectorMultiplicationDemo = () => {
  const [mode, setMode] = useState<'inner' | 'outer'>('inner');
  const [vectorA] = useState([1, 2, 3]);
  const [vectorB] = useState([4, 3, 2]);

  // 内积计算
  const innerProduct = vectorA.reduce((sum, val, i) => sum + val * vectorB[i], 0);

  // 外积计算
  const outerProduct = vectorA.map(a => vectorB.map(b => a * b));

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-4">
          向量乘法：内积 vs 外积
        </h3>
        
        {/* 模式切换 */}
        <div className="flex gap-3">
          <button
            onClick={() => setMode('inner')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              mode === 'inner'
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            内积（点积）
          </button>
          <button
            onClick={() => setMode('outer')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              mode === 'outer'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            外积（张量积）
          </button>
        </div>
      </div>

      {/* 内积模式 */}
      {mode === 'inner' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 bg-blue-50 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-900 mb-4">
              内积：aᵀ·b = 标量（对应元素相乘后求和）
            </h4>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              {/* 向量 a */}
              <div className="flex flex-col items-center">
                <div className="text-sm text-slate-600 mb-2">a</div>
                <div className="flex gap-2">
                  {vectorA.map((val, i) => (
                    <motion.div
                      key={i}
                      className="w-14 h-14 flex items-center justify-center bg-blue-200 text-blue-900 rounded-lg font-mono text-xl font-bold"
                      whileHover={{ scale: 1.1 }}
                    >
                      {val}
                    </motion.div>
                  ))}
                </div>
              </div>

              <span className="text-3xl font-bold text-slate-600">·</span>

              {/* 向量 b */}
              <div className="flex flex-col items-center">
                <div className="text-sm text-slate-600 mb-2">b</div>
                <div className="flex gap-2">
                  {vectorB.map((val, i) => (
                    <motion.div
                      key={i}
                      className="w-14 h-14 flex items-center justify-center bg-green-200 text-green-900 rounded-lg font-mono text-xl font-bold"
                      whileHover={{ scale: 1.1 }}
                    >
                      {val}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* 计算过程 */}
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-lg text-center space-y-2">
                <div className="text-slate-700">
                  = {vectorA.map((a, i) => (
                    <span key={i}>
                      <span className="text-blue-700">{a}</span>
                      <span>×</span>
                      <span className="text-green-700">{vectorB[i]}</span>
                      {i < vectorA.length - 1 && <span> + </span>}
                    </span>
                  ))}
                </div>
                <div className="text-slate-700">
                  = {vectorA.map((a, i) => `${a * vectorB[i]}`).join(' + ')}
                </div>
                <motion.div
                  className="text-3xl font-bold text-blue-600"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  = {innerProduct}
                </motion.div>
              </div>
            </div>

            <div className="text-sm text-blue-800 bg-blue-100 p-3 rounded">
              <strong>结果：</strong> 标量（一个数字）。内积用于计算相似度、投影等。
            </div>
          </div>
        </motion.div>
      )}

      {/* 外积模式 */}
      {mode === 'outer' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 bg-purple-50 rounded-lg">
            <h4 className="text-lg font-semibold text-purple-900 mb-4">
              外积：a⊗bᵀ = 矩阵（列向量×行向量）
            </h4>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              {/* 列向量 a */}
              <div className="flex flex-col items-center">
                <div className="text-sm text-slate-600 mb-2">a (列向量)</div>
                <div className="border-l-2 border-r-2 border-purple-400 px-2 py-1">
                  {vectorA.map((val, i) => (
                    <motion.div
                      key={i}
                      className="w-12 h-12 flex items-center justify-center bg-purple-200 text-purple-900 rounded font-mono text-lg font-bold"
                      whileHover={{ scale: 1.1 }}
                    >
                      {val}
                    </motion.div>
                  ))}
                </div>
              </div>

              <span className="text-3xl font-bold text-slate-600">⊗</span>

              {/* 行向量 b */}
              <div className="flex flex-col items-center">
                <div className="text-sm text-slate-600 mb-2">bᵀ (行向量)</div>
                <div className="border-t-2 border-b-2 border-pink-400 px-1 py-2 flex gap-2">
                  {vectorB.map((val, i) => (
                    <motion.div
                      key={i}
                      className="w-12 h-12 flex items-center justify-center bg-pink-200 text-pink-900 rounded font-mono text-lg font-bold"
                      whileHover={{ scale: 1.1 }}
                    >
                      {val}
                    </motion.div>
                  ))}
                </div>
              </div>

              <span className="text-3xl font-bold text-slate-600">=</span>

              {/* 结果矩阵 */}
              <div className="flex flex-col items-center">
                <div className="text-sm text-slate-600 mb-2">结果矩阵</div>
                <div className="border-l-2 border-r-2 border-slate-400 px-2 py-1">
                  {outerProduct.map((row, i) => (
                    <div key={i} className="flex gap-1">
                      {row.map((val, j) => (
                        <motion.div
                          key={j}
                          className="w-12 h-12 flex items-center justify-center bg-green-200 text-green-900 rounded font-mono text-sm font-bold"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: (i * row.length + j) * 0.1 }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {val}
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 计算说明 */}
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="text-sm space-y-2">
                {outerProduct.map((row, i) => (
                  <div key={i} className="font-mono text-center">
                    [{vectorA[i]}] × [{vectorB.join(', ')}] = [{row.join(', ')}]
                  </div>
                ))}
              </div>
            </div>

            <div className="text-sm text-purple-800 bg-purple-100 p-3 rounded">
              <strong>结果：</strong> 矩阵（m×n）。外积在矩阵分解、特征分解中很重要。
            </div>
          </div>
        </motion.div>
      )}

      {/* 对比说明 */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <h5 className="font-semibold text-blue-900 mb-2">内积特点</h5>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• 结果：标量</li>
            <li>• 公式：Σ(aᵢ × bᵢ)</li>
            <li>• 应用：相似度计算</li>
            <li>• 满足交换律</li>
          </ul>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg">
          <h5 className="font-semibold text-purple-900 mb-2">外积特点</h5>
          <ul className="text-sm text-purple-800 space-y-1">
            <li>• 结果：矩阵</li>
            <li>• 公式：aᵢ × bⱼ</li>
            <li>• 应用：矩阵分解</li>
            <li>• 不满足交换律</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VectorMultiplicationDemo;
