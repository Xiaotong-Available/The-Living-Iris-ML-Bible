import Link from 'next/link';
import SpectralClusteringVisualizer from '@/components/book7/SpectralClusteringVisualizer';
import SimilarityGraphBuilder from '@/components/book7/SimilarityGraphBuilder';
import LaplacianExplorer from '@/components/book7/LaplacianExplorer';

export default function Chapter25() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 7
          </Link>
          <h1 className="text-5xl font-bold mb-4">第25章：谱聚类</h1>
          <p className="text-2xl text-indigo-100 mb-2">基于图论和谱理论的聚类方法</p>
          <p className="text-indigo-200">利用拉普拉斯矩阵的特征向量发现数据结构</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book7/ch24" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch24 DBSCAN</span>
          </Link>
          <Link href="/book7/ch26" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <span>Ch26 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-indigo-900 mb-3">章节概述</h2>
          <div className="text-indigo-800 space-y-2">
            <p>
              <strong>谱聚类（Spectral Clustering）：</strong>
              一种基于图论的聚类算法，将数据点视为图的节点，通过分析图的拉普拉斯矩阵的特征向量来发现簇结构。
            </p>
            <p>
              <strong>核心思想：</strong>
              将聚类问题转化为图分割问题。构建相似度图，计算拉普拉斯矩阵，提取前k个特征向量，在低维特征空间中应用K-Means。
            </p>
            <p>
              <strong>独特优势：</strong>
              可以发现非凸形状的簇，对数据分布的假设很少，通过图的连通性捕捉全局结构，适合高维数据。
            </p>
          </div>
        </div>

        <section id="intro" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            25.1 谱聚类算法原理
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-indigo-800 mb-3">🔍 从数据到图</h3>
            <p className="text-slate-700 mb-4">
              谱聚类将数据点视为图的节点，点之间的相似度作为边的权重。算法的核心是分析这个图的谱（特征值和特征向量）。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4">
                <strong className="text-indigo-700">1. 相似度图</strong>
                <div className="mt-2 text-sm text-slate-700">
                  构建图G=(V,E)，V是数据点，E是边。相似度函数常用高斯核：s(i,j)=exp(-||xi-xj||²/2σ²)
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-purple-700">2. 拉普拉斯矩阵</strong>
                <div className="mt-2 text-sm text-slate-700">
                  L = D - W，其中D是度矩阵（对角线为节点度数），W是权重矩阵（相似度）
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-pink-700">3. 特征分解</strong>
                <div className="mt-2 text-sm text-slate-700">
                  计算L的前k个最小特征值对应的特征向量，形成新的特征空间
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">算法步骤详解</h4>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <strong>构建相似度图：</strong>
                  <div className="mt-1">
                    对每对数据点计算相似度，构建权重矩阵W。常用方法：
                    <strong className="text-indigo-700">ε-邻域图</strong>（距离&lt;ε连边）、
                    <strong className="text-indigo-700">k-NN图</strong>（连接k个最近邻）、
                    <strong className="text-indigo-700">全连接图</strong>（高斯核权重）。
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <strong>计算拉普拉斯矩阵：</strong>
                  <div className="mt-1">
                    三种常用形式：
                    <strong className="text-purple-700">非归一化</strong> L = D - W、
                    <strong className="text-purple-700">对称归一化</strong> L<sub>sym</sub> = D<sup>-1/2</sup>LD<sup>-1/2</sup>、
                    <strong className="text-purple-700">随机游走</strong> L<sub>rw</sub> = D<sup>-1</sup>L。
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <strong>特征分解：</strong>
                  <div className="mt-1">
                    计算拉普拉斯矩阵的前k个最小特征值λ₁≤λ₂≤...≤λₖ及其对应的特征向量v₁,v₂,...,vₖ。
                    特征向量编码了图的连通性信息。
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
                <div>
                  <strong>构建特征矩阵：</strong>
                  <div className="mt-1">
                    将k个特征向量作为列，形成n×k矩阵U。第i行对应第i个数据点在新特征空间的坐标。
                    对称归一化时需要对U的行进行归一化。
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">5</div>
                <div>
                  <strong>K-Means聚类：</strong>
                  <div className="mt-1">
                    将U的每一行视为新的数据点，在这个k维空间中应用K-Means聚类。
                    原数据点的簇标签由其对应行的K-Means结果确定。
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h5 className="text-sm font-semibold text-blue-900 mb-2">📊 图的构建方式</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• <strong>ε-邻域：</strong>距离&lt;ε的点连边，二值权重</div>
                <div>• <strong>k-NN：</strong>连接k个最近邻，可能非对称</div>
                <div>• <strong>全连接：</strong>所有点对连边，高斯核权重</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
              <h5 className="text-sm font-semibold text-purple-900 mb-2">🔢 拉普拉斯矩阵性质</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 半正定矩阵（特征值≥0）</div>
                <div>• 最小特征值为0</div>
                <div>• 0特征值的数量=连通分量数</div>
                <div>• 特征向量编码簇结构</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
              <h5 className="text-sm font-semibold text-green-900 mb-2">✨ 为什么有效？</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 低维嵌入保留连通性</div>
                <div>• 簇在特征空间更分离</div>
                <div>• 全局结构信息</div>
                <div>• 降维+聚类的组合</div>
              </div>
            </div>
          </div>
        </section>

        <section id="visualization" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            25.2 谱聚类可视化演示
          </h2>

          <div className="mb-8">
            <SpectralClusteringVisualizer />
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-lg border-l-4 border-indigo-500">
              <div className="font-semibold text-indigo-900 mb-2">🎯 观察相似度图</div>
              <div className="text-indigo-800">
                相似度高的点之间有粗边连接。图的结构反映了数据的邻近关系和潜在簇结构。
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
              <div className="font-semibold text-purple-900 mb-2">📐 特征空间变换</div>
              <div className="text-purple-800">
                原始空间中复杂的簇在特征向量空间中变得线性可分，K-Means容易识别。
              </div>
            </div>
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-lg border-l-4 border-pink-500">
              <div className="font-semibold text-pink-900 mb-2">🎨 非凸簇识别</div>
              <div className="text-pink-800">
                谱聚类可以完美识别月牙形、环形等非凸簇，这是K-Means无法做到的。
              </div>
            </div>
          </div>
        </section>

        <section id="graph" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            25.3 相似度图构建探索
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-purple-800 mb-3">🕸️ 图构建方法对比</h3>
            <p className="text-slate-700 mb-4">
              相似度图的构建方式对聚类结果有重要影响。不同的方法适用于不同的数据特性：
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4">
                <strong className="text-blue-700">ε-邻域图</strong>
                <div className="mt-1 text-sm text-slate-700">
                  <strong>优点：</strong>简单、几何直观
                </div>
                <div className="text-sm text-slate-700">
                  <strong>缺点：</strong>对ε敏感，可能产生孤立点或过度连接
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-purple-700">k-NN图</strong>
                <div className="mt-1 text-sm text-slate-700">
                  <strong>优点：</strong>自适应密度，每个点至少有k个邻居
                </div>
                <div className="text-sm text-slate-700">
                  <strong>缺点：</strong>可能非对称，需要对称化处理
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-pink-700">全连接图</strong>
                <div className="mt-1 text-sm text-slate-700">
                  <strong>优点：</strong>包含所有信息，高斯核平滑权重
                </div>
                <div className="text-sm text-slate-700">
                  <strong>缺点：</strong>计算代价高，对σ敏感
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <SimilarityGraphBuilder />
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">相似度函数选择</h4>
            <div className="space-y-4 text-sm text-slate-700">
              <div>
                <strong className="text-indigo-700">高斯核（RBF核）：</strong>
                <div className="mt-1 font-mono text-xs bg-slate-50 p-2 rounded">
                  s(xi, xj) = exp(-||xi - xj||² / 2σ²)
                </div>
                <div className="mt-1">
                  最常用的相似度函数。σ控制衰减速度：σ大时远距离点仍有显著权重，σ小时只有近邻有权重。
                </div>
              </div>
              <div>
                <strong className="text-purple-700">多项式核：</strong>
                <div className="mt-1 font-mono text-xs bg-slate-50 p-2 rounded">
                  s(xi, xj) = (xi · xj + c)^d
                </div>
                <div className="mt-1">
                  适合数据在高维空间有多项式关系的情况。参数d控制多项式次数。
                </div>
              </div>
              <div>
                <strong className="text-pink-700">余弦相似度：</strong>
                <div className="mt-1 font-mono text-xs bg-slate-50 p-2 rounded">
                  s(xi, xj) = (xi · xj) / (||xi|| ||xj||)
                </div>
                <div className="mt-1">
                  适合文本数据或方向比距离更重要的场景。只考虑向量夹角，忽略长度。
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="laplacian" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            25.4 拉普拉斯矩阵深入探索
          </h2>

          <div className="mb-8">
            <LaplacianExplorer />
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">三种拉普拉斯矩阵</h4>
            <div className="space-y-4 text-sm text-slate-700">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                <strong className="text-blue-900">非归一化拉普拉斯矩阵 L</strong>
                <div className="mt-2 font-mono text-xs bg-white p-2 rounded border border-blue-200">
                  L = D - W
                </div>
                <div className="mt-2">
                  <strong>性质：</strong>L·1 = 0（常向量是特征值0的特征向量）；
                  对所有向量f，有f<sup>T</sup>Lf = ½Σ wij(fi-fj)²（切割成本）
                </div>
                <div className="mt-1">
                  <strong>优点：</strong>定义简单，切割解释清晰
                </div>
                <div>
                  <strong>缺点：</strong>偏向大簇（度大的节点）
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <strong className="text-purple-900">对称归一化拉普拉斯矩阵 L<sub>sym</sub></strong>
                <div className="mt-2 font-mono text-xs bg-white p-2 rounded border border-purple-200">
                  L<sub>sym</sub> = D<sup>-1/2</sup>LD<sup>-1/2</sup> = I - D<sup>-1/2</sup>WD<sup>-1/2</sup>
                </div>
                <div className="mt-2">
                  <strong>性质：</strong>对称矩阵，特征向量正交；
                  归一化切割（Normalized Cut）的松弛解
                </div>
                <div className="mt-1">
                  <strong>优点：</strong>平衡簇大小，理论性质好
                </div>
                <div>
                  <strong>应用：</strong>最常用于谱聚类
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                <strong className="text-green-900">随机游走拉普拉斯矩阵 L<sub>rw</sub></strong>
                <div className="mt-2 font-mono text-xs bg-white p-2 rounded border border-green-200">
                  L<sub>rw</sub> = D<sup>-1</sup>L = I - D<sup>-1</sup>W
                </div>
                <div className="mt-2">
                  <strong>性质：</strong>P = D<sup>-1</sup>W是随机游走转移矩阵；
                  L<sub>rw</sub>和L<sub>sym</sub>有相同的特征值
                </div>
                <div className="mt-1">
                  <strong>解释：</strong>与图上随机游走相关
                </div>
                <div>
                  <strong>应用：</strong>马尔可夫链、PageRank等
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-lg border-l-4 border-indigo-500">
              <h5 className="text-sm font-semibold text-indigo-900 mb-3">🎯 特征值的意义</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>
                  <strong>λ₁ = 0：</strong>最小特征值总是0，对应常向量
                </div>
                <div>
                  <strong>特征间隙：</strong>λₖ和λₖ₊₁之间的大间隙暗示k个簇
                </div>
                <div>
                  <strong>Fiedler向量：</strong>第二小特征值的特征向量，最优二分割
                </div>
                <div>
                  <strong>连通性：</strong>0特征值的重数=图的连通分量数
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
              <h5 className="text-sm font-semibold text-purple-900 mb-3">📊 特征向量的作用</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>
                  <strong>降维嵌入：</strong>将n维数据映射到k维特征空间
                </div>
                <div>
                  <strong>簇指示：</strong>同簇的点在特征空间中接近
                </div>
                <div>
                  <strong>平滑性：</strong>相连节点的特征向量值相似
                </div>
                <div>
                  <strong>分割指示：</strong>特征向量的符号或聚类给出图分割
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="comparison" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            25.5 谱聚类的优势与局限
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-l-4 border-green-500">
              <h5 className="text-lg font-semibold text-green-900 mb-3">✅ 优势</h5>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• <strong>非凸簇：</strong>可以发现任意形状的簇，不假设凸性</li>
                <li>• <strong>全局视角：</strong>利用整个图的连通性，而非局部距离</li>
                <li>• <strong>理论支撑：</strong>基于图切割和谱图理论，有坚实的数学基础</li>
                <li>• <strong>灵活性：</strong>可使用不同的相似度度量和核函数</li>
                <li>• <strong>高维适用：</strong>通过核技巧处理高维或非向量数据</li>
                <li>• <strong>簇数量选择：</strong>特征间隙启发式方法可帮助确定k</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg border-l-4 border-red-500">
              <h5 className="text-lg font-semibold text-red-900 mb-3">⚠️ 局限</h5>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• <strong>计算复杂度：</strong>特征分解O(n³)，大规模数据困难</li>
                <li>• <strong>参数敏感：</strong>相似度函数的参数（σ、k、ε）需要调优</li>
                <li>• <strong>簇大小：</strong>倾向于产生大小相近的簇</li>
                <li>• <strong>不确定性：</strong>K-Means步骤引入随机性</li>
                <li>• <strong>内存需求：</strong>需要存储n×n的相似度矩阵</li>
                <li>• <strong>可解释性：</strong>特征向量空间的含义不如原始空间直观</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">与其他聚类算法的对比</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-3 text-left">特性</th>
                    <th className="p-3 text-left">K-Means</th>
                    <th className="p-3 text-left">DBSCAN</th>
                    <th className="p-3 text-left">层次聚类</th>
                    <th className="p-3 text-left">谱聚类</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-semibold">非凸簇</td>
                    <td className="p-3 text-red-700">❌</td>
                    <td className="p-3 text-green-700">✅</td>
                    <td className="p-3 text-orange-700">部分</td>
                    <td className="p-3 text-green-700 font-semibold">✅</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">理论基础</td>
                    <td className="p-3">距离最小化</td>
                    <td className="p-3">密度连通</td>
                    <td className="p-3">层次结构</td>
                    <td className="p-3 text-green-700 font-semibold">图切割理论</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">可扩展性</td>
                    <td className="p-3 text-green-700">O(nkt)</td>
                    <td className="p-3 text-orange-700">O(n log n)*</td>
                    <td className="p-3 text-red-700">O(n²)</td>
                    <td className="p-3 text-red-700">O(n³)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">需要指定k</td>
                    <td className="p-3 text-red-700">是</td>
                    <td className="p-3 text-green-700">否</td>
                    <td className="p-3 text-green-700">否*</td>
                    <td className="p-3 text-red-700">是</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">噪声处理</td>
                    <td className="p-3 text-red-700">弱</td>
                    <td className="p-3 text-green-700">强</td>
                    <td className="p-3 text-orange-700">一般</td>
                    <td className="p-3 text-orange-700">一般</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">全局结构</td>
                    <td className="p-3 text-red-700">否</td>
                    <td className="p-3 text-red-700">否</td>
                    <td className="p-3 text-green-700">是</td>
                    <td className="p-3 text-green-700 font-semibold">是</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">适用场景</td>
                    <td className="p-3">球形簇</td>
                    <td className="p-3">密度簇</td>
                    <td className="p-3">层次结构</td>
                    <td className="p-3 text-green-700 font-semibold">复杂几何</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-xs text-slate-600">
              * 使用索引结构或近似方法
            </div>
          </div>
        </section>

        <section id="applications" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            实际应用
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <p className="text-slate-700 mb-4">
              谱聚类在需要捕捉复杂结构和全局关系的领域表现出色：
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                <div className="font-semibold text-blue-900 mb-2">🖼️ 图像分割</div>
                <div className="text-xs text-slate-700">
                  将像素视为图节点，基于颜色和空间相似度构图。分割出语义连贯的区域，如物体边界。
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                <div className="font-semibold text-green-900 mb-2">🕸️ 社交网络分析</div>
                <div className="text-xs text-slate-700">
                  发现社交网络中的社区结构。利用用户间的连接关系识别紧密连接的群体。
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <div className="font-semibold text-purple-900 mb-2">🧬 生物信息学</div>
                <div className="text-xs text-slate-700">
                  基因表达数据聚类、蛋白质相互作用网络分析。发现功能相关的基因模块。
                </div>
              </div>
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg">
                <div className="font-semibold text-amber-900 mb-2">📄 文本聚类</div>
                <div className="text-xs text-slate-700">
                  使用余弦相似度或语义核构建文档图。发现主题相关的文档群组。
                </div>
              </div>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg">
                <div className="font-semibold text-rose-900 mb-2">🎵 音频分割</div>
                <div className="text-xs text-slate-700">
                  音乐结构分析、语音片段聚类。识别重复的音乐片段或语音模式。
                </div>
              </div>
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg">
                <div className="font-semibold text-indigo-900 mb-2">🗺️ 地理空间分析</div>
                <div className="text-xs text-slate-700">
                  基于空间邻接和属性相似度的区域划分。识别功能相似的地理区域。
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="summary" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-indigo-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-indigo-800 mb-3">🎯 核心思想</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>• <strong>图论视角：</strong>数据点→图节点，相似度→边权重</div>
                  <div>• <strong>谱分解：</strong>拉普拉斯矩阵的特征向量编码簇结构</div>
                  <div>• <strong>降维+聚类：</strong>特征空间中线性可分</div>
                  <div>• <strong>图切割：</strong>最小化切割成本，最大化簇内连接</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-indigo-800 mb-3">🔧 算法要素</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>• <strong>相似度图：</strong>ε-邻域、k-NN、全连接</div>
                  <div>• <strong>拉普拉斯：</strong>非归一化、对称归一化、随机游走</div>
                  <div>• <strong>特征分解：</strong>前k个最小特征值的特征向量</div>
                  <div>• <strong>K-Means：</strong>在特征向量空间聚类</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h4 className="text-lg font-semibold text-indigo-800 mb-3">🎓 理论洞察</h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-700">
                <div>
                  <strong className="text-indigo-700">Fiedler向量：</strong>
                  <div className="mt-1">第二小特征值（λ₂）的特征向量给出最优二分割，其符号指示分割。</div>
                </div>
                <div>
                  <strong className="text-purple-700">特征间隙：</strong>
                  <div className="mt-1">λₖ和λₖ₊₁之间的大间隙暗示数据有k个自然簇。</div>
                </div>
                <div>
                  <strong className="text-pink-700">归一化切割：</strong>
                  <div className="mt-1">对称归一化拉普拉斯的特征向量给出Normalized Cut的松弛解。</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-indigo-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🕸️</div>
                <div className="font-semibold text-indigo-900">图论基础</div>
                <div className="text-xs text-indigo-700">将聚类转化为图分割</div>
              </div>
              <div className="bg-purple-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">📐</div>
                <div className="font-semibold text-purple-900">谱理论</div>
                <div className="text-xs text-purple-700">特征向量揭示结构</div>
              </div>
              <div className="bg-pink-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🎨</div>
                <div className="font-semibold text-pink-900">非凸簇</div>
                <div className="text-xs text-pink-700">任意形状的簇识别</div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-indigo-100 rounded-lg">
              <p className="text-sm text-indigo-900">
                <strong>💡 关键洞察：</strong>
                谱聚类的威力在于<strong>将复杂的聚类问题转化为简单的特征分解问题</strong>。
                通过拉普拉斯矩阵，它捕捉了图的全局连通性，使得在原始空间中难以分离的簇
                在特征向量空间中变得线性可分。这种<strong>从几何到代数的转化</strong>
                是谱聚类能够处理非凸簇的根本原因。
              </p>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link href="/book7/ch24" className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all">
            ← Ch24 DBSCAN
          </Link>
          <Link href="/book7/ch26" className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all">
            Ch26 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
