'use client';
import { useState } from 'react';

export default function LinearTransformationPlay() {
  const [viewMode, setViewMode] = useState<'univariate' | 'bivariate' | 'projection' | 'orthogonal'>('univariate');
  
  // Constants for demonstrations
  const a = 2;
  const b = 1;
  const muX = 5;
  const varX = 0.5;
  
  // Bivariate parameters
  const mu1 = 5.843;
  const mu2 = 3.057;
  const var1 = 0.686;
  const var2 = 0.190;
  const cov12 = -0.042;
  
  // Projection vector (unit vector)
  const v1 = 0.8;
  const v2 = 0.6;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📐 线性变换：投影视角
        </h3>
        <p className="text-sm text-slate-500">Linear Transformation: Projection Perspective</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">变换类型</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('univariate')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'univariate'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                一元随机变量
              </button>
              <button
                onClick={() => setViewMode('bivariate')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'bivariate'
                    ? 'bg-cyan-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                二元随机变量
              </button>
              <button
                onClick={() => setViewMode('projection')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'projection'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                单方向投影
              </button>
              <button
                onClick={() => setViewMode('orthogonal')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'orthogonal'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                正交系投影
              </button>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>核心概念：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                仿射变换<br/>
                Y = aX + b<br/>
                缩放 + 平移
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'univariate' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  一元随机变量线性变换
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">基本形式（公式1-2）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <p>如果X为一个随机变量，对X进行函数变换，可以得到其他的随机变量Y：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      Y = h(X)
                    </div>
                    <p className="mt-2">特别地，如果h()为线性函数，则X到Y进行的就是<strong>线性变换</strong>：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      Y = aX + b
                    </div>
                    <p className="text-[10px] mt-1">其中，a和b为常数</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">期望变换（公式3）</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-sm">
                        E(Y) = E(aX + b)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= aE(X) + b
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>示例：</strong><br/>
                        a = {a}, b = {b}<br/>
                        E(X) = {muX}<br/>
                        E(Y) = {a}×{muX} + {b} = {(a * muX + b).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">方差变换（公式4）</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-sm">
                        var(Y) = var(aX + b)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a²var(X)
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>示例：</strong><br/>
                        a = {a}<br/>
                        var(X) = {varX}<br/>
                        var(Y) = {a}²×{varX} = {(a * a * varX).toFixed(2)}
                      </div>
                      <div className="bg-amber-50 rounded p-2 mt-2 text-[10px]">
                        注意：平移b不影响方差
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">几何解释</div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>Y = aX + b 相当于：</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li><strong>缩放</strong>（a）：改变尺度，影响方差</li>
                        <li><strong>平移</strong>（b）：改变位置，影响期望</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded p-3 mt-2">
                      <strong>仿射变换（Affine Transformation）：</strong><br/>
                      线性变换 + 平移向量的组合
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'bivariate' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  二元随机变量线性变换
                </div>

                <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">基本形式（公式5-6）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <p>如果Y和二元随机变量(X₁, X₂)存在如下关系：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      Y = aX₁ + bX₂
                    </div>
                    <p className="mt-2">可以写成矩阵形式：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y = [a b][X₁ X₂]ᵀ = vᵀχ
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">期望（公式7-8）</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        E(Y) = E(aX₁ + bX₂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= aE(X₁) + bE(X₂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [a b][E(X₁) E(X₂)]ᵀ<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀμ
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">方差（公式9-12）</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        var(Y) = var(aX₁ + bX₂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a²var(X₁) + b²var(X₂) + 2ab·cov(X₁,X₂)
                      </div>
                      <p className="mt-2">矩阵形式：</p>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        var(Y) = [a b]Σ[a b]ᵀ<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀΣv
                      </div>
                      <p className="mt-2">其中协方差矩阵Σ为：</p>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        Σ = [[var(X₁), cov(X₁,X₂)],<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[cov(X₁,X₂), var(X₂)]]
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">鸢尾花数据示例</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-2">
                        <strong>给定：</strong><br/>
                        E(X₁) = {mu1.toFixed(3)} (花萼长度均值)<br/>
                        E(X₂) = {mu2.toFixed(3)} (花萼宽度均值)<br/>
                        var(X₁) = {var1.toFixed(3)}<br/>
                        var(X₂) = {var2.toFixed(3)}<br/>
                        cov(X₁,X₂) = {cov12.toFixed(3)}
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>计算Y = X₁ + X₂：</strong><br/>
                        a = 1, b = 1<br/>
                        E(Y) = {mu1.toFixed(3)} + {mu2.toFixed(3)} = {(mu1 + mu2).toFixed(3)}<br/>
                        var(Y) = {var1.toFixed(3)} + {var2.toFixed(3)} + 2×{cov12.toFixed(3)}<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= {(var1 + var2 + 2*cov12).toFixed(3)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'projection' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  D维随机变量：朝单一方向投影
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">投影公式（公式13-15）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <p>如果随机向量χ = [X₁, X₂, ..., X_D]ᵀ服从N(μ_χ, Σ_χ)，χ在单位向量v方向上投影得到Y：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs text-center">
                      Y = vᵀχ = v₁X₁ + v₂X₂ + ... + v_DX_D
                    </div>
                    <p className="text-[10px] mt-1">其中v是单位向量：||v|| = 1</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">Y的期望（公式14）</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        E(Y) = E(vᵀχ)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀE(χ)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀμ
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        投影后的期望是原期望在v方向上的投影
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">Y的方差（公式15）</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        var(Y) = var(vᵀχ)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀΣv
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        投影后的方差是二次型vᵀΣv
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-indigo-50 rounded-lg p-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">几何解释</div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>投影的本质：</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>将D维数据投影到1维直线上</li>
                        <li>v是投影方向（单位向量）</li>
                        <li>Y = vᵀχ是χ在v方向上的标量投影</li>
                        <li>这是降维的一种方式</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded p-3 mt-2">
                      <strong>方差的意义：</strong><br/>
                      vᵀΣv度量数据在v方向上的分散程度
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'orthogonal' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  D维随机变量：朝正交系投影
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">投影公式（公式16-18）</div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <p>χ = [X₁, X₂, ..., X_D]ᵀ服从N(μ_χ, Σ_χ)，χ在规范正交系V投影得到γ = [Y₁, Y₂, ..., Y_D]ᵀ：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs text-center">
                      γ = Vᵀχ
                    </div>
                    <p className="text-[10px] mt-1">其中V = [v₁, v₂, ..., v_D]是规范正交系：VᵀV = I</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">γ的期望（公式17）</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        E(γ) = E(Vᵀχ)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= VᵀE(χ)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= Vᵀμ
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        质心在新坐标系中的坐标
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">γ的协方差矩阵（公式18）</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        var(γ) = var(Vᵀχ)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= VᵀΣV
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        协方差矩阵在新坐标系中的表示
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">特殊情况：V是Σ的特征向量矩阵</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        如果V是协方差矩阵Σ的特征向量矩阵，即Σ = VΛVᵀ，则：
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        var(γ) = VᵀΣV<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= VᵀVΛVᵀV<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= Λ
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>重要结论：</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>新坐标系中的协方差矩阵是<strong>对角矩阵</strong></li>
                          <li>各分量<strong>不相关</strong></li>
                          <li>这就是<strong>主成分分析（PCA）</strong>的核心思想！</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded-lg p-4">
                    <div className="font-bold text-amber-700 mb-2 text-sm">协方差性质</div>
                    <div className="text-xs text-amber-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        对于正交系V，v_iᵀχ和v_jᵀχ的协方差为：
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        cov(v_iᵀχ, v_jᵀχ) = v_iᵀΣv_j
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        如果V是特征向量矩阵，则v_iᵀΣv_j = 0（i≠j），即不同方向的投影不相关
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
          <li><strong>一元变换</strong> — Y = aX + b，期望E(Y) = aE(X)+b，方差var(Y) = a²var(X)</li>
          <li><strong>二元变换</strong> — Y = aX₁ + bX₂，方差var(Y) = a²var(X₁) + b²var(X₂) + 2ab·cov(X₁,X₂)</li>
          <li><strong>单方向投影</strong> — Y = vᵀχ，E(Y) = vᵀμ，var(Y) = vᵀΣv</li>
          <li><strong>正交系投影</strong> — γ = Vᵀχ，E(γ) = Vᵀμ，var(γ) = VᵀΣV</li>
          <li><strong>PCA核心</strong> — 选择Σ的特征向量作为V，使var(γ) = Λ对角化</li>
        </ul>
      </div>
    </div>
  );
}
