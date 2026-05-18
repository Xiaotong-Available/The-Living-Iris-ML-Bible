'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const KNNPrincipleDemo = dynamic(() => import('@/components/book7/KNNPrincipleDemo'), { ssr: false });
const BinaryClassificationFormula = dynamic(() => import('@/components/book7/BinaryClassificationFormula'), { ssr: false });
const KNNClassification = dynamic(() => import('@/components/book7/KNNClassification'), { ssr: false });
const KValueImpactDemo = dynamic(() => import('@/components/book7/KValueImpactDemo'), { ssr: false });
const WeightedVotingFormula = dynamic(() => import('@/components/book7/WeightedVotingFormula'), { ssr: false });
const KNNParameterExplorer = dynamic(() => import('@/components/book7/KNNParameterExplorer'), { ssr: false });
const VoronoiPrincipleDemo = dynamic(() => import('@/components/book7/VoronoiPrincipleDemo'), { ssr: false });
const NearestCentroidClassifier = dynamic(() => import('@/components/book7/NearestCentroidClassifier'), { ssr: false });
const KNNRegressionFormula = dynamic(() => import('@/components/book7/KNNRegressionFormula'), { ssr: false });
const KNNRegression = dynamic(() => import('@/components/book7/KNNRegression'), { ssr: false });
const IrisRegressionDemo = dynamic(() => import('@/components/book7/IrisRegressionDemo'), { ssr: false });

export default function Chapter08() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 08: k最近邻分类</h1>
          <p className="text-xl text-emerald-100">小范围投票，少数服从多数</p>
          <p className="text-sm text-emerald-200 mt-2">k-nearest neighbors algorithm</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch07" className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch07 高斯过程</span>
          </Link>
          <Link href="/book7/ch09" className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2">
            <span>Ch09 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="space-y-16">
          {/* 章节概要 */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 rounded-r-lg">
            <p className="text-emerald-900 font-semibold mb-3 text-lg">📖 本章概要</p>
            <div className="text-emerald-800 space-y-2">
              <p>
                本章介绍<strong>k最近邻（k-NN）分类算法</strong>，这是最简单直观的监督学习方法之一。
                核心思想：<strong>"近朱者赤，近墨者黑"</strong>，小范围投票，少数服从多数。
              </p>
              <p className="text-sm">
                <strong>优点：</strong>简单易懂、无需训练、非线性分类效果好
                <br />
                <strong>缺点：</strong>需存储全部训练数据、预测慢、高维易受维数灾难影响
              </p>
            </div>
          </div>

          {/* 8.1 k近邻分类原理 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
                8.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">k近邻分类原理</h2>
                <p className="text-slate-500">近朱者赤，近墨者黑</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                k-NN算法流程：
                <strong>① 计算距离</strong> → 
                <strong>② 找k个最近邻</strong> → 
                <strong>③ 投票决定分类</strong>
              </p>
            </div>

            <KNNPrincipleDemo />

            <div className="mt-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-4 border-l-4 border-emerald-500">
              <p className="text-emerald-900 font-semibold mb-2">💡 8.1节小结</p>
              <div className="text-sm text-emerald-800 space-y-1">
                <div>• <strong>核心思想：</strong>查询点的类别由其k个最近邻的多数类别决定</div>
                <div>• <strong>距离度量：</strong>默认使用欧氏距离</div>
                <div>• <strong>投票机制：</strong>等权重投票（每个邻居一票）或加权投票</div>
                <div>• <strong>非参数模型：</strong>不学习解析函数，存储全部训练数据</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 8.2 二分类 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-700 rounded-xl font-bold text-lg">
                8.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">二分类：非红，即蓝</h2>
                <p className="text-slate-500">Binary Classification</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                二分类问题（K=2）：查询点的分类只有两种可能——C₁（红色●）或C₂（蓝色●）。
                通过指示函数I统计k个邻居中各类别的票数，多数票胜出。
              </p>
            </div>

            <BinaryClassificationFormula />

            <div className="mt-6 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4 border-l-4 border-red-500">
              <p className="text-red-900 font-semibold mb-2">💡 8.2节小结</p>
              <div className="text-sm text-red-800 space-y-1">
                <div>• <strong>二分类公式：</strong>ŷ(q) = max{'{'}Σ I(y⁽ⁱ⁾=C₁), Σ I(y⁽ⁱ⁾=C₂){'}'}</div>
                <div>• <strong>指示函数：</strong>I(y⁽ⁱ⁾=Cₖ)表示"一人一票"，属于Cₖ则为1，否则为0</div>
                <div>• <strong>投票规则：</strong>统计k个邻居中各类别票数，多数票胜出</div>
                <div>• <strong>近邻范围：</strong>k值决定投票"社区"的大小</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 8.3 三分类 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
                8.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">三分类：非红，要么蓝，要么灰</h2>
                <p className="text-slate-500">鸢尾花分类问题（K=3）</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                鸢尾花数据集是经典的三分类问题（K=3）：Setosa（C₁）、Versicolor（C₂）、Virginica（C₃）。
                使用花萼长度（x₁）和花萼宽度（x₂）两个特征，k-NN算法给出非线性决策边界。
              </p>
            </div>

            <KNNClassification />

            <div className="mt-6 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4 border-l-4 border-teal-500">
              <p className="text-teal-900 font-semibold mb-2">💡 8.3节小结</p>
              <div className="text-sm text-teal-800 space-y-1">
                <div>• <strong>决策边界：</strong>k-NN的决策边界不规则，非线性可分</div>
                <div>• <strong>鸢尾花分类：</strong>使用花萼长度和宽度两个特征（D=2）</div>
                <div>• <strong>非参数模型：</strong>决策边界无法用简单函数描述</div>
                <div>• <strong>泛化能力：</strong>依赖训练数据质量，需注意过拟合问题</div>
                <div>• <strong>sklearn函数：</strong>KNeighborsClassifier(k_neighbors, weights='uniform')</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 8.4 近邻数量k影响投票结果 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
                8.4
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">近邻数量k影响投票结果</h2>
                <p className="text-slate-500">k值选择对分类的影响</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                近邻数量k为用户输入值，k值直接影响查询点分类结果。
                当k=4时，查询点可能被分类为C₁；但k增大到8、12、16时，分类结果可能发生变化。
              </p>
            </div>

            <KValueImpactDemo />

            <div className="mt-6 mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">k值对决策边界的影响</h5>
              <KNNParameterExplorer />
            </div>

            <div className="mt-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 border-l-4 border-orange-500">
              <p className="text-orange-900 font-semibold mb-2">💡 8.4节小结</p>
              <div className="text-sm text-orange-800 space-y-1">
                <div>• <strong>k值影响：</strong>k小时精确捕捉局部模式，但易受噪声影响</div>
                <div>• <strong>k值增大：</strong>决策边界趋于平滑，抑制噪声，但可能欠拟合</div>
                <div>• <strong>k极端值：</strong>k=n时，查询点无论在哪，预测结果都相同（过度简化）</div>
                <div>• <strong>选择建议：</strong>通过交叉验证选择合适的k值</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 8.5 投票权重：越近，影响力越高 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                8.5
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">投票权重：越近，影响力越高</h2>
                <p className="text-slate-500">加权投票机制</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                前文采用"等权重"投票方式，每个邻居一人一票。
                但很多情况下，<strong>加权投票</strong>更有效：距离查询点越近的邻居，投票权重越高。
              </p>
            </div>

            <WeightedVotingFormula />

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 8.5节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>加权公式：</strong>ŷ(q) = arg max Σ wᵢ · I(y⁽ⁱ⁾=Cₖ)</div>
                <div>• <strong>归一化权重：</strong>wᵢ = (max(d_NN) - dᵢ) / (max(d_NN) - min(d_NN))</div>
                <div>• <strong>距离倒数：</strong>也可用 wᵢ = 1/dᵢ²（衰减更快）</div>
                <div>• <strong>sklearn参数：</strong>weights='distance'（距离成反比）</div>
                <div>• <strong>优势：</strong>符合直觉，距离近的邻居影响更大</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 8.6 最近质心分类 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                8.6
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">最近质心分类：分类边界为中垂线</h2>
                <p className="text-slate-500">Nearest Centroid Classifier (NCC)</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>最近质心分类器（NCC）</strong>思路类似k-NN，但不需要设定k值。
                先计算各类别样本数据的质心位置μₘ，查询点距离哪个质心越近，就被划定为该类别。
              </p>
            </div>

            {/* Voronoi原理讲解 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">图解原理：Voronoi图（沃罗诺伊图）</h5>
              <VoronoiPrincipleDemo />
            </div>

            {/* 鸢尾花分类应用 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">鸢尾花分类决策边界</h5>
              <NearestCentroidClassifier />
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-l-4 border-blue-500">
              <p className="text-blue-900 font-semibold mb-2">💡 8.6节小结</p>
              <div className="text-sm text-blue-800 space-y-1">
                <div>• <strong>质心计算：</strong>μₖ = (1/count(Cₖ)) Σ x⁽ⁱ⁾，i ∈ Cₖ</div>
                <div>• <strong>决策规则：</strong>查询点属于距离最近的质心类别</div>
                <div>• <strong>决策边界：</strong>任意两个质心的中垂线（Voronoi diagram）</div>
                <div>• <strong>中垂线性质：</strong>线上任意点到两质心距离相等</div>
                <div>• <strong>收缩阈值：</strong>质心向总体质心μₓ靠拢，边界形状改变</div>
                <div>• <strong>sklearn函数：</strong>NearestCentroid(shrink_threshold=None)</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 8.7 k-NN回归 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                8.7
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">k-NN回归：非参数回归</h2>
                <p className="text-slate-500">从分类到回归的自然扩展</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                前文的k-NN分类算法针对离散标签，比如C₁（红色●）和C₂（蓝色●），当输出值为连续数值时，
                就变成了<strong>k-NN回归问题</strong>。此时，查询点q的预测值ŷ可以通过对k个最近邻输出值求平均得到。
              </p>
            </div>

            {/* 公式推导 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">公式推导：从分类到回归</h5>
              <KNNRegressionFormula />
            </div>

            {/* 1D回归示例 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">一维回归可视化</h5>
              <KNNRegression />
            </div>

            {/* 鸢尾花回归应用 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">鸢尾花数据集回归：花萼长度→宽度</h5>
              <IrisRegressionDemo />
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 8.7节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>等权回归公式：</strong>ŷ(q) = (1/k) Σ y⁽ⁱ⁾，i ∈ kNN(q)</div>
                <div>• <strong>加权回归公式：</strong>ŷ(q) = (Σ wᵢ·y⁽ⁱ⁾) / (Σ wᵢ)，i ∈ kNN(q)</div>
                <div>• <strong>等权平均：</strong>每个邻居输出值权重相等</div>
                <div>• <strong>距离加权：</strong>近邻贡献大，远邻贡献小</div>
                <div>• <strong>sklearn函数：</strong>KNeighborsRegressor(n_neighbors=k, weights='uniform'/'distance')</div>
                <div>• <strong>应用场景：</strong>房价预测、温度预测等连续值预测任务</div>
              </div>
            </div>
          </section>

          {/* 章节总结 */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border-2 border-emerald-200 mb-12">
            <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <span>k-NN核心要点</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="font-semibold text-emerald-900 mb-2">🎯 核心优势</div>
                <div className="text-sm text-slate-700">
                  <strong>简单直观：</strong>易理解易实现<br/>
                  <strong>无需训练：</strong>直接使用数据<br/>
                  <strong>非线性：</strong>处理复杂边界<br/>
                  <strong>灵活：</strong>分类+回归
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="font-semibold text-teal-900 mb-2">⚠️ 关键缺点</div>
                <div className="text-sm text-slate-700">
                  <strong>存储开销：</strong>需保存全部训练数据<br/>
                  <strong>预测慢：</strong>需计算到所有样本距离<br/>
                  <strong>维数灾难：</strong>高维空间距离失效<br/>
                  <strong>k值敏感：</strong>需调参
                </div>
              </div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch07" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700 transition-colors">
            ← Ch07 高斯过程
          </Link>
          <Link href="/book7/ch09" className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-colors">
            Ch09 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
