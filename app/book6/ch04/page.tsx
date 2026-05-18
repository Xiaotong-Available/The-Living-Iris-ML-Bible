'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const DataTransformationVisualizer = dynamic(() => import('@/components/book6/DataTransformationVisualizer'), { ssr: false });
const BoxCoxTransformVisualizer = dynamic(() => import('@/components/book6/BoxCoxTransformVisualizer'), { ssr: false });
const ECDFTransformVisualizer = dynamic(() => import('@/components/book6/ECDFTransformVisualizer'), { ssr: false });
const InterpolationComparisonVisualizer = dynamic(() => import('@/components/book6/InterpolationComparisonVisualizer'), { ssr: false });

export default function Chapter04() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Chapter 04
            </span>
            <span className="bg-indigo-500/50 px-3 py-1 rounded-full text-sm">
              Data Transformation
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">数据转换</h1>
          <p className="text-xl text-indigo-100 max-w-2xl">
            以便提高算法的效果和效率
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🔄 中心化/标准化</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">📊 Box-Cox转换</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">📈 ECDF转换</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🔗 插值方法</span>
          </div>
        </div>
      </header>

      {/* Quote */}
      <div className="max-w-4xl mx-auto px-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-indigo-500">
          <p className="text-lg text-slate-600 italic">
            "没有数据，就得出结论，这是大错特错。"
          </p>
          <p className="text-slate-400 mt-2 text-sm">
            — 阿瑟·柯南·道尔 (Arthur Conan Doyle)，英国小说作家、医生，1859-1930
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Section 4.1 数据转换概述 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              4.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">数据转换</h2>
              <p className="text-slate-500">为机器学习算法准备更适合的数据</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>数据转换（Data Transformation）</strong>是数据预处理的重要一环，用来转换要分析的数据集，使其更方便后续建模，比如回归分析、分类、聚类、降维。注意，数据预处理时，一般先处理缺失值、离群值，然后再数据转换。
            </p>
          </div>

          {/* 数据转换分类树 */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 mb-8 border border-indigo-200">
            <h3 className="text-xl font-bold text-indigo-800 mb-4">📊 常见数据转换方法</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-blue-700 mb-3">基于统计</h4>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>• 中心化（去均值）</div>
                  <div>• 标准化（Z-score）</div>
                  <div>• 归一化（Min-Max）</div>
                  <div>• 广义幂转换（Box-Cox）</div>
                  <div>• ECDF转换</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-green-700 mb-3">插值方法</h4>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>• 常数插值（前/后/邻近）</div>
                  <div>• 线性插值</div>
                  <div>• 三次样条插值</div>
                  <div>• 拉格朗日插值</div>
                  <div>• 二维插值</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-purple-700 mb-3">其他方法</h4>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>• KDE核密度估计</div>
                  <div>• 回归分析</div>
                  <div>• 主成分分析（PCA）</div>
                  <div>• 时间序列分析</div>
                  <div>• Copula连接函数</div>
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

        {/* Section 4.2 中心化 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              4.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">中心化：去均值</h2>
              <p className="text-slate-500">将数据质心移动到原点</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>数据中心化（Centralize, Demean）</strong>，也叫去均值，是基于统计最基本的数据转换。对于一个给定特征，去均值数据（Demeaned Data, Centered Data）的定义为：
            </p>
            <div className="bg-blue-50 rounded-lg p-4 my-4 text-center">
              <div className="font-mono text-xl text-blue-800">Y = X - mean(X)</div>
            </div>
            <p className="text-slate-600">
              其中，mean(X) 计算期望值或均值。一般情况，多特征数据每一列数据代表一个特征。多特征数据的中心化，相当于每一列数据分别去均值。对于均值几乎为0的数据，去均值处理效果肯定不明显。
            </p>
          </div>

          {/* 原始数据可视化 */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 mb-8 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-4">📊 原始数据的四种可视化方案</h3>
            <p className="text-sm text-slate-600 mb-4">
              本节用四种可视化方案展示数据，它们分别是热图、KDE分布、小提琴图和平行坐标图。下面的交互组件可以切换查看这些可视化方式。
            </p>
            
            {/* 平行坐标图介绍 */}
            <div className="bg-white rounded-xl p-5 mb-4">
              <h4 className="font-semibold text-blue-700 mb-3 flex items-center gap-2">
                <span>📈</span>
                <span>平行坐标图（Parallel Coordinate Plot）</span>
              </h4>
              <div className="text-sm text-slate-600 space-y-2">
                <p>
                  一个正交坐标系可以用来展示二维或三维数据，但是对于<strong>高维多元数据</strong>，正交坐标系则显得无力。而<strong>平行坐标图</strong>，可以用来可视化多特征数据。
                </p>
                <p>
                  平行坐标图采用<strong>多条平行且等间距的轴</strong>，以折线形式呈现数据。交互组件中还用不同颜色折线代表分类标签（Setosa、Versicolor、Virginica）。
                </p>
              </div>
            </div>

            {/* 原始数据统计信息 */}
            <div className="grid md:grid-cols-4 gap-3">
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <div className="text-xs text-blue-600 mb-1">花萼长度</div>
                <div className="text-sm font-mono text-blue-800">
                  <div>μ₁ = 5.843</div>
                  <div>σ₁ = 0.825</div>
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="text-xs text-green-600 mb-1">花萼宽度</div>
                <div className="text-sm font-mono text-green-800">
                  <div>μ₂ = 3.057</div>
                  <div>σ₂ = 0.434</div>
                </div>
              </div>
              <div className="bg-orange-50 rounded-lg p-3 text-center">
                <div className="text-xs text-orange-600 mb-1">花瓣长度</div>
                <div className="text-sm font-mono text-orange-800">
                  <div>μ₃ = 3.758</div>
                  <div>σ₃ = 1.759</div>
                </div>
              </div>
              <div className="bg-pink-50 rounded-lg p-3 text-center">
                <div className="text-xs text-pink-600 mb-1">花瓣宽度</div>
                <div className="text-sm font-mono text-pink-800">
                  <div>μ₄ = 1.199</div>
                  <div>σ₄ = 0.759</div>
                </div>
              </div>
            </div>
          </div>

          {/* 中心化效果 */}
          <div className="bg-blue-50 rounded-xl p-5 mb-8 border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
              <span>💡</span>
              <span>中心化的效果</span>
            </h4>
            <div className="text-sm text-blue-700 space-y-1">
              <div>• <strong>质心移动：</strong>《矩阵力量》介绍过，对于多特征数据，去均值相当于将数据质心移动到原点0</div>
              <div>• <strong>离散度不变：</strong>去均值对数据各个特征的离散度没有任何影响</div>
              <div>• <strong>标准差不变：</strong>中心化前后，每个特征的标准差σ保持不变</div>
              <div>• <strong>应用场景：</strong>主成分分析（PCA）前的预处理步骤</div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 4.3 标准化 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              4.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">标准化：Z分数</h2>
              <p className="text-slate-500">将数据缩放到均值0、标准差1</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>标准化（Standardization）</strong>对原始数据先去均值，然后再除以标准差：
            </p>
            <div className="bg-green-50 rounded-lg p-4 my-4 text-center">
              <div className="font-mono text-xl text-green-800">Z = (X - mean(X)) / std(X)</div>
            </div>
            <p className="text-slate-600">
              处理得到的数值实际上是原始数据的<strong>Z分数</strong>，表达若干倍的标准差偏移。比如，某个数值处理后结果为3，这代表数据距离均值3倍标准差偏移。
            </p>
          </div>

          {/* Z分数的含义 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 mb-8 border border-green-200">
            <h3 className="text-xl font-bold text-green-800 mb-4">📊 Z分数的深层含义</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-green-700 mb-3">正负号的意义</h4>
                <div className="text-sm text-slate-600 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">Z {'>'} 0</span>
                    <span>数据点在均值右侧（大于均值）</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">Z = 0</span>
                    <span>数据点恰好等于均值</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">Z {'<'} 0</span>
                    <span>数据点在均值左侧（小于均值）</span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-green-700 mb-3">绝对值的意义</h4>
                <div className="text-sm text-slate-600 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-green-700">|Z| {'<'} 1</span>
                    <span>偏离均值不到1个标准差</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-orange-700">|Z| ≈ 2</span>
                    <span>偏离均值约2个标准差</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-red-700">|Z| {'>'} 3</span>
                    <span>极端值，可能是离群点</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 标准化与归一化的区别 */}
          <div className="bg-white rounded-2xl p-6 mb-8 border-2 border-green-200">
            <h3 className="font-bold text-green-800 mb-4">⚖️ 标准化 vs 归一化：术语辨析</h3>
            <div className="text-sm text-slate-600 mb-4">
              <strong>注意：</strong>很多文献混用 standardization 和 normalization，大家注意区分。在机器学习中，standardization 和 normalization 通常分别翻译为标准化和归一化。这两种预处理方法的主要区别在于对数据的缩放方式不同。
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-xl p-4">
                <h4 className="font-semibold text-green-700 mb-2">标准化（Standardization）</h4>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>• 缩放到<strong>均值为0，标准差为1</strong></div>
                  <div>• 消除量纲影响，不同特征尺度统一</div>
                  <div>• 避免某些特征对模型影响过大</div>
                  <div>• 提高模型的<strong>鲁棒性和稳定性</strong></div>
                </div>
              </div>
              <div className="bg-purple-50 rounded-xl p-4">
                <h4 className="font-semibold text-purple-700 mb-2">归一化（Normalization）</h4>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>• 缩放到<strong>[0,1]或[-1,1]区间</strong></div>
                  <div>• 通过线性变换（MinMaxScaler）实现</div>
                  <div>• 使得不同特征的权重相同</div>
                  <div>• 提高模型的<strong>准确性和泛化能力</strong></div>
                </div>
              </div>
            </div>
          </div>

          {/* 标准化与PCA */}
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-4 border-l-4 border-green-500">
            <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
              <span>🔗</span>
              <span>标准化与主成分分析（PCA）</span>
            </h4>
            <div className="text-sm text-green-700 space-y-1">
              <div>• 《统计至简》一册讲过，主成分分析（Principal Component Analysis, PCA）之前，一般会先对数据进行标准化</div>
              <div>• <strong>关键原因：</strong>经过标准化后的数据，再求协方差矩阵，得到的实际上是原始数据的<strong>相关性系数矩阵</strong></div>
              <div>• 这样可以消除不同特征量纲的影响，使PCA结果更合理</div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 4.4 归一化 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              4.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">归一化：取值在0和1之间</h2>
              <p className="text-slate-500">将数据映射到[0,1]区间</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>归一化（Normalization）</strong>常指数据首先减去其最小值，然后再除以range(X)，即max(X) - min(X)：
            </p>
            <div className="bg-purple-50 rounded-lg p-4 my-4 text-center">
              <div className="font-mono text-xl text-purple-800">Y = (X - min(X)) / (max(X) - min(X))</div>
            </div>
            <p className="text-slate-600">
              通过上式归一化得到的数据取值范围在 [0, 1] 之间。
            </p>
          </div>

          {/* 其他转换方式 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-8 border border-purple-200">
            <h3 className="text-xl font-bold text-purple-800 mb-4">🔄 其他数据转换方式</h3>
            
            <div className="space-y-4">
              {/* 去均值再除以range */}
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-semibold text-purple-700 mb-3">1. 去均值再除以range</h4>
                <div className="bg-purple-50 rounded-lg p-3 font-mono text-center text-sm mb-3">
                  x' = (x - mean(X)) / (max(X) - min(X))
                </div>
                <div className="text-sm text-slate-600">
                  <strong>特点：</strong>这种数据处理的特点是，处理得到的数据取值范围约在 [-0.5, 0.5] 之间。
                </div>
              </div>

              {/* 基于IQR的转换 */}
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-semibold text-purple-700 mb-3">2. 基于四分位间距（IQR）的转换</h4>
                <div className="bg-purple-50 rounded-lg p-3 font-mono text-center text-sm mb-3">
                  x' = (x - mean(X)) / IQR(X)
                </div>
                <div className="text-sm text-slate-600 space-y-1">
                  <div><strong>定义：</strong>使用箱型图的四分位间距（Interquartile Range）作为分母，来缩放数据</div>
                  <div><strong>IQR：</strong>IQR = Q₃ - Q₁</div>
                  <div><strong>优势：</strong>相比标准差，IQR对离群值更稳健</div>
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

        {/* 三种方法综合对比 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              2-4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">三种方法综合对比</h2>
              <p className="text-slate-500">交互式可视化对比中心化、标准化、归一化</p>
            </div>
          </div>

          {/* 数学公式对比 */}
          <div className="bg-white rounded-2xl p-6 mb-8 border-2 border-indigo-200">
            <h3 className="font-bold text-slate-800 mb-4">📐 数学定义</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-3">中心化（去均值）</h4>
                <div className="bg-white rounded-lg p-3 font-mono text-center text-sm mb-3">
                  Y = X - mean(X)
                </div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>✓ 将数据质心移到原点</div>
                  <div>✓ 不改变数据分散度</div>
                  <div>✗ 不改变数据范围</div>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-4">
                <h4 className="font-semibold text-green-800 mb-3">标准化（Z-score）</h4>
                <div className="bg-white rounded-lg p-3 font-mono text-center text-sm mb-3">
                  Z = (X - μ) / σ
                </div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>✓ 均值0，标准差1</div>
                  <div>✓ 消除量纲影响</div>
                  <div>✓ 适合PCA、聚类</div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-3">归一化（Min-Max）</h4>
                <div className="bg-white rounded-lg p-3 font-mono text-center text-xs mb-3">
                  Y = (X - min) / (max - min)
                </div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>✓ 映射到[0, 1]区间</div>
                  <div>✓ 保持原始分布形状</div>
                  <div>✓ 适合神经网络</div>
                </div>
              </div>
            </div>
          </div>

          <DataTransformationVisualizer />

          {/* 使用场景对比 */}
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <span>🎯</span>
                <span>何时使用中心化？</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 主成分分析（PCA）预处理</div>
                <div>• 协方差矩阵计算</div>
                <div>• 需要保持数据分散度</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span>🎯</span>
                <span>何时使用标准化？</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 不同尺度特征对比</div>
                <div>• 距离度量算法（KNN、SVM）</div>
                <div>• 梯度下降优化</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                <span>🎯</span>
                <span>何时使用归一化？</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 神经网络输入</div>
                <div>• 图像处理（像素值）</div>
                <div>• 需要[0,1]范围的场景</div>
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

        {/* Section 4.5 Box-Cox转换 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              4.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">广义幂转换</h2>
              <p className="text-slate-500">Box-Cox：将偏斜分布转为正态分布</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>Box-Cox转换</strong>是一种用于对非正态分布数据进行转换的方法。通过一系列参数λ的取值，将数据的概率密度函数进行幂函数变换，使得变换后的数据更加接近正态分布。
            </p>
          </div>

          {/* Box-Cox公式详解 */}
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 mb-8 border border-orange-200">
            <h3 className="text-xl font-bold text-orange-800 mb-4">📐 Box-Cox转换公式</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-semibold text-orange-700 mb-3">通用公式</h4>
                <div className="bg-orange-50 rounded-lg p-4 text-center mb-3">
                  <div className="font-mono text-lg mb-2">
                    x(λ) = (x^λ - 1) / λ, λ ≠ 0
                  </div>
                  <div className="font-mono text-lg">
                    x(λ) = ln(x), λ = 0
                  </div>
                </div>
                <div className="text-xs text-slate-600">
                  <strong>要求：</strong>x必须为正数（x {'>'} 0）
                </div>
              </div>
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-semibold text-red-700 mb-3">特殊λ值</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between bg-orange-50 rounded p-2">
                    <span className="font-mono">λ = -1</span>
                    <span className="text-slate-600">倒数转换</span>
                  </div>
                  <div className="flex items-center justify-between bg-orange-50 rounded p-2">
                    <span className="font-mono">λ = 0</span>
                    <span className="text-slate-600">对数转换</span>
                  </div>
                  <div className="flex items-center justify-between bg-orange-50 rounded p-2">
                    <span className="font-mono">λ = 0.5</span>
                    <span className="text-slate-600">平方根转换</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <BoxCoxTransformVisualizer />

          {/* Box-Cox vs Yeo-Johnson */}
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-white rounded-xl p-5 border-2 border-orange-300">
              <h4 className="font-bold text-orange-800 mb-3">Box-Cox</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="flex gap-2">
                  <span className="text-green-500">✓</span>
                  <span>理论基础扎实</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-green-500">✓</span>
                  <span>最大似然估计λ</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-red-500">✗</span>
                  <span>要求数据必须为正</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 border-2 border-red-300">
              <h4 className="font-bold text-red-800 mb-3">Yeo-Johnson</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="flex gap-2">
                  <span className="text-green-500">✓</span>
                  <span>可处理负值和零</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Box-Cox的扩展</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  <span>sklearn支持两种方法</span>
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

        {/* Section 4.6 ECDF */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              4.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">经验累积分布函数</h2>
              <p className="text-slate-500">ECDF：非参数的数据转换方法</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>经验累积分布函数（Empirical Cumulative Distribution Function, ECDF）</strong>是一种非参数的数据转换方法。ECDF的特点是简单易懂，不需要对数据进行任何假设或参数估计，适用于任何类型的数据分布。
            </p>
          </div>

          {/* ECDF原理图解 */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 mb-8 border border-cyan-200">
            <h3 className="text-xl font-bold text-cyan-800 mb-4">🔄 ECDF转换流程</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4">
                <div className="text-center mb-3">
                  <div className="inline-block bg-cyan-100 text-cyan-800 px-4 py-2 rounded-lg font-bold text-lg">
                    步骤1
                  </div>
                </div>
                <h4 className="font-semibold text-cyan-700 mb-2">排序数据</h4>
                <div className="text-sm text-slate-600">
                  将n个数据从小到大排列
                </div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-center mb-3">
                  <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-bold text-lg">
                    步骤2
                  </div>
                </div>
                <h4 className="font-semibold text-blue-700 mb-2">计算累积概率</h4>
                <div className="text-sm text-slate-600 font-mono">
                  ECDF(x_i) = i / n
                </div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-center mb-3">
                  <div className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-lg font-bold text-lg">
                    步骤3
                  </div>
                </div>
                <h4 className="font-semibold text-purple-700 mb-2">映射到[0,1]</h4>
                <div className="text-sm text-slate-600">
                  每个数据点对应一个分位数
                </div>
              </div>
            </div>
          </div>

          <ECDFTransformVisualizer />

          {/* ECDF特性 */}
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-5 border-2 border-cyan-300">
              <h4 className="font-bold text-cyan-800 mb-3 flex items-center gap-2">
                <span>✓</span>
                <span>ECDF的优势</span>
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex gap-2">
                  <span className="text-cyan-500">•</span>
                  <span>非参数方法，无需假设分布</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-cyan-500">•</span>
                  <span>单调递增，保持数据顺序</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-cyan-500">•</span>
                  <span>映射到[0,1]，易于解释</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-cyan-500">•</span>
                  <span>sklearn: QuantileTransformer</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-300">
              <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
                <span>🔗</span>
                <span>与Copula理论的联系</span>
              </h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>ECDF转换是<strong>连接函数（Copula）</strong>理论的基础：</div>
                <div className="bg-white rounded-lg p-3 text-xs space-y-1">
                  <div>• u = ECDF(x) 映射到均匀分布</div>
                  <div>• Copula描述多变量依赖结构</div>
                  <div>• 高斯Copula最常用</div>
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

        {/* Section 4.7 插值 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              4.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">插值</h2>
              <p className="text-slate-500">根据已知点推断未知点的值</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>插值（Interpolation）</strong>根据有限的数据点，推断其他点处的近似值。已知点数据范围内的插值叫做内插，已知点数据外的插值叫做外插（Extrapolation）。
            </p>
          </div>

          {/* 插值vs拟合 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 mb-8 border border-green-200">
            <h3 className="text-xl font-bold text-green-800 mb-4">🔍 插值 vs 拟合（回归）</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-semibold text-green-700 mb-3">插值（Interpolation）</h4>
                <div className="text-sm text-slate-600 space-y-2">
                  <div>• 分段函数，<strong>通过所有</strong>已知点</div>
                  <div>• n个点构成n-1个区间</div>
                  <div>• 精确匹配已知数据</div>
                  <div>• 用于数据填补、平滑</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-semibold text-blue-700 mb-3">拟合（Regression）</h4>
                <div className="text-sm text-slate-600 space-y-2">
                  <div>• 单一函数，<strong>尽可能靠近</strong>已知点</div>
                  <div>• 一个全局解析式</div>
                  <div>• 允许误差，求最佳拟合</div>
                  <div>• 用于趋势分析、预测</div>
                </div>
              </div>
            </div>
          </div>

          <InterpolationComparisonVisualizer />

          {/* 插值方法对比表 */}
          <div className="bg-white rounded-xl p-6 mt-6 border-2 border-green-200">
            <h3 className="font-bold text-green-800 mb-3">📊 插值方法对比</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-left font-semibold">方法</th>
                    <th className="p-3 text-left font-semibold">函数类型</th>
                    <th className="p-3 text-left font-semibold">连续性</th>
                    <th className="p-3 text-left font-semibold">适用场景</th>
                  </tr>
                </thead>
                <tbody className="text-xs">
                  <tr className="border-b">
                    <td className="p-3 font-semibold text-blue-700">向前/向后</td>
                    <td className="p-3">常数（阶梯状）</td>
                    <td className="p-3 text-red-600">不连续</td>
                    <td className="p-3">时间序列填补缺失值</td>
                  </tr>
                  <tr className="border-b bg-green-50">
                    <td className="p-3 font-semibold text-green-700">最邻近</td>
                    <td className="p-3">常数（阶梯在中点）</td>
                    <td className="p-3 text-red-600">不连续</td>
                    <td className="p-3">图像缩放（最近邻）</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 font-semibold text-orange-700">线性</td>
                    <td className="p-3">一次多项式（线段）</td>
                    <td className="p-3 text-green-600">连续</td>
                    <td className="p-3">快速简单估算</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-purple-700">三次样条</td>
                    <td className="p-3">三次多项式（平滑）</td>
                    <td className="p-3 text-green-600">C²连续</td>
                    <td className="p-3">曲线拟合、动画</td>
                  </tr>
                </tbody>
              </table>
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
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-300">
            <h2 className="text-2xl font-bold text-indigo-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span>
              本章核心要点
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-indigo-700 mb-3 flex items-center gap-2">
                  <span>📚</span>
                  理论知识
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-indigo-500">•</span>
                    <span>中心化/标准化/归一化的数学定义和区别</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-500">•</span>
                    <span>Box-Cox转换：x(λ) = (x^λ - 1) / λ</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-500">•</span>
                    <span>ECDF：非参数累积分布函数</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-500">•</span>
                    <span>插值vs拟合：精确通过vs最佳逼近</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-purple-700 mb-3 flex items-center gap-2">
                  <span>🛠️</span>
                  实用技能
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span>根据算法需求选择合适的数据转换方法</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span>使用sklearn的Scaler和Transformer类</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span>理解不同插值方法的trade-off</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span>可视化对比转换前后的数据分布</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-white rounded-xl p-6 border-2 border-indigo-200">
              <h3 className="font-bold text-indigo-800 mb-3">🗺️ 数据转换决策树</h3>
              <div className="text-sm text-slate-700 space-y-2">
                <div><strong>1. 需要消除量纲影响？</strong> → 标准化或归一化</div>
                <div><strong>2. 需要正态分布？</strong> → Box-Cox或Yeo-Johnson</div>
                <div><strong>3. 需要[0,1]范围？</strong> → 归一化或ECDF</div>
                <div><strong>4. 需要填补缺失值？</strong> → 常数插值（前/后）或线性插值</div>
                <div><strong>5. 需要平滑曲线？</strong> → 三次样条插值</div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
              <div className="font-bold text-indigo-800 mb-2">🚀 实战建议</div>
              <div className="text-sm text-indigo-700 space-y-1">
                <div>• <strong>预处理流程：</strong>缺失值处理 → 离群值处理 → 数据转换 → 特征工程</div>
                <div>• <strong>可逆性：</strong>标准化和归一化可逆，Box-Cox需记录λ参数</div>
                <div>• <strong>训练集统计量：</strong>用训练集的均值/标准差转换测试集，避免数据泄露</div>
                <div>• <strong>可视化验证：</strong>转换后检查分布、异常值、数据范围</div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
          <Link 
            href="/book6/ch03" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-300 transition-all group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span className="font-medium">上一章：离群值</span>
          </Link>
          <Link 
            href="/book6/ch05" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl shadow-lg transition-all group"
          >
            <span className="font-medium">下一章：特征工程</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
