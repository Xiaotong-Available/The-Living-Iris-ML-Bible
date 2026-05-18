'use client';
import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const DataMatrixOperations = dynamic(
  () => import('@/components/books/book5/viz/DataMatrixOperations'),
  { ssr: false }
);

const StatisticalDescriptorsPlay = dynamic(
  () => import('@/components/books/book5/viz/StatisticalDescriptorsPlay'),
  { ssr: false }
);

const CovarianceCorrelationPlay = dynamic(
  () => import('@/components/books/book5/viz/CovarianceCorrelationPlay'),
  { ssr: false }
);

const ProbabilityPlay = dynamic(
  () => import('@/components/books/book5/viz/ProbabilityPlay'),
  { ssr: false }
);

const DiscreteDistributionsPlay = dynamic(
  () => import('@/components/books/book5/viz/DiscreteDistributionsPlay'),
  { ssr: false }
);

const ContinuousDistributionsPlay = dynamic(
  () => import('@/components/books/book5/viz/ContinuousDistributionsPlay'),
  { ssr: false }
);

const GaussianDistribution3D = dynamic(
  () => import('@/components/books/book5/viz/GaussianDistribution3D'),
  { ssr: false }
);

const FrequentistInferencePlay = dynamic(
  () => import('@/components/books/book5/viz/FrequentistInferencePlay'),
  { ssr: false }
);

const BayesianInferencePlay = dynamic(
  () => import('@/components/books/book5/viz/BayesianInferencePlay'),
  { ssr: false }
);

export default function Chapter01() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Chapter 1: 本书概率统计全景
          </h1>
          <p className="text-xl text-indigo-100">
            Landscape of Statistics and Probability
          </p>
          <p className="text-sm text-indigo-200 mt-4 italic">
            "概率论作为数学学科，可以且应该从公理开始建设，和几何、代数的思路一样。"
          </p>
          <p className="text-xs text-indigo-300 mt-2">
            —— 安德雷·柯尔莫哥洛夫 (Andrey Kolmogorov)
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Introduction */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-500 p-6 rounded-r-xl">
            <h3 className="text-lg font-bold text-yellow-800 mb-2">
              ⚠️ 章节说明
            </h3>
            <p className="text-slate-700 mb-2">
              本章是全书的"<strong>数学手册</strong>"和"<strong>备忘录</strong>"，用范式化方式罗列本书100个核心公式。
            </p>
            <p className="text-slate-700">
              公式连篇，可能是"鸢尾花书"最枯燥无味的一章。但本章之后，我们就用<strong>丰富的图形</strong>给这些公式以<strong>色彩和温度</strong>。
            </p>
          </div>
        </section>

        {/* Section 1.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              1.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">必备数学工具：线性代数小测验</h2>
              <p className="text-slate-500">Linear Algebra Prerequisites Quiz</p>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-4">
              本书前文提到，《统计至简》一册的核心特点是<strong>多元</strong>。《矩阵力量》中介绍的线性代数工具是本书核心数学工具。因此，在开始本书阅读之前，请大家完成本节这个小测验。
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6">
              <p className="text-slate-700">
                <strong className="text-blue-800">📖 学习建议</strong>：
                如果大家能够轻松完成这个测验，欢迎大家开始本书后续内容学习；否则，建议大家重温《矩阵力量》中相关数学工具。
              </p>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-4">测验内容涵盖</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-700 mb-2">📊 数据矩阵</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 质心计算</li>
                  <li>• 中心化数据</li>
                  <li>• 标准化数据</li>
                  <li>• 格拉姆矩阵</li>
                  <li>• 协方差矩阵</li>
                  <li>• 相关系数矩阵</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <h4 className="font-bold text-purple-700 mb-2">🔷 协方差矩阵</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 正定性条件</li>
                  <li>• 二元函数图像</li>
                  <li>• 等高线形状</li>
                  <li>• 相关系数范围</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <h4 className="font-bold text-green-700 mb-2">🔺 Cholesky分解</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 分解前提条件</li>
                  <li>• 上三角矩阵R特点</li>
                  <li>• 几何角度理解</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <h4 className="font-bold text-orange-700 mb-2">⚡ 特征值分解</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• V矩阵特殊性质</li>
                  <li>• Λ矩阵特点</li>
                  <li>• 向量空间理解</li>
                  <li>• 几何意义</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <h4 className="font-bold text-red-700 mb-2">🔬 奇异值分解</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 四种SVD类型</li>
                  <li>• 奇异值与特征值关系</li>
                  <li>• 向量四个空间联系</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <h4 className="font-bold text-pink-700 mb-2">📈 多元高斯分布</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• PDF公式含义</li>
                  <li>• 马氏距离定义</li>
                  <li>• 与欧氏距离差别</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 数据矩阵操作交互 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">交互式数据矩阵操作</h3>
            <p className="text-slate-600 mb-4">
              下面的可视化演示了数据矩阵的各种核心操作。调整参数，观察不同操作的结果。
            </p>
            <DataMatrixOperations />
          </div>

          {/* 测验说明 */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-3">💡 测验答案</h3>
            <p className="text-slate-700 mb-2">
              本书不就上述题目给出具体答案，所有答案都在《矩阵力量》一册，请大家自行查阅。
            </p>
            <p className="text-slate-600 text-sm">
              本章下面先用数学手册、备忘录这种范式罗列本书中100个核心公式，每一节对应本书一个板块。而本章之后，我们就用丰富的图形给这些公式以色彩和温度。
            </p>
          </div>
        </section>

        {/* Section 1.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              1.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">统计描述</h2>
              <p className="text-slate-500">Statistical Description</p>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-6">
              给定随机变量 X 的 n 个样本 {'{'}x⁽¹⁾, x⁽²⁾, …, x⁽ⁿ⁾{'}'}, 我们需要用统计量来描述数据的特征。
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-4">核心统计量</h3>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-3">样本均值</h4>
                <div className="bg-white rounded p-3 font-mono text-sm text-center mb-2">
                  μ̄ = (1/n) Σxᵢ
                </div>
                <p className="text-xs text-slate-600">
                  数据的中心位置，所有观测值的算术平均
                </p>
              </div>

              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-3">样本方差</h4>
                <div className="bg-white rounded p-3 font-mono text-xs text-center mb-2">
                  σ² = [1/(n-1)] Σ(xᵢ-μ̄)²
                </div>
                <p className="text-xs text-slate-600">
                  数据的离散程度，偏离均值的平方平均（除以n-1是贝塞尔修正）
                </p>
              </div>

              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
                <h4 className="font-bold text-purple-800 mb-3">样本标准差</h4>
                <div className="bg-white rounded p-3 font-mono text-sm text-center mb-2">
                  σ = √σ²
                </div>
                <p className="text-xs text-slate-600">
                  与原始数据同量纲的离散度度量，方差的平方根
                </p>
              </div>
            </div>
          </div>

          {/* 统计描述量可视化 */}
          <div className="mb-8">
            <StatisticalDescriptorsPlay />
          </div>

          {/* 协方差和相关系数 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">协方差与相关系数</h3>
            
            <p className="text-slate-700 mb-4">
              对于样本数据，随机变量 X 和 Y 的协方差和相关系数衡量它们之间的线性关系：
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-orange-50 border-l-4 border-orange-500 rounded-r-lg p-4">
                <h4 className="font-bold text-orange-800 mb-2">协方差 Covariance</h4>
                <div className="bg-white rounded p-3 font-mono text-xs text-center mb-2">
                  cov(X,Y) = [1/(n-1)] Σ(xᵢ-μₓ)(yᵢ-μᵧ)
                </div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 正值：正相关</li>
                  <li>• 负值：负相关</li>
                  <li>• 零：无线性关系</li>
                  <li>• 单位：X单位 × Y单位</li>
                </ul>
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">相关系数 Correlation</h4>
                <div className="bg-white rounded p-3 font-mono text-xs text-center mb-2">
                  ρ(X,Y) = cov(X,Y) / (σₓ × σᵧ)
                </div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 取值范围：-1 ≤ ρ ≤ 1</li>
                  <li>• ρ = 1：完全正相关</li>
                  <li>• ρ = -1：完全负相关</li>
                  <li>• 无量纲（标准化）</li>
                </ul>
              </div>
            </div>

            <CovarianceCorrelationPlay />
          </div>

          {/* 重要说明 */}
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
            <p className="text-sm text-slate-700">
              <strong className="text-yellow-700">📝 符号说明</strong>：
              注意，除非特殊说明，本书一般不从符号上区分总体、样本的均值、方差、标准差等。
            </p>
          </div>
        </section>

        {/* Section 1.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              1.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">概率</h2>
              <p className="text-slate-500">Probability</p>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-6">
              概率论是统计学的理论基础。本节涵盖概率的核心概念：古典概率、条件概率、贝叶斯定理和独立性。
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-4">概率核心公式</h3>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-3">🎲 古典概率</h4>
                <div className="bg-white rounded p-3 font-mono text-sm text-center mb-2">
                  P(A) = n<sub>A</sub> / n
                </div>
                <p className="text-xs text-slate-600">
                  样本空间由 n 个等可能事件构成，事件A包含 n<sub>A</sub> 个结果
                </p>
              </div>

              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
                <h4 className="font-bold text-purple-800 mb-3">🔀 条件概率</h4>
                <div className="bg-white rounded p-3 font-mono text-sm text-center mb-2">
                  P(A|B) = P(A,B) / P(B)
                </div>
                <p className="text-xs text-slate-600">
                  在事件B发生的条件下，事件A发生的概率
                </p>
              </div>

              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-3">🎯 贝叶斯定理</h4>
                <div className="bg-white rounded p-3 font-mono text-xs text-center mb-2">
                  P(A|B) = P(B|A) × P(A) / P(B)
                </div>
                <p className="text-xs text-slate-600">
                  从先验概率P(A)和似然P(B|A)计算后验概率P(A|B)
                </p>
              </div>

              <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
                <h4 className="font-bold text-orange-800 mb-3">⚡ 独立性</h4>
                <div className="bg-white rounded p-3 font-mono text-sm text-center mb-2">
                  P(A,B) = P(A) × P(B)
                </div>
                <p className="text-xs text-slate-600">
                  A和B独立时，联合概率等于边缘概率之积
                </p>
              </div>
            </div>
          </div>

          {/* 概率交互演示 */}
          <div className="mb-8">
            <ProbabilityPlay />
          </div>

          {/* 全概率定理 */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-bold text-indigo-800 mb-3">🔄 全概率定理</h3>
            <p className="text-slate-700 mb-3">
              假设 A₁, A₂, …, Aₙ 互不相容，形成对样本空间 Ω 的分割，且 P(Aᵢ) {'>'} 0，对于空间 Ω 中任意事件 B：
            </p>
            <div className="bg-white rounded-lg p-4 font-mono text-center">
              P(B) = Σ P(Aᵢ,B) = Σ P(B|Aᵢ) × P(Aᵢ)
            </div>
            <p className="text-sm text-slate-600 mt-3">
              全概率定理将复杂事件的概率分解为多个简单事件的概率之和
            </p>
          </div>

          {/* 离散随机变量 */}
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">📊 离散随机变量</h3>
            
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-blue-700 mb-2">概率质量函数 (PMF)</h4>
                <div className="font-mono text-sm bg-slate-50 p-3 rounded mb-2">
                  Σ p<sub>X</sub>(x) = 1,  0 ≤ p<sub>X</sub>(x) ≤ 1
                </div>
                <p className="text-sm text-slate-600">离散随机变量各取值的概率之和为1</p>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-green-700 mb-2">期望值 E(X)</h4>
                <div className="font-mono text-sm bg-slate-50 p-3 rounded mb-2">
                  E(X) = Σ x × p<sub>X</sub>(x)
                </div>
                <p className="text-sm text-slate-600">随机变量的加权平均，权重为概率</p>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-purple-700 mb-2">方差 var(X)</h4>
                <div className="font-mono text-sm bg-slate-50 p-3 rounded mb-2">
                  var(X) = Σ (x - E(X))² × p<sub>X</sub>(x)
                </div>
                <p className="text-sm text-slate-600">随机变量偏离期望的平方的加权平均</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              1.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">高斯分布</h2>
              <p className="text-slate-500">Gaussian Distribution</p>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-6">
              高斯分布（正态分布）是统计学中<strong>最重要</strong>的连续分布，在自然界和社会科学中广泛存在。
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-4">一元高斯分布</h3>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-6">
              <h4 className="font-bold text-green-800 mb-3">📊 一元正态分布公式</h4>
              <div className="bg-white rounded-lg p-4 font-mono text-center mb-3">
                f(x) = (1/σ√(2π)) × exp(-(x-μ)²/(2σ²))
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-lg p-3">
                  <div className="font-bold text-blue-700 mb-1">参数</div>
                  <ul className="text-slate-600 space-y-1 text-xs">
                    <li>• <strong>μ</strong>: 均值，控制中心位置</li>
                    <li>• <strong>σ</strong>: 标准差，控制分散程度</li>
                    <li>• σ² 是方差</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-bold text-purple-700 mb-1">标准正态分布</div>
                  <ul className="text-slate-600 space-y-1 text-xs">
                    <li>• μ = 0, σ = 1</li>
                    <li>• 记作 N(0,1)</li>
                    <li>• Z = (X-μ)/σ 标准化</li>
                  </ul>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-4">二元高斯分布</h3>
            
            <p className="text-slate-700 mb-4">
              如果 (X, Y) 服从二元高斯分布，且相关性系数不为 ±1，其概率密度函数为：
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6">
              <div className="font-mono text-xs text-center mb-2">
                f(x,y) = 1/(2πσ₁σ₂√(1-ρ²)) × exp(-Q/(2(1-ρ²)))
              </div>
              <p className="text-xs text-slate-600 text-center">
                其中 Q = (x-μ₁)²/σ₁² + (y-μ₂)²/σ₂² - 2ρ(x-μ₁)(y-μ₂)/(σ₁σ₂)
              </p>
            </div>
          </div>

          {/* 3D Gaussian可视化 */}
          <div className="mb-8">
            <GaussianDistribution3D />
          </div>

          {/* 边缘分布 */}
          <div className="bg-slate-50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">📐 边缘分布</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">X的边缘分布</div>
                <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">
                  X ~ N(μ₁, σ₁²)
                </div>
                <p className="text-xs text-slate-600">
                  X服从均值为μ₁、方差为σ₁²的一元正态分布
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="font-bold text-purple-700 mb-2">Y的边缘分布</div>
                <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">
                  Y ~ N(μ₂, σ₂²)
                </div>
                <p className="text-xs text-slate-600">
                  Y服从均值为μ₂、方差为σ₂²的一元正态分布
                </p>
              </div>
            </div>
          </div>

          {/* 多元高斯分布 */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🎯 多元高斯分布</h3>
            <div className="bg-white rounded-lg p-4 mb-4">
              <div className="font-mono text-xs text-center mb-3">
                f(x) = 1/((2π)^(D/2)|Σ|^(1/2)) × exp(-1/2(x-μ)ᵀΣ⁻¹(x-μ))
              </div>
              <p className="text-sm text-slate-700 mb-3">
                其中：
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• <strong>x</strong>: D维随机向量</li>
                <li>• <strong>μ</strong>: D维均值向量</li>
                <li>• <strong>Σ</strong>: D×D协方差矩阵（正定）</li>
                <li>• <strong>(x-μ)ᵀΣ⁻¹(x-μ)</strong>: 马氏距离的平方</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-blue-700 mb-2">条件分布</div>
                <p className="text-xs text-slate-600">
                  给定X=x条件下，Y仍服从正态分布，且条件期望和条件方差可以显式计算。
                </p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-green-700 mb-2">重要性质</div>
                <p className="text-xs text-slate-600">
                  高斯分布的线性变换、边缘化、条件化结果仍是高斯分布。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              1.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">随机变量与分布</h2>
              <p className="text-slate-500">Random Variables and Distributions</p>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-6">
              本节系统总结离散和连续随机变量的常见分布族，这些分布是统计建模和机器学习的基础。
            </p>
          </div>

          {/* 离散分布 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">🎲 离散分布</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">离散均匀分布</h4>
                <div className="font-mono text-xs bg-white p-2 rounded mb-2">
                  P(X=x) = 1/(b-a+1)
                </div>
                <p className="text-xs text-slate-600">
                  x ∈ [a, b]，每个整数值概率相等
                </p>
              </div>

              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">伯努利分布</h4>
                <div className="font-mono text-xs bg-white p-2 rounded mb-2">
                  P(X=x) = p^x(1-p)^(1-x)
                </div>
                <p className="text-xs text-slate-600">
                  x ∈ {'{'}0,1{'}'}，描述单次试验
                </p>
              </div>

              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
                <h4 className="font-bold text-purple-800 mb-2">二项分布</h4>
                <div className="font-mono text-xs bg-white p-2 rounded mb-2">
                  P(X=k) = C(n,k)p^k(1-p)^(n-k)
                </div>
                <p className="text-xs text-slate-600">
                  n次独立重复试验中成功k次
                </p>
              </div>

              <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
                <h4 className="font-bold text-orange-800 mb-2">泊松分布</h4>
                <div className="font-mono text-xs bg-white p-2 rounded mb-2">
                  P(X=k) = λ^k e^(-λ) / k!
                </div>
                <p className="text-xs text-slate-600">
                  单位时间内事件发生次数
                </p>
              </div>
            </div>

            <DiscreteDistributionsPlay />
          </div>

          {/* 连续分布 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">📈 连续分布</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">连续均匀分布</h4>
                <div className="font-mono text-xs bg-white p-2 rounded mb-2">
                  f(x) = 1/(b-a), a ≤ x ≤ b
                </div>
                <p className="text-xs text-slate-600">
                  在区间[a,b]上概率密度恒定
                </p>
              </div>

              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">正态分布</h4>
                <div className="font-mono text-xs bg-white p-2 rounded mb-2">
                  f(x) = (1/σ√(2π))e^(-(x-μ)²/(2σ²))
                </div>
                <p className="text-xs text-slate-600">
                  最重要的连续分布，中心极限定理
                </p>
              </div>

              <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
                <h4 className="font-bold text-orange-800 mb-2">指数分布</h4>
                <div className="font-mono text-xs bg-white p-2 rounded mb-2">
                  f(x) = λe^(-λx), x ≥ 0
                </div>
                <p className="text-xs text-slate-600">
                  等待时间、寿命分析、无记忆性
                </p>
              </div>

              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
                <h4 className="font-bold text-purple-800 mb-2">Beta分布</h4>
                <div className="font-mono text-xs bg-white p-2 rounded mb-2">
                  f(x) = x^(α-1)(1-x)^(β-1)/B(α,β)
                </div>
                <p className="text-xs text-slate-600">
                  定义在[0,1]，贝叶斯先验分布
                </p>
              </div>
            </div>

            <ContinuousDistributionsPlay />
          </div>

          {/* 随机变量的函数 */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">🔄 随机变量的函数</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-blue-700 mb-2">线性组合</h4>
                <p className="text-sm text-slate-700 mb-2">
                  如果 Y = aX₁ + bX₂，则：
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded p-3">
                    <div className="text-xs text-slate-600 mb-1">期望</div>
                    <div className="font-mono text-xs">
                      E(Y) = aE(X₁) + bE(X₂)
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded p-3">
                    <div className="text-xs text-slate-600 mb-1">方差</div>
                    <div className="font-mono text-xs">
                      Var(Y) = a²Var(X₁) + b²Var(X₂) + 2ab·Cov(X₁,X₂)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-purple-700 mb-2">向量投影</h4>
                <p className="text-sm text-slate-700 mb-2">
                  如果 χ ~ N(μ, Σ)，向量 χ 在单位向量 v 方向上投影得到 Y = vᵀχ：
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded p-3">
                    <div className="text-xs text-slate-600 mb-1">期望</div>
                    <div className="font-mono text-xs">
                      E(Y) = vᵀμ
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded p-3">
                    <div className="text-xs text-slate-600 mb-1">方差</div>
                    <div className="font-mono text-xs">
                      Var(Y) = vᵀΣv
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  💡 这是<strong>PCA主成分分析</strong>的数学基础！
                </p>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-green-700 mb-2">矩阵变换</h4>
                <p className="text-sm text-slate-700 mb-2">
                  如果 χ ~ N(μ_χ, Σ_χ)，γ = Vᵀχ（V为正交矩阵）：
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded p-3">
                    <div className="text-xs text-slate-600 mb-1">期望向量</div>
                    <div className="font-mono text-xs">
                      E(γ) = Vᵀμ_χ
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded p-3">
                    <div className="text-xs text-slate-600 mb-1">协方差矩阵</div>
                    <div className="font-mono text-xs">
                      Var(γ) = VᵀΣ_χV
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-700 rounded-xl font-bold text-lg">
              1.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">频率派推断</h2>
              <p className="text-slate-500">Frequentist Statistical Inference</p>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-6">
              频率派统计学将参数视为<strong>固定但未知</strong>的常数，通过重复抽样和大样本理论进行推断。
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-4">中心极限定理</h3>
            
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-6">
              <h4 className="font-bold text-blue-800 mb-3">📊 中心极限定理 (CLT)</h4>
              <div className="bg-white rounded-lg p-4 mb-3">
                <div className="font-mono text-sm text-center mb-2">
                  X̄ = (1/n)Σᵢ₌₁ⁿ Xᵢ ~ N(μ, σ²/n)
                </div>
                <p className="text-sm text-slate-700">
                  当样本量 n 足够大时，样本均值 X̄ 近似服从正态分布
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-lg p-3">
                  <div className="font-bold text-blue-700 mb-2">条件</div>
                  <ul className="text-slate-600 space-y-1 text-xs">
                    <li>• X₁, X₂, ..., Xₙ 独立同分布</li>
                    <li>• E(Xₖ) = μ (期望存在)</li>
                    <li>• Var(Xₖ) = σ² (方差存在且有限)</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-bold text-purple-700 mb-2">重要性</div>
                  <ul className="text-slate-600 space-y-1 text-xs">
                    <li>• 无论总体分布如何</li>
                    <li>• 样本均值趋向正态</li>
                    <li>• 统计推断的基础</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 中心极限定理演示 */}
          <div className="mb-8">
            <FrequentistInferencePlay />
          </div>

          {/* 最大似然估计 */}
          <div className="bg-slate-50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">🎯 最大似然估计 (MLE)</h3>
            
            <div className="bg-white rounded-lg p-4 mb-4">
              <h4 className="font-bold text-blue-700 mb-2">优化问题</h4>
              <div className="font-mono text-xs bg-slate-50 p-3 rounded mb-2 overflow-x-auto">
                θ̂_MLE = argmax_θ ∏ᵢ₌₁ⁿ f(xᵢ; θ) = argmax_θ Σᵢ₌₁ⁿ ln f(xᵢ; θ)
              </div>
              <p className="text-sm text-slate-600">
                最大化似然函数（或对数似然函数）来估计参数
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-green-700 mb-2">优点</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 渐近无偏性</li>
                  <li>• 渐近有效性</li>
                  <li>• 一致性</li>
                  <li>• 不变性</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-orange-700 mb-2">应用</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 参数估计</li>
                  <li>• 模型拟合</li>
                  <li>• 假设检验</li>
                  <li>• 置信区间</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 核密度估计 */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📈 核密度估计 (KDE)</h3>
            
            <div className="bg-white rounded-lg p-4 mb-3">
              <div className="font-mono text-xs text-center mb-2 overflow-x-auto">
                f̂(x) = (1/nh) Σᵢ₌₁ⁿ K((x - xᵢ)/h)
              </div>
              <p className="text-sm text-slate-700">
                非参数方法估计概率密度函数
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-blue-700 mb-1">核函数 K(x)</div>
                <ul className="text-slate-600 space-y-1 text-xs">
                  <li>• 对称性：K(x) = K(-x)</li>
                  <li>• 归一化：∫ K(x)dx = 1</li>
                  <li>• 常用：高斯核、Epanechnikov核</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-green-700 mb-1">带宽 h</div>
                <p className="text-slate-600 text-xs">
                  控制平滑程度：h越大越平滑，h越小越精细
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              1.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">贝叶斯派推断</h2>
              <p className="text-slate-500">Bayesian Statistical Inference</p>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-6">
              贝叶斯统计学将参数视为<strong>随机变量</strong>，通过先验分布和似然函数计算后验分布。
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-4">贝叶斯定理核心</h3>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
              <h4 className="font-bold text-purple-800 mb-3">🎯 贝叶斯公式</h4>
              <div className="bg-white rounded-lg p-4 mb-4">
                <div className="font-mono text-sm text-center mb-3">
                  P(θ|数据) = P(数据|θ) × P(θ) / P(数据)
                </div>
                <div className="text-center text-lg font-bold text-purple-700 mb-2">
                  后验 ∝ 似然 × 先验
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-lg p-3">
                  <div className="font-bold text-blue-700 mb-2">先验分布 P(θ)</div>
                  <p className="text-slate-600 text-xs">
                    观测数据前对参数的信念，反映先验知识或主观判断
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-bold text-green-700 mb-2">似然函数 P(数据|θ)</div>
                  <p className="text-slate-600 text-xs">
                    给定参数下观测数据的概率，反映数据的信息
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-bold text-purple-700 mb-2">后验分布 P(θ|数据)</div>
                  <p className="text-slate-600 text-xs">
                    观测数据后对参数的更新信念，结合先验和似然
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-bold text-orange-700 mb-2">证据 P(数据)</div>
                  <p className="text-slate-600 text-xs">
                    归一化常数，确保后验分布积分为1
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 贝叶斯推断演示 */}
          <div className="mb-8">
            <BayesianInferencePlay />
          </div>

          {/* 贝叶斯分类 */}
          <div className="bg-slate-50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">📊 贝叶斯分类</h3>
            
            <div className="bg-white rounded-lg p-4 mb-4">
              <h4 className="font-bold text-blue-700 mb-3">分类决策</h4>
              <div className="font-mono text-xs bg-slate-50 p-3 rounded mb-2 overflow-x-auto">
                ŷ = argmax_Cₖ P(Y=Cₖ|x) = argmax_Cₖ P(x|Cₖ) × P(Cₖ)
              </div>
              <p className="text-sm text-slate-600">
                选择后验概率最大的类别
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-3">
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-xs text-blue-700 font-medium mb-1">后验概率</div>
                <div className="text-xs text-slate-600">P(Cₖ|x)</div>
                <div className="text-xs text-slate-500 mt-1">成员值</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3">
                <div className="text-xs text-green-700 font-medium mb-1">似然概率</div>
                <div className="text-xs text-slate-600">P(x|Cₖ)</div>
                <div className="text-xs text-slate-500 mt-1">类条件概率</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3">
                <div className="text-xs text-purple-700 font-medium mb-1">先验概率</div>
                <div className="text-xs text-slate-600">P(Cₖ)</div>
                <div className="text-xs text-slate-500 mt-1">类别占比</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-3">
                <div className="text-xs text-orange-700 font-medium mb-1">证据因子</div>
                <div className="text-xs text-slate-600">P(x)</div>
                <div className="text-xs text-slate-500 mt-1">归一化</div>
              </div>
            </div>
          </div>

          {/* MAP估计 */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🎯 最大后验估计 (MAP)</h3>
            
            <div className="bg-white rounded-lg p-4 mb-4">
              <div className="font-mono text-xs bg-slate-50 p-3 rounded mb-2 overflow-x-auto">
                θ̂_MAP = argmax_θ P(θ|数据) = argmax_θ P(数据|θ) × P(θ)
              </div>
              <p className="text-sm text-slate-700">
                最大化后验分布来估计参数
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-blue-700 mb-2">与MLE比较</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• MLE：只考虑似然</li>
                  <li>• MAP：似然 + 先验</li>
                  <li>• 当先验均匀时，MAP = MLE</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-green-700 mb-2">优势</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 融合先验知识</li>
                  <li>• 自然正则化</li>
                  <li>• 适合小样本</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 频率派 vs 贝叶斯派对比 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-slate-100 to-blue-100 rounded-xl p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">⚖️ 频率派 vs 贝叶斯派</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-white">
                    <th className="p-3 text-left font-bold text-slate-700">对比维度</th>
                    <th className="p-3 text-left font-bold text-blue-700">频率派</th>
                    <th className="p-3 text-left font-bold text-purple-700">贝叶斯派</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="bg-white">
                    <td className="p-3 font-medium">参数本质</td>
                    <td className="p-3">固定但未知的常数</td>
                    <td className="p-3">服从概率分布的随机变量</td>
                  </tr>
                  <tr className="bg-blue-50">
                    <td className="p-3 font-medium">推断依据</td>
                    <td className="p-3">重复抽样、大样本</td>
                    <td className="p-3">先验知识 + 观测数据</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-3 font-medium">典型方法</td>
                    <td className="p-3">MLE、置信区间、假设检验</td>
                    <td className="p-3">后验分布、MAP、贝叶斯因子</td>
                  </tr>
                  <tr className="bg-blue-50">
                    <td className="p-3 font-medium">不确定性</td>
                    <td className="p-3">通过置信区间表达</td>
                    <td className="p-3">通过后验分布直接表达</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-3 font-medium">优点</td>
                    <td className="p-3">客观、理论完善</td>
                    <td className="p-3">灵活、融合先验</td>
                  </tr>
                  <tr className="bg-blue-50">
                    <td className="p-3 font-medium">局限</td>
                    <td className="p-3">需要大样本、忽略先验</td>
                    <td className="p-3">计算复杂、先验选择主观</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
              <p className="text-sm text-slate-700">
                <strong className="text-yellow-700">💡 实践建议</strong>：
                两种方法各有优势，实际应用中可以结合使用。大样本时结果趋于一致，小样本时贝叶斯方法更有优势。
              </p>
            </div>
          </div>
        </section>

        {/* 导航 */}
        <div className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link
            href="/book5"
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <span>←</span>
            <span>返回目录</span>
          </Link>
          
          <Link
            href="/book5/ch02"
            className="flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
          >
            <span>第2章</span>
            <span>→</span>
          </Link>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 py-8 mt-16">
        <div className="max-w-4xl mx-auto px-6 text-center text-sm text-slate-600">
          <p className="mb-2">
            📖 Book 5《统计至简》| 鸢尾花书：从加减乘除到机器学习
          </p>
          <p className="text-xs">
            本章内容基于源教材，通过交互式可视化让统计与概率"活起来"
          </p>
        </div>
      </footer>
    </div>
  );
}
