'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const DistanceComparison = dynamic(() => import('@/components/book6/DistanceComparison'), { ssr: false });
const PairwiseDistanceVisualizer = dynamic(() => import('@/components/book6/PairwiseDistanceVisualizer'), { ssr: false });
const AffinityKernelExplorer = dynamic(() => import('@/components/book6/AffinityKernelExplorer'), { ssr: false });
const CovarianceMatrixExplorer = dynamic(() => import('@/components/book6/CovarianceMatrixExplorer'), { ssr: false });

export default function Chapter05() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 05: 数据距离</h1>
          <p className="text-xl text-purple-100 mb-6">
            Distance Measures - 距离不仅仅是两点之间的直线线段
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">欧氏距离</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">马氏距离</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">核函数</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">协方差矩阵</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* 引言 */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 mb-8">
            <div className="flex items-start gap-4">
              <span className="text-4xl">📏</span>
              <div>
                <h2 className="text-2xl font-bold text-purple-900 mb-4">距离，机器学习的基石</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  距离在机器学习中扮演着核心角色，用于衡量数据点之间的<strong>相似性</strong>或<strong>差异性</strong>。从KNN分类到K-Means聚类，从SVM支持向量到层次聚类树状图，距离无处不在。
                </p>
                <p className="text-slate-700 leading-relaxed">
                  本章将系统介绍<strong>欧氏距离、标准化欧氏距离、马氏距离、城市街区距离、切比雪夫距离、闵氏距离</strong>等常用距离度量，探讨<strong>距离与亲近度</strong>的转换，深入理解<strong>协方差矩阵</strong>的几何意义。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span>🎯</span>
              <span>本章学习目标</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <span className="text-purple-500 text-xl">1</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">掌握多种距离度量</div>
                  <div className="text-slate-600">理解不同距离的定义、等距线形状和应用场景</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-pink-500 text-xl">2</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">成对距离矩阵</div>
                  <div className="text-slate-600">计算和可视化样本间的距离关系</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-blue-500 text-xl">3</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">距离与亲近度转换</div>
                  <div className="text-slate-600">核函数将距离转化为相似性度量</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-orange-500 text-xl">4</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">协方差矩阵几何解释</div>
                  <div className="text-slate-600">椭圆/椭球与特征值分解的关系</div>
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

        {/* Section 5.1 - 5.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              5.1-5.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">距离度量大家族</h2>
              <p className="text-slate-500">从欧氏距离到闵氏距离</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              不同的距离度量有不同的几何形状和应用场景。<strong>欧氏距离</strong>（L₂范数）最常用，等距线为同心圆；<strong>标准化欧氏距离</strong>考虑特征标准差，等距线为正椭圆；<strong>马氏距离</strong>同时考虑标准差和相关性，等距线为旋转椭圆；<strong>城市街区距离</strong>（L₁范数）等距线为旋转正方形；<strong>切比雪夫距离</strong>（L∞范数）等距线为正方形；<strong>闵氏距离</strong>（Lₚ范数）统一了以上距离形式。
            </p>
          </div>

          <DistanceComparison />

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <span>⭕</span>
                <span>欧氏距离</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>✓ L₂范数，同心圆</div>
                <div>✓ 最常用距离</div>
                <div>✓ KNN, K-Means</div>
                <div>✗ 受量纲和尺度影响</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                <span>🟣</span>
                <span>马氏距离</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>✓ 考虑标准差+相关性</div>
                <div>✓ 旋转椭圆</div>
                <div>✓ 离群值检测</div>
                <div>✓ 多元高斯分布</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span>📐</span>
                <span>其他距离</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 曼哈顿：网格路径</div>
                <div>• 切比雪夫：棋盘距离</div>
                <div>• 闵氏：参数化Lₚ</div>
                <div>• 余弦：方向相似性</div>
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

        {/* Section 5.9 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              5.9
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">成对距离矩阵</h2>
              <p className="text-slate-500">Pairwise Distance Matrix</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              当我们有n个样本点时，任意两点之间都存在距离。这些距离构成一个<strong>n×n的成对距离矩阵</strong>。该矩阵具有对称性（d(i,j) = d(j,i)）和主对角线为0（d(i,i) = 0）的特点。成对距离矩阵是<strong>层次聚类、谱聚类、MDS降维</strong>等算法的基础。
            </p>
          </div>

          <PairwiseDistanceVisualizer />

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-blue-500 text-xl">💡</span>
            <div className="text-blue-800 text-sm">
              <strong>计算优化：</strong>
              <div className="mt-2 space-y-1 text-xs">
                <div>• 只需计算下三角矩阵，减少一半计算量</div>
                <div>• 使用向量化运算加速（NumPy/sklearn）</div>
                <div>• 大数据集可分块计算或使用近似算法</div>
                <div>• sklearn.metrics.pairwise提供多种高效实现</div>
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

        {/* Section 5.8 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              5.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">距离与亲近度</h2>
              <p className="text-slate-500">从距离到相似性的转换</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              距离越远，样本越不相似；距离越近，样本越相似。<strong>核函数（Kernel Function）</strong>完成从距离到亲近度的转换。常用核函数包括<strong>高斯核（RBF）、拉普拉斯核、线性核、多项式核、Sigmoid核</strong>等。核技巧允许我们在高维特征空间中隐式计算内积，避免显式构造高维特征向量。
            </p>
          </div>

          <AffinityKernelExplorer />

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
              <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <span>🔴</span>
                <span>高斯核 (RBF)</span>
              </h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>公式：</strong>k(x,q) = exp(-γ||x-q||²)</div>
                <div>• <strong>特点：</strong>距离越小，亲近度越高</div>
                <div>• <strong>应用：</strong>SVM、谱聚类、高斯过程</div>
                <div>• <strong>参数：</strong>γ控制衰减速度</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-300">
              <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                <span>✨</span>
                <span>核技巧的魔力</span>
              </h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>隐式映射：</strong>避免显式高维计算</div>
                <div>• <strong>计算效率：</strong>仅需计算内积</div>
                <div>• <strong>非线性决策：</strong>线性模型变非线性</div>
                <div>• <strong>通用性：</strong>可用于多种算法</div>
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

        {/* Section 5.10 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              5.10
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">协方差矩阵，为什么无处不在？</h2>
              <p className="text-slate-500">几何视角的深刻理解</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>协方差矩阵Σ</strong>浓缩了数据的二阶统计特性。从几何角度看，2×2协方差矩阵对应一个<strong>椭圆</strong>，3×3协方差矩阵对应一个<strong>椭球</strong>。通过<strong>特征值分解Σ = VΛVᵀ</strong>，我们得到椭圆/椭球的主轴方向（特征向量V）和各轴长度（特征值Λ开方）。协方差矩阵是<strong>PCA、马氏距离、多元高斯分布、GMM</strong>等众多算法的核心。
            </p>
          </div>

          <CovarianceMatrixExplorer />

          <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 mt-6">
            <h3 className="font-bold text-slate-800 mb-4">🌟 协方差矩阵的多重身份</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-orange-50 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-3">算法视角</h4>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• <strong>PCA：</strong>特征值分解Σ找主成分</li>
                  <li>• <strong>马氏距离：</strong>d = √[(x-μ)ᵀΣ⁻¹(x-μ)]</li>
                  <li>• <strong>多元高斯：</strong>PDF中的Σ决定形状</li>
                  <li>• <strong>GMM：</strong>每个高斯分量有独立的Σ</li>
                  <li>• <strong>高斯过程：</strong>核函数构造Σ</li>
                </ul>
              </div>
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-3">几何视角</h4>
                <div className="text-sm text-slate-600 space-y-2">
                  <div>• <strong>椭圆/椭球：</strong>Σ决定形状和方向</div>
                  <div>• <strong>主轴：</strong>特征向量V给出方向</div>
                  <div>• <strong>轴长：</strong>√λⱼ给出各轴长度</div>
                  <div>• <strong>仿射变换：</strong>平移→旋转→缩放</div>
                  <div>• <strong>浓缩视图：</strong>D×D矩阵总结n×D数据</div>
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

        {/* 章节总结 */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-2xl font-bold text-purple-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span>
              本章核心要点
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-purple-700 mb-3 flex items-center gap-2">
                  <span>📏</span>
                  距离度量
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>欧氏距离：</strong>L₂范数，同心圆，最常用</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>马氏距离：</strong>考虑协方差，旋转椭圆</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>Lₚ范数家族：</strong>p=1曼哈顿，p=2欧氏，p→∞切比雪夫</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>余弦距离：</strong>基于方向，与模无关</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span>🔄</span>
                  核函数与亲近度
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>RBF核：</strong>exp(-γd²)，高斯函数</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>核技巧：</strong>隐式高维映射，计算高效</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>Mercer定理：</strong>有效核↔正定核矩阵</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>应用广泛：</strong>SVM, 核PCA, 谱聚类</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">🚀 进阶学习建议</div>
              <div className="text-sm text-purple-700 space-y-1">
                <div>• <strong>深入PCA：</strong>协方差矩阵特征值分解的几何意义</div>
                <div>• <strong>支持向量机：</strong>核技巧在SVM中的应用</div>
                <div>• <strong>流形学习：</strong>MDS、Isomap、t-SNE基于距离的降维</div>
                <div>• <strong>高斯过程：</strong>核函数构造协方差矩阵，先验分布</div>
                <div>• <strong>参考书籍：</strong>《矩阵力量》第3、20章，《统计至简》第15、23章</div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
          <Link 
            href="/book6/ch04"
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <span>←</span>
            <span>上一章</span>
          </Link>
          <Link 
            href="/book6"
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
          >
            返回目录
          </Link>
          <Link 
            href="/book6/ch06"
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <span>下一章</span>
            <span>→</span>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 mt-20 py-8">
        <div className="max-w-4xl mx-auto px-6 text-center text-slate-600 text-sm">
          <p>Book 6《数据有道》 | 鸢尾花书：从加减乘除到机器学习</p>
          <p className="mt-2">
            <a href="https://github.com/Visualize-ML" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
              GitHub: Visualize-ML
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
