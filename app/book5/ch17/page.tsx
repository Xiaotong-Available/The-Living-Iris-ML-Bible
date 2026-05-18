'use client';
import Link from 'next/link';
import DensityEstimationIntroPlay from '@/components/books/book5/viz/DensityEstimationIntroPlay';
import KDEPrinciplePlay from '@/components/books/book5/viz/KDEPrinciplePlay';
import BandwidthImpactPlay from '@/components/books/book5/viz/BandwidthImpactPlay';
import KernelFunctionsPlay from '@/components/books/book5/viz/KernelFunctionsPlay';
import BivariateKDEPlay from '@/components/books/book5/viz/BivariateKDEPlay';

export default function Chapter17() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-teal-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第17章 概率密度估计
          </h1>
          <p className="text-xl text-teal-100 mb-2">Probability Density Estimation</p>
          <p className="text-lg text-teal-200">
            核密度估计就是若干概率密度函数加权叠合
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Quote */}
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border-l-4 border-teal-400 rounded-r-xl p-6 mb-12">
          <div className="flex items-start gap-3">
            <span className="text-3xl">💭</span>
            <div>
              <p className="text-slate-700 mb-2">
                大自然是一个无限的球体，其中心无处不在，圆周无处可寻。
              </p>
              <p className="text-slate-600 text-sm italic mb-3">
                Nature is an infinite sphere of which the center is everywhere and the circumference nowhere.
              </p>
              <p className="text-slate-500 text-sm">
                —— <strong>布莱兹·帕斯卡</strong> (Blaise Pascal)<br/>
                法国哲学家、科学家 | 1623 ~ 1662
              </p>
            </div>
          </div>
        </div>

        {/* Python Toolbox */}
        <div className="bg-slate-800 rounded-xl p-6 mb-12">
          <h3 className="text-white text-lg font-bold mb-4">🐍 Python工具箱</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">matplotlib.pyplot.fill_between()</code>
              <p className="text-slate-300 text-xs mt-1">区域填充颜色</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">seaborn.kdeplot()</code>
              <p className="text-slate-300 text-xs mt-1">绘制KDE概率密度估计曲线</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">sklearn.neighbors.KernelDensity()</code>
              <p className="text-slate-300 text-xs mt-1">概率密度估计函数</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">statsmodels.api.nonparametric.KDEUnivariate()</code>
              <p className="text-slate-300 text-xs mt-1">构造一元KDE</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">statsmodels.nonparametric.kde.kernel_switch()</code>
              <p className="text-slate-300 text-xs mt-1">更换核函数</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">statsmodels.nonparametric.kernel_density.KDEMultivariate()</code>
              <p className="text-slate-300 text-xs mt-1">构造多元KDE</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 17.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              17.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">概率密度估计：从直方图说起</h2>
              <p className="text-slate-500">Probability Density Estimation: Starting from Histogram</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              简单来说，<strong className="text-teal-600">概率密度估计</strong> (probability density estimation) 就是<br/>
              寻找合适的随机变量<strong>概率密度函数</strong>，使其<strong>尽量贴合样本数据分布情况</strong>。
            </p>
          </div>

          {/* Histogram Method */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📊 直方图</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-600">
                <p className="mb-3">
                  <strong>直方图实际上是最常用的一种概率密度估计方法。</strong>本书第2章介绍过，为了构造直方图：
                </p>
                <div className="bg-blue-50 rounded p-3 space-y-2">
                  <div>1. 将样本数据的取值范围分为一系列左右相连<strong>等宽度的组 (bin)</strong></div>
                  <div>2. 统计每个组内样本数据的<strong>频数</strong></div>
                  <div>3. 以<strong>组距为底边</strong>、以<strong>频数为高度</strong>，绘制一系列矩形图</div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded p-4 text-xs">
                <strong>图1</strong>所示为鸢尾花四个特征上样本数据的频数直方图。<br/>
                合理地选择组距，让大家一眼能够通过直方图看出样本分布的大致情况。<br/>
                纵轴的频数，也可以替换成<strong>概率</strong>、<strong>概率密度</strong>。<br/>
                当纵轴为概率密度时，直方图这些矩形<strong>面积之和为1</strong>，对应概率1。
              </div>

              <div className="bg-amber-50 rounded p-4 border-l-4 border-amber-400">
                <div className="text-sm text-amber-800">
                  <strong>⚠️ 直方图的缺点：</strong><br/>
                  概率密度估计结果呈现<strong>阶梯状</strong>，不"平滑"。<br/>
                  很多数据科学、机器学习应用场合，我们需要得到<strong>连续平滑的密度估计曲线</strong>。
                </div>
              </div>
            </div>
          </div>

          {/* Parametric Estimation */}
          <div className="mb-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📈 参数估计</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-600">
                <p className="mb-3">
                  本书前文介绍一些常见的概率分布函数，但是它们的形状<strong>远远不够描述现实世界采集的分布情况较为复杂的样本数据</strong>。
                </p>
                <div className="bg-green-50 rounded p-3">
                  以<strong>高斯分布</strong>为例，我们可以很容易计算得到样本数据的<strong>均值μ和均方差σ</strong>，<br/>
                  这样可以直接用正态分布来估计样本数据在某个单一特征上的分布情况：
                  <div className="font-mono text-center my-2">
                    f(x) = (1/(σ√(2π))) exp[-(x-μ)²/(2σ²)]
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 rounded p-4 text-xs">
                估计概率密度时，直接利用<strong>均值μ和均方差σ这两个参数</strong>，<br/>
                因此这种方法也被称作<strong>参数估计</strong>。<br/>
                如<strong>图2</strong>所示，高斯分布显然比图1的直方图"平滑"的多。
              </div>

              <div className="bg-amber-50 rounded p-4 border-l-4 border-amber-400">
                <div className="text-sm text-amber-800">
                  <strong>⚠️ 参数估计的缺陷：</strong><br/>
                  对比图1和图2，容易发现<strong>样本分布细节被忽略</strong>。<br/>
                  最明显的是鸢尾花<strong>花瓣长度</strong>(图1(c)、图2(c))、<strong>花瓣宽度</strong>(图1(d)、图2(d))这两个特征上样本数据的分布。<br/>
                  多数情况，样本数据分布不够"正态"，仅仅使用均值μ和均方差σ描述数据<strong>不合适</strong>。
                </div>
              </div>
            </div>
          </div>

          {/* KDE Introduction */}
          <div className="mb-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🌊 核密度估计</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-600">
                <p className="mb-3">
                  下面介绍本章的主角——<strong>核密度估计 (Kernel Density Estimation, KDE)</strong>。
                </p>
                <div className="bg-purple-50 rounded p-3">
                  本书前文很多场合已经用过核密度估计，比如<strong>第2、5章</strong>中都用<strong>高斯核</strong>密度估计过：
                  <ul className="list-disc list-inside mt-2">
                    <li>鸢尾花<strong>单一特征</strong>概率密度</li>
                    <li><strong>联合概率密度</strong></li>
                  </ul>
                </div>
              </div>

              <div className="bg-pink-50 rounded p-4 text-xs">
                核密度估计需要指定一个<strong>核函数</strong>来描述每一个数据点。<br/>
                最常见的核函数是<strong>高斯核函数</strong>，本章还会介绍并比较其他核函数。
              </div>

              <div className="bg-purple-100 rounded p-4">
                <strong>图3</strong>所示为通过<strong>高斯核函数</strong>核密度估计得到的<strong>平滑曲线</strong>。<br/>
                下面我们聊一聊核密度估计原理。
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <DensityEstimationIntroPlay />

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                <span className="text-green-400">Bk5_Ch17_01.py</span> 代码绘制图3。<br/>
                代码使用 <span className="text-yellow-400">seaborn.kdeplot()</span> 绘制KDE曲线。<br/>
                本章后续分别介绍几种不同的办法绘制KDE曲线。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 17.1 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">直方图</div>
                <div className="text-xs text-slate-600">
                  • 最常用方法<br/>
                  • 阶梯状<br/>
                  • 不够平滑<br/>
                  • 依赖组距选择
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">参数估计</div>
                <div className="text-xs text-slate-600">
                  • 用μ和σ参数<br/>
                  • 平滑曲线<br/>
                  • 丢失细节<br/>
                  • 假设分布形式
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">核密度估计KDE</div>
                <div className="text-xs text-slate-600">
                  • 非参数方法<br/>
                  • 平滑曲线<br/>
                  • 保留细节<br/>
                  • 本章主角
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-lg p-4">
              <div className="font-bold text-teal-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-teal-700">
                • <strong>密度估计目标</strong>：找到贴合样本数据分布的概率密度函数<br/>
                • <strong>直方图</strong>：简单但阶梯状，不平滑<br/>
                • <strong>参数估计</strong>：平滑但可能丢失分布细节（如鸢尾花花瓣数据）<br/>
                • <strong>核密度估计</strong>：平滑+保留细节，是数据科学和机器学习的首选<br/>
                • <strong>鸢尾花数据</strong>：四个特征分布各异，展示了不同方法的优缺点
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

        {/* Section 17.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              17.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">核密度估计：若干核函数加权叠合</h2>
              <p className="text-slate-500">KDE: Weighted Sum of Kernel Functions</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-purple-600">核密度估计</strong>其实是对直方图的一个自然拓展。<br/>
              直方图不够平滑，我们引入合适的<strong>核函数</strong>得到更加平滑的概率密度估计曲线。<br/>
              前文说到，核函数种类很多，本节以<strong>高斯核函数</strong>为例介绍核密度估计原理。
            </p>
          </div>

          {/* Principle */}
          <div className="mb-10 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">💡 原理</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-600">
                <p className="mb-3">
                  任意一个数据点x<sup>(i)</sup>，都可以用一个函数来描述，这个函数就是<strong>核函数</strong>。
                </p>
                <div className="bg-indigo-50 rounded p-3">
                  如<strong>图4</strong>所示，一共有7个样本点，每一个样本点都用一个<strong>高斯核函数</strong>描述。<br/>
                  白话说，图4中这7条曲线<strong>等权重叠加</strong>便得到核密度估计概率密度曲线。
                </div>
              </div>
            </div>
          </div>

          {/* Formula 2: Single Kernel */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📐 公式2：单个核函数</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-600">
                对于n个样本数据点 {'{'}x<sup>(1)</sup>, x<sup>(2)</sup>, ..., x<sup>(n)</sup>{'}'}, 我们可以用n个核函数分别代表每个数据点：
              </div>
              
              <div className="font-mono text-center bg-blue-50 rounded p-4">
                (1/h)K((x - x<sub>i</sub>)/h)
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded p-3 text-xs">
                  <strong>Shift（平移）：</strong><br/>
                  x - x<sub>i</sub> 代表曲线在水平方向平移
                </div>
                <div className="bg-blue-50 rounded p-3 text-xs">
                  <strong>Scale（缩放）：</strong><br/>
                  h (h &gt; 0) 是核函数的缩放系数，又叫<strong>带宽</strong>
                </div>
              </div>

              <div className="bg-indigo-50 rounded p-4 text-xs">
                <strong>重要性质：</strong>每个核函数和水平面构成图形的<strong>面积为1</strong>。
              </div>
            </div>
          </div>

          {/* Formula 3: KDE */}
          <div className="mb-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📊 公式3：叠加 → 平均</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-600">
                这n个核函数先<strong>叠加</strong>，然后再<strong>平均</strong>，便得到概率密度估计函数：
              </div>
              
              <div className="font-mono text-center bg-purple-50 rounded p-4 text-sm">
                f̂(x) = (1/n)Σᵢ₌₁ⁿ (1/h)K((x - xᵢ)/h)
              </div>

              <div className="bg-pink-50 rounded p-4 text-xs">
                上式中，<strong>1/n</strong>让n个面积为1的函数面积归一化。<br/>
                也就是说，每个核函数贡献的面积为<strong>1/n</strong>。
              </div>
            </div>
          </div>

          {/* Gaussian Kernel */}
          <div className="mb-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🔔 高斯核函数（公式4）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-600">
                下面我们以高斯核函数为例，聊聊如何理解公式2。
              </div>
              
              <div className="bg-green-50 rounded p-4">
                <div className="font-bold text-green-700 mb-2">高斯核函数K(x)的定义：</div>
                <div className="font-mono text-center bg-white rounded p-3">
                  K(x) = (1/√(2π)) exp(-x²/2)
                </div>
              </div>

              <div className="bg-emerald-50 rounded p-4 text-xs">
                上述高斯核函数显然和横轴围成的<strong>面积为1</strong>。
              </div>
            </div>
          </div>

          {/* Symmetry */}
          <div className="mb-10 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🔄 对称性（公式5）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-amber-600">
                核函数要求具有<strong>对称性</strong>，即：
              </div>
              
              <div className="font-mono text-center bg-amber-50 rounded p-4">
                K(x) = K(-x)
              </div>

              <div className="bg-yellow-50 rounded p-4 text-xs space-y-2">
                <div>显然，公式4定义的高斯核函数满足对称性。</div>
                <div>
                  而公式2中<strong>x - x<sub>i</sub></strong>代表曲线在水平方向平移。<br/>
                  由于核函数K(x)关于纵轴对称，因此K(x - x<sub>i</sub>)关于<strong>x = x<sub>i</sub></strong>对称。
                </div>
              </div>
            </div>
          </div>

          {/* Scaling */}
          <div className="mb-10 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-6 border-2 border-rose-300">
            <h3 className="text-lg font-bold text-rose-800 mb-4">📏 缩放</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-rose-600">
                公式2中的<strong>带宽h</strong>则代表图像在水平方向的缩放。
              </div>

              <div className="bg-rose-50 rounded p-4">
                <p className="text-sm text-rose-700 mb-2">
                  大家是否还记得<strong>图5</strong>？我们在讲解函数图像变换时提过：
                </p>
                <div className="font-mono text-center bg-white rounded p-3">
                  原函数f(x)和cf(cx)面积相同，其中c &gt; 0
                </div>
              </div>

              <div className="bg-pink-50 rounded p-4 text-xs">
                <strong>图5</strong>这两幅子图来自《数学要素》第12章。<br/>
                展示了函数在水平方向、竖直方向伸缩的效果。
              </div>
            </div>
          </div>

          {/* Area = 1 */}
          <div className="mb-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">📐 面积为1（公式6）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-600">
                K(x)的重要性质之一是<strong>面积为1</strong>，也就是K(x)对x在(-∞, +∞)积分为1：
              </div>
              
              <div className="font-mono text-center bg-cyan-50 rounded p-4">
                ∫₋∞⁺∞ K(x)dx = 1
              </div>

              <div className="bg-blue-50 rounded p-4 text-xs">
                公式4中高斯核函数显然满足这一条件。<br/>
                利用<strong>换元积分</strong>，很容易得到等式，解释了为什么f(x)和cf(cx)面积相同。
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <KDEPrinciplePlay />

          {/* Visualization Example */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">可视化"叠加"</h4>
                <div className="text-purple-900/80 text-sm space-y-2">
                  <p>
                    以<strong>图4</strong>为例，假设7个样本数据构成的集合为 {'{-3, -2, 0, 2, 2.5, 3, 4}'}。
                  </p>
                  <div className="bg-purple-100 rounded p-3">
                    如果<strong>h = 1</strong>，参考公式3，可用高斯核函数构造概率密度估计函数。
                  </div>
                  <div className="bg-pink-100 rounded p-3">
                    如<strong>图6</strong>所示，每个数据点给总的概率密度曲线估计<strong>贡献一条曲线</strong>。<br/>
                    每一条曲线和横轴的面积为<strong>1/7</strong>。<br/>
                    叠加得到的曲面和横轴围成图形的面积为<strong>1</strong>。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Iris Example */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 border-l-4 border-teal-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🌸</span>
              <div>
                <h4 className="font-bold text-teal-800 mb-2">以鸢尾花数据为例</h4>
                <div className="text-teal-900/80 text-sm space-y-2">
                  <div className="bg-teal-100 rounded p-3">
                    <strong>图7</strong>所示为利用<code className="text-xs bg-white px-1 rounded">statsmodels.api.nonparametric.KDEUnivariate()</code>对象得到的<strong>概率密度估计曲线</strong>。
                  </div>
                  <div className="bg-cyan-100 rounded p-3">
                    也可以通过它获得如<strong>图8</strong>所示<strong>累积概率密度估计曲线</strong>。
                  </div>
                  <div className="bg-amber-100 rounded p-3">
                    下一节将讲解<strong>带宽h如何影响</strong>概率密度估计曲线。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                <span className="text-green-400">Bk5_Ch17_02.py</span> 代码绘制图7和图8。<br/>
                大家可以自行改变代码中<strong>带宽h</strong>。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 17.2 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">核函数</div>
                <div className="text-xs text-slate-600">
                  • 描述每个数据点<br/>
                  • 高斯核最常见<br/>
                  • 对称性K(x)=K(-x)<br/>
                  • 面积为1
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">带宽h</div>
                <div className="text-xs text-slate-600">
                  • 缩放系数<br/>
                  • 控制高矮胖瘦<br/>
                  • h小→细高<br/>
                  • h大→矮胖
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">KDE公式</div>
                <div className="text-xs text-slate-600">
                  • 叠加n个核函数<br/>
                  • 平均：除以n<br/>
                  • 总面积为1<br/>
                  • 平滑曲线
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-purple-700">
                • <strong>KDE本质</strong>：直方图的自然拓展，用核函数代替矩形<br/>
                • <strong>平移x-xᵢ</strong>：让核函数中心对准数据点<br/>
                • <strong>缩放1/h</strong>：控制核函数宽度，保持面积为1<br/>
                • <strong>叠加平均</strong>：每个核贡献1/n，总面积为1<br/>
                • <strong>公式2-6</strong>：构成KDE的完整数学基础<br/>
                • <strong>图6</strong>：7个数据点演示KDE叠加原理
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

        {/* Section 17.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              17.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">带宽：决定核函数高矮胖瘦</h2>
              <p className="text-slate-500">Bandwidth: Determining Kernel Shape</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-indigo-600">带宽h选取</strong>对概率密度估计函数<strong>至关重要</strong>。<br/>
              h决定了每一个核函数的<strong>高矮胖瘦</strong>。
            </p>
          </div>

          {/* Shape Impact */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📏 h对高斯核函数形状的影响</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-600">
                <strong>图9</strong>所示为带宽h对高斯核函数形状影响。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded p-3 border-2 border-red-300">
                  <div className="font-bold text-red-700 mb-2">h小</div>
                  <div className="text-xs text-red-600">
                    • 核函数<strong>细高</strong><br/>
                    • 在数据点附近集中<br/>
                    • 影响范围窄
                  </div>
                </div>
                <div className="bg-blue-50 rounded p-3 border-2 border-blue-300">
                  <div className="font-bold text-blue-700 mb-2">h大</div>
                  <div className="text-xs text-blue-600">
                    • 核函数<strong>矮胖</strong><br/>
                    • 影响范围广<br/>
                    • 更加平坦
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BandwidthImpactPlay />

          {/* Detailed Explanations */}
          <div className="mt-10 space-y-10">
            {/* Too Small h */}
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <h4 className="font-bold text-red-800 mb-2">过小的h</h4>
                  <div className="text-red-900/80 text-sm space-y-2">
                    <div className="bg-red-100 rounded p-3">
                      如<strong>图10</strong>所示，过小的h，会让概率密度估计曲线<strong>不够平滑</strong>。
                    </div>
                    <div className="bg-pink-100 rounded p-3">
                      <strong>问题：</strong><br/>
                      • 曲线出现<strong>噪声和波动</strong><br/>
                      • 对数据中的随机误差过于敏感<br/>
                      • <strong>过拟合</strong>：过度拟合样本数据<br/>
                      • 泛化能力差
                    </div>
                    <div className="bg-red-100 rounded p-3 text-xs">
                      <strong>图11</strong>展示h=0.1时鸢尾花四个特征的概率密度估计曲线。<br/>
                      可以看到曲线有明显的锯齿状波动。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Too Large h */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <h4 className="font-bold text-blue-800 mb-2">太大的h</h4>
                  <div className="text-blue-900/80 text-sm space-y-2">
                    <div className="bg-blue-100 rounded p-3">
                      如<strong>图10</strong>所示，太大的h，会让概率密度曲线<strong>过于平滑</strong>。
                    </div>
                    <div className="bg-cyan-100 rounded p-3">
                      <strong>问题：</strong><br/>
                      • <strong>大量有用信息被忽略</strong><br/>
                      • 重要的分布特征（如双峰）被平滑掉<br/>
                      • <strong>欠拟合</strong>：模型过于简单<br/>
                      • 无法捕捉数据的真实分布
                    </div>
                    <div className="bg-blue-100 rounded p-3 text-xs">
                      <strong>图12</strong>展示h=1时鸢尾花四个特征的概率密度估计曲线。<br/>
                      花瓣长度和宽度的双峰特征被显著平滑。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Area Conservation */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📐</span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">面积恒定原理</h4>
                  <div className="text-purple-900/80 text-sm space-y-2">
                    <div className="bg-purple-100 rounded p-3">
                      <strong>重要性质：</strong><br/>
                      不管h的大小，合成得到的概率密度曲线与横轴包裹区域的<strong>面积始终保持为1</strong>。
                    </div>
                    <div className="bg-pink-100 rounded p-3 text-xs">
                      这是因为每个核函数面积为1/n，叠加n个后总面积为1。<br/>
                      缩放系数1/h保证了即使改变带宽，单个核函数的面积仍为1。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图10：三种带宽效果对比
              </h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="px-3 py-2 text-left">特征</th>
                      <th className="px-3 py-2 text-center">h = 0.5</th>
                      <th className="px-3 py-2 text-center">h = 1</th>
                      <th className="px-3 py-2 text-center">h = 2</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2 font-bold">核函数形状</td>
                      <td className="px-3 py-2 text-center">较细高</td>
                      <td className="px-3 py-2 text-center">适中</td>
                      <td className="px-3 py-2 text-center">矮胖</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">平滑度</td>
                      <td className="px-3 py-2 text-center">较低</td>
                      <td className="px-3 py-2 text-center">适中</td>
                      <td className="px-3 py-2 text-center">很高</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">细节保留</td>
                      <td className="px-3 py-2 text-center">较多</td>
                      <td className="px-3 py-2 text-center">平衡</td>
                      <td className="px-3 py-2 text-center">丢失</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">拟合状态</td>
                      <td className="px-3 py-2 text-center">可能过拟合</td>
                      <td className="px-3 py-2 text-center">适当</td>
                      <td className="px-3 py-2 text-center">可能欠拟合</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">适用场景</td>
                      <td className="px-3 py-2 text-center">数据量大</td>
                      <td className="px-3 py-2 text-center">一般场景</td>
                      <td className="px-3 py-2 text-center">粗略估计</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Iris Examples */}
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
              <h3 className="text-lg font-bold text-teal-800 mb-4">🌸 鸢尾花数据示例</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-teal-50 rounded p-3">
                    <div className="font-bold text-teal-700 mb-2">图11：h = 0.1</div>
                    <div className="text-xs text-teal-600">
                      鸢尾花四个特征的概率密度函数曲线<br/>
                      • 曲线<strong>不够平滑</strong><br/>
                      • 出现<strong>锯齿状</strong>波动<br/>
                      • 过度拟合数据点
                    </div>
                  </div>
                  <div className="bg-cyan-50 rounded p-3">
                    <div className="font-bold text-cyan-700 mb-2">图12：h = 1</div>
                    <div className="text-xs text-cyan-600">
                      鸢尾花四个特征的概率密度函数曲线<br/>
                      • 曲线<strong>较为平滑</strong><br/>
                      • 但花瓣特征的<strong>双峰被平滑</strong><br/>
                      • 丢失部分细节信息
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bandwidth Selection */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">如何选择带宽h？</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <div className="bg-amber-100 rounded p-3">
                      <strong>常用方法：</strong><br/>
                      • <strong>经验法则</strong>：Scott's rule, Silverman's rule<br/>
                      • <strong>交叉验证</strong>：通过验证集选择最优h<br/>
                      • <strong>网格搜索</strong>：在一定范围内尝试多个h值<br/>
                      • <strong>可视化检查</strong>：观察不同h下的KDE曲线
                    </div>
                    <div className="bg-yellow-100 rounded p-3">
                      <strong>平衡原则：</strong><br/>
                      在<strong>平滑度</strong>（减少噪声）和<strong>细节保留</strong>（捕捉真实分布）之间取得平衡。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 17.3 关键要点</h3>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-red-700 mb-2">h过小</div>
                  <div className="text-xs text-slate-600">
                    • 核函数细高<br/>
                    • 不够平滑<br/>
                    • 噪声波动<br/>
                    • 过拟合风险
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-green-700 mb-2">h适中</div>
                  <div className="text-xs text-slate-600">
                    • 形状平衡<br/>
                    • 平滑+细节<br/>
                    • 适当拟合<br/>
                    • 理想选择
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-sm font-medium text-blue-700 mb-2">h过大</div>
                  <div className="text-xs text-slate-600">
                    • 核函数矮胖<br/>
                    • 过度平滑<br/>
                    • 丢失细节<br/>
                    • 欠拟合风险
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
                <div className="font-bold text-indigo-800 mb-2 text-sm">💡 核心洞察</div>
                <div className="text-xs text-indigo-700">
                  • <strong>带宽h至关重要</strong>：直接影响KDE曲线质量<br/>
                  • <strong>图9</strong>：展示h对单个核函数形状的影响<br/>
                  • <strong>图10</strong>：对比h=0.5, 1, 2三种情况<br/>
                  • <strong>图11和12</strong>：鸢尾花数据在h=0.1和h=1下的实际效果<br/>
                  • <strong>面积恒定</strong>：无论h大小，总面积始终为1<br/>
                  • <strong>实践建议</strong>：使用交叉验证或经验法则选择最优h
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

        {/* Section 17.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              17.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">核函数：8种常见核函数</h2>
              <p className="text-slate-500">8 Common Kernel Functions</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              总结来说，核函数需要满足<strong className="text-rose-600">两个重要条件</strong>：
            </p>
          </div>

          {/* Two Requirements */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📐 公式9：核函数的两个必要条件</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4 border-2 border-blue-300">
                  <div className="font-bold text-blue-700 mb-2">1. 对称性</div>
                  <div className="font-mono text-center bg-white rounded p-3">
                    K(x) = K(-x)
                  </div>
                  <div className="text-xs text-blue-600 mt-2">
                    核函数关于纵轴对称
                  </div>
                </div>
                <div className="bg-purple-50 rounded p-4 border-2 border-purple-300">
                  <div className="font-bold text-purple-700 mb-2">2. 面积为1</div>
                  <div className="font-mono text-center bg-white rounded p-3 text-sm">
                    ∫₋∞⁺∞ K(x)dx = 1
                  </div>
                  <div className="text-xs text-purple-600 mt-2">
                    核函数在全域的积分为1
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded p-4 text-xs">
                <strong>用公式表达：</strong><br/>
                利用换元积分，可以证明：<br/>
                <div className="font-mono text-center my-2">
                  ∫ K(x)dx = h∫ K(x/h)dx = ∫ K(u)du = 1
                </div>
                这也解释了为什么带宽h的缩放不影响总面积。
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <KernelFunctionsPlay />

          {/* Table 1: 8 Kernels Summary */}
          <div className="mt-10 bg-white rounded-xl p-6 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-4 text-center">
              表1：8种常见核函数汇总
            </h4>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="px-3 py-2 text-left">核函数</th>
                    <th className="px-3 py-2 text-center">代码</th>
                    <th className="px-3 py-2 text-left">函数公式</th>
                    <th className="px-3 py-2 text-center">支撑</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-3 py-2 font-bold">Gaussian</td>
                    <td className="px-3 py-2 text-center"><code>gau</code></td>
                    <td className="px-3 py-2 font-mono text-xs">K(x) = (1/√(2π))exp(-x²/2)</td>
                    <td className="px-3 py-2 text-center">(-∞,+∞)</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-bold">Epanechnikov</td>
                    <td className="px-3 py-2 text-center"><code>epa</code></td>
                    <td className="px-3 py-2 font-mono text-xs">K(x) = (3/4)(1-x²), |x|≤1</td>
                    <td className="px-3 py-2 text-center">[-1,1]</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-bold">Uniform</td>
                    <td className="px-3 py-2 text-center"><code>uni</code></td>
                    <td className="px-3 py-2 font-mono text-xs">K(x) = 1/2, |x|≤1</td>
                    <td className="px-3 py-2 text-center">[-1,1]</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-bold">Triangular</td>
                    <td className="px-3 py-2 text-center"><code>tri</code></td>
                    <td className="px-3 py-2 font-mono text-xs">K(x) = 1-|x|, |x|≤1</td>
                    <td className="px-3 py-2 text-center">[-1,1]</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-bold">Biweight</td>
                    <td className="px-3 py-2 text-center"><code>biw</code></td>
                    <td className="px-3 py-2 font-mono text-xs">K(x) = (15/16)(1-x²)², |x|≤1</td>
                    <td className="px-3 py-2 text-center">[-1,1]</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-bold">Triweight</td>
                    <td className="px-3 py-2 text-center"><code>triw</code></td>
                    <td className="px-3 py-2 font-mono text-xs">K(x) = (35/32)(1-x²)³, |x|≤1</td>
                    <td className="px-3 py-2 text-center">[-1,1]</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-bold">Cosine</td>
                    <td className="px-3 py-2 text-center"><code>cos</code></td>
                    <td className="px-3 py-2 font-mono text-xs">K(x) = (π/4)cos(πx/2), |x|≤1</td>
                    <td className="px-3 py-2 text-center">[-1,1]</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-bold">Cosine2</td>
                    <td className="px-3 py-2 text-center"><code>cos2</code></td>
                    <td className="px-3 py-2 font-mono text-xs">K(x) = (1/2)(1+cos(2πx)), |x|≤1</td>
                    <td className="px-3 py-2 text-center">[-1,1]</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Figure 13 */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-pink-50 border-l-4 border-rose-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="font-bold text-rose-800 mb-2">图13：八个不同核函数得到的不同的概率密度估计</h4>
                <div className="text-rose-900/80 text-sm space-y-2">
                  <div className="bg-rose-100 rounded p-3">
                    表1总结<strong>8种满足以上两个条件的常用核函数</strong>。<br/>
                    图13所示为这8种不同核函数估计得到的<strong>鸢尾花花萼长度概率密度曲线</strong>。
                  </div>
                  <div className="bg-pink-100 rounded p-3 text-xs">
                    通过交互组件可以直观看到：<br/>
                    • 不同核函数形状差异明显<br/>
                    • 但KDE结果相似<br/>
                    • 说明<strong>核函数选择的影响相对有限</strong><br/>
                    • <strong>带宽h的选择更为关键</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                <span className="text-green-400">Bk5_Ch17_03.py</span> 代码绘制表1和图13。<br/>
                也请大家学习使用<span className="text-yellow-400">sklearn.neighbors.KernelDensity()</span>函数<br/>
                获得概率密度估计曲线。
              </div>
            </div>
          </div>

          {/* Key Insights */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 17.4 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">必要条件</div>
                <div className="text-xs text-slate-600">
                  • <strong>对称性</strong>：K(x)=K(-x)<br/>
                  • <strong>面积为1</strong>：∫K(x)dx=1<br/>
                  • 这两个条件保证概率密度的有效性
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">8种核函数</div>
                <div className="text-xs text-slate-600">
                  • <strong>Gaussian</strong>：最常用，无限支撑<br/>
                  • <strong>Epanechnikov</strong>：理论最优<br/>
                  • 其他6种：各有特点
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-rose-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-rose-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-rose-700">
                • <strong>核函数分类</strong>：有限支撑(7种)vs无限支撑(Gaussian)<br/>
                • <strong>表1</strong>：8种核函数的完整数学定义<br/>
                • <strong>图13</strong>：不同核函数在实际数据上的效果对比<br/>
                • <strong>实践结论</strong>：核函数选择影响相对较小，Gaussian是最常用选择<br/>
                • <strong>重要性排序</strong>：带宽h &gt;&gt; 核函数类型<br/>
                • <strong>Epanechnikov</strong>：理论上MSE最小，但实际与Gaussian差异不大
              </div>
            </div>
          </div>

          {/* Kernel Selection Guide */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">如何选择核函数？</h4>
                <div className="text-amber-900/80 text-sm space-y-2">
                  <div className="bg-amber-100 rounded p-3">
                    <strong>实践建议：</strong><br/>
                    • <strong>首选Gaussian</strong>：计算方便，效果好，最常用<br/>
                    • <strong>追求效率</strong>：Epanechnikov理论最优，MSE最小<br/>
                    • <strong>简单快速</strong>：Uniform或Triangular，计算量小<br/>
                    • <strong>平滑要求高</strong>：Triweight，三次光滑
                  </div>
                  <div className="bg-yellow-100 rounded p-3">
                    <strong>重要提示：</strong><br/>
                    在大多数应用中，<strong>核函数的选择对结果影响不大</strong>。<br/>
                    相比之下，<strong>带宽h的选择要重要得多</strong>。<br/>
                    因此，实践中直接使用Gaussian核函数即可。
                  </div>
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

        {/* Section 17.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              17.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">二元KDE：概率密度曲面</h2>
              <p className="text-slate-500">Bivariate KDE: Probability Density Surface</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-cyan-600">二元，乃至多元KDE</strong>的原理和前文所述的<strong>一元KDE完全相同</strong>。
            </p>
          </div>

          {/* Formula 10 */}
          <div className="mb-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📐 公式10：多元KDE</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-600">
                对于n个多维样本数据点 {'{'}x<sup>(1)</sup>, x<sup>(2)</sup>, ..., x<sup>(n)</sup>{'}'}, <br/>
                如下多个核函数叠加、再平均便得到概率密度估计：
              </div>
              
              <div className="font-mono text-center bg-blue-50 rounded p-4 text-sm">
                f̂(x) = (1/n)Σᵢ₌₁ⁿ K_H(x - xᵢ)
              </div>

              <div className="bg-cyan-50 rounded p-4 text-xs">
                <strong>注意：</strong><br/>
                • 默认<strong>x</strong>和<strong>x<sub>i</sub></strong>均为<strong>列向量</strong><br/>
                • <strong>x<sub>i</sub></strong>起到<strong>平移作用</strong><br/>
                • 原理和一元KDE完全相同，只是从标量扩展到向量
              </div>
            </div>
          </div>

          {/* Gaussian Kernel for Multivariate */}
          <div className="mb-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🔔 高斯核函数（公式11）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-600">
                高斯核函数K<sub>H</sub>(x)的定义为：
              </div>
              
              <div className="font-mono text-center bg-green-50 rounded p-4 text-xs">
                K_H(x) = det(H)^(-1/2) K(H^(-1/2)x)
              </div>

              <div className="bg-emerald-50 rounded p-4 text-xs">
                <strong>带宽的形式为矩阵H</strong>，H为<strong>正定矩阵</strong>。
              </div>
            </div>
          </div>

          {/* Bivariate Example (Formula 12) */}
          <div className="mb-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">🌐 二元高斯核函数（公式12）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-600">
                以<strong>二元高斯核函数</strong>为例，K(x)定义为：
              </div>
              
              <div className="font-mono text-center bg-cyan-50 rounded p-4 text-xs">
                K(x) = (1/(2πh²)) exp(-||x-xᵢ||²/(2h²))
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-3 text-xs">
                  <strong>IID假设：</strong><br/>
                  • H = h²I（单位矩阵）<br/>
                  • 各维度独立同分布<br/>
                  • 简化计算
                </div>
                <div className="bg-cyan-50 rounded p-3 text-xs">
                  <strong>距离度量：</strong><br/>
                  • ||x-xᵢ||²：欧氏距离平方<br/>
                  • 二维：(x₁-xᵢ₁)² + (x₂-xᵢ₂)²<br/>
                  • 对称分布
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BivariateKDEPlay />

          {/* Figure 14 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">图14：二元高斯KDE原理</h4>
                <div className="text-blue-900/80 text-sm space-y-2">
                  <div className="bg-blue-100 rounded p-3">
                    图14所示为<strong>高斯核二元KDE原理</strong>。
                  </div>
                  <div className="bg-cyan-100 rounded p-3">
                    图中，每个样本点都用一个<strong>IID二元高斯分布曲面</strong>描述。<br/>
                    这些曲面先<strong>叠加</strong>、再<strong>平均</strong>便获得二元高斯核KDE估计得到概率密度曲面。
                  </div>
                  <div className="bg-blue-100 rounded p-3 text-xs">
                    <strong>理解关键：</strong><br/>
                    • 一元KDE：n条曲线 → 叠加 → 平均<br/>
                    • 二元KDE：n个曲面 → 叠加 → 平均<br/>
                    • 多元KDE：n个超曲面 → 叠加 → 平均<br/>
                    原理完全相同！
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Iris Example */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🌸 以鸢尾花数据为例</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-600">
                <strong>图15</strong>和<strong>图16</strong>所示为鸢尾花<strong>花萼长度和花萼宽度</strong>两个特征数据的KDE曲面。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-3 text-xs">
                  <div className="font-bold text-teal-700 mb-2">图15：3D曲面视图</div>
                  <div className="text-teal-600">
                    • 立体展示概率密度曲面<br/>
                    • 高度代表概率密度<br/>
                    • 峰值对应数据集中区域<br/>
                    • 直观理解分布形状
                  </div>
                </div>
                <div className="bg-cyan-50 rounded p-3 text-xs">
                  <div className="font-bold text-cyan-700 mb-2">图16：等高线图</div>
                  <div className="text-cyan-600">
                    • 平面投影展示<br/>
                    • 等高线代表等密度线<br/>
                    • 便于精确读数<br/>
                    • 适合分析和计算
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* sklearn Note */}
          <div className="mt-10 bg-amber-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">sklearn.neighbors.KernelDensity()注意事项</h4>
                <div className="text-amber-900/80 text-sm">
                  <div className="bg-amber-100 rounded p-3">
                    <code className="text-xs bg-white px-1 rounded">sklearn.neighbors.KernelDensity()</code>函数也可以用来概率密度估计。<br/>
                    <strong>注意</strong>：这个函数返回的是<strong>对数概率密度 ln(PDF)</strong>。<br/>
                    如需实际概率密度，需要对结果取指数：PDF = exp(ln(PDF))
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs space-y-1">
                <div><span className="text-green-400">Bk5_Ch17_04.py</span> 代码绘制图15和图16。</div>
                <div><span className="text-green-400">Bk5_Ch17_05.py</span> 用Seaborn绘制KDE曲面等高线。</div>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🎯 实际应用</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-600">
                在实际应用中，<strong>概率密度估计可以用来</strong>：
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded p-3 text-xs">
                  <div className="font-bold text-purple-700 mb-2">数据分析</div>
                  <div className="text-purple-600">
                    • 描述和模拟数据的分布特征<br/>
                    • 探索数据的内在结构<br/>
                    • 发现数据中的模式
                  </div>
                </div>
                <div className="bg-pink-50 rounded p-3 text-xs">
                  <div className="font-bold text-pink-700 mb-2">数据挖掘</div>
                  <div className="text-pink-600">
                    • <strong>分类</strong>：基于密度的分类<br/>
                    • <strong>聚类</strong>：发现数据簇<br/>
                    • <strong>异常检测</strong>：识别低密度区域
                  </div>
                </div>
                <div className="bg-purple-50 rounded p-3 text-xs">
                  <div className="font-bold text-purple-700 mb-2">模型选择</div>
                  <div className="text-purple-600">
                    • 模型选择和评估<br/>
                    • 参数估计<br/>
                    • 模型比较
                  </div>
                </div>
                <div className="bg-pink-50 rounded p-3 text-xs">
                  <div className="font-bold text-pink-700 mb-2">贝叶斯应用</div>
                  <div className="text-pink-600">
                    • <strong>贝叶斯分类</strong>中应用<br/>
                    • 后验概率估计<br/>
                    • 下面章节将详细介绍
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 17.5 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">多元扩展</div>
                <div className="text-xs text-slate-600">
                  • 原理和一元KDE完全相同<br/>
                  • 从标量扩展到向量<br/>
                  • 从曲线扩展到曲面<br/>
                  • 数学公式统一
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">带宽矩阵</div>
                <div className="text-xs text-slate-600">
                  • 一元：h标量<br/>
                  • 多元：H矩阵（正定）<br/>
                  • IID假设：H = h²I<br/>
                  • 简化计算
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg p-4">
              <div className="font-bold text-cyan-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-cyan-700">
                • <strong>公式10</strong>：多元KDE统一公式<br/>
                • <strong>公式11-12</strong>：多元高斯核定义<br/>
                • <strong>图14</strong>：二元KDE原理（曲面叠加）<br/>
                • <strong>图15-16</strong>：鸢尾花数据3D曲面和等高线<br/>
                • <strong>非参数方法</strong>：不假设分布形式，灵活适用<br/>
                • <strong>务必掌握</strong>：高斯核密度估计在贝叶斯分类中的应用
              </div>
            </div>
          </div>
        </section>

        {/* Chapter Summary */}
        <div className="my-16 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-2xl p-8 border-4 border-teal-300">
          <h2 className="text-2xl font-bold text-teal-800 mb-6 text-center">📚 第17章总结</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-teal-700 mb-3">核心方法</h3>
              <div className="text-sm text-slate-600 space-y-2">
                <div><strong>直方图估计</strong>：最常用但不平滑</div>
                <div><strong>参数估计</strong>：平滑但可能丢失细节</div>
                <div><strong>核密度估计KDE</strong>：平滑且保留细节，本章重点</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-cyan-700 mb-3">关键公式</h3>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• <strong>公式2-3</strong>：KDE核心公式</div>
                <div>• <strong>公式4-6</strong>：高斯核性质</div>
                <div>• <strong>公式9</strong>：两个必要条件</div>
                <div>• <strong>公式10-12</strong>：多元KDE</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-teal-50 rounded-xl p-5">
            <h3 className="font-bold text-teal-800 mb-3">重要结论</h3>
            <div className="text-sm text-teal-700 space-y-2">
              <div>✓ <strong>带宽h</strong>比核函数类型更重要</div>
              <div>✓ <strong>Gaussian核</strong>最常用，计算方便</div>
              <div>✓ <strong>非参数方法</strong>，不假设分布形式</div>
              <div>✓ <strong>实际应用</strong>：分类、聚类、异常检测等</div>
              <div>✓ <strong>贝叶斯分类</strong>中将大量应用</div>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-bold text-slate-700 mb-3 text-center">本章内容到此结束</h3>
            <div className="text-sm text-slate-600 text-center space-y-2">
              <div>
                常见的概率密度估计方法包括<strong>核密度估计</strong>、<strong>直方图估计</strong>、<strong>参数估计</strong>等。
              </div>
              <div>
                本章主要介绍的是<strong>核密度估计</strong>。核密度估计是一种<strong>非参数方法</strong>，<br/>
                可以用来估计连续随机变量的概率密度函数。
              </div>
              <div className="font-bold text-teal-700 mt-3">
                请大家务必掌握<strong>高斯核密度估计</strong>，<br/>
                我们会在<strong>贝叶斯分类</strong>中看到这个工具的应用。
              </div>
            </div>
          </div>
        </div>

        {/* Transition to Bayesian */}
        <div className="my-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 border-4 border-purple-300">
          <h2 className="text-2xl font-bold text-purple-800 mb-6 text-center">🎯 频率派 → 贝叶斯派</h2>
          
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">🎊</div>
              <h3 className="font-bold text-purple-700 text-lg">本书有关频率学派的内容到此结束</h3>
            </div>
            
            <div className="text-sm text-slate-600 space-y-3">
              <div className="bg-purple-50 rounded p-4">
                前文反复提过，《统计至简》<strong className="text-purple-700">重贝叶斯学派，轻频率学派</strong>。
              </div>
              
              <div className="bg-pink-50 rounded p-4">
                <strong>下面连续五章</strong>我们将看到<strong className="text-pink-700">贝叶斯定理</strong>在<br/>
                <strong>分类</strong>、<strong>推断</strong>两类问题的应用。
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-blue-50 rounded p-3 text-xs">
                  <strong>频率学派（已完成）</strong><br/>
                  • 第16章：统计推断<br/>
                  • 第17章：概率密度估计<br/>
                  • 参数固定但未知<br/>
                  • 概率=频率
                </div>
                <div className="bg-purple-50 rounded p-3 text-xs">
                  <strong>贝叶斯学派（即将开始）</strong><br/>
                  • 第18-22章：贝叶斯方法<br/>
                  • 参数是随机变量<br/>
                  • 先验→后验<br/>
                  • 本书重点！
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch16" className="flex items-center gap-2 text-teal-600 hover:text-teal-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第16章 频率派统计推断
          </Link>
          <Link href="/book5/ch18" className="flex items-center gap-2 text-teal-600 hover:text-teal-500 transition">
            第18章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
