'use client';
import Link from 'next/link';
import ConditionalExpectationPlay from '@/components/books/book5/viz/ConditionalExpectationPlay';
import ConditionalVariancePlay from '@/components/books/book5/viz/ConditionalVariancePlay';
import IrisConditionalExpectationPlay from '@/components/books/book5/viz/IrisConditionalExpectationPlay';
import ContinuousConditionalPlay from '@/components/books/book5/viz/ContinuousConditionalPlay';
import IrisContinuousConditionalPlay from '@/components/books/book5/viz/IrisContinuousConditionalPlay';
import ProbabilityPartitionPlay from '@/components/books/book5/viz/ProbabilityPartitionPlay';

export default function Chapter08() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">第8章 条件概率</h1>
          <p className="text-xl text-indigo-100">Conditional Expectation and Variance</p>
          <p className="text-indigo-200 mt-2">离散、连续随机变量的条件期望、条件方差</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 rounded-r-xl p-6 mb-12">
          <p className="text-lg text-slate-700 italic mb-2">
            "每一种科学，只要达到一定程度的成熟，就会自动成为数学的一部分。"
          </p>
          <p className="text-sm text-slate-500">
            — 大卫·希尔伯特 (David Hilbert) | 德国数学家 | 1862 ~ 1943
          </p>
        </div>

        {/* Chapter Overview */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">本章概览</h2>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8">
            <p className="text-slate-600 leading-relaxed mb-4">
              条件期望和条件方差是概率论中极其重要的概念，在数据科学、机器学习算法中广泛应用。
              本章将分别讲解<strong>离散随机变量</strong>和<strong>连续随机变量</strong>的条件期望和条件方差。
            </p>
            <p className="text-slate-600 leading-relaxed">
              我们将通过直观的例子（如动物笼子、鸢尾花数据）来理解这些概念，
              并学习<strong>全期望定理</strong>和<strong>全方差定理</strong>这两个核心定理。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-800 mb-3">🔢 离散随机变量</h3>
              <ul className="space-y-2 text-sm text-amber-700">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  <span>8.1 条件期望</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  <span>8.2 条件方差</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-800 mb-3">📈 连续随机变量</h3>
              <ul className="space-y-2 text-sm text-blue-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>8.3 条件期望</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>8.4 条件方差</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 8.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              8.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">离散随机变量：条件期望</h2>
              <p className="text-slate-500">Conditional Expectation for Discrete Random Variables</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-amber-600">条件期望</strong>（conditional expectation）是一个随机变量相对于条件概率分布的期望。
              换句话说，这是在给定一个或多个其他随机变量值的条件下，某个特定随机变量的期望。
            </p>
          </div>

          {/* 什么是条件期望 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🤔</span>
              什么是条件期望？
            </h3>
            
            <p className="text-slate-600 mb-4">
              条件期望其实很好理解。比如，一个笼子里有 10 只动物，其中 6 只鸡 (60%)、4 只兔 (40%)。
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-amber-50 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">🐔</div>
                <div className="text-sm font-medium text-amber-700">只考虑鸡</div>
                <div className="text-xs text-amber-600">子集 (Subset)</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">🦜</div>
                <div className="text-sm font-medium text-slate-700">所有动物</div>
                <div className="text-xs text-slate-600">全集 (Superset)</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">🐰</div>
                <div className="text-sm font-medium text-purple-700">只考虑兔</div>
                <div className="text-xs text-purple-600">子集 (Subset)</div>
              </div>
            </div>

            <p className="text-slate-600">
              鸡的平均体重为 2 公斤，这个数值就是<strong>条件期望</strong>。
              兔子的平均体重为 4 公斤，这也是<strong>条件期望</strong>。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 mb-10 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">⭐ 条件期望公式</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-amber-700 text-lg">
                E(Y | X = x) = Σ<sub>y</sub> y · p<sub>Y|X</sub>(y|x)
              </div>
              <div className="text-xs text-center text-amber-500 mt-2">
                给定 X = x 条件下，Y 的条件期望
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sm text-slate-600">
                <strong>解读：</strong>相当于求加权平均数
                <ul className="mt-2 space-y-1 text-xs">
                  <li>• y: 随机变量 Y 的可能取值</li>
                  <li>• p<sub>Y|X</sub>(y|x): 条件概率质量函数（权重）</li>
                  <li>• 对所有可能的 y 求和</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ConditionalExpectationPlay />

          {/* 比较期望与条件期望 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-5">
              <h4 className="font-bold text-blue-700 mb-3">期望 E(Y)</h4>
              <div className="font-mono text-blue-600 text-sm mb-2">
                E(Y) = Σ<sub>y</sub> y · p<sub>Y</sub>(y)
              </div>
              <div className="text-xs text-blue-600">
                使用<strong>边缘 PMF</strong> 作为权重<br/>
                结果是一个<strong>标量值</strong>
              </div>
            </div>
            <div className="bg-amber-50 rounded-xl p-5">
              <h4 className="font-bold text-amber-700 mb-3">条件期望 E(Y|X=x)</h4>
              <div className="font-mono text-amber-600 text-sm mb-2">
                E(Y|X=x) = Σ<sub>y</sub> y · p<sub>Y|X</sub>(y|x)
              </div>
              <div className="text-xs text-amber-600">
                使用<strong>条件 PMF</strong> 作为权重<br/>
                不同 x 值结果不同，E(Y|X) 是<strong>向量</strong>
              </div>
            </div>
          </div>

          {/* 全期望定理 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              全期望定理 (Law of Total Expectation)
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="font-mono text-center text-lg mb-2">
                E(Y) = E[E(Y|X)]
              </div>
              <div className="text-sm text-center text-white/80">
                又称双重期望定理、重叠期望定理
              </div>
            </div>

            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="font-mono text-center">
                E(Y) = Σ<sub>x</sub> E(Y|X=x) · p<sub>X</sub>(x)
              </div>
            </div>

            <div className="text-sm text-white/90">
              <strong>白话解释：</strong>总体期望 = 各条件期望的加权平均，权重是各条件的概率。<br/>
              例如：笼子里所有动物的平均体重 = 鸡的平均体重 × 鸡的占比 + 兔的平均体重 × 兔的占比
            </div>
          </div>

          {/* 独立情况 */}
          <div className="mt-10 bg-slate-100 rounded-xl p-5">
            <h4 className="font-bold text-slate-700 mb-3">⚡ 独立性的特殊情况</h4>
            <div className="text-sm text-slate-600">
              如果 X 和 Y <strong>独立</strong>，则：
              <div className="font-mono text-center my-3 text-slate-700">
                E(Y|X) = E(Y)
              </div>
              即：条件期望等于无条件期望。这很直观——如果 Y 与 X 独立，
              知道 X 的值并不能提供关于 Y 的额外信息。
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">为什么用加权平均？</h4>
                <p className="text-amber-900/80 text-sm">
                  举个极端例子：如果笼子里有 99 只鸡（平均 2kg）和 1 只兔（8kg），
                  用简单平均 (2+8)/2 = 5kg 显然不合理。
                  加权平均 2×99% + 8×1% ≈ 2.06kg 才能正确反映整体情况。
                </p>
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

        {/* Section 8.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              8.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">离散随机变量：条件方差</h2>
              <p className="text-slate-500">Conditional Variance for Discrete Random Variables</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在上一节的基础上，本节介绍离散随机变量的<strong className="text-violet-600">条件方差</strong>。
              条件方差与一般方差的定义几乎一致，只不过将期望换成了条件期望，将概率换成了条件概率。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-violet-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-violet-300">
            <h3 className="text-lg font-bold text-violet-800 mb-4 text-center">⭐ 条件方差公式</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-violet-700 text-lg">
                var(Y | X = x) = Σ<sub>y</sub> [y - E(Y|X=x)]² · p<sub>Y|X</sub>(y|x)
              </div>
              <div className="text-xs text-center text-violet-500 mt-2">
                给定 X = x 条件下，Y 的条件方差
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sm text-slate-600">
                <strong>简便计算：</strong>
                <div className="font-mono text-center my-2 text-violet-700">
                  var(Y|X=x) = E(Y²|X=x) - [E(Y|X=x)]²
                </div>
                类似于普通方差的计算技巧
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ConditionalVariancePlay />

          {/* 比较方差与条件方差 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-5">
              <h4 className="font-bold text-blue-700 mb-3">方差 var(Y)</h4>
              <div className="font-mono text-blue-600 text-sm mb-2">
                var(Y) = Σ [y - E(Y)]² · p<sub>Y</sub>(y)
              </div>
              <div className="text-xs text-blue-600">
                • 基准：E(Y) — 总体期望<br/>
                • 权重：p<sub>Y</sub>(y) — 边缘 PMF
              </div>
            </div>
            <div className="bg-violet-50 rounded-xl p-5">
              <h4 className="font-bold text-violet-700 mb-3">条件方差 var(Y|X=x)</h4>
              <div className="font-mono text-violet-600 text-sm mb-2">
                var(Y|X=x) = Σ [y - E(Y|X=x)]² · p<sub>Y|X</sub>(y|x)
              </div>
              <div className="text-xs text-violet-600">
                • 基准：E(Y|X=x) — 条件期望<br/>
                • 权重：p<sub>Y|X</sub>(y|x) — 条件 PMF
              </div>
            </div>
          </div>

          {/* 全方差定理 */}
          <div className="mt-10 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              全方差定理 (Law of Total Variance)
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="font-mono text-center text-lg mb-2">
                var(Y) = E[var(Y|X)] + var[E(Y|X)]
              </div>
              <div className="text-sm text-center text-white/80">
                又称重叠方差定理
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">📦 E[var(Y|X)]</div>
                <div className="text-sm text-white/90">
                  <strong>条件方差的期望</strong><br/>
                  子集内部差异的加权平均
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">↔️ var[E(Y|X)]</div>
                <div className="text-sm text-white/90">
                  <strong>条件期望的方差</strong><br/>
                  子集之间的差异
                </div>
              </div>
            </div>
          </div>

          {/* 方差分解解释 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔍</span>
              方差分解的直观理解
            </h3>
            
            <div className="space-y-4 text-sm text-slate-600">
              <div className="bg-violet-50 rounded-lg p-4">
                <div className="font-bold text-violet-700 mb-2">子集内部差异 — E[var(Y|X)]</div>
                <p>
                  鸡内部的体重差异 + 兔内部的体重差异（加权平均）<br/>
                  即使我们知道了动物类型，个体之间仍有差异。
                </p>
              </div>
              
              <div className="bg-fuchsia-50 rounded-lg p-4">
                <div className="font-bold text-fuchsia-700 mb-2">子集之间差异 — var[E(Y|X)]</div>
                <p>
                  鸡的平均体重 vs 兔的平均体重 vs 总体平均体重<br/>
                  不同类型的平均值之间的差异。
                </p>
              </div>

              <div className="bg-indigo-50 rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-2">总体方差 = 两部分之和</div>
                <p>
                  总体差异来自两个来源：<br/>
                  1. 同一类型内部个体之间的差异<br/>
                  2. 不同类型之间平均值的差异
                </p>
              </div>
            </div>
          </div>

          {/* 全协方差定理 */}
          <div className="mt-10 bg-slate-100 rounded-xl p-5">
            <h4 className="font-bold text-slate-700 mb-3">📌 扩展：全协方差定理</h4>
            <div className="text-sm text-slate-600">
              类似全方差定理，也存在<strong>全协方差定理</strong>：
              <div className="font-mono text-center my-3 text-slate-700 bg-white rounded p-3">
                cov(X₁, X₂) = E[cov(X₁, X₂|Y)] + cov[E(X₁|Y), E(X₂|Y)]
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-violet-800 mb-2">为什么要分解方差？</h4>
                <p className="text-violet-900/80 text-sm">
                  方差分解帮助我们理解数据的<strong>差异来源</strong>。
                  在ANOVA（方差分析）中，我们正是利用全方差定理将总变异分解为
                  <strong>组内变异</strong>和<strong>组间变异</strong>，
                  从而判断不同组的均值是否有显著差异。
                </p>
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

        {/* Section 8.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              8.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">鸢尾花实例：条件期望与条件方差</h2>
              <p className="text-slate-500">Iris Dataset: Conditional Expectation and Variance</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              前两节介绍了离散随机变量的条件期望和条件方差的理论。
              本节通过<strong className="text-emerald-600">鸢尾花数据集</strong>的实例，
              将这些概念应用到实际数据中，展示如何计算和理解条件统计量。
            </p>
          </div>

          {/* 鸢尾花数据说明 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🌸</span>
              鸢尾花数据
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-emerald-50 rounded-lg p-4">
                <div className="font-bold text-emerald-700 mb-2">X₁: 花萼长度</div>
                <div className="text-sm text-emerald-600">
                  Sepal Length (cm)<br/>
                  离散化为：4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0
                </div>
              </div>
              <div className="bg-teal-50 rounded-lg p-4">
                <div className="font-bold text-teal-700 mb-2">X₂: 花萼宽度</div>
                <div className="text-sm text-teal-600">
                  Sepal Width (cm)<br/>
                  离散化为：2.0, 2.5, 3.0, 3.5, 4.0, 4.5
                </div>
              </div>
            </div>

            <div className="text-sm text-slate-600">
              我们将研究给定<strong>花萼长度 X₁</strong>条件下，<strong>花萼宽度 X₂</strong>的条件期望和条件方差。
            </div>
          </div>

          {/* Interactive Component */}
          <IrisConditionalExpectationPlay />

          {/* 条件期望的计算示例 */}
          <div className="mt-10 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-6 mb-10 border-2 border-emerald-300">
            <h3 className="text-lg font-bold text-emerald-800 mb-4 text-center">📐 计算示例：E(X₂ | X₁ = 6.5)</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-emerald-700">
                E(X₂ | X₁ = 6.5) = Σ x₂ · p<sub>X₂|X₁</sub>(x₂|6.5)
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sm text-slate-600">
                <strong>步骤：</strong>
                <ol className="mt-2 space-y-1 text-xs list-decimal list-inside">
                  <li>找到 X₁ = 6.5 对应的条件概率分布 p<sub>X₂|X₁</sub>(x₂|6.5)</li>
                  <li>将每个 x₂ 值与其条件概率相乘</li>
                  <li>对所有可能的 x₂ 求和</li>
                  <li>结果：E(X₂|X₁=6.5) ≈ 2.983 cm</li>
                </ol>
              </div>
            </div>
          </div>

          {/* 回归的本质 */}
          <div className="mt-10 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              回归的本质：条件期望
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="text-center mb-2">
                <strong>E(X₂ | X₁ = x₁)</strong> 就是"预测"！
              </div>
            </div>

            <div className="text-sm text-white/90">
              • <strong>条件期望</strong>代表给定 X₁ 时，X₂ 的最优"预测"值<br/>
              • <strong>误差棒</strong>（± 标准差）表示预测的不确定性<br/>
              • <strong>回归分析</strong>本质上就是寻找条件期望 E(Y|X)<br/>
              • 这是统计学与机器学习的核心联系
            </div>
          </div>

          {/* 全期望定理验证 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">✓</span>
              全期望定理验证
            </h3>
            
            <div className="bg-emerald-50 rounded-lg p-4 mb-4">
              <div className="font-mono text-emerald-700 text-center mb-2">
                E(X₂) = Σ E(X₂|X₁=x₁) · p<sub>X₁</sub>(x₁)
              </div>
              <div className="text-xs text-center text-emerald-600">
                利用条件期望和边缘概率计算总体期望
              </div>
            </div>

            <div className="text-sm text-slate-600">
              <p className="mb-2">通过加权平均所有条件期望，我们可以还原总体期望：</p>
              <div className="bg-slate-50 rounded p-3 font-mono text-xs">
                E(X₂) = 3.045×0.073 + 3.25×0.23 + 3.125×0.19 + ... ≈ 3.063 cm
              </div>
            </div>
          </div>

          {/* 全方差定理验证 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">✓</span>
              全方差定理验证
            </h3>
            
            <div className="bg-teal-50 rounded-lg p-4 mb-4">
              <div className="font-mono text-teal-700 text-center mb-2">
                var(X₂) = E[var(X₂|X₁)] + var[E(X₂|X₁)]
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-emerald-50 rounded-lg p-4">
                <div className="font-bold text-emerald-700 mb-2">条件方差的期望</div>
                <div className="text-xs text-emerald-600">
                  E[var(X₂|X₁)] ≈ 0.185 cm²<br/>
                  子集内部差异（约占 85%）
                </div>
              </div>
              <div className="bg-teal-50 rounded-lg p-4">
                <div className="font-bold text-teal-700 mb-2">条件期望的方差</div>
                <div className="text-xs text-teal-600">
                  var[E(X₂|X₁)] ≈ 0.025 cm²<br/>
                  子集之间差异（约占 15%）
                </div>
              </div>
            </div>

            <div className="mt-4 bg-cyan-50 rounded-lg p-4">
              <div className="font-bold text-cyan-700 mb-2">总方差</div>
              <div className="text-sm text-cyan-600">
                var(X₂) = 0.185 + 0.025 ≈ 0.211 cm²
              </div>
            </div>
          </div>

          {/* 降维理解 */}
          <div className="mt-10 bg-slate-100 rounded-xl p-5">
            <h4 className="font-bold text-slate-700 mb-3">📊 "降维"的直观理解</h4>
            <div className="text-sm text-slate-600">
              <p className="mb-2">
                条件期望 E(X₂|X₁=x₁) 和条件方差 var(X₂|X₁=x₁) 都<strong>消去了 x₂ 变量</strong>，
                仅随 X₁ = x₁ 取值变化。
              </p>
              <p>
                这正是<strong>"降维"</strong>的本质——期望、方差等统计量代表"汇总"，
                将某个维度的信息细节"压扁"成单个数值。
                不同的聚合方式（期望、方差、中位数等）得到不同的统计量。
              </p>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-emerald-800 mb-2">为什么误差棒长度不同？</h4>
                <p className="text-emerald-900/80 text-sm">
                  误差棒长度 = 条件标准差 σ(X₂|X₁=x₁)，表示在给定 x₁ 条件下的波动大小。
                  不同 x₁ 处的误差棒长度不同，说明<strong>不同条件下的不确定性不同</strong>。
                  例如，X₁ = 8.0 处误差棒为 0，因为该处只有 1 个样本，没有波动。
                </p>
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

        {/* Section 8.4 & 8.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              8.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">连续随机变量：条件期望与条件方差</h2>
              <p className="text-slate-500">Conditional Expectation and Variance for Continuous Random Variables</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              前面介绍了离散随机变量的条件期望和条件方差。
              本节将这些概念扩展到<strong className="text-blue-600">连续随机变量</strong>，
              核心区别在于用<strong className="text-blue-600">积分</strong>代替求和。
            </p>
          </div>

          {/* 公式对比 */}
          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 mb-10 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">⭐ 连续随机变量条件期望公式</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-blue-700 text-lg">
                E(Y | X = x) = ∫ y · f<sub>Y|X</sub>(y|x) dy
              </div>
              <div className="text-xs text-center text-blue-500 mt-2">
                -∞ 到 +∞ 积分
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">条件PDF</div>
                <div className="font-mono text-blue-600 text-xs">
                  f<sub>Y|X</sub>(y|x) = f<sub>X,Y</sub>(x,y) / f<sub>X</sub>(x)
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">边缘PDF</div>
                <div className="font-mono text-cyan-600 text-xs">
                  f<sub>X</sub>(x) = ∫ f<sub>X,Y</sub>(x,y) dy
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ContinuousConditionalPlay />

          {/* 离散 vs 连续对比 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-amber-50 rounded-xl p-5">
              <h4 className="font-bold text-amber-700 mb-3">离散随机变量</h4>
              <div className="text-sm text-amber-600 space-y-2">
                <div className="font-mono text-xs bg-white rounded p-2">
                  E(Y|X=x) = Σ y · p<sub>Y|X</sub>(y|x)
                </div>
                <div>• 使用<strong>求和 Σ</strong></div>
                <div>• PMF（概率质量函数）</div>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-5">
              <h4 className="font-bold text-blue-700 mb-3">连续随机变量</h4>
              <div className="text-sm text-blue-600 space-y-2">
                <div className="font-mono text-xs bg-white rounded p-2">
                  E(Y|X=x) = ∫ y · f<sub>Y|X</sub>(y|x) dy
                </div>
                <div>• 使用<strong>积分 ∫</strong></div>
                <div>• PDF（概率密度函数）</div>
              </div>
            </div>
          </div>

          {/* 条件方差公式 */}
          <div className="mt-10 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-6 mb-10 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">⭐ 连续随机变量条件方差公式</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-cyan-700">
                var(Y | X = x) = ∫ [y - E(Y|X=x)]² · f<sub>Y|X</sub>(y|x) dy
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sm text-slate-600">
                <strong>简便计算：</strong>
                <div className="font-mono text-center my-2 text-cyan-700">
                  var(Y|X=x) = E(Y²|X=x) - [E(Y|X=x)]²
                </div>
                与离散情况完全类似
              </div>
            </div>
          </div>

          {/* 二维高斯分布特例 */}
          <div className="mt-10 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              二维高斯分布的条件期望
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="font-mono text-center mb-2">
                E(Y|X) = μ<sub>Y</sub> + ρ(σ<sub>Y</sub>/σ<sub>X</sub>)(X - μ<sub>X</sub>)
              </div>
              <div className="text-sm text-center text-white/80">
                这是关于 X 的<strong>线性函数</strong>！
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">条件期望</div>
                <div className="text-sm text-white/90">
                  • 是 X 的线性函数<br/>
                  • 斜率与相关系数 ρ 有关<br/>
                  • ρ = 0 时，E(Y|X) = μ<sub>Y</sub>
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">条件方差</div>
                <div className="text-sm text-white/90">
                  var(Y|X) = σ²<sub>Y</sub>(1 - ρ²)<br/>
                  • 与 X 的值<strong>无关</strong>！<br/>
                  • 仅依赖于相关系数 ρ
                </div>
              </div>
            </div>
          </div>

          {/* 降维：从求和到积分 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              "降维"：从求和到积分
            </h3>
            
            <div className="text-sm text-slate-600">
              <p className="mb-4">
                无论是离散还是连续随机变量，条件期望和条件方差都是<strong>"降维"</strong>的过程：
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2">离散：求和 Σ</div>
                  <div className="text-xs text-amber-600">
                    消去 y 变量，将 y 维度"折叠"成一个数值<br/>
                    工具：求和符号
                  </div>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">连续：积分 ∫</div>
                  <div className="text-xs text-blue-600">
                    消去 y 变量，将 y 维度"折叠"成一个数值<br/>
                    工具：积分符号
                  </div>
                </div>
              </div>

              <p className="mt-4">
                本质上没有任何区别，只是数学工具不同。
                E(Y|X=x) 和 var(Y|X=x) 都只是 x 的函数，y 已经被"压扁"了。
              </p>
            </div>
          </div>

          {/* 全期望定理和全方差定理 */}
          <div className="mt-10 bg-slate-100 rounded-xl p-5">
            <h4 className="font-bold text-slate-700 mb-3">✓ 全期望定理和全方差定理同样适用</h4>
            <div className="text-sm text-slate-600 space-y-2">
              <div className="bg-white rounded p-3">
                <strong>全期望定理：</strong>
                <div className="font-mono text-xs mt-1">
                  E(Y) = E[E(Y|X)] = ∫ E(Y|X=x) · f<sub>X</sub>(x) dx
                </div>
              </div>
              <div className="bg-white rounded p-3">
                <strong>全方差定理：</strong>
                <div className="font-mono text-xs mt-1">
                  var(Y) = E[var(Y|X)] + var[E(Y|X)]
                </div>
              </div>
              <p className="text-xs">
                这些定理的形式与离散情况完全一致，只是将求和换成了积分。
              </p>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">为什么高斯条件期望是线性的？</h4>
                <p className="text-blue-900/80 text-sm">
                  这是高斯分布的特殊性质！对于二维高斯分布，条件期望 E(Y|X) 必然是 X 的<strong>线性函数</strong>。
                  这也是为什么<strong>线性回归</strong>在很多情况下效果很好——
                  如果数据近似服从高斯分布，线性模型就是条件期望的最佳近似。
                  而条件方差 var(Y|X) 与 X 无关，说明<strong>不确定性是恒定的</strong>（同方差性）。
                </p>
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

        {/* Section 8.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              8.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">连续随机变量：以鸢尾花为例</h2>
              <p className="text-slate-500">Continuous Random Variables: Iris Example</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              8.3节使用<strong className="text-amber-600">离散化</strong>的鸢尾花数据，
              本节使用<strong className="text-teal-600">连续</strong>的鸢尾花数据，
              展示条件概率密度函数 f<sub>X₂|X₁</sub>(x₂|x₁)、
              回归曲线（条件期望）、以及带宽（条件标准差）。
            </p>
          </div>

          {/* 条件PDF曲面 */}
          <div className="bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl p-6 mb-10 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4 text-center">📊 条件概率密度函数 f<sub>X₂|X₁</sub>(x₂|x₁)</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-teal-700 mb-2">特点 1：非负性</div>
                <div className="font-mono text-teal-600 text-xs">
                  f<sub>X₂|X₁</sub>(x₂|x₁) ≥ 0
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">特点 2：归一性</div>
                <div className="font-mono text-cyan-600 text-xs">
                  ∫ f<sub>X₂|X₁</sub>(x₂|x₁) dx₂ = 1
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 text-sm text-slate-600">
              f<sub>X₂|X₁</sub>(x₂|x₁) 是一个<strong>二元函数</strong>，
              对于每个固定的 x₁，它关于 x₂ 的积分结果为 1（如图中阴影区域面积）。
            </div>
          </div>

          {/* Interactive Component */}
          <IrisContinuousConditionalPlay />

          {/* 条件期望 = 回归曲线 */}
          <div className="mt-10 bg-gradient-to-r from-slate-700 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📈</span>
              条件期望 = 回归曲线
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="font-mono text-center mb-2">
                E(X₂|X₁=x₁) = ∫ x₂ · f<sub>X₂|X₁</sub>(x₂|x₁) dx₂
              </div>
              <div className="text-sm text-center text-white/80">
                这就是<strong>回归曲线</strong>上的每一个点！
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">黑色实线</div>
                <div className="text-sm text-white/90">
                  • 条件期望 E(X₂|X₁)<br/>
                  • 给定 X₁，预测 X₂ 的最佳值<br/>
                  • 回归分析的本质
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">蓝色虚线带宽</div>
                <div className="text-sm text-white/90">
                  • ± 条件标准差 σ(X₂|X₁)<br/>
                  • 表示预测的不确定性<br/>
                  • 带宽随 X₁ 变化
                </div>
              </div>
            </div>
          </div>

          {/* 带宽的意义 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              带宽 (Bandwidth) 的意义
            </h3>
            
            <div className="text-sm text-slate-600 space-y-3">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">± σ 带宽</div>
                <div>
                  表示 E(X₂|X₁) <strong>± std(X₂|X₁)</strong> 范围。
                  约 68% 的数据点落在此范围内（假设高斯分布）。
                  带宽越窄，预测越准确。
                </div>
              </div>

              <div className="bg-violet-50 rounded-lg p-4">
                <div className="font-bold text-violet-700 mb-2">± 2σ 带宽</div>
                <div>
                  表示 E(X₂|X₁) <strong>± 2·std(X₂|X₁)</strong> 范围。
                  约 95% 的数据点落在此范围内（假设高斯分布）。
                  提供更保守的预测区间。
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">带宽随条件变化</div>
                <div>
                  不同 x₁ 处的带宽<strong>不同</strong>，说明在不同条件下：
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>X₁ ≈ 7 cm：散点集中，带宽窄，预测准确</li>
                    <li>X₁ ≈ 5.5 cm：散点分散，带宽宽，预测不确定</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 计算公式总结 */}
          <div className="mt-10 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">🧮 条件统计量计算公式</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">条件期望 E(X₂|X₁=x₁)</div>
                <div className="font-mono text-center text-cyan-600 text-sm">
                  E(X₂|X₁=x₁) = ∫ x₂ · f<sub>X₂|X₁</sub>(x₂|x₁) dx₂
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">条件期望（X₂平方） E(X₂²|X₁=x₁)</div>
                <div className="font-mono text-center text-blue-600 text-sm">
                  E(X₂²|X₁=x₁) = ∫ x₂² · f<sub>X₂|X₁</sub>(x₂|x₁) dx₂
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-teal-700 mb-2">条件方差 var(X₂|X₁=x₁)</div>
                <div className="font-mono text-center text-teal-600 text-sm">
                  var(X₂|X₁=x₁) = E(X₂²|X₁=x₁) - [E(X₂|X₁=x₁)]²
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-emerald-700 mb-2">条件标准差 std(X₂|X₁=x₁)</div>
                <div className="font-mono text-center text-emerald-600 text-sm">
                  std(X₂|X₁=x₁) = √var(X₂|X₁=x₁)
                </div>
              </div>
            </div>
          </div>

          {/* 对比：离散 vs 连续 */}
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="bg-amber-50 rounded-xl p-5 border-2 border-amber-200">
              <h4 className="font-bold text-amber-700 mb-3 flex items-center gap-2">
                <span className="text-xl">📊</span>
                8.3 离散鸢尾花数据
              </h4>
              <div className="text-sm text-amber-600 space-y-2">
                <div>• 花萼长度/宽度<strong>离散化</strong></div>
                <div>• 使用条件PMF</div>
                <div>• 求和 Σ 计算期望</div>
                <div>• 适合理解基本概念</div>
              </div>
            </div>

            <div className="bg-teal-50 rounded-xl p-5 border-2 border-teal-200">
              <h4 className="font-bold text-teal-700 mb-3 flex items-center gap-2">
                <span className="text-xl">📈</span>
                8.6 连续鸢尾花数据
              </h4>
              <div className="text-sm text-teal-600 space-y-2">
                <div>• 花萼长度/宽度<strong>连续</strong></div>
                <div>• 使用条件PDF</div>
                <div>• 积分 ∫ 计算期望</div>
                <div>• 更接近真实回归分析</div>
              </div>
            </div>
          </div>

          {/* 考虑标签 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4">🏷️ 考虑分类标签</h3>
            
            <div className="text-sm text-slate-600 mb-4">
              如果按鸢尾花品种（Setosa、Versicolor、Virginica）分层，
              可以计算<strong>给定标签条件下</strong>的条件期望和条件方差：
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-red-50 rounded-lg p-4">
                <div className="font-bold text-red-700 mb-2">Setosa (C₁)</div>
                <div className="font-mono text-xs text-red-600">
                  E(X₁|Y=C₁)<br/>
                  E(X₂|Y=C₁)
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">Versicolor (C₂)</div>
                <div className="font-mono text-xs text-blue-600">
                  E(X₁|Y=C₂)<br/>
                  E(X₂|Y=C₂)
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">Virginica (C₃)</div>
                <div className="font-mono text-xs text-green-600">
                  E(X₁|Y=C₃)<br/>
                  E(X₂|Y=C₃)
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs text-slate-500">
              每个品种的条件PDF满足：∫ f<sub>X₁|Y</sub>(x₁|C<sub>i</sub>) dx₁ = 1
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 border-l-4 border-teal-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-teal-800 mb-2">回归曲线的直观理解</h4>
                <p className="text-teal-900/80 text-sm">
                  条件期望曲线（黑色实线）就是<strong>回归曲线</strong>。
                  给定输入 X₁=x₁，条件期望 E(X₂|X₁=x₁) 就是对 X₂ 的<strong>最佳预测</strong>。
                  带宽表示预测的<strong>置信区间</strong>——
                  带宽越窄，说明在该条件下数据越集中，预测越可靠；
                  带宽越宽，说明数据越分散，预测不确定性越大。
                  这就是为什么回归分析中要关注<strong>残差</strong>和<strong>预测区间</strong>！
                </p>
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

        {/* Section 8.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              8.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">再谈如何分割 "1"</h2>
              <p className="text-slate-500">Revisiting Probability Space Partition</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              概率分布无非就是各种方式将样本空间概率值 <strong className="text-indigo-600">1</strong> 进行
              <strong className="text-purple-600">"切片、切块"</strong>、<strong className="text-pink-600">"切丝、切条"</strong>。
              本节从这个视角总结条件概率的核心内容。
            </p>
          </div>

          {/* Interactive Component */}
          <ProbabilityPartitionPlay />

          {/* 一元随机变量 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">1️⃣</span>
              一元随机变量
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">离散随机变量 X</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <div>• PMF: p<sub>X</sub>(x) 对应概率值</div>
                  <div>• 运算符：求和 <strong>Σ</strong></div>
                  <div className="font-mono text-xs bg-blue-50 rounded p-2 mt-2">
                    Σ p<sub>X</sub>(x) = 1
                  </div>
                  <div className="text-xs text-blue-500 mt-2">
                    在一个维度上将概率值 1 分割成若干份
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">连续随机变量 X</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <div>• PDF: f<sub>X</sub>(x) 对应概率密度</div>
                  <div>• 运算符：积分 <strong>∫</strong></div>
                  <div className="font-mono text-xs bg-cyan-50 rounded p-2 mt-2">
                    ∫ f<sub>X</sub>(x) dx = 1
                  </div>
                  <div className="text-xs text-cyan-500 mt-2">
                    f<sub>X</sub>(x) 和横轴围成的面积为 1
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 二元随机变量 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">2️⃣</span>
              二元随机变量
            </h3>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">离散 (X₁, X₂)</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <div className="font-mono text-xs bg-purple-50 rounded p-2">
                    ΣΣ p<sub>X₁,X₂</sub>(x₁, x₂) = 1
                  </div>
                  <div className="mt-3 text-xs">
                    <strong>偏求和 → 边缘分布：</strong>
                    <div className="font-mono bg-purple-50 rounded p-2 mt-1">
                      Σ p<sub>X₁,X₂</sub>(x₁,x₂) = p<sub>X₁</sub>(x₁)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">连续 (X₁, X₂)</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <div className="font-mono text-xs bg-pink-50 rounded p-2">
                    ∫∫ f<sub>X₁,X₂</sub>(x₁,x₂) dx₁dx₂ = 1
                  </div>
                  <div className="mt-3 text-xs">
                    <strong>偏积分 → 边缘分布：</strong>
                    <div className="font-mono bg-pink-50 rounded p-2 mt-1">
                      ∫ f<sub>X₁,X₂</sub>(x₁,x₂) dx₂ = f<sub>X₁</sub>(x₁)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-indigo-700 mb-3">🔄 "折叠"与"压扁"</div>
              <div className="text-sm text-indigo-600">
                二元随机变量偏求和/偏积分将某个变量"消去"，相当于<strong>折叠</strong>。
                这就是<strong>边缘化</strong>（Marginalization）的几何直观。
              </div>
            </div>
          </div>

          {/* 三元随机变量 */}
          <div className="mt-10 bg-gradient-to-br from-violet-100 to-purple-100 rounded-2xl p-6 border-2 border-violet-300">
            <h3 className="text-lg font-bold text-violet-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">3️⃣</span>
              三元及多元随机变量
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="font-bold text-violet-700 mb-3">三元连续 (X₁, X₂, X₃)</div>
              <div className="text-sm text-violet-600 space-y-3">
                <div>
                  整个 ℝ³ 空间中的每一点 (x₁, x₂, x₃) 处都有一个概率密度值 f<sub>X₁,X₂,X₃</sub>(x₁,x₂,x₃)，
                  这就是<strong>"体密度"</strong>。
                </div>
                
                <div className="bg-violet-50 rounded p-3">
                  <div className="font-medium mb-2">切片 (X₃ = c)：</div>
                  <div className="font-mono text-xs">
                    ∫∫ f<sub>X₁,X₂,X₃</sub>(x₁,x₂,c) dx₁dx₂ = f<sub>X₃</sub>(c)
                  </div>
                  <div className="text-xs text-violet-500 mt-2">
                    在 X₃ = c 处的"切片"二重积分得到边缘概率密度
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-purple-700 mb-3">降维过程</div>
              <div className="text-sm text-purple-600 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs bg-purple-100 px-2 py-1 rounded">3D → 2D</span>
                  <span>：对某个变量积分</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs bg-purple-100 px-2 py-1 rounded">2D → 1D</span>
                  <span>：再对另一个变量积分</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs bg-purple-100 px-2 py-1 rounded">1D → 标量</span>
                  <span>：最后积分得到概率值</span>
                </div>
              </div>
            </div>
          </div>

          {/* 混合形式 */}
          <div className="mt-10 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎨</span>
              混合形式：离散 + 连续
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="font-bold text-amber-700 mb-3">鸢尾花数据示例</div>
              <div className="text-sm text-amber-600 space-y-3">
                <div>
                  花萼长度 X₁、花萼宽度 X₂ 都是<strong>连续</strong>随机变量，
                  但是标签 Y 为<strong>离散</strong>随机变量（C₁, C₂, C₃）。
                </div>

                <div className="grid md:grid-cols-3 gap-3">
                  <div className="bg-red-50 rounded p-3">
                    <div className="font-bold text-red-700 text-xs mb-1">Y = C₁</div>
                    <div className="font-mono text-xs text-red-600">
                      p<sub>Y</sub>(C₁) = 1/3
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded p-3">
                    <div className="font-bold text-blue-700 text-xs mb-1">Y = C₂</div>
                    <div className="font-mono text-xs text-blue-600">
                      p<sub>Y</sub>(C₂) = 1/3
                    </div>
                  </div>
                  <div className="bg-green-50 rounded p-3">
                    <div className="font-bold text-green-700 text-xs mb-1">Y = C₃</div>
                    <div className="font-mono text-xs text-green-600">
                      p<sub>Y</sub>(C₃) = 1/3
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 rounded p-3 mt-3">
                  <div className="font-medium mb-2">沿 Y 方向压扁：</div>
                  <div className="font-mono text-xs">
                    f<sub>X₁,X₂</sub>(x₁,x₂) = f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₁) + f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₂) + f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₃)
                  </div>
                </div>

                <div className="bg-amber-50 rounded p-3">
                  <div className="font-medium mb-2">每层积分得边缘概率：</div>
                  <div className="font-mono text-xs">
                    ∫∫ f<sub>X₁,X₂,Y</sub>(x₁,x₂,Cᵢ) dx₁dx₂ = p<sub>Y</sub>(Cᵢ)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-orange-700 mb-3">不同混合形式</div>
              <div className="text-sm text-orange-600 grid md:grid-cols-2 gap-3">
                <div className="bg-orange-50 rounded p-3">
                  <div className="font-medium mb-1">X₁ 离散，X₂ 连续</div>
                  <div className="text-xs">混合运算：Σ ∫</div>
                </div>
                <div className="bg-orange-50 rounded p-3">
                  <div className="font-medium mb-1">X₁ 连续，X₂ 离散</div>
                  <div className="text-xs">混合运算：∫ Σ</div>
                </div>
              </div>
            </div>
          </div>

          {/* 条件概率：重新定义1 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              条件概率：重新定义 "1"
            </h3>

            <div className="bg-white/10 rounded-xl p-5 mb-4">
              <div className="text-base mb-3">
                条件概率的<strong>"条件"</strong>就是划定<strong>"新的样本空间"</strong>，
                对应概率值也是 <strong>1</strong>。
              </div>
              <div className="text-sm text-white/90">
                把从原始样本空间中切出来的<strong>"一片、一块、一丝、一条"</strong>作为新的样本空间。
              </div>
            </div>

            <div className="bg-white/10 rounded-xl p-5 mb-4">
              <div className="font-bold mb-3">贝叶斯定理形式：</div>
              <div className="font-mono text-center text-sm mb-2">
                f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₂) = f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₂) / p<sub>Y</sub>(C₂)
              </div>
              <div className="text-sm text-white/80 text-center">
                分母 p<sub>Y</sub>(C₂) 起<strong>归一化</strong>作用
              </div>
            </div>

            <div className="bg-white/10 rounded-xl p-5">
              <div className="font-bold mb-3">归一性：</div>
              <div className="font-mono text-center text-sm">
                ∫∫ f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₂) dx₁dx₂ = 1
              </div>
              <div className="text-sm text-white/80 text-center mt-2">
                这个 "1" 对应条件概率的新样本空间（Y = C₂）
              </div>
            </div>
          </div>

          {/* 可视化直觉 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">👁️</span>
              可视化直觉
            </h3>

            <div className="text-sm text-slate-600 space-y-3">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">闭上眼睛想象：</div>
                <ul className="space-y-2 text-blue-600">
                  <li>• 想 <code className="bg-blue-100 px-1 rounded">f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₁)</code> → 看到<strong>等高线</strong></li>
                  <li>• 想 <code className="bg-blue-100 px-1 rounded">f<sub>X₁,X₂</sub>(x₁,x₂)</code> → 看到<strong>曲面</strong></li>
                  <li>• 想 <code className="bg-blue-100 px-1 rounded">f<sub>X₁</sub>(x₁)</code> → 看到<strong>曲线</strong></li>
                  <li>• 想 <code className="bg-blue-100 px-1 rounded">p<sub>Y</sub>(C₁)</code> → 看到<strong>数值</strong> (1/3)</li>
                </ul>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">核心原则：</div>
                <div className="text-slate-600">
                  概率分布无非就是各种方式将样本空间概率值 <strong>1</strong> 进行
                  <strong className="text-purple-600">"切片、切块"</strong>、
                  <strong className="text-pink-600">"切丝、切条"</strong>。
                  离散用求和 <strong>Σ</strong>，连续用积分 <strong>∫</strong>，
                  本质上没有任何区别。
                </div>
              </div>
            </div>
          </div>

          {/* 本章总结 */}
          <div className="mt-10 bg-gradient-to-br from-slate-700 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎓</span>
              第8章完结
            </h3>

            <div className="space-y-4">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">条件期望与条件方差</div>
                <div className="text-sm text-white/90">
                  • 离散随机变量：求和 Σ<br/>
                  • 连续随机变量：积分 ∫<br/>
                  • 全期望定理、全方差定理
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">应用与意义</div>
                <div className="text-sm text-white/90">
                  • 条件期望 = 回归曲线 = 最佳预测<br/>
                  • 条件方差 = 预测不确定性<br/>
                  • 在回归分析、决策树、贝叶斯推断等领域广泛应用
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-bold mb-2">下一篇章</div>
                <div className="text-sm text-white/90">
                  至此，本书<strong>"概率"</strong>板块介绍完毕。
                  下一板块将用五章深入介绍<strong>高斯分布</strong>：
                  一元、二元、多元、条件高斯分布，以及协方差矩阵。
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本章小结
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <h4 className="font-semibold text-amber-700 mb-3">8.1 离散：条件期望</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  全期望定理
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-violet-700 mb-3">8.2 离散：条件方差</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
                  全方差定理
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-700 mb-3">8.3 鸢尾花：离散</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  回归本质
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-700 mb-3">8.4 连续：理论</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  积分代替求和
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-teal-700 mb-3">8.6 鸢尾花：连续</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                  带宽与回归
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch07" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第7章 连续分布
          </Link>
          <Link href="/book5" className="text-slate-500 hover:text-slate-700 transition">
            返回目录
          </Link>
        </nav>
      </div>
    </div>
  );
}
