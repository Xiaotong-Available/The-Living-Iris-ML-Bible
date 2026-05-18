'use client';
import Link from 'next/link';
import DistributionOverviewPlay from '@/components/books/book5/viz/DistributionOverviewPlay';
import DiscreteUniformPlay from '@/components/books/book5/viz/DiscreteUniformPlay';
import BernoulliPlay from '@/components/books/book5/viz/BernoulliPlay';
import BinomialPlay from '@/components/books/book5/viz/BinomialPlay';
import MultinomialPlay from '@/components/books/book5/viz/MultinomialPlay';
import PoissonPlay from '@/components/books/book5/viz/PoissonPlay';
import GeometricPlay from '@/components/books/book5/viz/GeometricPlay';

export default function Chapter05() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg text-sm font-medium">
              Chapter 5
            </span>
            <span className="bg-white/10 px-3 py-1 rounded text-xs">
              Discrete Distributions
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-4">离散分布</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            理想化的离散随机变量概率模型
          </p>
        </div>
      </header>

      {/* Quote */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 py-8 border-b border-blue-100">
        <div className="max-w-4xl mx-auto px-6">
          <blockquote className="text-lg italic text-slate-600 text-center">
            "究其本质，概率论无非是将生活常识简化成数学运算。"
            <footer className="mt-2 text-sm text-slate-500 not-italic">
              —— 皮埃尔-西蒙-拉普拉斯 (Pierre-Simon Laplace) | 1749~1827
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Section 5.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              5.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">概率分布：高度理想化的数学模型</h2>
              <p className="text-slate-500">Probability Distributions</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">概率分布</strong>是一种特殊的函数，
              描述随机变量取值的<strong className="text-blue-600">概率规律</strong>。
              和抛物线 y = ax² + bx + c 一样，常用的概率分布都是<strong className="text-blue-600">高度理想化的数学模型</strong>。
            </p>
          </div>

          {/* 概率分布分类 */}
          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 mb-10 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">⭐ 概率分布的分类</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-3xl mb-2">🎯</div>
                  <div className="text-lg font-bold text-blue-700">离散分布</div>
                  <div className="text-sm text-blue-600 mt-1">Discrete Distribution</div>
                  <div className="mt-3 text-sm text-slate-600 space-y-1">
                    <div>• 概率质量函数 <strong>PMF</strong></div>
                    <div>• 火柴梗图可视化</div>
                    <div>• Σ p(x) = 1</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-3xl mb-2">📈</div>
                  <div className="text-lg font-bold text-cyan-700">连续分布</div>
                  <div className="text-sm text-cyan-600 mt-1">Continuous Distribution</div>
                  <div className="mt-3 text-sm text-slate-600 space-y-1">
                    <div>• 概率密度函数 <strong>PDF</strong></div>
                    <div>• 曲线图可视化</div>
                    <div>• ∫ f(x)dx = 1</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 本章内容概览 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📚</span>
              本章离散分布一览
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <div className="font-medium text-blue-700">离散均匀</div>
                <div className="text-xs text-blue-500">Uniform</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="font-medium text-green-700">伯努利</div>
                <div className="text-xs text-green-500">Bernoulli</div>
              </div>
              <div className="bg-violet-50 rounded-lg p-3 text-center">
                <div className="font-medium text-violet-700">二项</div>
                <div className="text-xs text-violet-500">Binomial</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 text-center">
                <div className="font-medium text-purple-700">多项</div>
                <div className="text-xs text-purple-500">Multinomial</div>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 text-center">
                <div className="font-medium text-amber-700">泊松</div>
                <div className="text-xs text-amber-500">Poisson</div>
              </div>
              <div className="bg-pink-50 rounded-lg p-3 text-center">
                <div className="font-medium text-pink-700">几何</div>
                <div className="text-xs text-pink-500">Geometric</div>
              </div>
              <div className="bg-rose-50 rounded-lg p-3 text-center">
                <div className="font-medium text-rose-700">超几何</div>
                <div className="text-xs text-rose-500">Hypergeometric</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 text-center">
                <div className="font-medium text-slate-700">...</div>
                <div className="text-xs text-slate-500">更多</div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <DistributionOverviewPlay />

          {/* 学习建议 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">💡</span>
              学习概率分布的建议
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-blue-300 font-medium mb-2">1. 确定变量类型</div>
                <p className="text-slate-300 text-sm">
                  首先判断随机变量是<strong className="text-white">离散</strong>还是<strong className="text-white">连续</strong>，
                  确定取值范围
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-green-300 font-medium mb-2">2. 熟悉分布形状</div>
                <p className="text-slate-300 text-sm">
                  理解<strong className="text-white">参数如何影响形状</strong>，
                  掌握分布的典型应用场景
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">3. 当作手册查阅</div>
                <p className="text-slate-300 text-sm">
                  不需要死记硬背，遇到具体问题时<strong className="text-white">回来查阅</strong>即可
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-pink-300 font-medium mb-2">4. 注意可视化方式</div>
                <p className="text-slate-300 text-sm">
                  离散用<strong className="text-white">火柴梗图</strong>，
                  连续用<strong className="text-white">曲线/等高线</strong>
                </p>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📖</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">本章与第7章</h4>
                <p className="text-blue-900/80 text-sm">
                  本章介绍<strong>离散分布</strong>（PMF），
                  第7章将介绍<strong>连续分布</strong>（PDF）。
                  建议以浏览方式学习，后续遇到具体分布时再回来深入了解。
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

        {/* Section 5.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              5.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">离散均匀分布：不分厚薄</h2>
              <p className="text-slate-500">Discrete Uniform Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-blue-600">离散均匀分布</strong>是最简单的离散分布，
              离散随机变量<strong className="text-blue-600">等概率</strong>地取得区间内所有整数。
              抛硬币、抛骰子都是典型例子。
            </p>
          </div>

          {/* PMF 公式 */}
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-6 mb-10 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">⭐ 离散均匀分布 PMF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <div className="text-xl font-mono text-blue-700">
                  p<sub>X</sub>(x) = 1 / (b - a + 1)
                </div>
                <div className="text-sm text-blue-600 mt-2">
                  x ∈ {'{'}a, a+1, a+2, ..., b{'}'}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">期望值</div>
                  <div className="font-mono text-blue-700">
                    E[X] = (a + b) / 2
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">方差</div>
                  <div className="font-mono text-blue-700">
                    var(X) = (b-a+1)² - 1 / 12
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 骰子例子 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎲</span>
              抛骰子试验
            </h3>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="font-mono text-blue-700 text-center">
                X ~ U{'{'}1, 6{'}'}, p(x) = 1/6, x = 1, 2, 3, 4, 5, 6
              </div>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="bg-slate-100 rounded-lg p-3 text-center">
                  <div className="text-2xl mb-1">
                    {['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][n - 1]}
                  </div>
                  <div className="text-xs text-slate-500">1/6</div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Component */}
          <DiscreteUniformPlay />

          {/* 圆周率 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">π</span>
              圆周率与正规数猜想
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">正规数 (Normal Number)</div>
                <p className="text-slate-300 text-sm">
                  在某种进位下，数位上的数字<strong className="text-white">分布均匀、随机且无规律</strong>。
                  对于十进制，每个数字出现的概率应该相等，即 1/10。
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-green-300 font-medium mb-2">π 是正规数吗？</div>
                <p className="text-slate-300 text-sm">
                  目前<strong className="text-white">没有严格证明</strong>，但统计分析显示：
                  随着位数增加，0~9 的分布趋于均匀。这是数学中的<strong className="text-white">未解之谜</strong>。
                </p>
              </div>
            </div>
          </div>

          {/* 归一律 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">✅</span>
              归一律验证
            </h3>
            
            <div className="bg-green-50 rounded-lg p-4 font-mono text-center text-green-700">
              Σ<sub>x=a</sub><sup>b</sup> p(x) = (b - a + 1) × [1/(b - a + 1)] = 1 ✓
            </div>
            <p className="text-slate-600 text-sm mt-3 text-center">
              这是一个函数能够称作 PMF 的基本条件
            </p>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">离散均匀分布的特点</h4>
                <p className="text-blue-900/80 text-sm">
                  <strong>"不分厚薄"</strong>——每个结果的概率完全相等。
                  期望值正好在区间中点，是最"公平"的分布。
                  SciPy: <code className="bg-blue-100 px-1 rounded">scipy.stats.randint(a, b+1)</code>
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

        {/* Section 5.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              5.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">伯努利分布：非黑即白</h2>
              <p className="text-slate-500">Bernoulli Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-green-600">伯努利分布</strong>描述单次试验只有两种对立结果的情况：
              <strong className="text-green-600">成功(1)</strong>或<strong className="text-red-500">失败(0)</strong>。
              是最基本的离散分布之一。
            </p>
          </div>

          {/* PMF 公式 */}
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 mb-10 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">⭐ 伯努利分布 PMF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center space-y-2">
                <div className="text-lg font-mono text-green-700">
                  p(x) = p<sup>x</sup> (1-p)<sup>1-x</sup>, x ∈ {'{'}0, 1{'}'}
                </div>
                <div className="text-sm text-slate-500">或等价地</div>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div className="bg-red-50 rounded-lg p-3">
                    <div className="font-mono text-red-600">p(0) = 1 - p</div>
                    <div className="text-xs text-red-500">失败概率</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="font-mono text-green-600">p(1) = p</div>
                    <div className="text-xs text-green-500">成功概率</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">期望值</div>
                  <div className="font-mono text-green-700">E[X] = p</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">方差</div>
                  <div className="font-mono text-green-700">var(X) = p(1-p)</div>
                </div>
              </div>
            </div>
          </div>

          {/* 抛硬币例子 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🪙</span>
              抛硬币试验
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-medium text-slate-700 mb-2">均匀硬币 (p = 0.5)</div>
                <div className="flex gap-4 text-center">
                  <div className="flex-1">
                    <div className="text-3xl mb-1">🌑</div>
                    <div className="text-xs text-slate-500">反面: 0.5</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-3xl mb-1">🌕</div>
                    <div className="text-xs text-slate-500">正面: 0.5</div>
                  </div>
                </div>
              </div>
              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-medium text-amber-700 mb-2">不均匀硬币 (p = 0.6)</div>
                <div className="flex gap-4 text-center">
                  <div className="flex-1">
                    <div className="text-3xl mb-1">🌑</div>
                    <div className="text-xs text-amber-500">反面: 0.4</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-3xl mb-1">🌕</div>
                    <div className="text-xs text-amber-500">正面: 0.6</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BernoulliPlay />

          {/* 抽样视角 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              抽样试验视角
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-green-300 font-medium mb-2">放回抽样 (Sampling with Replacement)</div>
                <p className="text-slate-300 text-sm">
                  每次抽样后，样本<strong className="text-white">放回</strong>总体，
                  下次仍可能被抽到。伯努利试验可看作只有两种结果的放回抽样。
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">无放回抽样 (Sampling without Replacement)</div>
                <p className="text-slate-300 text-sm">
                  每次抽出的样本<strong className="text-white">不放回</strong>，
                  下次不可能再抽到。这对应<strong className="text-white">超几何分布</strong>。
                </p>
              </div>
            </div>
          </div>

          {/* 归一律 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">✅</span>
              归一律验证
            </h3>
            
            <div className="bg-green-50 rounded-lg p-4 font-mono text-center text-green-700">
              Σ p(x) = p(0) + p(1) = (1-p) + p = 1 ✓
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">伯努利分布是二项分布的基础</h4>
                <p className="text-green-900/80 text-sm">
                  伯努利分布只有<strong>一个参数 p</strong>，样本空间只有 2 个元素。
                  多次独立伯努利试验的成功次数服从<strong>二项分布</strong>。
                  SciPy: <code className="bg-green-100 px-1 rounded">scipy.stats.bernoulli(p)</code>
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

        {/* Section 5.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              5.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">二项分布：杨辉三角</h2>
              <p className="text-slate-500">Binomial Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-violet-600">二项分布</strong>建立在伯努利分布之上：
              进行 n 次独立伯努利试验，<strong className="text-violet-600">成功的次数</strong> X 服从二项分布。
            </p>
          </div>

          {/* PMF 公式 */}
          <div className="bg-gradient-to-br from-violet-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-violet-300">
            <h3 className="text-lg font-bold text-violet-800 mb-4 text-center">⭐ 二项分布 PMF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <div className="text-lg font-mono text-violet-700">
                  p(x) = C(n,x) · p<sup>x</sup> · (1-p)<sup>n-x</sup>
                </div>
                <div className="text-sm text-violet-600 mt-2">
                  x ∈ {'{'}0, 1, 2, ..., n{'}'}
                </div>
                <div className="mt-3 bg-violet-50 rounded-lg p-3 text-sm">
                  <span className="text-violet-700">C(n,x) = n! / (x!(n-x)!)</span>
                  <span className="text-violet-500 ml-2">组合数</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">期望值</div>
                  <div className="font-mono text-violet-700">E[X] = np</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">方差</div>
                  <div className="font-mono text-violet-700">var(X) = np(1-p)</div>
                </div>
              </div>
            </div>
          </div>

          {/* 抛硬币例子 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🪙</span>
              抛 n 枚硬币
            </h3>
            
            <div className="space-y-3">
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-medium text-slate-700 mb-2">n = 1 (伯努利分布)</div>
                <div className="font-mono text-sm text-slate-600">
                  p(0) = 1/2, p(1) = 1/2
                </div>
              </div>
              <div className="bg-violet-50 rounded-lg p-4">
                <div className="font-medium text-violet-700 mb-2">n = 2</div>
                <div className="font-mono text-sm text-violet-600">
                  p(0) = 1/4, p(1) = 2/4, p(2) = 1/4
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="font-medium text-purple-700 mb-2">n = 3</div>
                <div className="font-mono text-sm text-purple-600">
                  p(0) = 1/8, p(1) = 3/8, p(2) = 3/8, p(3) = 1/8
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BinomialPlay />

          {/* 杨辉三角 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              杨辉三角与二项式系数
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-300 font-medium mb-2">杨辉三角 (Pascal's Triangle)</div>
                <p className="text-slate-300 text-sm">
                  第 n 行的数字正好是 C(n,0), C(n,1), ..., C(n,n)，
                  也就是<strong className="text-white">二项式系数</strong>。
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">二项式定理</div>
                <div className="font-mono text-white text-center text-sm">
                  (p + (1-p))<sup>n</sup> = Σ C(n,x) p<sup>x</sup> (1-p)<sup>n-x</sup> = 1
                </div>
                <p className="text-slate-300 text-sm mt-2 text-center">
                  这正是归一律的体现！
                </p>
              </div>
            </div>
          </div>

          {/* 分布形状 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              分布形状与参数关系
            </h3>
            
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="font-medium text-green-700 mb-1">p = 0.5</div>
                <div className="text-green-600 text-xs">对称分布</div>
                <div className="text-green-500 text-xs">众数 = E[X]</div>
              </div>
              <div className="bg-amber-50 rounded-lg p-4 text-center">
                <div className="font-medium text-amber-700 mb-1">p {'<'} 0.5</div>
                <div className="text-amber-600 text-xs">右偏（正偏）</div>
                <div className="text-amber-500 text-xs">众数 {'<'} E[X]</div>
              </div>
              <div className="bg-rose-50 rounded-lg p-4 text-center">
                <div className="font-medium text-rose-700 mb-1">p {'>'} 0.5</div>
                <div className="text-rose-600 text-xs">左偏（负偏）</div>
                <div className="text-rose-500 text-xs">众数 {'>'} E[X]</div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-violet-800 mb-2">二项分布的特殊情况</h4>
                <p className="text-violet-900/80 text-sm">
                  当 <strong>n = 1</strong> 时，退化为伯努利分布。
                  当 <strong>n → ∞</strong> 且 np 固定时，趋近于<strong>泊松分布</strong>。
                  SciPy: <code className="bg-violet-100 px-1 rounded">scipy.stats.binom(n, p)</code>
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

        {/* Section 5.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              5.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多项分布：二项分布推广</h2>
              <p className="text-slate-500">Multinomial Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-pink-600">多项分布</strong>是二项分布的推广：
              n 次独立试验中，每次有 <strong className="text-pink-600">K 种可能结果</strong>，
              求各结果出现次数的概率分布。
            </p>
          </div>

          {/* PMF 公式 */}
          <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4 text-center">⭐ 多项分布 PMF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <div className="text-lg font-mono text-pink-700">
                  p(x₁,...,x<sub>K</sub>) = (n! / Πx<sub>i</sub>!) · Π p<sub>i</sub><sup>x<sub>i</sub></sup>
                </div>
                <div className="text-sm text-pink-600 mt-3 space-y-1">
                  <div>约束: x₁ + x₂ + ... + x<sub>K</sub> = n</div>
                  <div>约束: p₁ + p₂ + ... + p<sub>K</sub> = 1</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-center text-sm">
                <span className="text-slate-500">记作:</span>
                <span className="font-mono text-pink-700 ml-2">Mult(p₁, p₂, ..., p<sub>K</sub>)</span>
              </div>
            </div>
          </div>

          {/* 农场例子 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🏠</span>
              农场抓动物
            </h3>
            
            <div className="bg-pink-50 rounded-lg p-4 mb-4">
              <div className="text-sm text-pink-700 mb-2">农场动物比例:</div>
              <div className="flex gap-4 text-center">
                <div className="flex-1 bg-white rounded-lg p-3">
                  <div className="text-2xl mb-1">🐰</div>
                  <div className="text-sm font-medium text-pink-600">兔子 60%</div>
                </div>
                <div className="flex-1 bg-white rounded-lg p-3">
                  <div className="text-2xl mb-1">🐷</div>
                  <div className="text-sm font-medium text-amber-600">猪 10%</div>
                </div>
                <div className="flex-1 bg-white rounded-lg p-3">
                  <div className="text-2xl mb-1">🐔</div>
                  <div className="text-sm font-medium text-orange-600">鸡 30%</div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-sm text-purple-700">
                <strong>问题:</strong> 随机抓 8 只动物，其中 2 只兔子、3 只猪、3 只鸡的概率？
              </div>
              <div className="font-mono text-purple-600 mt-2 text-sm text-center">
                P(2,3,3) = 8!/(2!3!3!) × 0.6² × 0.1³ × 0.3³ ≈ 0.0027
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <MultinomialPlay />

          {/* 特殊情况 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              多项分布的特殊情况
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-pink-300 font-medium mb-2">K = 2 → 二项分布</div>
                <p className="text-slate-300 text-sm">
                  只有两种结果（成功/失败），多项分布退化为<strong className="text-white">二项分布</strong>
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">n = 1 → 类别分布</div>
                <p className="text-slate-300 text-sm">
                  单次试验从 K 类中选一个，退化为<strong className="text-white">类别分布 (Categorical)</strong>
                </p>
              </div>
            </div>
          </div>

          {/* 可视化方式 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              可视化方式
            </h3>
            
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-pink-50 rounded-lg p-4 text-center">
                <div className="font-medium text-pink-700 mb-1">三维散点图</div>
                <div className="text-pink-600 text-xs">(x₁, x₂, x₃) 在平面上</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <div className="font-medium text-purple-700 mb-1">二维热图</div>
                <div className="text-purple-600 text-xs">x₁ vs x₂, 颜色=概率</div>
              </div>
              <div className="bg-violet-50 rounded-lg p-4 text-center">
                <div className="font-medium text-violet-700 mb-1">火柴梗图</div>
                <div className="text-violet-600 text-xs">展开所有组合</div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-pink-50 to-purple-50 border-l-4 border-pink-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-pink-800 mb-2">贝叶斯推断中的重要分布</h4>
                <p className="text-pink-900/80 text-sm">
                  二项分布、多项分布与 <strong>Beta 分布</strong>、<strong>Dirichlet 分布</strong>
                  经常一起出现在贝叶斯推断中（第21、22章）。
                  SciPy: <code className="bg-pink-100 px-1 rounded">scipy.stats.multinomial(n, pvals)</code>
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

        {/* Section 5.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              5.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">泊松分布：随机事件的发生次数</h2>
              <p className="text-slate-500">Poisson Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-amber-600">泊松分布</strong>描述在一定时间/空间内
              <strong className="text-amber-600">随机事件发生的次数</strong>。
              它是二项分布在 n→∞, p→0, np=λ 条件下的极限。
            </p>
          </div>

          {/* PMF 公式 */}
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 mb-10 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">⭐ 泊松分布 PMF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <div className="text-lg font-mono text-amber-700">
                  p(x) = (λ<sup>x</sup> · e<sup>-λ</sup>) / x!
                </div>
                <div className="text-sm text-amber-600 mt-2">
                  x = 0, 1, 2, 3, ... （非负整数，无上界）
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">期望值</div>
                  <div className="font-mono text-amber-700">E[X] = λ</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">方差</div>
                  <div className="font-mono text-amber-700">var(X) = λ</div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-amber-200/50 rounded-xl p-3 text-center">
              <span className="text-amber-800 font-medium">⭐ 重要特性：均值 = 方差 = λ</span>
            </div>
          </div>

          {/* 应用场景 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🌍</span>
              应用场景
            </h3>
            
            <div className="grid md:grid-cols-2 gap-3">
              <div className="bg-amber-50 rounded-lg p-4 flex items-center gap-3">
                <span className="text-2xl">🏪</span>
                <div>
                  <div className="font-medium text-amber-700">商店客流</div>
                  <div className="text-xs text-amber-600">每小时进店人数</div>
                </div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 flex items-center gap-3">
                <span className="text-2xl">💻</span>
                <div>
                  <div className="font-medium text-orange-700">网站访问</div>
                  <div className="text-xs text-orange-600">每分钟请求数</div>
                </div>
              </div>
              <div className="bg-red-50 rounded-lg p-4 flex items-center gap-3">
                <span className="text-2xl">⚙️</span>
                <div>
                  <div className="font-medium text-red-700">设备故障</div>
                  <div className="text-xs text-red-600">每月故障次数</div>
                </div>
              </div>
              <div className="bg-rose-50 rounded-lg p-4 flex items-center gap-3">
                <span className="text-2xl">🚗</span>
                <div>
                  <div className="font-medium text-rose-700">交通事故</div>
                  <div className="text-xs text-rose-600">每天事故数</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <PoissonPlay />

          {/* 与二项分布的关系 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              泊松分布与二项分布的关系
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">泊松极限定理</div>
                <p className="text-slate-300 text-sm">
                  当二项分布 B(n, p) 中：<br/>
                  • n → ∞（试验次数趋于无穷）<br/>
                  • p → 0（单次成功概率趋于零）<br/>
                  • np = λ 保持有限<br/>
                  则 B(n, p) → Poisson(λ)
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-green-300 font-medium mb-2">直观理解</div>
                <p className="text-slate-300 text-sm">
                  泊松分布描述<strong className="text-white">"稀有事件"</strong>的发生次数——
                  每次发生的概率很小，但观察的次数/时间很长。
                </p>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">泊松分布的唯一参数</h4>
                <p className="text-amber-900/80 text-sm">
                  泊松分布只有<strong>一个参数 λ</strong>，一旦确定 λ，分布形态就完全确定。
                  均值和方差都等于 λ，这是泊松分布的<strong>标志性特征</strong>。
                  SciPy: <code className="bg-amber-100 px-1 rounded">scipy.stats.poisson(λ)</code>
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

        {/* Section 5.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              5.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">几何分布：滴水穿石</h2>
              <p className="text-slate-500">Geometric Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-rose-600">几何分布</strong>描述一系列独立伯努利试验中
              <strong className="text-rose-600">首次成功所需的试验次数</strong>。
              比如抛硬币，直到第一次正面朝上需要抛多少次？
            </p>
          </div>

          {/* PMF 公式 */}
          <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl p-6 mb-10 border-2 border-rose-300">
            <h3 className="text-lg font-bold text-rose-800 mb-4 text-center">⭐ 几何分布 PMF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <div className="text-lg font-mono text-rose-700">
                  p(x) = (1-p)<sup>x-1</sup> · p
                </div>
                <div className="text-sm text-rose-600 mt-2">
                  x = 1, 2, 3, ...（首次成功在第 x 次）
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">期望值</div>
                  <div className="font-mono text-rose-700">E[X] = 1/p</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">方差</div>
                  <div className="font-mono text-rose-700">var(X) = (1-p)/p²</div>
                </div>
              </div>
            </div>
          </div>

          {/* 抛硬币例子 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🪙</span>
              抛硬币直到正面朝上
            </h3>
            
            <div className="bg-rose-50 rounded-lg p-4 mb-4">
              <div className="text-sm text-rose-700 mb-2">设正面概率 p = 0.5</div>
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-white rounded p-2">
                  <div className="font-mono">P(X=1)</div>
                  <div className="text-rose-600">0.5</div>
                </div>
                <div className="bg-white rounded p-2">
                  <div className="font-mono">P(X=2)</div>
                  <div className="text-rose-600">0.25</div>
                </div>
                <div className="bg-white rounded p-2">
                  <div className="font-mono">P(X=3)</div>
                  <div className="text-rose-600">0.125</div>
                </div>
                <div className="bg-white rounded p-2">
                  <div className="font-mono">P(X=4)</div>
                  <div className="text-rose-600">0.0625</div>
                </div>
              </div>
            </div>

            <div className="text-sm text-slate-600">
              <strong>直观理解：</strong>
              前 x-1 次必须全部失败（概率 (1-p)^(x-1)），第 x 次必须成功（概率 p）
            </div>
          </div>

          {/* Interactive Component */}
          <GeometricPlay />

          {/* 两种定义 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              几何分布的两种定义
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-rose-300 font-medium mb-2">定义 1：首次成功所需试验次数</div>
                <p className="text-slate-300 text-sm">
                  X = 1, 2, 3, ...（本节采用）<br/>
                  E[X] = 1/p
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">定义 2：首次成功前的失败次数</div>
                <p className="text-slate-300 text-sm">
                  X = 0, 1, 2, ...（两者相差 1）<br/>
                  E[X] = (1-p)/p
                </p>
              </div>
            </div>
          </div>

          {/* 无记忆性 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🧠</span>
              无记忆性 (Memoryless Property)
            </h3>
            
            <div className="bg-pink-50 rounded-lg p-4">
              <div className="font-mono text-pink-700 text-center text-sm mb-2">
                P(X {'>'} s + t | X {'>'} s) = P(X {'>'} t)
              </div>
              <p className="text-pink-600 text-xs text-center">
                已经失败了 s 次，再失败 t 次的概率与从头开始失败 t 次的概率相同
              </p>
            </div>
            <p className="text-slate-600 text-sm mt-3">
              几何分布是离散分布中<strong>唯一具有无记忆性</strong>的分布（连续分布中是指数分布）。
            </p>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-pink-50 border-l-4 border-rose-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-rose-800 mb-2">几何分布的特点</h4>
                <p className="text-rose-900/80 text-sm">
                  几何分布只有<strong>一个参数 p</strong>，PMF 呈指数递减。
                  期望值 1/p 表示<strong>平均需要多少次试验才能首次成功</strong>。
                  SciPy: <code className="bg-rose-100 px-1 rounded">scipy.stats.geom(p)</code>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本章小结
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <h4 className="font-semibold text-blue-700 mb-3">5.1 概率分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  理想化模型
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-indigo-700 mb-3">5.2 离散均匀</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  等概率/骰子
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-700 mb-3">5.3 伯努利</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  非黑即白
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-violet-700 mb-3">5.4 二项分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
                  杨辉三角
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-pink-700 mb-3">5.5 多项分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                  K种结果
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-amber-700 mb-3">5.6 泊松分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  E=var=λ
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-rose-700 mb-3">5.7 几何分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                  首次成功
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch04" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第4章 离散随机变量
          </Link>
          <span className="text-slate-400 text-sm">
            下一节：5.2 离散均匀分布 →
          </span>
        </nav>
      </main>
    </div>
  );
}
