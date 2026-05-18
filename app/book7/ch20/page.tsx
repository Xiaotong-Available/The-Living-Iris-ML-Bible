'use client';
import Link from 'next/link';
import KMeansIterationAnimation from '../../components/book7/KMeansIterationAnimation';
import ElbowMethodVisualization from '../../components/book7/ElbowMethodVisualization';
import SilhouetteAnalysis from '../../components/book7/SilhouetteAnalysis';
import VoronoiDiagramAnimation from '../../components/book7/VoronoiDiagramAnimation';

export default function Chapter20() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">Chapter 20: K均值聚类</h1>
          <p className="text-2xl text-blue-100 mb-4">K-Means Clustering</p>
          <p className="text-lg text-blue-200">
            簇内距离和最小，迭代求解
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch19" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch19 典型相关分析</span>
          </Link>
          <Link href="/book7/ch21" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>Ch21 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <p className="text-blue-900 font-semibold mb-3 text-xl">📖 本章概要</p>
            <p className="text-blue-800 text-base leading-relaxed mb-3">
              <strong>K均值聚类(K-Means Clustering)</strong>是最经典的无监督学习算法之一。
              通过迭代优化，将数据划分为K个簇，使簇内距离平方和(SSE)最小。
            </p>
            <div className="grid md:grid-cols-4 gap-3 text-sm text-blue-800">
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-blue-900">20.1-20.3</strong><br/>
                原理与迭代过程
              </div>
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-blue-900">20.4</strong><br/>
                肘部法则选K
              </div>
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-blue-900">20.5</strong><br/>
                轮廓图选K
              </div>
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-blue-900">20.6</strong><br/>
                沃罗诺伊图
              </div>
            </div>
          </div>

          <section id="kmeans-principle" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
              20.1-20.3 K均值聚类原理与迭代
            </h2>
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">🎯 核心思想</h3>
              <p className="text-slate-700 mb-3">
                给定n个样本，K均值聚类将它们划分为K个簇C = &#123;C₁, C₂, ..., Cₖ&#125;。
                每个簇用质心μₖ表示，优化目标是最小化簇内距离平方和(SSE)。
              </p>
              <div className="bg-white rounded-lg p-4 font-mono text-sm">
                <div className="text-center mb-2">优化目标：</div>
                <div className="text-center">argmin Σₖ Σₓ∈Cₖ ||x - μₖ||²</div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg mb-6">
              <h4 className="text-lg font-semibold text-indigo-800 mb-3">🔄 算法流程</h4>
              <ol className="list-decimal list-inside space-y-2 text-slate-700">
                <li><strong>初始化：</strong>随机选择K个样本作为初始质心</li>
                <li><strong>分配簇：</strong>将每个样本分配到最近的质心</li>
                <li><strong>更新质心：</strong>计算每个簇的均值作为新质心</li>
                <li><strong>迭代：</strong>重复步骤2-3直到质心不再变化</li>
              </ol>
            </div>

            <KMeansIterationAnimation />

            <div className="mt-6 bg-green-50 p-6 rounded-lg">
              <h4 className="text-lg font-semibold text-green-800 mb-3">🔍 决策边界</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <strong className="text-green-700">欧氏距离：</strong><br/>
                  d²(x, μₖ) = (x - μₖ)ᵀ(x - μₖ)<br/>
                  <span className="text-slate-600 text-xs mt-2 block">
                    点到质心的距离，决定簇归属
                  </span>
                </div>
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <strong className="text-green-700">中垂线边界：</strong><br/>
                  决策边界为相邻质心的中垂线<br/>
                  <span className="text-slate-600 text-xs mt-2 block">
                    边界上的点到两侧质心距离相等
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section id="elbow-method" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
              20.4 肘部法则：选定最优K值
            </h2>
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">📐 SSE与K的关系</h3>
              <p className="text-slate-700 mb-3">
                SSE (Sum of Squared Error，误差平方和)衡量簇内紧密度。
                随着K增大，SSE单调递减；但在最优K值处，曲线出现明显"肘部"拐点。
              </p>
              <div className="bg-white rounded-lg p-4 font-mono text-sm">
                <div>SSE(K) = Σₖ₌₁ᴷ Σₓ∈Cₖ ||x - μₖ||²</div>
              </div>
            </div>

            <ElbowMethodVisualization />

            <div className="mt-6 bg-amber-50 p-6 rounded-lg border-l-4 border-amber-500">
              <h4 className="text-lg font-semibold text-amber-800 mb-3">💡 为什么K=3是肘部？</h4>
              <ul className="list-disc list-inside space-y-2 text-slate-700 text-sm">
                <li><strong>K&lt;3：</strong>簇数太少，簇内点分散，SSE下降快</li>
                <li><strong>K=3：</strong>SSE已显著下降，曲线出现拐点</li>
                <li><strong>K&gt;3：</strong>继续增加K，SSE下降缓慢，边际效益递减</li>
                <li><strong>极端K=n：</strong>每个点自成一簇，SSE=0但无意义</li>
              </ul>
            </div>
          </section>

          <section id="silhouette" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
              20.5 轮廓分析：全面评估聚类质量
            </h2>
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">📊 轮廓系数</h3>
              <p className="text-slate-700 mb-3">
                轮廓系数同时考虑<strong>簇内紧密度</strong>和<strong>簇间分离度</strong>，
                是比SSE更全面的聚类质量指标。
              </p>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white p-3 rounded border border-blue-200">
                  <strong className="text-blue-700">簇内不相似度 aᵢ:</strong><br/>
                  样本i到同簇其他样本的平均距离<br/>
                  <span className="text-xs text-slate-600">aᵢ越小越好</span>
                </div>
                <div className="bg-white p-3 rounded border border-green-200">
                  <strong className="text-green-700">簇间不相似度 bᵢ:</strong><br/>
                  样本i到最近其他簇的平均距离<br/>
                  <span className="text-xs text-slate-600">bᵢ越大越好</span>
                </div>
                <div className="bg-white p-3 rounded border border-purple-200">
                  <strong className="text-purple-700">轮廓系数 sᵢ:</strong><br/>
                  sᵢ = (bᵢ - aᵢ) / max(aᵢ, bᵢ)<br/>
                  <span className="text-xs text-slate-600">sᵢ∈[-1, 1]，越接近1越好</span>
                </div>
              </div>
            </div>

            <SilhouetteAnalysis />

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <h5 className="font-semibold text-blue-800 mb-2">肘部法则 (SSE-based)</h5>
                <p className="text-xs text-slate-700">
                  ✓ 简单直观<br/>
                  ✓ 只关注簇内紧密度<br/>
                  ✗ 忽略簇间分离度<br/>
                  ✗ 肘部位置可能不明显
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                <h5 className="font-semibold text-purple-800 mb-2">轮廓分析 (全面评估)</h5>
                <p className="text-xs text-slate-700">
                  ✓ 同时考虑簇内和簇间<br/>
                  ✓ 可视化每个样本分类质量<br/>
                  ✓ 适用于复杂数据<br/>
                  ○ 计算成本稍高
                </p>
              </div>
            </div>
          </section>

          <section id="voronoi" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
              20.6 沃罗诺伊图：几何视角
            </h2>
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">🗺️ K-Means的几何本质</h3>
              <p className="text-slate-700 mb-3">
                沃罗诺伊图(Voronoi Diagram)将平面分割成多个区域，
                每个区域内的点到对应生成点的距离最小。
                K-Means的决策边界正是沃罗诺伊图的边界！
              </p>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white p-3 rounded border border-teal-200">
                  <strong className="text-teal-700">生成点 ⟷ 质心</strong><br/>
                  沃罗诺伊图的种子点对应簇质心μ
                </div>
                <div className="bg-white p-3 rounded border border-cyan-200">
                  <strong className="text-cyan-700">区域 ⟷ 簇</strong><br/>
                  每个Voronoi区域对应一个簇C
                </div>
                <div className="bg-white p-3 rounded border border-blue-200">
                  <strong className="text-blue-700">边界 ⟷ 中垂线</strong><br/>
                  区域边界是质心的中垂线
                </div>
              </div>
            </div>

            <VoronoiDiagramAnimation />

            <div className="mt-6 bg-teal-50 p-6 rounded-lg border-l-4 border-teal-500">
              <h4 className="text-lg font-semibold text-teal-800 mb-3">🔍 K-Means的局限性</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
                <div>
                  <strong className="text-teal-700">✓ 适用场景：</strong>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>簇呈凸形(convex)分布</li>
                    <li>簇大小相近</li>
                    <li>簇密度相似</li>
                    <li>数据量大、维度适中</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-red-700">✗ 局限性：</strong>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>无法处理非凸簇(如环形)</li>
                    <li>对初始质心敏感</li>
                    <li>需要预先指定K值</li>
                    <li>仅支持欧氏距离(sklearn)</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section id="implementation" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
              实践与扩展
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
                <h4 className="text-lg font-semibold text-blue-700 mb-4">📦 Scikit-learn实现</h4>
                <div className="bg-slate-50 p-4 rounded-lg font-mono text-xs mb-4">
                  <div className="text-green-600"># 导入库</div>
                  <div className="text-slate-700">from sklearn.cluster import KMeans</div>
                  <div className="mt-2 text-green-600"># 创建并训练</div>
                  <div className="text-slate-700">kmeans = KMeans(n_clusters=3)</div>
                  <div className="text-slate-700">kmeans.fit(X)</div>
                  <div className="mt-2 text-green-600"># 预测和结果</div>
                  <div className="text-slate-700">labels = kmeans.predict(X)</div>
                  <div className="text-slate-700">centers = kmeans.cluster_centers_</div>
                  <div className="text-slate-700">sse = kmeans.inertia_</div>
                </div>
                <p className="text-sm text-slate-700">
                  <strong>关键参数：</strong><br/>
                  • n_clusters: 簇数K<br/>
                  • n_init: 初始化次数(默认10)<br/>
                  • max_iter: 最大迭代次数<br/>
                  • random_state: 随机种子
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <h4 className="text-lg font-semibold text-purple-700 mb-4">🚀 算法变体</h4>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">•</span>
                    <div>
                      <strong>K-Means++：</strong><br/>
                      改进初始化策略，使质心分散
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">•</span>
                    <div>
                      <strong>Mini-Batch K-Means：</strong><br/>
                      用小批量数据，加快大数据集训练
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">•</span>
                    <div>
                      <strong>K-Medoids：</strong><br/>
                      质心从样本点选取，更robust
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">•</span>
                    <div>
                      <strong>Fuzzy C-Means：</strong><br/>
                      软聚类，样本可属于多个簇
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-8 border-2 border-blue-300">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">📚 本章总结</h3>
              <div className="grid md:grid-cols-2 gap-6 text-slate-800">
                <div>
                  <h4 className="font-semibold text-blue-800 mb-3">核心概念</h4>
                  <ul className="space-y-2 text-sm">
                    <li>✓ K-Means通过迭代优化簇内SSE</li>
                    <li>✓ 决策边界为质心的中垂线</li>
                    <li>✓ 肘部法则基于SSE选择K值</li>
                    <li>✓ 轮廓分析全面评估聚类质量</li>
                    <li>✓ 沃罗诺伊图揭示几何本质</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800 mb-3">关键公式</h4>
                  <div className="space-y-2 text-sm font-mono bg-white p-4 rounded-lg">
                    <div>SSE = Σₖ Σₓ∈Cₖ ||x - μₖ||²</div>
                    <div>μₖ = (1/|Cₖ|) Σₓ∈Cₖ x</div>
                    <div>aᵢ = 平均(dᵢⱼ), j∈Cₖ</div>
                    <div>bᵢ = min 平均(dᵢⱼ), j∈Cₘ</div>
                    <div>sᵢ = (bᵢ - aᵢ) / max(aᵢ, bᵢ)</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 bg-white p-4 rounded-lg">
                <p className="text-sm text-slate-700">
                  <strong className="text-blue-800">从降维到聚类：</strong>
                  前19章学习了PCA、CCA、KPCA等降维方法（有监督）；
                  从K-Means开始，进入无监督学习的聚类领域。
                  下一章将学习高斯混合模型(GMM)，它是K-Means的概率化推广，
                  可以处理非凸簇和不同大小/密度的簇。
                </p>
              </div>
            </div>
          </section>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch19" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700 transition-all">
            ← Ch19 典型相关分析
          </Link>
          <Link href="/book7/ch21" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all">
            Ch21 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
