'use client';
import Link from 'next/link';
import CovarianceMatrixPlay from '@/components/books/book5/viz/CovarianceMatrixPlay';
import CorrelationMatrixPlay from '@/components/books/book5/viz/CorrelationMatrixPlay';
import EigenDecompositionCovPlay from '@/components/books/book5/viz/EigenDecompositionCovPlay';
import SVDCovariancePlay from '@/components/books/book5/viz/SVDCovariancePlay';
import CholeskyDecompositionPlay from '@/components/books/book5/viz/CholeskyDecompositionPlay';
import DistanceComparisonPlay from '@/components/books/book5/viz/DistanceComparisonPlay';
import EllipsoidProjectionPlay from '@/components/books/book5/viz/EllipsoidProjectionPlay';

export default function Chapter13() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">第13章 协方差矩阵</h1>
          <p className="text-xl text-cyan-100">Dive into Covariance Matrix</p>
          <p className="mt-4 text-cyan-50">很多数学科学、机器学习算法的起点</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Chapter Introduction */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 border-l-4 border-cyan-500">
            <div className="flex items-start gap-4">
              <span className="text-4xl">🎯</span>
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-3">本章引言</h2>
                <div className="text-slate-600 space-y-2">
                  <p>
                    <strong className="text-cyan-600">协方差矩阵</strong>囊括多特征数据矩阵重要统计描述，
                    在多元高斯分布中扮演重要角色。不仅如此，数据科学和机器学习方法中随处可见，
                    比如多元高斯分布、随机数生成器、OLS线性回归、主成分分析、正交回归、
                    高斯过程、高斯朴素贝叶斯、高斯判别分析、高斯混合模型等。
                  </p>
                  <p className="mt-3">
                    本系列丛书介绍的很多数学概念在协方差矩阵处达到<strong>完美融合</strong>，
                    比如解析几何中的<strong>椭圆</strong>，
                    概率统计中的<strong>高斯分布</strong>，
                    线性代数中的<strong>线性变换</strong>、<strong>Cholesky分解</strong>、
                    <strong>特征值分解</strong>、<strong>正定性</strong>等。
                    因此，本章也可以视作是对《矩阵力量》中重要的线性代数工具的梳理和应用。
                  </p>
                  <p className="mt-3 italic text-slate-500 border-l-2 border-slate-300 pl-4">
                    "科学的目标是寻求对复杂事实的最简单的解释。我们很容易误以为事实很简单，
                    因为简单是我们追求的目标。每个自然哲学家生活中的指导格言都应该是——
                    寻求简单而不相信它。"<br/>
                    <span className="text-xs">—— 阿尔弗雷德·怀特海 (Alfred Whitehead)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 13.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              13.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">计算协方差矩阵：描述数据分布</h2>
              <p className="text-slate-500">Computing Covariance Matrix</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节介绍协方差矩阵的<strong className="text-cyan-600">形状</strong>、
              <strong className="text-cyan-600">理论定义</strong>和
              <strong className="text-cyan-600">样本计算</strong>方法。
              我们将看到协方差矩阵如何描述数据分布，
              以及不同形态的协方差矩阵对应的几何形状。
            </p>
          </div>

          {/* Interactive Component */}
          <CovarianceMatrixPlay />

          {/* 形状与定义 */}
          <div className="mt-10 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">📐 协方差矩阵的形状</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">方差 + 协方差</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>
                    一般而言，协方差矩阵可视作<strong>方差</strong>和<strong>协方差</strong>两部分组成：
                  </p>
                  <div className="bg-cyan-50 rounded p-3 text-xs mt-2">
                    • <strong>方差</strong>：协方差矩阵<strong>对角线</strong>上的元素，描述某个特征上数据的离散度<br/>
                    • <strong>协方差</strong>：协方差矩阵<strong>非对角线</strong>上的元素，蕴含成对特征之间的相关性
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">对称矩阵（公式2）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>显而易见，协方差矩阵为<strong>对称矩阵</strong>：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-center text-xs">
                    Σ = Σᵀ
                  </div>
                  <div className="text-xs mt-2">
                    这是因为cov(Xᵢ, Xⱼ) = cov(Xⱼ, Xᵢ)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 理论定义 */}
          <div className="mt-10 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📚</span>
              理论定义（公式3-5）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">随机变量列向量χ（公式3）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    χ = [X₁, X₂, ..., X_D]ᵀ
                  </div>
                  <div className="text-xs mt-2">
                    D维列向量，每个元素是一个随机变量
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">协方差矩阵定义（公式4）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <div className="font-mono bg-indigo-50 rounded p-3 text-xs">
                    Σ = cov(χ, χ) = E[(χ - E(χ))(χ - E(χ))ᵀ]
                  </div>
                  <div className="text-xs mt-2">
                    也可以写成：<br/>
                    <div className="font-mono bg-white rounded p-2 mt-1">
                      Σ = E[χχᵀ] - E[χ]E[χ]ᵀ
                    </div>
                    这与第4章计算方差和协方差的技巧类似（公式5）
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">类比：方差和协方差</div>
                <div className="text-sm text-purple-600">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-purple-50 rounded p-3 text-xs font-mono">
                      <strong>方差：</strong><br/>
                      var(X) = E[X²] - E[X]²
                    </div>
                    <div className="bg-indigo-50 rounded p-3 text-xs font-mono">
                      <strong>协方差：</strong><br/>
                      cov(X₁,X₂) = E[X₁X₂] - E[X₁]E[X₂]
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 样本数据计算 */}
          <div className="mt-10 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔢</span>
              样本数据计算（公式6-9）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">数据矩阵X（n×D）</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>
                    实践中，我们更常用的是<strong>样本数据</strong>的协方差矩阵。
                    对于形状为n×D的样本数据矩阵X：
                  </p>
                  <div className="bg-green-50 rounded p-3 text-xs mt-2">
                    • n：样本数量（行数）<br/>
                    • D：特征维度（列数）<br/>
                    • X的协方差矩阵Σ_X是D×D方阵
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-emerald-700 mb-3">计算公式（公式6-7）</div>
                <div className="text-sm text-emerald-600 space-y-2">
                  <div className="font-mono bg-emerald-50 rounded p-3 text-xs">
                    Σ = (X - 𝟙E(X))ᵀ(X - 𝟙E(X)) / (n-1)
                  </div>
                  <div className="text-xs mt-2">
                    其中：<br/>
                    • E(X)：数据X的质心（行向量）<br/>
                    • X - 𝟙E(X)：去均值数据矩阵X_c<br/>
                    • 分母为n-1（贝塞尔修正）
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-teal-700 mb-3">展开形式（公式8）</div>
                <div className="text-sm text-teal-600 space-y-2">
                  <div className="font-mono bg-teal-50 rounded p-3 text-xs">
                    Σ = (X_c)ᵀ @ X_c / (n-1)
                  </div>
                  <div className="text-xs mt-2">
                    • 这是<strong>格拉姆矩阵</strong>（Gram matrix）的形式<br/>
                    • 协方差矩阵可视为一种特殊的格拉姆矩阵<br/>
                    • 如果n足够大，可用n替换n-1，影响微乎其微
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 鸢尾花实例 */}
          <div className="mt-10 bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-6 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🌸</span>
              鸢尾花数据示例
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">四特征协方差矩阵Σ</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <div className="grid grid-cols-4 gap-1 text-xs font-mono">
                    <div className="bg-pink-50 rounded p-2 text-center">0.686</div>
                    <div className="bg-pink-50 rounded p-2 text-center">-0.042</div>
                    <div className="bg-pink-50 rounded p-2 text-center">1.274</div>
                    <div className="bg-pink-50 rounded p-2 text-center">0.516</div>
                    <div className="bg-pink-50 rounded p-2 text-center">-0.042</div>
                    <div className="bg-pink-50 rounded p-2 text-center">0.190</div>
                    <div className="bg-pink-50 rounded p-2 text-center">-0.330</div>
                    <div className="bg-pink-50 rounded p-2 text-center">-0.122</div>
                    <div className="bg-pink-50 rounded p-2 text-center">1.274</div>
                    <div className="bg-pink-50 rounded p-2 text-center">-0.330</div>
                    <div className="bg-pink-50 rounded p-2 text-center">3.116</div>
                    <div className="bg-pink-50 rounded p-2 text-center">1.296</div>
                    <div className="bg-pink-50 rounded p-2 text-center">0.516</div>
                    <div className="bg-pink-50 rounded p-2 text-center">-0.122</div>
                    <div className="bg-pink-50 rounded p-2 text-center">1.296</div>
                    <div className="bg-pink-50 rounded p-2 text-center">0.581</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-rose-700 mb-3">集中矩阵Σ⁻¹</div>
                <div className="text-sm text-rose-600 space-y-2">
                  <p>
                    协方差矩阵的逆矩阵有自己的名字——<strong>集中矩阵</strong>（concentration matrix）。
                    在多元高斯分布PDF解析式中会用到。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 四种椭圆 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔷</span>
              四种椭圆类型
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                本书中常用<strong>椭圆</strong>代表协方差矩阵。
                若χ服从多元高斯分布，χ ~ N(μ, Σ)。
                当协方差矩阵形态不同时，对应的椭圆有<strong>四种类型</strong>：
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">1. 单位矩阵（正圆）</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      Σ = I = [[1, 0], [0, 1]]
                    </div>
                    <div>
                      • 随机变量为<strong>IID</strong>（独立同分布）<br/>
                      • 每个变量服从标准正态分布<br/>
                      • 几何形状：正圆（多维空间的正球体）
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">2. 等对角元素（缩放圆）</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      Σ = kI，k为缩放系数
                    </div>
                    <div>
                      • 仍然是IID<br/>
                      • 各方向等比例缩放<br/>
                      • 几何形状：缩放的正圆
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-700 mb-2">3. 不等对角元素（正椭圆）</div>
                  <div className="text-orange-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      Σ对角阵，对角线元素不同
                    </div>
                    <div>
                      • 独立但不同分布<br/>
                      • 各方向不同程度缩放<br/>
                      • 几何形状：<strong>正椭圆</strong>（轴对齐）<br/>
                      • 可写成边际概率密度函数的累乘
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">4. 非对角矩阵（旋转椭圆）</div>
                  <div className="text-purple-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      Σ非对角，有协方差项
                    </div>
                    <div>
                      • 变量之间<strong>相关</strong><br/>
                      • 椭圆发生旋转<br/>
                      • 几何形状：<strong>旋转椭圆</strong><br/>
                      • 最一般的情况
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 给定标签为条件 */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🏷️</span>
              给定标签为条件
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-purple-700 mb-3">分类计算协方差</div>
              <div className="text-sm text-purple-600 space-y-2">
                <p>
                  在计算协方差时，我们也可以考虑到数据标签。
                  对鸢尾花三个品种分别计算协方差矩阵Σ₁、Σ₂、Σ₃：
                </p>
                <div className="grid md:grid-cols-3 gap-2 mt-2">
                  <div className="bg-blue-50 rounded p-2 text-xs">
                    <strong>Σ₁</strong>: Setosa（山鸢尾）
                  </div>
                  <div className="bg-green-50 rounded p-2 text-xs">
                    <strong>Σ₂</strong>: Versicolor（变色鸢尾）
                  </div>
                  <div className="bg-purple-50 rounded p-2 text-xs">
                    <strong>Σ₃</strong>: Virginica（维吉尼亚鸢尾）
                  </div>
                </div>
                <div className="bg-purple-50 rounded p-3 text-xs mt-2">
                  不同品种有不同的协方差矩阵，这为<strong>分类算法</strong>（如高斯判别分析）提供了依据。
                </div>
              </div>
            </div>
          </div>

          {/* 质心位于原点 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">质心位于原点（公式12-13）</h4>
                <div className="text-indigo-900/80 text-sm space-y-2">
                  <p>
                    特别地，当所有均值都是0时，数据质心位于原点，
                    协方差矩阵可以写成更简洁的形式：
                  </p>
                  <div className="bg-white rounded p-3 mt-2 font-mono text-xs">
                    Σ = XᵀX / (n-1) = G / (n-1)
                  </div>
                  <p className="mt-2">
                    其中G是<strong>格拉姆矩阵</strong>（Gram matrix）。
                    这是<strong>矩阵乘法的第一视角</strong>（列向量内积）。
                  </p>
                  <p className="mt-2">
                    也可以写成<strong>矩阵乘法的第二视角</strong>（矩阵叠加），
                    将n个样本的外积矩阵累加。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 13.1 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">形状与性质</div>
                <div className="text-xs text-slate-600">
                  • 对角线：方差<br/>
                  • 非对角线：协方差<br/>
                  • 对称矩阵：Σ=Σᵀ<br/>
                  • D×D方阵
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">计算公式</div>
                <div className="text-xs text-slate-600">
                  • 理论：E[(χ-E(χ))(χ-E(χ))ᵀ]<br/>
                  • 样本：X_cᵀX_c/(n-1)<br/>
                  • 格拉姆矩阵形式<br/>
                  • 贝塞尔修正
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">几何意义</div>
                <div className="text-xs text-slate-600">
                  • 单位矩阵→正圆<br/>
                  • 对角矩阵→正椭圆<br/>
                  • 非对角→旋转椭圆<br/>
                  • 描述数据分布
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

        {/* Section 13.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              13.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">相关性系数矩阵：描述Z分数分布</h2>
              <p className="text-slate-500">Correlation Matrix</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节介绍<strong className="text-blue-600">相关性系数矩阵P</strong>的定义、
              与协方差矩阵Σ的关系，以及如何在它们之间进行转换。
              相关性系数矩阵是<strong>标准化</strong>的协方差矩阵，
              消除了量纲的影响，更适合比较不同量纲的变量。
            </p>
          </div>

          {/* Interactive Component */}
          <CorrelationMatrixPlay />

          {/* 相关性系数矩阵定义 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📊 相关性系数矩阵的定义</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">矩阵P（公式16）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    P = [[1,    ρ₁₂,  ..., ρ₁D  ],<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;[ρ₂₁,  1,    ..., ρ₂D  ],<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;[...,  ...,  ..., ...  ],<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;[ρD₁,  ρD₂,  ..., 1    ]]
                  </div>
                  <div className="text-xs mt-2">
                    其中：<br/>
                    • <strong>对角线元素</strong>：全为1（自己与自己完全相关）<br/>
                    • <strong>非对角线元素</strong>：相关系数ρᵢⱼ，-1 ≤ ρᵢⱼ ≤ 1
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">鸢尾花数据示例</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <div className="grid grid-cols-4 gap-1 text-xs font-mono">
                    <div className="bg-yellow-100 rounded p-2 text-center font-bold">1.00</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">-0.12</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">0.87</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">0.82</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">-0.12</div>
                    <div className="bg-yellow-100 rounded p-2 text-center font-bold">1.00</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">-0.43</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">-0.37</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">0.87</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">-0.43</div>
                    <div className="bg-yellow-100 rounded p-2 text-center font-bold">1.00</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">0.96</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">0.82</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">-0.37</div>
                    <div className="bg-indigo-50 rounded p-2 text-center">0.96</div>
                    <div className="bg-yellow-100 rounded p-2 text-center font-bold">1.00</div>
                  </div>
                  <div className="text-xs mt-2">
                    观察：花瓣长度(X₃)与花瓣宽度(X₄)高度相关(ρ=0.96)
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">矩阵分块</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    类似协方差矩阵，相关性系数矩阵P当然也可以分块。
                    分块后的子矩阵代表不同特征组之间的相关性。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 协方差矩阵 vs 相关性系数矩阵 */}
          <div className="mt-10 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔄</span>
              协方差矩阵 vs 相关性系数矩阵
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">矩阵关系（公式17）</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="font-mono bg-green-50 rounded p-3 text-center text-xs">
                    Σ = D @ P @ D
                  </div>
                  <div className="text-xs mt-2">
                    其中D是对角矩阵，对角线元素为标准差：<br/>
                    <div className="font-mono bg-white rounded p-2 mt-1">
                      D = diag([σ₁, σ₂, ..., σD])
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-emerald-700 mb-2 text-sm">几何角度</div>
                  <div className="text-emerald-600 text-xs space-y-2">
                    <div className="bg-emerald-50 rounded p-2">
                      对角方阵D起到<strong>缩放</strong>作用
                    </div>
                    <div className="mt-2">
                      • P描述标准化后的相关性<br/>
                      • D提供各特征的尺度信息<br/>
                      • 两次缩放（左右各一次）<br/>
                      • 将标准化相关性还原为协方差
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-teal-700 mb-2 text-sm">矩阵结构</div>
                  <div className="text-teal-600 text-xs space-y-2">
                    <div className="bg-teal-50 rounded p-2 font-mono text-[10px]">
                      [[σ₁, 0,  0,  0 ],<br/>
                      &nbsp;[0,  σ₂, 0,  0 ],<br/>
                      &nbsp;[0,  0,  σ₃, 0 ],<br/>
                      &nbsp;[0,  0,  0,  σ₄]]
                    </div>
                    <div className="mt-2">
                      只有对角线非零<br/>
                      代表各特征的标准差
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 反向变换 */}
          <div className="mt-10 bg-gradient-to-r from-orange-100 to-amber-100 rounded-2xl p-6 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">↩️</span>
              从Σ反求P（公式18）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-orange-700 mb-3">反向公式</div>
                <div className="text-sm text-orange-600 space-y-2">
                  <div className="font-mono bg-orange-50 rounded p-3 text-center text-xs">
                    P = D⁻¹ @ Σ @ D⁻¹
                  </div>
                  <div className="text-xs mt-2">
                    其中D⁻¹的对角线元素为标准差的倒数：<br/>
                    <div className="font-mono bg-white rounded p-2 mt-1">
                      D⁻¹ = diag([1/σ₁, 1/σ₂, ..., 1/σD])
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">提取标准差</div>
                <div className="text-sm text-amber-600 space-y-2">
                  <p>D矩阵的构造需要提取协方差矩阵的对角线元素（方差）：</p>
                  <div className="font-mono bg-amber-50 rounded p-3 text-xs">
                    D = diag(sqrt(diag(Σ)))
                  </div>
                  <div className="text-xs mt-2">
                    • 里层diag()：提取对角线元素（方差）为向量<br/>
                    • sqrt()：计算平方根得到标准差<br/>
                    • 外层diag()：将向量展成对角方阵
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 考虑标签 */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🏷️</span>
              考虑标签：条件相关性系数矩阵
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-purple-700 mb-3">三个品种的相关性对比</div>
              <div className="text-sm text-purple-600 space-y-2">
                <p>
                  在计算相关性系数时，我们也可以考虑数据标签，
                  得到<strong>条件相关性系数矩阵</strong>。
                </p>
                <div className="grid md:grid-cols-3 gap-2 mt-2">
                  <div className="bg-blue-50 rounded p-2 text-xs">
                    <strong>P₁ (Setosa)：</strong><br/>
                    花萼长度和宽度强相关
                  </div>
                  <div className="bg-green-50 rounded p-2 text-xs">
                    <strong>P₂ (Versicolor)：</strong><br/>
                    花瓣长度和宽度强相关
                  </div>
                  <div className="bg-purple-50 rounded p-2 text-xs">
                    <strong>P₃ (Virginica)：</strong><br/>
                    长度特征之间强相关
                  </div>
                </div>
                <div className="bg-purple-50 rounded p-3 text-xs mt-2">
                  <strong>意义：</strong>既然协方差可以用椭圆代表，
                  这三个条件协方差矩阵也肯定有它们各自的椭圆！
                  这是本章最后要介绍的内容。
                </div>
              </div>
            </div>
          </div>

          {/* 关键对比 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              协方差矩阵Σ vs 相关性系数矩阵P
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">协方差矩阵Σ</div>
                <div className="text-green-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>对角线：</strong>方差σᵢ²<br/>
                    <strong>非对角线：</strong>协方差cov(Xᵢ,Xⱼ)
                  </div>
                  <div className="space-y-1 mt-2">
                    <div>✓ <strong>有量纲</strong>（保留单位）</div>
                    <div>✓ 反映变量的实际尺度</div>
                    <div>✓ 数值范围不固定</div>
                    <div>✓ 受变量量纲影响大</div>
                    <div>✓ 适合描述具体分布</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">相关性系数矩阵P</div>
                <div className="text-blue-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>对角线：</strong>全为1<br/>
                    <strong>非对角线：</strong>相关系数ρᵢⱼ
                  </div>
                  <div className="space-y-1 mt-2">
                    <div>✓ <strong>无量纲</strong>（标准化）</div>
                    <div>✓ 仅关注相关性强度</div>
                    <div>✓ 范围固定：-1 ≤ ρ ≤ 1</div>
                    <div>✓ 不受变量量纲影响</div>
                    <div>✓ 适合比较不同变量</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4">
              <div className="font-bold text-amber-700 mb-2 text-sm">选择建议</div>
              <div className="text-amber-600 text-xs space-y-1">
                <div>• 当需要保留变量的实际尺度信息时，使用<strong>Σ</strong></div>
                <div>• 当需要比较不同量纲的变量相关性时，使用<strong>P</strong></div>
                <div>• 在机器学习中，P常用于特征选择和降维</div>
                <div>• 在统计推断中，Σ用于参数估计和假设检验</div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 13.2 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">矩阵P定义</div>
                <div className="text-xs text-slate-600">
                  • 对角线全为1<br/>
                  • 非对角线为ρᵢⱼ<br/>
                  • -1 ≤ ρ ≤ 1<br/>
                  • 无量纲
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">矩阵变换</div>
                <div className="text-xs text-slate-600">
                  • Σ = DPD<br/>
                  • P = D⁻¹ΣD⁻¹<br/>
                  • D为对角缩放矩阵<br/>
                  • 可逆变换
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">应用场景</div>
                <div className="text-xs text-slate-600">
                  • 特征选择<br/>
                  • 变量比较<br/>
                  • 条件相关性<br/>
                  • 标准化分析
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

        {/* Section 13.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              13.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">特征值分解：找到旋转、缩放</h2>
              <p className="text-slate-500">Eigenvalue Decomposition</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节介绍协方差矩阵的<strong className="text-purple-600">特征值分解</strong>（谱分解），
              探讨特征向量的几何意义（旋转）和特征值的缩放作用。
              特征值分解揭示了协方差矩阵的内在结构，
              是<strong>主成分分析(PCA)</strong>和<strong>降维</strong>的理论基础。
            </p>
          </div>

          {/* Interactive Component */}
          <EigenDecompositionCovPlay />

          {/* 特征值分解定义 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">🎯 特征值分解与谱分解</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">谱分解公式（公式20-22）</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <div className="font-mono bg-purple-50 rounded p-3 text-center text-xs">
                    Σ = VΛV⁻¹ = VΛV^T
                  </div>
                  <div className="text-xs mt-2">
                    由于Σ为<strong>对称矩阵</strong>，所以对协方差矩阵特征值分解就是<strong>谱分解</strong>。<br/>
                    • <strong>V</strong>：正交矩阵，VV^T = I<br/>
                    • <strong>Λ</strong>：对角矩阵，对角线为特征值λ₁, λ₂, ..., λD
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">特征值矩阵Λ（公式21）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <div className="font-mono bg-indigo-50 rounded p-3 text-xs">
                    Λ = diag([λ₁, λ₂, ..., λD])
                  </div>
                  <div className="text-xs mt-2">
                    • 对角方阵<br/>
                    • 非对角线元素全为0<br/>
                    • 对角线元素为特征值<br/>
                    • 几何意义：<strong>缩放</strong>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">正交矩阵V（公式23）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <div className="font-mono bg-blue-50 rounded p-3 text-center text-xs">
                    VV^T = I
                  </div>
                  <div className="text-xs mt-2">
                    • 列向量为特征向量<br/>
                    • 特征向量两两正交<br/>
                    • 特征向量为单位向量<br/>
                    • 几何意义：<strong>旋转</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 谱分解外积展开 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              谱分解：外积展开（公式24-25）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">外积展开公式</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <div className="font-mono bg-indigo-50 rounded p-3 text-xs">
                    Σ = λ₁v₁v₁^T + λ₂v₂v₂^T + ... + λDvDvD^T = Σ(j=1 to D) λⱼvⱼ⊗vⱼ
                  </div>
                  <div className="text-xs mt-2">
                    这便是《矩阵力量》第5章介绍的<strong>矩阵乘法第二视角——外积展开</strong>，<br/>
                    将矩阵乘法展开写成加法。<br/>
                    用向量张量积来写：vⱼ⊗vⱼ表示外积。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">秩1矩阵的叠加</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    虽然λ₁v₁v₁^T的<strong>秩为1</strong>，
                    但是λ₁v₁v₁^T已经几乎"还原"Σ。
                  </p>
                  <div className="bg-purple-50 rounded p-3 text-xs mt-2">
                    <strong>几何视角：</strong><br/>
                    λⱼvⱼvⱼ^T代表向量投影，即《矩阵力量》第10章中讲过的<strong>"二次投影"</strong>。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">单位向量的作用</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>
                    注意，vⱼ为<strong>单位向量</strong>，无量纲，即没有单位。
                  </p>
                  <div className="bg-blue-50 rounded p-3 text-xs mt-2">
                    几何角度来看，vⱼ仅仅提供<strong>投影的方向</strong>，<br/>
                    而真正提供<strong>缩放大小</strong>的是特征值λⱼ。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 迹 */}
          <div className="mt-10 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">∑</span>
              迹（Trace）- 公式26
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">迹的性质</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="font-mono bg-green-50 rounded p-3 text-center text-xs">
                    trace(Σ) = σ₁² + σ₂² + ... + σD² = λ₁ + λ₂ + ... + λD
                  </div>
                  <div className="text-xs mt-2">
                    一个值得注意的性质是，协方差矩阵Σ的<strong>迹</strong>——<br/>
                    方阵对角线元素之和——等于特征值之和。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-emerald-700 mb-3">几何意义</div>
                <div className="text-sm text-emerald-600 space-y-2">
                  <p>
                    协方差矩阵Σ对角线元素之和，相当于<strong>所有特征的方差之和</strong>，<br/>
                    即数据整体的方差。
                  </p>
                  <div className="bg-emerald-50 rounded p-3 text-xs mt-2">
                    <strong>V相当于旋转</strong>，而旋转操作<strong>不改变数据整体方差</strong>。<br/>
                    本章后文将介绍理解上式的几何视角。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 投影视角 */}
          <div className="mt-10 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              投影视角（公式27-28）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">数据投影</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>
                    利用我们已经学过的有关特征值分解的几何视角，<br/>
                    中心化数据矩阵X_c在V投影得到数据Y：
                  </p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-center text-xs">
                    Y = X_c V = (X - E(X)) V
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">投影后的协方差矩阵</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>求数据矩阵Y的协方差矩阵：</p>
                  <div className="font-mono bg-cyan-50 rounded p-3 text-xs">
                    Σ_Y = Y^T Y / (n-1) = V^T X_c^T X_c V / (n-1)<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;= V^T Σ V = V^T (VΛV^T) V<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;= Λ
                  </div>
                  <div className="text-xs mt-2">
                    观察上式，可以发现投影得到的数据列向量<strong>相互正交</strong>！
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">主成分分析的思路</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>
                    特征值从大到小排列，即λ₁ ≥ λ₂ ≥ ... ≥ λD，<br/>
                    矩阵Y第一列y₁的<strong>方差最大</strong>。
                  </p>
                  <div className="bg-indigo-50 rounded p-3 text-xs mt-2">
                    以鸢尾花数据投影结果为例，<br/>
                    y₁的方差对整体方差贡献<strong>超过90%</strong>。<br/><br/>
                    <strong>这便是主成分分析的思路</strong>，本书第25章将继续这一话题的探讨。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 协方差的"投影" */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">协方差的"投影"（公式29-32）</h4>
                <div className="text-purple-900/80 text-sm space-y-2">
                  <p>
                    举个例子，数据矩阵X_c在v₁方向投影结果为y₁：
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    y₁ = X_c v₁
                  </div>
                  <p className="mt-2">
                    由于X_c的质心在原点，所以y₁的期望值为0。而y₁的方差为：
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    Σ_Y1 = v₁^T Σ v₁ = λ₁（公式31）
                  </div>
                  <p className="mt-2">
                    上式相当于Σ在v₁方向上<strong>"投影"</strong>的结果。
                  </p>
                  <p className="mt-2">
                    类似地，Σ在[v₁, v₂]"投影"的结果为：
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    [v₁ v₂]^T Σ [v₁ v₂] = [[λ₁, 0], [0, λ₂]]（公式32）
                  </div>
                  <p className="mt-2 text-xs text-purple-700">
                    本书下一章将深入探讨这一话题。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 其他重要性质 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔑</span>
              其他重要性质
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-4">
                <div className="font-bold text-orange-700 mb-2">开平方（公式33）</div>
                <div className="text-orange-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3 font-mono">
                    Σ = VΛ^(1/2) · (VΛ^(1/2))^T
                  </div>
                  <div className="mt-2">
                    用特征值分解结果，<br/>
                    可以对协方差矩阵Σ开平方。
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-4">
                <div className="font-bold text-teal-700 mb-2">行列式值（公式34）</div>
                <div className="text-teal-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3 font-mono">
                    det(Σ) = λ₁ × λ₂ × ... × λD
                  </div>
                  <div className="mt-2">
                    协方差矩阵Σ的行列式值<br/>
                    为其特征值乘积。<br/>
                    本章后文会探讨几何内涵。
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg p-4">
                <div className="font-bold text-pink-700 mb-2">行列式平方根（公式35）</div>
                <div className="text-pink-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3 font-mono text-[10px]">
                    Σ^(1/2) = √(λ₁ × λ₂ × ... × λD)
                  </div>
                  <div className="mt-2">
                    注意，只有在特征值均不为0时，<br/>
                    Σ^(1/2)才存在，<br/>
                    也就是说此时Σ为<strong>正定</strong>。
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-lg p-4">
                <div className="font-bold text-violet-700 mb-2">逆的特征值分解（公式36）</div>
                <div className="text-violet-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3 font-mono text-[10px]">
                    Σ⁻¹ = VΛ⁻¹V^T
                  </div>
                  <div className="mt-2">
                    如果协方差矩阵正定，<br/>
                    对协方差矩阵的逆矩阵<br/>
                    进行特征值分解。<br/>
                    <strong>特征向量不变</strong>，<br/>
                    特征值取倒数。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 相关性系数矩阵的特征值分解 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              相关性系数矩阵的特征值分解
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-indigo-700 mb-3">P的谱分解</div>
              <div className="text-sm text-indigo-600 space-y-2">
                <p>
                  既然协方差矩阵可以特征值分解，<br/>
                  相关性系数矩阵当然也可以进行特征值分解！
                </p>
                <div className="bg-indigo-50 rounded p-3 text-xs mt-2">
                  <strong>对X的每一列求Z分数得到Z_X</strong>，<br/>
                  相关性系数矩阵是Z_X的协方差矩阵。<br/>
                  也就是说，Z_X的整体方差为D（维度数）。<br/><br/>
                  比较Σ和P的特征值分解，容易发现两个正交矩阵不同。
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 13.3 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">谱分解</div>
                <div className="text-xs text-slate-600">
                  • Σ = VΛV^T<br/>
                  • V正交矩阵<br/>
                  • Λ对角矩阵<br/>
                  • 旋转+缩放
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">外积展开</div>
                <div className="text-xs text-slate-600">
                  • Σ = Σλⱼvⱼ⊗vⱼ<br/>
                  • 秩1矩阵叠加<br/>
                  • λ₁v₁⊗v₁贡献最大<br/>
                  • 降维理论基础
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">重要性质</div>
                <div className="text-xs text-slate-600">
                  • trace(Σ) = Σλⱼ<br/>
                  • det(Σ) = Πλⱼ<br/>
                  • 投影→PCA<br/>
                  • 迹不变性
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

        {/* Section 13.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              13.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">SVD分解：分解数据矩阵</h2>
              <p className="text-slate-500">Singular Value Decomposition</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              《矩阵力量》一册反复提过<strong className="text-indigo-600">特征值分解EVD</strong>和
              <strong className="text-indigo-600">奇异值分解SVD</strong>的关系。
              本节探讨对中心化X_c矩阵SVD分解结果和本章前文介绍的特征值分解结果之间的关系。
            </p>
          </div>

          {/* Interactive Component */}
          <SVDCovariancePlay />

          {/* 回顾SVD分解 */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">🔄 回顾SVD分解</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">经济型SVD分解（公式38）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>对中心化数据矩阵X_c进行经济型SVD分解得到：</p>
                  <div className="font-mono bg-indigo-50 rounded p-3 text-center text-xs">
                    X_c = USV^T
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">矩阵U</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div className="bg-white rounded p-2">
                      <strong>经济型：</strong><br/>
                      • 形状：n×D<br/>
                      • 与X_c形状相同<br/>
                      • U^T U = I<sub>D×D</sub><br/>
                      • UU^T ≠ I<sub>n×n</sub>
                    </div>
                    <div className="bg-white rounded p-2 mt-1">
                      <strong>完全型：</strong><br/>
                      • 形状：n×n<br/>
                      • U^T U = UU^T = I<sub>n×n</sub>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">矩阵S</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    <div className="bg-white rounded p-2">
                      • 对角方阵（D×D）<br/>
                      • 对角元素为奇异值s<sub>i</sub><br/>
                      • 从大到小排列<br/>
                      • s₁ ≥ s₂ ≥ ... ≥ s<sub>D</sub>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">矩阵V</div>
                  <div className="text-green-600 text-xs space-y-1">
                    <div className="bg-white rounded p-2">
                      • 形状：D×D<br/>
                      • 正交矩阵<br/>
                      • V^T V = VV^T = I<sub>D×D</sub><br/>
                      • 规范正交基<br/>
                      • 后文写作V_c区分
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* X_c投影到V */}
          <div className="mt-10 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              X_c投影到V（公式39-43）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">投影得到Y_c</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>将中心化矩阵X_c投影到V得到Y_c：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-center text-xs">
                    Y_c = X_c V（公式39）
                  </div>
                  <div className="text-xs mt-2">
                    Y_c的形状和X_c一致。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">质心位置（公式40）</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>X_c的质心位于原点，Y_c的质心也位于原点：</p>
                  <div className="font-mono bg-cyan-50 rounded p-3 text-xs">
                    E(Y_c) = E(X_c V) = E(X_c)V = [0, 0, 0, 0]V = [0, 0, 0, 0]
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">Y_c的协方差矩阵（公式41）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>本章前文提过，Y_c的协方差为：</p>
                  <div className="font-mono bg-indigo-50 rounded p-3 text-center text-xs">
                    Σ_Y = Λ = diag([λ₁, λ₂, λ₃, λ₄])
                  </div>
                  <div className="text-xs mt-2">
                    对角矩阵，说明Y_c的各列向量相互正交。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-teal-700 mb-3">几何理解</div>
                <div className="text-sm text-teal-600 space-y-2">
                  <p>
                    原数据矩阵X的质心位于E(X)。X_c和X的协方差矩阵<strong>完全相同</strong>。
                  </p>
                  <div className="bg-teal-50 rounded p-3 text-xs mt-2">
                    几何视角来看，X到X_c是质心从E(X)<strong>平移到原点</strong>。<br/>
                    数据本身的分布"形状"相对于质心来说没有任何改变，<br/>
                    而协方差矩阵描述的就是分布形状。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* X投影到V */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">X投影到V（公式42-43）</h4>
                <div className="text-green-900/80 text-sm space-y-2">
                  <p>
                    V = [v₁, v₂, v₃, v₄]是个规范正交基，<br/>
                    不但X_c可以投影到V中，原始数据X也可以投影到V中。
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    Y = XV（公式42）
                  </div>
                  <p className="mt-2">
                    Y的质心显然不在原点，E(Y)具体位置为：
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    E(Y) = E(XV) = [5.843, 3.057, 3.758, 1.199]V<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp; = [5.502, -5.326, 0.631, -0.033]（公式43）
                  </div>
                  <p className="mt-2">
                    Y的协方差矩阵则和Y_c<strong>完全相同</strong>。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 奇异值vs特征值 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">🔗 奇异值 vs 特征值</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">推导（公式44）</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>将公式38代入公式6得到：</p>
                  <div className="font-mono bg-purple-50 rounded p-3 text-xs space-y-1">
                    <div>Σ = X_c^T X_c / (n-1)</div>
                    <div>&nbsp; = (USV^T)^T (USV^T) / (n-1)</div>
                    <div>&nbsp; = VS^T U^T USV^T / (n-1)</div>
                    <div>&nbsp; = V(S^T S)V^T / (n-1)</div>
                    <div>&nbsp; = V(S²)V^T / (n-1)</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">关系式（公式45-46）</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <p>对比公式44和公式20，可以建立对Σ特征值分解和对X_c进行SVD分解的关系：</p>
                  <div className="font-mono bg-pink-50 rounded p-3 text-center text-xs">
                    VΛV^T = V(S²/(n-1))V^T
                  </div>
                  <div className="text-center my-2">↓</div>
                  <div className="font-mono bg-pink-50 rounded p-3 text-center text-xs">
                    Λ = S² / (n-1)
                  </div>
                  <div className="text-center my-2">↓</div>
                  <div className="font-mono bg-pink-50 rounded p-3 text-center text-xs">
                    λⱼ = sⱼ² / (n-1)
                  </div>
                  <div className="text-xs mt-2">
                    注意，等式左右两侧的V都是正交矩阵，<br/>
                    虽然代码计算得到的结果在正负号上会存在差别。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">量化关系</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>从公式45中我们还可以看到Σ特征值和X_c奇异值之间的量化关系：</p>
                  <div className="grid md:grid-cols-2 gap-2 mt-2">
                    <div className="bg-indigo-50 rounded p-3 text-xs">
                      <strong>特征值矩阵：</strong><br/>
                      Λ = diag([λ₁, λ₂, λ₃, λ₄])
                    </div>
                    <div className="bg-purple-50 rounded p-3 text-xs">
                      <strong>奇异值平方：</strong><br/>
                      S² = diag([s₁², s₂², s₃², s₄²])
                    </div>
                  </div>
                  <div className="bg-white rounded p-3 text-xs mt-2 font-mono">
                    λⱼ = sⱼ² / (n-1)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 矩阵乘法第二视角 */}
          <div className="mt-10 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              矩阵乘法第二视角（公式48-49）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">外积展开</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>利用矩阵乘法第二视角，公式38可以展开写成：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    X_c = USV^T = s₁u₁v₁^T + s₂u₂v₂^T + s₃u₃v₃^T + s₄u₄v₄^T
                  </div>
                  <div className="text-xs mt-2">
                    用张量积表示：
                  </div>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    X_c = Σ(j=1 to D) sⱼuⱼ⊗vⱼ
                  </div>
                  <div className="text-xs mt-2">
                    同样，uⱼ、vⱼ仅仅提供投影方向，sⱼ决定重要性。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">第二种展开方式（公式50-51）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>《矩阵力量》第10章还介绍过"二次投影"的展开方式：</p>
                  <div className="font-mono bg-indigo-50 rounded p-3 text-xs">
                    X_c = X_c I = X_c VV^T<br/>
                    &nbsp;&nbsp;&nbsp; = X_c v₁v₁^T + X_c v₂v₂^T + X_c v₃v₃^T + X_c v₄v₄^T
                  </div>
                  <div className="text-xs mt-2">
                    用张量积表示：
                  </div>
                  <div className="font-mono bg-indigo-50 rounded p-3 text-xs">
                    X_c = Σ(j=1 to D) (X_c vⱼ)⊗vⱼ
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 13.4 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">SVD分解</div>
                <div className="text-xs text-slate-600">
                  • X_c = USV^T<br/>
                  • 经济型vs完全型<br/>
                  • U: n×D, S: D×D, V: D×D<br/>
                  • 分解数据矩阵
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">与EVD关系</div>
                <div className="text-xs text-slate-600">
                  • λⱼ = sⱼ²/(n-1)<br/>
                  • Σ = V(S²/(n-1))V^T<br/>
                  • V矩阵相同<br/>
                  • 量化关系明确
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">外积展开</div>
                <div className="text-xs text-slate-600">
                  • X_c = Σsⱼuⱼ⊗vⱼ<br/>
                  • 秩1矩阵叠加<br/>
                  • 两种展开方式<br/>
                  • 矩阵乘法视角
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

        {/* Section 13.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              13.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Cholesky分解：列向量坐标</h2>
              <p className="text-slate-500">Cholesky Decomposition</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              对协方差矩阵Σ进行<strong className="text-green-600">Cholesky分解</strong>，
              得到的结果是下三角矩阵L和上三角矩阵L^T的乘积。
              建议大家回顾《矩阵力量》第12、24章，从几何角度、数据角度理解Cholesky分解。
            </p>
          </div>

          {/* Interactive Component */}
          <CholeskyDecompositionPlay />

          {/* Cholesky分解定义 */}
          <div className="mt-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">🔺 Cholesky分解定义</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">分解公式（公式52）</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="font-mono bg-green-50 rounded p-3 text-center text-xs">
                    Σ = LL^T = R^T R
                  </div>
                  <div className="text-xs mt-2">
                    其中：<br/>
                    • <strong>L</strong>：下三角矩阵<br/>
                    • <strong>R = L^T</strong>：上三角矩阵
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-emerald-50 rounded-lg p-4">
                  <div className="font-bold text-emerald-700 mb-2 text-sm">下三角矩阵L</div>
                  <div className="text-emerald-600 text-xs space-y-1">
                    <div className="bg-white rounded p-2">
                      • 对角线及以下元素非零<br/>
                      • 对角线以上元素全为0<br/>
                      • 对角线元素为正（唯一性）<br/>
                      • 列向量坐标系统
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-4">
                  <div className="font-bold text-teal-700 mb-2 text-sm">上三角矩阵R</div>
                  <div className="text-teal-600 text-xs space-y-1">
                    <div className="bg-white rounded p-2">
                      • R = L^T（L的转置）<br/>
                      • 对角线及以上元素非零<br/>
                      • 对角线以下元素全为0<br/>
                      • 用于生成随机数
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">适用条件</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>Cholesky分解只适用于<strong>正定矩阵</strong>：</p>
                  <div className="bg-green-50 rounded p-3 text-xs">
                    • 对称矩阵：Σ = Σ^T<br/>
                    • 所有特征值 &gt; 0<br/>
                    • 协方差矩阵通常满足这些条件
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 生成随机数 */}
          <div className="mt-10 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎲</span>
              生成具有特定协方差的随机数
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">问题设定</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>给定数据矩阵Z，Z的每个随机变量均服从标准正态分布，且相互独立（IID）：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    Z ~ N(0, I)<br/>
                    Σ_Z = I（单位矩阵）
                  </div>
                  <p className="mt-2">
                    <strong>目标：</strong>如何生成具有特定协方差矩阵Σ的数据X？
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">解决方案（公式54）</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>通过线性变换实现：</p>
                  <div className="font-mono bg-cyan-50 rounded p-3 text-center text-xs">
                    X = ZR + E(X)
                  </div>
                  <div className="text-xs mt-2">
                    其中：<br/>
                    • <strong>Z</strong>：标准正态数据（独立）<br/>
                    • <strong>R</strong>：Cholesky分解得到的上三角矩阵<br/>
                    • <strong>E(X)</strong>：目标均值向量（平移）
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">推导X的协方差矩阵（公式55）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <div className="font-mono bg-indigo-50 rounded p-3 text-xs space-y-1">
                    <div>Σ_X = (X - E(X))(X - E(X))^T / (n-1)</div>
                    <div className="mt-1">&nbsp;&nbsp;&nbsp;&nbsp;= (ZR)(ZR)^T / (n-1)</div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;= R^T Z^T ZR / (n-1)</div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;= R^T (Z^T Z / (n-1)) R</div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;= R^T I R  <span className="text-cyan-600">(因为Σ_Z = I)</span></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;= R^T R = Σ ✓</div>
                  </div>
                  <div className="bg-indigo-50 rounded p-3 text-xs mt-2">
                    推导关键：利用Z的协方差矩阵为单位矩阵I这一性质。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 应用场景 */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">重要应用</h4>
                <div className="text-purple-900/80 text-sm space-y-2">
                  <p>
                    以上内容对于<strong>产生满足特定相关性随机数</strong>特别重要，
                    本书第15章将展开讲解。
                  </p>
                  <div className="grid md:grid-cols-2 gap-2 mt-2">
                    <div className="bg-white rounded p-2 text-xs">
                      <strong>蒙特卡洛模拟：</strong><br/>
                      生成具有特定相关性的随机样本
                    </div>
                    <div className="bg-white rounded p-2 text-xs">
                      <strong>多元高斯采样：</strong><br/>
                      从多元正态分布中抽样
                    </div>
                    <div className="bg-white rounded p-2 text-xs">
                      <strong>金融风险建模：</strong><br/>
                      模拟相关资产的收益率
                    </div>
                    <div className="bg-white rounded p-2 text-xs">
                      <strong>数据增强：</strong><br/>
                      生成符合数据分布的新样本
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cholesky vs EVD */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              Cholesky分解 vs 特征值分解
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">Cholesky分解</div>
                <div className="text-green-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>形式：</strong>Σ = LL^T = R^T R<br/>
                    <strong>矩阵：</strong>三角矩阵（非正交）
                  </div>
                  <div className="space-y-1 mt-2">
                    <div>✓ <strong>计算快</strong>（约EVD的一半）</div>
                    <div>✓ 数值稳定性好</div>
                    <div>✓ 适合生成随机数</div>
                    <div>✓ 列向量坐标系统</div>
                    <div>✗ 只适用于正定矩阵</div>
                    <div>✗ 不提供主成分方向</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg p-4">
                <div className="font-bold text-purple-700 mb-2">特征值分解（EVD）</div>
                <div className="text-purple-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>形式：</strong>Σ = VΛV^T<br/>
                    <strong>矩阵：</strong>正交矩阵+对角矩阵
                  </div>
                  <div className="space-y-1 mt-2">
                    <div>✓ <strong>主成分方向</strong></div>
                    <div>✓ 揭示数据内在结构</div>
                    <div>✓ 适用于PCA降维</div>
                    <div>✓ 几何意义清晰</div>
                    <div>✗ 计算相对较慢</div>
                    <div>✗ 对随机数生成不如Cholesky</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4">
              <div className="font-bold text-amber-700 mb-2 text-sm">选择建议</div>
              <div className="text-amber-600 text-xs space-y-1">
                <div>• <strong>生成随机数</strong>：优先选择Cholesky分解</div>
                <div>• <strong>PCA降维/特征提取</strong>：必须使用特征值分解</div>
                <div>• <strong>求解线性方程组</strong>：Cholesky分解更高效</div>
                <div>• <strong>理解数据结构</strong>：特征值分解提供更多信息</div>
                <div>• <strong>数值计算</strong>：两者都稳定，Cholesky略快</div>
              </div>
            </div>
          </div>

          {/* 几何意义 */}
          <div className="mt-10 bg-gradient-to-r from-orange-100 to-amber-100 rounded-2xl p-6 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              几何意义：列向量坐标
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-orange-700 mb-3">《矩阵力量》的视角</div>
              <div className="text-sm text-orange-600 space-y-2">
                <p>
                  建议大家回顾<strong>《矩阵力量》第12章和第24章</strong>，
                  从几何角度、数据角度深入理解Cholesky分解：
                </p>
                <div className="grid md:grid-cols-2 gap-2 mt-2">
                  <div className="bg-orange-50 rounded p-3 text-xs">
                    <strong>第12章：</strong><br/>
                    • 几何视角<br/>
                    • 线性变换<br/>
                    • 列向量坐标系统<br/>
                    • 椭圆的构造
                  </div>
                  <div className="bg-amber-50 rounded p-3 text-xs">
                    <strong>第24章：</strong><br/>
                    • 数据视角<br/>
                    • 格拉姆-施密特正交化<br/>
                    • QR分解关系<br/>
                    • 数值计算方法
                  </div>
                </div>
                <div className="bg-orange-50 rounded p-3 text-xs mt-2">
                  <strong>核心思想：</strong><br/>
                  L的列向量构成一组<strong>非正交</strong>但有序的坐标系统，
                  描述椭圆的方向和尺度。不同于特征向量的正交坐标系统。
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 13.5 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">Cholesky分解</div>
                <div className="text-xs text-slate-600">
                  • Σ = LL^T = R^T R<br/>
                  • L下三角，R上三角<br/>
                  • 正定矩阵专用<br/>
                  • 分解唯一
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">生成随机数</div>
                <div className="text-xs text-slate-600">
                  • X = ZR + E(X)<br/>
                  • Z标准正态独立<br/>
                  • R引入相关性<br/>
                  • 第15章详解
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">优势特点</div>
                <div className="text-xs text-slate-600">
                  • 计算速度快<br/>
                  • 数值稳定<br/>
                  • 列向量坐标<br/>
                  • 《矩阵力量》12、24章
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

        {/* Section 13.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              13.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">距离：欧氏距离 vs 马氏距离</h2>
              <p className="text-slate-500">Euclidean Distance vs Mahalanobis Distance</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              协方差矩阵还出现在<strong className="text-orange-600">距离度量运算</strong>中，
              比如马氏距离。本节比较欧氏距离和马氏距离，并引出下一节内容。
            </p>
          </div>

          {/* Interactive Component */}
          <DistanceComparisonPlay />

          {/* 欧氏距离 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📏 欧氏距离</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">二次型表达（公式56）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>从矩阵运算角度来看，欧氏距离的平方就是《矩阵力量》第5章介绍的<strong>二次型</strong>(quadratic form)。</p>
                  <p>空间中任意一点x到质心μ的欧氏距离为：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    d = ||(x-μ)|| = √[(x-μ)^T(x-μ)]<br/>
                    &nbsp;&nbsp;= √[Σ(j=1 to D) (xⱼ-μⱼ)²]
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">D=2（公式57）</div>
                  <div className="text-xs text-cyan-600 space-y-1">
                    <div className="bg-white rounded p-2">
                      d = ||(x-μ)|| = 1<br/>
                      代表圆心位于质心μ、半径为1的<strong>正圆</strong>
                    </div>
                    <div className="bg-white rounded p-2 mt-1 font-mono text-[10px]">
                      (x₁-μ₁)² + (x₂-μ₂)² = 1
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-4">
                  <div className="font-bold text-teal-700 mb-2 text-sm">D=3（公式58）</div>
                  <div className="text-xs text-teal-600 space-y-1">
                    <div className="bg-white rounded p-2">
                      d = ||(x-μ)|| = 1<br/>
                      代表圆心位于质心μ、半径为1的<strong>正球体</strong>
                    </div>
                    <div className="bg-white rounded p-2 mt-1 font-mono text-[10px]">
                      (x₁-μ₁)² + (x₂-μ₂)² + (x₃-μ₃)² = 1
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">等距线</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>当D&gt;3时，d = ||(x-μ)|| = 1 代表空间中的<strong>超球体</strong>。</p>
                  <p>
                    换个角度，D=2时，当d取不同值时，欧氏距离等距线则是<strong>一层层同心圆</strong>。<br/>
                    D=3时，当d取不同值时，欧氏距离等距线变成了<strong>一层层同心正球体</strong>。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">鸢尾花数据示例（公式59）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>鸢尾花数据的质心位于：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    μ = [5.843, 3.057, 3.758, 1.199]^T
                  </div>
                  <p className="mt-2">原点0和质心μ的欧氏距离为：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    d = ||μ|| = √(5.843² + 3.057² + 3.758² + 1.199²)<br/>
                    &nbsp;&nbsp;= √52.554 = 7.2492 cm
                  </div>
                  <div className="bg-blue-50 rounded p-3 text-xs mt-2">
                    <strong>注意：</strong>欧氏距离的单位为<strong>厘米</strong>（有单位）。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 马氏距离 */}
          <div className="mt-10 bg-gradient-to-br from-red-100 to-pink-100 rounded-2xl p-6 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4 text-center">🎯 马氏距离</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3">二次型表达（公式60-61）</div>
                <div className="text-sm text-red-600 space-y-2">
                  <p>马氏距离的平方也是二次型：</p>
                  <div className="font-mono bg-red-50 rounded p-3 text-xs">
                    d² = (x-μ)^T Σ^(-1) (x-μ)<br/>
                    &nbsp;&nbsp; = (x-μ)^T V Λ^(-1/2) Λ^(-1/2) V^T (x-μ)
                  </div>
                  <div className="text-xs mt-2">
                    其中Σ^(-1)是协方差矩阵的逆，也称<strong>集中矩阵</strong>(concentration matrix)。
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-700 mb-2 text-sm">D=2时的椭圆</div>
                  <div className="text-xs text-pink-600 space-y-1">
                    <div className="bg-white rounded p-2">
                      d = 1代表圆心位于质心μ的<strong>椭圆</strong>
                    </div>
                    <div className="bg-white rounded p-2 mt-1">
                      <strong>特殊情况（公式62-63）：</strong><br/>
                      如果Σ = diag([σ₁², σ₂²])，则椭圆解析式为：
                    </div>
                    <div className="bg-white rounded p-2 mt-1 font-mono text-[10px]">
                      (x₁-μ₁)²/σ₁² + (x₂-μ₂)²/σ₂² = 1
                    </div>
                    <div className="bg-white rounded p-2 mt-1">
                      这是<strong>正椭圆</strong>，圆心(μ₁,μ₂)，<br/>
                      半长轴σ₁，半短轴σ₂
                    </div>
                  </div>
                </div>

                <div className="bg-rose-50 rounded-lg p-4">
                  <div className="font-bold text-rose-700 mb-2 text-sm">一般情况（公式64）</div>
                  <div className="text-xs text-rose-600 space-y-1">
                    <div className="bg-white rounded p-2">
                      对于一般的协方差矩阵Σ₂ₓ₂，<br/>
                      需要利用<strong>特征值分解</strong>：
                    </div>
                    <div className="bg-white rounded p-2 mt-1 font-mono text-[10px]">
                      Σ = VΛV^T<br/>
                      Λ = diag([λ₁, λ₂])
                    </div>
                    <div className="bg-white rounded p-2 mt-1">
                      旋转椭圆的圆心：(μ₁,μ₂)<br/>
                      半长轴：√λ₁<br/>
                      半短轴：√λ₂<br/>
                      轴方向：v₁, v₂
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3">D=3时的椭球（公式65-66）</div>
                <div className="text-sm text-red-600 space-y-2">
                  <p>如果x有3个特征，d = 1代表圆心位于质心μ的<strong>椭球体</strong>。</p>
                  <p>对于对角协方差矩阵Σ = diag([σ₁², σ₂², σ₃²])，马氏距离d=1对应椭球解析式为：</p>
                  <div className="font-mono bg-red-50 rounded p-3 text-xs">
                    (x₁-μ₁)²/σ₁² + (x₂-μ₂)²/σ₂² + (x₃-μ₃)²/σ₃² = 1
                  </div>
                  <div className="bg-red-50 rounded p-3 text-xs mt-2">
                    σ₁、σ₂、σ₃都是椭球的<strong>半主轴</strong>(principal semi-axis)长度，<br/>
                    分别叫第一、第二、第三半主轴长度。
                  </div>
                  <p className="mt-2">
                    对于更一般的协方差矩阵Σ₃ₓ₃，需要通过特征值分解找到半主轴长度√λ₁、√λ₂、√λ₃。<br/>
                    三个主轴的方向则分别对应三个特征向量v₁、v₂、v₃。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3">等距线</div>
                <div className="text-sm text-red-600 space-y-2">
                  <p>当D&gt;3时，d = 1代表空间中的<strong>超椭球</strong>。</p>
                  <p>
                    D=2时，当d取不同值时，马氏距离等距线则是<strong>一层层同心椭圆</strong>。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3">鸢尾花数据示例（公式67-68）</div>
                <div className="text-sm text-red-600 space-y-2">
                  <p>原点0和质心μ的马氏距离平方值为：</p>
                  <div className="font-mono bg-red-50 rounded p-3 text-xs">
                    d² = (0-μ)^T Σ^(-1) (0-μ) = μ^T Σ^(-1) μ = 129.245
                  </div>
                  <p className="mt-2">开平方得到马氏距离：</p>
                  <div className="font-mono bg-red-50 rounded p-3 text-xs">
                    d = √129.245 = 11.3686
                  </div>
                  <div className="bg-red-50 rounded p-3 text-xs mt-2">
                    <strong>注意：</strong>马氏距离<strong>没有单位</strong>。<br/>
                    更准确地说，马氏距离的单位是<strong>标准差</strong>，<br/>
                    d = 11.3686代表马氏距离为"11.3686个均方差"。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键对比 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              欧氏距离 vs 马氏距离对比
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">欧氏距离</div>
                <div className="text-blue-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>公式：</strong><br/>
                    d² = (x-μ)^T(x-μ) = ||x-μ||²
                  </div>
                  <div className="space-y-1 mt-2">
                    <div>✓ 简单直观</div>
                    <div>✓ 计算快速</div>
                    <div>✓ 等距线：圆/球</div>
                    <div>✓ <strong>有单位</strong>（如cm）</div>
                    <div>✗ 不考虑数据相关性</div>
                    <div>✗ 不考虑方差差异</div>
                    <div>✗ 各方向等权重</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4">
                <div className="font-bold text-red-700 mb-2">马氏距离</div>
                <div className="text-red-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>公式：</strong><br/>
                    d² = (x-μ)^T Σ^(-1) (x-μ)
                  </div>
                  <div className="space-y-1 mt-2">
                    <div>✓ 考虑数据相关性</div>
                    <div>✓ 考虑方差差异</div>
                    <div>✓ 等距线：椭圆/椭球</div>
                    <div>✓ <strong>无量纲</strong>（标准差）</div>
                    <div>✓ 符合数据分布</div>
                    <div>✗ 需要计算Σ^(-1)</div>
                    <div>✗ 计算较复杂</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4">
              <div className="font-bold text-amber-700 mb-2 text-sm">应用场景</div>
              <div className="text-amber-600 text-xs space-y-1">
                <div>• <strong>欧氏距离</strong>：适用于各特征尺度相同、无相关性的场景</div>
                <div>• <strong>马氏距离</strong>：适用于需要考虑数据协方差结构的场景</div>
                <div>• <strong>异常检测</strong>：马氏距离能更好地识别异常值</div>
                <div>• <strong>分类算法</strong>：如高斯判别分析使用马氏距离</div>
                <div>• <strong>聚类分析</strong>：马氏距离考虑簇的形状</div>
              </div>
            </div>
          </div>

          {/* 引出下一节 */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">承上启下</h4>
                <div className="text-purple-900/80 text-sm space-y-2">
                  <p>
                    有了本节内容铺垫，下一节深入探讨<strong>协方差的几何内涵</strong>。
                  </p>
                  <p>
                    本书第23章还会继续探讨马氏距离的应用。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 13.6 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">欧氏距离</div>
                <div className="text-xs text-slate-600">
                  • d² = (x-μ)^T(x-μ)<br/>
                  • 二次型<br/>
                  • 等距线：圆/球<br/>
                  • 有单位
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">马氏距离</div>
                <div className="text-xs text-slate-600">
                  • d² = (x-μ)^T Σ^(-1) (x-μ)<br/>
                  • 二次型<br/>
                  • 等距线：椭圆/椭球<br/>
                  • 无量纲（标准差）
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">几何意义</div>
                <div className="text-xs text-slate-600">
                  • 半主轴：√λⱼ<br/>
                  • 轴方向：特征向量<br/>
                  • 考虑协方差结构<br/>
                  • 异常检测、分类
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

        {/* Section 13.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              13.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">几何视角：超椭球、椭球、椭圆</h2>
              <p className="text-slate-500">Geometric Perspective: Hyperellipsoid, Ellipsoid, Ellipse</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              有了第13.6节的铺垫，本节深入探讨<strong className="text-purple-600">协方差的几何内涵</strong>。
              通过投影的方法，我们可以将四维空间的超椭球可视化在三维空间和二维平面上。
            </p>
          </div>

          {/* Interactive Component */}
          <EllipsoidProjectionPlay />

          {/* "旋转"超椭球 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">🌐 "旋转"超椭球（4D）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">超椭球定义</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>根据上一节所学，如果D=4，(x-μ)^T Σ^(-1) (x-μ) = 1 代表四维空间ℝ⁴中圆心位于μ的超椭球。</p>
                  <p>对于鸢尾花样本数据X，在ℝ⁴中代表数据的超椭球的圆心位于E(X)。</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">圆心位置（公式69）</div>
                  <div className="text-xs text-cyan-600">
                    <div className="bg-white rounded p-2">
                      <div className="font-mono text-[10px]">
                        E(X) = [5.843, 3.057, 3.758, 1.199]^T
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 rounded-lg p-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">半主轴长度（公式70）</div>
                  <div className="text-xs text-indigo-600">
                    <div className="bg-white rounded p-2">
                      根据特征值分解：<br/>
                      √λ₁ = 2.056<br/>
                      √λ₂ = 0.492<br/>
                      √λ₃ = 0.280<br/>
                      √λ₄ = 0.154
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">主轴方向（公式71）</div>
                  <div className="text-xs text-purple-600">
                    <div className="bg-white rounded p-2">
                      <div className="font-mono text-[10px]">
                        V = [v₁, v₂, v₃, v₄]<br/>
                        四个列向量<br/>
                        构成正交基
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">可视化挑战</div>
                <div className="text-sm text-purple-600">
                  <p>
                    显然，在纸面上很难可视化一个四维空间的超椭球。<br/>
                    因此我们选择用<strong>投影</strong>的办法将超椭球投影在不同三维空间、二维平面上。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* "旋转"超椭球投影到三维空间 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📦</span>
              "旋转"超椭球投影到三维空间
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">投影到x₁x₂x₃空间（公式72-77）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>四维空间超椭球在x₁x₂x₃这个三维空间的投影，结果是个圆心位于质心的<strong>椭球</strong>。</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">步骤1：协方差矩阵投影（公式72）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <p>将4×4协方差矩阵Σ"投影"到x₁x₂x₃空间：</p>
                    <div className="font-mono bg-white rounded p-3 text-[10px]">
                      Σ₁₂₃ = [I₃ 0] Σ [I₃ 0]^T
                    </div>
                    <p>相当于从Σ消去了第4行和第4列得到Σ₁₂₃。</p>
                  </div>
                </div>

                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">步骤2：数据投影（公式73）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <p>从数据角度来看，原始数据矩阵X₁₅₀ₓ₄先投影得到X₁₂₃：</p>
                    <div className="font-mono bg-white rounded p-3 text-[10px]">
                      X₁₂₃ = X [I₃ 0]^T = [x₁, x₂, x₃]
                    </div>
                    <p>相当于保留了X的前三列数据。X₁₂₃再算协方差矩阵结果就是Σ₁₂₃。</p>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-4">
                  <div className="font-bold text-teal-700 mb-2 text-sm">步骤3：质心投影（公式75）</div>
                  <div className="text-xs text-teal-600 space-y-2">
                    <p>四维空间超椭球的圆心E(X)在x₁x₂x₃三维空间的位置：</p>
                    <div className="font-mono bg-white rounded p-3 text-[10px]">
                      E(X)[e₁ e₂ e₃] = [5.843, 3.057, 3.758]^T
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 rounded-lg p-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">步骤4：特征值分解Σ₁₂₃（公式77）</div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <p>椭球的三个主轴方向需要特征值分解Σ₁₂₃：</p>
                    <div className="font-mono bg-white rounded p-3 text-[10px]">
                      Σ₁₂₃ = VΛV^T<br/>
                      Λ = diag([3.691, 0.241, 0.059])
                    </div>
                    <p>椭球的三个半主轴长度为：√3.691 = 1.921, √0.241 = 0.491, √0.059 = 0.243</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">四种三维投影（图25）</div>
                <div className="text-sm text-blue-600">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-blue-50 rounded p-3">
                      <strong>(a) x₁x₂x₃空间：</strong>Σ₁₂₃<br/>
                      <span className="text-xs">Σ的前3×3子矩阵</span>
                    </div>
                    <div className="bg-indigo-50 rounded p-3">
                      <strong>(b) x₁x₂x₄空间：</strong>Σ₁₂₄<br/>
                      <span className="text-xs">去掉第3行和第3列</span>
                    </div>
                    <div className="bg-cyan-50 rounded p-3">
                      <strong>(c) x₁x₃x₄空间：</strong>Σ₁₃₄<br/>
                      <span className="text-xs">去掉第2行和第2列</span>
                    </div>
                    <div className="bg-teal-50 rounded p-3">
                      <strong>(d) x₂x₃x₄空间：</strong>Σ₂₃₄<br/>
                      <span className="text-xs">去掉第1行和第1列</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-amber-700 mb-2 text-sm">重要说明</div>
                <div className="text-xs text-amber-600 space-y-1">
                  <div>• 图25中的蓝、红、绿箭头代表三维椭球的第一、第二、第三主轴方向</div>
                  <div>• 这些主轴方向<strong>不是</strong>原4维空间V在3维中的投影</div>
                  <div>• V在ℝ³中应该有四个"影子"，而不是三个</div>
                  <div>• 只有V沿着vⱼ方向投影，vⱼ的分量才会消失（如正午阳光下的柱子"没有"影子）</div>
                </div>
              </div>
            </div>
          </div>

          {/* "旋转"椭球投影到二维平面 */}
          <div className="mt-10 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              "旋转"椭球投影到二维平面
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">投影到x₁x₂平面（公式79-80）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>以x₁x₂平面为例，先将4×4协方差矩阵Σ投影到x₁x₂平面：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    Σ₁₂ = [[0.686, -0.042],<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[-0.042, 0.190]]
                  </div>
                  <p className="mt-2">对Σ₁₂进行特征值分解：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-xs">
                    Σ₁₂ = VΛV^T<br/>
                    Λ = diag([0.689, 0.186])
                  </div>
                  <p className="mt-2">
                    在x₁x₂平面上椭圆的半长轴、半短轴长度分别为√0.689 = 0.830、√0.186 = 0.431。<br/>
                    单位都是厘米cm。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">六种二维投影（图27）</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>不考虑x_i、x_j顺序，ℝ⁴中超椭球朝x_ix_j面投影，一共可以获得C(4,2) = 6个不同平面上的椭圆投影结果：</p>
                  <div className="grid md:grid-cols-3 gap-2 mt-2">
                    {[
                      { name: 'x₁x₂', desc: 'Σ₁₂: 2×2子矩阵' },
                      { name: 'x₁x₃', desc: 'Σ₁₃: 选第1,3行列' },
                      { name: 'x₁x₄', desc: 'Σ₁₄: 选第1,4行列' },
                      { name: 'x₂x₃', desc: 'Σ₂₃: 选第2,3行列' },
                      { name: 'x₂x₄', desc: 'Σ₂₄: 选第2,4行列' },
                      { name: 'x₃x₄', desc: 'Σ₃₄: 选第3,4行列' }
                    ].map((proj, i) => (
                      <div key={i} className="bg-cyan-50 rounded p-2">
                        <div className="font-bold text-cyan-700">{proj.name}平面</div>
                        <div className="text-[10px]">{proj.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2 text-sm">投影层次结构</div>
                <div className="text-xs text-blue-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>4D → 3D：</strong>超椭球 → 椭球（4种三维投影）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>4D → 2D：</strong>超椭球 → 椭圆（6种二维投影）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>3D → 2D：</strong>椭球 → 椭圆（图26，3种二维投影）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 矩形的面积、对角线长度 */}
          <div className="mt-10 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📏</span>
              矩形的面积、对角线长度（图28）
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">椭圆与相切矩形</div>
                <div className="text-sm text-green-600">
                  <p>椭圆相切于矩形的四条边。这个矩形的几何性质揭示了协方差矩阵的重要特征。</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">方法一：平行于坐标轴</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>图28(a) 完整矩形：</strong><br/>
                      四个顶点：(μ₁±σ₁, μ₂±σ₂)<br/>
                      面积 = 4σ₁σ₂
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>图28(c) 1/4矩形：</strong><br/>
                      面积 = σ₁σ₂<br/>
                      <div className="font-mono text-[10px] mt-1">
                        对角线 = √(σ₁² + σ₂²)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= √tr(Σ₂ₓ₂)  (公式81)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">方法二：平行于主轴</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>图28(b) 完整矩形：</strong><br/>
                      两组对边分别平行于v₁、v₂<br/>
                      <div className="font-mono text-[10px] mt-1">
                        面积 = 4√λ₁√λ₂<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 4√det(Σ₂ₓ₂)  (公式82)
                      </div>
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>图28(d) 1/4矩形：</strong><br/>
                      面积 = √(λ₁λ₂) = √det(Σ₂ₓ₂)<br/>
                      <div className="font-mono text-[10px] mt-1">
                        对角线 = √(λ₁ + λ₂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= √tr(Λ₂ₓ₂)  (公式83)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">重要几何性质（公式81-83）</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-green-50 rounded p-3">
                      <strong>迹（Trace）：</strong><br/>
                      <div className="font-mono text-xs mt-1">
                        √tr(Σ) = √(σ₁² + σ₂²) = √(λ₁ + λ₂)
                      </div>
                      <div className="text-xs mt-1">
                        • 对角线长度<br/>
                        • <strong>旋转不变</strong>
                      </div>
                    </div>
                    <div className="bg-emerald-50 rounded p-3">
                      <strong>行列式（Determinant）：</strong><br/>
                      <div className="font-mono text-xs mt-1">
                        √det(Σ) = √(λ₁λ₂)
                      </div>
                      <div className="text-xs mt-1">
                        • 矩形面积<br/>
                        • 体积的度量
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-50 rounded p-3 mt-2">
                    <strong>承上启下：</strong>这是本书<strong>下一章（第14章）</strong>要讨论协方差的重要几何性质之一。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* "正"超椭球 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⭐</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">"正"超椭球投影（公式84-86）</h4>
                <div className="text-amber-900/80 text-sm space-y-2">
                  <p>
                    前文的"旋转"超椭球经过旋转之后得到"正"超椭球，<br/>
                    这个"正"超椭球对应的协方差矩阵为<strong>Λ</strong>（对角矩阵）：
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    Λ = diag([4.228, 0.242, 0.078, 0.023])
                  </div>
                  <p>"正"超椭球的解析式为：</p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    y₁²/4.228 + y₂²/0.242 + y₃²/0.078 + y₄²/0.023 = 1
                  </div>
                  <p>
                    图29所示为"正"超椭球在四个三维空间中投影得到的椭球。<br/>
                    图30所示为"正"超椭球在6个平面上的投影结果。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 相关性系数矩阵 */}
          <div className="mt-10 bg-gradient-to-r from-pink-50 to-rose-50 border-l-4 border-pink-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🔗</span>
              <div>
                <h4 className="font-bold text-pink-800 mb-2">相关性系数矩阵的几何解释</h4>
                <div className="text-pink-900/80 text-sm space-y-2">
                  <p>
                    相关性系数矩阵<strong>P</strong>也可以做特征值分解，<br/>
                    也就是说P也可以有类似协方差矩阵的几何解释。
                  </p>
                  <p>
                    根据图16，相关性系数矩阵P对应的超椭球的半主轴长度分别为：<br/>
                    √2.918 = 1.708、√0.914 = 0.956、√0.146 = 0.383、√0.021 = 0.143
                  </p>
                  <p>
                    <strong>注意：</strong>相关性系数矩阵可以视作<strong>Z分数的协方差矩阵</strong>。
                  </p>
                  <p>
                    图31所示为相关系数矩阵所代表的四维空间的"旋转"超椭球在三维空间中的四个投影。<br/>
                    图32所示为这个超椭球在六个平面的投影。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 13.7 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">超椭球（4D）</div>
                <div className="text-xs text-slate-600">
                  • 圆心：μ = E(X)<br/>
                  • 半主轴：√λⱼ<br/>
                  • 主轴方向：vⱼ<br/>
                  • 难以直接可视化
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">投影可视化</div>
                <div className="text-xs text-slate-600">
                  • 4D→3D: 4种椭球<br/>
                  • 4D→2D: 6种椭圆<br/>
                  • 3D→2D: 3种椭圆<br/>
                  • 投影协方差需重新分解
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">矩形性质</div>
                <div className="text-xs text-slate-600">
                  • 面积：√det(Σ)<br/>
                  • 对角线：√tr(Σ)<br/>
                  • 迹旋转不变<br/>
                  • 连接第14章
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch12" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第12章 条件高斯分布
          </Link>
          <Link href="/book5/ch14" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            第14章 →
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
