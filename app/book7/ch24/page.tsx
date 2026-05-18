import Link from 'next/link';
import DBSCANVisualizer from '@/components/book7/DBSCANVisualizer';
import DBSCANParameterExplorer from '@/components/book7/DBSCANParameterExplorer';
import ClusterShapeComparison from '@/components/book7/ClusterShapeComparison';

export default function Chapter24() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 7
          </Link>
          <h1 className="text-5xl font-bold mb-4">第24章：DBSCAN密度聚类</h1>
          <p className="text-2xl text-purple-100 mb-2">基于密度的空间聚类算法</p>
          <p className="text-purple-200">发现任意形状的簇并自动识别噪声点</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book7/ch23" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch23 层次聚类</span>
          </Link>
          <Link href="/book7/ch25" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <span>Ch25 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-purple-900 mb-3">章节概述</h2>
          <div className="text-purple-800 space-y-2">
            <p>
              <strong>DBSCAN（Density-Based Spatial Clustering of Applications with Noise）：</strong>
              一种基于密度的聚类算法，通过识别高密度区域来发现簇，同时自动标记低密度区域的点为噪声。
            </p>
            <p>
              <strong>核心思想：</strong>
              簇是密度相连的点的最大集合。通过两个参数（eps邻域半径和minPts最小点数）定义密度。
            </p>
            <p>
              <strong>独特优势：</strong>
              可以发现任意形状的簇（非凸形状），自动确定簇的数量，鲁棒地处理噪声和异常值。
            </p>
          </div>
        </div>

        <section id="intro" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            24.1 DBSCAN算法原理
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-purple-800 mb-3">🔍 密度的定义</h3>
            <p className="text-slate-700 mb-4">
              DBSCAN通过两个关键参数定义密度：
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <strong className="text-purple-700">eps（ε）：邻域半径</strong>
                <div className="mt-2 text-sm text-slate-700">
                  定义点周围的邻域范围。在ε距离内的点被认为是"邻居"。较小的eps产生更多小簇和噪声点。
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-pink-700">minPts：最小点数</strong>
                <div className="mt-2 text-sm text-slate-700">
                  形成密集区域所需的最小邻居数量。较大的minPts要求更高的密度才能形成簇。
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">三种点类型</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
                <strong className="text-green-900">核心点（Core Point）</strong>
                <div className="text-slate-700 mt-2">
                  在eps邻域内至少有minPts个点（包括自己）。核心点是簇的中心。
                </div>
                <div className="mt-2 text-xs text-green-700 font-mono">
                  |N(p)| ≥ minPts
                </div>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
                <strong className="text-blue-900">边界点（Border Point）</strong>
                <div className="text-slate-700 mt-2">
                  不是核心点，但在某个核心点的eps邻域内。边界点属于簇的边缘。
                </div>
                <div className="mt-2 text-xs text-blue-700 font-mono">
                  |N(p)| &lt; minPts, ∃ core q: d(p,q) ≤ ε
                </div>
              </div>
              <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg border-l-4 border-red-500">
                <strong className="text-red-900">噪声点（Noise Point）</strong>
                <div className="text-slate-700 mt-2">
                  既不是核心点也不是边界点。这些点被标记为异常值或噪声。
                </div>
                <div className="mt-2 text-xs text-red-700 font-mono">
                  |N(p)| &lt; minPts, ∀ core q: d(p,q) &gt; ε
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">算法步骤</h4>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <strong>随机选择未访问的点：</strong>
                  <div className="mt-1">从数据集中选择一个尚未处理的点p。</div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <strong>查找邻域：</strong>
                  <div className="mt-1">找出p的eps邻域内的所有点N(p)。</div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <strong>判断点类型：</strong>
                  <div className="mt-1">如果|N(p)| &lt; minPts，标记p为噪声（可能后续被重新分类为边界点）。</div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
                <div>
                  <strong>扩展簇：</strong>
                  <div className="mt-1">如果p是核心点，创建新簇，将N(p)中的所有点加入簇，并递归检查这些点是否也是核心点。</div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">5</div>
                <div>
                  <strong>重复：</strong>
                  <div className="mt-1">重复步骤1-4，直到所有点都被访问。</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="visualization" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            24.2 DBSCAN可视化演示
          </h2>

          <div className="mb-8">
            <DBSCANVisualizer />
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
              <div className="font-semibold text-green-900 mb-2">🎯 观察核心点</div>
              <div className="text-green-800">
                绿色的核心点周围有足够多的邻居（≥minPts）。它们形成簇的骨架结构。
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
              <div className="font-semibold text-blue-900 mb-2">📍 识别边界点</div>
              <div className="text-blue-800">
                蓝色的边界点邻居较少，但被核心点覆盖。它们定义簇的边界。
              </div>
            </div>
            <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg border-l-4 border-red-500">
              <div className="font-semibold text-red-900 mb-2">⚠️ 标记噪声点</div>
              <div className="text-red-800">
                红色的噪声点孤立或密度太低。DBSCAN自动排除这些异常值。
              </div>
            </div>
          </div>
        </section>

        <section id="parameters" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            24.3 参数影响探索
          </h2>

          <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-pink-800 mb-3">🎛️ 参数调优的挑战</h3>
            <p className="text-slate-700 mb-4">
              DBSCAN的性能高度依赖于eps和minPts的选择。不同的参数组合会产生截然不同的聚类结果。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <strong className="text-purple-700">eps太小：</strong>
                <div className="mt-1 text-sm text-slate-700">
                  大部分点被标记为噪声，产生很多小簇或无法形成簇。
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-purple-700">eps太大：</strong>
                <div className="mt-1 text-sm text-slate-700">
                  不同的簇可能被合并成一个大簇，失去细粒度结构。
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-pink-700">minPts太小：</strong>
                <div className="mt-1 text-sm text-slate-700">
                  噪声点可能被误认为是簇的一部分，降低抗噪能力。
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-pink-700">minPts太大：</strong>
                <div className="mt-1 text-sm text-slate-700">
                  小簇可能被完全忽略，只有大的密集簇被识别。
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <DBSCANParameterExplorer />
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">参数选择启发式方法</h4>
            <div className="space-y-4 text-sm text-slate-700">
              <div>
                <strong className="text-purple-700">K-距离图方法：</strong>
                <div className="mt-1">
                  对每个点，计算到第k个最近邻的距离（k=minPts），将所有点的k-距离按降序排列并绘图。
                  曲线中的"肘部"对应的y值可作为eps的合理值。
                </div>
              </div>
              <div>
                <strong className="text-pink-700">minPts经验规则：</strong>
                <div className="mt-1">
                  通常设置minPts = 2×dim（数据维度的两倍）。对于2D数据，常用minPts=4；
                  对于低维数据，minPts最小建议值为3。更大的数据集可能需要更大的minPts。
                </div>
              </div>
              <div>
                <strong className="text-purple-700">领域知识：</strong>
                <div className="mt-1">
                  结合对数据和应用场景的理解。例如，在地理空间分析中，eps可以基于实际的物理距离（如500米）来设定。
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="comparison" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            24.4 与其他聚类算法的对比
          </h2>

          <div className="mb-8">
            <ClusterShapeComparison />
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">算法对比总结</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-3 text-left">特性</th>
                    <th className="p-3 text-left">K-Means</th>
                    <th className="p-3 text-left">GMM</th>
                    <th className="p-3 text-left">层次聚类</th>
                    <th className="p-3 text-left">DBSCAN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-semibold">簇形状</td>
                    <td className="p-3">凸形/球形</td>
                    <td className="p-3">椭圆形</td>
                    <td className="p-3">任意形状*</td>
                    <td className="p-3 text-green-700 font-semibold">任意形状</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">需要指定K</td>
                    <td className="p-3 text-red-700">是</td>
                    <td className="p-3 text-red-700">是</td>
                    <td className="p-3 text-green-700">否</td>
                    <td className="p-3 text-green-700">否</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">噪声处理</td>
                    <td className="p-3 text-red-700">弱</td>
                    <td className="p-3 text-orange-700">一般</td>
                    <td className="p-3 text-orange-700">一般</td>
                    <td className="p-3 text-green-700 font-semibold">强</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">计算复杂度</td>
                    <td className="p-3 text-green-700">O(nkt)</td>
                    <td className="p-3 text-orange-700">O(nkt)</td>
                    <td className="p-3 text-red-700">O(n²log n)</td>
                    <td className="p-3 text-orange-700">O(n log n)*</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">密度变化</td>
                    <td className="p-3 text-red-700">不适应</td>
                    <td className="p-3 text-red-700">不适应</td>
                    <td className="p-3 text-orange-700">部分适应</td>
                    <td className="p-3 text-red-700">不适应</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">确定性</td>
                    <td className="p-3 text-red-700">否</td>
                    <td className="p-3 text-red-700">否</td>
                    <td className="p-3 text-green-700">是</td>
                    <td className="p-3 text-green-700">是</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-xs text-slate-600">
              * 使用空间索引（如KD树）时；否则为O(n²)
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-l-4 border-green-500">
              <h5 className="text-lg font-semibold text-green-900 mb-3">✅ DBSCAN的优势</h5>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 可以发现任意形状的簇（非凸、环形、S型等）</li>
                <li>• 自动确定簇的数量</li>
                <li>• 鲁棒地处理噪声和异常值</li>
                <li>• 不需要事先知道簇的数量</li>
                <li>• 适合空间数据和地理信息系统</li>
              </ul>
            </div>
            <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg border-l-4 border-red-500">
              <h5 className="text-lg font-semibold text-red-900 mb-3">⚠️ DBSCAN的局限</h5>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 对参数eps和minPts敏感，需要仔细调优</li>
                <li>• 难以处理密度变化很大的数据集</li>
                <li>• 高维数据中性能下降（维度诅咒）</li>
                <li>• 没有索引时计算复杂度为O(n²)</li>
                <li>• 边界点可能被分配到不同的簇（顺序依赖）</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="applications" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            实际应用
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <p className="text-slate-700 mb-4">
              DBSCAN在处理空间数据和异常检测方面表现出色：
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                <div className="font-semibold text-blue-900 mb-2">🗺️ 地理空间分析</div>
                <div className="text-xs text-slate-700">
                  发现城市热点区域、交通拥堵区域、犯罪高发区。识别地理空间中的自然簇。
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                <div className="font-semibold text-green-900 mb-2">🔍 异常检测</div>
                <div className="text-xs text-slate-700">
                  网络入侵检测、欺诈检测、传感器异常检测。噪声点作为潜在的异常值。
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <div className="font-semibold text-purple-900 mb-2">🖼️ 图像分割</div>
                <div className="text-xs text-slate-700">
                  基于颜色和空间接近度的图像分割。识别图像中的独立对象和区域。
                </div>
              </div>
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg">
                <div className="font-semibold text-amber-900 mb-2">🧬 生物信息学</div>
                <div className="text-xs text-slate-700">
                  基因表达数据聚类、蛋白质结构分析。发现生物序列中的模式。
                </div>
              </div>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg">
                <div className="font-semibold text-rose-900 mb-2">📊 市场细分</div>
                <div className="text-xs text-slate-700">
                  客户行为分析、产品推荐。识别具有相似购买模式的客户群体。
                </div>
              </div>
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg">
                <div className="font-semibold text-indigo-900 mb-2">🌡️ 气候分析</div>
                <div className="text-xs text-slate-700">
                  气候区域划分、极端天气事件检测。识别气候数据中的模式和异常。
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="summary" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-purple-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-purple-800 mb-3">🎯 核心概念</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>• <strong>密度定义：</strong>eps邻域半径 + minPts最小点数</div>
                  <div>• <strong>三种点：</strong>核心点、边界点、噪声点</div>
                  <div>• <strong>簇定义：</strong>密度可达的核心点集合</div>
                  <div>• <strong>任意形状：</strong>不限于凸形或球形簇</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-purple-800 mb-3">⚙️ 算法特性</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>• <strong>自动K：</strong>无需预先指定簇数量</div>
                  <div>• <strong>噪声识别：</strong>自动标记异常值</div>
                  <div>• <strong>确定性：</strong>相同参数得到相同结果*</div>
                  <div>• <strong>参数敏感：</strong>需要仔细调优eps和minPts</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h4 className="text-lg font-semibold text-purple-800 mb-3">🔧 参数选择建议</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
                <div>
                  <strong className="text-purple-700">eps选择：</strong>
                  <div className="mt-1">使用K-距离图找肘部；基于数据分布的视觉检查；考虑领域知识和物理含义。</div>
                </div>
                <div>
                  <strong className="text-pink-700">minPts选择：</strong>
                  <div className="mt-1">经验规则：2×dim；至少3-4；数据集越大，minPts可以越大。</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-purple-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🔍</div>
                <div className="font-semibold text-purple-900">基于密度</div>
                <div className="text-xs text-purple-700">发现高密度区域作为簇</div>
              </div>
              <div className="bg-pink-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🎨</div>
                <div className="font-semibold text-pink-900">任意形状</div>
                <div className="text-xs text-pink-700">不限于凸形或椭圆形簇</div>
              </div>
              <div className="bg-red-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">⚠️</div>
                <div className="font-semibold text-red-900">噪声识别</div>
                <div className="text-xs text-red-700">自动标记异常值和噪声</div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-purple-100 rounded-lg">
              <p className="text-sm text-purple-900">
                <strong>* 注意：</strong>边界点的簇分配可能依赖于处理顺序，因为一个边界点可能在多个核心点的邻域内。
                但核心点和噪声点的分类是确定的。
              </p>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link href="/book7/ch23" className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all">
            ← Ch23 层次聚类
          </Link>
          <Link href="/book7/ch25" className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-all">
            Ch25 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
