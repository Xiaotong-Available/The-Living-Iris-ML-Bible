'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const OutlierImpactVisualizer = dynamic(() => import('@/components/book6/OutlierImpactVisualizer'), { ssr: false });
const HistogramPercentileVisualizer = dynamic(() => import('@/components/book6/HistogramPercentileVisualizer'), { ssr: false });
const BoxplotInteractiveVisualizer = dynamic(() => import('@/components/book6/BoxplotInteractiveVisualizer'), { ssr: false });
const ZScoreOutlierVisualizer = dynamic(() => import('@/components/book6/ZScoreOutlierVisualizer'), { ssr: false });
const PairplotVisualizer = dynamic(() => import('@/components/book6/PairplotVisualizer'), { ssr: false });
const QQPlotVisualizer = dynamic(() => import('@/components/book6/QQPlotVisualizer'), { ssr: false });
const MahalanobisDistanceVisualizer = dynamic(() => import('@/components/book6/MahalanobisDistanceVisualizer'), { ssr: false });
const KDEOutlierDetector = dynamic(() => import('@/components/book6/KDEOutlierDetector'), { ssr: false });
const MLOutlierDetector = dynamic(() => import('@/components/book6/MLOutlierDetector'), { ssr: false });

export default function Chapter03() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-red-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Chapter 03
            </span>
            <span className="bg-red-500/50 px-3 py-1 rounded-full text-sm">
              Detecting Outliers
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">离群值检测</h1>
          <p className="text-xl text-red-100 max-w-2xl">
            通过交互式可视化理解离群值的破坏力，掌握多种检测方法
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🎯 影响可视化</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">📊 直方图分析</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">📈 百分位检测</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🔍 实时对比</span>
          </div>
        </div>
      </header>

      {/* Quote */}
      <div className="max-w-4xl mx-auto px-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-red-500">
          <p className="text-lg text-slate-600 italic">
            "数学领域，提出问题比解决问题，更珍贵。"
          </p>
          <p className="text-slate-400 mt-2 text-sm">
            — 格奥尔格·康托尔 (Georg Cantor)，德国数学家，1845-1918
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Section 3.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-700 rounded-xl font-bold text-lg">
              3.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">这几个数有点不合群？</h2>
              <p className="text-slate-500">理解离群值的定义和破坏力</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>离群值（Outlier）</strong>，又称逸出值、异常值，指的是样本数据中和其他数值差别较大的数值，也就是明显地偏大或偏小的值。离群值可能由测量误差、数据录入错误、或真实的异常现象产生。
            </p>
          </div>

          {/* 离群值的三个来源 */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border border-orange-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">⚠️</span>
                <h3 className="font-bold text-orange-800">测量误差</h3>
              </div>
              <p className="text-sm text-slate-600 mb-2">
                设备故障、环境干扰等导致的异常读数
              </p>
              <div className="bg-white rounded-lg p-2 text-xs text-orange-700">
                <strong>例如：</strong>温度传感器故障读出-999°C
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-5 border border-yellow-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">✏️</span>
                <h3 className="font-bold text-yellow-800">录入错误</h3>
              </div>
              <p className="text-sm text-slate-600 mb-2">
                人为失误导致的数据输入错误
              </p>
              <div className="bg-white rounded-lg p-2 text-xs text-yellow-700">
                <strong>例如：</strong>鸢尾花花萼长度误输为5.2米（应为5.2cm）
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">💎</span>
                <h3 className="font-bold text-purple-800">真实异常</h3>
              </div>
              <p className="text-sm text-slate-600 mb-2">
                罕见但真实存在的极端情况
              </p>
              <div className="bg-white rounded-lg p-2 text-xs text-purple-700">
                <strong>例如：</strong>极端天气事件、黑天鹅事件
              </div>
            </div>
          </div>

          {/* 离群值破坏力 */}
          <div className="bg-red-50 rounded-2xl p-6 mb-8 border-2 border-red-200">
            <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
              <span>💥</span>
              <span>离群值的破坏力</span>
            </h3>
            <p className="text-slate-700 mb-4">
              离群值可能对多种统计分析造成严重影响：
            </p>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                { metric: '均值', impact: '极度敏感', severity: 'high' },
                { metric: '方差/标准差', impact: '显著增大', severity: 'high' },
                { metric: '线性回归', impact: '斜率偏移', severity: 'high' },
                { metric: '相关性', impact: '虚假相关', severity: 'medium' },
                { metric: '最大/最小值', impact: '直接污染', severity: 'high' },
                { metric: '中位数', impact: '相对稳健', severity: 'low' },
              ].map(({ metric, impact, severity }) => (
                <div key={metric} className={`bg-white rounded-lg p-3 border-2 ${
                  severity === 'high' ? 'border-red-300' : severity === 'medium' ? 'border-orange-300' : 'border-green-300'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{metric}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      severity === 'high' ? 'bg-red-100 text-red-700' : 
                      severity === 'medium' ? 'bg-orange-100 text-orange-700' : 
                      'bg-green-100 text-green-700'
                    }`}>
                      {impact}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <OutlierImpactVisualizer />

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-blue-500 text-xl">🎓</span>
            <div className="text-blue-800 text-sm">
              <strong>关键洞察：</strong>
              <div className="mt-2 space-y-1 text-xs">
                <div>• 即使1-2个离群点，也可能让方差增加100%以上</div>
                <div>• 回归线斜率会被离群点"拉扯"，导致预测偏差</div>
                <div>• 中位数相对稳健，这也是为什么有时用中位数代替均值</div>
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

        {/* Section 3.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              3.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">直方图：单一特征分布</h2>
              <p className="text-slate-500">用百分位界定分布边界，识别潜在离群值</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>直方图（Histogram）</strong>是观察数据分布最直观的方法。通过顺序排列数据，离群值必然出现在分布的两端。结合<strong>百分位（Percentile）</strong>，我们可以精确界定"尾部"数据的边界。
            </p>
          </div>

          {/* 百分位概念 */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 mb-8 border border-blue-200">
            <h3 className="text-xl font-bold text-blue-800 mb-4">📐 什么是百分位？</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-blue-700 mb-2">定义</h4>
                <p className="text-sm text-slate-600">
                  将数据按升序排列后，第P%个位置的值称为P百分位。例如，第50百分位（中位数）表示50%的数据小于等于该值。
                </p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-blue-700 mb-2">计算方法</h4>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>1. 将n个数据排序</div>
                  <div>2. 计算位置：index = (P/100) × (n-1)</div>
                  <div>3. 若index为整数，取该位置值</div>
                  <div>4. 否则，对相邻两值线性插值</div>
                </div>
              </div>
            </div>
          </div>

          {/* 两种百分位模式 */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-5 border-2 border-red-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🔴</span>
                <h4 className="font-bold text-red-800">离群值检测模式</h4>
              </div>
              <p className="text-sm text-slate-600 mb-3">
                使用1%和99%百分位界定分布的左尾和右尾
              </p>
              <div className="bg-white rounded-lg p-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">1%百分位：</span>
                  <span className="font-bold text-red-700">左尾边界</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">50%百分位：</span>
                  <span className="font-bold text-blue-700">中位数</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">99%百分位：</span>
                  <span className="font-bold text-red-700">右尾边界</span>
                </div>
              </div>
              <div className="mt-3 text-xs text-red-700">
                💡 超出[1%, 99%]范围的值可能是离群点
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🟢</span>
                <h4 className="font-bold text-green-800">四分位数模式</h4>
              </div>
              <p className="text-sm text-slate-600 mb-3">
                使用25%、50%、75%将数据分为四份
              </p>
              <div className="bg-white rounded-lg p-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">25%百分位(Q1)：</span>
                  <span className="font-bold text-green-700">第一四分位</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">50%百分位(Q2)：</span>
                  <span className="font-bold text-blue-700">中位数</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">75%百分位(Q3)：</span>
                  <span className="font-bold text-green-700">第三四分位</span>
                </div>
              </div>
              <div className="mt-3 text-xs text-green-700">
                💡 IQR = Q3 - Q1，用于箱型图定义离群值
              </div>
            </div>
          </div>

          <HistogramPercentileVisualizer />

          {/* KDE和Rug图说明 */}
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span>📈</span>
                <span>KDE密度曲线</span>
              </h4>
              <p className="text-xs text-slate-600 mb-2">
                核密度估计（Kernel Density Estimation）用平滑曲线展示数据分布
              </p>
              <div className="bg-white rounded-lg p-2 text-xs">
                <div className="text-green-700 space-y-1">
                  <div>✓ 比直方图更平滑</div>
                  <div>✓ 不受箱宽影响</div>
                  <div>✓ 更好展示多峰分布</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 border border-slate-200">
              <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <span>📏</span>
                <span>Rug图（毯图）</span>
              </h4>
              <p className="text-xs text-slate-600 mb-2">
                在X轴上用短竖线标注每个数据点的精确位置
              </p>
              <div className="bg-white rounded-lg p-2 text-xs">
                <div className="text-slate-700 space-y-1">
                  <div>✓ 保留原始数据信息</div>
                  <div>✓ 显示数据密集区域</div>
                  <div>✓ 识别离群点聚集</div>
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

        {/* Section 3.3 散点图：成对特征分布 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              3.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">散点图：成对特征分布</h2>
              <p className="text-slate-500">多变量可视化，发现多维离群值</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              前面讲的可视化方案均用来发现<strong>单一特征</strong>可能存在的离群值。采用<strong>散点图</strong>，可以发现<strong>成对特征</strong>数据可能存在的离散点。通过观察多个特征的交互关系，能够识别出单变量分析难以发现的异常模式。
            </p>
          </div>

          <PairplotVisualizer />

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-purple-500 text-xl">💡</span>
            <div className="text-purple-800 text-sm">
              <strong>多维离群值的重要性：</strong>
              <div className="mt-2 space-y-1 text-xs">
                <div>• 某些点在单个特征上看起来正常，但在多个特征的组合上却是异常的</div>
                <div>• 成对特征分析图（Pairplot）可以同时观察所有特征对的关系</div>
                <div>• 散点图上远离主体分布的点，以及KDE等高线图上密度极低的区域都可能包含离群值</div>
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

        {/* Section 3.4 QQ图 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              3.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">QQ图：分位数-分位数</h2>
              <p className="text-slate-500">检验正态性，识别尾部离群值</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>QQ图（Quantile-Quantile Plot）</strong>是散点图的一种，也可以用来发现离群值。《统计至简》第9章介绍过QQ图。QQ图的横坐标为某一样本的分位数，纵坐标则是另一样本的分位数。QQ图的纵坐标一般是正态分布，当然也可以是其他分布。
            </p>
          </div>

          <QQPlotVisualizer />

          <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-cyan-500 text-xl">📊</span>
            <div className="text-cyan-800 text-sm">
              <strong>QQ图与离群值检测：</strong>
              <div className="mt-2 space-y-1 text-xs">
                <div>• 如果两分布相似，散点在QQ图上趋近于落在一条直线上</div>
                <div>• 两端明显偏离参考线的点可能是离群值</div>
                <div>• 不同的数据分布对应特定的QQ图形态特征</div>
                <div>• 《统计至简》第9章详细介绍如何通过QQ图判断原始数据分布特点</div>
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

        {/* Section 3.5 箱型图 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              3.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">箱型图：IQR方法的可视化</h2>
              <p className="text-slate-500">四分位数与1.5×IQR规则</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>箱型图（Box Plot）</strong>是John Tukey在1977年提出的经典可视化方法。它利用<strong>四分位数（Quartiles）</strong>和<strong>四分位距（IQR）</strong>来识别离群值，比百分位方法更加稳健。
            </p>
          </div>

          {/* 箱型图结构讲解 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-8 border border-purple-200">
            <h3 className="text-xl font-bold text-purple-800 mb-4">📦 箱型图的五大要素</h3>
            <div className="grid md:grid-cols-5 gap-3">
              {[
                { element: '下须', desc: '≥ 下界的最小值', color: 'purple' },
                { element: 'Q1 (25%)', desc: '第一四分位数', color: 'blue' },
                { element: 'Q2 (50%)', desc: '中位数', color: 'green' },
                { element: 'Q3 (75%)', desc: '第三四分位数', color: 'blue' },
                { element: '上须', desc: '≤ 上界的最大值', color: 'purple' },
              ].map(({ element, desc, color }) => (
                <div key={element} className={`bg-white rounded-lg p-3 border-2 border-${color}-200`}>
                  <div className={`font-bold text-${color}-700 mb-1 text-sm`}>{element}</div>
                  <div className="text-xs text-slate-600">{desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* IQR公式 */}
          <div className="bg-white rounded-2xl p-6 mb-8 border-2 border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4">📐 IQR方法的数学定义</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-3">1. 计算四分位距</h4>
                <div className="bg-white rounded-lg p-3 font-mono text-center text-lg mb-2">
                  IQR = Q₃ - Q₁
                </div>
                <p className="text-sm text-slate-600">
                  四分位距衡量数据的中间50%的分散程度，相比标准差更稳健
                </p>
              </div>
              <div className="bg-red-50 rounded-xl p-4">
                <h4 className="font-semibold text-red-800 mb-3">2. 定义离群值边界</h4>
                <div className="bg-white rounded-lg p-3 text-sm mb-2 space-y-1">
                  <div className="font-mono">下界 = Q₁ - 1.5 × IQR</div>
                  <div className="font-mono">上界 = Q₃ + 1.5 × IQR</div>
                </div>
                <p className="text-sm text-slate-600">
                  超出此范围的点标记为离群值
                </p>
              </div>
            </div>
          </div>

          <BoxplotInteractiveVisualizer />

          {/* 箱型图 vs 其他方法 */}
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <span>📊</span>
                <span>vs 百分位</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>✓ 更稳健（基于IQR）</div>
                <div>✓ 可视化更直观</div>
                <div>✓ 标准化方法</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span>📏</span>
                <span>vs Z-score</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>✓ 不假设正态分布</div>
                <div>✓ 不受极端值影响</div>
                <div>✗ 可能漏检真实异常</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                <span>🎯</span>
                <span>适用场景</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 探索性数据分析</div>
                <div>• 数据分布未知</div>
                <div>• 需要快速筛查</div>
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

        {/* Section 3.6 Z-score */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              3.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Z-score：标准化检测法</h2>
              <p className="text-slate-500">基于标准差的统计检测方法</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>Z-score（标准分数）</strong>衡量数据点偏离均值的程度，以标准差为单位。根据<strong>68-95-99.7法则</strong>，99.7%的数据落在±3σ范围内，超出此范围的点可判定为离群值。
            </p>
          </div>

          {/* Z-score原理 */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 mb-8 border border-cyan-200">
            <h3 className="text-xl font-bold text-cyan-800 mb-4">📐 Z-score的数学原理</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-semibold text-blue-700 mb-3">标准公式</h4>
                <div className="bg-blue-50 rounded-lg p-4 text-center mb-3">
                  <div className="font-mono text-2xl mb-2">z = (x - μ) / σ</div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>x：数据点值</div>
                    <div>μ：样本均值</div>
                    <div>σ：样本标准差</div>
                  </div>
                </div>
                <div className="text-xs text-slate-600">
                  将数据标准化为均值0、方差1的分布
                </div>
              </div>
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-semibold text-red-700 mb-3">离群值判定</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-16 px-2 py-1 bg-green-100 rounded text-green-800 font-mono text-xs">|z| {'<'} 2</div>
                    <span className="text-slate-600">正常数据（95%置信度内）</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 px-2 py-1 bg-orange-100 rounded text-orange-800 font-mono text-xs">|z| {'>'} 2</div>
                    <span className="text-slate-600">可疑离群值</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 px-2 py-1 bg-red-100 rounded text-red-800 font-mono text-xs">|z| {'>'} 3</div>
                    <span className="text-slate-600">极端离群值</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ZScoreOutlierVisualizer />

          {/* Z-score的优缺点 */}
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
              <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <span>✓</span>
                <span>Z-score的优势</span>
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex gap-2">
                  <span className="text-green-500">•</span>
                  <span>理论基础扎实（中心极限定理）</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500">•</span>
                  <span>可调阈值（±2σ或±3σ）</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500">•</span>
                  <span>适合大样本数据</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500">•</span>
                  <span>标准化后可跨特征对比</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300">
              <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
                <span>⚠️</span>
                <span>Z-score的局限</span>
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>假设数据服从正态分布</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>均值和标准差易被离群值污染</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>小样本时效果差</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>多峰分布时会误判</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-blue-500 text-xl">💡</span>
            <div className="text-blue-800 text-sm">
              <strong>改进方案：</strong>
              <div className="mt-2 space-y-1 text-xs">
                <div>• 使用中位数代替均值，MAD代替标准差（更稳健）</div>
                <div>• 先用箱型图或百分位粗筛，再用Z-score精查</div>
                <div>• 对数据进行正态性检验（Shapiro-Wilk或Q-Q图）</div>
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

        {/* Section 3.7 马氏距离和其他方法 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              3.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">马氏距离和其他方法</h2>
              <p className="text-slate-500">多元高斯分布与机器学习方法</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              对于二维乃至多维的情况，我们也可以使用Z分数。这个Z分数就是<strong>马氏距离（Mahalanobis Distance）</strong>，《统计至简》一册专门讲解过马氏距离。如果样本数据分布近似服从多元高斯分布，马氏距离则可以作为判定离群值的有效手段。
            </p>
          </div>

          <MahalanobisDistanceVisualizer />

          <div className="my-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span>🔬</span>
              <span>概率密度估计检测离群值</span>
            </h3>
            <p className="text-slate-600 mb-6">
              马氏距离实际上假设数据服从多元正态分布。当多特征数据分布情况较大偏离多元正态分布，马氏距离就会失效。这时我们可以用<strong>概率密度估计</strong>来检测离群值。KDE概率密度估计没有预设数据分布假设。有关KDE概率密度估计，请回顾《统计至简》第17章。
            </p>
            <KDEOutlierDetector />
          </div>

          <div className="my-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span>🤖</span>
              <span>机器学习算法</span>
            </h3>
            <p className="text-slate-600 mb-6">
              机器学习中很多算法都可以用来判断离群值。下面展示用<strong>支持向量机（One-Class SVM）</strong>和<strong>孤立森林（Isolation Forest）</strong>算法判断鸢尾花数据中可能存在的离群值。更多机器学习算法，请参考《机器学习》一书。
            </p>
            <MLOutlierDetector />
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-orange-500 text-xl">🔗</span>
            <div className="text-orange-800 text-sm">
              <strong>延伸阅读：</strong>
              <div className="mt-2 space-y-1 text-xs">
                <div>• 有关马氏距离、卡方分布、置信区间关系，请参考《统计至简》第23章</div>
                <div>• Scikit-learn提供更多利用机器学习方法检测离群值的工具</div>
                <div>• 参考：<a href="https://scikit-learn.org/stable/modules/outlier_detection.html" className="text-orange-600 hover:underline" target="_blank" rel="noopener noreferrer">sklearn离群值检测文档</a></div>
                <div>• 建议学完《机器学习》一册内容，再回过头来自学这些算法</div>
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

        {/* 章节总结 */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border-2 border-red-300">
            <h2 className="text-2xl font-bold text-red-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span>
              本节核心要点
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-red-700 mb-3 flex items-center gap-2">
                  <span>📚</span>
                  理论知识
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-red-500">•</span>
                    <span>离群值三大来源：测量误差、录入错误、真实异常</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-500">•</span>
                    <span>多种检测方法：百分位、箱型图、Z-score、散点图、QQ图、马氏距离、机器学习</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-500">•</span>
                    <span>IQR = Q3 - Q1，箱型图边界 = Q1/Q3 ± 1.5×IQR</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-500">•</span>
                    <span>Z-score = (x - μ) / σ，阈值通常为±3</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-orange-700 mb-3 flex items-center gap-2">
                  <span>🛠️</span>
                  实用技能
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span>用交互式可视化观察离群值的多维度影响</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span>掌握直方图+KDE+Rug的组合可视化</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span>理解箱型图whiskers的真实含义（不是边界）</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span>根据数据分布选择合适的检测方法</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-white rounded-xl p-6 border-2 border-red-200">
              <h3 className="font-bold text-red-800 mb-3">📊 四种方法对比表</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="p-3 text-left font-semibold">方法</th>
                      <th className="p-3 text-left font-semibold">原理</th>
                      <th className="p-3 text-left font-semibold">优势</th>
                      <th className="p-3 text-left font-semibold">局限</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs">
                    <tr className="border-b">
                      <td className="p-3 font-semibold text-blue-700">百分位</td>
                      <td className="p-3">1%/99%界定尾部</td>
                      <td className="p-3 text-green-600">简单直观</td>
                      <td className="p-3 text-red-600">阈值人为设定</td>
                    </tr>
                    <tr className="border-b bg-purple-50">
                      <td className="p-3 font-semibold text-purple-700">箱型图</td>
                      <td className="p-3">Q1/Q3 ± 1.5×IQR</td>
                      <td className="p-3 text-green-600">稳健，标准化</td>
                      <td className="p-3 text-red-600">可能漏检</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-semibold text-cyan-700">Z-score</td>
                      <td className="p-3">|z| {'>'} 3</td>
                      <td className="p-3 text-green-600">理论扎实</td>
                      <td className="p-3 text-red-600">假设正态分布</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-orange-700">散点图</td>
                      <td className="p-3">成对特征可视化</td>
                      <td className="p-3 text-green-600">发现多维异常</td>
                      <td className="p-3 text-red-600">主观判断</td>
                    </tr>
                    <tr className="border-b bg-cyan-50">
                      <td className="p-3 font-semibold text-cyan-700">QQ图</td>
                      <td className="p-3">分位数对比</td>
                      <td className="p-3 text-green-600">检验正态性</td>
                      <td className="p-3 text-red-600">需要经验</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-semibold text-orange-700">马氏距离</td>
                      <td className="p-3">协方差椭圆</td>
                      <td className="p-3 text-green-600">考虑相关性</td>
                      <td className="p-3 text-red-600">假设正态分布</td>
                    </tr>
                    <tr className="bg-teal-50">
                      <td className="p-3 font-semibold text-teal-700">机器学习</td>
                      <td className="p-3">SVM/森林</td>
                      <td className="p-3 text-green-600">适应复杂分布</td>
                      <td className="p-3 text-red-600">需要调参</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-red-100 to-orange-100 rounded-lg p-4">
              <div className="font-bold text-red-800 mb-2">🚀 实战建议</div>
              <div className="text-sm text-red-700 space-y-1">
                <div>• <strong>探索阶段：</strong>先用箱型图快速筛查，再用Pairplot和QQ图确认多维异常</div>
                <div>• <strong>分析阶段：</strong>结合Z-score定量判断，用QQ图检验正态性假设</div>
                <div>• <strong>高级方法：</strong>对多元数据用马氏距离或KDE，必要时使用机器学习方法</div>
                <div>• <strong>决策阶段：</strong>综合业务知识判断是删除、填补还是保留离群值</div>
                <div>• <strong>记录阶段：</strong>记录检测方法、阈值参数和处理决策，确保可重现</div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
          <Link 
            href="/book6/ch02" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-300 transition-all group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span className="font-medium">上一章：缺失值</span>
          </Link>
          <Link 
            href="/book6/ch04" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white rounded-xl shadow-lg transition-all group"
          >
            <span className="font-medium">下一章：数据转换</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
