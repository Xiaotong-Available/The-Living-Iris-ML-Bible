'use client';
import React, { useState } from 'react';

export default function SVDPCARelation() {
  const [showDerivation, setShowDerivation] = useState(false);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          🔗 SVD与PCA的关系
        </h3>
        <p className="text-sm text-slate-600">
          理解奇异值分解如何用于主成分分析
        </p>
      </div>

      {/* 核心关系 */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-4">
        <h4 className="font-bold text-blue-800 mb-3">📐 核心公式链条</h4>
        
        <div className="space-y-4">
          {/* 步骤1：SVD分解 */}
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold">1</span>
              <span className="font-bold text-slate-800">对中心化数据X进行SVD分解</span>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 font-mono text-center">
              X = USVᵀ
            </div>
            <p className="text-xs text-slate-600 mt-2">
              其中 U 和 V 都是正交矩阵，S 是对角矩阵
            </p>
          </div>

          {/* 步骤2：协方差矩阵 */}
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 bg-purple-500 text-white rounded-full text-xs font-bold">2</span>
              <span className="font-bold text-slate-800">计算协方差矩阵</span>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 font-mono text-sm space-y-2">
              <div className="text-center">Σ = XᵀX / (n-1)</div>
              <div className="text-center">= (USVᵀ)ᵀ(USVᵀ) / (n-1)</div>
              <div className="text-center">= VSᵀUᵀUSVᵀ / (n-1)</div>
              <div className="text-center">= VSᵀSVᵀ / (n-1)</div>
              <div className="text-center text-blue-600 font-bold">= V(S²/(n-1))Vᵀ</div>
            </div>
            <p className="text-xs text-slate-600 mt-2">
              利用 UᵀU = I（正交性）
            </p>
          </div>

          {/* 步骤3：特征值分解 */}
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 bg-green-500 text-white rounded-full text-xs font-bold">3</span>
              <span className="font-bold text-slate-800">对比特征值分解形式</span>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 font-mono text-center">
              Σ = VΛVᵀ
            </div>
            <p className="text-xs text-slate-600 mt-2">
              这是协方差矩阵的特征值分解形式
            </p>
          </div>

          {/* 步骤4：关系 */}
          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border-2 border-green-400">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 bg-green-600 text-white rounded-full text-xs font-bold">✓</span>
              <span className="font-bold text-green-800">结论：奇异值与特征值的关系</span>
            </div>
            <div className="bg-white rounded-lg p-3 space-y-2">
              <div className="font-mono text-center text-lg text-green-700 font-bold">
                λⱼ = s²ⱼ / (n-1)
              </div>
              <div className="text-center text-sm text-slate-700">
                或者：<span className="font-mono text-blue-600 font-bold">sⱼ = √(λⱼ(n-1))</span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="bg-blue-50 rounded p-2">
                <strong className="text-blue-700">λⱼ</strong>: 第j个特征值
                <div className="text-slate-600">协方差矩阵的特征值</div>
              </div>
              <div className="bg-purple-50 rounded p-2">
                <strong className="text-purple-700">sⱼ</strong>: 第j个奇异值
                <div className="text-slate-600">SVD分解中S矩阵的对角元素</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 推导过程开关 */}
      <button
        onClick={() => setShowDerivation(!showDerivation)}
        className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg font-medium mb-4 transition-all"
      >
        {showDerivation ? '▼ 隐藏详细推导' : '▶ 查看详细推导过程'}
      </button>

      {/* 详细推导 */}
      {showDerivation && (
        <div className="bg-slate-50 rounded-xl p-6 mb-4">
          <h4 className="font-bold text-slate-800 mb-4">📝 详细数学推导</h4>
          
          <div className="space-y-4 text-sm">
            <div>
              <div className="font-bold text-blue-700 mb-2">前提条件：</div>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-2">
                <li>数据矩阵 X 已经中心化（去均值）</li>
                <li>对 X 进行经济型SVD：X = USVᵀ</li>
                <li>U 和 V 是正交矩阵：UᵀU = I, VᵀV = I</li>
                <li>S 是对角矩阵：diag(s₁, s₂, ..., s_D)</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-purple-700 mb-2">步骤1：计算 XᵀX</div>
              <div className="font-mono text-xs space-y-1 bg-slate-50 p-3 rounded">
                <div>XᵀX = (USVᵀ)ᵀ(USVᵀ)</div>
                <div className="ml-4">= (VSᵀUᵀ)(USVᵀ)</div>
                <div className="ml-4">= VSᵀ(UᵀU)SVᵀ</div>
                <div className="ml-4">= VSᵀISVᵀ</div>
                <div className="ml-4 text-blue-600 font-bold">= VSᵀSVᵀ</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-green-700 mb-2">步骤2：计算协方差矩阵 Σ</div>
              <div className="font-mono text-xs space-y-1 bg-slate-50 p-3 rounded">
                <div>Σ = XᵀX / (n-1)</div>
                <div className="ml-4">= VSᵀSVᵀ / (n-1)</div>
                <div className="ml-4 text-green-600 font-bold">= V(S²/(n-1))Vᵀ</div>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                注意：S² 表示对角矩阵S的每个元素平方，即 diag(s₁², s₂², ..., s_D²)
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-orange-700 mb-2">步骤3：对比特征值分解形式</div>
              <div className="text-slate-700">
                <p className="mb-2">协方差矩阵的特征值分解：</p>
                <div className="font-mono text-center bg-slate-50 p-3 rounded mb-2">
                  Σ = VΛVᵀ
                </div>
                <p className="mb-2">其中 Λ = diag(λ₁, λ₂, ..., λ_D)</p>
                <p className="text-xs text-slate-600">
                  对比上一步的结果，可以得出：
                </p>
                <div className="font-mono text-center bg-blue-50 p-3 rounded mt-2 text-blue-700 font-bold">
                  Λ = S² / (n-1)
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 border-2 border-red-300">
              <div className="font-bold text-red-700 mb-2">✓ 最终结论</div>
              <div className="space-y-2">
                <div className="bg-white rounded p-3 font-mono text-center">
                  λⱼ = s²ⱼ / (n-1)
                </div>
                <p className="text-sm text-slate-700">
                  这个公式建立了SVD的奇异值 sⱼ 与PCA的特征值 λⱼ 之间的精确关系！
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 实践指导 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">🔧 Python实现</h4>
          <div className="text-sm text-slate-700 space-y-2">
            <p className="font-mono text-xs bg-white rounded p-2">
              U, S, Vt = np.linalg.svd(X_centered)
            </p>
            <ul className="text-xs space-y-1">
              <li>• <strong>U</strong>: 左奇异向量（样本空间）</li>
              <li>• <strong>S</strong>: 奇异值数组（一维）</li>
              <li>• <strong>Vt</strong>: 右奇异向量转置（特征空间）</li>
              <li>• <strong>Vt.T</strong> 就是主成分方向！</li>
            </ul>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-bold text-green-800 mb-2">💡 关键洞察</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• SVD分解<strong>直接</strong>给出主成分方向（V）</li>
            <li>• <strong>无需</strong>计算协方差矩阵</li>
            <li>• <strong>无需</strong>特征值分解</li>
            <li>• 数值稳定性<strong>更好</strong></li>
            <li>• sklearn.PCA内部使用<strong>SVD</strong></li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>核心要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>SVD是PCA的<strong>更高效实现</strong>方式</li>
          <li>通过SVD可以<strong>直接得到</strong>主成分方向和特征值</li>
          <li>奇异值 sⱼ 与特征值 λⱼ 通过简单的平方和归一化关系联系</li>
          <li>实际应用中推荐使用SVD而非特征值分解</li>
        </ul>
      </div>
    </div>
  );
}
