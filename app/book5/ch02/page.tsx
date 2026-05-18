'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const StatisticsOverview = dynamic(() => import('@/components/books/book5/viz/StatisticsOverview'), { ssr: false });
const HistogramPlay = dynamic(() => import('@/components/books/book5/viz/HistogramPlay'), { ssr: false });
const ScatterPlotPlay = dynamic(() => import('@/components/books/book5/viz/ScatterPlotPlay'), { ssr: false });
const LabeledDataPlay = dynamic(() => import('@/components/books/book5/viz/LabeledDataPlay'), { ssr: false });
const CentralTendencyPlay = dynamic(() => import('@/components/books/book5/viz/CentralTendencyPlay'), { ssr: false });
const DispersionPlay = dynamic(() => import('@/components/books/book5/viz/DispersionPlay'), { ssr: false });
const QuantilePlay = dynamic(() => import('@/components/books/book5/viz/QuantilePlay'), { ssr: false });
const BoxPlotPlay = dynamic(() => import('@/components/books/book5/viz/BoxPlotPlay'), { ssr: false });
const MomentsPlay = dynamic(() => import('@/components/books/book5/viz/MomentsPlay'), { ssr: false });
const CovariancePlay = dynamic(() => import('@/components/books/book5/viz/CovariancePlay'), { ssr: false });

const StatisticsLab = dynamic(() => import('@/components/books/book5/viz/StatisticsLab'), { ssr: false });
const DistributionMorpher = dynamic(() => import('@/components/books/book5/viz/DistributionMorpher'), { ssr: false });
const FormulaDerivationVisualizer = dynamic(() => import('@/components/books/book5/viz/FormulaDerivationVisualizer'), { ssr: false });

export default function Chapter02() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Chapter 02
            </span>
            <span className="bg-cyan-500/50 px-3 py-1 rounded-full text-sm">
              Descriptive Statistics
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">统计描述</h1>
          <p className="text-xl text-cyan-100 max-w-2xl">
            通过革命性的交互式可视化，深度理解数据分布的本质
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🧪 交互实验</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🎨 参数可视化</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🔬 公式推导</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">📊 实时因果</span>
          </div>
        </div>
      </header>

      {/* Quote */}
      <div className="max-w-4xl mx-auto px-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-cyan-500">
          <p className="text-lg text-slate-600 italic">
            "Statistics is the grammar of science."
          </p>
          <p className="text-slate-400 mt-2 text-sm">— Karl Pearson (1857-1936)</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Section 2.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              2.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">统计两大工具</h2>
              <p className="text-slate-500">描述统计 vs 推断统计</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-600 leading-relaxed">
              统计学作为一门研究数据收集、整理、分析和解释的科学，主要有两大分支：
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 my-8">
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100/50 rounded-2xl p-6 border border-cyan-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">📊</span>
                <h3 className="font-bold text-cyan-800">描述统计</h3>
              </div>
              <p className="text-cyan-700 text-sm">Descriptive Statistics</p>
              <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                用于<strong>总结和描述</strong>数据的基本特征，关注的是已有数据本身
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-2xl p-6 border border-purple-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🔮</span>
                <h3 className="font-bold text-purple-800">推断统计</h3>
              </div>
              <p className="text-purple-700 text-sm">Statistical Inference</p>
              <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                用于从<strong>样本推断总体</strong>特征，包括参数估计和假设检验
              </p>
            </div>
          </div>

          <StatisticsOverview />

          {/* 描述统计详解 */}
          <div className="bg-slate-50 rounded-2xl p-6 mt-8">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-cyan-500 text-white rounded-lg flex items-center justify-center text-sm">📈</span>
              描述统计的核心任务
            </h3>
            <p className="text-slate-600 mb-6">
              描述统计通过各种统计量和可视化手段来揭示数据的特征：
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { icon: '🎯', title: '集中趋势', items: '均值、中位数、众数', desc: '数据的"中心"位置' },
                { icon: '📏', title: '离散程度', items: '方差、标准差、极差', desc: '数据的"分散"程度' },
                { icon: '📐', title: '分布形状', items: '偏度、峰度', desc: '对称性和尾部特征' },
                { icon: '🔗', title: '关联关系', items: '协方差、相关系数', desc: '变量间的线性关系' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-slate-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span>{item.icon}</span>
                    <span className="font-semibold text-slate-700">{item.title}</span>
                  </div>
                  <p className="text-sm text-cyan-600 font-medium">{item.items}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-amber-500 text-xl">📚</span>
            <p className="text-amber-800 text-sm">
              <strong>推断统计</strong>将在第16章（频率派）和第20-21章（贝叶斯派）详细介绍。
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 2.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              2.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">直方图</h2>
              <p className="text-slate-500">单特征数据分布可视化</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">直方图 (Histogram)</strong> 是最基本也是最重要的数据可视化工具之一。
              它通过将数据划分为若干个区间（bin），统计每个区间内的数据个数，来展示数据的分布情况。
            </p>
          </div>

          {/* 三种表示方式 */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              三种表示方式
            </h3>
            <p className="text-slate-600 mb-4">直方图的纵轴可以有三种不同的表示方式：</p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative bg-gradient-to-b from-cyan-500 to-cyan-600 text-white rounded-2xl p-5 overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <h4 className="font-bold text-lg mb-2">频数</h4>
                <p className="text-cyan-100 text-sm mb-3">Frequency</p>
                <div className="bg-white/20 rounded-lg p-3 font-mono text-sm">
                  n<sub>i</sub> = 区间内数据个数
                </div>
                <p className="text-cyan-100 text-xs mt-3">✓ 满足：Σnᵢ = n</p>
              </div>
              
              <div className="relative bg-gradient-to-b from-blue-500 to-blue-600 text-white rounded-2xl p-5 overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <h4 className="font-bold text-lg mb-2">概率</h4>
                <p className="text-blue-100 text-sm mb-3">Probability</p>
                <div className="bg-white/20 rounded-lg p-3 font-mono text-sm">
                  p<sub>i</sub> = n<sub>i</sub> / n
                </div>
                <p className="text-blue-100 text-xs mt-3">✓ 满足：Σpᵢ = 1</p>
              </div>
              
              <div className="relative bg-gradient-to-b from-indigo-500 to-indigo-600 text-white rounded-2xl p-5 overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <h4 className="font-bold text-lg mb-2">概率密度</h4>
                <p className="text-indigo-100 text-sm mb-3">Density</p>
                <div className="bg-white/20 rounded-lg p-3 font-mono text-sm">
                  f<sub>i</sub> = p<sub>i</sub> / Δ
                </div>
                <p className="text-indigo-100 text-xs mt-3">✓ 满足：Σfᵢ·Δ = 1</p>
              </div>
            </div>
          </div>

          {/* 公式推导 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">∑</span>
              公式推导
            </h3>
            <p className="text-slate-300 text-sm mb-6">
              设数据总数为 <code className="bg-slate-700 px-2 py-0.5 rounded">n</code>，
              区间宽度为 <code className="bg-slate-700 px-2 py-0.5 rounded">Δ</code>，
              共有 <code className="bg-slate-700 px-2 py-0.5 rounded">M</code> 个区间，
              第 i 个区间的频数为 <code className="bg-slate-700 px-2 py-0.5 rounded">nᵢ</code>
            </p>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-cyan-400 text-sm font-medium mb-2">频数之和等于总数</div>
                <div className="text-xl font-mono">Σnᵢ = n</div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-blue-400 text-sm font-medium mb-2">概率定义及归一化</div>
                <div className="text-xl font-mono">pᵢ = nᵢ / n</div>
                <div className="text-slate-400 text-sm mt-2">满足 Σpᵢ = Σ(nᵢ/n) = (1/n)·Σnᵢ = 1</div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-indigo-400 text-sm font-medium mb-2">概率密度定义及归一化</div>
                <div className="text-xl font-mono">fᵢ = pᵢ / Δ = nᵢ / (n · Δ)</div>
                <div className="text-slate-400 text-sm mt-2">满足 Σfᵢ · Δ = Σpᵢ = 1</div>
              </div>
            </div>
          </div>

          {/* 为什么需要概率密度 */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5 mb-10">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">为什么需要概率密度？</h4>
                <p className="text-amber-900/80 text-sm leading-relaxed">
                  概率密度使得直方图的<strong>柱形面积之和等于 1</strong>，
                  这样可以与连续概率分布的概率密度函数 (PDF) 直接比较，
                  也便于不同 bin 宽度的直方图之间进行比较。
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <HistogramPlay />

          {/* 区间宽度的影响 */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              区间宽度的影响
            </h3>
            <p className="text-slate-600 mb-4">区间宽度 Δ 的选择会显著影响直方图的外观：</p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="text-red-600 font-bold mb-2">Δ 太小 ✗</div>
                <p className="text-slate-600 text-sm">柱形太多太窄，难以看出分布趋势，噪声大</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="text-green-600 font-bold mb-2">Δ 合适 ✓</div>
                <p className="text-slate-600 text-sm">能够清晰展示数据的分布模式</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="text-red-600 font-bold mb-2">Δ 太大 ✗</div>
                <p className="text-slate-600 text-sm">柱形太少，信息损失大，无法反映细节</p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <div className="text-sm text-slate-500 mb-3">常用的区间数选择公式：</div>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white rounded-lg p-3 border">
                  <div className="font-semibold text-slate-700">Sturges</div>
                  <div className="font-mono text-slate-500 mt-1">M = 1 + log₂(n)</div>
                </div>
                <div className="bg-white rounded-lg p-3 border">
                  <div className="font-semibold text-slate-700">Scott</div>
                  <div className="font-mono text-slate-500 mt-1">Δ = 3.5σ / n^(1/3)</div>
                </div>
                <div className="bg-white rounded-lg p-3 border">
                  <div className="font-semibold text-slate-700">Freedman-Diaconis</div>
                  <div className="font-mono text-slate-500 mt-1">Δ = 2·IQR / n^(1/3)</div>
                </div>
              </div>
            </div>
          </div>

          {/* 累积直方图 */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              累积直方图
            </h3>
            <p className="text-slate-600 mb-4">
              累积直方图显示的是<strong>累积频数</strong>或<strong>累积概率</strong>：
            </p>
            <div className="bg-slate-100 rounded-xl p-4 font-mono text-center text-slate-700">
              累积频数 = Σnⱼ (j=1→i) ，累积概率 = Σpⱼ (j=1→i)
            </div>
            <p className="text-slate-500 text-sm mt-3">
              累积概率的最终值恒为 1，累积直方图对应于累积分布函数 (CDF) 的离散近似。
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 2.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              2.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">散点图</h2>
              <p className="text-slate-500">两特征数据分布可视化</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">散点图 (Scatter Plot)</strong> 用于展示两个变量之间的关系。
              每个数据点在二维平面上的位置由其在两个特征上的取值决定，可以直观地观察变量间的相关性、聚类结构等模式。
            </p>
          </div>

          {/* 散点图的构成 */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
              散点图的构成
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-5 border border-indigo-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 bg-indigo-500 text-white rounded-lg flex items-center justify-center font-bold">X</span>
                  <div>
                    <h4 className="font-bold text-indigo-800">横轴</h4>
                    <p className="text-indigo-600 text-sm">第一个特征的取值</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm">例如：花萼长度 X₁</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-5 border border-purple-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 bg-purple-500 text-white rounded-lg flex items-center justify-center font-bold">Y</span>
                  <div>
                    <h4 className="font-bold text-purple-800">纵轴</h4>
                    <p className="text-purple-600 text-sm">第二个特征的取值</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm">例如：花萼宽度 X₂</p>
              </div>
            </div>
          </div>

          {/* 边缘分布与联合分布 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">📊</span>
              边缘分布 vs 联合分布
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-indigo-400 text-sm font-medium mb-2">边缘分布 (Marginal)</div>
                <p className="text-slate-300 text-sm mb-3">
                  单独看一个变量的分布，忽略另一个变量
                </p>
                <div className="bg-slate-800 rounded-lg p-3 text-sm">
                  <div className="text-slate-400">散点图边缘的直方图/KDE</div>
                  <div className="text-indigo-300 font-mono mt-1">P(X) 或 P(Y)</div>
                </div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-400 text-sm font-medium mb-2">联合分布 (Joint)</div>
                <p className="text-slate-300 text-sm mb-3">
                  同时考虑两个变量的分布
                </p>
                <div className="bg-slate-800 rounded-lg p-3 text-sm">
                  <div className="text-slate-400">散点的密集程度表示概率</div>
                  <div className="text-purple-300 font-mono mt-1">P(X, Y)</div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-slate-700/30 rounded-lg p-3 text-sm text-slate-400">
              💡 边缘分布可以从联合分布通过"积分"（求和）得到：P(X) = ∫P(X,Y)dY
            </div>
          </div>

          {/* Interactive Component */}
          <ScatterPlotPlay />

          {/* 散点图的变体 */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
              散点图的常见变体
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">📈</span>
                  <h4 className="font-bold text-slate-700">联合图 (Joint Plot)</h4>
                </div>
                <p className="text-slate-600 text-sm">
                  散点图 + 边缘直方图/KDE，同时展示联合分布和边缘分布
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">🔢</span>
                  <h4 className="font-bold text-slate-700">成对图 (Pair Plot)</h4>
                </div>
                <p className="text-slate-600 text-sm">
                  多变量的 n×n 散点图矩阵，对角线为单变量直方图
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">🌡️</span>
                  <h4 className="font-bold text-slate-700">热力图 (Heatmap)</h4>
                </div>
                <p className="text-slate-600 text-sm">
                  将二维空间划分为网格，用颜色深浅表示每个格子中的点数
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">🎯</span>
                  <h4 className="font-bold text-slate-700">等高线图 (Contour)</h4>
                </div>
                <p className="text-slate-600 text-sm">
                  用 KDE 估计二维概率密度，绘制等概率密度曲线
                </p>
              </div>
            </div>
          </div>

          {/* 从散点图看相关性 */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
              从散点图看相关性
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">↗️</div>
                <div className="font-bold text-green-700">正相关</div>
                <p className="text-slate-600 text-sm mt-2">
                  点从左下到右上分布<br/>
                  X 增大，Y 也增大
                </p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">↘️</div>
                <div className="font-bold text-red-700">负相关</div>
                <p className="text-slate-600 text-sm mt-2">
                  点从左上到右下分布<br/>
                  X 增大，Y 减小
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">⚫</div>
                <div className="font-bold text-slate-700">无相关</div>
                <p className="text-slate-600 text-sm mt-2">
                  点随机分布，无明显趋势<br/>
                  X 和 Y 相互独立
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

        {/* Section 2.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              2.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">有标签数据</h2>
              <p className="text-slate-500">分类数据的统计可视化</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在机器学习中，数据通常分为<strong className="text-slate-800">有标签数据 (Labeled Data)</strong> 和
              <strong className="text-slate-800">无标签数据 (Unlabeled Data)</strong>。
              标签是数据的类别信息，通过按类别分组可视化，我们能够发现不同类别在特征空间中的分布规律。
            </p>
          </div>

          {/* 鸢尾花数据集介绍 */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
              鸢尾花数据集的三个类别
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">🌸</span>
                  <div>
                    <h4 className="font-bold text-blue-800">Setosa</h4>
                    <p className="text-blue-600 text-sm">山鸢尾</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm">花瓣小，与其他两类差异明显，最容易区分</p>
              </div>
              
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-5 border border-amber-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold">🌼</span>
                  <div>
                    <h4 className="font-bold text-amber-800">Versicolor</h4>
                    <p className="text-amber-600 text-sm">变色鸢尾</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm">中等大小，与 Virginica 有部分重叠</p>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-5 border border-emerald-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold">🌺</span>
                  <div>
                    <h4 className="font-bold text-emerald-800">Virginica</h4>
                    <p className="text-emerald-600 text-sm">维吉尼亚鸢尾</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm">花瓣较大，特征值整体偏高</p>
              </div>
            </div>
          </div>

          {/* 有标签 vs 无标签 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">🏷️</span>
              有标签 vs 无标签
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-400 text-sm font-medium mb-2">有标签数据 (Labeled)</div>
                <p className="text-slate-300 text-sm mb-3">
                  每个样本都有对应的类别标签
                </p>
                <div className="bg-slate-800 rounded-lg p-3 text-sm">
                  <div className="text-slate-400">应用场景</div>
                  <div className="text-amber-300 mt-1">监督学习：分类、回归</div>
                </div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-slate-400 text-sm font-medium mb-2">无标签数据 (Unlabeled)</div>
                <p className="text-slate-300 text-sm mb-3">
                  只有特征数据，没有类别信息
                </p>
                <div className="bg-slate-800 rounded-lg p-3 text-sm">
                  <div className="text-slate-400">应用场景</div>
                  <div className="text-slate-300 mt-1">无监督学习：聚类、降维</div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-slate-700/30 rounded-lg p-3 text-sm text-slate-400">
              💡 有标签数据是分类任务的基础，标签质量直接影响模型性能
            </div>
          </div>

          {/* Interactive Component */}
          <LabeledDataPlay />

          {/* 可视化方法 */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
              分类数据的可视化方法
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">📊</span>
                  <h4 className="font-bold text-slate-700">分组直方图</h4>
                </div>
                <p className="text-slate-600 text-sm">
                  按类别分组绘制直方图，对比各类在单一特征上的分布差异
                </p>
                <div className="mt-2 text-xs text-amber-600 bg-amber-50 rounded px-2 py-1 inline-block">
                  适合：单变量类别对比
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">🔵</span>
                  <h4 className="font-bold text-slate-700">分类散点图</h4>
                </div>
                <p className="text-slate-600 text-sm">
                  用不同颜色表示不同类别，观察类别在二维特征空间的分布
                </p>
                <div className="mt-2 text-xs text-blue-600 bg-blue-50 rounded px-2 py-1 inline-block">
                  适合：类别边界可视化
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">📈</span>
                  <h4 className="font-bold text-slate-700">平行坐标图</h4>
                </div>
                <p className="text-slate-600 text-sm">
                  每条线代表一个样本，穿过所有特征轴，展示多维特征模式
                </p>
                <div className="mt-2 text-xs text-purple-600 bg-purple-50 rounded px-2 py-1 inline-block">
                  适合：高维数据对比
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">🎻</span>
                  <h4 className="font-bold text-slate-700">小提琴图 / 箱线图</h4>
                </div>
                <p className="text-slate-600 text-sm">
                  展示各类别数据的分布形状、中位数、四分位数等统计量
                </p>
                <div className="mt-2 text-xs text-emerald-600 bg-emerald-50 rounded px-2 py-1 inline-block">
                  适合：分布形状对比
                </div>
              </div>
            </div>
          </div>

          {/* 关键发现 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🔍</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">从可视化中发现规律</h4>
                <ul className="text-amber-900/80 text-sm space-y-2">
                  <li>• <strong>Setosa 易于区分</strong>：花瓣长度(X₃)和花瓣宽度(X₄)明显小于其他两类</li>
                  <li>• <strong>Versicolor 与 Virginica 有重叠</strong>：这两类在特征空间中存在交叉区域</li>
                  <li>• <strong>花瓣特征区分度高</strong>：相比花萼，花瓣的长度和宽度更能区分不同品种</li>
                </ul>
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

        {/* Section 2.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              2.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">集中度量</h2>
              <p className="text-slate-500">均值、质心与其他集中趋势指标</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">集中趋势 (Central Tendency)</strong> 描述数据的"中心"在哪里。
              最常用的指标是<strong>算术平均值</strong>（均值），它是所有数据值的总和除以数据个数。
            </p>
          </div>

          {/* 均值公式 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">μ</span>
              算术平均值 (Arithmetic Mean)
            </h3>
            
            <div className="bg-slate-700/50 rounded-xl p-5 mb-4">
              <div className="text-center">
                <div className="text-2xl font-mono mb-2">
                  μ = mean(X) = (1/n) Σxᵢ
                </div>
                <div className="text-slate-400 text-sm">
                  = (x₁ + x₂ + x₃ + ... + xₙ) / n
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-700/30 rounded-lg p-3">
                <div className="text-rose-400 font-medium mb-1">总体均值 (Population Mean)</div>
                <div className="text-slate-300">μ：整个总体的真实均值</div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-3">
                <div className="text-rose-400 font-medium mb-1">样本均值 (Sample Mean)</div>
                <div className="text-slate-300">x̄：从样本估计的均值</div>
              </div>
            </div>
          </div>

          {/* 鸢尾花均值 */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-rose-500 rounded-full"></span>
              鸢尾花数据集的四个特征均值
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: '花萼长度', symbol: 'μ₁', value: 5.843, unit: 'cm' },
                { label: '花萼宽度', symbol: 'μ₂', value: 3.057, unit: 'cm' },
                { label: '花瓣长度', symbol: 'μ₃', value: 3.758, unit: 'cm' },
                { label: '花瓣宽度', symbol: 'μ₄', value: 1.199, unit: 'cm' },
              ].map((item, i) => (
                <div key={i} className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-4 border border-rose-200 text-center">
                  <div className="text-rose-600 font-bold text-lg">{item.symbol}</div>
                  <div className="text-2xl font-mono font-bold text-slate-800 my-1">{item.value}</div>
                  <div className="text-slate-500 text-xs">{item.label} ({item.unit})</div>
                </div>
              ))}
            </div>
          </div>

          {/* 质心概念 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎯</span>
              质心 (Centroid)
            </h3>
            <p className="text-slate-600 mb-4">
              在多维空间中，将各维度的均值组合起来，就得到了<strong>质心</strong>——数据的"重心"。
            </p>
            <div className="bg-slate-50 rounded-lg p-4 font-mono text-center">
              <div className="text-slate-700">
                <strong>μ</strong> = [μ₁, μ₂, μ₃, μ₄]ᵀ = [5.843, 3.057, 3.758, 1.199]ᵀ
              </div>
            </div>
            <p className="text-slate-500 text-sm mt-3">
              质心在聚类分析中非常重要，如 K-Means 算法就是基于质心进行迭代优化。
            </p>
          </div>

          {/* Interactive Component */}
          <CentralTendencyPlay />

          {/* 其他集中度量 */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-rose-500 rounded-full"></span>
              其他集中趋势度量
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center font-bold">M</span>
                  <h4 className="font-bold text-slate-700">中位数 (Median)</h4>
                </div>
                <p className="text-slate-600 text-sm mb-2">
                  将数据排序后位于中间位置的值。50% 的数据小于中位数，50% 大于。
                </p>
                <div className="text-xs text-purple-600 bg-purple-50 rounded px-2 py-1 inline-block">
                  对异常值不敏感
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center font-bold">Mo</span>
                  <h4 className="font-bold text-slate-700">众数 (Mode)</h4>
                </div>
                <p className="text-slate-600 text-sm mb-2">
                  出现频率最高的值。对于连续数据，通常使用区间众数。
                </p>
                <div className="text-xs text-emerald-600 bg-emerald-50 rounded px-2 py-1 inline-block">
                  适合分类数据
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">G</span>
                  <h4 className="font-bold text-slate-700">几何平均 (Geometric Mean)</h4>
                </div>
                <p className="text-slate-600 text-sm mb-2">
                  n 个正数乘积的 n 次方根。适合计算增长率的平均。
                </p>
                <div className="text-xs text-blue-600 bg-blue-50 rounded px-2 py-1 inline-block">
                  适合比率数据
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center font-bold">H</span>
                  <h4 className="font-bold text-slate-700">调和平均 (Harmonic Mean)</h4>
                </div>
                <p className="text-slate-600 text-sm mb-2">
                  倒数的算术平均的倒数。适合计算速率的平均。
                </p>
                <div className="text-xs text-amber-600 bg-amber-50 rounded px-2 py-1 inline-block">
                  适合速度/频率
                </div>
              </div>
            </div>
          </div>

          {/* 比较 */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-pink-50 border-l-4 border-rose-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-rose-800 mb-2">均值 vs 中位数</h4>
                <p className="text-rose-900/80 text-sm">
                  均值受异常值影响大，中位数更稳健。对于<strong>偏态分布</strong>，中位数通常比均值更能代表"典型值"。
                  例如收入分布中，少数高收入者会拉高均值，此时中位数更能反映普通人的收入水平。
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

        {/* Section 2.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              2.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">分散度量</h2>
              <p className="text-slate-500">极差、方差、标准差</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">分散度 (Dispersion)</strong> 描述数据的"离散程度"——数据点围绕中心的分散情况。
              常用指标包括<strong>极差</strong>、<strong>方差</strong>和<strong>标准差</strong>。
            </p>
          </div>

          {/* 极差 */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border border-orange-200">
            <h3 className="text-lg font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span className="w-8 h-8 bg-orange-500 text-white rounded-lg flex items-center justify-center text-sm">R</span>
              极差 (Range)
            </h3>
            <p className="text-orange-900/80 mb-4">
              最简单的分散度量，即最大值与最小值之差。
            </p>
            <div className="bg-white/60 rounded-lg p-4 font-mono text-center text-lg text-orange-800">
              Range(X) = max(X) − min(X)
            </div>
            <p className="text-orange-700 text-sm mt-3">
              ⚠️ 极差只考虑两个极端值，对异常值敏感，信息量有限。
            </p>
          </div>

          {/* 方差公式 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-violet-500 rounded-lg flex items-center justify-center">σ²</span>
              方差 (Variance)
            </h3>
            
            <div className="bg-slate-700/50 rounded-xl p-5 mb-4">
              <div className="text-center">
                <div className="text-xl font-mono mb-2">
                  σ² = Var(X) = (1/n) Σ(xᵢ − μ)²
                </div>
                <div className="text-slate-400 text-sm">
                  = 各数据点与均值之差的平方的平均值
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-700/30 rounded-lg p-3">
                <div className="text-violet-400 font-medium mb-1">总体方差</div>
                <div className="text-slate-300">σ²：除以 n</div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-3">
                <div className="text-violet-400 font-medium mb-1">样本方差</div>
                <div className="text-slate-300">s²：除以 n-1（无偏估计）</div>
              </div>
            </div>

            <div className="mt-4 text-slate-400 text-sm">
              💡 方差的单位是原数据单位的平方（如 cm²），不便于直接解释。
            </div>
          </div>

          {/* 标准差公式 */}
          <div className="bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl p-6 mb-8 border border-violet-200">
            <h3 className="text-lg font-bold text-violet-800 mb-3 flex items-center gap-2">
              <span className="w-8 h-8 bg-violet-600 text-white rounded-lg flex items-center justify-center">σ</span>
              标准差 (Standard Deviation)
            </h3>
            <p className="text-violet-900/80 mb-4">
              方差的平方根，与原数据单位相同，更易解释。
            </p>
            <div className="bg-white/60 rounded-lg p-4 font-mono text-center text-lg text-violet-800">
              σ = √Var(X) = √[(1/n) Σ(xᵢ − μ)²]
            </div>
          </div>

          {/* 鸢尾花标准差 */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-violet-500 rounded-full"></span>
              鸢尾花数据集的四个特征标准差
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: '花萼长度', symbol: 'σ₁', value: 0.825, unit: 'cm' },
                { label: '花萼宽度', symbol: 'σ₂', value: 0.434, unit: 'cm' },
                { label: '花瓣长度', symbol: 'σ₃', value: 1.759, unit: 'cm' },
                { label: '花瓣宽度', symbol: 'σ₄', value: 0.759, unit: 'cm' },
              ].map((item, i) => (
                <div key={i} className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-4 border border-violet-200 text-center">
                  <div className="text-violet-600 font-bold text-lg">{item.symbol}</div>
                  <div className="text-2xl font-mono font-bold text-slate-800 my-1">{item.value}</div>
                  <div className="text-slate-500 text-xs">{item.label} ({item.unit})</div>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-sm mt-3">
              花瓣长度(X₃)的标准差最大，说明该特征的数据分散程度最高。
            </p>
          </div>

          {/* Interactive Component */}
          <DispersionPlay />

          {/* 革命性交互组件：统计实验室 */}
          <div className="mt-12">
            <StatisticsLab />
          </div>

          {/* 68-95-99.7 法则 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              68-95-99.7 法则（经验法则）
            </h3>
            <p className="text-slate-600 mb-4">
              对于<strong>正态分布</strong>的数据：
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-violet-100 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-violet-700 mb-1">68%</div>
                <div className="text-violet-600 text-sm">的数据落在</div>
                <div className="font-mono text-violet-800 font-medium">μ ± σ</div>
              </div>
              <div className="bg-violet-50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-violet-600 mb-1">95%</div>
                <div className="text-violet-500 text-sm">的数据落在</div>
                <div className="font-mono text-violet-700 font-medium">μ ± 2σ</div>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">99.7%</div>
                <div className="text-purple-500 text-sm">的数据落在</div>
                <div className="font-mono text-purple-700 font-medium">μ ± 3σ</div>
              </div>
            </div>
          </div>

          {/* 应用场景 */}
          <div className="mt-10 bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-violet-800 mb-2">标准差的实际应用</h4>
                <ul className="text-violet-900/80 text-sm space-y-1">
                  <li>• <strong>质量控制</strong>：监控产品尺寸波动</li>
                  <li>• <strong>金融风险</strong>：衡量投资收益的波动性</li>
                  <li>• <strong>异常检测</strong>：超出 μ±3σ 的数据可能是异常值</li>
                  <li>• <strong>标准化</strong>：z-score = (x−μ)/σ</li>
                </ul>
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

        {/* Section 2.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              2.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">分位数</h2>
              <p className="text-slate-500">四分位、百分位与数据划分</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">分位数 (Quantile)</strong> 将有序数据按比例划分成若干等份。
              不同的划分方式产生不同类型的分位数。
            </p>
          </div>

          {/* 分位数类型 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center font-bold text-sm">2</span>
                <h4 className="font-bold text-slate-700">二分位数</h4>
              </div>
              <p className="text-slate-600 text-sm">
                即<strong>中位数 (Median)</strong>，将数据分成两半。
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-teal-200 shadow-sm bg-gradient-to-br from-teal-50/50 to-white">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center font-bold text-sm">4</span>
                <h4 className="font-bold text-slate-700">四分位数</h4>
              </div>
              <p className="text-slate-600 text-sm">
                <strong>Quartiles</strong>：Q₁(25%)、Q₂(50%)、Q₃(75%)
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">10</span>
                <h4 className="font-bold text-slate-700">十分位数</h4>
              </div>
              <p className="text-slate-600 text-sm">
                <strong>Deciles</strong>：将数据分成10等份。
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-violet-200 shadow-sm bg-gradient-to-br from-violet-50/50 to-white">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-violet-100 text-violet-600 rounded-lg flex items-center justify-center font-bold text-xs">100</span>
                <h4 className="font-bold text-slate-700">百分位数</h4>
              </div>
              <p className="text-slate-600 text-sm">
                <strong>Percentile</strong>：将数据分成100等份，最常用。
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm col-span-full lg:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">📊</span>
                <h4 className="font-bold text-slate-700">其他分位数</h4>
              </div>
              <p className="text-slate-600 text-sm">
                五分位数 (Quintiles)、八分位数 (Octiles)、二十分位数 (Vigintiles) 等
              </p>
            </div>
          </div>

          {/* 四分位数详解 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">Q</span>
              四分位数 (Quartiles)
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-blue-500/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-blue-400">Q₁</div>
                <div className="text-blue-300 text-sm">25% 分位</div>
                <div className="text-slate-400 text-xs mt-1">下四分位数</div>
              </div>
              <div className="bg-red-500/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-red-400">Q₂</div>
                <div className="text-red-300 text-sm">50% 分位</div>
                <div className="text-slate-400 text-xs mt-1">中位数</div>
              </div>
              <div className="bg-emerald-500/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-emerald-400">Q₃</div>
                <div className="text-emerald-300 text-sm">75% 分位</div>
                <div className="text-slate-400 text-xs mt-1">上四分位数</div>
              </div>
            </div>

            <div className="bg-slate-700/50 rounded-xl p-4">
              <div className="text-center">
                <div className="text-lg font-mono mb-2">
                  IQR = Q₃ − Q₁
                </div>
                <div className="text-slate-400 text-sm">
                  四分位距 (Interquartile Range)：中间50%数据的范围
                </div>
              </div>
            </div>
          </div>

          {/* 鸢尾花分位数 */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-teal-500 rounded-full"></span>
              鸢尾花数据集分位数统计
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-teal-50">
                    <th className="border border-teal-200 px-3 py-2 text-left text-teal-800">特征</th>
                    <th className="border border-teal-200 px-3 py-2 text-center text-teal-800">min</th>
                    <th className="border border-teal-200 px-3 py-2 text-center text-blue-700">Q₁ (25%)</th>
                    <th className="border border-teal-200 px-3 py-2 text-center text-red-700">Q₂ (50%)</th>
                    <th className="border border-teal-200 px-3 py-2 text-center text-emerald-700">Q₃ (75%)</th>
                    <th className="border border-teal-200 px-3 py-2 text-center text-teal-800">max</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'X₁ 花萼长度', min: 4.3, q1: 5.1, q2: 5.8, q3: 6.4, max: 7.9 },
                    { name: 'X₂ 花萼宽度', min: 2.0, q1: 2.8, q2: 3.0, q3: 3.3, max: 4.4 },
                    { name: 'X₃ 花瓣长度', min: 1.0, q1: 1.6, q2: 4.35, q3: 5.1, max: 6.9 },
                    { name: 'X₄ 花瓣宽度', min: 0.1, q1: 0.3, q2: 1.3, q3: 1.8, max: 2.5 },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="border border-slate-200 px-3 py-2 font-medium">{row.name}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center font-mono">{row.min}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center font-mono text-blue-600">{row.q1}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center font-mono text-red-600">{row.q2}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center font-mono text-emerald-600">{row.q3}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center font-mono">{row.max}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Component */}
          <QuantilePlay />

          {/* 异常值检测 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⚠️</span>
              基于 IQR 的异常值检测
            </h3>
            <p className="text-slate-600 mb-4">
              使用四分位距识别异常值是一种稳健的方法：
            </p>
            <div className="bg-slate-50 rounded-lg p-4 font-mono text-center text-sm mb-4">
              <div className="text-slate-700">
                异常值范围：x &lt; Q₁ − 1.5×IQR &nbsp;或&nbsp; x &gt; Q₃ + 1.5×IQR
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-amber-50 rounded-lg p-3">
                <div className="text-amber-700 font-medium">下界</div>
                <div className="text-amber-600">Q₁ − 1.5×IQR</div>
              </div>
              <div className="bg-amber-50 rounded-lg p-3">
                <div className="text-amber-700 font-medium">上界</div>
                <div className="text-amber-600">Q₃ + 1.5×IQR</div>
              </div>
            </div>
          </div>

          {/* 百分位数应用 */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 border-l-4 border-teal-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-teal-800 mb-2">百分位数的实际应用</h4>
                <ul className="text-teal-900/80 text-sm space-y-1">
                  <li>• <strong>成绩排名</strong>：学生成绩处于第90百分位表示超过90%的人</li>
                  <li>• <strong>性能监控</strong>：P95、P99延迟是系统性能的关键指标</li>
                  <li>• <strong>金融分析</strong>：VaR(风险价值)使用特定百分位数</li>
                  <li>• <strong>健康标准</strong>：儿童生长曲线使用百分位数衡量</li>
                </ul>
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

        {/* Section 2.8 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-sky-100 text-sky-700 rounded-xl font-bold text-lg">
              2.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">箱型图</h2>
              <p className="text-slate-500">小提琴图、分布散点图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">箱型图 (Box Plot)</strong> 是一种基于五数概括的可视化工具，
              能够同时展示数据的集中趋势、分散程度和异常值。
            </p>
          </div>

          {/* 箱型图结构 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📦</span>
              箱型图结构解析
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-1 bg-slate-400"></div>
                  <div>
                    <div className="text-slate-300 font-medium">上须 (Upper Whisker)</div>
                    <div className="text-slate-500 text-xs">min(max, Q₃ + 1.5×IQR)</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-6 bg-sky-400/30 border-2 border-sky-400 rounded"></div>
                  <div>
                    <div className="text-slate-300 font-medium">箱体 (Box)</div>
                    <div className="text-slate-500 text-xs">从 Q₁ 到 Q₃，包含50%的数据</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-1 bg-red-500"></div>
                  <div>
                    <div className="text-slate-300 font-medium">中位数线 (Median)</div>
                    <div className="text-slate-500 text-xs">Q₂，箱内的红线</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-1 bg-slate-400"></div>
                  <div>
                    <div className="text-slate-300 font-medium">下须 (Lower Whisker)</div>
                    <div className="text-slate-500 text-xs">max(min, Q₁ − 1.5×IQR)</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full border-2 border-orange-500"></div>
                  <div>
                    <div className="text-slate-300 font-medium">异常值 (Outliers)</div>
                    <div className="text-slate-500 text-xs">超出须范围的点</div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-sm text-slate-300 mb-3">五数概括 (Five-Number Summary)</div>
                <div className="space-y-2 text-sm font-mono">
                  <div className="flex justify-between"><span className="text-slate-400">最小值</span><span>min</span></div>
                  <div className="flex justify-between"><span className="text-blue-400">下四分位</span><span>Q₁ (25%)</span></div>
                  <div className="flex justify-between"><span className="text-red-400">中位数</span><span>Q₂ (50%)</span></div>
                  <div className="flex justify-between"><span className="text-emerald-400">上四分位</span><span>Q₃ (75%)</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">最大值</span><span>max</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* 三种图对比 */}
          <div className="grid md:grid-cols-3 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-sky-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📦</span>
                <h4 className="font-bold text-slate-700">箱型图</h4>
              </div>
              <p className="text-slate-600 text-sm mb-3">
                展示五数概括，快速了解数据分布的中心和离散程度。
              </p>
              <div className="text-xs text-sky-600 bg-sky-50 rounded px-2 py-1 inline-block">
                适合多组数据对比
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-violet-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🎻</span>
                <h4 className="font-bold text-slate-700">小提琴图</h4>
              </div>
              <p className="text-slate-600 text-sm mb-3">
                箱型图 + 核密度估计，展示完整的分布形状。
              </p>
              <div className="text-xs text-violet-600 bg-violet-50 rounded px-2 py-1 inline-block">
                可见多峰分布
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-amber-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🐝</span>
                <h4 className="font-bold text-slate-700">蜂群图</h4>
              </div>
              <p className="text-slate-600 text-sm mb-3">
                展示每个数据点的位置，不丢失任何信息。
              </p>
              <div className="text-xs text-amber-600 bg-amber-50 rounded px-2 py-1 inline-block">
                适合小数据集
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BoxPlotPlay />

          {/* 优缺点 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-200">
              <h4 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
                <span>✅</span> 箱型图优点
              </h4>
              <ul className="text-emerald-900/80 text-sm space-y-1">
                <li>• 紧凑地展示分布特征</li>
                <li>• 便于多组数据对比</li>
                <li>• 自动识别异常值</li>
                <li>• 对极端值不敏感</li>
              </ul>
            </div>
            
            <div className="bg-red-50 rounded-xl p-5 border border-red-200">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <span>⚠️</span> 箱型图局限
              </h4>
              <ul className="text-red-900/80 text-sm space-y-1">
                <li>• 无法显示分布形状（如双峰）</li>
                <li>• 隐藏了具体数据点</li>
                <li>• 对小样本可能误导</li>
                <li>• 需配合其他图表使用</li>
              </ul>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-sky-50 to-blue-50 border-l-4 border-sky-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-sky-800 mb-2">何时使用哪种图？</h4>
                <ul className="text-sky-900/80 text-sm space-y-1">
                  <li>• <strong>快速对比</strong>：使用箱型图</li>
                  <li>• <strong>查看分布形状</strong>：使用小提琴图</li>
                  <li>• <strong>展示所有数据</strong>：使用蜂群图或分布散点图</li>
                  <li>• <strong>综合分析</strong>：组合使用（如箱型图+散点图叠加）</li>
                </ul>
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

        {/* Section 2.9 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-fuchsia-100 text-fuchsia-700 rounded-xl font-bold text-lg">
              2.9
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">中心距</h2>
              <p className="text-slate-500">均值、方差、偏度、峰度</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">矩 (Moment)</strong> 是描述分布形状的数学工具。
              <strong>中心距</strong>以均值为中心计算，不同阶数的中心距揭示分布的不同特征。
            </p>
          </div>

          {/* 四阶中心距 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              四阶中心距概览
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-400 font-bold mb-1">1阶：均值 μ</div>
                <div className="text-slate-300 text-sm mb-2">数据的中心位置</div>
                <div className="font-mono text-xs text-slate-400">μ = (1/n)Σxᵢ</div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-emerald-400 font-bold mb-1">2阶：方差 σ²</div>
                <div className="text-slate-300 text-sm mb-2">数据的分散程度</div>
                <div className="font-mono text-xs text-slate-400">σ² = (1/n)Σ(xᵢ−μ)²</div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-blue-400 font-bold mb-1">3阶：偏度 S</div>
                <div className="text-slate-300 text-sm mb-2">分布的对称性</div>
                <div className="font-mono text-xs text-slate-400">S = (1/n)Σ[(xᵢ−μ)/σ]³</div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-400 font-bold mb-1">4阶：峰度 K</div>
                <div className="text-slate-300 text-sm mb-2">尾部的厚度</div>
                <div className="font-mono text-xs text-slate-400">K = (1/n)Σ[(xᵢ−μ)/σ]⁴</div>
              </div>
            </div>
          </div>

          {/* 偏度详解 */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              偏度 (Skewness)
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-200 text-center">
                <div className="text-3xl mb-2">⚖️</div>
                <div className="font-bold text-emerald-700">S ≈ 0</div>
                <div className="text-emerald-600 text-sm">对称分布</div>
                <div className="text-xs text-slate-500 mt-2">均值 = 中位数 = 众数</div>
              </div>
              <div className="bg-amber-50 rounded-xl p-5 border border-amber-200 text-center">
                <div className="text-3xl mb-2">→</div>
                <div className="font-bold text-amber-700">S &gt; 0</div>
                <div className="text-amber-600 text-sm">正偏（右偏）</div>
                <div className="text-xs text-slate-500 mt-2">右尾较长，众数 &lt; 中位数 &lt; 均值</div>
              </div>
              <div className="bg-blue-50 rounded-xl p-5 border border-blue-200 text-center">
                <div className="text-3xl mb-2">←</div>
                <div className="font-bold text-blue-700">S &lt; 0</div>
                <div className="text-blue-600 text-sm">负偏（左偏）</div>
                <div className="text-xs text-slate-500 mt-2">左尾较长，均值 &lt; 中位数 &lt; 众数</div>
              </div>
            </div>
          </div>

          {/* 峰度详解 */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-violet-500 rounded-full"></span>
              峰度 (Kurtosis)
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-red-50 rounded-xl p-5 border border-red-200 text-center">
                <div className="text-3xl mb-2">🔺</div>
                <div className="font-bold text-red-700">K &gt; 3</div>
                <div className="text-red-600 text-sm">尖峰 (Leptokurtic)</div>
                <div className="text-xs text-slate-500 mt-2">厚尾，极端值较多</div>
              </div>
              <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-200 text-center">
                <div className="text-3xl mb-2">🔔</div>
                <div className="font-bold text-emerald-700">K = 3</div>
                <div className="text-emerald-600 text-sm">正态 (Mesokurtic)</div>
                <div className="text-xs text-slate-500 mt-2">正态分布的峰度</div>
              </div>
              <div className="bg-violet-50 rounded-xl p-5 border border-violet-200 text-center">
                <div className="text-3xl mb-2">⬛</div>
                <div className="font-bold text-violet-700">K &lt; 3</div>
                <div className="text-violet-600 text-sm">平峰 (Platykurtic)</div>
                <div className="text-xs text-slate-500 mt-2">薄尾，数据更集中</div>
              </div>
            </div>
            
            <div className="bg-slate-100 rounded-lg p-4 text-sm text-slate-600">
              💡 <strong>超额峰度</strong> (Excess Kurtosis) = K − 3，使正态分布的超额峰度为0，便于解释。
            </div>
          </div>

          {/* Interactive Component */}
          <MomentsPlay />

          {/* 革命性交互组件：分布变形器 */}
          <div className="mt-12">
            <DistributionMorpher />
          </div>

          {/* 革命性交互组件：公式推导可视化器 */}
          <div className="mt-12">
            <FormulaDerivationVisualizer />
          </div>

          {/* 鸢尾花偏度峰度 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🌸</span>
              鸢尾花数据集的偏度与峰度
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-fuchsia-50">
                    <th className="border border-fuchsia-200 px-3 py-2 text-left">特征</th>
                    <th className="border border-fuchsia-200 px-3 py-2 text-center">偏度 S</th>
                    <th className="border border-fuchsia-200 px-3 py-2 text-center">解释</th>
                    <th className="border border-fuchsia-200 px-3 py-2 text-center">峰度 K</th>
                    <th className="border border-fuchsia-200 px-3 py-2 text-center">解释</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'X₁ 花萼长度', skew: 0.315, skewDesc: '轻微右偏', kurt: -0.552, kurtDesc: '平峰' },
                    { name: 'X₂ 花萼宽度', skew: 0.319, skewDesc: '轻微右偏', kurt: 0.228, kurtDesc: '≈正态' },
                    { name: 'X₃ 花瓣长度', skew: -0.275, skewDesc: '轻微左偏', kurt: -1.402, kurtDesc: '平峰' },
                    { name: 'X₄ 花瓣宽度', skew: -0.103, skewDesc: '≈对称', kurt: -1.341, kurtDesc: '平峰' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="border border-slate-200 px-3 py-2 font-medium">{row.name}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center font-mono">{row.skew.toFixed(3)}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center text-slate-500 text-xs">{row.skewDesc}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center font-mono">{row.kurt.toFixed(3)}</td>
                      <td className="border border-slate-200 px-3 py-2 text-center text-slate-500 text-xs">{row.kurtDesc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-500 text-xs mt-3">
              * 峰度值为超额峰度 (Excess Kurtosis)，即 K−3
            </p>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-r from-fuchsia-50 to-pink-50 border-l-4 border-fuchsia-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-fuchsia-800 mb-2">偏度与峰度的应用</h4>
                <ul className="text-fuchsia-900/80 text-sm space-y-1">
                  <li>• <strong>正态性检验</strong>：偏度≈0且峰度≈3表示接近正态分布</li>
                  <li>• <strong>金融风险</strong>：高峰度意味着更多极端收益/损失（黑天鹅事件）</li>
                  <li>• <strong>数据预处理</strong>：高偏度数据可能需要对数变换</li>
                  <li>• <strong>模型选择</strong>：某些模型假设数据正态，需检查偏度峰度</li>
                </ul>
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

        {/* Section 2.10 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-lime-100 text-lime-700 rounded-xl font-bold text-lg">
              2.10
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多元变量关系</h2>
              <p className="text-slate-500">协方差矩阵、相关性系数矩阵</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              当数据有多个特征时，我们需要分析变量之间的<strong className="text-slate-800">协变关系</strong>。
              <strong>协方差</strong>和<strong>相关系数</strong>是度量两变量线性关系的重要工具。
            </p>
          </div>

          {/* 协方差 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              协方差 (Covariance)
            </h3>
            
            <div className="bg-slate-700/50 rounded-xl p-5 mb-4">
              <div className="text-center">
                <div className="text-xl font-mono mb-2">
                  Cov(X, Y) = E[(X − μₓ)(Y − μᵧ)]
                </div>
                <div className="text-slate-400 text-sm">
                  = (1/n) Σ(xᵢ − μₓ)(yᵢ − μᵧ)
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-red-500/20 rounded-lg p-3 text-center">
                <div className="text-red-300 font-medium">Cov &gt; 0</div>
                <div className="text-slate-300 text-xs">正相关：同增同减</div>
              </div>
              <div className="bg-slate-500/30 rounded-lg p-3 text-center">
                <div className="text-slate-300 font-medium">Cov ≈ 0</div>
                <div className="text-slate-400 text-xs">无线性关系</div>
              </div>
              <div className="bg-blue-500/20 rounded-lg p-3 text-center">
                <div className="text-blue-300 font-medium">Cov &lt; 0</div>
                <div className="text-slate-300 text-xs">负相关：一增一减</div>
              </div>
            </div>
          </div>

          {/* 相关系数 */}
          <div className="bg-gradient-to-br from-lime-50 to-emerald-50 rounded-xl p-6 mb-10 border border-lime-200">
            <h3 className="text-lg font-bold text-lime-800 mb-3 flex items-center gap-2">
              <span className="w-8 h-8 bg-lime-600 text-white rounded-lg flex items-center justify-center">ρ</span>
              皮尔逊相关系数 (Pearson Correlation)
            </h3>
            <p className="text-lime-900/80 mb-4">
              标准化的协方差，范围 [-1, 1]，消除了量纲影响。
            </p>
            <div className="bg-white/60 rounded-lg p-4 font-mono text-center text-lg text-lime-800 mb-4">
              ρ = Cov(X, Y) / (σₓ × σᵧ)
            </div>
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-red-100 rounded-lg p-3 text-center">
                <div className="font-bold text-red-700">ρ = +1</div>
                <div className="text-red-600 text-xs">完全正相关</div>
              </div>
              <div className="bg-slate-100 rounded-lg p-3 text-center">
                <div className="font-bold text-slate-700">ρ = 0</div>
                <div className="text-slate-600 text-xs">无线性相关</div>
              </div>
              <div className="bg-blue-100 rounded-lg p-3 text-center">
                <div className="font-bold text-blue-700">ρ = -1</div>
                <div className="text-blue-600 text-xs">完全负相关</div>
              </div>
            </div>
          </div>

          {/* 矩阵形式 */}
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-slate-700 text-white rounded-lg flex items-center justify-center font-bold">Σ</span>
                <h4 className="font-bold text-slate-700">协方差矩阵</h4>
              </div>
              <p className="text-slate-600 text-sm mb-3">
                对角线是各变量的方差，非对角线是变量间的协方差。
              </p>
              <div className="text-xs text-slate-500">
                大小：D × D（D 为特征数）
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-lime-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-lime-600 text-white rounded-lg flex items-center justify-center font-bold">R</span>
                <h4 className="font-bold text-slate-700">相关性矩阵</h4>
              </div>
              <p className="text-slate-600 text-sm mb-3">
                对角线全为1，非对角线是变量间的相关系数。
              </p>
              <div className="text-xs text-slate-500">
                所有值都在 [-1, 1] 范围内
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <CovariancePlay />

          {/* 鸢尾花发现 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🌸</span>
              鸢尾花数据集的相关性发现
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-50 rounded-lg p-4">
                <div className="text-red-700 font-bold mb-2">高度正相关</div>
                <ul className="text-red-600 text-sm space-y-1">
                  <li>• X₃-X₄ (花瓣长宽): ρ = 0.96</li>
                  <li>• X₁-X₃ (花萼长-花瓣长): ρ = 0.87</li>
                  <li>• X₁-X₄ (花萼长-花瓣宽): ρ = 0.82</li>
                </ul>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-blue-700 font-bold mb-2">弱/负相关</div>
                <ul className="text-blue-600 text-sm space-y-1">
                  <li>• X₁-X₂ (花萼长宽): ρ = -0.12</li>
                  <li>• X₂-X₃ (花萼宽-花瓣长): ρ = -0.43</li>
                  <li>• X₂-X₄ (花萼宽-花瓣宽): ρ = -0.37</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 应用 */}
          <div className="mt-10 bg-gradient-to-r from-lime-50 to-green-50 border-l-4 border-lime-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-lime-800 mb-2">协方差与相关性的应用</h4>
                <ul className="text-lime-900/80 text-sm space-y-1">
                  <li>• <strong>特征选择</strong>：去除高度相关的冗余特征</li>
                  <li>• <strong>PCA 降维</strong>：基于协方差矩阵进行主成分分析</li>
                  <li>• <strong>多重共线性</strong>：检测回归模型中的共线问题</li>
                  <li>• <strong>投资组合</strong>：分析资产间的相关性以分散风险</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本节小结
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <h4 className="font-semibold text-cyan-700 mb-3">2.1 统计工具</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                  描述统计
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                  推断统计
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-700 mb-3">2.2 直方图</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  频数/概率/密度
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  单变量分布
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-indigo-700 mb-3">2.3 散点图</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  联合/边缘分布
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  变量相关性
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-amber-700 mb-3">2.4 有标签</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  分类可视化
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-rose-700 mb-3">2.5 集中度</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                  均值/质心
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-violet-700 mb-3">2.6 分散度</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
                  方差/标准差
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-teal-700 mb-3">2.7 分位数</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                  四分位/IQR
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sky-700 mb-3">2.8 箱型图</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-sky-500 rounded-full"></span>
                  小提琴图
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-fuchsia-700 mb-3">2.9 中心距</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full"></span>
                  偏度/峰度
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lime-700 mb-3">2.10 多元关系</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-lime-500 rounded-full"></span>
                  协方差/相关性
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5" className="flex items-center gap-2 text-cyan-600 hover:text-cyan-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回目录
          </Link>
          <Link href="/book5/ch03" className="flex items-center gap-2 text-cyan-600 hover:text-cyan-500 transition">
            第3章 概率 →
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
