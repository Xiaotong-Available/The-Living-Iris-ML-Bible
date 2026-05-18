'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const MappingFunctionDemo = dynamic(() => import('@/components/book7/MappingFunctionDemoV2'), { ssr: false });
const KernelTrickOptimizationDemo = dynamic(() => import('@/components/book7/KernelTrickOptimizationDemo'), { ssr: false });
const LinearKernelDemo = dynamic(() => import('@/components/book7/LinearKernelDemo'), { ssr: false });
const PolynomialKernelDemo = dynamic(() => import('@/components/book7/PolynomialKernelDemo'), { ssr: false });
const QuadraticKernelDemo = dynamic(() => import('@/components/book7/QuadraticKernelDemo'), { ssr: false });
const CubicKernelDemo = dynamic(() => import('@/components/book7/CubicKernelDemo'), { ssr: false });
const RBFKernelDemo = dynamic(() => import('@/components/book7/RBFKernelDemo'), { ssr: false });
const SigmoidKernelDemo = dynamic(() => import('@/components/book7/SigmoidKernelDemo'), { ssr: false });
const KernelComparisonDemo = dynamic(() => import('@/components/book7/KernelComparisonDemo'), { ssr: false });
const GammaEffectDemo = dynamic(() => import('@/components/book7/GammaEffectDemo'), { ssr: false });

export default function Chapter12() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 12: 核技巧</h1>
          <p className="text-xl text-blue-100">Kernel Trick</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch11" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch13" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <p className="text-blue-900 font-semibold mb-2">📖 本章概要</p>
            <p className="text-blue-800 text-base leading-relaxed">
              核技巧(Kernel Trick)将数据映射到高维特征空间，使原本线性不可分的数据变得线性可分。
              本章介绍映射函数原理、核技巧SVM优化问题，以及四种常用核函数：<strong>线性核、多项式核、高斯核(RBF)、Sigmoid核</strong>。
              通过对比这些核函数在线性可分、月牙形、环形数据上的分类效果，理解不同核函数的特点和适用场景。
            </p>
          </div>

          {/* 12.1 映射函数 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                12.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">映射函数：实现升维</h2>
                <p className="text-slate-500">从低维到高维的特征映射</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                映射函数φ()将输入数据x映射到高维特征空间ϕ(x)。通过<strong>升维</strong>(dimension elevation)，
                原本在低维空间线性不可分的数据，在高维空间中变得线性可分。
                本节展示4个经典映射例子，帮助理解核技巧的基本原理。
              </p>
            </div>

            <MappingFunctionDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 12.2 核技巧SVM优化问题 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
                12.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">核技巧SVM优化问题</h2>
                <p className="text-slate-500">拉格朗日函数、核函数、格拉姆矩阵</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                类似硬间隔SVM，核技巧SVM的优化问题也通过<strong>拉格朗日乘子法</strong>求解。
                关键洞察：对偶问题中只涉及数据点之间的内积⟨ϕ(x^(i)), ϕ(x^(j))⟩，
                可以用<strong>核函数</strong>K(x^(i), x^(j))代替，无需显式计算高维映射ϕ(x)。
                通过<strong>格拉姆矩阵</strong>(Gram Matrix)存储所有数据点对之间的核函数值。
              </p>
            </div>

            <KernelTrickOptimizationDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 12.3 线性核 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                12.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">线性核：最基本的核函数</h2>
                <p className="text-slate-500">超平面叠加原理 • 图9-12</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>线性核(Linear Kernel)</strong>是最简单的核函数，其核函数定义为向量内积 K(x, q) = x · q。
                线性核SVM的决策边界是超平面，适用于<strong>线性可分数据</strong>。
                关键洞察：决策函数可表示为多个<strong>超平面的叠加</strong>（图9），
                每个支持向量对应一个超平面，最终形成分类决策边界。
              </p>
            </div>

            <LinearKernelDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 12.4 多项式核 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                12.4
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">多项式核</h2>
                <p className="text-slate-500">Polynomial Kernel • 公式31-43 • 图13-14</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>多项式核(Polynomial Kernel)</strong>形式为 K(x,q) = (γx·q + r)<sup>d</sup>，
                其中d为多项式次数，是主导核形态的关键参数。线性核是d=1的特例。
                通过推导可以发现，多项式核隐式地将数据映射到高维空间：
                二次核(d=2)对应<strong>6维特征空间</strong>，三次核对应更高维度。
                决策边界由n个<strong>超曲面叠加</strong>构成，形成复杂的d次曲线/曲面。
              </p>
            </div>

            <PolynomialKernelDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 12.5 二次核 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                12.5
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">二次核：二次曲面</h2>
                <p className="text-slate-500">Quadratic Kernel • 公式44 • 图15-17</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>二次核(d=2)</strong>是多项式核最常用的形式，决策边界为<strong>二次曲面</strong>。
                图15展示线性可分数据的山谷面，图16展示月牙形数据的双曲抛物面，
                图17展示环形数据的椭圆抛物面。二次核比线性核灵活，但比三次核更稳定，
                <strong>是非线性问题的首选核函数之一</strong>。
              </p>
            </div>

            <QuadraticKernelDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 12.6 三次核 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
                12.6
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">三次核：三次曲面</h2>
                <p className="text-slate-500">Cubic Kernel • 公式45 • 图18-20</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>三次核(d=3)</strong>形成<strong>三次曲面</strong>决策边界，比二次核更灵活。
                图18展示线性可分数据，图19展示月牙形数据，图20展示环形数据的分类结果。
                但书中<strong>明确警告</strong>：多项式核次数不是越高越好，三次核<strong>过拟合风险较高</strong>。
                实际应用中，若二次核效果一般，应优先考虑<strong>换用RBF核</strong>而非盲目提高次数。
              </p>
            </div>

            <CubicKernelDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 12.7 高斯核/RBF核 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-700 rounded-xl font-bold text-lg">
                12.7
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">高斯核：基于径向基函数</h2>
                <p className="text-slate-500">Gaussian Kernel / RBF Kernel • 公式46-56 • 图21-26</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>高斯核(Gaussian kernel)</strong>，也叫<strong>径向基函数核(RBF kernel)</strong>，
                形式为 K<sub>RBF</sub>(x,q) = exp(-γ||x-q||²)。对于刚接触SVM的读者，高斯核是<strong>迷样的存在</strong>。
                通过泰勒展开可以发现，RBF核对应<strong>无限维特征空间映射</strong>。
                图21展示γ参数如何影响核函数曲线，图22展示高斯钟形曲面的叠加原理，
                图23-25展示三种数据的分类结果。<strong>RBF核是非线性问题的首选核函数</strong>。
              </p>
            </div>

            <RBFKernelDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 12.8 Sigmoid核 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
                12.8
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Sigmoid核</h2>
                <p className="text-slate-500">Sigmoid Kernel / S形核 • 公式57-61 • 图27-31</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>Sigmoid核</strong>形式为 K<sub>Sigmoid</sub>(x,q) = tanh(γx·q + r)，也叫<strong>S形核</strong>。
                其中tanh()为<strong>双曲正切函数(hyperbolic tangent)</strong>，
                是神经网络中常用的激励函数。图27展示γ参数对sigmoid曲线形状的影响，
                图28展示sigmoid曲面的叠加构造原理，图29-31展示三种数据的分类结果。
                类似高斯核，sigmoid核能够构造比较复杂的曲面形状。
              </p>
            </div>

            <SigmoidKernelDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 核函数对比与总结 */}
          <section className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">核函数对比与选择策略</h3>

            <div className="mb-8">
              <h4 className="text-xl font-bold text-slate-800 mb-4">四种核函数对比演示</h4>
              <div className="prose prose-slate max-w-none mb-6">
                <p className="text-slate-700">
                  下面的交互组件对比四种常用核函数在<strong>线性可分数据、月牙形数据、环形数据</strong>上的分类效果。
                  通过可视化决策边界和决策函数曲面，直观理解不同核函数的几何意义和适用场景。
                </p>
              </div>
              <KernelComparisonDemo />
            </div>

            <div className="mb-8">
              <h4 className="text-xl font-bold text-slate-800 mb-4">γ参数对核函数的影响</h4>
              <p className="text-slate-700 mb-6">
                RBF核和Sigmoid核都有一个重要参数<strong>γ (gamma)</strong>，它控制核函数的形状。
                下面的交互组件展示γ参数如何影响核函数曲线的宽度和陡峭程度。
              </p>
              <GammaEffectDemo />
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <h5 className="text-lg font-bold text-green-900 mb-4">💡 核函数选择指南</h5>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-green-900 mb-2">实践建议</div>
                  <div className="text-slate-700 space-y-1 text-xs">
                    <div>• <strong>首选RBF核：</strong>适用于大多数非线性问题</div>
                    <div>• <strong>线性核：</strong>数据线性可分或高维稀疏数据</div>
                    <div>• <strong>多项式核(d=2)：</strong>特定的多项式关系</div>
                    <div>• <strong>交叉验证：</strong>选择最优核函数和参数</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-green-900 mb-2">参数调优</div>
                  <div className="text-slate-700 space-y-1 text-xs">
                    <div>• <strong>RBF核：</strong>调节γ（gamma），γ大→局部，γ小→全局</div>
                    <div>• <strong>多项式核：</strong>调节次数d，避免过拟合</div>
                    <div>• <strong>惩罚因子C：</strong>平衡间隔和误分类</div>
                    <div>• <strong>网格搜索：</strong>系统化调参方法</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-12 bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
            <p className="text-amber-900 font-semibold mb-2">🎓 本章总结</p>
            <div className="text-sm text-amber-800 space-y-2">
              <div>• <strong>核技巧优势：</strong>通过升维将非线性问题转化为线性问题</div>
              <div>• <strong>核函数作用：</strong>无需显式计算高维映射，只需计算内积</div>
              <div>• <strong>常用核函数：</strong>线性核（超平面）、多项式核（曲面）、RBF核（复杂曲面）、Sigmoid核（S形曲面）</div>
              <div>• <strong>核函数选择：</strong>RBF核是最常用的核函数，适用于大多数非线性分类问题</div>
              <div>• <strong>参数调优：</strong>通过交叉验证选择最优的核函数类型和参数（γ、d、C）</div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch11" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch13" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
