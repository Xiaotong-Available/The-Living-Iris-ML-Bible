'use client';
import React, { useState } from 'react';

export default function MatrixRegressionVisualizer() {
  const [highlightSection, setHighlightSection] = useState<'X' | 'b' | 'y' | 'epsilon' | null>(null);
  const [showResidual, setShowResidual] = useState(false);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-blue-900 mb-2">矩阵运算可视化：y = Xb + ε</h3>
        <p className="text-blue-700 text-sm">
          探索多元回归的矩阵表达形式，观察设计矩阵、系数向量和残差的关系
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg p-4 border border-blue-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">📊</span>
            <h4 className="font-semibold text-blue-900">矩阵形式</h4>
          </div>
          
          <div className="flex items-center justify-center gap-3 text-sm">
            <div 
              className={`border-2 rounded p-2 cursor-pointer transition-all ${
                highlightSection === 'y' ? 'border-red-500 bg-red-50 scale-105' : 'border-gray-300'
              }`}
              onMouseEnter={() => setHighlightSection('y')}
              onMouseLeave={() => setHighlightSection(null)}
            >
              <div className="font-mono text-center mb-1 font-semibold text-red-700">y</div>
              <div className="grid gap-1">
                {['y⁽¹⁾', 'y⁽²⁾', '...', 'y⁽ⁿ⁾'].map((val, i) => (
                  <div key={i} className="font-mono text-xs text-gray-700">{val}</div>
                ))}
              </div>
              <div className="text-xs text-center text-gray-500 mt-1">n×1</div>
            </div>

            <span className="text-2xl text-gray-400">=</span>

            <div 
              className={`border-2 rounded p-2 cursor-pointer transition-all ${
                highlightSection === 'X' ? 'border-green-500 bg-green-50 scale-105' : 'border-gray-300'
              }`}
              onMouseEnter={() => setHighlightSection('X')}
              onMouseLeave={() => setHighlightSection(null)}
            >
              <div className="font-mono text-center mb-1 font-semibold text-green-700">X</div>
              <div className="grid grid-cols-4 gap-1">
                <div className="font-mono text-xs text-gray-700">1</div>
                <div className="font-mono text-xs text-gray-700">x₁⁽¹⁾</div>
                <div className="font-mono text-xs text-gray-700">...</div>
                <div className="font-mono text-xs text-gray-700">xᴅ⁽¹⁾</div>
                
                <div className="font-mono text-xs text-gray-700">1</div>
                <div className="font-mono text-xs text-gray-700">x₁⁽²⁾</div>
                <div className="font-mono text-xs text-gray-700">...</div>
                <div className="font-mono text-xs text-gray-700">xᴅ⁽²⁾</div>
                
                <div className="font-mono text-xs text-gray-700">...</div>
                <div className="font-mono text-xs text-gray-700">...</div>
                <div className="font-mono text-xs text-gray-700">...</div>
                <div className="font-mono text-xs text-gray-700">...</div>
                
                <div className="font-mono text-xs text-gray-700">1</div>
                <div className="font-mono text-xs text-gray-700">x₁⁽ⁿ⁾</div>
                <div className="font-mono text-xs text-gray-700">...</div>
                <div className="font-mono text-xs text-gray-700">xᴅ⁽ⁿ⁾</div>
              </div>
              <div className="text-xs text-center text-gray-500 mt-1">n×(D+1)</div>
            </div>

            <div 
              className={`border-2 rounded p-2 cursor-pointer transition-all ${
                highlightSection === 'b' ? 'border-purple-500 bg-purple-50 scale-105' : 'border-gray-300'
              }`}
              onMouseEnter={() => setHighlightSection('b')}
              onMouseLeave={() => setHighlightSection(null)}
            >
              <div className="font-mono text-center mb-1 font-semibold text-purple-700">b</div>
              <div className="grid gap-1">
                {['b₀', 'b₁', '...', 'bᴅ'].map((val, i) => (
                  <div key={i} className="font-mono text-xs text-gray-700">{val}</div>
                ))}
              </div>
              <div className="text-xs text-center text-gray-500 mt-1">(D+1)×1</div>
            </div>

            {showResidual && (
              <>
                <span className="text-2xl text-gray-400">+</span>
                <div 
                  className={`border-2 rounded p-2 cursor-pointer transition-all ${
                    highlightSection === 'epsilon' ? 'border-orange-500 bg-orange-50 scale-105' : 'border-gray-300'
                  }`}
                  onMouseEnter={() => setHighlightSection('epsilon')}
                  onMouseLeave={() => setHighlightSection(null)}
                >
                  <div className="font-mono text-center mb-1 font-semibold text-orange-700">ε</div>
                  <div className="grid gap-1">
                    {['ε⁽¹⁾', 'ε⁽²⁾', '...', 'ε⁽ⁿ⁾'].map((val, i) => (
                      <div key={i} className="font-mono text-xs text-gray-700">{val}</div>
                    ))}
                  </div>
                  <div className="text-xs text-center text-gray-500 mt-1">n×1</div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <h5 className="font-semibold text-red-900">y - 因变量向量</h5>
            </div>
            <p className="text-sm text-red-800">
              n个观测值构成的列向量，表示响应变量
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <h5 className="font-semibold text-green-900">X - 设计矩阵</h5>
            </div>
            <p className="text-sm text-green-800">
              第一列为全1向量（截距项），其余D列为自变量特征
            </p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <h5 className="font-semibold text-purple-900">b - 系数向量</h5>
            </div>
            <p className="text-sm text-purple-800">
              包含截距b₀和D个斜率系数b₁,...,bᴅ
            </p>
          </div>

          {showResidual && (
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <h5 className="font-semibold text-orange-900">ε - 残差向量</h5>
              </div>
              <p className="text-sm text-orange-800">
                无法被模型解释的部分，垂直于X张成的超平面
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-blue-100 rounded-lg p-4 border border-blue-300 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h5 className="font-semibold text-blue-900 mb-1">显示完整模型</h5>
            <p className="text-sm text-blue-700">包含残差项ε</p>
          </div>
          <button
            onClick={() => setShowResidual(!showResidual)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showResidual
                ? 'bg-orange-500 text-white hover:bg-orange-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {showResidual ? '隐藏残差' : '显示残差'}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
          <h5 className="font-semibold text-blue-900 mb-2">预测值 ŷ</h5>
          <div className="font-mono text-sm bg-blue-50 p-3 rounded">
            ŷ = Xb
          </div>
          <p className="text-xs text-blue-700 mt-2">
            设计矩阵X的列向量线性组合
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
          <h5 className="font-semibold text-blue-900 mb-2">残差 ε</h5>
          <div className="font-mono text-sm bg-blue-50 p-3 rounded">
            ε = y - ŷ
          </div>
          <p className="text-xs text-blue-700 mt-2">
            实际值与预测值的差
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
          <h5 className="font-semibold text-blue-900 mb-2">OLS解</h5>
          <div className="font-mono text-sm bg-blue-50 p-3 rounded">
            b = (X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>y
          </div>
          <p className="text-xs text-blue-700 mt-2">
            最小二乘法的解析解
          </p>
        </div>
      </div>

      <div className="mt-6 bg-cyan-50 rounded-lg p-4 border-l-4 border-cyan-500">
        <p className="text-sm text-cyan-900">
          <strong>💡 探索提示：</strong>将鼠标悬停在矩阵上，观察每个部分的维度和含义。
          设计矩阵X的第一列全为1，用于引入常数项b₀。
        </p>
      </div>
    </div>
  );
}
