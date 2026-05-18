'use client';
import Link from 'next/link';
import BayesTheoremIrisPlay from '@/components/books/book5/viz/BayesTheoremIrisPlay';
import LikelihoodPDFPlay from '@/components/books/book5/viz/LikelihoodPDFPlay';
import PriorProbabilityPlay from '@/components/books/book5/viz/PriorProbabilityPlay';
import JointProbabilityPlay from '@/components/books/book5/viz/JointProbabilityPlay';
import EvidenceFactorPlay from '@/components/books/book5/viz/EvidenceFactorPlay';
import PosteriorProbabilityPlay from '@/components/books/book5/viz/PosteriorProbabilityPlay';

export default function Chapter18() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">第18章 贝叶斯分类</h1>
          <p className="text-xl text-purple-100">Bayesian Classification</p>
          <p className="text-lg text-purple-200 mt-4">
            最大化后验概率，利用花萼长度分类鸢尾花
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Quote */}
        <div className="mb-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 border-l-4 border-purple-400">
          <div className="flex items-start gap-4">
            <span className="text-4xl">📜</span>
            <div>
              <p className="text-lg text-slate-700 italic mb-2">
                "我们认为用最简单的假设来解释现象是一个很好的原则。"
              </p>
              <p className="text-sm text-slate-600 italic mb-2">
                "We consider it a good principle to explain the phenomena by the simplest hypothesis possible."
              </p>
              <p className="text-sm text-slate-500">
                —— 托勒密 (Ptolemy) | 数学家、天文学家、地心说提出者 | 100 ~ 170
              </p>
            </div>
          </div>
        </div>

        {/* Python Tools */}
        <div className="mb-12 bg-slate-800 rounded-xl p-6">
          <h3 className="text-white font-bold mb-4 text-lg">🐍 Python工具箱</h3>
          <div className="space-y-2 text-slate-200 text-sm font-mono">
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">matplotlib.pyplot.fill_between()</code>
                <span className="text-slate-400 ml-2">区域填充颜色</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">seaborn.kdeplot()</code>
                <span className="text-slate-400 ml-2">绘制KDE概率密度估计曲线</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">statsmodels.api.nonparametric.KDEUnivariate()</code>
                <span className="text-slate-400 ml-2">构造一元KDE</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">statsmodels.nonparametric.kde.kernel_switch()</code>
                <span className="text-slate-400 ml-2">更换核函数</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">statsmodels.nonparametric.kernel_density.KDEMultivariate()</code>
                <span className="text-slate-400 ml-2">构造多元KDE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 18.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              18.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">贝叶斯定理：分类鸢尾花</h2>
              <p className="text-slate-500">Bayes Theorem: Classifying Iris Flowers</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本章和下一章和读者探讨采用<strong className="text-purple-600">贝叶斯定理对鸢尾花数据分类</strong>。
              本章采用鸢尾花数据中的<strong>花萼长度</strong>作为研究对象，
              利用<strong>KDE生成概率密度函数</strong>，预测鸢尾花分类。
            </p>
          </div>

          {/* Classification Steps */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📋 使用贝叶斯定理进行分类的一般步骤</h3>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-white rounded-lg p-3">
                <span className="flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full font-bold text-sm flex-shrink-0">1</span>
                <div className="text-sm text-blue-900">
                  <strong>收集数据，并提取特征</strong>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white rounded-lg p-3">
                <span className="flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full font-bold text-sm flex-shrink-0">2</span>
                <div className="text-sm text-blue-900">
                  <strong>计算先验概率</strong> — 对于每个类别，计算其在所有样本中出现的概率
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white rounded-lg p-3">
                <span className="flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full font-bold text-sm flex-shrink-0">3</span>
                <div className="text-sm text-blue-900">
                  <strong>计算条件概率</strong> — 对于每个特征，计算它在每个类别下的概率（似然）
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white rounded-lg p-3">
                <span className="flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full font-bold text-sm flex-shrink-0">4</span>
                <div className="text-sm text-blue-900">
                  <strong>计算后验概率</strong> — 根据贝叶斯定理，计算给定特征下，每个类别出现的概率
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white rounded-lg p-3">
                <span className="flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full font-bold text-sm flex-shrink-0">5</span>
                <div className="text-sm text-blue-900">
                  <strong>判定分类</strong> — 根据后验概率的大小判定分类
                </div>
              </div>
            </div>

            <div className="mt-4 bg-cyan-100 rounded-lg p-3 text-xs text-cyan-800">
              <strong>实现算法：</strong><br/>
              具体实现过程中，可以使用不同的算法来计算条件概率和后验概率，
              如<strong>朴素贝叶斯算法</strong>、<strong>高斯朴素贝叶斯算法</strong>等。
              同时，为了避免过拟合和欠拟合问题，我们还需要使用<strong>交叉验证</strong>、<strong>平滑</strong>等技术来提高分类器的性能。
            </div>
          </div>

          {/* Bayes Theorem Section */}
          <div className="mb-10">
            <h3 className="text-xl font-bold text-purple-700 mb-4">🔔 贝叶斯定理</h3>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-slate-600">
                为了帮助大家理解贝叶斯分类，我们首先<strong>回忆贝叶斯定理</strong>。
              </p>
              <p className="text-slate-600">
                大家知道鸢尾花数据分为三类—— <strong>setosa</strong>、<strong>versicolour</strong>、<strong>virginica</strong>。
                我们分别用 <strong>C₁</strong>、<strong>C₂</strong>、<strong>C₃</strong> 作为标签代表这三类鸢尾花。
              </p>
              <p className="text-slate-600">
                对于鸢尾花分类问题，贝叶斯定理可以按如下方式表达：
              </p>
            </div>

            {/* Formula 1 */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300 mb-6">
              <h4 className="text-lg font-bold text-purple-800 mb-4">📐 公式1：贝叶斯定理（鸢尾花分类形式）</h4>
              
              <div className="bg-white rounded-xl p-5">
                <div className="font-mono text-center text-sm space-y-3">
                  <div className="text-lg">
                    f<sub>Y|X</sub>(C<sub>k</sub>|x) = f<sub>X,Y</sub>(x,C<sub>k</sub>) / f<sub>X</sub>(x)
                  </div>
                  
                  <div className="text-slate-400">或者展开为</div>
                  
                  <div className="text-base">
                    f<sub>Y|X</sub>(C<sub>k</sub>|x) = [f<sub>X|Y</sub>(x|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)] / f<sub>X</sub>(x)
                  </div>
                </div>

                <div className="mt-4 bg-purple-50 rounded p-3 text-xs text-purple-700">
                  其中，<strong>X</strong>代表鸢尾花花萼长度的<strong>连续随机变量</strong>，<br/>
                  <strong>Y</strong>代表分类的<strong>离散随机变量</strong>，Y的取值为 C₁、C₂、C₃。
                </div>
              </div>
            </div>

            {/* Terminology Explanation */}
            <div className="mb-8">
              <h4 className="font-bold text-slate-700 mb-3">📚 术语解释</h4>
              
              <div className="space-y-3">
                <div className="bg-pink-50 rounded-lg p-4 border-l-4 border-pink-400">
                  <div className="font-bold text-pink-800 mb-1">
                    f<sub>Y|X</sub>(C<sub>k</sub>|x) — 后验概率 (Posterior)
                  </div>
                  <div className="text-sm text-pink-700">
                    又叫<strong>成员值 (membership score)</strong>。<br/>
                    在给定任意花萼长度x的条件下，比较三个后验概率 f<sub>Y|X</sub>(C₁|x)、f<sub>Y|X</sub>(C₂|x)、f<sub>Y|X</sub>(C₃|x) 大小，
                    可以作为判定鸢尾花分类的依据。
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                  <div className="font-bold text-blue-800 mb-1">
                    f<sub>X|Y</sub>(x|C<sub>k</sub>) — 似然概率 (Likelihood)
                  </div>
                  <div className="text-sm text-blue-700">
                    <strong>白话解释</strong>：给定类别C<sub>k</sub>中x出现的可能性。<br/>
                    比如，给定鸢尾花为setosa，花萼长度为10 cm的可能性可以写成 f<sub>X|Y</sub>(10|Setosa)。
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-1">
                    p<sub>Y</sub>(C<sub>k</sub>) — 先验概率 (Prior)
                  </div>
                  <div className="text-sm text-green-700">
                    表达样本集合中C<sub>k</sub> (k=1,2,3) 类样本占比。<br/>
                    注意，p<sub>Y</sub>(C<sub>k</sub>)为<strong>概率质量函数</strong>；这是因为随机变量Y为离散随机变量，取值为 Y=C₁, C₂, C₃。
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-400">
                  <div className="font-bold text-purple-800 mb-1">
                    f<sub>X,Y</sub>(x,C<sub>k</sub>) — 联合概率 (Joint)
                  </div>
                  <div className="text-sm text-purple-700">
                    也可以记做 f<sub>X∩Y</sub>(x∩C<sub>k</sub>)。
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-400">
                  <div className="font-bold text-amber-800 mb-1">
                    f<sub>X</sub>(x) — 证据因子 (Evidence)
                  </div>
                  <div className="text-sm text-amber-700">
                    也叫证据。证据因子和分类无关，仅代表鸢尾花花萼长度X的概率分布情况。<br/>
                    在公式(1)中，证据因子f<sub>X</sub>(x)对联合概率f<sub>X,Y</sub>(x,C<sub>k</sub>)进行<strong>归一化(normalization)</strong>处理。<br/>
                    本章假设 f<sub>X</sub>(x) &gt; 0。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BayesTheoremIrisPlay />

          {/* Figure 1 Description */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="font-bold text-cyan-800 mb-2">图1：利用贝叶斯定理，以花萼长度作为特征对鸢尾花进行分类</h4>
                <div className="text-cyan-900/80 text-sm space-y-2">
                  <div className="bg-cyan-100 rounded p-3">
                    图1<strong>可视化三分类问题中的贝叶斯定理</strong>。
                  </div>
                  <div className="bg-blue-100 rounded p-3 text-xs">
                    下面，我们逐一讲解上述不同的概率，以及它们如何帮助我们完成鸢尾花分类。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 18.1 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">贝叶斯分类流程</div>
                <div className="text-xs text-slate-600">
                  • 步骤1：收集数据，提取特征<br/>
                  • 步骤2：计算先验概率<br/>
                  • 步骤3：计算条件概率（似然）<br/>
                  • 步骤4：计算后验概率<br/>
                  • 步骤5：判定分类
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">五个核心概率</div>
                <div className="text-xs text-slate-600">
                  • <strong>后验</strong>：分类依据<br/>
                  • <strong>似然</strong>：给定类别的可能性<br/>
                  • <strong>先验</strong>：类别占比<br/>
                  • <strong>联合</strong>：似然×先验<br/>
                  • <strong>证据</strong>：归一化因子
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-purple-700">
                • <strong>公式1</strong>：贝叶斯定理完整形式<br/>
                • <strong>图1</strong>：三分类问题可视化<br/>
                • <strong>KDE应用</strong>：利用第17章的KDE估计似然概率<br/>
                • <strong>分类标准</strong>：最大后验概率→分类结果<br/>
                • <strong>离散+连续</strong>：Y离散（类别），X连续（花萼长度）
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

        {/* Section 18.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              18.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">似然概率：给定分类条件下的概率密度</h2>
              <p className="text-slate-500">Likelihood: PDF under Given Classification</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-blue-600">似然概率 f<sub>X|Y</sub>(x|C<sub>k</sub>)</strong> 本身是<strong>条件概率</strong>，
              它描述的是给定类别 <strong>Y = C<sub>k</sub></strong> 中 <strong>X = x</strong> 出现的可能性。
            </p>
            <p className="text-slate-600">
              注意，本章中 <strong>f<sub>X|Y</sub>(x|C<sub>k</sub>)</strong> 为<strong>概率密度函数 PDF</strong>。
            </p>
          </div>

          {/* Figure 2 Description */}
          <div className="mb-8 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-5 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-3">📊 图2：三个似然概率 PDF 曲线</h3>
            
            <div className="bg-white rounded-xl p-4 space-y-3">
              <div className="text-sm text-cyan-700">
                图2 (a)、(b)、(c) 分别展示 <strong>f<sub>X|Y</sub>(x|C₁)</strong>、
                <strong>f<sub>X|Y</sub>(x|C₂)</strong>、<strong>f<sub>X|Y</sub>(x|C₃)</strong> 三个似然概率 PDF 曲线。
              </div>
              
              <div className="bg-cyan-50 rounded p-3 text-xs text-cyan-800">
                <strong>KDE估计</strong>：这三条概率密度曲线采用<strong>高斯 KDE 估计</strong>得到。
              </div>
            </div>
          </div>

          {/* Detailed Explanation */}
          <div className="mb-8 space-y-4">
            <div className="bg-blue-50 rounded-lg p-5 border-l-4 border-blue-400">
              <h4 className="font-bold text-blue-800 mb-2">f<sub>X|Y</sub>(x|C₁) — Setosa类的似然概率</h4>
              <div className="text-sm text-blue-700">
                在鸢尾花数据集所有<strong>150个样本数据</strong>中，如果我们<strong>只分析标签为 C₁ (Setosa) 的50个样本</strong>的话，
                <strong>f<sub>X|Y</sub>(x|C₁)</strong>就是这<strong>50个样本数据</strong>得到花萼长度的概率密度函数 PDF。
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-5 border-l-4 border-green-400">
              <h4 className="font-bold text-green-800 mb-2">f<sub>X|Y</sub>(x|C₂) — Versicolor类的似然概率</h4>
              <div className="text-sm text-green-700">
                <strong>f<sub>X|Y</sub>(x|C₂)</strong> 代表给定鸢尾花分类为 <strong>C₂ (Versicolour)</strong>，
                花萼长度的概率密度函数。
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-5 border-l-4 border-purple-400">
              <h4 className="font-bold text-purple-800 mb-2">f<sub>X|Y</sub>(x|C₃) — Virginica类的似然概率</h4>
              <div className="text-sm text-purple-700">
                同理，<strong>f<sub>X|Y</sub>(x|C₃)</strong> 代表给定鸢尾花分类为 <strong>C₃ (Virginica)</strong>，
                花萼长度的概率密度函数。
              </div>
            </div>

            <div className="bg-cyan-50 rounded-lg p-5 border-l-4 border-cyan-400">
              <h4 className="font-bold text-cyan-800 mb-2">图2 (d) — 三条曲线对比</h4>
              <div className="text-sm text-cyan-700">
                图2 (d) <strong>比较 f<sub>X|Y</sub>(x|C₁)、f<sub>X|Y</sub>(x|C₂)、f<sub>X|Y</sub>(x|C₃) 三条曲线</strong>。
              </div>
            </div>
          </div>

          {/* Important Property */}
          <div className="mb-8 bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl p-6 border-2 border-amber-400">
            <div className="flex items-start gap-3">
              <span className="text-3xl">⚠️</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2 text-lg">重要性质：面积为1</h4>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-mono text-center text-lg mb-3">
                    ∫<sub>-∞</sub><sup>+∞</sup> f<sub>X|Y</sub>(x|C<sub>k</sub>)dx = 1
                  </div>
                  <div className="text-sm text-amber-800">
                    注意，<strong>f<sub>X|Y</sub>(x|C<sub>k</sub>)</strong> 和横轴包裹的<strong>面积为1</strong>。
                  </div>
                </div>
                <div className="mt-3 text-xs text-amber-700">
                  这是因为似然概率是<strong>条件概率密度函数</strong>，在给定类别的条件下，
                  所有可能的x值的概率密度积分必须为1。
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <LikelihoodPDFPlay />

          {/* Figure 2 Analysis */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📈</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">图2分析：三个似然概率的特征</h4>
                <div className="text-blue-900/80 text-sm space-y-2">
                  <div className="bg-blue-100 rounded p-3">
                    <strong>图2 (a)</strong>：f<sub>X|Y</sub>(x|C₁) — Setosa类<br/>
                    • 峰值位于 x ≈ 5.0 cm<br/>
                    • 分布较窄，说明Setosa的花萼长度比较集中<br/>
                    • 主要分布在 4.3 - 5.8 cm 范围
                  </div>
                  <div className="bg-green-100 rounded p-3">
                    <strong>图2 (b)</strong>：f<sub>X|Y</sub>(x|C₂) — Versicolor类<br/>
                    • 峰值位于 x ≈ 5.9 cm<br/>
                    • 分布较宽，变异性较大<br/>
                    • 主要分布在 4.9 - 7.0 cm 范围
                  </div>
                  <div className="bg-purple-100 rounded p-3">
                    <strong>图2 (c)</strong>：f<sub>X|Y</sub>(x|C₃) — Virginica类<br/>
                    • 峰值位于 x ≈ 6.6 cm<br/>
                    • 分布最宽，Virginica花萼长度跨度最大<br/>
                    • 主要分布在 4.9 - 7.9 cm 范围
                  </div>
                  <div className="bg-cyan-100 rounded p-3">
                    <strong>图2 (d)</strong>：三条曲线对比<br/>
                    • 三条曲线有<strong>明显的分离趋势</strong><br/>
                    • 但也存在<strong>重叠区域</strong>，这导致分类不确定性<br/>
                    • Setosa与其他两类分离最明显<br/>
                    • Versicolor和Virginica有较大重叠
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* KDE Connection */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🔗 与第17章KDE的联系</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700">
                <strong>第17章的KDE技术在这里得到应用！</strong>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-3 text-xs">
                  <div className="font-bold text-teal-700 mb-2">第17章：KDE原理</div>
                  <div className="text-teal-600">
                    • 学习高斯核密度估计<br/>
                    • 带宽h的选择<br/>
                    • 从数据估计PDF<br/>
                    • 非参数方法
                  </div>
                </div>
                <div className="bg-cyan-50 rounded p-3 text-xs">
                  <div className="font-bold text-cyan-700 mb-2">第18章：KDE应用</div>
                  <div className="text-cyan-600">
                    • 对每个类别分别做KDE<br/>
                    • 得到似然概率PDF<br/>
                    • 用于贝叶斯分类<br/>
                    • 实战应用
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
                <strong>具体步骤：</strong><br/>
                1. 将150个样本按类别分成3组（各50个）<br/>
                2. 对C₁类的50个样本做KDE → f<sub>X|Y</sub>(x|C₁)<br/>
                3. 对C₂类的50个样本做KDE → f<sub>X|Y</sub>(x|C₂)<br/>
                4. 对C₃类的50个样本做KDE → f<sub>X|Y</sub>(x|C₃)<br/>
                5. 三条曲线独立估计，每条面积都为1
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 18.2 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">似然概率定义</div>
                <div className="text-xs text-slate-600">
                  • 条件概率密度函数<br/>
                  • 给定类别下x的可能性<br/>
                  • 采用KDE估计<br/>
                  • 面积为1
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">三条曲线特征</div>
                <div className="text-xs text-slate-600">
                  • C₁峰值~5.0 cm（最短）<br/>
                  • C₂峰值~5.9 cm（中等）<br/>
                  • C₃峰值~6.6 cm（最长）<br/>
                  • 有重叠→分类不确定性
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-blue-700">
                • <strong>图2 (a)(b)(c)</strong>：三个类别的似然概率分别展示<br/>
                • <strong>图2 (d)</strong>：三条曲线对比，看出分离和重叠<br/>
                • <strong>KDE应用</strong>：第17章工具的实战<br/>
                • <strong>独立估计</strong>：每个类别单独做KDE，互不影响<br/>
                • <strong>分类依据</strong>：似然概率是贝叶斯分类的重要组成部分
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

        {/* Section 18.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              18.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">先验概率：鸢尾花分类占比</h2>
              <p className="text-slate-500">Prior Probability: Class Proportions</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-green-600">先验概率 p<sub>Y</sub>(C<sub>k</sub>)</strong> 描述的是
              <strong>样本集合中 C<sub>k</sub> 类样本占比</strong>。
            </p>
            <p className="text-slate-600">
              由于 <strong>Y</strong> 为<strong>离散随机变量</strong>，因此我们采用<strong>概率质量函数</strong>。
            </p>
          </div>

          {/* Formula 2 */}
          <div className="mb-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📐 公式2：先验概率计算公式</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="font-mono text-center text-lg">
                p<sub>Y</sub>(C<sub>k</sub>) = count(C<sub>k</sub>) / count(total), k = 1,2,3
              </div>

              <div className="bg-green-50 rounded p-4 text-sm text-green-800">
                <strong>其中：</strong><br/>
                • <code className="bg-white px-2 py-1 rounded">count()</code> 为<strong>计数运算符</strong><br/>
                • <code className="bg-white px-2 py-1 rounded">count(C<sub>k</sub>)</code> 计算标签样本空间 Ω 中 C<sub>k</sub> 类样本数据数量<br/>
                • <code className="bg-white px-2 py-1 rounded">count(total)</code> 为总样本数
              </div>
            </div>
          </div>

          {/* Formula 3 - Iris Data */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🌸 公式3：鸢尾花数据的先验概率</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="text-sm text-blue-700 mb-4">
                如<strong>图3</strong>所示，对于鸢尾花数据，每一类标签的样本数据都是<strong>50</strong>，<br/>
                因此三类标签的先验概率都是<strong>1/3</strong>：
              </div>

              <div className="font-mono text-center text-lg mb-4">
                p<sub>Y</sub>(C<sub>k</sub>) = 50/150 = 1/3, k = 1,2,3
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-red-50 rounded p-3 text-center">
                  <div className="font-bold text-red-700 mb-1">p<sub>Y</sub>(C₁) = 1/3</div>
                  <div className="text-xs text-red-600">Setosa: 50/150</div>
                </div>
                <div className="bg-green-50 rounded p-3 text-center">
                  <div className="font-bold text-green-700 mb-1">p<sub>Y</sub>(C₂) = 1/3</div>
                  <div className="text-xs text-green-600">Versicolor: 50/150</div>
                </div>
                <div className="bg-purple-50 rounded p-3 text-center">
                  <div className="font-bold text-purple-700 mb-1">p<sub>Y</sub>(C₃) = 1/3</div>
                  <div className="text-xs text-purple-600">Virginica: 50/150</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <PriorProbabilityPlay />

          {/* Figure 3 Analysis */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">图3：150个样本数据三类的频数和先验概率</h4>
                <div className="text-green-900/80 text-sm space-y-2">
                  <div className="bg-green-100 rounded p-3">
                    <strong>左图：频数(Count)</strong><br/>
                    • C₁ (Setosa)：50个样本<br/>
                    • C₂ (Versicolor)：50个样本<br/>
                    • C₃ (Virginica)：50个样本<br/>
                    • 总计：150个样本
                  </div>
                  <div className="bg-emerald-100 rounded p-3">
                    <strong>右图：先验概率 p<sub>Y</sub>(C<sub>k</sub>)</strong><br/>
                    • C₁：1/3 ≈ 0.333<br/>
                    • C₂：1/3 ≈ 0.333<br/>
                    • C₃：1/3 ≈ 0.333<br/>
                    • 总和：1.0（归一化）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PMF vs PDF */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🔍 PMF vs PDF：为什么先验是概率质量函数？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-amber-50 rounded p-4 border-l-4 border-amber-400">
                  <div className="font-bold text-amber-800 mb-2">先验概率 p<sub>Y</sub>(C<sub>k</sub>)</div>
                  <div className="text-sm text-amber-700 space-y-1">
                    • <strong>类型</strong>：概率质量函数 PMF<br/>
                    • <strong>原因</strong>：Y是离散随机变量<br/>
                    • <strong>取值</strong>：Y ∈ {'{C₁, C₂, C₃}'}<br/>
                    • <strong>性质</strong>：Σ p<sub>Y</sub>(C<sub>k</sub>) = 1<br/>
                    • <strong>值</strong>：概率值，范围[0,1]
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4 border-l-4 border-blue-400">
                  <div className="font-bold text-blue-800 mb-2">似然概率 f<sub>X|Y</sub>(x|C<sub>k</sub>)</div>
                  <div className="text-sm text-blue-700 space-y-1">
                    • <strong>类型</strong>：概率密度函数 PDF<br/>
                    • <strong>原因</strong>：X是连续随机变量<br/>
                    • <strong>取值</strong>：X ∈ ℝ（花萼长度）<br/>
                    • <strong>性质</strong>：∫ f<sub>X|Y</sub>(x|C<sub>k</sub>)dx = 1<br/>
                    • <strong>值</strong>：密度值，可以&gt;1
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-3 text-xs text-amber-800">
                <strong>关键区别：</strong><br/>
                • <strong>先验概率</strong>是真正的概率（PMF），因为类别是离散的<br/>
                • <strong>似然概率</strong>是概率密度（PDF），因为花萼长度是连续的<br/>
                • 两者在贝叶斯公式中相乘得到联合概率密度
              </div>
            </div>
          </div>

          {/* Balanced vs Imbalanced */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">⚖️ 均衡数据集 vs 不均衡数据集</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">鸢尾花数据（均衡）</div>
                  <div className="text-xs text-purple-600 space-y-1">
                    • C₁: 50样本，p=1/3<br/>
                    • C₂: 50样本，p=1/3<br/>
                    • C₃: 50样本，p=1/3<br/>
                    • <strong>特点</strong>：三类样本数相等<br/>
                    • <strong>优点</strong>：无偏，公平
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-700 mb-2 text-sm">假设不均衡数据</div>
                  <div className="text-xs text-pink-600 space-y-1">
                    • C₁: 100样本，p=0.5<br/>
                    • C₂: 30样本，p=0.15<br/>
                    • C₃: 70样本，p=0.35<br/>
                    • <strong>特点</strong>：类别样本数不等<br/>
                    • <strong>影响</strong>：先验有偏向
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>先验概率的作用：</strong><br/>
                • 反映数据集的<strong>类别分布</strong><br/>
                • 影响<strong>分类决策</strong>：样本多的类别先验高，更容易被分类为该类<br/>
                • <strong>均衡数据集</strong>：先验对三类一视同仁（都是1/3）<br/>
                • <strong>不均衡数据集</strong>：先验会偏向样本多的类别
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 18.3 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">先验概率定义</div>
                <div className="text-xs text-slate-600">
                  • 样本集合中类别占比<br/>
                  • 概率质量函数PMF<br/>
                  • Y是离散随机变量<br/>
                  • 计算：count(C<sub>k</sub>)/count(total)
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-emerald-700 mb-2">鸢尾花数据</div>
                <div className="text-xs text-slate-600">
                  • 总样本：150个<br/>
                  • 每类：50个（均衡）<br/>
                  • 先验：都是1/3<br/>
                  • 无偏分类
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
              <div className="font-bold text-green-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-green-700">
                • <strong>公式2</strong>：通用先验概率计算公式<br/>
                • <strong>公式3</strong>：鸢尾花数据的具体值（1/3）<br/>
                • <strong>图3</strong>：频数和先验概率的视觉对比<br/>
                • <strong>PMF vs PDF</strong>：离散vs连续的关键区别<br/>
                • <strong>均衡数据</strong>：先验对所有类别一视同仁<br/>
                • <strong>归一化性质</strong>：Σ p<sub>Y</sub>(C<sub>k</sub>) = 1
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

        {/* Section 18.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              18.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">联合概率：可以作为分类标准</h2>
              <p className="text-slate-500">Joint Probability: Can Be Used as Classification Criterion</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-purple-600">联合概率 f<sub>X,Y</sub>(x,C<sub>k</sub>)</strong> 描述事件 
              <strong>Y = C<sub>k</sub></strong> 和事件 <strong>X = x</strong> <strong>同时发生</strong>的可能性。
            </p>
            <p className="text-slate-600">
              比如，花萼长度为 <strong>x = 5.6 cm</strong> 且鸢尾花分类为 <strong>Y = C₁ (Setosa)</strong> 的可能性
              可以用 <strong>f<sub>X,Y</sub>(5.6, C₁)</strong> 表达。
            </p>
            <p className="text-amber-600 font-bold">
              注意，f<sub>X,Y</sub>(x,C<sub>k</sub>) 也是<strong>概率密度函数 PDF</strong>，并不是"概率"。
            </p>
          </div>

          {/* Formula 4 */}
          <div className="mb-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📐 公式4：联合概率计算公式</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                根据贝叶斯定理，联合概率 f<sub>X,Y</sub>(x,C<sub>k</sub>) 可以通过
                <strong>似然概率</strong> f<sub>X|Y</sub>(x|C<sub>k</sub>) 和 <strong>先验概率</strong> p<sub>Y</sub>(C<sub>k</sub>) 
                <strong>相乘</strong>得到：
              </div>

              <div className="font-mono text-center text-lg bg-purple-50 rounded p-4">
                f<sub>X,Y</sub>(x,C<sub>k</sub>) = f<sub>X|Y</sub>(x|C<sub>k</sub>) × p<sub>Y</sub>(C<sub>k</sub>)
              </div>

              <div className="bg-pink-50 rounded p-3 text-xs text-pink-800">
                <strong>简单理解：</strong><br/>
                • <strong>联合概率</strong> = <strong>似然概率</strong> × <strong>先验概率</strong><br/>
                • 将似然概率曲线按先验概率缩放<br/>
                • 对于鸢尾花数据：联合 = 似然 × (1/3)
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <JointProbabilityPlay />

          {/* Figure 4 Analysis */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">图4：先验概率和联合概率的关系</h4>
                <div className="text-purple-900/80 text-sm space-y-2">
                  <div className="bg-purple-100 rounded p-3">
                    <strong>图4 (a)(b)(c)</strong>：分别展示 f<sub>X,Y</sub>(x,C₁)、f<sub>X,Y</sub>(x,C₂)、f<sub>X,Y</sub>(x,C₃) 三个联合概率 PDF 曲线。<br/>
                    这三幅图还展示从<strong>似然概率</strong> f<sub>X|Y</sub>(x|C<sub>k</sub>) 到<strong>联合概率</strong> f<sub>X,Y</sub>(x,C<sub>k</sub>) 的<strong>缩放过程</strong>。
                  </div>
                  <div className="bg-pink-100 rounded p-3 text-xs">
                    <strong>图4 (d)</strong>：比较 f<sub>X,Y</sub>(x,C₁)、f<sub>X,Y</sub>(x,C₂)、f<sub>X,Y</sub>(x,C₃) 三个联合概率 PDF 曲线，
                    即"<strong>似然概率 × 先验概率</strong>"。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Area Property */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <div className="flex items-start gap-3">
              <span className="text-3xl">📐</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2 text-lg">面积性质对比</h4>
                <div className="bg-white rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded p-3">
                      <div className="font-bold text-blue-700 mb-2">似然概率 f<sub>X|Y</sub>(x|C<sub>k</sub>)</div>
                      <div className="text-sm text-blue-600">
                        ∫ f<sub>X|Y</sub>(x|C<sub>k</sub>)dx = <strong className="text-lg">1</strong>
                      </div>
                      <div className="text-xs text-blue-600 mt-1">
                        面积为1（条件概率密度）
                      </div>
                    </div>
                    <div className="bg-purple-50 rounded p-3">
                      <div className="font-bold text-purple-700 mb-2">联合概率 f<sub>X,Y</sub>(x,C<sub>k</sub>)</div>
                      <div className="text-sm text-purple-600">
                        ∫ f<sub>X,Y</sub>(x,C<sub>k</sub>)dx = <strong className="text-lg">p<sub>Y</sub>(C<sub>k</sub>) = 1/3</strong>
                      </div>
                      <div className="text-xs text-purple-600 mt-1">
                        面积为先验概率（缩放后）
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-amber-700">
                  <strong>缩放关系：</strong><br/>
                  • 似然概率和横轴包裹的<strong>面积为1</strong><br/>
                  • 联合概率和横轴包裹的<strong>面积为p<sub>Y</sub>(C<sub>k</sub>)</strong><br/>
                  • 对鸢尾花数据：联合概率面积 = 1/3
                </div>
              </div>
            </div>
          </div>

          {/* Classification Criterion */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🎯 联合概率可以作为分类标准</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700">
                实际上，<strong>这三条曲线的高低已经可以用来作为分类标准</strong>，这是本章后续要介绍的内容。
              </div>

              <div className="bg-green-50 rounded p-4">
                <div className="font-bold text-green-800 mb-2">分类规则：</div>
                <div className="font-mono text-center text-sm bg-white rounded p-3">
                  ŷ = argmax<sub>k</sub> f<sub>X,Y</sub>(x,C<sub>k</sub>)
                </div>
                <div className="text-xs text-green-700 mt-2">
                  给定花萼长度x，选择使<strong>联合概率最大</strong>的类别C<sub>k</sub>作为分类结果。
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-3 text-xs">
                <div className="bg-red-50 rounded p-3">
                  <div className="font-bold text-red-700 mb-1">如果 f<sub>X,Y</sub>(x,C₁) 最大</div>
                  <div className="text-red-600">→ 分类为 C₁ (Setosa)</div>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <div className="font-bold text-green-700 mb-1">如果 f<sub>X,Y</sub>(x,C₂) 最大</div>
                  <div className="text-green-600">→ 分类为 C₂ (Versicolor)</div>
                </div>
                <div className="bg-purple-50 rounded p-3">
                  <div className="font-bold text-purple-700 mb-1">如果 f<sub>X,Y</sub>(x,C₃) 最大</div>
                  <div className="text-purple-600">→ 分类为 C₃ (Virginica)</div>
                </div>
              </div>

              <div className="bg-emerald-100 rounded p-3 text-xs text-emerald-800">
                <strong>优势：</strong><br/>
                • 不需要计算<strong>证据因子</strong> f<sub>X</sub>(x)<br/>
                • 不需要<strong>归一化</strong>处理<br/>
                • 直接比较联合概率的大小即可<br/>
                • 计算简单，效率高
              </div>
            </div>
          </div>

          {/* Scaling Process */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">🔄 缩放过程详解</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700">
                图4 (a)(b)(c) 展示了从似然概率到联合概率的<strong>缩放过程</strong>：
              </div>

              <div className="grid md:grid-cols-3 gap-3 text-xs">
                <div className="bg-cyan-50 rounded p-3">
                  <div className="font-bold text-cyan-700 mb-2">步骤1：似然概率</div>
                  <div className="text-cyan-600">
                    • 每个类别的KDE曲线<br/>
                    • 面积 = 1<br/>
                    • 高度较高
                  </div>
                </div>
                <div className="bg-blue-50 rounded p-3">
                  <div className="font-bold text-blue-700 mb-2">步骤2：乘以先验</div>
                  <div className="text-blue-600">
                    • 乘以p<sub>Y</sub>(C<sub>k</sub>) = 1/3<br/>
                    • 缩放因子<br/>
                    • 曲线向下压缩
                  </div>
                </div>
                <div className="bg-purple-50 rounded p-3">
                  <div className="font-bold text-purple-700 mb-2">步骤3：联合概率</div>
                  <div className="text-purple-600">
                    • 得到联合概率曲线<br/>
                    • 面积 = 1/3<br/>
                    • 高度降低
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-3 text-xs text-cyan-800">
                <strong>视觉效果：</strong><br/>
                在图4 (a)(b)(c)中，可以看到<strong>虚线</strong>（似然概率）和<strong>实线</strong>（联合概率）的对比，
                实线是虚线按1/3缩放后的结果。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 18.4 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">联合概率定义</div>
                <div className="text-xs text-slate-600">
                  • X=x 和 Y=C<sub>k</sub> 同时发生<br/>
                  • 也是概率密度函数PDF<br/>
                  • 计算：似然 × 先验<br/>
                  • 面积：p<sub>Y</sub>(C<sub>k</sub>) = 1/3
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">分类标准</div>
                <div className="text-xs text-slate-600">
                  • 比较三条联合曲线高低<br/>
                  • argmax<sub>k</sub> f<sub>X,Y</sub>(x,C<sub>k</sub>)<br/>
                  • 不需证据因子<br/>
                  • 不需归一化
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-purple-700">
                • <strong>公式4</strong>：联合 = 似然 × 先验<br/>
                • <strong>图4 (a)(b)(c)</strong>：缩放过程可视化<br/>
                • <strong>图4 (d)</strong>：三条联合曲线对比<br/>
                • <strong>面积变化</strong>：从1缩放到1/3<br/>
                • <strong>分类依据</strong>：联合概率可直接用于分类<br/>
                • <strong>计算优势</strong>：跳过归一化步骤
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch17" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第17章 概率密度估计
          </Link>
          <Link href="/book5/ch19" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            第19章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
