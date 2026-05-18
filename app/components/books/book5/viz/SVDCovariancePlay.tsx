'use client';
import { useState } from 'react';

export default function SVDCovariancePlay() {
  const [viewMode, setViewMode] = useState<'svd' | 'relationship' | 'expansion'>('svd');

  // Iris data: n=150, D=4
  const n = 150;
  const D = 4;

  // Singular values (from SVD of X_c)
  const singularValues = [25.09, 6.01, 3.42, 1.89];

  // Eigenvalues (from eigendecomposition of Σ)
  const eigenvalues = [4.228, 0.242, 0.078, 0.024];

  // Verify relationship: λ = s²/(n-1)
  const calculatedEigenvalues = singularValues.map(s => (s * s) / (n - 1));

  // S matrix (diagonal)
  const S = singularValues.map((val, i) => 
    singularValues.map((_, j) => i === j ? val : 0)
  );

  // Lambda matrix
  const Lambda = eigenvalues.map((val, i) => 
    eigenvalues.map((_, j) => i === j ? val : 0)
  );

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
                  className={`w-14 text-center rounded p-1 ${isDiagonal && i === j ? 'ring-2 ring-yellow-400' : ''}`}
                  style={{
                    backgroundColor: val === 0 ? '#f8fafc' : 
                      isDiagonal && i === j ? '#fef08a' :
                      `rgba(${color === 'blue' ? '59, 130, 246' : color === 'purple' ? '168, 85, 247' : '34, 197, 94'}, ${Math.abs(val) / maxVal * 0.6 + 0.2})`,
                    color: Math.abs(val) > 5 ? '#ffffff' : '#1e293b'
                  }}
                >
                  {val.toFixed(2)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔄 SVD分解：分解数据矩阵
        </h3>
        <p className="text-sm text-slate-500">Singular Value Decomposition</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示内容</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('svd')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'svd'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                SVD分解
              </button>
              <button
                onClick={() => setViewMode('relationship')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'relationship'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                特征值vs奇异值
              </button>
              <button
                onClick={() => setViewMode('expansion')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'expansion'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                外积展开
              </button>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-2">
              <div><strong>公式38：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                X_c = USV^T
              </div>
              <div className="mt-2">
                • U: n×D<br/>
                • S: 对角矩阵<br/>
                • V: D×D正交
              </div>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>公式45-46：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                λⱼ = sⱼ²/(n-1)
              </div>
              <div className="mt-2">
                特征值与奇异值关系
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'svd' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  中心化数据矩阵X_c的经济型SVD分解
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-sm text-center mb-3">
                    X_c = U @ S @ V^T
                  </div>
                  <div className="text-xs text-center text-indigo-600">
                    （公式38）
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">矩阵U（n×D）</div>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        • 形状：{n}×{D}<br/>
                        • 与X_c形状相同<br/>
                        • 列向量两两正交：U^T U = I<sub>D×D</sub><br/>
                        • 但不满足：UU^T = I<sub>n×n</sub>
                      </div>
                      <div className="mt-2 text-[10px]">
                        <strong>完全型SVD：</strong><br/>
                        U形状为n×n，满足U^T U = UU^T = I<sub>n×n</sub>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">矩阵S（D×D对角）</div>
                    <div className="text-xs text-purple-600 space-y-1">
                      <div className="grid grid-cols-4 gap-1">
                        {singularValues.map((s, i) => (
                          <div key={i} className="bg-white rounded p-2 text-center">
                            s{i+1}={s.toFixed(2)}
                          </div>
                        ))}
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        • 对角方阵（D×D）<br/>
                        • 对角元素为奇异值sᵢ<br/>
                        • 从大到小排列：s₁ ≥ s₂ ≥ s₃ ≥ s₄
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">矩阵V（D×D正交）</div>
                    <div className="text-xs text-green-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        • 形状：{D}×{D}<br/>
                        • 正交矩阵：V^T V = VV^T = I<sub>D×D</sub><br/>
                        • 规范正交基<br/>
                        • 注：后文写作V_c以区分不同规范正交基
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">投影视角（公式39-43）</div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <div className="bg-white rounded p-2">
                      将中心化矩阵X_c投影到V得到Y_c：<br/>
                      <strong>Y_c = X_c V</strong>
                    </div>
                    <div className="grid md:grid-cols-2 gap-2 mt-2">
                      <div className="bg-white rounded p-2">
                        <strong>X_c质心：</strong><br/>
                        E(X_c) = [0, 0, 0, 0]
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>Y_c质心：</strong><br/>
                        E(Y_c) = [0, 0, 0, 0]
                      </div>
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      原数据X也可以投影：<strong>Y = XV</strong><br/>
                      Y的协方差矩阵与Y_c完全相同
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'relationship' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  特征值与奇异值的关系（公式44-46）
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm text-center">推导过程（公式44）</div>
                  <div className="font-mono text-xs space-y-1">
                    <div className="bg-white rounded p-2">
                      Σ = X_c^T X_c / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = (USV^T)^T (USV^T) / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = VS^T U^T USV^T / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = V(S^T S)V^T / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = V(S²)V^T / (n-1)
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm text-center">关系式（公式45-46）</div>
                  <div className="text-center space-y-2">
                    <div className="font-mono text-sm bg-white rounded p-3">
                      VΛV^T = V(S²/(n-1))V^T
                    </div>
                    <div className="text-xs text-indigo-600">
                      ↓
                    </div>
                    <div className="font-mono text-sm bg-white rounded p-3">
                      Λ = S² / (n-1)
                    </div>
                    <div className="text-xs text-indigo-600">
                      ↓
                    </div>
                    <div className="font-mono text-sm bg-white rounded p-3">
                      λⱼ = sⱼ² / (n-1)
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-medium text-slate-700 text-center mb-2">
                    鸢尾花数据验证（n={n}）
                  </div>
                  
                  {renderMatrix(S, 'S (奇异值矩阵)', 'purple', true)}
                  
                  <div className="text-center text-slate-400">↓ 平方后除以(n-1)</div>
                  
                  {renderMatrix(Lambda, 'Λ (特征值矩阵)', 'blue', true)}

                  <div className="grid md:grid-cols-4 gap-2 mt-4">
                    {singularValues.map((s, i) => (
                      <div key={i} className="bg-gradient-to-br from-purple-50 to-blue-50 rounded p-3">
                        <div className="text-xs font-bold text-purple-700 mb-1">
                          第{i+1}个
                        </div>
                        <div className="text-[10px] space-y-1">
                          <div className="bg-white rounded p-1">
                            s{i+1} = {s.toFixed(2)}
                          </div>
                          <div className="bg-white rounded p-1">
                            s{i+1}² = {(s * s).toFixed(2)}
                          </div>
                          <div className="bg-white rounded p-1">
                            λ{i+1} = {calculatedEigenvalues[i].toFixed(3)}
                          </div>
                          <div className="bg-white rounded p-1">
                            实际λ{i+1} = {eigenvalues[i].toFixed(3)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">关键理解</div>
                  <div className="text-xs text-green-600 space-y-1">
                    <div>• 等式左右两侧的V都是正交矩阵</div>
                    <div>• 代码计算结果在正负号上可能存在差别</div>
                    <div>• 奇异值与特征值有明确的量化关系</div>
                    <div>• SVD分解数据矩阵，特征值分解协方差矩阵</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'expansion' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  SVD的外积展开（公式48-51）
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">第一种展开方式（公式48-49）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      X_c = USV^T = Σ(j=1 to D) sⱼuⱼvⱼ^T
                    </div>
                    <div className="mt-2">
                      利用<strong>矩阵乘法第二视角</strong>，将SVD分解展开写成加法：
                    </div>
                    <div className="font-mono bg-white rounded p-2 text-[10px]">
                      X_c = s₁u₁⊗v₁ + s₂u₂⊗v₂ + s₃u₃⊗v₃ + s₄u₄⊗v₄
                    </div>
                    <div className="mt-2">
                      • uⱼ、vⱼ仅提供投影方向<br/>
                      • sⱼ决定重要性<br/>
                      • 类似图12的展开方式
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {singularValues.map((s, i) => (
                    <div key={i} className={`bg-gradient-to-r from-${i === 0 ? 'blue' : i === 1 ? 'indigo' : i === 2 ? 'purple' : 'pink'}-50 to-${i === 0 ? 'cyan' : i === 1 ? 'blue' : i === 2 ? 'indigo' : 'purple'}-100 rounded-lg p-3`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-bold text-sm">第{i+1}项：s{i+1}u{i+1}⊗v{i+1}</div>
                        <div className="text-xs bg-white rounded px-2 py-1">
                          s{i+1} = {s.toFixed(2)}
                        </div>
                      </div>
                      <div className="text-xs bg-white rounded p-2">
                        • uⱼ：{n}×1列向量（样本空间）<br/>
                        • vⱼ：{D}×1列向量（特征空间）<br/>
                        • uⱼvⱼ^T：{n}×{D}秩1矩阵<br/>
                        • 贡献程度由s{i+1}={s.toFixed(2)}决定
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">第二种展开方式（公式50-51）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-white rounded p-2">
                      利用<strong>"二次投影"</strong>展开方式：
                    </div>
                    <div className="font-mono bg-white rounded p-2 text-[10px]">
                      X_c = X_c I = X_c VV^T = Σ(j=1 to D) (X_c vⱼ)vⱼ^T
                    </div>
                    <div className="mt-2">
                      用张量积表示：
                    </div>
                    <div className="font-mono bg-white rounded p-2 text-[10px]">
                      X_c = Σ(j=1 to D) (X_c vⱼ)⊗vⱼ
                    </div>
                    <div className="mt-2">
                      • X_c vⱼ是投影结果<br/>
                      • vⱼ是投影方向<br/>
                      • 《矩阵力量》第10章内容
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
          <li><strong>SVD分解数据</strong> — X_c = USV^T，分解数据矩阵本身</li>
          <li><strong>特征值分解协方差</strong> — Σ = VΛV^T，分解协方差矩阵</li>
          <li><strong>量化关系</strong> — λⱼ = sⱼ²/(n-1)，特征值与奇异值平方成正比</li>
          <li><strong>外积展开</strong> — 两种展开方式，都是秩1矩阵的叠加</li>
          <li><strong>投影一致</strong> — X_c投影到V和X投影到V，协方差矩阵相同</li>
          <li><strong>V矩阵</strong> — SVD和特征值分解得到的正交矩阵（可能有正负号差异）</li>
        </ul>
      </div>
    </div>
  );
}
