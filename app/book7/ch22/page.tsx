'use client';
import Link from 'next/link';
import EMAlgorithmIterator1D from '@/components/book7/EMAlgorithmIterator1D';
import EMStepByStepDemo from '@/components/book7/EMStepByStepDemo';
import ParameterConvergencePlot from '@/components/book7/ParameterConvergencePlot';
import EMAlgorithmIterator2D from '@/components/book7/EMAlgorithmIterator2D';

export default function Chapter22() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 7目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">第22章：期望最大化算法</h1>
          <p className="text-2xl text-indigo-100 mb-2">EM算法 - 迭代E步骤和M步骤</p>
          <p className="text-indigo-200">通过交替优化最大化对数似然函数</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book7/ch21" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch21 GMM</span>
          </Link>
          <Link href="/book7/ch23" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <span>Ch23 层次聚类</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-indigo-900 mb-3">本章概要</h2>
          <div className="text-indigo-800 space-y-2">
            <p>
              <strong>EM算法：</strong>一种迭代算法，用于在含有潜在变量的模型中寻找参数的最大似然估计。是第21章中求解GMM参数的核心方法。
            </p>
            <p>
              <strong>两步迭代：</strong>E步骤使用当前参数θ⁽ⁱ⁾计算后验概率p(Cₖ|x)。M步骤更新参数θ⁽ⁱ⁺¹⁾以最大化对数似然L(θ)。
            </p>
            <p>
              <strong>收敛保证：</strong>每次迭代都单调增加L(θ)直到收敛到局部最大值。由于不存在闭式解，因此必须使用迭代优化。
            </p>
          </div>
        </div>

        <section id="em-intro" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            22.1 EM算法介绍
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">🎯 核心动机</h3>
            <p className="text-slate-700 mb-4">
              求解GMM需要估计K个簇的参数θ = &#123;αₖ, μₖ, Σₖ&#125;。
              与具有闭式质心更新的K-Means不同，GMM参数没有解析解。
              EM提供了一个保证收敛的迭代优化框架。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <strong className="text-blue-700">为什么需要EM：</strong>
                <ul className="text-sm text-slate-700 mt-2 space-y-1">
                  <li>• 潜在变量（簇分配）未知</li>
                  <li>• θ没有闭式解</li>
                  <li>• 由于对数求和结构，直接MLE不可行</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-purple-700">EM提供什么：</strong>
                <ul className="text-sm text-slate-700 mt-2 space-y-1">
                  <li>• 对L(θ)的迭代坐标上升</li>
                  <li>• 单调收敛保证</li>
                  <li>• 计算上可行的更新</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">EM算法框架</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">E</span>
                </div>
                <div>
                  <div className="font-semibold text-blue-900 mb-1">期望步骤（E步骤）</div>
                  <div className="text-sm text-slate-700">
                    计算关于后验分布p(Cₖ|x, θ⁽ⁱ⁾)的对数似然期望值。
                    在GMM中，这意味着计算每个数据点的后验概率。
                  </div>
                  <div className="mt-2 bg-blue-50 p-3 rounded font-mono text-sm">
                    p(Cₖ|xᵢ, θ⁽ⁱ⁾) = [αₖ⁽ⁱ⁾ · f(xᵢ|Cₖ, θ⁽ⁱ⁾)] / f(xᵢ|θ⁽ⁱ⁾)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">M</span>
                </div>
                <div>
                  <div className="font-semibold text-green-900 mb-1">最大化步骤（M步骤）</div>
                  <div className="text-sm text-slate-700">
                    找到使期望对数似然Q(θ|θ⁽ⁱ⁾)最大的参数θ⁽ⁱ⁺¹⁾。
                    在GMM中，这给出了αₖ、μₖ和Σₖ的加权更新。
                  </div>
                  <div className="mt-2 bg-green-50 p-3 rounded font-mono text-sm">
                    θ⁽ⁱ⁺¹⁾ = argmax Q(θ|θ⁽ⁱ⁾) = argmax Σᵢ Σₖ p(Cₖ|xᵢ, θ⁽ⁱ⁾) log[αₖ·f(xᵢ|Cₖ,θ)]
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">↻</span>
                </div>
                <div>
                  <div className="font-semibold text-purple-900 mb-1">迭代直到收敛</div>
                  <div className="text-sm text-slate-700">
                    重复E步骤和M步骤，直到L(θ)的变化低于阈值ε或达到最大迭代次数。
                    每次迭代保证不会降低L(θ)。
                  </div>
                  <div className="mt-2 bg-purple-50 p-3 rounded font-mono text-sm">
                    停止条件：|L(θ⁽ⁱ⁺¹⁾) - L(θ⁽ⁱ⁾)| &lt; ε
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="e-step-1d" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            22.2 E步骤：计算后验概率
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-cyan-800 mb-3">📊 从先验到后验</h3>
            <p className="text-slate-700 mb-4">
              E步骤应用贝叶斯定理将先验概率αₖ和似然f(x|Cₖ)转换为后验概率p(Cₖ|x)。
              这些后验概率充当每个数据点的"软分配"或"隶属度分数"。
            </p>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-cyan-900 mb-2">计算流程：</div>
              <div className="text-sm text-slate-700 space-y-2">
                <div>1. <strong>似然：</strong> f(x|Cₖ, θ⁽ⁱ⁾) = N(x | μₖ⁽ⁱ⁾, Σₖ⁽ⁱ⁾)</div>
                <div>2. <strong>联合概率：</strong> f(x, Cₖ | θ⁽ⁱ⁾) = αₖ⁽ⁱ⁾ · f(x|Cₖ, θ⁽ⁱ⁾)</div>
                <div>3. <strong>证据：</strong> f(x | θ⁽ⁱ⁾) = Σₖ f(x, Cₖ | θ⁽ⁱ⁾)</div>
                <div>4. <strong>后验：</strong> p(Cₖ|x, θ⁽ⁱ⁾) = f(x, Cₖ | θ⁽ⁱ⁾) / f(x | θ⁽ⁱ⁾)</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <EMAlgorithmIterator1D />
          </div>

          <div className="mb-8">
            <EMStepByStepDemo />
          </div>
        </section>

        <section id="m-step-update" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            22.3 M步骤：更新参数
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-green-800 mb-3">🔧 加权参数更新</h3>
            <p className="text-slate-700 mb-4">
              M步骤使用来自E步骤的后验概率p(Cₖ|xᵢ)作为权重来计算新参数。
              这类似于加权平均，其中每个点按其在每个簇中的隶属度成比例地贡献。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4">
                <strong className="text-green-700">更新先验αₖ：</strong>
                <div className="text-sm text-slate-700 mt-2">
                  后验的平均值<br/>
                  <code className="text-xs">αₖ = (1/n)Σᵢ p(Cₖ|xᵢ)</code>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-blue-700">更新均值μₖ：</strong>
                <div className="text-sm text-slate-700 mt-2">
                  加权平均<br/>
                  <code className="text-xs">μₖ = Σᵢ p(Cₖ|xᵢ)·xᵢ / Σᵢ p(Cₖ|xᵢ)</code>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-purple-700">更新协方差Σₖ：</strong>
                <div className="text-sm text-slate-700 mt-2">
                  加权方差<br/>
                  <code className="text-xs">Σₖ = Σᵢ p(Cₖ|xᵢ)·(xᵢ-μₖ)(xᵢ-μₖ)ᵀ / Σᵢ p(Cₖ|xᵢ)</code>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">对数似然函数L(θ)</h4>
            <p className="text-sm text-slate-700 mb-4">
              EM最大化的目标函数。它衡量模型对观测数据的解释程度。
            </p>
            <div className="bg-slate-50 p-4 rounded-lg mb-4">
              <div className="font-mono text-sm">
                L(θ) = Σᵢ log f(xᵢ|θ) = Σᵢ log[Σₖ αₖ · f(xᵢ|Cₖ, θ)]
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-blue-50 p-3 rounded">
                <strong className="text-blue-900">为什么用对数？</strong>
                <div className="text-slate-700 mt-1">
                  将乘积转换为求和，使优化可行。
                  还有数值稳定性（避免下溢）。
                </div>
              </div>
              <div className="bg-green-50 p-3 rounded">
                <strong className="text-green-900">为什么最大化？</strong>
                <div className="text-slate-700 mt-1">
                  更高的L(θ)意味着更好的拟合。EM找到使观测数据概率最大的参数。
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="convergence" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            22.4 收敛和迭代过程
          </h2>

          <div className="mb-8">
            <ParameterConvergencePlot />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border-l-4 border-indigo-500">
              <h4 className="text-lg font-semibold text-indigo-900 mb-3">🎯 收敛性质</h4>
              <div className="text-sm text-indigo-800 space-y-2">
                <div><strong>单调递增：</strong>由Jensen不等式保证L(θ⁽ⁱ⁺¹⁾) ≥ L(θ⁽ⁱ⁾)</div>
                <div><strong>局部最大值：</strong>EM收敛到局部（不一定是全局）最大值</div>
                <div><strong>收敛速度：</strong>线性收敛，接近最优时可能很慢</div>
                <div><strong>初始化重要：</strong>不同的起始点可能收敛到不同的解</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg border-l-4 border-amber-500">
              <h4 className="text-lg font-semibold text-amber-900 mb-3">⚙️ 实践考虑</h4>
              <div className="text-sm text-amber-800 space-y-2">
                <div><strong>停止准则：</strong>|L(θ⁽ⁱ⁺¹⁾) - L(θ⁽ⁱ⁾)| &lt; ε 或最大迭代次数</div>
                <div><strong>初始化：</strong>使用K-Means结果或多次随机起始</div>
                <div><strong>数值问题：</strong>注意奇异协方差矩阵</div>
                <div><strong>解质量：</strong>多次运行，保留最好的L(θ)</div>
              </div>
            </div>
          </div>
        </section>

        <section id="2d-visualization" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            22.5 多元GMM和EM
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-purple-800 mb-3">🎨 2D可视化：全局视图</h3>
            <p className="text-slate-700 mb-4">
              对于2D数据，我们可以可视化整个EM过程：数据点、高斯椭圆（代表协方差）、质心和决策边界。
              观察这些元素在迭代过程中的演变，可以深入了解EM的工作原理。
            </p>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-purple-900 mb-2">关键视觉元素：</div>
              <div className="grid md:grid-cols-2 gap-3 text-sm text-slate-700">
                <div>• <strong>椭圆：</strong>N(μₖ, Σₖ)的2σ置信域</div>
                <div>• <strong>质心：</strong>均值向量μₖ</div>
                <div>• <strong>决策边界：</strong>p(C₁|x) = p(C₂|x)的位置</div>
                <div>• <strong>数据着色：</strong>按argmax p(Cₖ|x)</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <EMAlgorithmIterator2D />
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">比较1D与2D EM</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="font-semibold text-blue-900 mb-2">1D情况（36次迭代）</div>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 参数：α、μ、σ（标量）</li>
                  <li>• 差的初始化→更多迭代</li>
                  <li>• 可视化：x轴上的PDF曲线</li>
                  <li>• 决策：x上的标量阈值</li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-purple-900 mb-2">2D情况（11次迭代）</div>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 参数：α、μ（向量）、Σ（矩阵）</li>
                  <li>• 更好的初始化→更快收敛</li>
                  <li>• 可视化：椭圆和散点图</li>
                  <li>• 决策：2D边界曲线</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="summary" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            本章总结
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-indigo-900 mb-6">核心要点</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-indigo-800 mb-3">🎯 核心算法</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>• <strong>E步骤：</strong>计算所有数据点的p(Cₖ|xᵢ, θ⁽ⁱ⁾)</div>
                  <div>• <strong>M步骤：</strong>使用加权公式更新θ⁽ⁱ⁺¹⁾</div>
                  <div>• <strong>迭代：</strong>直到L(θ)收敛</div>
                  <div>• <strong>输出：</strong>最优参数θ*和簇分配</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-indigo-800 mb-3">📐 数学保证</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>• <strong>单调性：</strong>L(θ⁽ⁱ⁺¹⁾) ≥ L(θ⁽ⁱ⁾)</div>
                  <div>• <strong>收敛：</strong>到局部最大值</div>
                  <div>• <strong>理论依据：</strong>Jensen不等式</div>
                  <div>• <strong>速度：</strong>线性（可能很慢）</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h4 className="text-lg font-semibold text-indigo-800 mb-3">🔗 与GMM的联系</h4>
              <p className="text-sm text-slate-700">
                EM是拟合GMM参数的标准算法。
                第21章从概念上介绍了GMM；本章展示了<em>如何</em>实际计算这些参数。
                E步骤对应于基于后验概率对点进行"软分配"到簇。
                M步骤对应于使用这些软分配作为权重来更新簇参数（先验、均值、协方差）。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🔄</div>
                <div className="font-semibold text-blue-900">迭代过程</div>
                <div className="text-xs text-blue-700">E步骤↔M步骤直到收敛</div>
              </div>
              <div className="bg-green-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">📈</div>
                <div className="font-semibold text-green-900">单调L(θ)</div>
                <div className="text-xs text-green-700">保证每次迭代增加</div>
              </div>
              <div className="bg-purple-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🎯</div>
                <div className="font-semibold text-purple-900">局部最优</div>
                <div className="text-xs text-purple-700">建议多次启动</div>
              </div>
            </div>
          </div>
        </section>

        <section id="applications" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            超越GMM：EM的应用
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <p className="text-slate-700 mb-4">
              虽然我们专注于GMM，但EM是一个通用算法，适用于许多含有潜在变量的模型：
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                <div className="font-semibold text-blue-900 mb-2">🔊 隐马尔可夫模型（HMM）</div>
                <div className="text-xs text-slate-700">
                  语音识别、生物信息学。E步骤：前向-后向算法。M步骤：Baum-Welch更新。
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                <div className="font-semibold text-green-900 mb-2">📊 缺失数据填补</div>
                <div className="text-xs text-slate-700">
                  E步骤：估计缺失值。M步骤：用完整数据更新参数。
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <div className="font-semibold text-purple-900 mb-2">🎭 主题建模（LDA）</div>
                <div className="text-xs text-slate-700">
                  用于文档聚类的隐狄利克雷分配。用于主题发现的EM变体。
                </div>
              </div>
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg">
                <div className="font-semibold text-amber-900 mb-2">🧬 生物信息学</div>
                <div className="text-xs text-slate-700">
                  模式发现、序列比对。处理缺失或不确定的生物数据。
                </div>
              </div>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg">
                <div className="font-semibold text-rose-900 mb-2">🤖 推荐系统</div>
                <div className="text-xs text-slate-700">
                  具有缺失项的矩阵分解。协同过滤。
                </div>
              </div>
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg">
                <div className="font-semibold text-indigo-900 mb-2">🖼️ 图像分割</div>
                <div className="text-xs text-slate-700">
                  用于像素聚类的混合模型。将图像分割成区域。
                </div>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link href="/book7/ch21" className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all">
            ← Ch21 GMM
          </Link>
          <Link href="/book7/ch23" className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all">
            Ch23 层次聚类 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
