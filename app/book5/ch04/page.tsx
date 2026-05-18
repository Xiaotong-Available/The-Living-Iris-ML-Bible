'use client';
import Link from 'next/link';
import RandomVariablePlay from '@/components/books/book5/viz/RandomVariablePlay';
import ExpectationPlay from '@/components/books/book5/viz/ExpectationPlay';
import CDFPlay from '@/components/books/book5/viz/CDFPlay';
import JointPMFPlay from '@/components/books/book5/viz/JointPMFPlay';
import CovCorrelationPlay from '@/components/books/book5/viz/CovCorrelationPlay';
import MarginalProbPlay from '@/components/books/book5/viz/MarginalProbPlay';
import ConditionalPMFPlay from '@/components/books/book5/viz/ConditionalPMFPlay';
import IndependencePMFPlay from '@/components/books/book5/viz/IndependencePMFPlay';
import IrisJointPMFPlay from '@/components/books/book5/viz/IrisJointPMFPlay';
import IrisConditionalPlay from '@/components/books/book5/viz/IrisConditionalPlay';

export default function Chapter04() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm">第4章</span>
            <span className="px-3 py-1 bg-indigo-500/50 rounded-full text-sm">离散型</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">离散随机变量</h1>
          <p className="text-xl text-indigo-100">Discrete Random Variables</p>
        </div>
      </header>

      {/* Quote */}
      <div className="bg-gradient-to-r from-indigo-50 to-violet-50 py-8 border-b border-indigo-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-lg italic text-slate-600 mb-2">
            "我，一个无数原子组成的宇宙，又是整个宇宙的一粒原子。"
          </p>
          <p className="text-sm text-slate-500">
            I, a universe of atoms, an atom in the universe.
          </p>
          <p className="text-sm text-indigo-600 mt-2">
            —— 理查德·费曼 (Richard P. Feynman) | 1918 ~ 1988
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Chapter intro */}
        <div className="bg-gradient-to-br from-indigo-100 to-violet-100 rounded-2xl p-6 mb-12">
          <h3 className="text-lg font-bold text-indigo-800 mb-3">📚 本章概览</h3>
          <p className="text-indigo-900/80 mb-4">
            取值为<strong>有限个</strong>或<strong>可数无穷个</strong>，对应<strong>概率质量函数 PMF</strong>
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="bg-white/60 rounded-lg p-3 text-center">
              <div className="text-2xl mb-1">📊</div>
              <div className="text-indigo-700 font-medium">PMF</div>
            </div>
            <div className="bg-white/60 rounded-lg p-3 text-center">
              <div className="text-2xl mb-1">📈</div>
              <div className="text-indigo-700 font-medium">CDF</div>
            </div>
            <div className="bg-white/60 rounded-lg p-3 text-center">
              <div className="text-2xl mb-1">🎯</div>
              <div className="text-indigo-700 font-medium">期望</div>
            </div>
            <div className="bg-white/60 rounded-lg p-3 text-center">
              <div className="text-2xl mb-1">📐</div>
              <div className="text-indigo-700 font-medium">方差</div>
            </div>
          </div>
        </div>

        {/* Section 4.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              4.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">随机：天地不仁，以万物为刍狗</h2>
              <p className="text-slate-500">随机试验与随机变量</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在一定条件下，出现的可能结果<strong className="text-slate-800">不止一个</strong>，
              事前无法确切知道哪一个结果一定会出现，
              但大量重复试验中结果具有<strong className="text-indigo-600">统计规律</strong>的现象称为<strong>随机现象</strong>。
            </p>
          </div>

          {/* 随机试验 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎲</span>
              随机试验 (Random Experiment)
            </h3>
            
            <p className="text-slate-300 mb-4 text-sm">
              随机试验是指在相同条件下对某个随机现象进行的大量重复观测，需要满足：
            </p>

            <div className="space-y-3">
              <div className="bg-slate-700/50 rounded-lg p-3 flex items-start gap-3">
                <span className="text-indigo-400 font-bold">①</span>
                <div>
                  <div className="text-indigo-300 font-medium">可重复</div>
                  <div className="text-slate-400 text-sm">在相同条件下试验可以重复进行</div>
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-3 flex items-start gap-3">
                <span className="text-indigo-400 font-bold">②</span>
                <div>
                  <div className="text-indigo-300 font-medium">样本空间明确</div>
                  <div className="text-slate-400 text-sm">能事先明确试验的所有可能结果</div>
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-3 flex items-start gap-3">
                <span className="text-indigo-400 font-bold">③</span>
                <div>
                  <div className="text-indigo-300 font-medium">单次结果不确定</div>
                  <div className="text-slate-400 text-sm">进行一次试验之前不能确定哪一个结果会出现</div>
                </div>
              </div>
            </div>
          </div>

          {/* 两种随机变量 */}
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="bg-gradient-to-br from-indigo-100 to-blue-100 rounded-xl p-5 border-2 border-indigo-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🔢</span>
                <h4 className="font-bold text-indigo-800">离散随机变量</h4>
              </div>
              <p className="text-indigo-900/80 text-sm mb-3">
                所有取值能够<strong>一一列举</strong>，可以是有限个或可数无穷个
              </p>
              <div className="bg-white/60 rounded-lg p-3 text-sm">
                <div className="font-medium text-indigo-700 mb-1">例子</div>
                <ul className="text-indigo-600 text-xs space-y-1">
                  <li>• 抛硬币：{'{0, 1}'}</li>
                  <li>• 掷骰子：{'{1, 2, 3, 4, 5, 6}'}</li>
                  <li>• 鸢尾花标签：{'{C₁, C₂, C₃}'}</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl p-5 border-2 border-violet-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">〰️</span>
                <h4 className="font-bold text-violet-800">连续随机变量</h4>
              </div>
              <p className="text-violet-900/80 text-sm mb-3">
                取值对应<strong>全部实数</strong>或数轴上某一区间
              </p>
              <div className="bg-white/60 rounded-lg p-3 text-sm">
                <div className="font-medium text-violet-700 mb-1">例子</div>
                <ul className="text-violet-600 text-xs space-y-1">
                  <li>• 温度、身高、体重</li>
                  <li>• 花萼长度、花瓣宽度</li>
                  <li>• 时间、距离</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 符号约定 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">✏️</span>
              符号约定
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-mono text-lg text-indigo-600 mb-2">X, Y, Z, X₁, X₂...</div>
                <div className="text-sm text-slate-600">
                  <strong>大写斜体</strong>：随机变量
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-mono text-lg text-violet-600 mb-2">x, y, z, x₁, x₂...</div>
                <div className="text-sm text-slate-600">
                  <strong>小写字母</strong>：随机变量的取值
                </div>
              </div>
            </div>

            <div className="mt-4 bg-indigo-50 rounded-lg p-3 text-sm">
              <strong>Pr(X = x)</strong> 表示事件 {'{X = x}'} 的概率，x 是随机变量 X 的取值
            </div>
          </div>

          {/* PMF vs PDF */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 mb-10 border border-amber-200">
            <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              两种概率分布函数
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/70 rounded-lg p-4">
                <div className="text-center mb-3">
                  <span className="text-3xl">Σ</span>
                </div>
                <div className="font-bold text-indigo-700 text-center mb-2">PMF</div>
                <div className="text-sm text-slate-600 text-center">概率质量函数</div>
                <div className="text-xs text-slate-500 text-center mt-1">Probability Mass Function</div>
                <div className="mt-3 bg-indigo-50 rounded p-2 text-xs text-center">
                  离散随机变量<br />
                  <span className="font-mono">p<sub>X</sub>(x)</span>
                </div>
              </div>
              
              <div className="bg-white/70 rounded-lg p-4">
                <div className="text-center mb-3">
                  <span className="text-3xl">∫</span>
                </div>
                <div className="font-bold text-violet-700 text-center mb-2">PDF</div>
                <div className="text-sm text-slate-600 text-center">概率密度函数</div>
                <div className="text-xs text-slate-500 text-center mt-1">Probability Density Function</div>
                <div className="mt-3 bg-violet-50 rounded p-2 text-xs text-center">
                  连续随机变量<br />
                  <span className="font-mono">f<sub>X</sub>(x)</span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-amber-800 text-sm text-center">
              PMF 和 PDF 就是两种对样本空间概率为 1 "切片、切块"的不同方法
            </p>
          </div>

          {/* Interactive Component */}
          <RandomVariablePlay />

          {/* 归一律 */}
          <div className="mt-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-xl">✅</span>
              归一律
            </h3>
            
            <div className="bg-white rounded-lg p-4 mb-4 text-center">
              <div className="text-2xl font-mono text-green-700">
                Σ<sub>x</sub> p<sub>X</sub>(x) = 1
              </div>
            </div>

            <p className="text-green-900/80 text-sm">
              遍历所有 X 取值，将它们的概率值求和，结果为 1。这就是"穷举法"，也叫归一律。
            </p>
          </div>

          {/* 随机变量的函数 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              随机变量的函数
            </h3>
            
            <p className="text-slate-600 text-sm mb-4">
              对随机变量 X 进行函数变换，可以得到新的随机变量 Y：
            </p>

            <div className="bg-slate-50 rounded-lg p-4 font-mono text-center mb-4">
              Y = h(X)
            </div>

            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <div className="bg-indigo-50 rounded-lg p-3">
                <div className="font-medium text-indigo-700">线性变换</div>
                <div className="font-mono text-indigo-600 text-xs">Y = aX + b</div>
              </div>
              <div className="bg-violet-50 rounded-lg p-3">
                <div className="font-medium text-violet-700">两变量运算</div>
                <div className="font-mono text-violet-600 text-xs">Y = X₁ + X₂, X₁ × X₂...</div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-violet-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">随机变量的本质</h4>
                <p className="text-indigo-900/80 text-sm">
                  随机变量是<strong>样本空间到实数集合的函数</strong>。
                  它将试验结果映射为数值，方便我们用数学工具分析随机现象。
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

        {/* Section 4.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              4.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">期望值与方差</h2>
              <p className="text-slate-500">随机变量的数字特征</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">期望值</strong>是随机变量可能取值的<strong className="text-amber-600">加权平均</strong>，
              权重为概率。<strong className="text-slate-800">方差</strong>度量取值与期望的<strong className="text-amber-600">偏离程度</strong>。
            </p>
          </div>

          {/* 期望公式 */}
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 mb-10 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">⭐ 期望值 (Expectation)</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <div className="text-center">
                <div className="text-2xl font-mono text-amber-700 mb-2">
                  E(X) = Σ<sub>x</sub> x · p<sub>X</sub>(x)
                </div>
                <div className="text-sm text-slate-500">
                  = x<sup>(1)</sup>·p(x<sup>(1)</sup>) + x<sup>(2)</sup>·p(x<sup>(2)</sup>) + ... + x<sup>(n)</sup>·p(x<sup>(n)</sup>)
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-medium text-amber-700">x</div>
                <div className="text-slate-600 text-xs">随机变量的取值（标量）</div>
              </div>
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-medium text-amber-700">p<sub>X</sub>(x)</div>
                <div className="text-slate-600 text-xs">权重（概率质量函数）</div>
              </div>
            </div>
          </div>

          {/* 期望的性质 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📐</span>
              期望的重要性质
            </h3>
            
            <div className="space-y-3 font-mono text-sm">
              <div className="bg-amber-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">线性</span>
                <span className="text-amber-700">E(aX) = a·E(X)</span>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">可加性</span>
                <span className="text-amber-700">E(X+Y) = E(X) + E(Y)</span>
              </div>
              <div className="bg-orange-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">独立时</span>
                <span className="text-orange-700">E(XY) = E(X)·E(Y)</span>
              </div>
            </div>
          </div>

          {/* 方差公式 */}
          <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-6 mb-10 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 text-center">⭐ 方差 (Variance)</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <div className="text-center space-y-3">
                <div>
                  <div className="text-xs text-slate-500 mb-1">定义式</div>
                  <div className="text-xl font-mono text-orange-700">
                    Var(X) = E[(X - E(X))²]
                  </div>
                </div>
                <div className="text-slate-400">=</div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">简便算法</div>
                  <div className="text-xl font-mono text-orange-700">
                    Var(X) = E(X²) - [E(X)]²
                  </div>
                </div>
              </div>
            </div>

            <p className="text-orange-900/80 text-sm text-center">
              方差度量随机变量与期望值的<strong>偏离程度</strong>，标准差 σ = √Var(X)
            </p>
          </div>

          {/* 几何意义 */}
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📊</span>
                <h4 className="font-bold text-slate-700">E(X²)</h4>
              </div>
              <p className="text-slate-600 text-sm">
                样本以<strong>原点</strong>为基准的离散程度
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🎯</span>
                <h4 className="font-bold text-slate-700">-[E(X)]²</h4>
              </div>
              <p className="text-slate-600 text-sm">
                将基准从原点移到<strong>质心</strong>
              </p>
            </div>
          </div>

          {/* Interactive Component */}
          <ExpectationPlay />

          {/* 掷骰子例子 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎲</span>
              掷骰子：期望与方差计算
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-400 font-medium mb-2">期望值</div>
                <div className="font-mono text-sm text-slate-300 mb-2">
                  E(X) = (1+2+3+4+5+6) × 1/6
                </div>
                <div className="text-2xl font-bold text-amber-400">= 3.5</div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-orange-400 font-medium mb-2">方差</div>
                <div className="font-mono text-sm text-slate-300 mb-2">
                  Var(X) = Σ(x-3.5)²/6
                </div>
                <div className="text-2xl font-bold text-orange-400">≈ 2.917</div>
              </div>
            </div>
          </div>

          {/* 大数定律 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">大数定律预告</h4>
                <p className="text-amber-900/80 text-sm">
                  随着试验次数增加，样本均值<strong>收敛</strong>到期望值。
                  这就是<strong>大数定律</strong>的直观体现，后续章节将详细介绍。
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

        {/* Section 4.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              4.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">累积分布函数 CDF</h2>
              <p className="text-slate-500">累加：从 PMF 到 CDF</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">累积分布函数</strong> (CDF) 是 PMF 的<strong className="text-cyan-600">累加</strong>，
              表示随机变量<strong className="text-cyan-600">小于等于</strong>某个值的概率。
            </p>
          </div>

          {/* CDF 公式 */}
          <div className="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-6 mb-10 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">⭐ 累积分布函数 CDF</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <div className="text-center">
                <div className="text-2xl font-mono text-cyan-700 mb-2">
                  F<sub>X</sub>(x) = Pr(X ≤ x) = Σ<sub>t≤x</sub> p<sub>X</sub>(t)
                </div>
                <div className="text-sm text-slate-500">
                  累加从 X 最小值开始，截止于 X = x
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-medium text-cyan-700">F<sub>X</sub>(x)</div>
                <div className="text-slate-600 text-xs">累积分布函数值</div>
              </div>
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-medium text-cyan-700">Pr(X ≤ x)</div>
                <div className="text-slate-600 text-xs">X 小于等于 x 的概率</div>
              </div>
            </div>
          </div>

          {/* 区间概率 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              利用 CDF 计算区间概率
            </h3>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-4 font-mono text-center">
              <div className="text-lg text-blue-700">
                Pr(a ≤ X ≤ b) = F<sub>X</sub>(b) − F<sub>X</sub>(a−1)
              </div>
            </div>

            <div className="bg-amber-50 rounded-lg p-3 text-sm">
              <span className="text-amber-700 font-medium">⚠️ 注意：</span>
              <span className="text-amber-800">对于离散随机变量，区间端点的<strong>开闭</strong>影响结果！</span>
            </div>
          </div>

          {/* 区间开闭例子 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎲</span>
              区间开闭的影响（掷骰子）
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="text-cyan-300 text-xs mb-1">Pr(1 ≤ X ≤ 3)</div>
                <div className="text-xl font-mono font-bold text-white">3/6 = 1/2</div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="text-cyan-300 text-xs mb-1">Pr(1 &lt; X ≤ 3)</div>
                <div className="text-xl font-mono font-bold text-white">2/6 = 1/3</div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="text-cyan-300 text-xs mb-1">Pr(1 ≤ X &lt; 3)</div>
                <div className="text-xl font-mono font-bold text-white">2/6 = 1/3</div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="text-cyan-300 text-xs mb-1">Pr(1 &lt; X &lt; 3)</div>
                <div className="text-xl font-mono font-bold text-white">1/6</div>
              </div>
            </div>

            <p className="mt-4 text-slate-400 text-sm text-center">
              连续随机变量就没有端点开闭的麻烦了
            </p>
          </div>

          {/* Interactive Component */}
          <CDFPlay />

          {/* CDF 性质 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              CDF 的重要性质
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-cyan-50 rounded-lg p-3 flex items-center gap-3">
                <span className="text-cyan-600 font-bold">①</span>
                <span className="text-slate-700">单调递增（非严格）</span>
              </div>
              <div className="bg-cyan-50 rounded-lg p-3 flex items-center gap-3">
                <span className="text-cyan-600 font-bold">②</span>
                <span className="text-slate-700">F(-∞) = 0, F(+∞) = 1</span>
              </div>
              <div className="bg-cyan-50 rounded-lg p-3 flex items-center gap-3">
                <span className="text-cyan-600 font-bold">③</span>
                <span className="text-slate-700">离散型 CDF 是<strong>阶梯函数</strong>，每个取值处有跳跃</span>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-cyan-800 mb-2">PMF 与 CDF 的关系</h4>
                <p className="text-cyan-900/80 text-sm">
                  <strong>CDF 是 PMF 的累加</strong>，反过来 <strong>PMF 是 CDF 的差分</strong>。
                  p<sub>X</sub>(x) = F<sub>X</sub>(x) − F<sub>X</sub>(x−1)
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

        {/* Section 4.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              4.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">二元离散随机变量</h2>
              <p className="text-slate-500">联合 PMF 与边缘化</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              同一个试验中有两个离散随机变量 X 和 Y，它们的<strong className="text-purple-600">联合概率</strong>
              可以用<strong className="text-purple-600">联合 PMF</strong> p<sub>X,Y</sub>(x, y) 刻画。
            </p>
          </div>

          {/* 联合 PMF 公式 */}
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 mb-10 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">⭐ 联合概率质量函数</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <div className="text-center">
                <div className="text-2xl font-mono text-purple-700 mb-2">
                  p<sub>X,Y</sub>(x, y) = Pr(X = x, Y = y)
                </div>
                <div className="text-sm text-slate-500">
                  事件 {'{X = x, Y = y}'} 发生的联合概率
                </div>
              </div>
            </div>

            <div className="bg-white/70 rounded-lg p-3 text-center">
              <div className="text-sm text-purple-700">
                p<sub>X,Y</sub>(x, y) 是个<strong>二元函数</strong>，可以用热图或 3D 火柴梗图可视化
              </div>
            </div>
          </div>

          {/* 归一律 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">✅</span>
              二元归一律
            </h3>
            
            <div className="bg-purple-50 rounded-lg p-4 mb-4 font-mono text-center">
              <div className="text-lg text-purple-700">
                Σ<sub>x</sub> Σ<sub>y</sub> p<sub>X,Y</sub>(x, y) = 1
              </div>
            </div>

            <p className="text-slate-600 text-sm">
              热图中所有概率值求和结果为 1，与求和顺序无关。
            </p>
          </div>

          {/* 边缘化 */}
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="bg-gradient-to-br from-indigo-100 to-blue-100 rounded-xl p-5 border-2 border-indigo-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📊</span>
                <h4 className="font-bold text-indigo-800">边缘 PMF of X</h4>
              </div>
              
              <div className="bg-white rounded-lg p-4 mb-3">
                <div className="font-mono text-center text-indigo-700">
                  p<sub>X</sub>(x) = Σ<sub>y</sub> p<sub>X,Y</sub>(x, y)
                </div>
              </div>
              
              <p className="text-indigo-900/80 text-sm">
                对 Y 的所有取值求和，"折叠" Y 维度
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl p-5 border-2 border-pink-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📊</span>
                <h4 className="font-bold text-pink-800">边缘 PMF of Y</h4>
              </div>
              
              <div className="bg-white rounded-lg p-4 mb-3">
                <div className="font-mono text-center text-pink-700">
                  p<sub>Y</sub>(y) = Σ<sub>x</sub> p<sub>X,Y</sub>(x, y)
                </div>
              </div>
              
              <p className="text-pink-900/80 text-sm">
                对 X 的所有取值求和，"折叠" X 维度
              </p>
            </div>
          </div>

          {/* Interactive Component */}
          <JointPMFPlay />

          {/* 样本空间可视化 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              二元随机变量的样本空间
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-300 font-medium mb-2">样本空间 Ω</div>
                <p className="text-slate-300 text-sm">
                  二元随机变量 (X, Y) 的样本空间是一个<strong className="text-white">二维网格</strong>，
                  每个点 (x, y) 对应一个概率值。
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-300 font-medium mb-2">可视化方式</div>
                <ul className="text-slate-300 text-sm space-y-1">
                  <li>• <strong className="text-amber-300">热图</strong>：颜色深浅表示概率</li>
                  <li>• <strong className="text-amber-300">3D 火柴梗图</strong>：高度表示概率</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 边缘化的几何意义 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              边缘化的几何意义
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-slate-50 rounded-lg p-3">
                <strong className="text-indigo-600">行求和</strong>：
                对热图每一行求和，得到 p<sub>X</sub>(x)，显示在右侧
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <strong className="text-pink-600">列求和</strong>：
                对热图每一列求和，得到 p<sub>Y</sub>(y)，显示在下方
              </div>
              <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                <strong className="text-purple-700">全部求和</strong>：
                所有边缘概率求和 = 所有联合概率求和 = <strong>1</strong>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">联合→边缘，但边缘→联合？</h4>
                <p className="text-purple-900/80 text-sm">
                  从<strong>联合 PMF 可以求出边缘 PMF</strong>（通过边缘化），
                  但从边缘 PMF <strong>不能唯一确定</strong>联合 PMF（除非 X, Y 独立）。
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

        {/* Section 4.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              4.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">协方差、相关性系数</h2>
              <p className="text-slate-500">度量两个变量的线性关系</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">协方差</strong>度量两个随机变量<strong className="text-rose-600">共同变化</strong>的程度，
              <strong className="text-slate-800">相关系数</strong>是标准化的协方差，取值在 [-1, 1] 之间。
            </p>
          </div>

          {/* 协方差公式 */}
          <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl p-6 mb-10 border-2 border-rose-300">
            <h3 className="text-lg font-bold text-rose-800 mb-4 text-center">⭐ 协方差 (Covariance)</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <div className="text-center space-y-3">
                <div>
                  <div className="text-xs text-slate-500 mb-1">定义式</div>
                  <div className="text-xl font-mono text-rose-700">
                    cov(X, Y) = E[(X - E(X))(Y - E(Y))]
                  </div>
                </div>
                <div className="text-slate-400">=</div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">简便算法</div>
                  <div className="text-xl font-mono text-rose-700">
                    cov(X, Y) = E(XY) - E(X)E(Y)
                  </div>
                </div>
              </div>
            </div>

            <p className="text-rose-900/80 text-sm text-center">
              协方差度量 X 和 Y <strong>同向变化</strong>还是<strong>反向变化</strong>
            </p>
          </div>

          {/* 相关系数公式 */}
          <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl p-6 mb-10 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 text-center">⭐ 相关系数 (Correlation)</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <div className="text-center">
                <div className="text-2xl font-mono text-orange-700 mb-2">
                  ρ<sub>X,Y</sub> = cov(X, Y) / (σ<sub>X</sub> · σ<sub>Y</sub>)
                </div>
                <div className="text-sm text-slate-500">
                  取值范围：ρ ∈ [-1, 1]
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-sm text-center">
              <div className="bg-blue-100 rounded-lg p-2">
                <div className="font-bold text-blue-700">ρ = -1</div>
                <div className="text-blue-600 text-xs">完全负相关</div>
              </div>
              <div className="bg-slate-100 rounded-lg p-2">
                <div className="font-bold text-slate-700">ρ = 0</div>
                <div className="text-slate-600 text-xs">线性无关</div>
              </div>
              <div className="bg-rose-100 rounded-lg p-2">
                <div className="font-bold text-rose-700">ρ = +1</div>
                <div className="text-rose-600 text-xs">完全正相关</div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <CovCorrelationPlay />

          {/* 协方差性质 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📐</span>
              协方差的重要性质
            </h3>
            
            <div className="grid md:grid-cols-2 gap-3 text-sm font-mono">
              <div className="bg-slate-50 rounded-lg p-3">
                <span className="text-rose-600">cov(X, a) = 0</span>
                <span className="text-slate-400 text-xs ml-2">常数无协方差</span>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <span className="text-rose-600">cov(X, X) = var(X)</span>
                <span className="text-slate-400 text-xs ml-2">自协方差=方差</span>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <span className="text-rose-600">cov(X, Y) = cov(Y, X)</span>
                <span className="text-slate-400 text-xs ml-2">对称性</span>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <span className="text-rose-600">cov(aX, bY) = ab·cov(X, Y)</span>
                <span className="text-slate-400 text-xs ml-2">线性</span>
              </div>
            </div>
          </div>

          {/* 方差与协方差关系 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              方差与协方差的关系
            </h3>
            
            <div className="bg-slate-700/50 rounded-xl p-4 mb-4">
              <div className="font-mono text-center">
                <div className="text-amber-300 text-lg mb-2">
                  var(aX + bY) = a²var(X) + b²var(Y) + 2ab·cov(X,Y)
                </div>
                <div className="text-slate-400 text-sm">
                  这是一个<strong className="text-white">二次型</strong>！
                </div>
              </div>
            </div>

            <div className="text-slate-300 text-sm">
              当 X 和 Y <strong className="text-green-400">独立</strong>时，cov(X,Y) = 0，公式简化为：
              <div className="mt-2 font-mono text-green-300">
                var(X + Y) = var(X) + var(Y)
              </div>
            </div>
          </div>

          {/* 几何解释 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎯</span>
              协方差的几何意义
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-rose-50 rounded-lg p-4 border border-rose-200">
                <div className="font-medium text-rose-700 mb-2">第一、三象限点</div>
                <p className="text-rose-900/80">
                  (x - μ<sub>X</sub>) 和 (y - μ<sub>Y</sub>) <strong>同号</strong>，
                  乘积为<strong>正</strong>，贡献正协方差
                </p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="font-medium text-blue-700 mb-2">第二、四象限点</div>
                <p className="text-blue-900/80">
                  (x - μ<sub>X</sub>) 和 (y - μ<sub>Y</sub>) <strong>异号</strong>，
                  乘积为<strong>负</strong>，贡献负协方差
                </p>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-orange-50 border-l-4 border-rose-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-rose-800 mb-2">相关 ≠ 因果</h4>
                <p className="text-rose-900/80 text-sm">
                  <strong>相关性只描述线性关系</strong>，不能说明因果。
                  ρ = 0 也不代表完全无关，可能存在<strong>非线性关系</strong>。
                  本书第 10 章将深入讲解相关性。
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

        {/* Section 4.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              4.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">边缘概率：偏求和</h2>
              <p className="text-slate-500">相当于降维</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">边缘概率</strong>是某个事件发生的概率，而与其它事件无关。
              从联合分布计算边缘分布的过程叫做<strong className="text-teal-600">边缘化</strong>，
              本质是<strong className="text-teal-600">偏求和</strong>。
            </p>
          </div>

          {/* 边缘化公式 */}
          <div className="bg-gradient-to-br from-teal-100 to-emerald-100 rounded-2xl p-6 mb-10 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4 text-center">⭐ 边缘化公式</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">消去 Y，得到 X 的边缘分布</div>
                  <div className="text-xl font-mono text-indigo-700">
                    p<sub>X</sub>(x) = Σ<sub>y</sub> p<sub>X,Y</sub>(x, y)
                  </div>
                  <div className="text-sm text-indigo-600 mt-2">
                    固定 x，对所有 y 求和
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">消去 X，得到 Y 的边缘分布</div>
                  <div className="text-xl font-mono text-pink-700">
                    p<sub>Y</sub>(y) = Σ<sub>x</sub> p<sub>X,Y</sub>(x, y)
                  </div>
                  <div className="text-sm text-pink-600 mt-2">
                    固定 y，对所有 x 求和
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 矩阵视角 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              矩阵运算视角
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-indigo-50 rounded-lg p-4">
                <div className="font-medium text-indigo-700 mb-2">行求和 → p<sub>X</sub>(x)</div>
                <p className="text-indigo-900/80">
                  联合 PMF 矩阵沿 <strong>Y 方向</strong>（列方向）求和，
                  折叠得到<strong>行向量</strong>
                </p>
              </div>
              <div className="bg-pink-50 rounded-lg p-4">
                <div className="font-medium text-pink-700 mb-2">列求和 → p<sub>Y</sub>(y)</div>
                <p className="text-pink-900/80">
                  联合 PMF 矩阵沿 <strong>X 方向</strong>（行方向）求和，
                  折叠得到<strong>列向量</strong>
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="font-medium text-purple-700 mb-2">降维过程</div>
                <p className="text-purple-900/80">
                  <strong>二维</strong>矩阵 → <strong>一维</strong>向量 → <strong>零维</strong>标量 (= 1)
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <MarginalProbPlay />

          {/* 几何视角 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              几何视角：叠加火柴梗
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-indigo-300 font-medium mb-2">p<sub>X</sub>(x) 的几何意义</div>
                <p className="text-slate-300 text-sm">
                  把联合分布 3D 火柴梗图中，不同 y 对应的火柴梗<strong className="text-white">叠加</strong>，
                  得到 X 的边缘分布
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-pink-300 font-medium mb-2">p<sub>Y</sub>(y) 的几何意义</div>
                <p className="text-slate-300 text-sm">
                  把联合分布 3D 火柴梗图中，不同 x 对应的火柴梗<strong className="text-white">叠加</strong>，
                  得到 Y 的边缘分布
                </p>
              </div>
            </div>

            <div className="mt-4 bg-slate-600/50 rounded-lg p-3 text-center text-sm">
              <span className="text-amber-300">反向视角</span>：
              概率 1 沿 X、Y 两个方向"展开"，相当于<strong className="text-white">切片、切丝</strong>
            </div>
          </div>

          {/* 全概率定理联系 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔗</span>
              与全概率定理的联系
            </h3>
            
            <p className="text-slate-600 text-sm mb-4">
              边缘化本质上就是<strong>全概率定理</strong>的应用——对所有可能的条件<strong>穷举求和</strong>：
            </p>
            
            <div className="bg-teal-50 rounded-lg p-4 font-mono text-center text-teal-700">
              p<sub>X</sub>(x) = Σ<sub>y</sub> p(X=x, Y=y) = Σ<sub>y</sub> p(X=x|Y=y) · p(Y=y)
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-emerald-50 border-l-4 border-teal-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-teal-800 mb-2">边缘分布丢失了什么？</h4>
                <p className="text-teal-900/80 text-sm">
                  边缘化过程中，<strong>变量间的关联信息被"折叠"掉了</strong>。
                  从边缘分布 p<sub>X</sub>(x) 和 p<sub>Y</sub>(y) 无法还原联合分布 p<sub>X,Y</sub>(x,y)，
                  除非 X 和 Y <strong>独立</strong>。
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

        {/* Section 4.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              4.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">条件概率：引入贝叶斯定理</h2>
              <p className="text-slate-500">从联合概率到条件概率</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              利用<strong className="text-slate-800">贝叶斯定理</strong>，可以从联合概率计算条件概率。
              条件概率本质上是一个<strong className="text-violet-600">归一化</strong>过程。
            </p>
          </div>

          {/* 条件概率公式 */}
          <div className="bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-2xl p-6 mb-10 border-2 border-violet-300">
            <h3 className="text-lg font-bold text-violet-800 mb-4 text-center">⭐ 条件概率质量函数</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">给定 Y = y</div>
                  <div className="text-xl font-mono text-violet-700">
                    p<sub>X|Y</sub>(x|y) = p<sub>X,Y</sub>(x,y) / p<sub>Y</sub>(y)
                  </div>
                  <div className="text-sm text-violet-600 mt-2">
                    联合概率 ÷ 边缘概率
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">给定 X = x</div>
                  <div className="text-xl font-mono text-fuchsia-700">
                    p<sub>Y|X</sub>(y|x) = p<sub>X,Y</sub>(x,y) / p<sub>X</sub>(x)
                  </div>
                  <div className="text-sm text-fuchsia-600 mt-2">
                    联合概率 ÷ 边缘概率
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 归一化性质 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">✅</span>
              条件概率的归一化性质
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-violet-50 rounded-lg p-4">
                <div className="font-mono text-violet-700 mb-2">
                  Σ<sub>x</sub> p<sub>X|Y</sub>(x|y) = 1
                </div>
                <p className="text-violet-900/80 text-xs">
                  对于每个固定的 y，条件概率对 x 求和为 1
                </p>
              </div>
              <div className="bg-fuchsia-50 rounded-lg p-4">
                <div className="font-mono text-fuchsia-700 mb-2">
                  Σ<sub>y</sub> p<sub>Y|X</sub>(y|x) = 1
                </div>
                <p className="text-fuchsia-900/80 text-xs">
                  对于每个固定的 x，条件概率对 y 求和为 1
                </p>
              </div>
            </div>
            
            <div className="mt-4 bg-amber-50 rounded-lg p-3 text-sm">
              <span className="text-amber-700 font-medium">关键理解：</span>
              <span className="text-amber-800">条件 Y=y 成为<strong>新的样本空间</strong>，概率为 1</span>
            </div>
          </div>

          {/* Interactive Component */}
          <ConditionalPMFPlay />

          {/* 几何视角 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              几何视角：缩放过程
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-300 font-medium mb-2">联合 → 条件</div>
                <p className="text-slate-300 text-sm">
                  p<sub>X,Y</sub>(x, y) 到 p<sub>X|Y</sub>(x|y)：
                  以边缘概率 p<sub>Y</sub>(y) 作为<strong className="text-white">归一化系数</strong>，
                  将联合概率切片"缩放"为求和为 1 的分布
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-fuchsia-300 font-medium mb-2">条件 → 联合</div>
                <p className="text-slate-300 text-sm">
                  p<sub>X|Y</sub>(x|y) 到 p<sub>X,Y</sub>(x, y)：
                  以边缘概率 p<sub>Y</sub>(y) 作为<strong className="text-white">缩放系数</strong>，
                  反向恢复联合概率
                </p>
              </div>
            </div>
          </div>

          {/* 边缘概率的加权平均 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔗</span>
              边缘概率 = 条件概率的加权平均
            </h3>
            
            <div className="bg-violet-50 rounded-lg p-4 font-mono text-center text-violet-700 mb-4">
              p<sub>X</sub>(x) = Σ<sub>y</sub> p<sub>X|Y</sub>(x|y) · p<sub>Y</sub>(y)
            </div>

            <p className="text-slate-600 text-sm">
              这就是<strong>全概率公式</strong>！边缘概率是条件概率的加权平均，
              权重为条件变量的边缘分布。
            </p>
          </div>

          {/* 矩阵运算视角 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              矩阵运算视角
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-slate-50 rounded-lg p-3">
                <strong className="text-slate-700">联合概率</strong>：矩阵 p<sub>X,Y</sub>(x, y)
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <strong className="text-slate-700">边缘概率</strong>：行向量 p<sub>X</sub>(x) 或列向量 p<sub>Y</sub>(y)
              </div>
              <div className="bg-violet-50 rounded-lg p-3 border border-violet-200">
                <strong className="text-violet-700">条件概率</strong>：
                矩阵 ÷ 向量 = 矩阵（用到<strong>广播原则</strong>）
              </div>
              <div className="bg-amber-50 rounded-lg p-3">
                p<sub>X|Y</sub>(x|y) 的<strong>每一行</strong>求和为 1（每行是一个新样本空间）
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-violet-50 to-fuchsia-50 border-l-4 border-violet-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-violet-800 mb-2">条件概率是二元函数</h4>
                <p className="text-violet-900/80 text-sm">
                  虽然 Y=y 是"条件"，但这个条件可以变动。
                  所以 p<sub>X|Y</sub>(x|y) 本质上也是关于 (x, y) 的<strong>二元函数</strong>，
                  可以用矩阵表示。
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

        {/* Section 4.8 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              4.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">独立性：条件概率等于边缘概率</h2>
              <p className="text-slate-500">判断两个随机变量是否独立</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              如果 X 和 Y <strong className="text-green-600">独立</strong>，
              则条件概率<strong className="text-green-600">等于</strong>边缘概率，
              Y 的取值不影响 X 的分布。
            </p>
          </div>

          {/* 独立性定义 */}
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 mb-10 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">⭐ 独立性的等价定义</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">定义 1：条件概率 = 边缘概率</div>
                  <div className="text-xl font-mono text-green-700">
                    p<sub>X|Y</sub>(x|y) = p<sub>X</sub>(x)
                  </div>
                  <div className="text-sm text-green-600 mt-2">
                    给定 Y=y 后，X 的分布不变
                  </div>
                </div>
              </div>
              
              <div className="text-center text-slate-400">⟺ 等价于</div>
              
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">定义 2：联合概率 = 边缘概率乘积</div>
                  <div className="text-xl font-mono text-green-700">
                    p<sub>X,Y</sub>(x,y) = p<sub>X</sub>(x) · p<sub>Y</sub>(y)
                  </div>
                  <div className="text-sm text-green-600 mt-2">
                    联合分布是两个边缘分布的张量积
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 对称性 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              独立性的对称性
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-mono text-green-700 mb-2">
                  p<sub>X|Y</sub>(x|y) = p<sub>X</sub>(x)
                </div>
                <p className="text-green-900/80 text-xs">
                  Y 的取值不影响 X 的分布
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-mono text-green-700 mb-2">
                  p<sub>Y|X</sub>(y|x) = p<sub>Y</sub>(y)
                </div>
                <p className="text-green-900/80 text-xs">
                  X 的取值不影响 Y 的分布
                </p>
              </div>
            </div>
            
            <div className="mt-4 bg-amber-50 rounded-lg p-3 text-sm">
              <span className="text-amber-700 font-medium">对称性：</span>
              <span className="text-amber-800">X 和 Y 独立 ⟺ Y 和 X 独立</span>
            </div>
          </div>

          {/* Interactive Component */}
          <IndependencePMFPlay />

          {/* 几何视角 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              几何视角：张量积
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-green-300 font-medium mb-2">独立时的联合分布</div>
                <p className="text-slate-300 text-sm">
                  把 p<sub>X</sub>(x) 和 p<sub>Y</sub>(y) 看成两个向量，
                  联合分布 p<sub>X,Y</sub>(x,y) = p<sub>X</sub>(x) · p<sub>Y</sub>(y) 
                  相当于<strong className="text-white">张量积（外积）</strong>
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">热图特征</div>
                <p className="text-slate-300 text-sm">
                  独立时，热图的概率沿<strong className="text-white">行和列均匀分布</strong>；
                  不独立时，概率可能沿<strong className="text-white">对角线集中</strong>
                </p>
              </div>
            </div>
          </div>

          {/* 不独立的情况 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">❌</span>
              不独立的特征
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                <div className="font-medium text-red-700 mb-2">条件分布随条件变化</div>
                <p className="text-red-900/80">
                  当 Y 取不同值时，条件分布 p<sub>X|Y</sub>(x|y) 的<strong>形状会改变</strong>
                </p>
              </div>
              <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                <div className="font-medium text-red-700 mb-2">联合 ≠ 边缘乘积</div>
                <p className="text-red-900/80">
                  p<sub>X,Y</sub>(x,y) ≠ p<sub>X</sub>(x) · p<sub>Y</sub>(y)，
                  存在<strong>相关性</strong>
                </p>
              </div>
            </div>
          </div>

          {/* 协方差与独立性 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔗</span>
              独立性与协方差的关系
            </h3>
            
            <div className="bg-green-50 rounded-lg p-4 mb-4">
              <div className="font-mono text-green-700 text-center">
                X, Y 独立 ⟹ cov(X, Y) = 0
              </div>
            </div>

            <div className="bg-amber-50 rounded-lg p-3 text-sm">
              <span className="text-amber-700 font-medium">⚠️ 注意：</span>
              <span className="text-amber-800">
                反过来<strong>不一定成立</strong>！cov(X, Y) = 0 不能推出独立。
                协方差只能检测<strong>线性相关</strong>，无法检测非线性相关。
              </span>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">独立性的重要性</h4>
                <p className="text-green-900/80 text-sm">
                  独立性大大<strong>简化计算</strong>：联合分布 = 边缘分布乘积，
                  方差可加 var(X+Y) = var(X) + var(Y)。
                  很多统计方法都假设样本<strong>独立同分布 (i.i.d.)</strong>。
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

        {/* Section 4.9 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-lime-100 text-lime-700 rounded-xl font-bold text-lg">
              4.9
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">鸢尾花数据示例</h2>
              <p className="text-slate-500">不考虑分类标签</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              用<strong className="text-lime-600">鸢尾花数据集</strong>的花萼长度 (X₁) 和花萼宽度 (X₂) 为例，
              通过<strong className="text-lime-600">离散化</strong>将连续数据转为离散随机变量。
            </p>
          </div>

          {/* 离散化方法 */}
          <div className="bg-gradient-to-br from-lime-100 to-green-100 rounded-2xl p-6 mb-10 border-2 border-lime-300">
            <h3 className="text-lg font-bold text-lime-800 mb-4 text-center">📏 两把直尺</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">原始测量</div>
                  <div className="text-lg text-slate-700">
                    精度 0.1 cm
                  </div>
                  <div className="text-sm text-slate-500 mt-2">
                    例：5.3, 6.7, 4.9...
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">离散化后</div>
                  <div className="text-lg font-mono text-lime-700">
                    round(2×d)/2
                  </div>
                  <div className="text-sm text-lime-600 mt-2">
                    精度 0.5 cm（小数只有 0 或 5）
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-amber-50 rounded-lg p-3 text-sm text-center">
              <span className="text-amber-800">
                例：5.3 → round(2×5.3)/2 = round(10.6)/2 = 11/2 = <strong>5.5</strong>
              </span>
            </div>
          </div>

          {/* 样本空间 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎯</span>
              离散化后的样本空间
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-violet-50 rounded-lg p-4">
                <div className="font-medium text-violet-700 mb-2">
                  X₁ 花萼长度 (8 个取值)
                </div>
                <div className="font-mono text-violet-600 text-xs">
                  {'{4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0}'}
                </div>
              </div>
              <div className="bg-pink-50 rounded-lg p-4">
                <div className="font-medium text-pink-700 mb-2">
                  X₂ 花萼宽度 (6 个取值)
                </div>
                <div className="font-mono text-pink-600 text-xs">
                  {'{2.0, 2.5, 3.0, 3.5, 4.0, 4.5}'}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <IrisJointPMFPlay />

          {/* 频数到概率 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔢</span>
              频数 → 概率
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-lime-300 font-medium mb-2">计算公式</div>
                <div className="font-mono text-white text-center">
                  p(x₁, x₂) = 频数(x₁, x₂) / 样本总数
                </div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">例子</div>
                <p className="text-slate-300 text-sm">
                  p(6.0, 2.0) = 3/150 = 0.02
                  <br />
                  即花萼长度 6.0 且宽度 2.0 的概率为 2%
                </p>
              </div>
            </div>
          </div>

          {/* 边缘概率计算 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              边缘概率的计算
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="bg-violet-50 rounded-lg p-4">
                <div className="font-medium text-violet-700 mb-2">
                  p<sub>X₁</sub>(7.0) 的计算
                </div>
                <div className="font-mono text-violet-600 text-xs">
                  = Σ<sub>x₂</sub> p(7.0, x₂) = 0 + 0 + 0.073 + 0.007 + 0 + 0 = 0.08
                </div>
                <p className="text-violet-900/80 text-xs mt-2">
                  固定 X₁=7.0，对所有 X₂ 求和（偏求和）
                </p>
              </div>
              
              <div className="bg-pink-50 rounded-lg p-4">
                <div className="font-medium text-pink-700 mb-2">
                  p<sub>X₂</sub>(2.0) 的计算
                </div>
                <div className="font-mono text-pink-600 text-xs">
                  = Σ<sub>x₁</sub> p(x₁, 2.0) = 0 + 0.007 + 0 + 0.02 + ... = 0.027
                </div>
                <p className="text-pink-900/80 text-xs mt-2">
                  固定 X₂=2.0，对所有 X₁ 求和（偏求和）
                </p>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-lime-50 to-green-50 border-l-4 border-lime-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-lime-800 mb-2">离散与连续是相对的</h4>
                <p className="text-lime-900/80 text-sm">
                  鸢尾花原始数据本身也是"离散的"——仅保留一位小数。
                  在数据科学领域，<strong>电子数据的离散、连续与否是相对的</strong>，
                  取决于测量精度和建模需求。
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

        {/* Section 4.10 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              4.10
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">条件概率与独立性检验</h2>
              <p className="text-slate-500">期望、方差、张量积</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              继续用鸢尾花数据，计算<strong className="text-orange-600">期望值、方差</strong>，
              并通过<strong className="text-orange-600">条件概率</strong>检验独立性假设。
            </p>
          </div>

          {/* 期望值公式 */}
          <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl p-6 mb-10 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 text-center">⭐ 期望与方差计算</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">期望值</div>
                  <div className="text-lg font-mono text-orange-700">
                    E[X₁] = Σ x₁ · p<sub>X₁</sub>(x₁)
                  </div>
                  <div className="text-sm text-orange-600 mt-2">
                    = 4.5×0.073 + 5.0×0.23 + ... ≈ 5.83 cm
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-2">方差（简便公式）</div>
                  <div className="text-lg font-mono text-orange-700">
                    var(X₁) = E[X₁²] - E[X₁]²
                  </div>
                  <div className="text-sm text-orange-600 mt-2">
                    = 34.74 - 5.83² ≈ 0.67 cm²
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 独立性假设 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              独立性假设：张量积
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                <div className="font-medium text-orange-700 mb-2">假设独立时</div>
                <div className="font-mono text-orange-600 text-center">
                  p(x₁, x₂) = p<sub>X₁</sub>(x₁) · p<sub>X₂</sub>(x₂)
                </div>
                <p className="text-orange-900/80 text-xs mt-2">
                  联合概率 = 两个边缘概率的<strong>乘积</strong>（张量积/外积）
                </p>
              </div>
              
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-medium text-slate-700 mb-2">矩阵形式</div>
                <div className="font-mono text-slate-600 text-center text-xs">
                  [6×1 列向量] @ [1×8 行向量] = [6×8 矩阵]
                </div>
                <p className="text-slate-500 text-xs mt-2">
                  p<sub>X₂</sub> @ p<sub>X₁</sub><sup>T</sup> = 联合概率矩阵
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <IrisConditionalPlay />

          {/* 条件概率详解 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              条件概率的计算
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-300 font-medium mb-2">给定 X₁ = 5.0</div>
                <p className="text-slate-300 text-sm">
                  浅色区域成为<strong className="text-white">新的样本空间</strong>，
                  条件概率 p(X₂|X₁=5.0) 在该区域内求和为 1
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">贝叶斯公式</div>
                <div className="font-mono text-white text-center">
                  p(X₂|X₁) = p(X₁, X₂) / p(X₁)
                </div>
                <p className="text-slate-300 text-sm mt-2">
                  联合概率除以边缘概率 = 归一化过程
                </p>
              </div>
            </div>
          </div>

          {/* 条件概率矩阵 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📋</span>
              条件概率是二元函数
            </h3>
            
            <div className="space-y-3 text-sm">
              <p className="text-slate-600">
                p<sub>X₂|X₁</sub>(x₂|x₁) 本质上是个<strong>二元函数</strong>，可以用矩阵表示。
              </p>
              
              <div className="bg-violet-50 rounded-lg p-4 border border-violet-200">
                <div className="font-medium text-violet-700 mb-2">每列求和 = 1</div>
                <div className="font-mono text-violet-600 text-center">
                  Σ<sub>x₂</sub> p(x₂|x₁) = 1 （对每个 x₁）
                </div>
                <p className="text-violet-900/80 text-xs mt-2">
                  每列代表一个不同的<strong>条件样本空间</strong>
                </p>
              </div>
            </div>
          </div>

          {/* 独立性检验结果 */}
          <div className="mt-10 bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-bold text-red-800 mb-2">独立假设的问题</h4>
                <p className="text-red-900/80 text-sm">
                  比较真实联合分布与独立假设的分布，发现<strong>偏差较大</strong>。
                  说明花萼长度 X₁ 和花萼宽度 X₂ <strong>不独立</strong>——
                  假设独立然后计算联合概率的方法需要谨慎使用。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-br from-indigo-50 via-violet-50 to-purple-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本章小结
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <h4 className="font-semibold text-indigo-700 mb-3">4.1 随机变量</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  离散/连续
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  PMF/PDF
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-amber-700 mb-3">4.2 期望与方差</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  E(X)/Var(X)
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cyan-700 mb-3">4.3 累积分布CDF</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                  PMF累加
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-purple-700 mb-3">4.4 二元随机变量</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                  联合/边缘PMF
                </li>
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-4 mt-4">
            <div>
              <h4 className="font-semibold text-rose-700 mb-3">4.5 协方差相关性</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                  cov/ρ
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-teal-700 mb-3">4.6 边缘概率</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                  偏求和/降维
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-violet-700 mb-3">4.7 条件概率</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
                  贝叶斯/归一化
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-700 mb-3">4.8 独立性</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  条件=边缘
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lime-700 mb-3">4.9 鸢尾花示例</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-lime-500 rounded-full"></span>
                  离散化/频数
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-orange-700 mb-3">4.10 条件与独立</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                  E/var/张量积
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch03" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第3章 古典概率模型
          </Link>
          <Link href="/book5/ch05" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-500 transition">
            第5章 离散分布
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
