'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type Operation = 'add' | 'subtract' | 'scalar-mult';

const MatrixArithmeticDemo: React.FC = () => {
  const [operation, setOperation] = useState<Operation>('add');
  const [scalar, setScalar] = useState(2);

  const matrixA = [[1, 2, 3], [4, 5, 6]];
  const matrixB = [[1, 0, 0], [0, 1, 0]];
  const matrixC = [[2, 2, 3], [4, 6, 6]];
  const matrixD = [[0, 2, 3], [4, 4, 6]];

  const vectorA = [[1], [4], [5]];
  const vectorB = [[2], [7], [9]];
  const vectorC = [[3], [11], [14]];

  const getResult = () => {
    if (operation === 'add') return matrixC;
    if (operation === 'subtract') return matrixD;
    return matrixA.map(row => row.map(val => val * scalar));
  };

  const result = getResult();

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl font-bold">±</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">矩阵加减法</h3>
            <p className="text-slate-500">形状相同，对应位置，批量加减</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => setOperation('add')}
          className={`p-4 rounded-xl transition-all ${
            operation === 'add'
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg scale-105'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="text-3xl mb-1">➕</div>
          <div className="text-sm font-semibold">矩阵加法</div>
        </button>
        <button
          onClick={() => setOperation('subtract')}
          className={`p-4 rounded-xl transition-all ${
            operation === 'subtract'
              ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-lg scale-105'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="text-3xl mb-1">➖</div>
          <div className="text-sm font-semibold">矩阵减法</div>
        </button>
        <button
          onClick={() => setOperation('scalar-mult')}
          className={`p-4 rounded-xl transition-all ${
            operation === 'scalar-mult'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="text-3xl mb-1">✖️</div>
          <div className="text-sm font-semibold">标量乘法</div>
        </button>
      </div>

      {operation === 'scalar-mult' && (
        <div className="mb-6 bg-purple-50 p-4 rounded-xl">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-purple-900">标量值</label>
            <span className="text-sm font-mono bg-white px-3 py-1 rounded">{scalar}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="5"
            step="1"
            value={scalar}
            onChange={(e) => setScalar(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      )}

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl mb-6">
        {operation === 'add' && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-blue-900">矩阵加法规则</h4>
            <p className="text-sm text-slate-700">
              两个<strong>形状相同</strong>的矩阵可以相加，对应位置的元素相加。
            </p>
            <div className="bg-white p-3 rounded font-mono text-sm text-center">
              (A + B)<sub>i,j</sub> = A<sub>i,j</sub> + B<sub>i,j</sub>
            </div>
          </div>
        )}
        {operation === 'subtract' && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-orange-900">矩阵减法规则</h4>
            <p className="text-sm text-slate-700">
              两个<strong>形状相同</strong>的矩阵可以相减，对应位置的元素相减。
            </p>
            <div className="bg-white p-3 rounded font-mono text-sm text-center">
              (A - B)<sub>i,j</sub> = A<sub>i,j</sub> - B<sub>i,j</sub>
            </div>
          </div>
        )}
        {operation === 'scalar-mult' && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-purple-900">标量乘法规则</h4>
            <p className="text-sm text-slate-700">
              矩阵的每个元素都乘以同一个标量（数字）。
            </p>
            <div className="bg-white p-3 rounded font-mono text-sm text-center">
              (kA)<sub>i,j</sub> = k · A<sub>i,j</sub>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
        <h4 className="text-lg font-semibold text-slate-800 mb-6 text-center">
          {operation === 'add' ? '矩阵加法演示' : operation === 'subtract' ? '矩阵减法演示' : '标量乘法演示'}
        </h4>
        
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {/* Matrix A */}
          <div className="flex flex-col items-center">
            {operation !== 'scalar-mult' && (
              <div className="text-sm font-semibold text-slate-600 mb-2">矩阵 A</div>
            )}
            <div className="flex flex-col gap-1">
              {matrixA.map((row, i) => (
                <div key={i} className="flex gap-1">
                  {row.map((val, j) => (
                    <motion.div
                      key={j}
                      className="w-14 h-14 bg-blue-500 text-white rounded flex items-center justify-center font-mono text-lg font-bold"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: (i * row.length + j) * 0.05 }}
                    >
                      {val}
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Operator */}
          <motion.div
            className="text-4xl font-bold text-slate-700"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            {operation === 'add' ? '+' : operation === 'subtract' ? '−' : `× ${scalar}`}
          </motion.div>

          {/* Matrix B (only for add/subtract) */}
          {operation !== 'scalar-mult' && (
            <>
              <div className="flex flex-col items-center">
                <div className="text-sm font-semibold text-slate-600 mb-2">矩阵 B</div>
                <div className="flex flex-col gap-1">
                  {matrixB.map((row, i) => (
                    <div key={i} className="flex gap-1">
                      {row.map((val, j) => (
                        <motion.div
                          key={j}
                          className="w-14 h-14 bg-green-500 text-white rounded flex items-center justify-center font-mono text-lg font-bold"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.4 + (i * row.length + j) * 0.05 }}
                        >
                          {val}
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                className="text-4xl font-bold text-slate-700"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7 }}
              >
                =
              </motion.div>
            </>
          )}

          {operation === 'scalar-mult' && (
            <motion.div
              className="text-4xl font-bold text-slate-700"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              =
            </motion.div>
          )}

          {/* Result */}
          <div className="flex flex-col items-center">
            <div className="text-sm font-semibold text-slate-600 mb-2">结果</div>
            <div className="flex flex-col gap-1">
              {result.map((row, i) => (
                <div key={i} className="flex gap-1">
                  {row.map((val, j) => (
                    <motion.div
                      key={j}
                      className={`w-14 h-14 text-white rounded flex items-center justify-center font-mono text-lg font-bold ${
                        operation === 'add'
                          ? 'bg-gradient-to-br from-blue-500 to-green-500'
                          : operation === 'subtract'
                          ? 'bg-gradient-to-br from-orange-500 to-red-500'
                          : 'bg-gradient-to-br from-purple-500 to-pink-500'
                      }`}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.8 + (i * row.length + j) * 0.05 }}
                    >
                      {val}
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
        <h4 className="text-lg font-semibold text-slate-800 mb-4">向量运算示例</h4>
        
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <div className="flex flex-col items-center">
            <div className="text-sm font-semibold text-slate-600 mb-2">a</div>
            <div className="flex flex-col gap-1">
              {vectorA.map((row, i) => (
                <motion.div
                  key={i}
                  className="w-12 h-12 bg-blue-400 text-white rounded flex items-center justify-center font-mono text-base font-bold"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {row[0]}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-3xl font-bold text-slate-700">+</div>

          <div className="flex flex-col items-center">
            <div className="text-sm font-semibold text-slate-600 mb-2">b</div>
            <div className="flex flex-col gap-1">
              {vectorB.map((row, i) => (
                <motion.div
                  key={i}
                  className="w-12 h-12 bg-green-400 text-white rounded flex items-center justify-center font-mono text-base font-bold"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  {row[0]}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-3xl font-bold text-slate-700">=</div>

          <div className="flex flex-col items-center">
            <div className="text-sm font-semibold text-slate-600 mb-2">c</div>
            <div className="flex flex-col gap-1">
              {vectorC.map((row, i) => (
                <motion.div
                  key={i}
                  className="w-12 h-12 bg-gradient-to-br from-blue-400 to-green-400 text-white rounded flex items-center justify-center font-mono text-base font-bold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {row[0]}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 text-center text-sm text-slate-600">
          列向量的对应元素相加
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h5 className="text-sm font-semibold text-blue-900 mb-2">⚠️ 要求</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 形状必须完全相同</div>
            <div>• 行数和列数都要匹配</div>
            <div>• 否则无法进行加减</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">📐 性质</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 交换律：A + B = B + A</div>
            <div>• 结合律：(A+B)+C = A+(B+C)</div>
            <div>• 分配律：k(A+B) = kA + kB</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">💡 应用</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 数据预处理（归一化）</div>
            <div>• 梯度下降（参数更新）</div>
            <div>• 线性组合</div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <p className="text-sm text-blue-900">
          <strong>💡 批量处理：</strong>
          矩阵加减法的优势在于<strong className="text-blue-700">批量处理</strong>。
          一次运算可以处理所有对应位置的元素，这在机器学习中非常高效。
          使用NumPy等库时，这些运算都是<strong className="text-green-700">向量化</strong>的，
          比循环快得多。<strong className="text-purple-700">形状相同</strong>是前提条件。
        </p>
      </div>
    </div>
  );
};

export default MatrixArithmeticDemo;
