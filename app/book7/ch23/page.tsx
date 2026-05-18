'use client';
import Link from 'next/link';
import DendrogramBuilder from '@/components/book7/DendrogramBuilder';
import LinkageMethodComparison from '@/components/book7/LinkageMethodComparison';
import HierarchicalClusteringInteractive from '@/components/book7/HierarchicalClusteringInteractive';

export default function Chapter23() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 7
          </Link>
          <h1 className="text-5xl font-bold mb-4">第23章：层次聚类</h1>
          <p className="text-2xl text-blue-100 mb-2">自底向上聚合与自顶向下分裂</p>
          <p className="text-blue-200">基于距离或亲和度逐层构建树状图</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book7/ch22" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch22 EM算法</span>
          </Link>
          <Link href="/book7/ch24" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold">
            <span>Ch24 下一主题</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-blue-900 mb-3">章节概述</h2>
          <div className="text-blue-800 space-y-2">
            <p>
              <strong>层次聚类：</strong>一种构建树结构（树状图）的聚类算法，显示不同尺度下的嵌套分组。与K-Means或GMM不同，它不需要事先指定K。
            </p>
            <p>
              <strong>两种方法：</strong>聚合式（自底向上）：从单个点开始，合并最近的簇。分裂式（自顶向下）：从一个簇开始，递归分割。
            </p>
            <p>
              <strong>关键挑战：</strong>定义簇之间的"距离"（连接方法）：单连接、完全连接、平均连接、质心连接或Ward方法。不同的连接方法产生不同的层次结构。
            </p>
          </div>
        </div>

        <section id="intro" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            23.1 层次聚类介绍
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-cyan-800 mb-3">🌳 构建层次结构</h3>
            <p className="text-slate-700 mb-4">
              层次聚类创建树状结构，同时显示所有尺度上的关系。
              树状图可视化揭示细粒度结构（许多小簇）和粗粒度结构（少数大簇）。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <strong className="text-blue-700">聚合式（自底向上）：</strong>
                <ul className="text-sm text-slate-700 mt-2 space-y-1">
                  <li>• 开始：每个点都是自己的簇</li>
                  <li>• 迭代：合并两个最近的簇</li>
                  <li>• 结束：所有点在一个簇中</li>
                  <li>• 结果：从叶到根的树状图</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-cyan-700">分裂式（自顶向下）：</strong>
                <ul className="text-sm text-slate-700 mt-2 space-y-1">
                  <li>• 开始：所有点在一个簇中</li>
                  <li>• 迭代：将簇分成两个</li>
                  <li>• 结束：每个点都是自己的簇</li>
                  <li>• 结果：从根到叶的树状图</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">优点与缺点</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="font-semibold text-green-900 mb-3">✓ 优点</div>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>无需指定K：</strong>可在任何层级探索层次结构</li>
                  <li>• <strong>确定性：</strong>每次运行结果相同（无随机初始化）</li>
                  <li>• <strong>视觉解释：</strong>树状图清晰显示结构</li>
                  <li>• <strong>灵活性：</strong>多种距离/连接方法</li>
                  <li>• <strong>嵌套簇：</strong>揭示层次关系</li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-red-900 mb-3">✗ 缺点</div>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>计算成本：</strong>聚合式为O(n²log n)</li>
                  <li>• <strong>不可扩展：</strong>大数据集（&gt;10k点）处理困难</li>
                  <li>• <strong>贪婪合并：</strong>无法撤销早期错误决策</li>
                  <li>• <strong>连接敏感性：</strong>不同方法结果差异显著</li>
                  <li>• <strong>距离假设：</strong>需要有意义的距离度量</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="dendrogram" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            23.2 树状图构建：逐步演示
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">📊 树状图如何构建</h3>
            <p className="text-slate-700 mb-4">
              树状图逐层构建，从单个数据点开始。
              在每一层，我们合并距离最小的两个簇。
              树状图中的垂直位置表示合并距离。
            </p>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-blue-900 mb-2">5层构建过程：</div>
              <div className="text-sm text-slate-700 space-y-1">
                <div><strong>第0层：</strong>12个单独的点（距离=0）</div>
                <div><strong>第1层：</strong>合并d=1的点对→9个簇</div>
                <div><strong>第2层：</strong>合并d=√2的点对→6个簇</div>
                <div><strong>第3层：</strong>合并d=2的簇→5个簇</div>
                <div><strong>第4层：</strong>合并d=√5的簇→3个簇</div>
                <div><strong>第5层：</strong>合并d≈3.61的簇→2个簇</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <DendrogramBuilder />
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">读取树状图</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-blue-50 p-4 rounded">
                <strong className="text-blue-900">横轴：</strong>
                <div className="text-slate-700 mt-2">
                  数据点标签或索引。顺序由层次结构决定，将相似点分组在一起。
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded">
                <strong className="text-green-900">纵轴：</strong>
                <div className="text-slate-700 mt-2">
                  簇合并时的连接距离。越高意味着越不相似的簇在合并。
                </div>
              </div>
              <div className="bg-purple-50 p-4 rounded">
                <strong className="text-purple-900">切割树：</strong>
                <div className="text-slate-700 mt-2">
                  在高度h处的水平切割创建簇。切割线下连接的点属于同一簇。
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="linkage-methods" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            23.3 连接方法：簇距离定义
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-indigo-800 mb-3">📏 核心挑战</h3>
            <p className="text-slate-700 mb-4">
              虽然计算两个单独点之间的距离很简单，
              但我们如何测量包含多个点的两个<em>簇</em>之间的距离？
              不同的连接方法给出不同的答案，导致不同的层次结构。
            </p>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-indigo-900 mb-2">5种常见连接方法：</div>
              <div className="grid md:grid-cols-5 gap-3 text-xs text-slate-700">
                <div><strong>单连接：</strong>最小成对距离（最近邻）</div>
                <div><strong>完全连接：</strong>最大成对距离（最远邻）</div>
                <div><strong>平均连接：</strong>所有成对距离的均值</div>
                <div><strong>质心连接：</strong>簇质心之间的距离</div>
                <div><strong>Ward方法：</strong>簇内方差增量（SSE）</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <LinkageMethodComparison />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">单连接 vs 完全连接</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <div>
                  <strong className="text-blue-700">单连接（最近邻）：</strong>
                  <div className="mt-1">可以检测非椭圆形、细长的簇（"链式效应"）。对噪声和异常值敏感。倾向于创建具有长链的不平衡树状图。</div>
                </div>
                <div>
                  <strong className="text-green-700">完全连接（最远邻）：</strong>
                  <div className="mt-1">偏好紧凑、球形的簇。对异常值的敏感性低于单连接。可能过早分裂大簇。</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">Ward方法（默认）</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  <strong className="text-purple-700">Ward连接</strong>是sklearn中的默认方法，通常产生最佳结果。
                  它将合并两个簇的"成本"衡量为总簇内方差（SSE）的增加。
                </p>
                <div className="bg-purple-50 p-3 rounded mt-2">
                  <div className="font-mono text-xs">
                    d(Cⱼ, Cₖ) = SSE(Cⱼ∪Cₖ) - [SSE(Cⱼ) + SSE(Cₖ)]
                  </div>
                </div>
                <p>
                  Ward方法在每次合并时最小化总簇内方差的增加，
                  类似于K-Means的目标。它倾向于创建平衡、紧凑的簇。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="interactive" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            23.4 交互式探索
          </h2>

          <div className="mb-8">
            <HierarchicalClusteringInteractive />
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
              <div className="font-semibold text-blue-900 mb-2">🎯 选择切割高度</div>
              <div className="text-blue-800">
                切割高度决定簇的数量。较低的切割创建更多簇（细粒度），
                较高的切割创建较少簇（粗粒度结构）。使用领域知识或肘部法则来选择。
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
              <div className="font-semibold text-green-900 mb-2">📊 矩阵重排</div>
              <div className="text-green-800">
                树状图重新排列数据点，将相似的点放在一起。
                重排后的距离矩阵揭示块结构：同簇点对形成深蓝色区域。
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
              <div className="font-semibold text-purple-900 mb-2">🔧 方法选择</div>
              <div className="text-purple-800">
                不同的连接方法产生不同的层次结构。Ward对一般用途很稳健。
                单连接适用于细长簇。完全连接适用于紧凑簇。尝试多种方法！
              </div>
            </div>
          </div>
        </section>

        <section id="applications" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            实际应用
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <p className="text-slate-700 mb-4">
              层次聚类因其揭示多尺度结构的能力而在各个领域广泛应用：
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                <div className="font-semibold text-blue-900 mb-2">🧬 基因组学与系统发育学</div>
                <div className="text-xs text-slate-700">
                  基因表达聚类、系统发育树构建、蛋白质家族分类。揭示进化关系。
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                <div className="font-semibold text-green-900 mb-2">🛒 市场细分</div>
                <div className="text-xs text-slate-700">
                  多粒度客户细分。同时识别广泛群体和利基子细分。
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <div className="font-semibold text-purple-900 mb-2">📄 文档聚类</div>
                <div className="text-xs text-slate-700">
                  将文档组织为主题和子主题。创建层次主题分类法。用于搜索引擎。
                </div>
              </div>
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg">
                <div className="font-semibold text-amber-900 mb-2">🖼️ 图像分割</div>
                <div className="text-xs text-slate-700">
                  从细像素到粗区域的层次分割。用于计算机视觉流程。
                </div>
              </div>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg">
                <div className="font-semibold text-rose-900 mb-2">🗺️ 地理聚类</div>
                <div className="text-xs text-slate-700">
                  在不同尺度上聚类位置：社区→地区→城市→区域。
                </div>
              </div>
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg">
                <div className="font-semibold text-indigo-900 mb-2">📊 推荐系统</div>
                <div className="text-xs text-slate-700">
                  协同过滤的用户/物品聚类。层次用户偏好和物品类别。
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="summary" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-blue-800 mb-3">🌳 核心算法</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>• <strong>聚合式：</strong>从n个簇开始，合并直到1个簇</div>
                  <div>• <strong>树状图：</strong>显示层次结构的树形可视化</div>
                  <div>• <strong>切割高度：</strong>决定簇的数量</div>
                  <div>• <strong>无需K：</strong>同时探索所有尺度</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-blue-800 mb-3">📏 连接方法</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>• <strong>单连接：</strong>min(dist) - 检测链</div>
                  <div>• <strong>完全连接：</strong>max(dist) - 紧凑簇</div>
                  <div>• <strong>平均连接：</strong>mean(dist) - 平衡</div>
                  <div>• <strong>Ward：</strong>最小化SSE - 默认选择</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h4 className="text-lg font-semibold text-blue-800 mb-3">🔗 与其他方法的比较</h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-700">
                <div>
                  <strong className="text-blue-700">vs K-Means：</strong>
                  <div className="mt-1">无需K。确定性。层次结构。但更慢且可扩展性较差。</div>
                </div>
                <div>
                  <strong className="text-green-700">vs GMM：</strong>
                  <div className="mt-1">对簇形状无假设。算法更简单。但无概率解释。</div>
                </div>
                <div>
                  <strong className="text-purple-700">vs DBSCAN：</strong>
                  <div className="mt-1">适用于任何距离。层次视图。但需要距离矩阵（O(n²)空间）。</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🌳</div>
                <div className="font-semibold text-blue-900">层次结构</div>
                <div className="text-xs text-blue-700">揭示所有尺度的关系</div>
              </div>
              <div className="bg-green-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">📏</div>
                <div className="font-semibold text-green-900">连接方法</div>
                <div className="text-xs text-green-700">5种衡量簇距离的方法</div>
              </div>
              <div className="bg-purple-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🎯</div>
                <div className="font-semibold text-purple-900">无需K</div>
                <div className="text-xs text-purple-700">在任何层级探索层次结构</div>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link href="/book7/ch22" className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all">
            ← Ch22 EM算法
          </Link>
          <Link href="/book7/ch24" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all">
            Ch24 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
