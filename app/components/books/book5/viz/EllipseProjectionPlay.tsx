'use client';
import { useState } from 'react';

export default function EllipseProjectionPlay() {
  const [viewMode, setViewMode] = useState<'正矩形' | '主轴矩形' | '切线'>('正矩形');
  
  // Iris data statistics
  const mu1 = 5.8433;
  const mu2 = 3.0573;
  const sigma1 = Math.sqrt(0.6856);
  const sigma2 = Math.sqrt(0.1899);
  
  // Eigenvalues and eigenvectors (from PCA)
  const lambda1 = 0.6939; // largest eigenvalue
  const lambda2 = 0.1817; // smallest eigenvalue
  const sqrt_lambda1 = Math.sqrt(lambda1);
  const sqrt_lambda2 = Math.sqrt(lambda2);
  
  // Diagonal length and area calculations
  const diagonalNormal = Math.sqrt(sigma1 * sigma1 + sigma2 * sigma2);
  const areaNormal = 4 * sigma1 * sigma2;
  const diagonalPCA = Math.sqrt(lambda1 + lambda2);
  const areaPCA = 4 * Math.sqrt(lambda1 * lambda2);

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 以椭圆投影为视角看线性变换
        </h3>
        <p className="text-sm text-slate-500">Linear Transformation from Ellipse Projection Perspective</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">矩形类型</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('正矩形')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '正矩形'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                "正"矩形
              </button>
              <button
                onClick={() => setViewMode('主轴矩形')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '主轴矩形'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                "主轴"矩形
              </button>
              <button
                onClick={() => setViewMode('切线')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '切线'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                椭圆切线
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>协方差矩阵参数：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                σ₁ = {sigma1.toFixed(4)}<br/>
                σ₂ = {sigma2.toFixed(4)}<br/>
                λ₁ = {lambda1.toFixed(4)}<br/>
                λ₂ = {lambda2.toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {viewMode === '正矩形' && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                    "正"矩形（图12）
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">定义</div>
                    <div className="text-xs text-blue-600">
                      <p>如图12所示，三个"正"矩形的四条边分别和马氏距离为1、2、3的椭圆相切。</p>
                      <p className="mt-2">
                        其中，和马氏距离为1的矩形相切的矩形的长、宽分别为<strong>2σ₁、2σ₂</strong>。
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="font-bold text-green-700 mb-2 text-sm">矩形面积</div>
                      <div className="text-xs text-green-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-sm">
                          面积 = 4σ₁σ₂
                        </div>
                        <div className="bg-green-100 rounded p-3 font-mono text-center text-lg">
                          = 4 × {sigma1.toFixed(4)} × {sigma2.toFixed(4)}<br/>
                          = {areaNormal.toFixed(4)}
                        </div>
                      </div>
                    </div>

                    <div className="bg-amber-50 rounded-lg p-4">
                      <div className="font-bold text-amber-700 mb-2 text-sm">对角线长度</div>
                      <div className="text-xs text-amber-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          对角线 = √(σ₁² + σ₂²)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= √tr(Σ)
                        </div>
                        <div className="bg-amber-100 rounded p-3 font-mono text-center text-lg">
                          = {diagonalNormal.toFixed(4)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">1/4矩形（阴影区域）</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <p>上一章特别强调图12中阴影区域对应的1/4矩形。</p>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="bg-white rounded p-2">
                          <strong>面积：</strong><br/>
                          <span className="font-mono">σ₁σ₂ = {(sigma1 * sigma2).toFixed(4)}</span>
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>对角线：</strong><br/>
                          <span className="font-mono">√(σ₁² + σ₂²) = {diagonalNormal.toFixed(4)}</span>
                        </div>
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        这个值是其协方差迹的平方根：√tr(Σ) = √(σ₁² + σ₂²)
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-indigo-700 mb-2 text-sm">矩形边的位置</div>
                    <div className="text-xs text-indigo-600 space-y-2">
                      <p>根据本章有关随机变量线性变换内容，如图12所示：</p>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>三个矩形"长边"所在位置：</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>μ₁ ± σ₁</li>
                          <li>μ₁ ± 2σ₁</li>
                          <li>μ₁ ± 3σ₁</li>
                        </ul>
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>"宽边"所在位置：</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>μ₂ ± σ₂</li>
                          <li>μ₂ ± 2σ₂</li>
                          <li>μ₂ ± 3σ₂</li>
                        </ul>
                      </div>
                      <div className="bg-amber-100 rounded p-2 mt-2">
                        <strong>这并不是巧合！</strong>本节后续将用数学工具加以证明。
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewMode === '主轴矩形' && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                    "主轴"矩形（图13-14）
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">无数个旋转矩形（图13）</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <p>如图13所示，和马氏距离为1的椭圆相切的矩形有<strong>无数个</strong>。</p>
                      <p className="mt-2">
                        观察这些矩形，大家能够发现它们的<strong>顶点位于正圆之上</strong>。
                      </p>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>重要性质：</strong><br/>
                        这意味着这些矩形的<strong>对角线长度相同</strong>，都是<br/>
                        <span className="font-mono">2√(λ₁ + λ₂) = {(2 * diagonalPCA).toFixed(4)}</span>
                      </div>
                      <div className="bg-amber-100 rounded p-2 mt-2 text-[10px]">
                        想要证明这个观察，需要用到矩阵迹的性质，证明留给大家自行完成。
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-indigo-700 mb-2 text-sm">"主轴"矩形（图14）</div>
                    <div className="text-xs text-indigo-600 space-y-2">
                      <p>
                        除了图12中的"正"矩形之外，还有一个"旋转"矩形特别值得我们关注。<br/>
                        这就是图14所示的<strong>"主轴"矩形</strong>。
                      </p>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>为什么叫"主轴"矩形？</strong><br/>
                        因为这个矩形的四条边<strong>平行于椭圆的两条主轴</strong>（长轴、短轴）。
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="font-bold text-green-700 mb-2 text-sm">主轴矩形面积</div>
                      <div className="text-xs text-green-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          面积 = 4√(λ₁λ₂)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;= 4√det(Σ)
                        </div>
                        <div className="bg-green-100 rounded p-3 font-mono text-center text-lg">
                          = {areaPCA.toFixed(4)}
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="font-bold text-blue-700 mb-2 text-sm">对角线长度</div>
                      <div className="text-xs text-blue-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          对角线 = √(λ₁ + λ₂)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= √tr(Λ)
                        </div>
                        <div className="bg-blue-100 rounded p-3 font-mono text-center text-lg">
                          = {diagonalPCA.toFixed(4)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-red-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm">数学工具</div>
                    <div className="text-xs text-red-600">
                      <p>
                        而<strong>特征值分解协方差矩阵</strong>就是获得椭圆主轴方向、长轴长度、短轴长度的数学工具。
                      </p>
                      <div className="bg-white rounded p-3 mt-2">
                        请大家根据上一章内容自行分析图14中和马氏距离为1椭圆相切的"主轴"矩形的几何特征。
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        请大家回忆协方差特征值分解得到的特征值和投影获得的两个分布的<strong>方差、标准差</strong>关系。
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-amber-50 rounded-lg p-4">
                    <div className="font-bold text-amber-700 mb-2 text-sm">两种矩形对比</div>
                    <div className="text-xs text-amber-600">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white rounded p-2">
                          <strong>"正"矩形：</strong><br/>
                          边平行于坐标轴<br/>
                          长宽：2σ₁, 2σ₂
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>"主轴"矩形：</strong><br/>
                          边平行于主轴<br/>
                          长宽：2√λ₁, 2√λ₂
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewMode === '切线' && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                    椭圆切线（图15）
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">绘制旋转矩形的方法</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <p>大家可能好奇如何绘制图13这组旋转矩形。</p>
                      <p className="mt-2">如图15所示，首先，计算椭圆圆心μ和椭圆上任意一点p切线的距离h。</p>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>步骤：</strong>
                        <ol className="list-decimal list-inside mt-1 space-y-1">
                          <li>2h就是矩形一条边长度</li>
                          <li>切线的梯度向量n可以用来定位矩形的旋转角度</li>
                          <li>根据矩形的对角线长度为2√(λ₁+λ₂)，得到矩形另外一条边的长度</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">问题：如何计算h和n？</div>
                    <div className="text-xs text-blue-600">
                      <p>我们在《矩阵力量》第20章介绍过如何求解椭圆切线。</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-purple-50 rounded-lg p-4">
                      <div className="font-bold text-purple-700 mb-2 text-sm">椭圆解析式（公式50）</div>
                      <div className="text-xs text-purple-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          (x - μ)ᵀΣ⁻¹(x - μ) - 1 = 0
                        </div>
                      </div>
                    </div>

                    <div className="bg-indigo-50 rounded-lg p-4">
                      <div className="font-bold text-indigo-700 mb-2 text-sm">点p在椭圆上（公式51）</div>
                      <div className="text-xs text-indigo-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          (p - μ)ᵀΣ⁻¹(p - μ) - 1 = 0
                        </div>
                      </div>
                    </div>

                    <div className="bg-cyan-50 rounded-lg p-4">
                      <div className="font-bold text-cyan-700 mb-2 text-sm">定义函数f(x)（公式52）</div>
                      <div className="text-xs text-cyan-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          f(x) = (x - μ)ᵀΣ⁻¹(x - μ) - 1 = 0
                        </div>
                      </div>
                    </div>

                    <div className="bg-amber-50 rounded-lg p-4">
                      <div className="font-bold text-amber-700 mb-2 text-sm">梯度向量n（公式53-54）</div>
                      <div className="text-xs text-amber-600 space-y-2">
                        <p>f(x)对x求偏导便得到梯度向量n：</p>
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          n = ∇f(x) = 2Σ⁻¹(x - μ)
                        </div>
                        <p className="mt-2">也就是说，图13中椭圆上p点处切线的法向量为：</p>
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          n = 2Σ⁻¹(p - μ)
                        </div>
                        <div className="bg-amber-100 rounded p-2 mt-2 text-[10px]">
                          上式用到了《矩阵力量》第17章的多元微分。
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="font-bold text-green-700 mb-2 text-sm">距离h的计算</div>
                      <div className="text-xs text-green-600 space-y-2">
                        <p>
                          切点p和椭圆圆心μ的距离向量p - μ，对应图13中的绿色箭头。<br/>
                          而距离h就是向量p - μ在梯度向量n上的<strong>标量投影</strong>。
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-slate-100 rounded-lg p-4">
                    <div className="font-bold text-slate-700 mb-2 text-sm">编程练习</div>
                    <div className="text-xs text-slate-600">
                      <p>有了以上推导，请大家自行编写代码绘制图14。</p>
                      <p className="mt-2">《可视之美》一册详细讲解过这段可视化代码。</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>"正"矩形</strong> — 边平行于坐标轴，长宽2σ₁和2σ₂，面积4σ₁σ₂</li>
          <li><strong>"主轴"矩形</strong> — 边平行于椭圆主轴，长宽2√λ₁和2√λ₂，面积4√(λ₁λ₂)</li>
          <li><strong>对角线恒定</strong> — 所有相切矩形的对角线长度相同，等于2√tr(Σ)</li>
          <li><strong>椭圆切线</strong> — 法向量n = 2Σ⁻¹(p - μ)，用于计算旋转矩形</li>
          <li><strong>投影对应</strong> — 矩形边的位置对应μ ± dσ，d=1,2,3</li>
        </ul>
      </div>
    </div>
  );
}
