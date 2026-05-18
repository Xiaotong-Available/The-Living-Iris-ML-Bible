'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ConditionalProbabilityRegression() {
  const [showDerivation, setShowDerivation] = useState(false);
  const [highlightBlock, setHighlightBlock] = useState<'mu' | 'Sigma' | 'none'>('none');

  // 矩阵尺寸
  const yDim = 1;
  const xDim = 12;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-purple-900 mb-2">条件概率视角看多元线性回归</h3>
        <p className="text-purple-700">
          通过协方差矩阵分块和条件期望公式，理解回归系数的概率意义
        </p>
      </div>

      {/* 多元正态分布假设 */}
      <div className="bg-white rounded-xl p-6 border-2 border-purple-200 mb-6">
        <h4 className="text-lg font-bold text-purple-900 mb-4">图26. 多元正态分布假设（公式54-55）</h4>
        
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200 mb-4">
          <div className="text-center font-mono text-lg mb-2">
            [χ y]<sup>T</sup> ~ N([μ<sub>χ</sub> μ<sub>y</sub>]<sup>T</sup>, [Σ<sub>χχ</sub> Σ<sub>χy</sub>; Σ<sub>yχ</sub> Σ<sub>yy</sub>])
          </div>
          <div className="text-sm text-purple-800 text-center">
            其中 χ = [X₁, X₂, ..., X<sub>D</sub>]<sup>T</sup>, y = [Y₁, Y₂, ..., Y<sub>M</sub>]<sup>T</sup>
          </div>
        </div>

        {/* 矩阵分块可视化 */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* 均值向量分块 */}
          <div>
            <h5 className="font-semibold text-purple-900 mb-3">均值向量分块</h5>
            <div className="flex items-center justify-center gap-4">
              <div className="border-2 border-purple-300 rounded-lg overflow-hidden">
                <div 
                  className={`w-16 h-32 flex items-center justify-center font-bold transition-colors ${
                    highlightBlock === 'mu' ? 'bg-blue-200 border-4 border-blue-500' : 'bg-blue-100'
                  }`}
                  onMouseEnter={() => setHighlightBlock('mu')}
                  onMouseLeave={() => setHighlightBlock('none')}
                >
                  <div className="text-center text-xs">
                    <div className="text-blue-900 font-bold">μ<sub>χ</sub></div>
                    <div className="text-blue-700 mt-1">(D×1)</div>
                  </div>
                </div>
                <div 
                  className={`w-16 h-16 flex items-center justify-center font-bold transition-colors ${
                    highlightBlock === 'mu' ? 'bg-green-200 border-4 border-green-500' : 'bg-green-100'
                  }`}
                  onMouseEnter={() => setHighlightBlock('mu')}
                  onMouseLeave={() => setHighlightBlock('none')}
                >
                  <div className="text-center text-xs">
                    <div className="text-green-900 font-bold">μ<sub>y</sub></div>
                    <div className="text-green-700 mt-1">(M×1)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 协方差矩阵分块 */}
          <div>
            <h5 className="font-semibold text-purple-900 mb-3">协方差矩阵分块</h5>
            <div className="flex items-center justify-center">
              <div className="border-2 border-purple-300 rounded-lg overflow-hidden grid grid-cols-2 gap-0">
                <div 
                  className={`w-32 h-32 flex items-center justify-center font-bold transition-colors ${
                    highlightBlock === 'Sigma' ? 'bg-blue-200 border-4 border-blue-500' : 'bg-blue-100'
                  }`}
                  onMouseEnter={() => setHighlightBlock('Sigma')}
                  onMouseLeave={() => setHighlightBlock('none')}
                >
                  <div className="text-center text-xs">
                    <div className="text-blue-900 font-bold">Σ<sub>χχ</sub></div>
                    <div className="text-blue-700 mt-1">(D×D)</div>
                  </div>
                </div>
                <div 
                  className={`w-32 h-32 flex items-center justify-center font-bold transition-colors ${
                    highlightBlock === 'Sigma' ? 'bg-yellow-200 border-4 border-yellow-500' : 'bg-yellow-100'
                  }`}
                  onMouseEnter={() => setHighlightBlock('Sigma')}
                  onMouseLeave={() => setHighlightBlock('none')}
                >
                  <div className="text-center text-xs">
                    <div className="text-yellow-900 font-bold">Σ<sub>χy</sub></div>
                    <div className="text-yellow-700 mt-1">(D×M)</div>
                  </div>
                </div>
                <div 
                  className={`w-32 h-32 flex items-center justify-center font-bold transition-colors ${
                    highlightBlock === 'Sigma' ? 'bg-yellow-200 border-4 border-yellow-500' : 'bg-yellow-100'
                  }`}
                  onMouseEnter={() => setHighlightBlock('Sigma')}
                  onMouseLeave={() => setHighlightBlock('none')}
                >
                  <div className="text-center text-xs">
                    <div className="text-yellow-900 font-bold">Σ<sub>yχ</sub></div>
                    <div className="text-yellow-700 mt-1">(M×D)</div>
                  </div>
                </div>
                <div 
                  className={`w-32 h-32 flex items-center justify-center font-bold transition-colors ${
                    highlightBlock === 'Sigma' ? 'bg-green-200 border-4 border-green-500' : 'bg-green-100'
                  }`}
                  onMouseEnter={() => setHighlightBlock('Sigma')}
                  onMouseLeave={() => setHighlightBlock('none')}
                >
                  <div className="text-center text-xs">
                    <div className="text-green-900 font-bold">Σ<sub>yy</sub></div>
                    <div className="text-green-700 mt-1">(M×M)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 条件期望公式 */}
      <div className="bg-white rounded-xl p-6 border-2 border-purple-200 mb-6">
        <h4 className="text-lg font-bold text-purple-900 mb-4">图27. 条件期望公式（公式56）</h4>
        
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-300 mb-4">
          <div className="text-center font-mono text-xl mb-4">
            E[y | χ = x] = μ<sub>y|χ=x</sub> = μ<sub>y</sub> + Σ<sub>yχ</sub> Σ<sub>χχ</sub><sup>-1</sup> (x - μ<sub>χ</sub>)
          </div>
        </div>

        {/* 矩阵运算可视化 */}
        <div className="bg-slate-50 rounded-lg p-6 border border-purple-200">
          <h5 className="font-semibold text-purple-900 mb-4">矩阵运算分解：</h5>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <div className="bg-green-100 rounded px-3 py-2 border border-green-300">
              <div className="text-xs text-green-700">M×1</div>
              <div className="font-mono text-sm text-green-900">μ<sub>y|χ=x</sub></div>
            </div>
            <div className="text-2xl">=</div>
            <div className="bg-green-100 rounded px-3 py-2 border border-green-300">
              <div className="text-xs text-green-700">M×1</div>
              <div className="font-mono text-sm text-green-900">μ<sub>y</sub></div>
            </div>
            <div className="text-2xl">+</div>
            <div className="bg-yellow-100 rounded px-3 py-2 border border-yellow-300">
              <div className="text-xs text-yellow-700">M×D</div>
              <div className="font-mono text-sm text-yellow-900">Σ<sub>yχ</sub></div>
            </div>
            <div className="text-2xl">@</div>
            <div className="bg-blue-100 rounded px-3 py-2 border border-blue-300">
              <div className="text-xs text-blue-700">D×D</div>
              <div className="font-mono text-sm text-blue-900">(Σ<sub>χχ</sub>)<sup>-1</sup></div>
            </div>
            <div className="text-2xl">@</div>
            <div className="bg-blue-100 rounded px-3 py-2 border border-blue-300">
              <div className="text-xs text-blue-700">D×1</div>
              <div className="font-mono text-sm text-blue-900">(x-μ<sub>χ</sub>)</div>
            </div>
          </div>
        </div>
      </div>

      {/* 回归系数推导 */}
      <div className="bg-white rounded-xl p-6 border-2 border-purple-200 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-purple-900">图28-31. 回归系数推导</h4>
          <button
            onClick={() => setShowDerivation(!showDerivation)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              showDerivation ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-900'
            }`}
          >
            {showDerivation ? '隐藏推导' : '显示推导'}
          </button>
        </div>

        {showDerivation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            {/* 公式58 */}
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <div className="font-semibold text-purple-900 mb-2">公式58：条件回归系数</div>
              <div className="font-mono text-center text-lg mb-2">
                β<sub>χ→y</sub> = (Σ<sub>χχ</sub>)<sup>T</sup> Σ<sub>yχ</sub>
              </div>
              <div className="text-sm text-purple-800">
                这是从条件概率角度推导出的回归系数公式
              </div>
            </div>

            {/* 图28：协方差矩阵 */}
            <div className="bg-slate-50 rounded-lg p-4 border border-purple-200">
              <div className="font-semibold text-purple-900 mb-2">图28：[y,X]协方差矩阵</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-100 rounded p-3 border border-blue-300">
                  <div className="font-mono text-xs text-blue-900">Σ<sub>XX</sub></div>
                  <div className="text-[10px] text-blue-700">X变量间协方差 (12×12)</div>
                </div>
                <div className="bg-yellow-100 rounded p-3 border border-yellow-300">
                  <div className="font-mono text-xs text-yellow-900">Σ<sub>yX</sub></div>
                  <div className="text-[10px] text-yellow-700">y与X的协方差 (1×12)</div>
                </div>
              </div>
            </div>

            {/* 图29：分块协方差矩阵求逆 */}
            <div className="bg-slate-50 rounded-lg p-4 border border-purple-200">
              <div className="font-semibold text-purple-900 mb-2">图29：分块协方差矩阵求逆</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-100 rounded p-3 border border-blue-300">
                  <div className="font-mono text-xs text-blue-900">Σ<sub>XX</sub></div>
                  <div className="text-[10px] text-blue-700">蓝色：原协方差</div>
                </div>
                <div className="bg-red-100 rounded p-3 border border-red-300">
                  <div className="font-mono text-xs text-red-900">(Σ<sub>XX</sub>)<sup>-1</sup></div>
                  <div className="text-[10px] text-red-700">红色/橙色：逆矩阵</div>
                </div>
              </div>
              <div className="text-xs text-slate-700 mt-2">
                对角线元素变化明显，反映了变量间的逆协方差关系
              </div>
            </div>

            {/* 公式59 */}
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <div className="font-semibold text-purple-900 mb-2">公式59：截距项</div>
              <div className="font-mono text-center text-lg mb-2">
                b<sub>0</sub> = E(y) - E(X)β<sub>χ→y</sub>
              </div>
              <div className="text-sm text-purple-800">
                截距等于y的期望减去X期望与回归系数的乘积
              </div>
            </div>

            {/* 图30-31：求解示意 */}
            <div className="bg-slate-50 rounded-lg p-4 border border-purple-200">
              <div className="font-semibold text-purple-900 mb-2">图30-31：求解过程</div>
              <div className="space-y-2 text-sm text-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-mono bg-blue-100 px-2 py-1 rounded">b<sub>1:D</sub></span>
                  <span>=</span>
                  <span className="font-mono bg-yellow-100 px-2 py-1 rounded">(Σ<sub>XX</sub>)<sup>-1</sup></span>
                  <span>@</span>
                  <span className="font-mono bg-green-100 px-2 py-1 rounded">Σ<sub>yX</sub></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono bg-purple-100 px-2 py-1 rounded">b<sub>0</sub></span>
                  <span>=</span>
                  <span className="font-mono bg-gray-100 px-2 py-1 rounded">E(y)</span>
                  <span>-</span>
                  <span className="font-mono bg-gray-100 px-2 py-1 rounded">E(X)</span>
                  <span>@</span>
                  <span className="font-mono bg-blue-100 px-2 py-1 rounded">b<sub>1:D</sub></span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {!showDerivation && (
          <div className="text-center text-sm text-purple-700 py-4">
            点击"显示推导"查看完整的矩阵运算过程
          </div>
        )}
      </div>

      {/* 关键洞察 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
          <h5 className="font-semibold text-blue-900 mb-2">💡 概率意义</h5>
          <div className="text-sm text-blue-800 space-y-1">
            <div>• 回归即条件期望：ŷ = E[y|X=x]</div>
            <div>• 系数由协方差矩阵决定</div>
            <div>• Σ<sub>yχ</sub>反映y与X的线性关系</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
          <h5 className="font-semibold text-green-900 mb-2">📊 矩阵视角</h5>
          <div className="text-sm text-green-800 space-y-1">
            <div>• β = (Σ<sub>χχ</sub>)<sup>-1</sup> Σ<sub>yχ</sub></div>
            <div>• 与OLS的(X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>y等价</div>
            <div>• 统一了统计与线性代数视角</div>
          </div>
        </div>
      </div>

      {/* 底部说明 */}
      <div className="mt-6 bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
        <p className="text-sm text-purple-900">
          <strong>🎯 核心思想：</strong>条件概率视角将回归问题转化为多元正态分布的条件期望问题。
          通过协方差矩阵分块，我们可以直接从概率分布推导出回归系数，这与最小二乘法得到的结果完全一致。
          这种视角揭示了回归分析的概率本质。
        </p>
      </div>
    </div>
  );
}
