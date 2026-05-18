'use client';
import { useState } from 'react';

export default function EigenDecompositionCovPlay() {
  const [viewMode, setViewMode] = useState<'decomposition' | 'expansion' | 'projection' | 'properties'>('decomposition');

  // Iris covariance matrix eigendecomposition (simplified values)
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // Eigenvalues (sorted descending)
  const eigenvalues = [4.228, 0.242, 0.078, 0.024];
  const totalVariance = eigenvalues.reduce((a, b) => a + b, 0);

  // Eigenvectors (columns of V)
  const V = [
    [0.361, -0.657, 0.582, 0.315],
    [-0.085, -0.730, -0.598, -0.320],
    [0.857, -0.173, -0.076, -0.479],
    [0.358, -0.075, -0.547, 0.750]
  ];

  // Lambda diagonal matrix
  const Lambda = eigenvalues.map((val, i) => 
    eigenvalues.map((_, j) => i === j ? val : 0)
  );

  // Calculate variance contributions
  const varianceContributions = eigenvalues.map(val => (val / totalVariance) * 100);

  // Original feature variances
  const featureVariances = [0.686, 0.190, 3.116, 0.581];
  const featureVariancePercents = featureVariances.map(v => (v / totalVariance) * 100);

  const renderMatrix = (matrix: number[][], label: string, color: string, isDiagonal: boolean = false) => {
    const maxVal = Math.max(...matrix.flat().map(Math.abs));
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2 text-center`}>{label}</div>
        <div className="font-mono text-[10px]">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-[2px] justify-center">
              {row.map((val, j) => (
                <div 
                  key={j} 
                  className={`w-12 text-center rounded p-1 ${isDiagonal && i === j ? 'ring-2 ring-yellow-400' : ''}`}
                  style={{
                    backgroundColor: val === 0 ? '#f8fafc' : 
                      isDiagonal && i === j ? '#fef08a' :
                      `rgba(${color === 'blue' ? '59, 130, 246' : color === 'green' ? '34, 197, 94' : '168, 85, 247'}, ${Math.abs(val) / maxVal * 0.6 + 0.2})`,
                    color: Math.abs(val) > 0.5 ? '#ffffff' : '#1e293b'
                  }}
                >
                  {val.toFixed(3)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const features = ['X₁', 'X₂', 'X₃', 'X₄'];
  const featureNames = ['花萼长度', '花萼宽度', '花瓣长度', '花瓣宽度'];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎯 特征值分解：找到旋转、缩放
        </h3>
        <p className="text-sm text-slate-500">Eigenvalue Decomposition of Covariance Matrix</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示内容</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('decomposition')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'decomposition'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                谱分解
              </button>
              <button
                onClick={() => setViewMode('expansion')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'expansion'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                外积展开
              </button>
              <button
                onClick={() => setViewMode('projection')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'projection'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                投影视角
              </button>
              <button
                onClick={() => setViewMode('properties')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'properties'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                矩阵性质
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>公式20-22：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                Σ = VΛV^T
              </div>
              <div className="mt-2">
                • V：正交矩阵<br/>
                • Λ：特征值对角矩阵<br/>
                • 谱分解
              </div>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-2">
              <div><strong>特征值：</strong></div>
              {eigenvalues.map((val, i) => (
                <div key={i} className="bg-white rounded p-1 text-center">
                  λ{i+1} = {val.toFixed(3)}
                </div>
              ))}
              <div className="mt-2">
                总方差 = {totalVariance.toFixed(3)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'decomposition' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  协方差矩阵的谱分解：Σ = VΛV^T
                </div>

                <div className="flex items-center justify-center gap-2 flex-wrap">
                  {renderMatrix(Sigma, 'Σ', 'green', false)}
                  <div className="text-2xl text-slate-400">=</div>
                  {renderMatrix(V, 'V', 'blue', false)}
                  <div className="text-2xl text-slate-400">@</div>
                  {renderMatrix(Lambda, 'Λ', 'purple', true)}
                  <div className="text-2xl text-slate-400">@</div>
                  <div className="text-xs text-slate-500">V^T</div>
                </div>

                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">正交矩阵V</div>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        VV^T = I（正交性）
                      </div>
                      <div className="mt-2">
                        • 列向量为特征向量<br/>
                        • 两两正交<br/>
                        • 单位长度<br/>
                        • 代表旋转
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">对角矩阵Λ</div>
                    <div className="text-xs text-purple-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        对角线为特征值
                      </div>
                      <div className="mt-2">
                        • λ₁ ≥ λ₂ ≥ λ₃ ≥ λ₄<br/>
                        • 从大到小排列<br/>
                        • 非对角线为0<br/>
                        • 代表缩放
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">谱分解的意义</div>
                  <div className="text-xs text-green-600">
                    <strong>Σ对称 → 谱分解</strong><br/>
                    协方差矩阵是对称矩阵，因此其特征值分解就是谱分解。<br/>
                    特征向量构成的正交矩阵V代表<strong>旋转</strong>，<br/>
                    特征值对角矩阵Λ代表<strong>缩放</strong>。
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'expansion' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  谱分解外积展开（公式24-25）
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-xs text-center mb-2">
                    Σ = λ₁v₁⊗v₁ + λ₂v₂⊗v₂ + λ₃v₃⊗v₃ + λ₄v₄⊗v₄
                  </div>
                  <div className="text-xs text-center text-indigo-600">
                    外积展开：矩阵乘法的第二视角
                  </div>
                </div>

                <div className="space-y-3">
                  {eigenvalues.map((lambda, i) => (
                    <div key={i} className={`bg-gradient-to-r from-${i === 0 ? 'purple' : i === 1 ? 'indigo' : i === 2 ? 'blue' : 'cyan'}-50 to-${i === 0 ? 'purple' : i === 1 ? 'indigo' : i === 2 ? 'blue' : 'cyan'}-100 rounded-lg p-3`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-bold text-sm">第{i+1}项：λ{i+1}v{i+1}⊗v{i+1}</div>
                        <div className="text-xs bg-white rounded px-2 py-1">
                          贡献：{varianceContributions[i].toFixed(1)}%
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="bg-white rounded p-2">
                          <strong>λ{i+1}:</strong> {lambda.toFixed(3)}
                        </div>
                        <div className="bg-white rounded p-2 col-span-2">
                          <strong>秩为1的矩阵</strong><br/>
                          {i === 0 && '几乎"还原"Σ'}
                          {i > 0 && '修正项'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">关键观察</div>
                  <div className="text-xs text-amber-600 space-y-1">
                    <div>• λ₁v₁⊗v₁占总方差的{varianceContributions[0].toFixed(1)}%</div>
                    <div>• 前两项占{(varianceContributions[0] + varianceContributions[1]).toFixed(1)}%</div>
                    <div>• 这是<strong>降维</strong>的理论基础</div>
                    <div>• 几何视角：二次投影</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'projection' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  投影视角：Y = X_c V
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">公式27-28</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      Y = X_c V = (X - E(X)) V
                    </div>
                    <div className="mt-2">
                      数据X在特征向量方向上的投影得到新数据Y
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">原始特征方差</div>
                    <div className="space-y-2">
                      {features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="text-xs w-8">{f}:</div>
                          <div className="flex-1 bg-white rounded-full h-4 overflow-hidden">
                            <div 
                              className="h-full bg-green-500"
                              style={{ width: `${featureVariancePercents[i]}%` }}
                            ></div>
                          </div>
                          <div className="text-xs w-12 text-right">
                            {featureVariancePercents[i].toFixed(1)}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">投影后方差（主成分）</div>
                    <div className="space-y-2">
                      {eigenvalues.map((val, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="text-xs w-8">Y{i+1}:</div>
                          <div className="flex-1 bg-white rounded-full h-4 overflow-hidden">
                            <div 
                              className="h-full bg-blue-500"
                              style={{ width: `${varianceContributions[i]}%` }}
                            ></div>
                          </div>
                          <div className="text-xs w-12 text-right">
                            {varianceContributions[i].toFixed(1)}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">主成分分析（PCA）的思路</div>
                  <div className="text-xs text-purple-600 space-y-1">
                    <div>• Y的协方差矩阵Σ_Y是<strong>对角矩阵</strong>Λ</div>
                    <div>• Y的各列向量<strong>相互正交</strong></div>
                    <div>• Y₁的方差最大（λ₁={eigenvalues[0].toFixed(3)}）</div>
                    <div>• Y₁对整体方差贡献超过<strong>{varianceContributions[0].toFixed(1)}%</strong></div>
                    <div>• 这便是<strong>主成分分析</strong>的思路</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'properties' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  协方差矩阵的重要性质
                </div>

                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">迹（Trace）- 公式26</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2">
                        trace(Σ) = σ₁² + σ₂² + σ₃² + σ₄² = λ₁ + λ₂ + λ₃ + λ₄
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="bg-white rounded p-2">
                          <strong>左边：</strong><br/>
                          {featureVariances.reduce((a, b) => a + b, 0).toFixed(3)}
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>右边：</strong><br/>
                          {totalVariance.toFixed(3)}
                        </div>
                      </div>
                      <div className="mt-2">
                        • 迹不变性：旋转不改变整体方差<br/>
                        • 所有特征的方差之和 = 所有特征值之和
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">行列式（Determinant）- 公式34</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2">
                        det(Σ) = λ₁ × λ₂ × λ₃ × λ₄
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        = {eigenvalues.reduce((a, b) => a * b, 1).toFixed(6)}
                      </div>
                      <div className="mt-2">
                        • 几何意义：椭球体积<br/>
                        • √det(Σ)出现在多元高斯PDF中<br/>
                        • det(Σ) &gt; 0 → 正定矩阵
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">逆矩阵的特征值分解 - 公式36</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2">
                        Σ⁻¹ = VΛ⁻¹V^T
                      </div>
                      <div className="grid grid-cols-4 gap-1 mt-2">
                        {eigenvalues.map((val, i) => (
                          <div key={i} className="bg-white rounded p-1 text-center">
                            1/λ{i+1}={(1/val).toFixed(2)}
                          </div>
                        ))}
                      </div>
                      <div className="mt-2">
                        • 特征向量不变<br/>
                        • 特征值取倒数<br/>
                        • 用于集中矩阵（concentration matrix）
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4">
                    <div className="font-bold text-orange-700 mb-2 text-sm">开平方 - 公式33</div>
                    <div className="text-xs text-orange-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2">
                        Σ = VΛ^(1/2) · (VΛ^(1/2))^T
                      </div>
                      <div className="mt-2">
                        • Λ^(1/2)：对角线元素取平方根<br/>
                        • 用于生成多元高斯随机数<br/>
                        • Cholesky分解的替代方法
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>谱分解</strong> — Σ对称矩阵，特征值分解即谱分解：Σ = VΛV^T</li>
          <li><strong>外积展开</strong> — 矩阵乘法第二视角，λ₁v₁⊗v₁贡献最大</li>
          <li><strong>投影视角</strong> — Y = X_c V，投影后数据的协方差矩阵是对角阵Λ</li>
          <li><strong>迹不变</strong> — trace(Σ) = λ₁+λ₂+λ₃+λ₄，旋转不改变总方差</li>
          <li><strong>行列式</strong> — det(Σ) = λ₁λ₂λ₃λ₄，几何意义是椭球体积</li>
          <li><strong>主成分分析</strong> — 第一主成分Y₁方差最大，是PCA的理论基础</li>
        </ul>
      </div>
    </div>
  );
}
