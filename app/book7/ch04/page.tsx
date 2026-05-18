'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const LinearRegressionLimitations = dynamic(() => import('@/components/book7/LinearRegressionLimitations'), { ssr: false });
const LogLinearTransformDemo = dynamic(() => import('@/components/book7/LogLinearTransformDemo'), { ssr: false });
const NonlinearRegressionOverview = dynamic(() => import('@/components/book7/NonlinearRegressionOverview'), { ssr: false });
const PolynomialRegressionEnhanced = dynamic(() => import('@/components/book7/PolynomialRegressionEnhanced'), { ssr: false });
const LogisticFunctionExplorer = dynamic(() => import('@/components/book7/LogisticFunctionExplorer'), { ssr: false });
const LogisticRegressionClassification = dynamic(() => import('@/components/book7/LogisticRegressionClassification'), { ssr: false });

export default function Chapter04() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 04: 非线性回归</h1>
          <p className="text-xl text-blue-100">Nonlinear Regression</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-6 border-2 border-slate-200">
          <p className="text-slate-600 text-sm mb-2">📖 本章概要</p>
          <p className="text-lg text-slate-800">
            线性回归虽然简单，但并非万能。本章介绍如何采用<strong>非线性回归方法</strong>来解决线性回归不能解决的问题，
            包括对数变换、多项式回归和逻辑回归。
          </p>
        </div>

        {/* 4.1 线性回归 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-slate-100 text-slate-700 rounded-xl font-bold text-lg">
              4.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">线性回归</h2>
              <p className="text-slate-500">回顾与局限性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              本书前文介绍过线性回归，白话说，<strong>线性回归使用直线、平面或超平面来预测</strong>。
              多元线性回归的数学表达式为：y = b₀ + b₁x₁ + b₂x₂ + ... + b<sub>D</sub>x<sub>D</sub> + ε。
              可以发现x₁, x₂, ..., x<sub>D</sub>这几个变量的次数都是一次，这也就是"线性"一词的来由。
            </p>
          </div>

          <LinearRegressionLimitations />

          <div className="mt-6 bg-amber-50 rounded-lg p-4 border-l-4 border-amber-500">
            <p className="text-sm text-amber-900">
              <strong>💡 关键洞察：</strong>特征可以进行线性组合得到一系列新特征z<sub>k</sub> = φ<sub>k</sub>(x₁, x₂, ..., x<sub>D</sub>)，
              然后用最小二乘求解回归系数。本书后续介绍的基于主成分分析的回归方法采用的就是这一思路。
            </p>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 4.2 线性对数模型 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              4.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">线性对数模型</h2>
              <p className="text-slate-500">通过对数变换将非线性转为线性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              一些回归问题可以对输入或输出进行<strong>对数变换</strong>，之后构造线性模型。
              常见的变换包括：对数-线性（ln y = b₀ + b₁x）、线性-对数（y = b₀ + b₁ln x）、
              双对数（ln y = b₀ + b₁ln x）。
            </p>
          </div>

          <LogLinearTransformDemo />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 4.3 非线性回归概述 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              4.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">非线性回归</h2>
              <p className="text-slate-500">建立自变量与因变量的非线性关系模型</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              非线性回归是一种回归分析方法，建立自变量与因变量之间的<strong>非线性关系模型</strong>，
              用于预测连续变量的值。非线性回归需要应对线性回归无法解决的复杂问题。
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              有些情况下，简单的将数据做对数处理是不够的，需要对数据做进一步处理。
              模型形式为：y = f(x) + ε，其中<strong>f(x)可以是任意函数</strong>，
              比如多项式函数、逻辑函数、甚至是分段函数。
            </p>
          </div>

          <NonlinearRegressionOverview />

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <h5 className="font-semibold text-purple-900 mb-2">🎯 参数回归</h5>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>多项式回归</strong>：通过高次项拟合曲线</div>
                <div>• <strong>逻辑回归</strong>：S型曲线，用于分类</div>
                <div>• <strong>分段函数</strong>：不同区间不同模型</div>
                <div>• 假设函数形式，估计参数</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-4 border-2 border-cyan-300">
              <h5 className="font-semibold text-cyan-900 mb-2">🔍 非参数回归</h5>
              <div className="text-sm text-cyan-800 space-y-1">
                <div>• <strong>k-NN回归</strong>：最近邻平均值</div>
                <div>• <strong>核回归</strong>：加权平均</div>
                <div>• <strong>样条回归</strong>：分段多项式</div>
                <div>• 不假设函数形式，让数据说话</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 4.4 多项式回归 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              4.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多项式回归</h2>
              <p className="text-slate-500">用高次多项式拟合非线性数据</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              多项式回归的形式为 ŷ = b₀ + b₁x + b₂x² + ... + b<sub>m</sub>x<sup>m</sup>，
              其中m为多项式最高次数。通过增加高次项可以拟合复杂的非线性关系，
              但<strong>次数过高容易导致过拟合</strong>。
            </p>
          </div>

          <PolynomialRegressionEnhanced />

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border-2 border-green-200">
              <h5 className="font-semibold text-green-900 mb-2">公式 (11)</h5>
              <div className="font-mono text-sm bg-green-50 p-3 rounded">
                ŷ = b₀ + b₁x + b₂x² + ... + b<sub>m</sub>x<sup>m</sup>
              </div>
              <div className="text-xs text-green-700 mt-2">m为多项式函数最高次项系数</div>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-green-200">
              <h5 className="font-semibold text-green-900 mb-2">关键要点</h5>
              <ul className="text-sm text-green-800 space-y-1 list-disc list-inside">
                <li>可以拟合复杂曲线</li>
                <li>次数过高易过拟合</li>
                <li>需要在复杂度和泛化能力间平衡</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 4.5 逻辑回归 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              4.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">逻辑回归</h2>
              <p className="text-slate-500">S型曲线与二分类</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              逻辑回归使用<strong>逻辑函数（Sigmoid函数）</strong>：
              f(x) = 1 / (1 + exp(-(b₀ + b₁x)))。
              函数呈S形，取值范围[0, 1]，常用于<strong>二分类问题</strong>，
              输出可解释为"属于某类别的概率"。
            </p>
          </div>

          <LogisticFunctionExplorer />

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
              <h5 className="font-semibold text-purple-900 mb-2">公式 (14)</h5>
              <div className="font-mono text-sm bg-purple-50 p-3 rounded">
                f(x) = 1 / (1 + exp(-(b₀ + b₁x)))
              </div>
              <div className="text-xs text-purple-700 mt-2">一元逻辑函数</div>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
              <h5 className="font-semibold text-purple-900 mb-2">应用场景</h5>
              <ul className="text-sm text-purple-800 space-y-1 list-disc list-inside">
                <li>二分类问题（y = 0 或 1）</li>
                <li>概率预测</li>
                <li>决策边界为 f(x) = 0.5</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 4.6 逻辑函数完成分类问题 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              4.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">逻辑函数完成分类问题</h2>
              <p className="text-slate-500">从回归到分类：鸢尾花数据集</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              逻辑回归虽然名为"回归"，但<strong>常被用作分类模型</strong>，用于二分类或多分类。
              本节使用sklearn.linear_model.LogisticRegression()逻辑回归模型，
              根据鸢尾花花萼长度等特征数据进行分类。
            </p>
          </div>

          <LogisticRegressionClassification />

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <h5 className="font-semibold text-blue-900 mb-2">📊 单特征分类</h5>
              <div className="text-sm text-blue-800 space-y-1">
                <div>• 花萼长度 → 3类鸢尾花</div>
                <div>• 概率密度估计</div>
                <div>• S型概率曲线</div>
                <div>• 阶梯状预测结果</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-4 border-2 border-teal-300">
              <h5 className="font-semibold text-teal-900 mb-2">🗺️ 双特征分类</h5>
              <div className="text-sm text-teal-800 space-y-1">
                <div>• 花萼长度+宽度 → 3类</div>
                <div>• 散点图+边际分布</div>
                <div>• 概率预测曲面（等高线）</div>
                <div>• 决策边界可视化</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg p-4 border-2 border-rose-300">
              <h5 className="font-semibold text-rose-900 mb-2">🎯 决策边界</h5>
              <div className="text-sm text-rose-800 space-y-1">
                <div>• 分类决策的几何表示</div>
                <div>• 不同类别概率相等处</div>
                <div>• 线性或非线性边界</div>
                <div>• 多分类形成复杂区域</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 章节总结 */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-200 mb-12">
          <h3 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">📋</span>
            <span>非线性回归方法总结</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="font-semibold text-indigo-900 mb-2">对数变换</div>
                <div className="text-sm text-indigo-800">
                  将指数/对数/幂律关系转化为线性关系
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="font-semibold text-indigo-900 mb-2">多项式回归</div>
                <div className="text-sm text-indigo-800">
                  用高次项拟合复杂曲线，注意过拟合风险
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="font-semibold text-indigo-900 mb-2">逻辑回归</div>
                <div className="text-sm text-indigo-800">
                  S型曲线，适用于二分类和概率预测
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="font-semibold text-indigo-900 mb-2">模型选择</div>
                <div className="text-sm text-indigo-800">
                  根据数据特征选择合适的非线性模型
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch03" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch05" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
