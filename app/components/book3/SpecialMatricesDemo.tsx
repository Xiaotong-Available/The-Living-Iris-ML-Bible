'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MatrixType = 'ones' | 'zeros' | 'identity' | 'diagonal' | 'symmetric' | 'null';

const SpecialMatricesDemo: React.FC = () => {
  const [matrixType, setMatrixType] = useState<MatrixType>('identity');
  const [size, setSize] = useState(4);

  const generateMatrix = (): number[][] => {
    const matrix: number[][] = [];
    
    switch (matrixType) {
      case 'ones':
        for (let i = 0; i < 1; i++) {
          matrix.push(Array(size).fill(1));
        }
        break;
      case 'zeros':
        for (let i = 0; i < 1; i++) {
          matrix.push(Array(size).fill(0));
        }
        break;
      case 'identity':
        for (let i = 0; i < size; i++) {
          const row: number[] = [];
          for (let j = 0; j < size; j++) {
            row.push(i === j ? 1 : 0);
          }
          matrix.push(row);
        }
        break;
      case 'diagonal':
        for (let i = 0; i < size; i++) {
          const row: number[] = [];
          for (let j = 0; j < size; j++) {
            row.push(i === j ? i + 1 : 0);
          }
          matrix.push(row);
        }
        break;
      case 'symmetric':
        for (let i = 0; i < size; i++) {
          const row: number[] = [];
          for (let j = 0; j < size; j++) {
            row.push(Math.min(i, j) + 1);
          }
          matrix.push(row);
        }
        break;
      case 'null':
        for (let i = 0; i < size; i++) {
          matrix.push(Array(size).fill(0));
        }
        break;
    }
    
    return matrix;
  };

  const matrix = generateMatrix();

  const matrixTypes = [
    { type: 'ones' as MatrixType, label: '全1向量', icon: '1️⃣', color: 'from-blue-500 to-cyan-500' },
    { type: 'zeros' as MatrixType, label: '零向量', icon: '0️⃣', color: 'from-slate-400 to-slate-500' },
    { type: 'identity' as MatrixType, label: '单位矩阵', icon: '🔲', color: 'from-green-500 to-emerald-500' },
    { type: 'diagonal' as MatrixType, label: '对角矩阵', icon: '↘️', color: 'from-purple-500 to-pink-500' },
    { type: 'symmetric' as MatrixType, label: '对称矩阵', icon: '🔄', color: 'from-orange-500 to-amber-500' },
    { type: 'null' as MatrixType, label: '零矩阵', icon: '⬛', color: 'from-slate-600 to-slate-700' }
  ];

  const currentInfo = matrixTypes.find(m => m.type === matrixType)!;

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 bg-gradient-to-br ${currentInfo.color} rounded-xl flex items-center justify-center text-white text-2xl`}>
            {currentInfo.icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">特殊矩阵类型</h3>
            <p className="text-slate-500">每种形状都有特殊性质和用途</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {matrixTypes.map((m) => (
          <button
            key={m.type}
            onClick={() => setMatrixType(m.type)}
            className={`p-3 rounded-xl transition-all ${
              matrixType === m.type
                ? `bg-gradient-to-r ${m.color} text-white shadow-lg scale-105`
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="text-2xl mb-1">{m.icon}</div>
            <div className="text-sm font-semibold">{m.label}</div>
          </button>
        ))}
      </div>

      {(matrixType === 'identity' || matrixType === 'diagonal' || matrixType === 'symmetric' || matrixType === 'null') && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-slate-700">矩阵大小</label>
            <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">{size}×{size}</span>
          </div>
          <input
            type="range"
            min="2"
            max="6"
            value={size}
            onChange={(e) => setSize(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">{currentInfo.label}</h4>
          
          <div className="flex items-center justify-center min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={matrixType + size}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex flex-col gap-1"
              >
                {matrix.map((row, i) => (
                  <div key={i} className="flex gap-1">
                    {row.map((val, j) => {
                      const isSpecial = 
                        (matrixType === 'identity' && i === j) ||
                        (matrixType === 'diagonal' && i === j) ||
                        (matrixType === 'ones') ||
                        (matrixType === 'symmetric' && i === j);
                      
                      return (
                        <motion.div
                          key={j}
                          className={`w-14 h-14 rounded flex items-center justify-center font-mono text-lg font-bold ${
                            val === 0
                              ? 'bg-slate-100 text-slate-400'
                              : isSpecial
                              ? `bg-gradient-to-br ${currentInfo.color} text-white`
                              : 'bg-slate-200 text-slate-700'
                          }`}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: (i * row.length + j) * 0.02 }}
                        >
                          {val}
                        </motion.div>
                      );
                    })}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {matrixType === 'ones' && (
              <motion.div
                key="ones"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200"
              >
                <h4 className="text-lg font-semibold text-blue-900 mb-3">全1向量（All-ones Vector）</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>所有元素都是1的列向量。</p>
                  <div className="bg-white p-3 rounded font-mono text-xs">
                    <strong>记号：</strong> <span className="text-blue-700">1</span> 或 <span className="text-blue-700">1<sub>n</sub></span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1 mt-3">
                    <div><strong>性质：</strong></div>
                    <div>• 长度为n的向量</div>
                    <div>• 常用于求和运算</div>
                    <div>• 1<sup>T</sup>x = Σx<sub>i</sub></div>
                  </div>
                </div>
              </motion.div>
            )}

            {matrixType === 'zeros' && (
              <motion.div
                key="zeros"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-gradient-to-r from-slate-50 to-slate-100 p-6 rounded-xl border-2 border-slate-300"
              >
                <h4 className="text-lg font-semibold text-slate-900 mb-3">零向量（Zero Vector）</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>所有元素都是0的向量。</p>
                  <div className="bg-white p-3 rounded font-mono text-xs">
                    <strong>记号：</strong> <span className="text-slate-700">0</span> 或 <span className="text-slate-700">0<sub>n</sub></span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1 mt-3">
                    <div><strong>性质：</strong></div>
                    <div>• 加法单位元：x + 0 = x</div>
                    <div>• ||0|| = 0</div>
                    <div>• 任意向量与0的内积为0</div>
                  </div>
                </div>
              </motion.div>
            )}

            {matrixType === 'identity' && (
              <motion.div
                key="identity"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200"
              >
                <h4 className="text-lg font-semibold text-green-900 mb-3">单位矩阵（Identity Matrix）</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>主对角线为1，其余元素为0的方阵。</p>
                  <div className="bg-white p-3 rounded font-mono text-xs">
                    <strong>记号：</strong> <span className="text-green-700">I</span> 或 <span className="text-green-700">I<sub>n</sub></span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1 mt-3">
                    <div><strong>性质：</strong></div>
                    <div>• n×n方阵</div>
                    <div>• 乘法单位元：IX = XI = X</div>
                    <div>• I<sup>T</sup> = I</div>
                    <div>• det(I) = 1</div>
                  </div>
                </div>
              </motion.div>
            )}

            {matrixType === 'diagonal' && (
              <motion.div
                key="diagonal"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200"
              >
                <h4 className="text-lg font-semibold text-purple-900 mb-3">对角矩阵（Diagonal Matrix）</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>只有主对角线有非零元素的方阵。</p>
                  <div className="bg-white p-3 rounded font-mono text-xs">
                    <strong>记号：</strong> <span className="text-purple-700">diag(d<sub>1</sub>, ..., d<sub>n</sub>)</span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1 mt-3">
                    <div><strong>性质：</strong></div>
                    <div>• n×n方阵</div>
                    <div>• 乘法简单：O(n)</div>
                    <div>• det(D) = Πd<sub>i</sub></div>
                    <div>• 特征值就是对角元素</div>
                  </div>
                </div>
              </motion.div>
            )}

            {matrixType === 'symmetric' && (
              <motion.div
                key="symmetric"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-2 border-orange-200"
              >
                <h4 className="text-lg font-semibold text-orange-900 mb-3">对称矩阵（Symmetric Matrix）</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>等于其转置的方阵。</p>
                  <div className="bg-white p-3 rounded font-mono text-xs">
                    <strong>定义：</strong> <span className="text-orange-700">X = X<sup>T</sup></span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1 mt-3">
                    <div><strong>性质：</strong></div>
                    <div>• x<sub>i,j</sub> = x<sub>j,i</sub></div>
                    <div>• 特征值都是实数</div>
                    <div>• 特征向量正交</div>
                    <div>• 可对角化</div>
                  </div>
                </div>
              </motion.div>
            )}

            {matrixType === 'null' && (
              <motion.div
                key="null"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-gradient-to-r from-slate-50 to-slate-100 p-6 rounded-xl border-2 border-slate-300"
              >
                <h4 className="text-lg font-semibold text-slate-900 mb-3">零矩阵（Null Matrix）</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>所有元素都是0的矩阵。</p>
                  <div className="bg-white p-3 rounded font-mono text-xs">
                    <strong>记号：</strong> <span className="text-slate-700">O</span> 或 <span className="text-slate-700">0<sub>m×n</sub></span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1 mt-3">
                    <div><strong>性质：</strong></div>
                    <div>• 加法单位元：X + O = X</div>
                    <div>• XO = OX = O</div>
                    <div>• rank(O) = 0</div>
                    <div>• det(O) = 0</div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <h5 className="text-sm font-semibold text-slate-800 mb-3">应用场景</h5>
            <div className="text-xs text-slate-600 space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-blue-600">●</span>
                <div><strong>单位矩阵：</strong>线性变换、恒等变换</div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600">●</span>
                <div><strong>对角矩阵：</strong>特征值分解、快速计算</div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-600">●</span>
                <div><strong>对称矩阵：</strong>协方差矩阵、二次型</div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-600">●</span>
                <div><strong>零矩阵/向量：</strong>初始化、边界条件</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <p className="text-sm text-blue-900">
          <strong>💡 记号提示：</strong>
          数学中大写字母通常表示矩阵（如<strong>I</strong>、<strong>O</strong>），
          小写粗体表示向量（如<strong>1</strong>、<strong>0</strong>）。
          矩阵形状会用下标标注（如I<sub>n</sub>表示n×n的单位矩阵）。
        </p>
      </div>
    </div>
  );
};

export default SpecialMatricesDemo;
