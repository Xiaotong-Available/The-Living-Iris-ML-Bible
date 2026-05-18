'use client';
import Link from 'next/link';
import FrequentistVsBayesianPlay from '@/components/books/book5/viz/FrequentistVsBayesianPlay';
import CentralLimitTheoremPlay from '@/components/books/book5/viz/CentralLimitTheoremPlay';
import ContinuousCLTPlay from '@/components/books/book5/viz/ContinuousCLTPlay';
import ChickenRabbitMLEPlay from '@/components/books/book5/viz/ChickenRabbitMLEPlay';
import GaussianMLEPlay from '@/components/books/book5/viz/GaussianMLEPlay';
import ConfidenceIntervalPlay from '@/components/books/book5/viz/ConfidenceIntervalPlay';
import TDistributionCIPlay from '@/components/books/book5/viz/TDistributionCIPlay';

export default function Chapter16() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第16章 频率派统计推断
          </h1>
          <p className="text-xl text-blue-100 mb-2">Frequentist Inference</p>
          <p className="text-lg text-blue-200">
            参数固定，但不可知，将概率解释为反复抽样的极限频率
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Quote */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-400 rounded-r-xl p-6 mb-12">
          <div className="flex items-start gap-3">
            <span className="text-3xl">💭</span>
            <div>
              <p className="text-slate-700 mb-2">
                审视数学，你会发现，它不仅是颠扑不破的真理，而且是至高无上的美丽——那种冷峻而朴素的美，不需要唤起人们任何的怜惜，没有绘画和音乐的浮华装饰，纯粹，只有伟大艺术才能展现出来的严格完美。
              </p>
              <p className="text-slate-600 text-sm italic mb-3">
                Mathematics, rightly viewed, possesses not only truth, but supreme beauty — a beauty cold and austere, like that of sculpture, without appeal to any part of our weaker nature, without the gorgeous trappings of painting or music, yet sublimely pure, and capable of a stern perfection such as only the greatest art can show.
              </p>
              <p className="text-slate-500 text-sm">
                —— <strong>伯特兰·罗素</strong> (Bertrand Russell)<br/>
                英国哲学家、数学家 | 1872 ~ 1970
              </p>
            </div>
          </div>
        </div>

        {/* Python Toolbox */}
        <div className="bg-slate-800 rounded-xl p-6 mb-12">
          <h3 className="text-white text-lg font-bold mb-4">🐍 Python工具箱</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">scipy.stats.binom_test()</code>
              <p className="text-slate-300 text-xs mt-1">计算二项分布的p值</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">scipy.stats.norm.interval()</code>
              <p className="text-slate-300 text-xs mt-1">产生区间估计结果</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">seaborn.heatmap()</code>
              <p className="text-slate-300 text-xs mt-1">产生热图</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">seaborn.lineplot()</code>
              <p className="text-slate-300 text-xs mt-1">绘制线型图</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">scipy.stats.ttest_ind()</code>
              <p className="text-slate-300 text-xs mt-1">两个独立样本平均值的t-检验</p>
            </div>
          </div>
        </div>

        {/* Chapter Overview */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 mb-12">
          <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📋 本章内容概览</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-blue-700 mb-2">统计推断基础</div>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• 两大学派对比</li>
                <li>• 大数定理</li>
                <li>• 中心极限定理</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-purple-700 mb-2">估计方法</div>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• 点估计</li>
                <li>• 最大似然估计MLE</li>
                <li>• 区间估计</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-indigo-700 mb-2">实际应用</div>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• 鸢尾花数据</li>
                <li>• 置信区间</li>
                <li>• 假设检验</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 16.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              16.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">统计推断：两大学派</h2>
              <p className="text-slate-500">Frequentist vs Bayesian Inference</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              统计有<strong className="text-blue-600">两大分支</strong>：<strong>统计描述</strong>、<strong>统计推断</strong>。<br/>
              统计推断有<strong className="text-purple-600">两大学派</strong>：<strong>频率学派</strong>、<strong>贝叶斯学派</strong>。
            </p>
          </div>

          {/* Statistical Branches */}
          <div className="mb-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">统计学的两大分支</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">📊 统计描述</div>
                <div className="text-sm text-cyan-600">
                  <p>用图形和汇总统计量<strong>描述样本数据</strong></p>
                  <div className="bg-cyan-50 rounded p-3 mt-3">
                    <div className="text-xs">
                      • 本书第2章专门介绍<br/>
                      • 图形展示<br/>
                      • 汇总统计量<br/>
                      • 数据可视化
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">🔬 统计推断</div>
                <div className="text-sm text-blue-600">
                  <p><strong>通过样本推断总体</strong></p>
                  <div className="bg-blue-50 rounded p-3 mt-3">
                    <div className="text-xs">
                      • 数学工具来自概率论<br/>
                      • "概率"、"高斯"、"随机"板块提供工具<br/>
                      • 数据科学、机器学习广泛应用<br/>
                      • 本章和下一板块的主题
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <FrequentistVsBayesianPlay />

          {/* Figure 1 - Statistical Map */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6 border-2 border-slate-300">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📍 图1. 本书统计学版图</h3>
            
            <div className="bg-white rounded-xl p-6">
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-300">
                    <div className="font-bold text-blue-800 mb-2">频率学派推断</div>
                    <div className="text-xs text-blue-700 space-y-1">
                      <div className="bg-white rounded p-2">
                        <strong>点估计 (Point estimation)</strong><br/>
                        最大似然估计MLE
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>区间估计 (Interval estimation)</strong><br/>
                        置信区间CI
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-300">
                    <div className="font-bold text-purple-800 mb-2">贝叶斯学派推断</div>
                    <div className="text-xs text-purple-700 space-y-1">
                      <div className="bg-white rounded p-2">
                        <strong>Bayesian inference</strong><br/>
                        先验 → 后验
                      </div>
                      <div className="bg-white rounded p-2">
                        下一板块五章专门讲解
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Frequentist School Details */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🔵</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">频率学派 (Frequentist Inference)</h4>
                <div className="text-blue-900/80 text-sm space-y-2">
                  <p>
                    <strong>核心观点：</strong><br/>
                    频率学派认为<strong>真实参数确定，但一般不可知</strong>。真实参数就好比<strong>上帝视角</strong>能够看到一切随机现象表象下的本质。
                  </p>
                  <div className="bg-blue-100 rounded p-3">
                    而我们观察到的样本数据都是在这个参数下产生的。真实参数对于我们不可知，频率派强调通过样本数据计算得到的<strong>频数、概率、概率密度</strong>等而得出有关总体的推断结论。
                  </div>
                  <p>
                    频率学派认为事件的概率是<strong>大量重复独立试验中频率的极限值</strong>。事件的<strong>可重复性</strong>、<strong>减小抽样误差</strong>对于频率派试验很重要。
                  </p>
                  <div className="bg-cyan-100 rounded p-3">
                    <strong>结论类型：</strong><br/>
                    1) 显著性检验的<strong>"真或假"</strong>结论<br/>
                    2) 置信区间是否<strong>覆盖真实参数</strong>的结论
                  </div>
                  <p className="text-xs">
                    <strong>数学工具：</strong>区间估计、最大似然估计MLE、假设检验<br/>
                    本章<strong>必须掌握</strong>的是最大似然估计MLE。<br/>
                    <span className="text-amber-700">注意：本书不会介绍假设检验。《数据有道》中讲解线性回归时会涉及到常见假设检验。</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bayesian School Details */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🟣</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">贝叶斯学派 (Bayesian Inference)</h4>
                <div className="text-purple-900/80 text-sm space-y-2">
                  <p>
                    <strong>核心观点：</strong><br/>
                    贝叶斯学派则认为<strong>参数本身也是不确定的，参数本身也是随机变量</strong>，因此也服从某种概率分布。
                  </p>
                  <div className="bg-purple-100 rounded p-3">
                    也就是说，<strong>所有参数都可能</strong>是产生样本数据的参数，只不过不同的参数对应的概率有大有小。
                  </div>
                  <p>
                    不同于频率派仅仅使用样本数据，贝叶斯学派<strong>结合过去的经验知识和样本数据</strong>。
                  </p>
                  <div className="bg-pink-100 rounded p-3">
                    <strong>核心概念：</strong><br/>
                    • 先验分布 (prior distribution)<br/>
                    • 后验分布 (posterior distribution)<br/>
                    • 最大后验概率估计 (MAP)
                  </div>
                  <p className="text-xs">
                    <strong>对比：</strong><br/>
                    • 频率派：只考虑<strong>证据</strong>，不考虑先验<br/>
                    • 贝叶斯：整合<strong>先验知识+证据</strong><br/>
                    • 频率派：概率是可重复事件的频率<br/>
                    • 贝叶斯：概率是主观判断或信念
                  </p>
                  <div className="bg-purple-50 rounded p-2 text-xs mt-2">
                    <strong>计算方法：</strong>很多情况下贝叶斯推断没有后验分布的解析解，因此经常利用<strong>蒙特卡罗模拟</strong>获取满足特定后验分布的随机数。本书中会看到<strong>Metropolis-Hastings抽样算法</strong>的应用。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Convergence */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
            <div className="text-center">
              <div className="text-2xl mb-2">🤝</div>
              <h4 className="font-bold text-green-800 mb-3">殊途同归</h4>
              <div className="text-sm text-green-700">
                <p className="mb-2">
                  有意思的是，当<strong>样本数据量趋近无穷</strong>时，<br/>
                  频率学派和贝叶斯学派结果<strong>趋于一致</strong>，可谓殊途同归。
                </p>
                <div className="font-mono text-xs bg-green-100 rounded p-3">
                  lim<sub>n→∞</sub> (频率派结果) = lim<sub>n→∞</sub> (贝叶斯结果)
                </div>
              </div>
            </div>
          </div>

          {/* Machine Learning Perspective */}
          <div className="mt-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">🤖 机器学习视角</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">贝叶斯统计的优势</div>
                <div className="text-sm text-amber-600">
                  <p className="mb-2">
                    贝叶斯统计能够<strong>整合主观、客观不同来源的信息</strong>，并作出合理判断，这是频率派推断做不到的。
                  </p>
                  <div className="bg-amber-50 rounded p-3">
                    <strong>机器学习算法中，贝叶斯统计的应用越来越广泛。</strong>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-orange-700 mb-3">频率派的局限性</div>
                <div className="text-sm text-orange-600">
                  <p>
                    本书前文提到，机器学习算法中<strong>频率学派的方法有其局限性</strong>。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Book's Approach */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📚</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">本书编排</h4>
                <div className="text-indigo-900/80 text-sm space-y-2">
                  <p>
                    和常见的概率统计教材不同，本书<strong>"厚"贝叶斯学派，"薄"频率学派</strong>。
                  </p>
                  <div className="bg-indigo-100 rounded p-3">
                    • <strong>本章和下一章</strong>：简要介绍频率学派统计推断的常用工具<br/>
                    • <strong>下一个板块</strong>：用<strong>五章内容</strong>专门介绍贝叶斯学派统计推断
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Regression Analysis Note */}
          <div className="mt-10 bg-slate-100 rounded-xl p-5 border-2 border-slate-300">
            <h4 className="font-bold text-slate-700 mb-3">📈 关于回归分析</h4>
            <div className="text-sm text-slate-600 space-y-2">
              <p>
                回归分析(regression analysis)经常被划分到频率学派的工具箱中。<br/>
                作者则认为解释回归分析的视角很多：
              </p>
              <div className="bg-white rounded p-3 font-mono text-xs">
                • 最小二乘优化视角<br/>
                • 投影视角<br/>
                • 矩阵分解<br/>
                • 条件概率<br/>
                • 最大似然估计MLE<br/>
                • 最大后验估计MAP
              </div>
              <p className="text-xs">
                因此，<strong>本书不把回归分析划在频率学派下面</strong>。<br/>
                本书将在<strong>第24章</strong>从多视角来看回归分析。<br/>
                《数据有道》一册则有专门讲解回归分析的板块。
              </p>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 16.1 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">统计学分支</div>
                <div className="text-xs text-slate-600">
                  • 统计描述 — 图形和统计量<br/>
                  • 统计推断 — 样本推断总体<br/>
                  • 两大学派 — 频率派 vs 贝叶斯
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">学派对比</div>
                <div className="text-xs text-slate-600">
                  • 参数性质 — 固定 vs 随机<br/>
                  • 概率含义 — 频率 vs 信念<br/>
                  • 样本量大时 — 殊途同归
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-4">
              <div className="font-bold text-slate-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-slate-700">
                • <strong>频率派</strong>：真实参数是"上帝视角"，我们通过频率逼近<br/>
                • <strong>贝叶斯</strong>：参数有分布，整合先验和证据更新认知<br/>
                • <strong>本书立场</strong>："厚"贝叶斯，"薄"频率，适应机器学习需求<br/>
                • <strong>必须掌握</strong>：MLE（频率派）和MAP（贝叶斯）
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

        {/* Section 16.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              16.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">频率学派的工具</h2>
              <p className="text-slate-500">Tools of Frequentist Inference</p>
            </div>
          </div>

          {/* Iris Data Example */}
          <div className="mb-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">🌸 以鸢尾花数据为例</h3>
            
            <div className="prose prose-slate max-w-none">
              <p className="text-purple-700">
                鸢尾花数据集最初由<strong>Edgar Anderson</strong>于<strong>1936年</strong>在<strong>加拿大加斯帕半岛</strong>上采集获得。
              </p>
              
              <div className="bg-white rounded-xl p-5 mt-4">
                <div className="font-bold text-purple-700 mb-3">❓ 问题</div>
                <div className="text-sm text-purple-600">
                  如何设计试验估算：<br/>
                  <div className="mt-2 space-y-1">
                    • 加斯帕半岛上<strong>所有鸢尾花花萼长度均值</strong><br/>
                    • 半岛上<strong>三类鸢尾花</strong>（setosa、versicolour、virginica）的<strong>具体比例</strong>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded-lg p-4 mt-4 text-sm">
                为了解决这些实际问题，统计学家想出来了<strong>两个方法</strong>来解决。
              </div>
            </div>
          </div>

          {/* Law of Large Numbers */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📊 方法一：大数定理 (Law of Large Numbers)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-blue-700 mb-3">核心思想</div>
                <div className="text-sm text-blue-600">
                  <p className="mb-2">
                    <strong>第一个办法是尽可能多地采集样本</strong>，比如在估算加斯帕半岛上所有鸢尾花花萼长度均值时，尽量同一时间采集尽可能多的鸢尾花数据。
                  </p>
                  <div className="bg-blue-50 rounded p-3 mt-3">
                    <strong>大数定律</strong>指的是当<strong>样本数量越多</strong>时，样本的算术平均值有越大的概率接近其真实的概率分布的期望。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-cyan-700 mb-3">简单来说</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>
                    当我们进行<strong>大量的随机实验</strong>时，随着实验次数的增加，<strong>实际观测值越来越接近真实值</strong>。
                  </p>
                  <div className="bg-cyan-50 rounded p-3">
                    这就是大数定理的<strong>"大数"</strong>之处，有点<strong>"大力出奇迹"</strong>的味道。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-blue-700 mb-3">🪙 经典例子：抛硬币</div>
                <div className="text-sm text-blue-600">
                  <p className="mb-2">
                    大数定律体现出一些随机事件的均值具有<strong>长期稳定性</strong>。
                  </p>
                  <div className="bg-blue-50 rounded p-3">
                    抛一枚硬币，硬币落地正面朝上还是反面朝上，是<strong>偶然的</strong>。<br/>
                    但是，如果硬币质地均匀，让我们抛硬币的次数达到<strong>上千上万次</strong>，<br/>
                    就会发现硬币朝上的次数约为<strong>50%</strong>。
                  </div>
                  <p className="mt-2 text-xs">
                    因此，频率学派推断特别强调<strong>同一试验的可重复性</strong>。
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-400">
                <div className="font-bold text-amber-800 mb-2">⚠️ 局限性</div>
                <div className="text-sm text-amber-700">
                  然而，这种办法需要<strong>尽可能多地提高样本数量</strong>，这使得试验本身变得尤为困难。
                </div>
              </div>
            </div>
          </div>

          {/* Central Limit Theorem */}
          <div className="mb-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📈 方法二：中心极限定理 (Central Limit Theorem)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-green-700 mb-3">核心思想</div>
                <div className="text-sm text-green-600">
                  <p>
                    <strong>第二种方法是</strong>，多次地独立地从总体中抽取样本，并计算<strong>每次样本的平均值</strong>，并用这些样本平均值去估算总体的期望。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-emerald-700 mb-3">成立条件</div>
                <div className="text-sm text-emerald-600 bg-emerald-50 rounded p-3">
                  <strong>1) 独立性：</strong>随机变量必须是相互独立的<br/>
                  <strong>2) 相同分布：</strong>从同一总体中独立抽取样本<br/>
                  <strong>3) 样本量足够大</strong>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-green-700 mb-3">📏 实际例子：游标卡尺</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>
                    中学物理课，我们用<strong>游标卡尺反复测量</strong>同一物体的厚度，然后计算平均值来估计物体的实际厚度，这一试验的思路实际上就是<strong>中心极限定理的应用</strong>。
                  </p>
                  <div className="bg-green-50 rounded p-3 text-xs">
                    游标卡尺反复测量同一物体的厚度，可能会出现一些误差。这些误差可能来自于：<br/>
                    • 游标卡尺的不稳定性<br/>
                    • 读数不准确<br/>
                    • 人为误差等因素
                  </div>
                  <div className="bg-emerald-50 rounded p-3 text-xs">
                    当我们进行<strong>大量的游标卡尺测量</strong>时，由于中心极限定理的作用，<br/>
                    这些误差的分布将趋向于<strong>正态分布</strong>。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-green-700 mb-3">🎯 定理内容</div>
                <div className="text-sm text-green-600">
                  <p className="mb-2">
                    一个总体中随机进行<strong>n次抽样</strong>，每次抽取<strong>m个样本</strong>，计算其平均数，一共能得到<strong>n个平均数</strong>。
                  </p>
                  <div className="bg-green-50 rounded p-3 font-mono text-center">
                    当n足够大时，这n个平均数的分布<br/>
                    接近于<strong className="text-green-700">正态分布</strong><br/>
                    <span className="text-xs">不管总体的分布如何</span>
                  </div>
                  <div className="bg-emerald-100 rounded p-3 mt-3 text-center">
                    <strong>"上帝视角"</strong><br/>
                    <span className="text-xs">在他眼中正态分布仿佛如同宇宙终极分布一般</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Point Estimation */}
          <div className="mb-10 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🎯 点估计 (Point Estimation)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-purple-700 mb-3">定义</div>
                <div className="text-sm text-purple-600">
                  <p>
                    <strong>点估计</strong>，顾名思义，是指用样本统计量的<strong>某单一具体数值</strong>直接作为某未知总体参数的最佳估值。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-indigo-700 mb-3">🐰 例子：兔子体重</div>
                <div className="text-sm text-indigo-600">
                  <p className="mb-2">
                    农场有几万只鸡兔。为了估计兔子的平均体重，我们从农场动物中随机抽取<strong>100只兔子</strong>作为样本，计算它们的平均体重为<strong>5 kg</strong>。
                  </p>
                  <div className="bg-indigo-50 rounded p-3">
                    如果我们选择用<strong>5 kg</strong>代表整个农场所有兔子的体重，这种方法就是<strong>点估计</strong>。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-purple-700 mb-3">🌟 最大似然估计 (MLE)</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    本章主要介绍<strong>最大似然估计 (Maximum Likelihood Estimation, MLE)</strong>。
                  </p>
                  <div className="bg-purple-50 rounded p-3">
                    • 最大似然估计MLE在<strong>机器学习中应用广泛</strong><br/>
                    • MLE和贝叶斯学派的<strong>最大后验概率估计MAP地位并列</strong><br/>
                    • 本章<strong>必须掌握</strong>MLE
                  </div>
                  <div className="bg-indigo-50 rounded p-3 text-xs">
                    <strong>注：</strong>点估计也用在贝叶斯推断中。贝叶斯推断中最常用的点估计是<strong>后验分布的期望值</strong>，称为<strong>后验期望</strong>。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interval Estimation */}
          <div className="mb-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">📏 区间估计 (Interval Estimation)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-amber-700 mb-3">为什么需要区间估计？</div>
                <div className="text-sm text-amber-600">
                  <p>
                    在用多次抽样估计总体分布的期望时，抽样的次数总是<strong>有限的</strong>，也有可能存在<strong>极端的样本值</strong>，这都会对估算产生影响。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-orange-700 mb-3">置信区间 (Confidence Interval, CI)</div>
                <div className="text-sm text-orange-600 space-y-2">
                  <p>
                    统计学家就想到一个更有效的办法，在进行估算时将注意力集中到<strong>样本平均值可能的一个范围或区间</strong>内，并给出真实的期望值位于这个区间的概率。
                  </p>
                  <div className="bg-orange-50 rounded p-3">
                    这个区间就被称为<strong>置信区间 (confidence interval, CI)</strong>。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-amber-700 mb-3">📊 95%置信区间例子</div>
                <div className="text-sm text-amber-600">
                  <p className="mb-2">
                    举个例子，每次抽样的次数不变，做<strong>100次抽样</strong>，分别计算得到100个对应的样本平均值，并且认定在"上帝视角"中这100个样本平均值服从正态分布。
                  </p>
                  <div className="bg-amber-50 rounded p-3">
                    那么，在这个正态分布的中心区域的<strong>95个样本均值</strong>，就构成了一个区间。<br/>
                    这个区间就是对应的<strong>95%置信区间</strong>。
                  </div>
                  <div className="bg-orange-100 rounded p-3 mt-2 text-center font-bold">
                    它告诉我们，有<strong>95%的可能性</strong><br/>
                    总体真正的期望值在这个置信区间范围内。
                  </div>
                </div>
              </div>

              {/* Figure 3 */}
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-amber-700 mb-3 text-center">图3. 对比点估计和区间估计</div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-purple-50 rounded p-4">
                    <div className="text-center mb-3">
                      <div className="text-sm font-bold text-purple-700">点估计</div>
                      <div className="text-xs text-purple-600">Point Estimation</div>
                    </div>
                    <div className="flex justify-center items-center h-20">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    </div>
                    <div className="text-xs text-center text-purple-600 mt-2">
                      单一数值估计
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded p-4">
                    <div className="text-center mb-3">
                      <div className="text-sm font-bold text-orange-700">区间估计</div>
                      <div className="text-xs text-orange-600">Interval Estimation</div>
                    </div>
                    <div className="flex justify-center items-center h-20">
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-8 bg-orange-400"></div>
                        <div className="w-24 h-3 bg-orange-300 rounded"></div>
                        <div className="w-1 h-8 bg-orange-400"></div>
                      </div>
                    </div>
                    <div className="text-xs text-center text-orange-600 mt-2">
                      置信区间<br/>
                      Confidence Limits
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 16.2 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">大数定理</div>
                <div className="text-xs text-slate-600">
                  • 样本量越大越接近真值<br/>
                  • "大力出奇迹"<br/>
                  • 强调可重复性<br/>
                  • 局限：需要大量样本
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">中心极限定理</div>
                <div className="text-xs text-slate-600">
                  • 均值趋向正态分布<br/>
                  • 与原分布无关<br/>
                  • "上帝视角"<br/>
                  • 游标卡尺例子
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">估计方法</div>
                <div className="text-xs text-slate-600">
                  • 点估计：单一数值<br/>
                  • MLE：必须掌握<br/>
                  • 区间估计：置信区间<br/>
                  • 95% CI最常用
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

        {/* Section 16.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              16.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">中心极限定理：渐近于正态分布</h2>
              <p className="text-slate-500">Central Limit Theorem: Asymptotically Normal</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              通过<strong className="text-emerald-600">蒙特卡洛模拟</strong>，<br/>
              我们来直观感受中心极限定理的<strong className="text-green-600">威力</strong>。
            </p>
          </div>

          {/* Formula */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 中心极限定理公式（公式1-2）</h3>
            
            <div className="bg-white rounded-xl p-6">
              <div className="space-y-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-700 mb-2">随机变量条件</div>
                  <div className="text-sm text-blue-600">
                    随机变量 X₁, X₂, ..., Xₙ <strong>独立同分布 IID</strong>，即相互独立且服从同一分布。
                  </div>
                  <div className="font-mono text-center mt-3 text-sm">
                    E(Xₖ) = μ,  Var(Xₖ) = σ²  (公式1)
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-700 mb-2">平均值的分布（公式2）</div>
                  <div className="text-sm text-cyan-600 mb-3">
                    这n个随机变量的平均值 X̄ 近似服从如下正态分布：
                  </div>
                  <div className="font-mono text-center bg-white rounded p-3">
                    X̄ = (1/n)Σ Xₖ ~ N(μ, σ²/n)
                  </div>
                </div>

                <div className="bg-green-100 rounded p-4 text-center">
                  <div className="font-bold text-green-800 mb-2">🌟 关键点</div>
                  <div className="text-sm text-green-700">
                    注意：以上结论和 Xₖ <strong>服从任何分布无关</strong>！
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-700 mb-2">标准误 (Standard Error, SE)</div>
                  <div className="font-mono text-center text-sm">
                    SE = σ / √n
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <CentralLimitTheoremPlay />

          {/* Discrete Example Description */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎲</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">离散随机变量例子：掷骰子</h4>
                <div className="text-green-900/80 text-sm space-y-2">
                  <p>
                    第一个例子是<strong>离散随机变量</strong>。
                  </p>
                  <div className="bg-green-100 rounded p-3">
                    <strong>图4</strong>所示为抛一枚色子结果X和对应的理论概率值。<br/>
                    X服从<strong>离散均匀分布</strong>，每个面概率为1/6。
                  </div>
                  <div className="bg-emerald-100 rounded p-3">
                    <strong>图5</strong>：每次抛n枚色子，一共抛K次<br/>
                    <strong>图6-8</strong>：展示不同n值（5, 10, 20）和K值（100, 1000, 10000）的组合
                  </div>
                  <p className="text-xs">
                    <strong>观察：</strong><br/>
                    • 当n=5时，随着K增大，平均值X̄趋向于正态分布<br/>
                    • 增大n会导致标准误SE不断减小<br/>
                    • 随着n增大，直方图逐渐变"瘦"（SE减小）
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Code Reference - Discrete */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                <span className="text-green-400">Bk5_Ch16_01.py</span> 绘制图6、图7、图8。
              </div>
            </div>
          </div>

          {/* Continuous Example */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📈</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">连续随机变量例子：双峰分布</h4>
                <div className="text-purple-900/80 text-sm space-y-2">
                  <p>
                    第二个例子是<strong>连续随机变量</strong>。
                  </p>
                  <div className="bg-purple-100 rounded p-3">
                    <strong>图9</strong>所示为随机数分布，这个分布有<strong>双峰</strong>，显然<strong>不是一个正态分布</strong>。
                  </div>
                  <div className="bg-pink-100 rounded p-3">
                    如<strong>图10</strong>所示，试验中，每次抽取n=10个样本，<br/>
                    随着试验次数K不断增大，平均值X̄逐渐<strong>趋向于正态分布</strong>。
                  </div>
                  <p className="text-xs">
                    <strong>图11</strong>中，这个趋势更加明显。<br/>
                    <strong>图12</strong>所示为标准误SE随着n增大不断减小。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component - Continuous */}
          <ContinuousCLTPlay />

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 16.3 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-emerald-700 mb-2">公式要点</div>
                <div className="text-xs text-slate-600">
                  • X̄ ~ N(μ, σ²/n)<br/>
                  • SE = σ/√n<br/>
                  • 与原分布无关<br/>
                  • n越大，SE越小
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">模拟观察</div>
                <div className="text-xs text-slate-600">
                  • K增大→趋向正态<br/>
                  • n增大→分布变"瘦"<br/>
                  • 离散→正态<br/>
                  • 蒙特卡洛验证
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
              <div className="font-bold text-green-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-green-700">
                中心极限定理是统计学的<strong>基石定理</strong>之一：<br/>
                • 解释了为什么<strong>正态分布无处不在</strong><br/>
                • 提供了<strong>估计误差</strong>的理论基础<br/>
                • 使得我们能够用<strong>正态分布</strong>进行推断<br/>
                • 即使原始数据不是正态分布！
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

        {/* Section 16.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              16.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">最大似然：鸡兔比例</h2>
              <p className="text-slate-500">Maximum Likelihood Estimation: Chicken-Rabbit Ratio</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-amber-600">白话说</strong>，最大似然估计MLE就是<br/>
              <strong className="text-orange-600">找到让似然函数取得最大值的参数</strong>。
            </p>
          </div>

          {/* Chicken-Rabbit Problem */}
          <div className="mb-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">🐔🐰 鸡兔同笼</h3>
            
            <div className="prose prose-slate max-w-none">
              <p className="text-amber-700 mb-4">
                我们先看一个简单的例子。
              </p>
              
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-amber-700 mb-3">问题设置</div>
                <div className="text-sm text-amber-600 space-y-2">
                  <p>
                    试想，一个农场散养大量"走地"鸡、兔。假设农场中<strong>兔子比例真实值为θ</strong>，但是农夫自己并不清楚。
                  </p>
                  <div className="bg-amber-50 rounded p-3">
                    为了搞清楚农场鸡兔比例，农夫决定<strong>随机抓n只动物</strong>。<br/>
                    X₁、X₂ ... Xₙ 为每次抓取动物的结果。
                  </div>
                  <div className="bg-orange-50 rounded p-3">
                    Xᵢ的样本空间为 <strong>{'{0, 1}'}</strong><br/>
                    其中 0 代表鸡，1 代表兔
                  </div>
                  <p className="text-xs text-slate-500">
                    注意：抓取动物过程，我们忽略这对农场整体动物总体比例的影响。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Figure 13 - Farm Image */}
          <div className="mb-10 bg-white rounded-xl p-6 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-4 text-center">图13. 农场有数不清的散养鸡兔</h4>
            <div className="flex justify-center items-center h-48 bg-gradient-to-b from-green-100 to-amber-50 rounded-lg">
              <div className="text-center">
                <div className="text-6xl mb-2">🐔🐰🐔🐰🐔</div>
                <div className="text-4xl mb-2">🐰🐔🐰🐔🐰</div>
                <div className="text-5xl">🐔🐰🐔🐰🐔</div>
                <div className="text-sm text-slate-500 mt-4">农场散养鸡兔，比例θ未知</div>
              </div>
            </div>
          </div>

          {/* Unknown Parameter θ */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎯 未知参数 θ</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="font-bold text-blue-700 mb-3">伯努利分布建模</div>
              <div className="text-sm text-blue-600 space-y-3">
                <p>
                  X₁、X₂ ... Xₙ 为<strong>IID的伯努利分布 Bernoulli(θ)</strong>
                </p>
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold mb-2">Xᵢ的概率分布（公式4）：</div>
                  <div className="font-mono text-center bg-white rounded p-3">
                    fₓᵢ(xᵢ; θ) = θ<sup>xᵢ</sup>(1-θ)<sup>1-xᵢ</sup>
                  </div>
                </div>
                <div className="bg-cyan-50 rounded p-3 text-xs">
                  <strong>说明：</strong><br/>
                  • 似然函数、对数似然函数一般用<strong>θ (theta)</strong>作为未知量<br/>
                  • 上式本应该是概率质量函数，但为了方便还是用f()<br/>
                  • 本书用"<strong>|</strong>"引出条件概率中的条件，用"<strong>;</strong>"引出概率分布的参数
                </div>
              </div>
            </div>
          </div>

          {/* Likelihood Function */}
          <div className="mb-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📊 似然函数 (Likelihood Function)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-purple-700 mb-3">定义</div>
                <div className="text-sm text-purple-600">
                  <p className="mb-2">
                    在统计学中，<strong>似然函数</strong>通常是通过观测数据的联合分布来定义。
                  </p>
                  <div className="bg-purple-50 rounded p-3">
                    由于假设每个观测值都是<strong>独立同分布</strong>，所以上述联合概率可以被分解为<strong>每个观测值的边缘概率的乘积</strong>。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-pink-700 mb-3">公式推导（公式5-7）</div>
                <div className="text-sm text-pink-600 space-y-3">
                  <div className="bg-pink-50 rounded p-4">
                    <strong>公式5：</strong>似然函数L(θ)<br/>
                    <div className="font-mono text-xs mt-2 bg-white rounded p-2">
                      L(θ) = ∏ᵢ₌₁ⁿ fₓᵢ(xᵢ; θ) = ∏ᵢ₌₁ⁿ θ<sup>xᵢ</sup>(1-θ)<sup>1-xᵢ</sup>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 rounded p-4">
                    <strong>公式6：</strong>令 s = Σᵢ₌₁ⁿ xᵢ<br/>
                    <div className="text-xs mt-2">
                      s 代表 n 次抽取中<strong>兔子的总数</strong>
                    </div>
                  </div>
                  
                  <div className="bg-pink-50 rounded p-4">
                    <strong>公式7：</strong>简化形式<br/>
                    <div className="font-mono text-xs mt-2 bg-white rounded p-2">
                      L(θ) = θ<sup>s</sup>(1-θ)<sup>n-s</sup>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-purple-700 mb-3">📝 具体例子（公式8）</div>
                <div className="text-sm text-purple-600">
                  <p className="mb-2">
                    假设一次抓<strong>20只动物</strong>，其中<strong>8只兔子</strong>，则似然函数L(θ)为：
                  </p>
                  <div className="font-mono text-center bg-purple-50 rounded p-4">
                    L(θ) = θ<sup>8</sup>(1-θ)<sup>12</sup>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    <strong>图14(a)</strong>所示为上述似然函数图像。显然，这个似然函数和横轴围成图形的<strong>面积不是1</strong>。
                  </p>
                  <p className="text-xs text-amber-700 mt-2">
                    本书第20章将介绍方法"归一化"似然函数。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ChickenRabbitMLEPlay />

          {/* Log-Likelihood Function */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📈 对数似然函数 (Log-Likelihood Function)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-blue-700 mb-3">定义（公式10）</div>
                <div className="text-sm text-blue-600 space-y-3">
                  <p>
                    <strong>对数似然函数</strong>就是对似然函数取对数，它可以将似然函数的<strong>连乘形式转换为加和形式</strong>。
                  </p>
                  <div className="font-mono text-center bg-blue-50 rounded p-4">
                    ln L(θ) = s ln θ + (n-s) ln(1-θ)
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-cyan-700 mb-3">具体例子（公式11）</div>
                <div className="text-sm text-cyan-600">
                  <p className="mb-2">
                    当 n = 20，s = 8 时：
                  </p>
                  <div className="font-mono text-center bg-cyan-50 rounded p-4">
                    ln L(θ) = 8 ln θ + 12 ln(1-θ)
                  </div>
                  <p className="mt-3 text-xs">
                    <strong>图14(b)</strong>所示为上述对数似然函数图像。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-blue-700 mb-3">💡 为什么使用对数？</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <div className="bg-blue-50 rounded p-3">
                    《数学要素》第12章提过，<strong>对数运算可以将连乘Π变成连加Σ</strong>。
                  </div>
                  <div className="bg-cyan-50 rounded p-3">
                    在概率计算中，概率值累计乘积会经常出现<strong>数值非常小的正数</strong>情况。由于计算机的精度是有限的，无法识别这一类数据。而<strong>取对数之后，更易于计算机的识别</strong>，从而避免<strong>浮点数下溢(floating point underflow)</strong>。
                  </div>
                  <div className="bg-blue-50 rounded p-3">
                    由于<strong>对数函数是单调递增的</strong>，因此最大化对数似然函数的值<strong>等价于</strong>最大化原始似然函数的值。
                  </div>
                  <div className="bg-cyan-50 rounded p-3">
                    此外，对数似然函数在<strong>计算导数时也更加方便</strong>，因为它将连乘变为加和形式，从而可以更容易地进行求导。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MLE Optimization Problem */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🎯 MLE优化问题</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-green-700 mb-3">公式9：原始形式</div>
                <div className="font-mono text-center bg-green-50 rounded p-4 text-sm">
                  θ̂ = argmax<sub>θ</sub> ∏ᵢ₌₁ⁿ fₓᵢ(xᵢ; θ)
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-emerald-700 mb-3">公式12：对数形式</div>
                <div className="text-sm text-emerald-600 mb-3">
                  有了对数似然函数，MLE优化问题可以写成：
                </div>
                <div className="font-mono text-center bg-emerald-50 rounded p-4 text-sm">
                  θ̂ = argmax<sub>θ</sub> Σᵢ₌₁ⁿ ln fₓᵢ(xᵢ; θ)
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-green-700 mb-3">求解过程（公式13）</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>
                    对公式10中的 ln L(θ) 对θ求偏导为0，构造等式：
                  </p>
                  <div className="bg-green-50 rounded p-4 space-y-2">
                    <div className="font-mono text-xs">
                      d/dθ [ln L(θ)] = 0
                    </div>
                    <div className="font-mono text-xs">
                      d/dθ [s ln θ + (n-s) ln(1-θ)] = 0
                    </div>
                    <div className="font-mono text-xs">
                      s/θ - (n-s)/(1-θ) = 0
                    </div>
                  </div>
                  <p className="mt-3">
                    求解上式得到：
                  </p>
                  <div className="font-mono text-center bg-emerald-100 rounded p-4 text-lg font-bold">
                    θ̂<sub>MLE</sub> = s/n
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-400">
                <div className="text-sm text-amber-700">
                  <strong>📝 注：</strong>我们将在本书<strong>第21章</strong>用<strong>贝叶斯派统计推断</strong>重新求解这个问题。
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 16.4 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-amber-700 mb-2">MLE定义</div>
                <div className="text-xs text-slate-600">
                  • 找到最大似然的参数<br/>
                  • θ̂ = argmax L(θ)<br/>
                  • 或 argmax ln L(θ)<br/>
                  • 鸡兔问题：θ̂ = s/n
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">似然函数</div>
                <div className="text-xs text-slate-600">
                  • L(θ) = ∏ f(xᵢ; θ)<br/>
                  • 连乘形式<br/>
                  • 面积≠1<br/>
                  • 图14(a)展示
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">对数似然</div>
                <div className="text-xs text-slate-600">
                  • ln L(θ) = Σ ln f(xᵢ; θ)<br/>
                  • 连乘→连加<br/>
                  • 避免下溢<br/>
                  • 求导方便
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg p-4">
              <div className="font-bold text-amber-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-amber-700">
                • <strong>MLE是频率派的核心方法</strong>，必须掌握<br/>
                • <strong>对数似然</strong>将乘法问题转化为加法问题<br/>
                • <strong>求导=0</strong>是找极值的标准方法<br/>
                • <strong>鸡兔问题</strong>：MLE结果θ̂=s/n就是直观的样本比例<br/>
                • <strong>第21章</strong>将用贝叶斯方法重新求解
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

        {/* Section 16.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              16.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">最大似然：以估算均值、方差为例</h2>
              <p className="text-slate-500">MLE for Gaussian Mean and Variance</p>
            </div>
          </div>

          {/* Problem Setup */}
          <div className="mb-10 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">📊 正态分布参数估计</h3>
            
            <div className="prose prose-slate max-w-none">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-indigo-700 mb-3">问题设置</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>
                    设 <strong>X ~ N(μ, σ²)</strong>，<strong>μ和σ²为未知参数</strong>。
                  </p>
                  <div className="bg-indigo-50 rounded p-3">
                    X₁、X₂、...、Xₙ 来自X的n个样本，显然X₁、X₂、...、Xₙ <strong>独立同分布</strong>。<br/>
                    x₁、x₂、...、xₙ 是X₁、X₂、...、Xₙ的<strong>观察值</strong>。
                  </div>
                  <div className="bg-purple-50 rounded p-3">
                    下面介绍利用<strong>最大似然方法</strong>求解μ和σ²的估计量。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PDF Formula */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📐 概率密度函数</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="font-bold text-blue-700 mb-3">Xᵢ的概率密度函数</div>
              <div className="text-sm text-blue-600 space-y-3">
                <div className="bg-blue-50 rounded p-4 font-mono text-center">
                  f<sub>Xᵢ</sub>(xᵢ; μ, σ²) = (1/√(2πσ²)) exp[-(xᵢ-μ)²/(2σ²)]
                </div>
                
                <div className="bg-cyan-50 rounded p-3 text-xs">
                  <strong>未知参数 θ</strong><br/>
                  令 <strong>θ₁ = μ</strong>，<strong>θ₂ = σ²</strong>，Xᵢ的概率密度函数则写成：<br/>
                  <div className="font-mono mt-2 bg-white rounded p-2 text-center">
                    f<sub>Xᵢ</sub>(xᵢ; θ₁, θ₂)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Likelihood Function */}
          <div className="mb-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📊 似然函数（公式17）</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="font-bold text-purple-700 mb-3">似然函数L(θ₁, θ₂)</div>
              <div className="text-sm text-purple-600 space-y-3">
                <p>
                  似然函数L(θ₁, θ₂)为f<sub>Xᵢ</sub>(xᵢ; θ₁, θ₂)的<strong>连乘</strong>：
                </p>
                <div className="bg-purple-50 rounded p-4 font-mono text-xs">
                  L(θ₁, θ₂) = ∏ᵢ₌₁ⁿ f<sub>Xᵢ</sub>(xᵢ; θ₁, θ₂)<br/>
                  = ∏ᵢ₌₁ⁿ (1/√(2πθ₂)) exp[-(xᵢ-θ₁)²/(2θ₂)]<br/>
                  = (2πθ₂)<sup>-n/2</sup> exp[-Σ(xᵢ-θ₁)²/(2θ₂)]
                </div>
              </div>
            </div>
          </div>

          {/* Log-Likelihood Function */}
          <div className="mb-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📈 对数似然函数（公式18）</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="font-bold text-green-700 mb-3">ln L(θ₁, θ₂)</div>
              <div className="text-sm text-green-600 space-y-3">
                <p>
                  对公式17取对数得到ln L(θ₁, θ₂)：
                </p>
                <div className="bg-green-50 rounded p-4 font-mono text-xs text-center">
                  ln L(θ₁, θ₂) = -n/2 ln(2π) - n/2 ln(θ₂) - Σᵢ₌₁ⁿ(xᵢ-θ₁)²/(2θ₂)
                </div>
              </div>
            </div>
          </div>

          {/* Optimization */}
          <div className="mb-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🎯 优化问题（公式19-20）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-amber-700 mb-3">求偏导（公式19）</div>
                <div className="text-sm text-amber-600 space-y-3">
                  <p>
                    为了最大化公式18中ln L(θ₁, θ₂)，对θ₁、θ₂求偏导为0，构造等式：
                  </p>
                  <div className="bg-amber-50 rounded p-4 space-y-2 font-mono text-xs">
                    <div>
                      ∂ln L/∂θ₁ = (1/θ₂)Σᵢ₌₁ⁿ(xᵢ - θ₁) = 0
                    </div>
                    <div>
                      ∂ln L/∂θ₂ = -n/(2θ₂) + Σᵢ₌₁ⁿ(xᵢ - θ₁)²/(2θ₂²) = 0
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="font-bold text-orange-700 mb-3">MLE解（公式20）</div>
                <div className="text-sm text-orange-600 space-y-3">
                  <p>
                    可以求得：
                  </p>
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded p-4 space-y-2">
                    <div className="font-mono text-center font-bold text-lg">
                      θ̂₁ = x̄ = (1/n)Σᵢ₌₁ⁿ xᵢ
                    </div>
                    <div className="font-mono text-center font-bold text-lg">
                      θ̂₂ = (1/n)Σᵢ₌₁ⁿ(xᵢ - x̄)²
                    </div>
                  </div>
                  <div className="bg-amber-100 rounded p-3 text-xs">
                    <strong>说明：</strong><br/>
                    "戴帽子"的θ̂₁、θ̂₂为对真实θ₁、θ₂的估计。<br/>
                    注意，上式中<strong>θ̂₂并不是对方差的无偏估计</strong>。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <GaussianMLEPlay />

          {/* Concrete Example */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📝</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">具体值计算</h4>
                <div className="text-blue-900/80 text-sm space-y-2">
                  <p>
                    给定样本为 <strong>{'{-2.5, -5, 1, 3.5, -4, 1.5, 5.5}'}</strong>，下面用MLE估算其均值和方差。
                  </p>
                  <div className="bg-blue-100 rounded p-3">
                    将样本代入公式18，得到对数似然函数（公式21）：<br/>
                    <div className="font-mono text-xs mt-2">
                      ln L(θ₁, θ₂) = -6.432 - 3.5ln(θ₂) - (7θ₁² + 93)/(2θ₂)
                    </div>
                  </div>
                  <div className="bg-cyan-100 rounded p-3">
                    ln L(θ₁, θ₂)对θ₁、θ₂求偏导为0，构造等式（公式23）
                  </div>
                  <div className="bg-blue-100 rounded p-3">
                    求解上式得到（公式24）：<br/>
                    <div className="font-mono text-xs mt-2">
                      θ̂₁ = 0<br/>
                      θ̂₂ = 13.2857 ≈ 93/7<br/>
                      max ln L(θ₁, θ₂) = -18.98598
                    </div>
                  </div>
                  <p className="text-xs">
                    <strong>图15</strong>所示为ln L(θ₁, θ₂)曲面，<strong>×</strong>对应对数似然函数最大值点位置。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                <span className="text-green-400">Bk5_Ch16_03.py</span> 绘制图15。
              </div>
            </div>
          </div>

          {/* Application Note */}
          <div className="mt-10 bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-400">
            <div className="text-sm text-indigo-700">
              <strong>📝 应用预告：</strong>本书<strong>第24章</strong>中，我们将用到MLE估算<strong>线性回归参数</strong>。
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 16.5 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">问题设置</div>
                <div className="text-xs text-slate-600">
                  • X ~ N(μ, σ²)<br/>
                  • μ和σ²未知<br/>
                  • n个样本IID<br/>
                  • 用MLE估计
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">MLE结果</div>
                <div className="text-xs text-slate-600">
                  • θ̂₁ = x̄（样本均值）<br/>
                  • θ̂₂ = (1/n)Σ(xᵢ-x̄)²<br/>
                  • 图15：曲面可视化<br/>
                  • θ̂₂是有偏估计
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">推导方法</div>
                <div className="text-xs text-slate-600">
                  • 写出似然函数<br/>
                  • 取对数<br/>
                  • 对参数求偏导<br/>
                  • 令偏导=0求解
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
              <div className="font-bold text-indigo-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-indigo-700">
                • <strong>均值的MLE</strong>：直观上就是样本均值x̄<br/>
                • <strong>方差的MLE</strong>：θ̂₂ = (1/n)Σ(xᵢ-x̄)²，注意是有偏估计<br/>
                • <strong>无偏估计</strong>：方差的无偏估计应除以(n-1)而不是n<br/>
                • <strong>图15曲面</strong>：直观展示对数似然函数的最大值点<br/>
                • <strong>第24章应用</strong>：MLE将用于线性回归参数估计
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

        {/* Section 16.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              16.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">区间估计：总体方差已知，均值估计</h2>
              <p className="text-slate-500">Interval Estimation: Known Variance, Mean Estimation</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              不同于<strong className="text-purple-600">点估计</strong>仅估出一个数值，<br/>
              <strong className="text-cyan-600">区间估计</strong>在推断总体参数时，根据统计量的抽样分布特征，<br/>
              估算出总体参数的<strong>一个区间范围</strong>，并且估算出总体参数落在这一区间的<strong>概率</strong>。
            </p>
          </div>

          {/* Key Concepts */}
          <div className="mb-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">🎯 核心概念</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-cyan-700 mb-2 text-sm">误差限</div>
                <div className="text-xs text-cyan-600">
                  Margin of Error<br/>
                  附加在点估计上构造区间
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-blue-700 mb-2 text-sm">置信区间</div>
                <div className="text-xs text-blue-600">
                  Confidence Interval (CI)<br/>
                  参数可能落在的区间
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-indigo-700 mb-2 text-sm">置信度/水平</div>
                <div className="text-xs text-indigo-600">
                  Confidence Level<br/>
                  区间包含真值的概率
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-xl p-4">
              <div className="text-sm text-cyan-700 text-center">
                区间估计在点估计的基础上附加<strong>误差限</strong>来构造<strong>置信区间</strong>，<br/>
                置信区间对应的概率，被称为<strong>置信度</strong>。
              </div>
            </div>
          </div>

          {/* Problem Setup */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📋 本节内容</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="text-sm text-blue-600">
                本节介绍<strong>总体方差σ²已知</strong>，计算给定置信水平下<strong>均值的区间估计</strong>。
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ConfidenceIntervalPlay />

          {/* Detailed Explanation continues... */}
          <div className="mt-10 space-y-10">
            {/* Double-tailed CI Formula */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
              <h3 className="text-lg font-bold text-green-800 mb-4">📐 双边置信区间公式</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div>
                  <div className="font-bold text-green-700 mb-2">样本平均值</div>
                  <div className="font-mono text-center bg-green-50 rounded p-3">
                    x̄ = (1/n)Σᵢ₌₁ⁿ xᵢ
                  </div>
                </div>

                <div>
                  <div className="font-bold text-emerald-700 mb-2">1-α水平的双边置信区间</div>
                  <div className="font-mono text-center bg-emerald-50 rounded p-3 text-sm">
                    CI = [x̄ - z<sub>1-α/2</sub>·σ/√n, x̄ + z<sub>1-α/2</sub>·σ/√n]
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4 text-xs space-y-2">
                  <div><strong>其中：</strong></div>
                  <div>• <strong>x̄</strong> — 样本均值 (sample mean)</div>
                  <div>• <strong>n</strong> — 样本数量 (sample size)</div>
                  <div>• <strong>α</strong> — 显著性水平 (significance level)，通常取0.1或0.05</div>
                  <div>• <strong>1-α</strong> — 置信水平 (confidence level)，表示真值在置信区间内的可信程度</div>
                  <div>• <strong>z<sub>1-α/2</sub></strong> — 临界值 (critical value)，本质上就是Z分数</div>
                  <div>• <strong>σ</strong> — 总体的标准差</div>
                </div>
              </div>
            </div>

            {/* Critical Value Calculation */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
              <h3 className="text-lg font-bold text-purple-800 mb-4">🔍 临界值计算（公式28）</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-3">
                <div className="text-sm text-purple-600 mb-3">
                  <strong>图16</strong>所示，1-α为置信水平意味着：
                </div>
                
                <div className="font-mono text-center bg-purple-50 rounded p-3 text-sm">
                  P(-z<sub>1-α/2</sub> ≤ Z ≤ z<sub>1-α/2</sub>) = 1-α
                </div>

                <div className="bg-pink-50 rounded p-4 text-xs">
                  <strong>求解z<sub>1-α/2</sub>的方法：</strong><br/>
                  <div className="font-mono mt-2">
                    z<sub>1-α/2</sub> = F<sup>-1</sup><sub>N(0,1)</sub>(1-α/2) = -F<sup>-1</sup><sub>N(0,1)</sub>(α/2)
                  </div>
                  <div className="mt-2">
                    F<sup>-1</sup><sub>N(0,1)</sub>() 是标准正态分布的<strong>逆累计分布函数 (ICDF)</strong>。<br/>
                    这和本书前文介绍的<strong>百分点函数PPF</strong>本质上一致。
                  </div>
                </div>
              </div>
            </div>

            {/* 95% Confidence Level */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
              <h3 className="text-lg font-bold text-blue-800 mb-4">📊 95%置信水平</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-3">
                <div className="text-sm text-blue-600">
                  总体方差已知，<strong>95% (1-α = 1-5%)</strong>置信水平的双边置信区间约为：
                </div>
                
                <div className="font-mono text-center bg-blue-50 rounded p-3">
                  CI = [x̄ - 1.96·σ/√n, x̄ + 1.96·σ/√n]
                </div>

                <div className="bg-cyan-50 rounded p-3 text-xs">
                  也就是说：<br/>
                  <div className="font-mono mt-2">
                    x̄ - 1.96·σ/√n ≤ μ ≤ x̄ + 1.96·σ/√n
                  </div>
                </div>
              </div>
            </div>

            {/* Figure 17 Explanation */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📈</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">图17. 100次估算的置信区间</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <p>
                      再次强调<strong>区间估计得到的是总体参数落在某一区间的概率</strong>。
                    </p>
                    <div className="bg-amber-100 rounded p-3">
                      <strong>图17(a)</strong>所示为100次估算得到的95%置信水平的双尾置信区间：<br/>
                      • 黑色竖线为<strong>总体均值μ</strong>所在位置<br/>
                      • × 代表每次估算<strong>样本均值x̄</strong>所在位置<br/>
                      • 当总体均值落在置信区间时，区间为<strong className="text-blue-600">蓝色</strong><br/>
                      • 否则，区间为<strong className="text-red-600">红色</strong>
                    </div>
                    <div className="bg-orange-100 rounded p-3 text-xs">
                      图中给出的100个区间中：<br/>
                      • 有<strong>88个</strong>双尾区间<strong>包含</strong>真实的总体均值<br/>
                      • 有<strong>12个</strong>双尾区间<strong>不包含</strong>真实的总体均值
                    </div>
                    <p className="text-xs">
                      <strong>图17(b)</strong>为每次抽取得到的样本数据分布山脊图。
                    </p>
                    <div className="bg-amber-50 rounded p-3 text-xs">
                      <strong>思考：</strong>增大每次抽样样本数量n，<br/>
                      左侧置信区间不断<strong>收窄</strong>，而右侧分布范围不断<strong>变宽</strong>，两者并不矛盾。<br/>
                      请大家思考背后原因。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* One-tailed CI */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-300">
              <h3 className="text-lg font-bold text-indigo-800 mb-4">↔️ 单边置信区间</h3>
              
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-5">
                  <div className="text-sm text-indigo-600 mb-3">
                    除了双边置信区间，统计上还常用<strong>单边置信区间 (one-tailed confidence interval)</strong>。
                  </div>
                </div>

                <div className="bg-white rounded-xl p-5">
                  <div className="font-bold text-indigo-700 mb-3">← 左尾置信区间</div>
                  <div className="text-sm text-indigo-600 space-y-2">
                    <p>取值范围从<strong>负无穷</strong>到平均值x̄<strong>右侧</strong>的临界值：</p>
                    <div className="font-mono text-center bg-indigo-50 rounded p-3">
                      CI = (-∞, x̄ + z<sub>1-α</sub>·σ/√n]
                    </div>
                    <div className="bg-purple-50 rounded p-3 text-xs">
                      这意味着：P(μ ≤ x̄ + z<sub>1-α</sub>·σ/√n) = 1-α
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-5">
                  <div className="font-bold text-purple-700 mb-3">→ 右尾置信区间</div>
                  <div className="text-sm text-purple-600 space-y-2">
                    <p>取值范围从x̄<strong>左侧</strong>的临界值到<strong>正无穷</strong>：</p>
                    <div className="font-mono text-center bg-purple-50 rounded p-3">
                      CI = [x̄ - z<sub>1-α</sub>·σ/√n, +∞)
                    </div>
                    <div className="bg-indigo-50 rounded p-3 text-xs">
                      这意味着：P(μ ≥ x̄ - z<sub>1-α</sub>·σ/√n) = 1-α
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-5">
                  <div className="font-bold text-indigo-700 mb-3">📝 95%水平单侧置信区间例子</div>
                  <div className="text-sm text-indigo-600 space-y-2">
                    <p>总体方差已知，95% (1-α = 1-5%)水平的单侧置信区间分别为：</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="bg-indigo-50 rounded p-3 font-mono text-xs">
                        左尾：(-∞, x̄ + 1.645·σ/√n]
                      </div>
                      <div className="bg-purple-50 rounded p-3 font-mono text-xs">
                        右尾：[x̄ - 1.645·σ/√n, +∞)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Reference */}
            <div className="bg-slate-800 rounded-xl p-5">
              <div className="text-slate-200 text-sm">
                <div className="font-bold mb-2">💻 Python代码</div>
                <div className="font-mono text-xs">
                  <span className="text-green-400">Bk5_Ch16_04.py</span> 绘制表1中图像。
                </div>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 16.6 关键要点</h3>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-cyan-700 mb-2">区间估计</div>
                  <div className="text-xs text-slate-600">
                    • 给出区间范围<br/>
                    • 附带概率信息<br/>
                    • vs 点估计<br/>
                    • 置信区间CI
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-blue-700 mb-2">双边vs单边</div>
                  <div className="text-xs text-slate-600">
                    • 双尾：[x̄-z, x̄+z]<br/>
                    • 左尾：(-∞, x̄+z]<br/>
                    • 右尾：[x̄-z, +∞)<br/>
                    • 表1：临界值表
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-indigo-700 mb-2">关键参数</div>
                  <div className="text-xs text-slate-600">
                    • α：显著性水平<br/>
                    • 1-α：置信水平<br/>
                    • z：临界值<br/>
                    • n↑ → CI变窄
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">💡 核心洞察</div>
                <div className="text-xs text-cyan-700">
                  • <strong>区间估计</strong>提供比点估计更丰富的信息<br/>
                  • <strong>95%置信水平</strong>最常用，z≈1.96<br/>
                  • <strong>图17展示</strong>：100次试验中约95次包含真值<br/>
                  • <strong>样本量n增大</strong>：置信区间变窄，估计更精确<br/>
                  • <strong>ICDF/PPF</strong>：用于计算临界值z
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

        {/* Section 16.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              16.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">区间估计：总体方差未知，均值估计</h2>
              <p className="text-slate-500">Interval Estimation: Unknown Variance, Mean Estimation</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              如果<strong className="text-orange-600">总体方差σ²未知</strong>，就不能用上一节的估算方法。
            </p>
          </div>

          {/* Sample Variance */}
          <div className="mb-10 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">📐 样本方差（公式36）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div>
                <div className="font-bold text-orange-700 mb-2">首先，计算样本方差 s²：</div>
                <div className="font-mono text-center bg-orange-50 rounded p-3">
                  s² = (1/(n-1))Σᵢ₌₁ⁿ(x<sub>i</sub> - x̄)²
                </div>
              </div>

              <div>
                <div className="font-bold text-red-700 mb-2">样本标准差 s：</div>
                <div className="font-mono text-center bg-red-50 rounded p-3">
                  s = √s²
                </div>
              </div>

              <div className="bg-amber-50 rounded p-4 text-xs">
                <strong>注意：</strong>分母是<strong>n-1</strong>而不是n，这样得到的是<strong>无偏估计</strong>。
              </div>
            </div>
          </div>

          {/* T-Distribution CI Formula */}
          <div className="mb-10 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">📊 使用t分布的置信区间</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-600">
                如果总体的方差未知，总体平均值μ的<strong>1-α置信水平</strong>的双边置信区间为：
              </div>
              
              <div className="font-mono text-center bg-red-50 rounded p-4 text-sm">
                CI = [x̄ - t<sub>1-α/2</sub>(n-1)·s/√n, x̄ + t<sub>1-α/2</sub>(n-1)·s/√n]
              </div>

              <div className="bg-pink-50 rounded p-4 text-xs space-y-2">
                <div><strong>其中：</strong></div>
                <div>• <strong>n</strong> — 样本数量</div>
                <div>• <strong>t<sub>1-α/2</sub>(n-1)</strong> — 自由度n-1，CDF值为1-α/2的<strong>学生-t</strong>的逆累计分布值</div>
                <div>• <strong>s</strong> — 样本标准差（用样本方差s²估计）</div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <TDistributionCIPlay />

          {/* Detailed Explanations */}
          <div className="mt-10 space-y-10">
            {/* Heavy Tail Phenomenon */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📊</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">厚尾现象</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <p>
                      <strong>图18</strong>所示为自由度为5时，1-α置信水平双尾置信区间对应位置。
                    </p>
                    <div className="bg-amber-100 rounded p-3">
                      <strong>自由度较小时</strong>，学生-t分布有明显的<strong>厚尾现象</strong>。
                    </div>
                    <div className="bg-yellow-100 rounded p-3">
                      由于厚尾现象的存在，同样的置信区间：<br/>
                      • 学生-t分布的临界值的绝对值<strong>要大于</strong>标准正态分布<br/>
                      • 例如：t<sub>0.975</sub>(5) ≈ 2.571 &gt; z<sub>0.975</sub> ≈ 1.96
                    </div>
                    <div className="bg-amber-100 rounded p-3">
                      但是当<strong>自由度 df = n-1</strong>不断提高，<br/>
                      学生-t分布<strong>逐渐接近</strong>标准正态分布。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Figure 19 Explanation */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📈</span>
                <div>
                  <h4 className="font-bold text-orange-800 mb-2">图19. 左尾/右尾置信区间</h4>
                  <div className="text-orange-900/80 text-sm space-y-2">
                    <p>
                      <strong>图19</strong>所示为总体方差未知，总体平均值μ的1-α置信水平的<strong>左尾/右尾</strong>置信区间。
                    </p>
                    <div className="bg-orange-100 rounded p-3">
                      <strong>左尾置信区间：</strong><br/>
                      CI = (-∞, x̄ + t<sub>1-α</sub>(n-1)·s/√n]
                    </div>
                    <div className="bg-red-100 rounded p-3">
                      <strong>右尾置信区间：</strong><br/>
                      CI = [x̄ - t<sub>1-α</sub>(n-1)·s/√n, +∞)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                σ²已知 vs σ²未知对比
              </h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="px-3 py-2 text-left">特征</th>
                      <th className="px-3 py-2 text-center">σ²已知（16.6节）</th>
                      <th className="px-3 py-2 text-center">σ²未知（16.7节）</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2 font-bold">分布</td>
                      <td className="px-3 py-2 text-center">标准正态分布 N(0,1)</td>
                      <td className="px-3 py-2 text-center">学生-t分布 t(n-1)</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">标准差</td>
                      <td className="px-3 py-2 text-center">σ（总体标准差）</td>
                      <td className="px-3 py-2 text-center">s（样本标准差）</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">临界值</td>
                      <td className="px-3 py-2 text-center font-mono">z<sub>1-α/2</sub></td>
                      <td className="px-3 py-2 text-center font-mono">t<sub>1-α/2</sub>(n-1)</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">95%临界值</td>
                      <td className="px-3 py-2 text-center">≈ 1.96</td>
                      <td className="px-3 py-2 text-center">随df变化，df小时&gt;1.96</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">尾部特征</td>
                      <td className="px-3 py-2 text-center">轻尾</td>
                      <td className="px-3 py-2 text-center">厚尾（df小时）</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">实际应用</td>
                      <td className="px-3 py-2 text-center">理论情况，少见</td>
                      <td className="px-3 py-2 text-center">实际情况，常用</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Code Reference */}
            <div className="bg-slate-800 rounded-xl p-5">
              <div className="text-slate-200 text-sm">
                <div className="font-bold mb-2">💻 Python代码</div>
                <div className="font-mono text-xs">
                  <span className="text-green-400">Bk5_Ch16_05.py</span> 绘制图18和图19。
                </div>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 16.7 关键要点</h3>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-orange-700 mb-2">方差未知</div>
                  <div className="text-xs text-slate-600">
                    • 用s²估计σ²<br/>
                    • s² = (1/(n-1))Σ(xᵢ-x̄)²<br/>
                    • 无偏估计<br/>
                    • 分母n-1
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-red-700 mb-2">t分布</div>
                  <div className="text-xs text-slate-600">
                    • 代替标准正态<br/>
                    • 自由度df=n-1<br/>
                    • 厚尾现象<br/>
                    • df↑→N(0,1)
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-amber-700 mb-2">临界值</div>
                  <div className="text-xs text-slate-600">
                    • t值 &gt; z值<br/>
                    • df小差异大<br/>
                    • df大趋近<br/>
                    • 图18/19展示
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-4">
                <div className="font-bold text-orange-800 mb-2 text-sm">💡 核心洞察</div>
                <div className="text-xs text-orange-700">
                  • <strong>现实场景</strong>中σ²通常未知，16.7节更实用<br/>
                  • <strong>t分布</strong>考虑了用s估计σ带来的额外不确定性<br/>
                  • <strong>厚尾现象</strong>使得小样本时置信区间更宽<br/>
                  • <strong>大样本</strong>（n&gt;30）时t分布≈正态分布<br/>
                  • <strong>公式36</strong>：样本方差除以n-1是无偏估计的关键
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch15" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第15章 蒙特卡洛模拟
          </Link>
          <Link href="/book5/ch17" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            第17章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
