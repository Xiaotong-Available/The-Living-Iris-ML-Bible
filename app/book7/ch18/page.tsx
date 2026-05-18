'use client';
import Link from 'next/link';
import KPCAIntroduction from '../../components/book7/KPCAIntroduction';
import PCAReview from '../../components/book7/PCAReview';
import DistanceToKernelAnimation from '../../components/book7/DistanceToKernelAnimation';
import KernelCenteringAnimation from '../../components/book7/KernelCenteringAnimation';
import EigenDecompositionAnimation from '../../components/book7/EigenDecompositionAnimation';
import GridDeformationAnimation from '../../components/book7/GridDeformationAnimation';
import KPCAExplorer from '../../components/book7/KPCAExplorer';

export default function Chapter18() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">Chapter 18: 核主成分分析</h1>
          <p className="text-2xl text-indigo-100 mb-4">Kernel Principal Component Analysis</p>
          <p className="text-lg text-indigo-200">
            用核技巧，将非线性数据投影到高维度空间，再投影
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch17" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch17 主元回归</span>
          </Link>
          <Link href="/book7/ch19" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2">
            <span>Ch19 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 mb-8 rounded-r-lg">
            <p className="text-indigo-900 font-semibold mb-3 text-xl">📖 本章概要</p>
            <p className="text-indigo-800 text-base leading-relaxed mb-3">
              <strong>核主成分分析(Kernel PCA, KPCA)</strong>是主成分分析的扩展，用于处理非线性数据。
              通过核技巧将数据隐式映射到高维空间，再进行PCA，从而捕捉复杂的非线性结构。
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-sm text-indigo-800">
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-indigo-900">18.1 核PCA</strong><br/>
                PCA的局限性与KPCA引入
              </div>
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-indigo-900">18.2 从PCA说起</strong><br/>
                两个格拉姆矩阵与SVD联系
              </div>
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-indigo-900">18.3 核主成分分析</strong><br/>
                核矩阵、中心化、特征值分解
              </div>
            </div>
          </div>

          {/* 18.1 核PCA */}
          <section id="kpca-intro" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
              18.1 核PCA
            </h2>
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">⚠️ 主成分分析不是万能的！</h3>
              <p className="text-slate-700 mb-3">
                PCA有个致命前提：<strong>PCA假设数据服从多元高斯分布</strong>。
                对于非线性数据（如环形、球形、螺旋形），PCA在降维提取最大方差上几乎起不到任何作用。
              </p>
              <p className="text-slate-700">
                核主成分分析(Kernel PCA)通过<strong>核技巧</strong>解决这个问题：
                使用核函数将原始特征空间映射到更高维度的空间，使得数据在新空间中可以更好地被线性分离。
              </p>
            </div>

            <KPCAIntroduction />

            <div className="mt-6 bg-indigo-50 p-6 rounded-lg">
              <h4 className="text-lg font-semibold text-indigo-800 mb-3">核PCA的步骤</h4>
              <ol className="list-decimal list-inside space-y-2 text-slate-700">
                <li><strong>选择核函数：</strong>根据数据的性质选择适当的核函数（多项式核、高斯核、Sigmoid核）</li>
                <li><strong>构建核矩阵：</strong>计算每对样本之间的核函数值，形成核矩阵K(xⁱ, xʲ)</li>
                <li><strong>中心化核矩阵：</strong>对核矩阵进行中心化处理，确保数据的行列均值同时为零</li>
                <li><strong>计算特征值和特征向量：</strong>对中心化后的核矩阵进行特征值分解</li>
                <li><strong>选择主成分：</strong>选择前p个最大特征值对应的特征向量，构成新的特征矩阵</li>
              </ol>
            </div>
          </section>

          {/* 18.2 从PCA说起 */}
          <section id="pca-review" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
              18.2 从PCA说起
            </h2>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">🔄 回顾：两个格拉姆矩阵</h3>
              <p className="text-slate-700 mb-3">
                对于数据矩阵<strong>X (n×D)</strong>，存在两个格拉姆矩阵：
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <strong className="text-blue-700">第一个格拉姆矩阵 XᵀX (D×D)</strong><br/>
                  • 公式(1): XᵀX = VΛVᵀ<br/>
                  • V: 主成分载荷（D×D）<br/>
                  • Λ: 特征值对角矩阵<br/>
                  • 因子得分: Z = XV
                </div>
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <strong className="text-blue-700">第二个格拉姆矩阵 XXᵀ (n×n)</strong><br/>
                  • 公式(5): XXᵀ = UΛUᵀ<br/>
                  • U: 左奇异向量（n×n）<br/>
                  • Λ: 相同的非零特征值<br/>
                  • XXᵀ是<strong>线性核矩阵</strong>！
                </div>
              </div>
            </div>

            <PCAReview />

            <div className="mt-6 bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <p className="text-blue-900 leading-relaxed">
                <strong>🔑 关键洞察：</strong>
                XXᵀ的每个元素是样本间的内积x⁽ⁱ⁾·x⁽ʲ⁾，本质上是一个<strong>线性核矩阵</strong>。
                KPCA的核心思路是：将XXᵀ替换为核函数矩阵K(xⁱ, xʲ)，
                从而在高维空间隐式计算内积，处理非线性结构！
              </p>
            </div>
          </section>

          {/* 18.3 核主成分分析 */}
          <section id="kpca-computation" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
              18.3 核主成分分析
            </h2>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-green-800 mb-3">🧮 高斯核为例</h3>
              <p className="text-slate-700 mb-3">
                本节以<strong>高斯核（RBF核）</strong>为例介绍KPCA的完整计算流程：
                从原始数据X → 欧氏距离 → 距离平方 → 高斯核矩阵K → 核中心化Kc → 特征值分解 → 因子得分。
              </p>
            </div>

            <h3 className="text-2xl font-semibold text-slate-800 mb-4">欧氏距离→距离平方→高斯核（图5-7）</h3>
            <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500 mb-6">
              <p className="text-sm text-amber-900">
                <strong>💡 动画说明：</strong>
                以下动画逐步展示从散点图计算欧氏距离，到平方得距离²矩阵，最后应用高斯核函数的完整过程。
                每一步都是逐元素计算，揭示矩阵构建的因果关系。
              </p>
            </div>
            <DistanceToKernelAnimation />

            <h3 className="text-2xl font-semibold text-slate-800 mb-4 mt-12">核矩阵中心化（图8）</h3>
            <div className="bg-cyan-50 p-4 rounded-lg border-l-4 border-cyan-500 mb-6">
              <p className="text-sm text-cyan-900">
                <strong>💡 动画说明：</strong>
                核矩阵中心化分为两步：①列中心化MK，②行中心化(MK)Mᵀ。
                动画展示矩阵相乘的逐步过程，而不是直接展示结果。
              </p>
            </div>
            <KernelCenteringAnimation />

            <h3 className="text-2xl font-semibold text-slate-800 mb-4 mt-12">特征值分解（图9）</h3>
            <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500 mb-6">
              <p className="text-sm text-indigo-900">
                <strong>💡 动画说明：</strong>
                特征值分解的关键步骤：计算→排序→选择。
                动画重点展示为什么要降序排列特征值，以及如何选择前p个主成分的决策过程。
              </p>
            </div>
            <EigenDecompositionAnimation />

            <h3 className="text-2xl font-semibold text-slate-800 mb-4 mt-12">非线性网格变形（图10）</h3>
            <div className="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-500 mb-6">
              <p className="text-sm text-pink-900">
                <strong>💡 动画说明：</strong>
                核映射的升维效果可视化：规则网格在核空间中发生非线性扭曲。
                动画展示从原始空间到核空间的连续变形过程，而不是前后对比静态图。
              </p>
            </div>
            <GridDeformationAnimation />

            <div className="mt-6 bg-emerald-50 p-6 rounded-lg border-l-4 border-emerald-500">
              <h4 className="text-lg font-semibold text-emerald-800 mb-3">核技巧的威力</h4>
              <p className="text-slate-700 mb-3">
                核技巧的主要优势在于它<strong>避免了直接在高维空间中进行计算</strong>，
                而是通过核函数在低维空间中的计算得到高维空间中的内积。
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-700">
                <li><strong>节省计算成本：</strong>无需显式计算映射φ(x)，只需计算核函数K(xⁱ, xʲ)</li>
                <li><strong>避免维度灾难：</strong>高斯核对应无限维映射，但核矩阵仍是n×n</li>
                <li><strong>灵活性：</strong>不同核函数对应不同的特征空间和非线性变换</li>
              </ul>
            </div>
          </section>

          {/* 交互式探索 */}
          <section id="kpca-explorer" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
              交互式KPCA探索
            </h2>
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">🎨 参数影响探索（图11-13）</h3>
              <p className="text-slate-700 mb-3">
                通过交互式组件，直观感受高斯核参数γ对KPCA结果的影响。
                观察原始空间的网格如何在核空间中发生非线性变形，
                以及不同数据模式（环形、月牙）在KPCA下的分离效果。
              </p>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-slate-700">
                  <strong className="text-pink-700">图11：</strong>sklearn.decomposition.KernelPCA()生成的环形数据KPCA结果<br/>
                  <strong className="text-pink-700">图12-13：</strong>Gamma参数对核主成分分析结果影响（环形与球形数据）
                </p>
              </div>
            </div>

            <KPCAExplorer />

            <div className="mt-6 bg-rose-50 p-6 rounded-lg border-l-4 border-rose-500">
              <h4 className="text-lg font-semibold text-rose-800 mb-3">升维过程的理解</h4>
              <p className="text-slate-700 mb-3">
                <strong>图10</strong>展示的就是非线性投影产生的网格变化。
                虽然原始特征只有两个，但是经过非线性变换我们可以得到各种奇形怪状的非线性投影网格。
                这个过程就是通过核函数达到的"升维"的效果。
              </p>
              <p className="text-slate-700">
                环形数据在核空间中被"拉直"，使得内外圈在第一主成分上清晰分离。
                这正是KPCA处理非线性数据的核心能力！
              </p>
            </div>
          </section>

          {/* 实践与应用 */}
          <section id="kpca-practice" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
              实践与应用
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <h4 className="text-lg font-semibold text-purple-700 mb-4">📦 Scikit-learn实现</h4>
                <div className="bg-slate-50 p-4 rounded-lg font-mono text-xs mb-4">
                  <div className="text-green-600"># 导入库</div>
                  <div className="text-slate-700">from sklearn.decomposition import KernelPCA</div>
                  <div className="text-slate-700">from sklearn.datasets import make_circles</div>
                  <div className="mt-2 text-green-600"># 创建KPCA对象</div>
                  <div className="text-slate-700">kpca = KernelPCA(n_components=2,</div>
                  <div className="text-slate-700 ml-16">kernel='rbf',</div>
                  <div className="text-slate-700 ml-16">gamma=1)</div>
                  <div className="mt-2 text-green-600"># 拟合转换</div>
                  <div className="text-slate-700">X_kpca = kpca.fit_transform(X)</div>
                </div>
                <p className="text-sm text-slate-700">
                  <strong>参数说明：</strong><br/>
                  • n_components: 保留的主成分数量<br/>
                  • kernel: 核函数类型（'rbf', 'poly', 'sigmoid'等）<br/>
                  • gamma: RBF核的参数，控制核函数宽度
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <h4 className="text-lg font-semibold text-purple-700 mb-4">🎯 应用场景</h4>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">✓</span>
                    <div>
                      <strong>非线性降维：</strong><br/>
                      处理环形、球形、螺旋等非线性可分数据
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">✓</span>
                    <div>
                      <strong>特征提取：</strong><br/>
                      从复杂数据中提取非线性特征
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">✓</span>
                    <div>
                      <strong>预处理步骤：</strong><br/>
                      作为分类/聚类前的数据预处理
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">✓</span>
                    <div>
                      <strong>可视化：</strong><br/>
                      将高维非线性数据投影到2D/3D空间
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-purple-50 p-6 rounded-lg">
              <h4 className="text-lg font-semibold text-purple-800 mb-3">⚙️ 参数选择建议</h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white p-4 rounded-lg">
                  <strong className="text-purple-700">核函数选择</strong><br/>
                  • 高斯核(RBF): 通用，适合大多数情况<br/>
                  • 多项式核: 适合多项式可分数据<br/>
                  • Sigmoid核: 类似神经网络激活函数
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <strong className="text-purple-700">γ参数调优</strong><br/>
                  • 网格搜索：尝试[0.001, 0.01, 0.1, 1, 10]<br/>
                  • 交叉验证：根据下游任务性能选择<br/>
                  • 数据规模：大数据集用较小γ
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <strong className="text-purple-700">主成分数</strong><br/>
                  • 累计方差解释率≥85%<br/>
                  • 或通过交叉验证确定<br/>
                  • 平衡降维效果与信息保留
                </div>
              </div>
            </div>
          </section>

          {/* 总结 */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl p-8 border-2 border-indigo-300">
              <h3 className="text-2xl font-bold text-indigo-900 mb-4">📚 本章总结</h3>
              <div className="grid md:grid-cols-2 gap-6 text-slate-800">
                <div>
                  <h4 className="font-semibold text-indigo-800 mb-3">核心概念</h4>
                  <ul className="space-y-2 text-sm">
                    <li>✓ PCA假设线性结构，无法处理非线性数据</li>
                    <li>✓ KPCA通过核技巧隐式映射到高维空间</li>
                    <li>✓ 核矩阵替代格拉姆矩阵XXᵀ</li>
                    <li>✓ 核中心化确保数据去均值</li>
                    <li>✓ 特征向量直接作为因子得分</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-indigo-800 mb-3">关键公式</h4>
                  <div className="space-y-2 text-sm font-mono bg-white p-4 rounded-lg">
                    <div>K(xⁱ, xʲ) = exp(-γ·||xⁱ-xʲ||²)</div>
                    <div>M = I - (1/n)·11ᵀ</div>
                    <div>Kc = MKMᵀ</div>
                    <div>Kc = WDWᵀ</div>
                    <div>因子得分 = W[:, :p]</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 bg-white p-4 rounded-lg">
                <p className="text-sm text-slate-700">
                  <strong className="text-indigo-800">延伸阅读：</strong>
                  有关核主成分分析背后的数学原理，请参考：
                  <a href="https://arxiv.org/pdf/1207.3538.pdf" target="_blank" rel="noopener noreferrer" 
                     className="text-indigo-600 hover:text-indigo-800 underline ml-2">
                    arxiv.org/pdf/1207.3538.pdf
                  </a>
                </p>
              </div>
            </div>
          </section>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch17" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700 transition-all">
            ← Ch17 主元回归
          </Link>
          <Link href="/book7/ch19" className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all">
            Ch19 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
