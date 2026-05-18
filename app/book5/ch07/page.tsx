'use client';
import Link from 'next/link';
import UniformDistPlay from '@/components/books/book5/viz/UniformDistPlay';
import GaussianDistPlay from '@/components/books/book5/viz/GaussianDistPlay';
import LogisticDistPlay from '@/components/books/book5/viz/LogisticDistPlay';
import StudentTDistPlay from '@/components/books/book5/viz/StudentTDistPlay';
import LogNormalDistPlay from '@/components/books/book5/viz/LogNormalDistPlay';
import ExponentialDistPlay from '@/components/books/book5/viz/ExponentialDistPlay';
import ChiSquareDistPlay from '@/components/books/book5/viz/ChiSquareDistPlay';
import FDistPlay from '@/components/books/book5/viz/FDistPlay';
import BetaDistPlay from '@/components/books/book5/viz/BetaDistPlay';
import DirichletDistPlay from '@/components/books/book5/viz/DirichletDistPlay';

export default function Chapter07() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-violet-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-4 py-2 bg-white/20 rounded-lg text-lg font-bold">第7章</span>
            <span className="text-violet-200">Continuous Distributions</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">连续分布</h1>
          <p className="text-xl text-violet-100">从均匀分布到高斯分布，探索概率世界的核心分布族</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <blockquote className="relative bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-8 mb-12 border-l-4 border-violet-400">
          <div className="text-lg text-slate-700 italic mb-4">
            "我们仅仅是，川流不息河水里的，一个个涡漩。肉体灰飞烟灭，潮流浩浩荡荡。"
          </div>
          <div className="text-sm text-slate-500">
            —— 诺伯特·维纳 (Norbert Wiener) | 美国数学家 | 1894 ~ 1964
          </div>
          <div className="absolute -top-4 -left-2 text-6xl text-violet-200 font-serif">"</div>
        </blockquote>

        {/* Chapter Overview */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
            <span className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
              📖
            </span>
            本章概览
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl p-5 border border-cyan-200">
              <h3 className="font-bold text-cyan-700 mb-2">7.1 连续均匀分布</h3>
              <p className="text-sm text-slate-600">区间等概率分布，最简单的连续分布</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-200">
              <h3 className="font-bold text-blue-700 mb-2">7.2 高斯分布</h3>
              <p className="text-sm text-slate-600">最重要的概率分布，没有之一</p>
            </div>
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-5 border border-violet-200">
              <h3 className="font-bold text-violet-700 mb-2">7.3 ~ 7.5 其他分布</h3>
              <p className="text-sm text-slate-600">指数、对数正态、逻辑分布等</p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-200">
              <h3 className="font-bold text-amber-700 mb-2">7.6 ~ 7.9 统计分布</h3>
              <p className="text-sm text-slate-600">t-分布、卡方、F、Beta、Dirichlet</p>
            </div>
          </div>
        </section>

        {/* Distribution Family Overview */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-12">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">🌐</span>
            连续分布家族
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { name: '均匀分布', color: 'bg-cyan-500/30' },
              { name: '高斯分布', color: 'bg-blue-500/30' },
              { name: '逻辑分布', color: 'bg-indigo-500/30' },
              { name: 't-分布', color: 'bg-violet-500/30' },
              { name: '对数正态', color: 'bg-purple-500/30' },
              { name: '指数分布', color: 'bg-pink-500/30' },
              { name: '卡方分布', color: 'bg-rose-500/30' },
              { name: 'Beta分布', color: 'bg-orange-500/30' },
            ].map(d => (
              <div key={d.name} className={`${d.color} rounded-lg px-3 py-2 text-center text-sm`}>
                {d.name}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 7.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              7.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">连续均匀分布</h2>
              <p className="text-slate-500">Continuous Uniform Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              连续均匀分布是<strong className="text-cyan-600">离散均匀分布的连续版</strong>。
              随机变量 X 在区间 [a, b] 内取任意实数的概率密度相等，
              记作 <strong className="text-cyan-600">Uniform(a, b)</strong> 或 <strong className="text-cyan-600">U(a, b)</strong>。
            </p>
          </div>

          {/* PDF 公式 */}
          <div className="bg-gradient-to-br from-cyan-100 to-sky-100 rounded-2xl p-6 mb-10 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">⭐ 概率密度函数 (PDF)</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-lg text-cyan-700">
                f(x) = 1/(b-a), &nbsp;&nbsp; 当 a ≤ x ≤ b
              </div>
              <div className="text-center font-mono text-slate-500 mt-2">
                f(x) = 0, &nbsp;&nbsp; 其他
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-cyan-600 mb-1">期望</div>
                  <div className="font-mono text-cyan-700">E(X) = (a+b)/2</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-sky-600 mb-1">方差</div>
                  <div className="font-mono text-sky-700">Var(X) = (b-a)²/12</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <UniformDistPlay />

          {/* ECDF 解释 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📈</span>
              经验累积分布函数 (ECDF)
            </h3>
            
            <div className="space-y-3 text-sm text-slate-600">
              <p>
                <strong>ECDF（Empirical Cumulative Distribution Function）</strong>是基于样本数据构建的 CDF 估计。
              </p>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-mono text-slate-700 text-center">
                  F̂<sub>n</sub>(x) = (1/n) × Σ I(X<sub>i</sub> ≤ x)
                </div>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-500 mt-0.5">•</span>
                  ECDF 是在每个样本点跳跃 1/n 的阶跃函数
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-500 mt-0.5">•</span>
                  F̂<sub>n</sub>(x) 表示样本中小于等于 x 的比例
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-500 mt-0.5">•</span>
                  随着样本量 n 增加，ECDF → 理论 CDF（大数定律）
                </li>
              </ul>
            </div>
          </div>

          {/* 几何理解 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-cyan-50 rounded-xl p-5">
              <h4 className="font-bold text-cyan-700 mb-3">🔷 面积 = 1</h4>
              <div className="text-sm text-cyan-600">
                PDF 与 x 轴围成的矩形面积：<br/>
                <span className="font-mono">(b-a) × 1/(b-a) = 1</span><br/>
                满足概率归一化条件
              </div>
            </div>
            <div className="bg-sky-50 rounded-xl p-5">
              <h4 className="font-bold text-sky-700 mb-3">📍 期望在中点</h4>
              <div className="text-sm text-sky-600">
                E(X) = (a+b)/2<br/>
                期望正好是区间的中点<br/>
                均匀分布是对称的
              </div>
            </div>
          </div>

          {/* 应用场景 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎲</span>
              应用场景
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-cyan-300 font-medium mb-2">随机数生成</div>
                <div className="text-sm text-slate-300">
                  U(0,1) 是所有随机数生成的基础
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-sky-300 font-medium mb-2">蒙特卡洛模拟</div>
                <div className="text-sm text-slate-300">
                  均匀采样用于数值积分
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-blue-300 font-medium mb-2">贝叶斯先验</div>
                <div className="text-sm text-slate-300">
                  无信息先验常用均匀分布
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-sky-50 border-l-4 border-cyan-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-cyan-800 mb-2">从均匀到任意分布</h4>
                <p className="text-cyan-900/80 text-sm">
                  通过<strong>逆变换采样</strong>，可以将 U(0,1) 随机数转换为任意分布的随机数：
                  若 U ~ U(0,1)，则 X = F<sup>-1</sup>(U) 服从 CDF 为 F 的分布。
                  这是随机数生成的核心原理！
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

        {/* Section 7.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              7.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">高斯分布</h2>
              <p className="text-slate-500">Gaussian / Normal Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              高斯分布（正态分布）仿佛是<strong className="text-blue-600">宇宙表象下的终极秩序</strong>。
              它是"鸢尾花书"中回归分析、主成分分析、高斯朴素贝叶斯、高斯过程、
              高斯混合模型等内容的基础。
            </p>
          </div>

          {/* 一元高斯 */}
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-6 mb-10 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">⭐ 一元高斯分布 PDF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-lg text-blue-700">
                f(x) = (1/σ√2π) exp(-(x-μ)²/2σ²)
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-blue-600 mb-1">均值（位置）</div>
                  <div className="font-mono text-blue-700">E(X) = μ</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-indigo-600 mb-1">方差（宽度）</div>
                  <div className="font-mono text-indigo-700">Var(X) = σ²</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-violet-600 mb-1">记号</div>
                  <div className="font-mono text-violet-700">N(μ, σ²)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <GaussianDistPlay />

          {/* 68-95-99.7 法则 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              68-95-99.7 法则（经验法则）
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">68%</div>
                <div className="text-sm text-blue-700">μ ± 1σ 范围内</div>
              </div>
              <div className="bg-indigo-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-1">95%</div>
                <div className="text-sm text-indigo-700">μ ± 2σ 范围内</div>
              </div>
              <div className="bg-violet-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-violet-600 mb-1">99.7%</div>
                <div className="text-sm text-violet-700">μ ± 3σ 范围内</div>
              </div>
            </div>
          </div>

          {/* 标准正态分布 */}
          <div className="mt-10 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              标准正态分布 N(0, 1)
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="text-blue-200 font-medium mb-2">定义</div>
                <div className="text-sm">
                  μ = 0, σ = 1 的特殊高斯分布
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="text-indigo-200 font-medium mb-2">标准化</div>
                <div className="text-sm font-mono">
                  Z = (X - μ) / σ ~ N(0, 1)
                </div>
              </div>
            </div>
          </div>

          {/* 二元高斯 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎨</span>
              二元高斯分布
            </h3>
            
            <div className="space-y-4 text-sm text-slate-600">
              <p>
                二元高斯分布由 5 个参数决定：两个均值 μ₁, μ₂，两个标准差 σ₁, σ₂，以及<strong>相关系数 ρ</strong>。
              </p>
              
              <div className="bg-indigo-50 rounded-lg p-4">
                <div className="font-mono text-indigo-700 text-center text-sm">
                  (X₁, X₂) ~ N(μ, Σ)
                </div>
                <div className="text-xs text-indigo-600 text-center mt-2">
                  协方差矩阵 Σ 决定椭圆等高线形态
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-green-50 rounded-lg p-3 text-center">
                  <div className="text-green-700 font-medium">ρ = 0</div>
                  <div className="text-xs text-green-600">圆形（独立）</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-3 text-center">
                  <div className="text-blue-700 font-medium">ρ {'>'} 0</div>
                  <div className="text-xs text-blue-600">正斜椭圆</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-3 text-center">
                  <div className="text-purple-700 font-medium">ρ {'<'} 0</div>
                  <div className="text-xs text-purple-600">负斜椭圆</div>
                </div>
              </div>
            </div>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🌍</span>
              高斯分布的重要性
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-blue-300 font-medium mb-2">中心极限定理</div>
                <div className="text-sm text-slate-300">
                  大量独立随机变量之和趋向于高斯分布
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-indigo-300 font-medium mb-2">最大熵分布</div>
                <div className="text-sm text-slate-300">
                  给定均值和方差，高斯分布熵最大
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-300 font-medium mb-2">机器学习</div>
                <div className="text-sm text-slate-300">
                  回归、PCA、高斯过程、GMM...
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-300 font-medium mb-2">自然现象</div>
                <div className="text-sm text-slate-300">
                  身高、测量误差、股票收益...
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">高斯 vs 拉普拉斯</h4>
                <p className="text-blue-900/80 text-sm">
                  拉普拉斯分布形式类似高斯，但在对称轴处有<strong>尖点</strong>（不可导）。
                  拉普拉斯分布的尾部比高斯分布更"重"，在稀疏建模中常用作先验。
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

        {/* Section 7.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              7.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">逻辑分布</h2>
              <p className="text-slate-500">Logistic Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              逻辑分布的 PDF 形似高斯分布，但具有<strong className="text-violet-600">厚尾 (fat tail)</strong> 特性。
              它的 CDF 正是机器学习中著名的 <strong className="text-violet-600">Sigmoid 函数</strong>！
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-violet-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-violet-300">
            <h3 className="text-lg font-bold text-violet-800 mb-4 text-center">⭐ 逻辑分布公式</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs text-violet-600 mb-2 text-center">PDF</div>
                <div className="text-center font-mono text-sm text-violet-700">
                  f(x) = e<sup>-(x-μ)/s</sup> / [s(1+e<sup>-(x-μ)/s</sup>)²]
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs text-purple-600 mb-2 text-center">CDF (Sigmoid)</div>
                <div className="text-center font-mono text-sm text-purple-700">
                  F(x) = 1 / (1 + e<sup>-(x-μ)/s</sup>)
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-violet-600 mb-1">参数 μ</div>
                  <div className="text-sm text-violet-700">位置（均值）</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-purple-600 mb-1">参数 s</div>
                  <div className="text-sm text-purple-700">形状（尺度）</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <LogisticDistPlay />

          {/* 逻辑 vs 高斯 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              逻辑分布 vs 高斯分布
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-2 px-3 text-slate-600">特性</th>
                    <th className="text-center py-2 px-3 text-violet-600">逻辑分布</th>
                    <th className="text-center py-2 px-3 text-blue-600">高斯分布</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100">
                    <td className="py-2 px-3">中心部位</td>
                    <td className="text-center py-2 px-3">稍瘦</td>
                    <td className="text-center py-2 px-3">标准钟形</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-2 px-3">尾部</td>
                    <td className="text-center py-2 px-3 text-orange-600 font-medium">厚尾</td>
                    <td className="text-center py-2 px-3">薄尾（快速衰减）</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-2 px-3">CDF 形式</td>
                    <td className="text-center py-2 px-3 text-violet-600 font-medium">Sigmoid（解析）</td>
                    <td className="text-center py-2 px-3">误差函数（无解析）</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3">方差</td>
                    <td className="text-center py-2 px-3 font-mono">π²s²/3</td>
                    <td className="text-center py-2 px-3 font-mono">σ²</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Sigmoid 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🧠</span>
              Sigmoid 函数在机器学习中的应用
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-300 font-medium mb-2">逻辑回归</div>
                <div className="text-sm text-slate-300">
                  将线性输出转换为概率 [0,1]
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-300 font-medium mb-2">神经网络</div>
                <div className="text-sm text-slate-300">
                  经典激活函数（现多用 ReLU）
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-pink-300 font-medium mb-2">二分类</div>
                <div className="text-sm text-slate-300">
                  输出层概率解释
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-violet-800 mb-2">厚尾分布的意义</h4>
                <p className="text-violet-900/80 text-sm">
                  厚尾分布对<strong>极端值更鲁棒</strong>。在金融、保险等领域，
                  极端事件（如股灾）的发生频率比高斯分布预测的更高，
                  因此厚尾分布更能准确建模这些现象。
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

        {/* Section 7.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              7.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">学生 t-分布</h2>
              <p className="text-slate-500">Student's t-Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              学生 t-分布由戈赛特 (Gosset) 于 1908 年提出，是<strong className="text-rose-600">厚尾分布</strong>的典型代表。
              当样本量小且总体方差未知时，t-分布用于<strong className="text-rose-600">假设检验</strong>和置信区间估计。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl p-6 mb-10 border-2 border-rose-300">
            <h3 className="text-lg font-bold text-rose-800 mb-4 text-center">⭐ 学生 t-分布 PDF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-sm text-rose-700">
                f(x) = [Γ((ν+1)/2) / (√νπ · Γ(ν/2))] · (1 + x²/ν)<sup>-(ν+1)/2</sup>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-rose-600 mb-1">自由度</div>
                  <div className="font-mono text-rose-700">ν = n - 1</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-pink-600 mb-1">期望</div>
                  <div className="font-mono text-pink-700">E(X) = 0</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-red-600 mb-1">方差</div>
                  <div className="font-mono text-red-700">ν/(ν-2)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <StudentTDistPlay />

          {/* Gamma 函数 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">Γ</span>
              Gamma 函数
            </h3>
            
            <div className="space-y-3 text-sm text-slate-600">
              <p>
                Gamma 函数是<strong>阶乘的推广</strong>，将阶乘扩展到实数和复数范围。
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-rose-50 rounded-lg p-4">
                  <div className="font-mono text-rose-700 text-center">Γ(n) = (n-1)!</div>
                  <div className="text-xs text-rose-600 text-center mt-1">n 为正整数</div>
                </div>
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-mono text-pink-700 text-center">Γ(1/2) = √π</div>
                  <div className="text-xs text-pink-600 text-center mt-1">特殊值</div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-mono text-slate-700 text-center">Γ(ν+1) = ν · Γ(ν)</div>
                <div className="text-xs text-slate-600 text-center mt-1">递推关系</div>
              </div>
            </div>
          </div>

          {/* 自由度影响 */}
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            <div className="bg-rose-50 rounded-xl p-5">
              <h4 className="font-bold text-rose-700 mb-3">ν = 1: Cauchy</h4>
              <div className="text-sm text-rose-600">
                极端厚尾<br/>
                均值、方差不存在<br/>
                尾部衰减极慢
              </div>
            </div>
            <div className="bg-pink-50 rounded-xl p-5">
              <h4 className="font-bold text-pink-700 mb-3">ν 较小 (2~10)</h4>
              <div className="text-sm text-pink-600">
                明显厚尾<br/>
                方差大于 1<br/>
                小样本常见
              </div>
            </div>
            <div className="bg-red-50 rounded-xl p-5">
              <h4 className="font-bold text-red-700 mb-3">ν → ∞: 正态</h4>
              <div className="text-sm text-red-600">
                趋近标准正态<br/>
                ν ≥ 30 近似<br/>
                大样本收敛
              </div>
            </div>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              t-分布的应用
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-rose-300 font-medium mb-2">t 检验</div>
                <div className="text-sm text-slate-300">
                  小样本均值假设检验<br/>
                  方差未知时的推断
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-pink-300 font-medium mb-2">置信区间</div>
                <div className="text-sm text-slate-300">
                  小样本均值区间估计<br/>
                  比正态分布更保守
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-pink-50 border-l-4 border-rose-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-rose-800 mb-2">为什么用 t-分布？</h4>
                <p className="text-rose-900/80 text-sm">
                  当总体方差未知时，用样本方差估计会引入额外的不确定性。
                  t-分布的<strong>厚尾</strong>特性正好补偿了这种不确定性，
                  使得统计推断更加可靠。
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

        {/* Section 7.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              7.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">对数正态分布</h2>
              <p className="text-slate-500">Log-Normal Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              如果随机变量 X 的对数 ln(X) 服从正态分布，则 X 服从<strong className="text-amber-600">对数正态分布</strong>。
              对数正态分布<strong className="text-amber-600">只能取正值</strong>，且具有明显的<strong className="text-amber-600">右偏</strong>特性。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 mb-10 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">⭐ 对数正态分布 PDF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-sm text-amber-700">
                f(x) = (1/xσ√2π) exp(-(ln x - μ)²/2σ²), &nbsp; x {'>'} 0
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-amber-600 mb-1">期望</div>
                  <div className="font-mono text-amber-700">E(X) = e<sup>μ+σ²/2</sup></div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-orange-600 mb-1">方差</div>
                  <div className="font-mono text-orange-700 text-sm">(e<sup>σ²</sup>-1)e<sup>2μ+σ²</sup></div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <LogNormalDistPlay />

          {/* 正态 vs 对数正态 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              正态 → 对数正态
            </h3>
            
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="bg-blue-100 rounded-xl px-6 py-3 text-center">
                <div className="text-blue-700 font-medium">Z ~ N(μ, σ²)</div>
                <div className="text-xs text-blue-500">正态分布</div>
              </div>
              <div className="text-2xl text-slate-400">→</div>
              <div className="bg-amber-100 rounded-xl px-6 py-3 text-center">
                <div className="text-amber-700 font-medium">X = e<sup>Z</sup></div>
                <div className="text-xs text-amber-500">对数正态分布</div>
              </div>
            </div>

            <div className="text-sm text-slate-600 text-center">
              对正态随机变量取指数，得到对数正态随机变量
            </div>
          </div>

          {/* 右偏特性 */}
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            <div className="bg-green-50 rounded-xl p-5 text-center">
              <h4 className="font-bold text-green-700 mb-2">众数 (Mode)</h4>
              <div className="font-mono text-green-600">e<sup>μ-σ²</sup></div>
              <div className="text-xs text-green-500 mt-1">最小</div>
            </div>
            <div className="bg-blue-50 rounded-xl p-5 text-center">
              <h4 className="font-bold text-blue-700 mb-2">中位数 (Median)</h4>
              <div className="font-mono text-blue-600">e<sup>μ</sup></div>
              <div className="text-xs text-blue-500 mt-1">中间</div>
            </div>
            <div className="bg-red-50 rounded-xl p-5 text-center">
              <h4 className="font-bold text-red-700 mb-2">均值 (Mean)</h4>
              <div className="font-mono text-red-600">e<sup>μ+σ²/2</sup></div>
              <div className="text-xs text-red-500 mt-1">最大</div>
            </div>
          </div>

          <div className="mt-4 text-center text-sm text-slate-600">
            <strong>右偏分布</strong>：众数 {'<'} 中位数 {'<'} 均值
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">💼</span>
              对数正态分布的应用
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">金融</div>
                <div className="text-sm text-slate-300">
                  股票价格、资产收益
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-orange-300 font-medium mb-2">社会科学</div>
                <div className="text-sm text-slate-300">
                  收入分布、城市人口
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-yellow-300 font-medium mb-2">自然科学</div>
                <div className="text-sm text-slate-300">
                  粒径分布、矿物含量
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">为什么数据常呈对数正态？</h4>
                <p className="text-amber-900/80 text-sm">
                  许多自然和社会现象是<strong>乘法过程</strong>的结果（如复利增长）。
                  根据中心极限定理的乘法版本，大量独立随机变量的<strong>乘积</strong>趋向于对数正态分布。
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

        {/* Section 7.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              7.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">指数分布</h2>
              <p className="text-slate-500">Exponential Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              指数分布是<strong className="text-teal-600">泊松分布的连续版</strong>，描述泊松过程中事件之间的等待时间。
              它是唯一具有<strong className="text-teal-600">无记忆性</strong>的连续分布。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-teal-100 to-emerald-100 rounded-2xl p-6 mb-10 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4 text-center">⭐ 指数分布公式</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs text-teal-600 mb-2 text-center">PDF</div>
                <div className="text-center font-mono text-teal-700">
                  f(x) = λe<sup>-λx</sup>, x ≥ 0
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs text-emerald-600 mb-2 text-center">CDF</div>
                <div className="text-center font-mono text-emerald-700">
                  F(x) = 1 - e<sup>-λx</sup>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-teal-600 mb-1">期望</div>
                  <div className="font-mono text-teal-700">E(X) = 1/λ</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-emerald-600 mb-1">方差</div>
                  <div className="font-mono text-emerald-700">Var(X) = 1/λ²</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-green-600 mb-1">率参数</div>
                  <div className="font-mono text-green-700">λ {'>'} 0</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ExponentialDistPlay />

          {/* 无记忆性 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🧠</span>
              无记忆性 (Memoryless Property)
            </h3>
            
            <div className="bg-teal-50 rounded-lg p-4 mb-4">
              <div className="font-mono text-teal-700 text-center">
                P(X {'>'} s + t | X {'>'} s) = P(X {'>'} t)
              </div>
            </div>

            <div className="text-sm text-slate-600 space-y-2">
              <p>
                <strong>含义：</strong>已经等待了 s 时间，还需要再等待 t 时间的概率，
                与从头开始等待 t 时间的概率相同。
              </p>
              <p>
                <strong>直觉：</strong>"过去不影响未来"——无论已经等了多久，
                剩余等待时间的分布保持不变。
              </p>
            </div>
          </div>

          {/* 与泊松分布的关系 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-5">
              <h4 className="font-bold text-blue-700 mb-3">泊松分布</h4>
              <div className="text-sm text-blue-600">
                描述固定时间内事件<strong>发生次数</strong><br/>
                离散随机变量<br/>
                参数：λ（平均发生率）
              </div>
            </div>
            <div className="bg-teal-50 rounded-xl p-5">
              <h4 className="font-bold text-teal-700 mb-3">指数分布</h4>
              <div className="text-sm text-teal-600">
                描述事件之间的<strong>等待时间</strong><br/>
                连续随机变量<br/>
                参数：λ（平均发生率）
              </div>
            </div>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">⏱️</span>
              指数分布的应用
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-teal-300 font-medium mb-2">可靠性工程</div>
                <div className="text-sm text-slate-300">
                  设备故障间隔、寿命分析
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-emerald-300 font-medium mb-2">排队论</div>
                <div className="text-sm text-slate-300">
                  顾客到达间隔、服务时间
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-green-300 font-medium mb-2">物理过程</div>
                <div className="text-sm text-slate-300">
                  放射性衰变、分子碰撞
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-emerald-50 border-l-4 border-teal-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-teal-800 mb-2">λ 的两种解释</h4>
                <p className="text-teal-900/80 text-sm">
                  <strong>率参数</strong>：单位时间内事件的平均发生次数。
                  <strong>尺度参数</strong>：1/λ 是平均等待时间。
                  λ 越大，事件发生越频繁，等待时间越短。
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

        {/* Section 7.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-700 rounded-xl font-bold text-lg">
              7.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">卡方分布</h2>
              <p className="text-slate-500">Chi-Square Distribution (χ²)</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              卡方分布由赫尔默特 (Helmert) 于 1875 年提出。它是 k 个<strong className="text-red-600">独立标准正态变量平方和</strong>的分布，
              广泛用于<strong className="text-red-600">假设检验</strong>和<strong className="text-red-600">置信区间</strong>估计。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-red-100 to-orange-100 rounded-2xl p-6 mb-10 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4 text-center">⭐ 卡方分布定义</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-red-700">
                X = Z₁² + Z₂² + ... + Z<sub>k</sub>² ~ χ²(k)
              </div>
              <div className="text-xs text-center text-red-500 mt-2">
                其中 Z<sub>i</sub> ~ N(0,1) 相互独立
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-red-600 mb-1">期望</div>
                  <div className="font-mono text-red-700">E(X) = k</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-orange-600 mb-1">方差</div>
                  <div className="font-mono text-orange-700">Var(X) = 2k</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-yellow-600 mb-1">自由度</div>
                  <div className="font-mono text-yellow-700">df = k</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ChiSquareDistPlay />

          {/* 形态特点 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              形态随自由度变化
            </h3>
            
            <div className="grid md:grid-cols-4 gap-3">
              <div className="bg-red-50 rounded-lg p-3 text-center">
                <div className="text-red-700 font-medium">k = 1</div>
                <div className="text-xs text-red-600">x=0 渐近线</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-3 text-center">
                <div className="text-orange-700 font-medium">k = 2</div>
                <div className="text-xs text-orange-600">指数分布</div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-3 text-center">
                <div className="text-yellow-700 font-medium">k {'<'} 30</div>
                <div className="text-xs text-yellow-600">右偏分布</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="text-green-700 font-medium">k ≥ 30</div>
                <div className="text-xs text-green-600">≈ 正态分布</div>
              </div>
            </div>
          </div>

          {/* 与马氏距离的关系 */}
          <div className="mt-10 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              卡方分布与马氏距离
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4">
              <div className="font-mono text-center mb-2">
                D<sub>M</sub>² = (x - μ)ᵀ Σ⁻¹ (x - μ) ~ χ²(k)
              </div>
              <div className="text-sm text-center text-white/80">
                多元正态分布中，马氏距离的平方服从卡方分布
              </div>
            </div>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🧪</span>
              卡方分布的应用
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-red-300 font-medium mb-2">卡方检验</div>
                <div className="text-sm text-slate-300">
                  独立性检验、拟合优度检验
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-orange-300 font-medium mb-2">方差估计</div>
                <div className="text-sm text-slate-300">
                  样本方差的抽样分布
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-yellow-300 font-medium mb-2">置信区间</div>
                <div className="text-sm text-slate-300">
                  方差的区间估计
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-red-800 mb-2">为什么是"平方和"？</h4>
                <p className="text-red-900/80 text-sm">
                  平方和总是非负的，这与方差的定义一致。
                  在统计推断中，样本方差的分布正是基于卡方分布，
                  这使得我们可以对总体方差进行假设检验和区间估计。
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

        {/* Section 7.8 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              7.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">F-分布</h2>
              <p className="text-slate-500">F-Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              F-分布是两个<strong className="text-purple-600">独立卡方分布</strong>各除以其自由度后的<strong className="text-purple-600">比值</strong>的抽样分布。
              它在<strong className="text-purple-600">方差分析</strong>和<strong className="text-purple-600">回归分析</strong>中发挥核心作用。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 mb-10 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">⭐ F-分布定义</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-purple-700 mb-2">
                X = (S₁/d₁) / (S₂/d₂) ~ F(d₁, d₂)
              </div>
              <div className="text-xs text-center text-purple-500">
                其中 S₁ ~ χ²(d₁), S₂ ~ χ²(d₂) 相互独立
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-purple-600 mb-1">期望 (d₂ {'>'} 2)</div>
                  <div className="font-mono text-purple-700">E(X) = d₂/(d₂-2)</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-pink-600 mb-1">参数</div>
                  <div className="font-mono text-pink-700">d₁, d₂ {'>'} 0</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <FDistPlay />

          {/* Beta 函数 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              Beta 函数
            </h3>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-4">
              <div className="font-mono text-purple-700 text-center mb-2">
                B(α, β) = ∫₀¹ x<sup>α-1</sup>(1-x)<sup>β-1</sup> dx
              </div>
              <div className="font-mono text-pink-700 text-center">
                B(α, β) = Γ(α)Γ(β) / Γ(α+β)
              </div>
            </div>

            <div className="text-sm text-slate-600">
              <strong>Beta 函数</strong>在 F-分布的 PDF 公式中起关键作用。
              下一节的 <strong>Beta 分布</strong>也会用到这个函数。
              这个积分式在贝叶斯推断中也非常重要。
            </div>
          </div>

          {/* 非对称性 */}
          <div className="mt-10 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              F-分布的非对称性
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4 mb-3">
              <div className="font-mono text-center text-lg">
                F(d₁, d₂) ≠ F(d₂, d₁)
              </div>
            </div>

            <div className="text-sm text-white/90">
              F-分布中 d₁ 和 d₂ 的位置<strong>不可随意互换</strong>。
              d₁ 称为<strong>分子自由度</strong>，d₂ 称为<strong>分母自由度</strong>，
              交换它们会得到完全不同的分布形态。
            </div>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              F-分布的应用
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-300 font-medium mb-2">方差分析 (ANOVA)</div>
                <div className="text-sm text-slate-300">
                  比较多组样本均值是否相等<br/>
                  组间方差 vs 组内方差
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-pink-300 font-medium mb-2">线性回归</div>
                <div className="text-sm text-slate-300">
                  回归模型显著性检验<br/>
                  解释变异 vs 残差变异
                </div>
              </div>
            </div>
          </div>

          {/* 与其他分布的关系 */}
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="font-bold text-blue-700 mb-2">卡方分布</h4>
              <div className="text-sm text-blue-600">
                F-分布由两个卡方分布构成
              </div>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <h4 className="font-bold text-purple-700 mb-2">t-分布</h4>
              <div className="text-sm text-purple-600">
                t² ~ F(1, ν)
              </div>
            </div>
            <div className="bg-pink-50 rounded-xl p-4">
              <h4 className="font-bold text-pink-700 mb-2">Beta 分布</h4>
              <div className="text-sm text-pink-600">
                PDF 中涉及 Beta 函数
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">为什么是"比值"？</h4>
                <p className="text-purple-900/80 text-sm">
                  在假设检验中，我们常需要比较两个方差（或变异）是否相等。
                  如果两个总体方差相等，那么样本方差的比值应该接近 1。
                  F-分布提供了这个比值的抽样分布，让我们能够判断观察到的比值是否显著偏离 1。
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

        {/* Section 7.9 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              7.9
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Beta 分布</h2>
              <p className="text-slate-500">Beta Distribution — 概率的概率</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-indigo-600">贝叶斯推断</strong>是数据科学和机器学习的重要数学工具，
              而 Beta 分布在贝叶斯推断中扮演<strong className="text-indigo-600">核心角色</strong>。
              它被称为<strong className="text-indigo-600">"概率的概率"</strong>——用来描述对概率本身的不确定性。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-indigo-100 to-violet-100 rounded-2xl p-6 mb-10 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">⭐ Beta 分布公式</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-indigo-700 mb-2">
                f(x) = x<sup>α-1</sup>(1-x)<sup>β-1</sup> / B(α,β)
              </div>
              <div className="text-xs text-center text-indigo-500">
                x ∈ [0, 1]，α {'>'} 0，β {'>'} 0
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-indigo-600 mb-1">期望</div>
                  <div className="font-mono text-indigo-700">E(X) = α/(α+β)</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-violet-600 mb-1">众数 (α,β {'>'}1)</div>
                  <div className="font-mono text-violet-700">(α-1)/(α+β-2)</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-purple-600 mb-1">归一化</div>
                  <div className="font-mono text-purple-700">B(α,β)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BetaDistPlay />

          {/* 形态多样性 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎨</span>
              Beta 分布的形态多样性
            </h3>
            
            <div className="grid md:grid-cols-5 gap-3">
              <div className="bg-indigo-50 rounded-lg p-3 text-center">
                <div className="text-indigo-700 font-medium text-sm">α=β=1</div>
                <div className="text-xs text-indigo-600">均匀分布</div>
              </div>
              <div className="bg-violet-50 rounded-lg p-3 text-center">
                <div className="text-violet-700 font-medium text-sm">α=β</div>
                <div className="text-xs text-violet-600">对称分布</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 text-center">
                <div className="text-purple-700 font-medium text-sm">α{'>'}β</div>
                <div className="text-xs text-purple-600">左偏分布</div>
              </div>
              <div className="bg-fuchsia-50 rounded-lg p-3 text-center">
                <div className="text-fuchsia-700 font-medium text-sm">α{'<'}β</div>
                <div className="text-xs text-fuchsia-600">右偏分布</div>
              </div>
              <div className="bg-pink-50 rounded-lg p-3 text-center">
                <div className="text-pink-700 font-medium text-sm">α,β{'<'}1</div>
                <div className="text-xs text-pink-600">U 形分布</div>
              </div>
            </div>

            <div className="mt-4 text-sm text-slate-600">
              Beta(α,β) 实际上代表了<strong>一系列分布</strong>。通过调整 α 和 β 参数，
              可以得到从均匀分布到各种偏态分布的多种形态。
            </div>
          </div>

          {/* 贝叶斯推断 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🧠</span>
              Beta 分布与贝叶斯推断
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="text-center mb-2">
                <span className="text-indigo-200">先验</span>
                <span className="mx-2">×</span>
                <span className="text-violet-200">似然</span>
                <span className="mx-2">∝</span>
                <span className="text-white font-bold">后验</span>
              </div>
              <div className="font-mono text-center text-sm">
                Beta(α,β) × Binomial → Beta(α+成功, β+失败)
              </div>
            </div>

            <div className="text-sm text-white/90">
              Beta 分布是<strong>二项分布</strong>的<strong>共轭先验</strong>。
              这意味着：先验是 Beta，观测是二项，后验仍是 Beta！
              这使得贝叶斯更新变得简单优雅。
            </div>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              Beta 分布的应用
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-indigo-300 font-medium mb-2">A/B 测试</div>
                <div className="text-sm text-slate-300">
                  建模转化率的不确定性
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-300 font-medium mb-2">贝叶斯推断</div>
                <div className="text-sm text-slate-300">
                  概率参数的先验分布
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-300 font-medium mb-2">质量控制</div>
                <div className="text-sm text-slate-300">
                  建模产品合格率
                </div>
              </div>
            </div>
          </div>

          {/* 众数 vs 期望 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-indigo-50 rounded-xl p-5">
              <h4 className="font-bold text-indigo-700 mb-3">期望 (Mean)</h4>
              <div className="font-mono text-indigo-600 mb-2">E(X) = α/(α+β)</div>
              <div className="text-sm text-indigo-600">
                分布的"质心"，考虑所有值的加权平均
              </div>
            </div>
            <div className="bg-violet-50 rounded-xl p-5">
              <h4 className="font-bold text-violet-700 mb-3">众数 (Mode)</h4>
              <div className="font-mono text-violet-600 mb-2">(α-1)/(α+β-2)</div>
              <div className="text-sm text-violet-600">
                PDF 最高点，贝叶斯推断中常用众数作为点估计
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-violet-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">为什么是"概率的概率"？</h4>
                <p className="text-indigo-900/80 text-sm">
                  Beta 分布定义在 [0,1] 区间——正好是概率的取值范围。
                  当我们不确定某个事件的真实概率是多少时，可以用 Beta 分布来表达这种不确定性。
                  例如：我们相信某硬币正面概率在 0.4 到 0.6 之间，可以用 Beta 分布来建模这种信念。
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

        {/* Section 7.10 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-fuchsia-100 text-fuchsia-700 rounded-xl font-bold text-lg">
              7.10
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Dirichlet 分布</h2>
              <p className="text-slate-500">狄利克雷分布 — 多元 Beta 分布</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-fuchsia-600">Dirichlet 分布</strong>本质上是<strong className="text-fuchsia-600">多元 Beta 分布</strong>。
              它定义在<strong className="text-fuchsia-600">单纯形</strong>（simplex）上，常作为贝叶斯统计的先验概率，
              在主题模型等机器学习算法中广泛应用。
            </p>
          </div>

          {/* 公式 */}
          <div className="bg-gradient-to-br from-fuchsia-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-fuchsia-300">
            <h3 className="text-lg font-bold text-fuchsia-800 mb-4 text-center">⭐ Dirichlet 分布公式</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-fuchsia-700 mb-2">
                f(x₁,...,x<sub>K</sub>) = (1/B(α)) · ∏ x<sub>i</sub><sup>α<sub>i</sub>-1</sup>
              </div>
              <div className="text-xs text-center text-fuchsia-500">
                约束：x<sub>i</sub> ∈ [0,1]，∑x<sub>i</sub> = 1
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-fuchsia-600 mb-1">期望</div>
                  <div className="font-mono text-fuchsia-700 text-sm">E(x<sub>i</sub>) = α<sub>i</sub>/α₀</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-purple-600 mb-1">浓度参数</div>
                  <div className="font-mono text-purple-700 text-sm">α₀ = ∑α<sub>i</sub></div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-violet-600 mb-1">多元 Beta 函数</div>
                  <div className="font-mono text-violet-700 text-sm">B(α) = ∏Γ(α<sub>i</sub>)/Γ(α₀)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <DirichletDistPlay />

          {/* 单纯形约束 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔺</span>
              单纯形 (Simplex)
            </h3>
            
            <div className="bg-fuchsia-50 rounded-lg p-4 mb-4">
              <div className="font-mono text-fuchsia-700 text-center">
                x₁ + x₂ + ... + x<sub>K</sub> = 1，x<sub>i</sub> ≥ 0
              </div>
            </div>

            <div className="text-sm text-slate-600">
              <p className="mb-2">
                Dirichlet 分布定义在<strong>单纯形</strong>上——所有分量非负且和为 1 的向量构成的空间。
              </p>
              <p>
                对于 K=3，这个约束定义了三维空间中的一个<strong>三角形</strong>平面。
                我们可以用<strong>重心坐标系</strong>来可视化这个分布。
              </p>
            </div>
          </div>

          {/* K=3 示例 */}
          <div className="mt-10 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              K=3 的特例
            </h3>
            
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="font-mono text-center mb-2">
                x₁ + x₂ + x₃ = 1
              </div>
              <div className="text-sm text-center text-white/80">
                三个变量满足此约束，构成三维空间中的三角形"画布"
              </div>
            </div>

            <div className="text-sm text-white/90">
              给定 x₁ 和 x₂，则 x₃ = 1 - x₁ - x₂ 确定。
              因此 Dirichlet(α₁,α₂,α₃) 的 PDF 可以在<strong>二维三角形</strong>上可视化。
            </div>
          </div>

          {/* 与 Beta 分布的关系 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-indigo-50 rounded-xl p-5">
              <h4 className="font-bold text-indigo-700 mb-3">Beta 分布</h4>
              <div className="text-sm text-indigo-600">
                <strong>K = 2</strong> 的特例<br/>
                x₁ + x₂ = 1<br/>
                Beta(α,β) = Dir(α,β)
              </div>
            </div>
            <div className="bg-fuchsia-50 rounded-xl p-5">
              <h4 className="font-bold text-fuchsia-700 mb-3">Dirichlet 分布</h4>
              <div className="text-sm text-fuchsia-600">
                <strong>K ≥ 2</strong> 的一般情况<br/>
                x₁ + x₂ + ... + x<sub>K</sub> = 1<br/>
                多元 Beta 分布
              </div>
            </div>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              Dirichlet 分布的应用
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-fuchsia-300 font-medium mb-2">LDA 主题模型</div>
                <div className="text-sm text-slate-300">
                  文档-主题分布的先验
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-300 font-medium mb-2">贝叶斯推断</div>
                <div className="text-sm text-slate-300">
                  多项分布的共轭先验
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-300 font-medium mb-2">混合模型</div>
                <div className="text-sm text-slate-300">
                  混合权重的先验分布
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-fuchsia-50 to-purple-50 border-l-4 border-fuchsia-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-fuchsia-800 mb-2">为什么 Dirichlet 如此重要？</h4>
                <p className="text-fuchsia-900/80 text-sm">
                  Dirichlet 分布是<strong>多项分布</strong>的<strong>共轭先验</strong>。
                  这意味着：如果先验是 Dirichlet，观测是多项分布，后验仍然是 Dirichlet！
                  这个优雅的性质使得贝叶斯推断在处理<strong>分类数据</strong>和<strong>概率向量</strong>时变得简洁高效。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本章小结
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <h4 className="font-semibold text-cyan-700 mb-3">7.1 均匀分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                  等概率密度
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                  ECDF
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-700 mb-3">7.2 高斯分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  钟形曲线
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  68-95-99.7
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-violet-700 mb-3">7.3 逻辑分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
                  Sigmoid
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
                  厚尾
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-rose-700 mb-3">7.4 t-分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                  厚尾
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-amber-700 mb-3">7.5 对数正态</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  右偏
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-teal-700 mb-3">7.6 指数分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                  无记忆性
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-red-700 mb-3">7.7 卡方分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                  平方和
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-purple-700 mb-3">7.8 F-分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                  比值
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-indigo-700 mb-3">7.9 Beta分布</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  贝叶斯
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-fuchsia-700 mb-3">7.10 Dirichlet</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full"></span>
                  多元Beta
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch06" className="flex items-center gap-2 text-violet-600 hover:text-violet-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第6章 连续随机变量
          </Link>
          <Link href="/book5/ch08" className="flex items-center gap-2 text-violet-600 hover:text-violet-500 transition">
            第8章 协方差与相关系数
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
