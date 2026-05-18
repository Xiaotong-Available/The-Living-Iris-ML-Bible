'use client';
import Link from 'next/link';
import MultivariateGaussianProgressionPlay from '@/components/books/book5/viz/MultivariateGaussianProgressionPlay';
import EllipsoidSlicePlay from '@/components/books/book5/viz/EllipsoidSlicePlay';
import EigenDecompositionPlay from '@/components/books/book5/viz/EigenDecompositionPlay';
import EllipseRotationPlay from '@/components/books/book5/viz/EllipseRotationPlay';
import WhiteningTransformPlay from '@/components/books/book5/viz/WhiteningTransformPlay';

export default function Chapter11() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">第11章 多元高斯分布</h1>
          <p className="text-xl text-indigo-100">Multivariate Gaussian Distribution</p>
          <p className="text-sm text-indigo-200 mt-4 italic">
            "数学科学是一个不可分割的有机体，其生命力取决于各部分的联系。"<br/>
            —— 大卫·希尔伯特 (David Hilbert)
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Chapter Introduction */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-8 border-2 border-indigo-300">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4 text-center">🎯 本章导览</h2>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <p className="text-slate-600 leading-relaxed">
                在前两章中，我们学习了<strong>一元高斯分布</strong>和<strong>二元高斯分布</strong>。
                本章将视野扩展到<strong>多元高斯分布</strong>（D维），
                探索如何用<strong>矩阵语言</strong>统一表达任意维度的高斯分布。
                你将看到，几何、代数、概率统计在这里完美结合。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h3 className="font-bold text-indigo-700 mb-3">核心主题</h3>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• 矩阵表示：统一的PDF公式</li>
                  <li>• 协方差矩阵的几何意义</li>
                  <li>• 马氏距离与椭球结构</li>
                  <li>• 特征值分解与PCA</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h3 className="font-bold text-purple-700 mb-3">关键概念</h3>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• 质心向量 μ ∈ ℝᴰ</li>
                  <li>• 协方差矩阵 Σ ∈ ℝᴰˣᴰ</li>
                  <li>• 正定矩阵与可逆性</li>
                  <li>• D维超椭球</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 11.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              11.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">矩阵角度：一元、二元、三元到多元</h2>
              <p className="text-slate-500">Matrix Perspective - From Univariate to Multivariate</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              当我们从一元高斯分布推广到二元、三元甚至更高维时，
              <strong className="text-indigo-600">代数展开式变得极其复杂</strong>。
              本节展示为什么我们需要<strong>矩阵表示</strong>，
              以及如何用统一的矩阵公式表达任意维度的高斯分布。
            </p>
          </div>

          {/* Interactive Component */}
          <MultivariateGaussianProgressionPlay />

          {/* 复杂度对比 */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">📈 代数式复杂度增长</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">一元高斯分布 (D=1)</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    f(x) = (1/√(2πσ²)) · exp(-(x-μ)²/(2σ²))
                  </div>
                  <div className="text-xs mt-2">
                    • <strong>参数数量：</strong>2个 (μ, σ)<br/>
                    • <strong>代数式长度：</strong>简短清晰<br/>
                    • <strong>几何形态：</strong>钟形曲线
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">二元高斯分布 (D=2)</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="font-mono bg-green-50 rounded p-3 text-xs overflow-x-auto">
                    f(x₁,x₂) = 1/(2πσ₁σ₂√(1-ρ²)) · exp(-G(x₁,x₂)/(2(1-ρ²)))<br/>
                    其中 G(x₁,x₂) = ((x₁-μ₁)/σ₁)² + ((x₂-μ₂)/σ₂)² - 2ρ((x₁-μ₁)/σ₁)((x₂-μ₂)/σ₂)
                  </div>
                  <div className="text-xs mt-2">
                    • <strong>参数数量：</strong>5个 (μ₁, μ₂, σ₁, σ₂, ρ)<br/>
                    • <strong>代数式长度：</strong>中等复杂<br/>
                    • <strong>几何形态：</strong>椭圆等高线
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">三元高斯分布 (D=3)</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <div className="bg-purple-50 rounded p-3 text-xs">
                    代数展开式极其复杂，包含：<br/>
                    • x₁², x₂², x₃² 项<br/>
                    • x₁x₂, x₁x₃, x₂x₃ 交叉项<br/>
                    • 涉及 ρ₁,₂, ρ₁,₃, ρ₂,₃ 三个相关系数<br/>
                    • 分母包含复杂的行列式表达式
                  </div>
                  <div className="text-xs mt-2">
                    • <strong>参数数量：</strong>9个 (3个μ + 3个σ + 3个ρ)<br/>
                    • <strong>代数式长度：</strong>极其复杂<br/>
                    • <strong>几何形态：</strong>椭球等值面
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3">四元及更高维 (D≥4)</div>
                <div className="text-sm text-red-600 space-y-2">
                  <div className="bg-red-50 rounded p-3 text-xs">
                    <strong>⚠️ 代数展开式已经完全不够用！</strong><br/>
                    • D=4: 14个参数<br/>
                    • D=5: 20个参数<br/>
                    • D维: D + D(D+1)/2 个参数<br/>
                    • 手写展开式几乎不可能
                  </div>
                  <div className="text-xs mt-2">
                    • <strong>几何形态：</strong>D维超椭球<br/>
                    • <strong>解决方案：</strong>必须使用矩阵表示！
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 统一的矩阵表示 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              统一的矩阵表示
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                幸运的是，<strong>矩阵语言</strong>为我们提供了统一简洁的表达方式，
                无论维度多高，公式形式都保持一致：
              </p>

              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-2">多元高斯分布 PDF</div>
                <div className="font-mono bg-white rounded p-4 text-center space-y-2">
                  <div className="text-sm">
                    f(<strong>x</strong>) = 1/((2π)^(D/2)|<strong>Σ</strong>|^(1/2)) · exp(-½(<strong>x</strong>-<strong>μ</strong>)ᵀ<strong>Σ</strong>⁻¹(<strong>x</strong>-<strong>μ</strong>))
                  </div>
                  <div className="text-xs text-indigo-600 mt-3">
                    或简记为：<strong>χ</strong> ~ N(<strong>μ</strong>, <strong>Σ</strong>)
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">质心向量 μ</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div className="font-mono bg-white rounded p-2">
                      μ = [μ₁, μ₂, ..., μᴰ]ᵀ
                    </div>
                    <div className="mt-2">
                      • D维列向量<br/>
                      • 每个μᵢ是第i维的期望值<br/>
                      • 决定分布中心位置
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">协方差矩阵 Σ</div>
                  <div className="text-green-600 text-xs space-y-1">
                    <div className="font-mono bg-white rounded p-2">
                      Σ = [σᵢⱼ]ᴰˣᴰ
                    </div>
                    <div className="mt-2">
                      • D×D对称正定矩阵<br/>
                      • 对角线：各维度方差<br/>
                      • 非对角线：协方差<br/>
                      • 决定分布形状
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">二次型</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    <div className="font-mono bg-white rounded p-2">
                      d² = (<strong>x</strong>-<strong>μ</strong>)ᵀ<strong>Σ</strong>⁻¹(<strong>x</strong>-<strong>μ</strong>)
                    </div>
                    <div className="mt-2">
                      • 马氏距离的平方<br/>
                      • 标量值<br/>
                      • d=常数 → 等值面<br/>
                      • 椭球/超椭球
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 矩阵表示的优势 */}
          <div className="mt-10 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">✨</span>
              矩阵表示的优势
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">简洁统一</div>
                <div className="text-sm text-green-600 space-y-2">
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• <strong>任意维度：</strong>公式形式完全相同</li>
                    <li>• <strong>易于记忆：</strong>只需记住一个公式</li>
                    <li>• <strong>推广自然：</strong>从2D到100D无缝过渡</li>
                    <li>• <strong>数学优美：</strong>对称性和结构清晰</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-emerald-700 mb-3">计算高效</div>
                <div className="text-sm text-emerald-600 space-y-2">
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• <strong>矩阵运算：</strong>可用高效线性代数库</li>
                    <li>• <strong>并行计算：</strong>矩阵操作易于并行化</li>
                    <li>• <strong>数值稳定：</strong>成熟算法保证精度</li>
                    <li>• <strong>工程实现：</strong>numpy, scipy等直接支持</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-blue-700 mb-3">理论深刻</div>
              <div className="text-sm text-blue-600">
                <ul className="text-xs space-y-1 ml-4">
                  <li>• <strong>几何意义：</strong>协方差矩阵刻画椭球形状和方向</li>
                  <li>• <strong>特征值分解：</strong>揭示椭球主轴（PCA基础）</li>
                  <li>• <strong>马氏距离：</strong>考虑相关性的距离度量</li>
                  <li>• <strong>线性变换：</strong>易于理解和应用变换</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 降维验证 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔍</span>
              降维验证：多元 → 一元/二元
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                为了验证矩阵表示的正确性，我们可以将D维公式特化到D=1和D=2的情况：
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">多元 → 一元 (D=1)</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div>质心：μ = [μ]</div>
                    <div>协方差：Σ = [σ²]</div>
                    <div>行列式：|Σ| = σ²</div>
                    <div>逆矩阵：Σ⁻¹ = [1/σ²]</div>
                    <div className="mt-2 bg-white rounded p-2 font-mono">
                      二次型：(x-μ)ᵀΣ⁻¹(x-μ) = (x-μ)²/σ²
                    </div>
                    <div className="mt-2 text-blue-500">
                      ✓ 完全对应一元高斯分布！
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">多元 → 二元 (D=2)</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <div>质心：μ = [μ₁, μ₂]ᵀ</div>
                    <div>协方差：Σ = [[σ₁², ρσ₁σ₂], [ρσ₁σ₂, σ₂²]]</div>
                    <div>行列式：|Σ| = σ₁²σ₂²(1-ρ²)</div>
                    <div className="mt-2 bg-white rounded p-2 font-mono text-xs">
                      展开二次型得到第10章的G(x₁,x₂)
                    </div>
                    <div className="mt-2 text-green-500">
                      ✓ 完全对应二元高斯分布！
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-purple-700 mb-2">✓ 一致性验证</div>
                <div className="text-purple-600 text-xs">
                  矩阵表示在D=1和D=2时完全退化为我们之前学过的公式，
                  证明了矩阵表示的<strong>一致性和正确性</strong>。
                  这增强了我们对高维情况的信心！
                </div>
              </div>
            </div>
          </div>

          {/* 正定矩阵的重要性 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">协方差矩阵必须正定</h4>
                <div className="text-amber-900/80 text-sm space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong className="text-amber-700">正定矩阵的要求：</strong>
                    <ul className="text-xs mt-1 ml-4 space-y-1">
                      <li>• <strong>对称：</strong>Σ = Σᵀ（协方差矩阵天然对称）</li>
                      <li>• <strong>正定：</strong>所有特征值 &gt; 0</li>
                      <li>• <strong>可逆：</strong>|Σ| ≠ 0，存在Σ⁻¹</li>
                      <li>• <strong>非奇异：</strong>各维度之间无完全线性相关</li>
                    </ul>
                  </div>
                  <div className="bg-amber-100 rounded p-3 mt-2">
                    <strong>如果Σ半正定（|Σ|=0）：</strong><br/>
                    • PDF分母为0，无定义<br/>
                    • 说明存在线性相关（如二元时ρ=±1）<br/>
                    • 实际维度小于名义维度<br/>
                    • 需要降维或重新选择特征
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 11.1 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">维度递增</div>
                <div className="text-xs text-slate-600">
                  • 1D: 钟形曲线<br/>
                  • 2D: 椭圆<br/>
                  • 3D: 椭球<br/>
                  • D维: 超椭球<br/>
                  • 代数式爆炸增长
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">矩阵表示</div>
                <div className="text-xs text-slate-600">
                  • 统一简洁的公式<br/>
                  • 任意维度形式相同<br/>
                  • 质心向量 μ<br/>
                  • 协方差矩阵 Σ<br/>
                  • 二次型 dᵀΣ⁻¹d
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">正定性</div>
                <div className="text-xs text-slate-600">
                  • Σ必须正定<br/>
                  • |Σ| &gt; 0<br/>
                  • 存在Σ⁻¹<br/>
                  • 无线性相关<br/>
                  • PDF才有定义
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 11.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              11.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">高斯分布：椭圆、椭球、超椭球</h2>
              <p className="text-slate-500">Ellipse, Ellipsoid, and Hyper-ellipsoid</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              高斯分布是<strong className="text-purple-600">椭圆分布</strong>的一种特殊形式。
              本节深入探索高斯分布的几何结构：
              二元高斯的<strong>椭圆</strong>、三元高斯的<strong>椭球</strong>、
              以及高维高斯的<strong>超椭球</strong>。
            </p>
          </div>

          {/* Interactive Component */}
          <EllipsoidSlicePlay />

          {/* 椭圆分布家族 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">⭐ 椭圆分布家族</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="font-bold text-purple-700 mb-3">椭圆分布的一般形式</div>
              <div className="text-sm text-purple-600 space-y-2">
                <div className="font-mono bg-purple-50 rounded p-3 text-center text-xs">
                  f<sub>Ellipse</sub>(<strong>x</strong>) = k · g((<strong>x</strong>-<strong>μ</strong>)ᵀ<strong>Σ</strong>⁻¹(<strong>x</strong>-<strong>μ</strong>))
                </div>
                <div className="text-xs mt-2">
                  • <strong>k：</strong>归一化常数<br/>
                  • <strong>g(·)：</strong>生成函数，决定分布的具体形式<br/>
                  • <strong>(<strong>x</strong>-<strong>μ</strong>)ᵀ<strong>Σ</strong>⁻¹(<strong>x</strong>-<strong>μ</strong>)：</strong>马氏距离平方
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">高斯分布</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <div className="text-xs">
                    生成函数：g(u) = exp(-u/2)
                  </div>
                  <div className="bg-indigo-50 rounded p-2 text-xs">
                    最常见的椭圆分布<br/>
                    具有最大熵性质<br/>
                    中心极限定理保证
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">其他椭圆分布</div>
                <div className="text-sm text-green-600 space-y-1">
                  <div className="text-xs">
                    • <strong>学生t-分布：</strong>重尾分布<br/>
                    • <strong>逻辑分布：</strong>S形CDF<br/>
                    • <strong>拉普拉斯分布：</strong>双指数分布
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 二元高斯分布的椭圆结构 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⭕</span>
              二元高斯分布：椭圆结构详解
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                回顾第10章介绍的二元高斯分布椭圆结构，
                本节进一步揭示椭圆的几何要素及其统计意义：
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">椭圆中心 O</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div>• 对应质心 <strong>μ</strong> = (μ₁, μ₂)</div>
                    <div>• 二维随机变量的期望值</div>
                    <div>• 决定椭圆在平面上的位置</div>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2">±σ 标准差矩形</div>
                  <div className="text-amber-600 text-xs space-y-1">
                    <div>• 宽度：2σ₁（X₁的标准差）</div>
                    <div>• 高度：2σ₂（X₂的标准差）</div>
                    <div>• 椭圆与矩形相切于4点</div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">切点 A, B, C, D</div>
                <div className="text-green-600 text-xs space-y-1">
                  <div>• 椭圆与±σ矩形的4个切点</div>
                  <div>• 对角线AC：在给定X₂条件下X₁的条件期望E[X₁|X₂]</div>
                  <div>• 对角线BD：在给定X₁条件下X₂的条件期望E[X₂|X₁]</div>
                  <div>• 这是第12章条件分布的几何体现</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-700 mb-2">长轴 EG</div>
                  <div className="text-red-600 text-xs space-y-1">
                    <div>• 通过椭圆中心O的<strong>最长</strong>线段</div>
                    <div>• 方向：第一特征向量方向</div>
                    <div>• 长度：与最大特征值相关</div>
                    <div>• 即<strong>第一主成分方向</strong>（PCA）</div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-700 mb-2">短轴 FH</div>
                  <div className="text-red-600 text-xs space-y-1">
                    <div>• 通过椭圆中心O的<strong>最短</strong>线段</div>
                    <div>• 方向：第二特征向量方向</div>
                    <div>• 长度：与最小特征值相关</div>
                    <div>• 即<strong>第二主成分方向</strong>（PCA）</div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-purple-700 mb-2">🔑 关键发现</div>
                <div className="text-purple-600 text-xs">
                  <strong>长轴和短轴的长度、角度需要通过协方差矩阵的特征值分解获得！</strong><br/>
                  这就是下一节（11.3）要讨论的内容，也是主成分分析（PCA）的理论基础。
                </div>
              </div>
            </div>
          </div>

          {/* 三元高斯分布的椭球 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎾</span>
              三元高斯分布：椭球与切片可视化
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">椭球嵌套结构</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>
                    三元高斯分布的PDF几何图形是一层层"<strong>嵌套</strong>"的椭球。
                    不同的马氏距离d对应不同的椭球等值面。
                  </p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• d = 1：内层椭球，包含约68%的概率质量</li>
                    <li>• d = 2：中层椭球，包含约95%的概率质量</li>
                    <li>• d = 3：外层椭球，包含约99.7%的概率质量</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">"切片"可视化方案</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    为了在二维平面上观察三维椭球，我们采用<strong>"切片"</strong>方法：
                  </p>
                  <div className="bg-purple-50 rounded p-3 text-xs">
                    <div>固定 x₃ = c，观察 f(x₁, x₂, x₃=c) 在 x₁-x₂ 平面的等高线</div>
                    <div className="mt-2">
                      • 单位矩阵Σ=I → 切片是正圆<br/>
                      • 对角矩阵 → 切片是正椭圆（轴对齐）<br/>
                      • 一般正定矩阵 → 切片是旋转椭圆
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">边缘分布可视化</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>三元高斯分布有3个二元边缘分布：</p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• f<sub>X₁,X₂</sub>(x₁, x₂)：积掉X₃</li>
                    <li>• f<sub>X₁,X₃</sub>(x₁, x₃)：积掉X₂</li>
                    <li>• f<sub>X₂,X₃</sub>(x₂, x₃)：积掉X₁</li>
                  </ul>
                  <div className="mt-2 text-xs">
                    这展示了协方差矩阵的<strong>分块结构</strong>，第12、13章将详细讨论。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 协方差矩阵类型对比 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              协方差矩阵类型与几何形态
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">单位矩阵 Σ = I</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      [[1, 0, 0],<br/>
                      &nbsp;[0, 1, 0],<br/>
                      &nbsp;[0, 0, 1]]
                    </div>
                    <div>
                      • 各维度独立<br/>
                      • 方差均为1<br/>
                      • 切片是<strong>正圆</strong><br/>
                      • 椭球是<strong>球体</strong>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">对角矩阵</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      [[σ₁², 0, 0],<br/>
                      &nbsp;[0, σ₂², 0],<br/>
                      &nbsp;[0, 0, σ₃²]]
                    </div>
                    <div>
                      • 各维度独立<br/>
                      • 方差不同<br/>
                      • 切片是<strong>正椭圆</strong><br/>
                      • 轴对齐坐标轴
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">一般正定矩阵</div>
                  <div className="text-purple-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      [[σ₁², σ₁₂, σ₁₃],<br/>
                      &nbsp;[σ₁₂, σ₂², σ₂₃],<br/>
                      &nbsp;[σ₁₃, σ₂₃, σ₃²]]
                    </div>
                    <div>
                      • 维度间相关<br/>
                      • 非对角元≠0<br/>
                      • 切片是<strong>旋转椭圆</strong><br/>
                      • 轴不对齐坐标轴
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-amber-700 mb-2">观察要点</div>
                <div className="text-amber-600 text-xs space-y-1">
                  <div>• <strong>对角元素（方差）：</strong>控制各方向的延展程度</div>
                  <div>• <strong>非对角元素（协方差）：</strong>控制旋转和倾斜</div>
                  <div>• <strong>特征值：</strong>决定椭球主轴长度</div>
                  <div>• <strong>特征向量：</strong>决定椭球主轴方向</div>
                </div>
              </div>
            </div>
          </div>

          {/* 从二维到高维 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🚀</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">维度推广：超椭球</h4>
                <div className="text-green-900/80 text-sm space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong className="text-green-700">D维高斯分布的等值面</strong>
                    <ul className="text-xs mt-1 ml-4 space-y-1">
                      <li>• D=1: 两个点（±σ）</li>
                      <li>• D=2: 椭圆</li>
                      <li>• D=3: 椭球</li>
                      <li>• D≥4: D维超椭球（无法直接可视化）</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong className="text-green-700">统一的数学描述</strong>
                    <ul className="text-xs mt-1 ml-4 space-y-1">
                      <li>• 马氏距离 d = 常数</li>
                      <li>• (<strong>x</strong>-<strong>μ</strong>)ᵀ<strong>Σ</strong>⁻¹(<strong>x</strong>-<strong>μ</strong>) = d²</li>
                      <li>• 无论维度多高，公式形式相同</li>
                      <li>• 矩阵表示的威力再次体现</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 11.2 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">椭圆分布</div>
                <div className="text-xs text-slate-600">
                  • 高斯是特殊椭圆分布<br/>
                  • 生成函数g(u)=exp(-u/2)<br/>
                  • t分布、逻辑分布也属于<br/>
                  • 统一的数学框架
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">椭圆结构</div>
                <div className="text-xs text-slate-600">
                  • 中心O：质心μ<br/>
                  • ±σ矩形：4个切点<br/>
                  • 对角线：条件期望<br/>
                  • 长短轴：特征值分解
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">椭球切片</div>
                <div className="text-xs text-slate-600">
                  • 三元：嵌套椭球<br/>
                  • 切片可视化方案<br/>
                  • 协方差类型→形状<br/>
                  • D维超椭球
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 11.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              11.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">解剖多元高斯分布PDF</h2>
              <p className="text-slate-500">Decomposing Multivariate Gaussian PDF</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节深入<strong className="text-indigo-600">解剖多元高斯分布PDF</strong>，
              通过<strong>"平移 → 旋转 → 缩放"</strong>三步变换，
              将任意旋转椭圆<strong>N(μ, Σ)</strong>转换为单位圆<strong>N(0, I)</strong>。
              这个过程揭示了协方差矩阵的几何意义，也是PCA的理论基础。
            </p>
          </div>

          {/* Interactive Component */}
          <EigenDecompositionPlay />

          {/* 特征值分解协方差矩阵 */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">⭐ 特征值分解协方差矩阵</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">谱分解（特征值分解）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>协方差矩阵<strong>Σ</strong>为对称矩阵，对其谱分解得到：</p>
                  <div className="font-mono bg-indigo-50 rounded p-3 text-center text-xs">
                    <strong>Σ</strong> = <strong>V</strong><strong>Λ</strong><strong>V</strong>ᵀ
                  </div>
                  <div className="text-xs mt-2">
                    • <strong>V</strong>: 特征向量矩阵（正交矩阵，VᵀV = VVᵀ = I）<br/>
                    • <strong>Λ</strong>: 特征值矩阵（对角矩阵，对角元素为λ₁, λ₂, ..., λᴰ）<br/>
                    • <strong>V</strong>的列向量：特征向量v₁, v₂, ..., vᴰ
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">逆矩阵的特征值分解</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>如果<strong>Σ</strong>正定，利用特征值分解可以得到：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs space-y-1">
                    <div><strong>Σ</strong>⁻¹ = <strong>V</strong><strong>Λ</strong>⁻¹<strong>V</strong>ᵀ</div>
                    <div><strong>Σ</strong>^(-1/2) = <strong>V</strong><strong>Λ</strong>^(-1/2)<strong>V</strong>ᵀ</div>
                  </div>
                  <div className="text-xs mt-2">
                    这是后续变换的关键！
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 平移 → 旋转 → 缩放 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              三步变换：平移 → 旋转 → 缩放
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                通过特征值分解，我们可以将二次型<strong>(<strong>x</strong>-<strong>μ</strong>)ᵀ<strong>Σ</strong>⁻¹(<strong>x</strong>-<strong>μ</strong>)</strong>
                拆解为三步几何变换：
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">步骤1: 平移（去均值）</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      <strong>x</strong>_c = <strong>x</strong> - <strong>μ</strong>
                    </div>
                    <div>
                      • 将中心从<strong>μ</strong>平移到原点<br/>
                      • N(<strong>μ</strong>, <strong>Σ</strong>) → N(0, <strong>Σ</strong>)<br/>
                      • 中心化过程<br/>
                      • 不改变形状
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">步骤2: 旋转（对齐）</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      <strong>y</strong> = <strong>V</strong>ᵀ(<strong>x</strong> - <strong>μ</strong>)
                    </div>
                    <div>
                      • 旋转使主轴对齐坐标轴<br/>
                      • N(0, <strong>Σ</strong>) → N(0, <strong>Λ</strong>)<br/>
                      • 旋转椭圆 → 正椭圆<br/>
                      • "拨开云雾"
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">步骤3: 缩放（标准化）</div>
                  <div className="text-purple-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      <strong>z</strong> = <strong>Λ</strong>^(-1/2)<strong>V</strong>ᵀ(<strong>x</strong> - <strong>μ</strong>)
                    </div>
                    <div>
                      • 缩放使半轴长度为1<br/>
                      • N(0, <strong>Λ</strong>) → N(0, <strong>I</strong>)<br/>
                      • 正椭圆 → 单位圆<br/>
                      • 独立同分布（IID）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-amber-700 mb-2">完整变换公式</div>
                <div className="text-amber-600 text-xs font-mono space-y-1">
                  <div><strong>z</strong> = <strong>Λ</strong>^(-1/2)<strong>V</strong>ᵀ(<strong>x</strong> - <strong>μ</strong>)</div>
                  <div className="mt-2 text-amber-700">其中 ||<strong>z</strong>|| 就是"整体Z分数"（马氏距离）</div>
                </div>
              </div>
            </div>
          </div>

          {/* 逆变换：缩放 → 旋转 → 平移 */}
          <div className="mt-10 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">↩️</span>
              逆变换：从单位圆生成旋转椭圆
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">生成高斯随机数</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>反向来看，我们可以通过<strong>"缩放 → 旋转 → 平移"</strong>
                    把标准正态随机数转换为任意多元高斯随机数：</p>
                  <div className="font-mono bg-green-50 rounded p-3 text-center text-xs">
                    <strong>x</strong> = <strong>V</strong><strong>Λ</strong>^(1/2)<strong>z</strong> + <strong>μ</strong>
                  </div>
                  <div className="text-xs mt-2">
                    • <strong>z</strong> ~ N(0, I): 从标准正态分布采样<br/>
                    • <strong>Λ</strong>^(1/2)<strong>z</strong>: 缩放（拉伸各方向）<br/>
                    • <strong>V</strong><strong>Λ</strong>^(1/2)<strong>z</strong>: 旋转（调整角度）<br/>
                    • <strong>V</strong><strong>Λ</strong>^(1/2)<strong>z</strong> + <strong>μ</strong>: 平移（移动中心）<br/>
                    • 最终得到 <strong>x</strong> ~ N(<strong>μ</strong>, <strong>Σ</strong>)
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-emerald-700 mb-3">实际应用</div>
                <div className="text-sm text-emerald-600">
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• <strong>随机数生成：</strong>从N(0,I)生成N(μ,Σ)的样本</li>
                    <li>• <strong>数据增强：</strong>生成符合特定协方差的合成数据</li>
                    <li>• <strong>蒙特卡洛模拟：</strong>模拟多元高斯过程</li>
                    <li>• <strong>变分自编码器（VAE）：</strong>重参数化技巧的基础</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 马氏距离 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              马氏距离：考虑协方差的距离度量
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                通过上述变换，我们可以清楚地看到<strong>马氏距离</strong>的几何意义：
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-2">马氏距离公式</div>
                <div className="text-indigo-600 text-xs space-y-2">
                  <div className="font-mono bg-white rounded p-3">
                    d = √((<strong>x</strong>-<strong>μ</strong>)ᵀ<strong>Σ</strong>⁻¹(<strong>x</strong>-<strong>μ</strong>))
                  </div>
                  <div className="mt-2">
                    = ||<strong>Λ</strong>^(-1/2)<strong>V</strong>ᵀ(<strong>x</strong>-<strong>μ</strong>)||<br/>
                    = ||<strong>z</strong>||
                  </div>
                  <div className="text-indigo-500 mt-2">
                    <strong>马氏距离就是变换后的欧氏距离！</strong>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-700 mb-2">欧氏距离</div>
                  <div className="text-red-600 text-xs space-y-1">
                    <div>• 不考虑数据分布</div>
                    <div>• 各维度权重相同</div>
                    <div>• 等高线是正圆</div>
                    <div>• 适用于独立同方差</div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">马氏距离</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div>• 考虑数据分布</div>
                    <div>• 引入协方差矩阵<strong>Σ</strong></div>
                    <div>• 等高线是旋转椭圆</div>
                    <div>• 自动标准化，无量纲</div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-purple-700 mb-2">独特之处</div>
                <div className="text-purple-600 text-xs space-y-1">
                  <div>• <strong>无量纲：</strong>自动标准化各维度，不受单位影响</div>
                  <div>• <strong>考虑相关性：</strong>通过<strong>Σ</strong>⁻¹考虑各维度间的相关性</div>
                  <div>• <strong>各向同性：</strong>变换后各方向"公平对待"</div>
                  <div>• <strong>异常检测：</strong>马氏距离大的点是outlier</div>
                </div>
              </div>
            </div>
          </div>

          {/* 高斯函数：从距离到概率 */}
          <div className="mt-10 bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-6 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📈</span>
              高斯函数：从距离到概率
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">距离 → 亲近度</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <p>将马氏距离d代入多元高斯分布PDF：</p>
                  <div className="font-mono bg-pink-50 rounded p-3 text-xs">
                    f(<strong>x</strong>) = 1/((2π)^(D/2)|<strong>Σ</strong>|^(1/2)) · exp(-d²/2)
                  </div>
                  <div className="text-xs mt-2">
                    <strong>exp(-d²/2)</strong> 把"距离度量"转化成"亲近度"：<br/>
                    • d = 0（质心处）: exp(0) = 1（最大）<br/>
                    • d 增大: exp(-d²/2) 快速衰减<br/>
                    • d → ∞: exp(-d²/2) → 0
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-rose-700 mb-3">分母：归一化</div>
                <div className="text-sm text-rose-600 space-y-2">
                  <p>分母中的两个因子保证概率密度函数积分为1：</p>
                  <div className="text-xs space-y-2">
                    <div className="bg-rose-50 rounded p-2">
                      <strong>(2π)^(D/2)：</strong>标准正态分布的归一化常数
                    </div>
                    <div className="bg-rose-50 rounded p-2">
                      <strong>|<strong>Σ</strong>|^(1/2)：</strong>体积缩放因子<br/>
                      • |<strong>Σ</strong>|^(1/2) = |<strong>Λ</strong>|^(1/2) = √(λ₁λ₂...λᴰ)<br/>
                      • "缩放"步骤带来的体积变化<br/>
                      • 平移和旋转不影响体积
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 椭圆等高线的双重含义 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">椭圆等高线的双重含义</h4>
                <div className="text-amber-900/80 text-sm space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong className="text-amber-700">含义1: 马氏距离等高线</strong>
                    <div className="text-xs mt-1">
                      • 方程: (<strong>x</strong>-<strong>μ</strong>)ᵀ<strong>Σ</strong>⁻¹(<strong>x</strong>-<strong>μ</strong>) = d²<br/>
                      • 表示所有到质心马氏距离为d的点<br/>
                      • 开口朝上的锥面
                    </div>
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong className="text-amber-700">含义2: 概率密度等高线</strong>
                    <div className="text-xs mt-1">
                      • 方程: f(<strong>x</strong>) = c（某个概率密度值）<br/>
                      • 通过exp(-d²/2)将马氏距离转为概率密度<br/>
                      • 钟形曲面
                    </div>
                  </div>
                  <div className="bg-amber-100 rounded p-3 mt-2">
                    <strong>请注意区分！</strong>两种等高线形状都是椭圆，但含义不同。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 11.3 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">三步变换</div>
                <div className="text-xs text-slate-600">
                  • 平移: <strong>x</strong>-<strong>μ</strong><br/>
                  • 旋转: <strong>V</strong>ᵀ<br/>
                  • 缩放: <strong>Λ</strong>^(-1/2)<br/>
                  • 旋转椭圆→单位圆<br/>
                  • N(<strong>μ</strong>,<strong>Σ</strong>)→N(0,I)
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">马氏距离</div>
                <div className="text-xs text-slate-600">
                  • d = ||<strong>z</strong>||<br/>
                  • 考虑协方差<br/>
                  • 无量纲量<br/>
                  • 变换后的欧氏距离<br/>
                  • 异常检测应用
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">高斯函数</div>
                <div className="text-xs text-slate-600">
                  • exp(-d²/2)<br/>
                  • 距离→亲近度<br/>
                  • 分母归一化<br/>
                  • 体积缩放|<strong>Σ</strong>|^(1/2)<br/>
                  • 概率密度值
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 11.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              11.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">平移 → 旋转</h2>
              <p className="text-slate-500">Translate → Rotate</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节专注于<strong className="text-cyan-600">二元高斯分布</strong>的特征值分解，
              深入探讨<strong>椭圆旋转角度</strong>、<strong>长轴短轴</strong>与特征值、特征向量的关系。
              通过<strong>"平移 → 旋转"</strong>两步变换，
              我们将旋转椭圆转换为正椭圆，为PCA提供几何直觉。
            </p>
          </div>

          {/* Interactive Component */}
          <EllipseRotationPlay />

          {/* 特征值分解二元协方差矩阵 */}
          <div className="mt-10 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">⭐ 二元协方差矩阵的特征值分解</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">2×2 协方差矩阵</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <div className="font-mono bg-cyan-50 rounded p-3 text-xs">
                    Σ = [[σ₁², ρσ₁σ₂], [ρσ₁σ₂, σ₂²]]
                  </div>
                  <div className="text-xs mt-2">
                    特征值和特征向量关系：<br/>
                    • Σv₁ = λ₁v₁<br/>
                    • Σv₂ = λ₂v₂<br/>
                    • 可以写成矩阵形式：ΣV = VΛ 或 Σ = VΛVᵀ
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-5 shadow-sm">
                  <div className="font-bold text-blue-700 mb-3">特征值公式</div>
                  <div className="text-sm text-blue-600 space-y-2">
                    <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                      λ₁,₂ = (σ₁²+σ₂²)/2 ± √Δ
                    </div>
                    <div className="text-xs mt-2">
                      其中判别式：<br/>
                      Δ = ((σ₁²-σ₂²)/2)² + (ρσ₁σ₂)²
                    </div>
                    <div className="text-blue-500 mt-2">
                      • λ₁ ≥ λ₂（λ₁对应长轴）<br/>
                      • 当ρ=0且σ₁=σ₂时，λ₁=λ₂（正圆）
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-5 shadow-sm">
                  <div className="font-bold text-purple-700 mb-3">特征向量</div>
                  <div className="text-sm text-purple-600 space-y-2">
                    <div className="text-xs">
                      特征向量给出椭圆主轴方向：
                    </div>
                    <div className="bg-purple-50 rounded p-2 text-xs">
                      • <strong>v₁</strong>: 长轴方向（第一主成分）<br/>
                      • <strong>v₂</strong>: 短轴方向（第二主成分）<br/>
                      • v₁ ⊥ v₂（正交）
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 长轴、短轴 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              长轴、短轴与特征值的关系
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                二元高斯分布PDF的等高线是椭圆。
                椭圆的<strong>长轴</strong>和<strong>短轴</strong>长度直接由特征值决定：
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-700 mb-2">长轴（半长轴）</div>
                  <div className="text-red-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      半长轴长度 = √λ₁
                    </div>
                    <div>
                      • 对应<strong>最大特征值</strong>λ₁<br/>
                      • 方向：特征向量v₁<br/>
                      • 投影方差最大<br/>
                      • 第一主成分方向
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">短轴（半短轴）</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      半短轴长度 = √λ₂
                    </div>
                    <div>
                      • 对应<strong>最小特征值</strong>λ₂<br/>
                      • 方向：特征向量v₂<br/>
                      • 投影方差最小<br/>
                      • 第二主成分方向
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-green-700 mb-2">投影到主轴方向</div>
                <div className="text-green-600 text-xs space-y-1">
                  <div>将(X₁, X₂)投影到特征向量方向：</div>
                  <div className="bg-white rounded p-2 mt-1">
                    • 投影到v₁：Y₁ = (X-μ)ᵀv₁，var(Y₁) = λ₁，std(Y₁) = √λ₁<br/>
                    • 投影到v₂：Y₂ = (X-μ)ᵀv₂，var(Y₂) = λ₂，std(Y₂) = √λ₂<br/>
                    • <strong>向v₁投影得到的随机变量方差最大</strong>（PCA核心思想）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 椭圆旋转角度 */}
          <div className="mt-10 bg-gradient-to-r from-orange-100 to-amber-100 rounded-2xl p-6 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔄</span>
              椭圆旋转角度公式
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-orange-700 mb-3">旋转角度θ</div>
                <div className="text-sm text-orange-600 space-y-2">
                  <p>椭圆的旋转角度由σ₁, σ₂和ρ共同决定：</p>
                  <div className="font-mono bg-orange-50 rounded p-3 text-center text-xs">
                    θ = ½ · arctan(2ρσ₁σ₂ / (σ₁² - σ₂²))
                  </div>
                  <div className="text-xs mt-2">
                    这个角度描述了椭圆长轴相对于x₁轴的旋转角度
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-blue-700 mb-2 text-sm">特例1: σ₁ = σ₂</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div>当两个标准差相等时：</div>
                    <div className="bg-blue-50 rounded p-2 mt-1">
                      • ρ &gt; 0: θ = 45°<br/>
                      • ρ &lt; 0: θ = -45°<br/>
                      • ρ = 0: θ未定义（正圆）
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-green-700 mb-2 text-sm">特例2: ρ = 0</div>
                  <div className="text-green-600 text-xs space-y-1">
                    <div>当不相关时：</div>
                    <div className="bg-green-50 rounded p-2 mt-1">
                      • θ = 0°<br/>
                      • 椭圆轴对齐坐标轴<br/>
                      • 正椭圆<br/>
                      • X₁和X₂独立
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-purple-700 mb-2 text-sm">一般情况</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    <div>θ由三个参数共同影响：</div>
                    <div className="bg-purple-50 rounded p-2 mt-1">
                      • σ₁, σ₂: 形状<br/>
                      • ρ: 相关性<br/>
                      • θ ∈ (-90°, 90°)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 特征值的性质 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              特征值的重要性质
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 rounded-lg p-4">
                  <div className="font-bold text-indigo-700 mb-2">特征值之和 = 迹</div>
                  <div className="text-indigo-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      λ₁ + λ₂ = σ₁² + σ₂²
                    </div>
                    <div className="mt-2">
                      • 特征值之和 = 原矩阵的迹<br/>
                      • tr(Σ) = tr(Λ)<br/>
                      • 总方差守恒<br/>
                      • 《矩阵力量》特征值分解理论
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-700 mb-2">特征值之积 = 行列式</div>
                  <div className="text-pink-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      λ₁ · λ₂ = |Σ| = σ₁²σ₂²(1-ρ²)
                    </div>
                    <div className="mt-2">
                      • 特征值之积 = 行列式值<br/>
                      • det(Σ) = det(Λ)<br/>
                      • 体积/面积缩放因子<br/>
                      • 当ρ→±1时，|Σ|→0（奇异）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-purple-700 mb-2">谱分解</div>
                <div className="text-purple-600 text-xs space-y-2">
                  <p>协方差矩阵可以写成特征值和特征向量的外积和：</p>
                  <div className="font-mono bg-white rounded p-3">
                    Σ = VΛVᵀ = λ₁v₁v₁ᵀ + λ₂v₂v₂ᵀ
                  </div>
                  <div className="mt-2">
                    • 第一项λ₁v₁v₁ᵀ：长轴方向的贡献<br/>
                    • 第二项λ₂v₂v₂ᵀ：短轴方向的贡献<br/>
                    • 下一章（第12章）将继续这一话题
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 平移 → 旋转变换 */}
          <div className="mt-10 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔄</span>
              平移 → 旋转：两步变换
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">变换公式</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="font-mono bg-green-50 rounded p-3 text-center text-xs">
                    <strong>y</strong> = Vᵀ(<strong>x</strong> - <strong>μ</strong>)
                  </div>
                  <div className="text-xs mt-2">
                    • 步骤1：<strong>x</strong> - <strong>μ</strong>（平移到原点，去均值）<br/>
                    • 步骤2：Vᵀ（旋转，使主轴对齐坐标轴）<br/>
                    • 结果：旋转椭圆 → 正椭圆
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-emerald-700 mb-3">二次型简化</div>
                <div className="text-sm text-emerald-600 space-y-2">
                  <p>经过平移和旋转后，二次型变为：</p>
                  <div className="font-mono bg-emerald-50 rounded p-3 text-xs">
                    (<strong>x</strong>-<strong>μ</strong>)ᵀΣ⁻¹(<strong>x</strong>-<strong>μ</strong>) = <strong>y</strong>ᵀΛ⁻¹<strong>y</strong> = y₁²/λ₁ + y₂²/λ₂
                  </div>
                  <div className="text-xs mt-2">
                    当上式=1时，这是一个中心在原点的<strong>正椭圆</strong>：<br/>
                    • 半长轴：√λ₁（沿y₁方向）<br/>
                    • 半短轴：√λ₂（沿y₂方向）<br/>
                    • 平移和旋转不改变椭圆的几何尺寸
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-teal-700 mb-3">逆变换</div>
                <div className="text-sm text-teal-600 space-y-2">
                  <p>反过来，可以从<strong>y</strong>恢复<strong>x</strong>：</p>
                  <div className="font-mono bg-teal-50 rounded p-3 text-center text-xs">
                    <strong>x</strong> = V<strong>y</strong> + <strong>μ</strong>
                  </div>
                  <div className="text-xs mt-2">
                    • 先旋转：V<strong>y</strong>（从正椭圆到旋转椭圆）<br/>
                    • 再平移：+<strong>μ</strong>（从原点移到质心）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Y1和Y2的独立性 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✨</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">Y₁和Y₂独立！</h4>
                <div className="text-amber-900/80 text-sm space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong className="text-amber-700">旋转后的随机变量</strong>
                    <div className="text-xs mt-1">
                      经过y = Vᵀ(x-μ)变换后，得到的二元随机变量(Y₁, Y₂)：<br/>
                      • Y₁ ~ N(0, λ₁)<br/>
                      • Y₂ ~ N(0, λ₂)<br/>
                      • <strong>Y₁和Y₂独立！</strong><br/>
                      • 协方差矩阵为对角矩阵Λ
                    </div>
                  </div>
                  <div className="bg-amber-100 rounded p-3 mt-2">
                    <strong>几何意义：</strong>旋转消除了相关性，将旋转椭圆变为正椭圆，<br/>
                    对应的随机变量从相关变为独立。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 11.4 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">特征值分解</div>
                <div className="text-xs text-slate-600">
                  • λ₁,₂ = (σ₁²+σ₂²)/2 ± √Δ<br/>
                  • √λ₁: 半长轴长度<br/>
                  • √λ₂: 半短轴长度<br/>
                  • v₁, v₂: 主轴方向<br/>
                  • 投影方差最大/最小
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">旋转角度</div>
                <div className="text-xs text-slate-600">
                  • θ=½arctan(2ρσ₁σ₂/(σ₁²-σ₂²))<br/>
                  • σ₁=σ₂且ρ&gt;0 → θ=45°<br/>
                  • σ₁=σ₂且ρ&lt;0 → θ=-45°<br/>
                  • ρ=0 → θ=0°（正椭圆）<br/>
                  • 由σ₁,σ₂,ρ共同决定
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">平移旋转</div>
                <div className="text-xs text-slate-600">
                  • y = Vᵀ(x-μ)<br/>
                  • 旋转椭圆→正椭圆<br/>
                  • Y₁, Y₂独立<br/>
                  • 协方差变对角<br/>
                  • 几何尺寸不变
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 11.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              11.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">平移 → 旋转 → 缩放</h2>
              <p className="text-slate-500">Translate → Rotate → Scale: Complete Whitening</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节完成<strong className="text-green-600">完整的三步变换</strong>，
              在11.4节"平移→旋转"的基础上，
              增加<strong>"缩放"</strong>步骤，
              最终将任意旋转椭圆<strong>N(μ, Σ)</strong>变换为<strong>单位圆N(0, I)</strong>。
              这个过程称为<strong>数据白化（Whitening）</strong>，
              在机器学习中有广泛应用。
            </p>
          </div>

          {/* Interactive Component */}
          <WhiteningTransformPlay />

          {/* 完整三步变换公式 */}
          <div className="mt-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">⭐ 完整三步变换：平移 → 旋转 → 缩放</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">变换公式（教材公式52）</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="font-mono bg-green-50 rounded p-3 text-center text-xs">
                    <strong>z</strong> = Λ^(-1/2)Vᵀ(<strong>x</strong> - <strong>μ</strong>)
                  </div>
                  <div className="text-xs mt-2">
                    这个公式相当于<strong>x</strong>经过三步操作：<br/>
                    • <strong>步骤1（平移）</strong>: <strong>x</strong> - <strong>μ</strong><br/>
                    • <strong>步骤2（旋转）</strong>: Vᵀ(<strong>x</strong> - <strong>μ</strong>)<br/>
                    • <strong>步骤3（缩放）</strong>: Λ^(-1/2)Vᵀ(<strong>x</strong> - <strong>μ</strong>)
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-blue-700 mb-2 text-sm">步骤1: 平移</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div className="font-mono bg-blue-50 rounded p-2">
                      x_c = x - μ
                    </div>
                    <div className="mt-1">
                      • 去均值（中心化）<br/>
                      • N(μ,Σ) → N(0,Σ)<br/>
                      • 质心移到原点<br/>
                      • 不改变形状
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-purple-700 mb-2 text-sm">步骤2: 旋转</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    <div className="font-mono bg-purple-50 rounded p-2">
                      y = Vᵀ(x - μ)
                    </div>
                    <div className="mt-1">
                      • 对齐坐标轴<br/>
                      • N(0,Σ) → N(0,Λ)<br/>
                      • 旋转椭圆→正椭圆<br/>
                      • 消除相关性
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-green-700 mb-2 text-sm">步骤3: 缩放</div>
                  <div className="text-green-600 text-xs space-y-1">
                    <div className="font-mono bg-green-50 rounded p-2">
                      z = Λ^(-1/2)y
                    </div>
                    <div className="mt-1">
                      • 标准化各维度<br/>
                      • N(0,Λ) → N(0,I)<br/>
                      • 正椭圆→单位圆<br/>
                      • 独立同分布IID
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 单位球体 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⚪</span>
              单位球体：终极目标
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                将变换公式代入二次型，得到（教材公式53）：
              </p>

              <div className="bg-indigo-50 rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-2">二次型简化</div>
                <div className="text-indigo-600 text-xs space-y-2">
                  <div className="font-mono bg-white rounded p-3">
                    (<strong>x</strong>-<strong>μ</strong>)ᵀΣ⁻¹(<strong>x</strong>-<strong>μ</strong>) = <strong>z</strong>ᵀ<strong>z</strong> = z₁² + z₂² + ... + zᴰ²
                  </div>
                  <div className="mt-2">
                    当上式等于1时，它代表<strong>D维空间的单位球体</strong>：<br/>
                    • D=1: 两点±1<br/>
                    • D=2: 单位圆（圆心在原点，半径为1）<br/>
                    • D=3: 单位球（球心在原点，半径为1）<br/>
                    • D≥4: D维单位超球
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-green-700 mb-2">马氏距离的最终形式</div>
                <div className="text-green-600 text-xs space-y-2">
                  <p>马氏距离d可以写成：</p>
                  <div className="font-mono bg-white rounded p-3">
                    d² = (<strong>x</strong>-<strong>μ</strong>)ᵀΣ⁻¹(<strong>x</strong>-<strong>μ</strong>) = ||<strong>z</strong>||²
                  </div>
                  <div className="mt-2">
                    • <strong>z</strong>的模||<strong>z</strong>||实际上代表"整体Z分数"<br/>
                    • 马氏距离 = 变换后的欧氏距离<br/>
                    • d=1的等值面是单位球
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 数据白化 */}
          <div className="mt-10 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">✨</span>
              数据白化（Whitening）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">什么是白化？</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>
                    白化是一种数据预处理技术，目的是将数据变换为：
                  </p>
                  <div className="bg-cyan-50 rounded p-3 text-xs">
                    • <strong>均值为0</strong>：E[<strong>Z</strong>] = <strong>0</strong><br/>
                    • <strong>协方差为单位矩阵</strong>：Cov(<strong>Z</strong>) = <strong>I</strong><br/>
                    • <strong>各维度独立同分布</strong>：Z₁, Z₂, ..., Zᴰ ~ N(0,1) 且独立
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">数据角度的白化（教材公式55-56）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>如果数据矩阵<strong>X</strong>服从N(E(<strong>X</strong>), Σ_X)，白化变换为：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    <strong>Z</strong> = (<strong>X</strong> - E(<strong>X</strong>))Λ^(-1/2)Vᵀ
                  </div>
                  <div className="text-xs mt-2">
                    变换后，<strong>Z</strong>的协方差矩阵为<strong>I</strong>：<br/>
                    Cov(<strong>Z</strong>) = E[<strong>Z</strong>ᵀ<strong>Z</strong>] = <strong>I</strong>
                  </div>
                  <div className="bg-blue-100 rounded p-2 mt-2 text-xs">
                    <strong>关键结论：</strong>如果<strong>X</strong>服从多维高斯分布，<strong>Z</strong>服从IID标准正态分布！
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">白化的类型</div>
                <div className="text-sm text-purple-600">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-purple-50 rounded p-3 text-xs">
                      <strong>PCA白化</strong><br/>
                      • 使用Λ^(-1/2)Vᵀ<br/>
                      • 去相关+标准化<br/>
                      • 保留方差信息<br/>
                      • 本节讲的就是这种
                    </div>
                    <div className="bg-purple-50 rounded p-3 text-xs">
                      <strong>ZCA白化</strong><br/>
                      • 使用VΛ^(-1/2)Vᵀ<br/>
                      • 对称白化<br/>
                      • 保留原始结构<br/>
                      • 图像处理常用
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 逆变换：从单位圆到旋转椭圆 */}
          <div className="mt-10 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">↩️</span>
              逆变换：生成高斯随机数
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">逆变换公式（教材公式54）</div>
                <div className="text-sm text-amber-600 space-y-2">
                  <p>反过来，可以从<strong>z</strong>恢复<strong>x</strong>：</p>
                  <div className="font-mono bg-amber-50 rounded p-3 text-center text-xs">
                    <strong>x</strong> = VΛ^(1/2)<strong>z</strong> + <strong>μ</strong>
                  </div>
                  <div className="text-xs mt-2">
                    这代表<strong>"缩放 → 旋转 → 平移"</strong>把单位圆转换成旋转椭圆：<br/>
                    • 缩放：Λ^(1/2)<strong>z</strong>（拉伸各方向，半径变为√λ₁和√λ₂）<br/>
                    • 旋转：VΛ^(1/2)<strong>z</strong>（调整角度）<br/>
                    • 平移：VΛ^(1/2)<strong>z</strong> + <strong>μ</strong>（移动中心到μ）
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-orange-700 mb-3">从N(0,I)生成N(μ,Σ)</div>
                <div className="text-sm text-orange-600 space-y-2">
                  <p>这个逆变换非常重要，可用于：</p>
                  <div className="bg-orange-50 rounded p-3 text-xs space-y-1">
                    <div><strong>1. 随机数生成</strong></div>
                    <div>从标准正态分布采样<strong>z</strong> ~ N(0,I)，通过x=VΛ^(1/2)z+μ生成任意多元高斯随机数</div>
                    
                    <div className="mt-2"><strong>2. 数据增强</strong></div>
                    <div>生成符合特定协方差Σ的合成数据</div>
                    
                    <div className="mt-2"><strong>3. 蒙特卡洛模拟</strong></div>
                    <div>模拟多元高斯过程</div>
                    
                    <div className="mt-2"><strong>4. 生成模型</strong></div>
                    <div>VAE、GAN、扩散模型的理论基础</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 机器学习中的应用 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🤖</span>
              机器学习中的应用
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">数据预处理</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    • <strong>标准化</strong>：消除不同特征的量纲影响<br/>
                    • <strong>去相关</strong>：消除特征间的线性相关<br/>
                    • <strong>白化</strong>：使数据满足IID假设<br/>
                    • <strong>加速训练</strong>：改善优化问题的条件数
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">降维与特征提取</div>
                  <div className="text-green-600 text-xs space-y-1">
                    • <strong>PCA</strong>：保留最大方差方向<br/>
                    • <strong>投影</strong>：y=Vᵀ(x-μ)得到主成分<br/>
                    • <strong>降维</strong>：只保留前k个主成分<br/>
                    • <strong>压缩</strong>：减少存储和计算
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">异常检测</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    • <strong>马氏距离</strong>：d=||z||<br/>
                    • <strong>阈值判断</strong>：d过大为异常<br/>
                    • <strong>多维度</strong>：考虑相关性<br/>
                    • <strong>应用</strong>：欺诈检测、质量控制
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-700 mb-2">生成模型</div>
                  <div className="text-pink-600 text-xs space-y-1">
                    • <strong>VAE</strong>：重参数化技巧z~N(0,I)<br/>
                    • <strong>GAN</strong>：从噪声生成数据<br/>
                    • <strong>扩散模型</strong>：逐步去噪<br/>
                    • <strong>采样</strong>：x=VΛ^(1/2)z+μ
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 本章总结 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎓</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">本章核心思想</h4>
                <div className="text-indigo-900/80 text-sm space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong className="text-indigo-700">从复杂到简单的变换</strong>
                    <div className="text-xs mt-1">
                      多元高斯分布通过特征值分解，利用"平移→旋转→缩放"三步几何变换，<br/>
                      可以将任意旋转椭圆<strong>N(μ,Σ)</strong>转换为单位圆<strong>N(0,I)</strong>。<br/>
                      这揭示了：
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-2 mt-2">
                    <div className="bg-indigo-100 rounded p-2 text-xs">
                      <strong>协方差矩阵Σ的几何意义：</strong><br/>
                      描述椭圆的形状、大小和旋转
                    </div>
                    <div className="bg-indigo-100 rounded p-2 text-xs">
                      <strong>特征值分解的作用：</strong><br/>
                      找到主轴方向和长度
                    </div>
                    <div className="bg-indigo-100 rounded p-2 text-xs">
                      <strong>马氏距离的本质：</strong><br/>
                      变换后的欧氏距离
                    </div>
                    <div className="bg-indigo-100 rounded p-2 text-xs">
                      <strong>数据白化的目标：</strong><br/>
                      实现独立同分布IID
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 11.5 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">完整变换</div>
                <div className="text-xs text-slate-600">
                  • z=Λ^(-1/2)Vᵀ(x-μ)<br/>
                  • 平移→旋转→缩放<br/>
                  • N(μ,Σ)→N(0,I)<br/>
                  • 旋转椭圆→单位圆<br/>
                  • 马氏距离=||z||
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">数据白化</div>
                <div className="text-xs text-slate-600">
                  • E[Z]=0, Cov(Z)=I<br/>
                  • 独立同分布IID<br/>
                  • PCA白化<br/>
                  • ZCA白化<br/>
                  • 机器学习预处理
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-amber-700 mb-2">逆变换</div>
                <div className="text-xs text-slate-600">
                  • x=VΛ^(1/2)z+μ<br/>
                  • 缩放→旋转→平移<br/>
                  • N(0,I)→N(μ,Σ)<br/>
                  • 随机数生成<br/>
                  • VAE/GAN基础
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Summary (持续更新) */}
        <section className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本章小结（持续更新）
          </h3>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-indigo-700 mb-3">11.1 矩阵角度</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    代数式复杂度随维度爆炸增长
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    矩阵表示统一简洁
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    协方差矩阵必须正定
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-purple-700 mb-3">11.2 椭圆椭球</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    高斯分布是椭圆分布
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    二元椭圆、三元椭球结构
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    长短轴需特征值分解
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-700 mb-3">11.3 解剖PDF</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    平移→旋转→缩放
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    马氏距离考虑协方差
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    高斯函数距离转概率
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-700 mb-3">11.4 平移旋转</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                    特征值决定长短轴
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                    旋转角度公式
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                    旋转后Y₁Y₂独立
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-green-700 mb-3">11.5 完整变换</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    平移旋转缩放三步
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    数据白化IID
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    逆变换生成随机数
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch10" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第10章 二元高斯分布
          </Link>
          <Link href="/book5" className="text-slate-400 hover:text-slate-600 transition">
            返回目录
          </Link>
        </nav>
      </main>
    </div>
  );
}
