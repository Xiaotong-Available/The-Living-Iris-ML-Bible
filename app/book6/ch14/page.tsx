'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const CommonGraphsGallery = dynamic(() => import('@/components/book6/CommonGraphsGallery'), { ssr: false });
const CompleteGraphExplorer = dynamic(() => import('@/components/book6/CompleteGraphExplorer'), { ssr: false });
const BipartiteGraphDemo = dynamic(() => import('@/components/book6/BipartiteGraphDemo'), { ssr: false });
const RegularGraphDemo = dynamic(() => import('@/components/book6/RegularGraphDemo'), { ssr: false });
const TreeGraphsDemo = dynamic(() => import('@/components/book6/TreeGraphsDemo'), { ssr: false });
const PlatonicGraphsDemo = dynamic(() => import('@/components/book6/PlatonicGraphsDemo'), { ssr: false });

export default function Chapter14() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 14: 常见图</h1>
          <p className="text-xl text-purple-100">
            用NetworkX绘制常见图，并了解特性
          </p>
          <div className="mt-6 flex items-center gap-4 text-sm text-purple-100">
            <span>🔷 完全图</span>
            <span>•</span>
            <span>🔲 二分图</span>
            <span>•</span>
            <span>⚙️ 正则图</span>
            <span>•</span>
            <span>🌳 树</span>
            <span>•</span>
            <span>💎 柏拉图图</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 mb-12 border border-purple-200">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">关于常见图类型</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              图论中有许多经典的图结构，每种图都有独特的性质和应用场景。
              NetworkX提供了丰富的函数来创建和操作这些图。
              通过可视化这些常见图，我们可以更好地理解它们的结构特征和数学性质。
            </p>
            <p className="text-slate-600 leading-relaxed">
              本章将介绍几种常见的图类型：<strong>完全图</strong>（所有节点两两相连）、
              <strong>二分图</strong>（节点分为两个子集）、<strong>正则图</strong>（所有节点度数相同）、
              <strong>树</strong>（无环连通图）、<strong>柏拉图图</strong>（基于正多面体的图）。
              这些图在计算机科学、网络分析、组合优化等领域都有重要应用。
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              14.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">常见图类型</h2>
              <p className="text-slate-500">NetworkX中的图类型展示</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              NetworkX提供了多种函数来创建常见的图结构。
              本节展示9种常见图类型，包括<strong>哑铃图</strong>、<strong>轮图</strong>、
              <strong>星图</strong>、<strong>完全图</strong>、<strong>二分图</strong>、
              <strong>循环图</strong>、<strong>路径图</strong>、<strong>棒棒糖图</strong>和<strong>梯子图</strong>。
              每种图都有独特的结构和应用场景。
            </p>
          </div>

          <CommonGraphsGallery />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎯 特殊结构</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>哑铃图：</strong>两个完全图通过一条边连接</div>
                <div>• <strong>轮图：</strong>中心节点连接循环图</div>
                <div>• <strong>棒棒糖图：</strong>完全图连接路径图</div>
                <div>• <strong>梯子图：</strong>两条平行的路径图</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📊 基础图类型</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>完全图：</strong>所有节点两两相连</div>
                <div>• <strong>循环图：</strong>节点形成环</div>
                <div>• <strong>路径图：</strong>节点形成链</div>
                <div>• <strong>星图：</strong>中心节点连接所有其他节点</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">💻 NetworkX创建</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">nx.barbell_graph(4, 2)</div>
                <div className="bg-white rounded p-2">nx.wheel_graph(6)</div>
                <div className="bg-white rounded p-2">nx.star_graph(7)</div>
                <div className="bg-white rounded p-2">nx.cycle_graph(8)</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              14.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">完全图</h2>
              <p className="text-slate-500">每一对节点都有边相连</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              完全图（complete graph）是指每一对不同的节点都有一条边相连，形成了一个全连接的图。
              如果一个完全图有n个节点，每个节点对应(n-1)条边，那么这个完全图将有<strong>n(n-1)/2</strong>条边。
              完全图记作K<sub>n</sub>，是一个(n-1)-正则图。
              <strong>补图</strong>（graph complement）的概念：两幅图有相同节点，没有相同边，
              但把两幅图的边结合起来是一幅完全图。
            </p>
          </div>

          <CompleteGraphExplorer />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🔷 完全图的性质</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>边数公式：</strong>|E| = n(n-1)/2</div>
                <div>• <strong>正则性：</strong>每个节点度数为n-1</div>
                <div>• <strong>连通性：</strong>任意两节点间有直接路径</div>
                <div>• <strong>直径：</strong>图的直径为1</div>
                <div>• <strong>团：</strong>最大团就是图本身</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-4">📐 补图关系</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>定义：</strong>G与G'节点相同，边互补</div>
                <div>• <strong>关系：</strong>G + G' = K<sub>n</sub></div>
                <div>• <strong>计算：</strong>G' = nx.complement(G)</div>
                <div className="mt-3 bg-white rounded p-3 border font-mono text-xs">
                  G_complement = nx.complement(G)
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              14.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">二分图</h2>
              <p className="text-slate-500">节点分为两个互不相交的子集</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              二分图（bipartite graph），也叫二部图，是指可以将图的所有节点划分为两个互不相交的子集U和V，
              使得图中的每条边都连接一对不同子集中的节点。
              换句话说，U中任意两个节点之间不相连，V中任意两个节点之间也不相连。
              <strong>完全二分图</strong>（complete bipartite graph）在二分图基础上更进一步，
              U中任意节点与V中任意节点均有且仅有唯一一条边相连。
            </p>
          </div>

          <BipartiteGraphDemo />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border border-pink-200">
              <h4 className="font-bold text-pink-800 mb-4">🔲 二分图特征</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>节点集：</strong>V = U ∪ W，U ∩ W = ∅</div>
                <div>• <strong>边的性质：</strong>每条边连接U和W</div>
                <div>• <strong>子集内部：</strong>无边相连</div>
                <div>• <strong>着色性：</strong>可2-着色</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">💻 判断与操作</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">from networkx.algorithms import bipartite</div>
                <div className="bg-white rounded p-2">bipartite.is_bipartite(G)</div>
                <div className="bg-white rounded p-2">sets = bipartite.sets(G)</div>
                <div className="bg-white rounded p-2">pos = nx.bipartite_layout(G, nodes)</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🎯 应用场景</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>任务分配：</strong>人员与任务匹配</div>
                <div>• <strong>推荐系统：</strong>用户与物品</div>
                <div>• <strong>社交网络：</strong>用户与社区</div>
                <div>• <strong>生物网络：</strong>基因与疾病</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🔗 多分图扩展</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <p>
                二分图可以推广到<strong>多分图</strong>（multi-partite graph）：
                节点被划分为k个子集，每条边连接不同子集中的节点。
                <strong>完全多分图</strong>则要求不同子集间的节点都有边相连。
              </p>
              <div className="bg-white rounded p-3 border border-purple-200 font-mono text-xs">
                G = nx.complete_multipartite_graph(3, 4, 5)
              </div>
              <p className="text-xs text-purple-600">
                创建一个完全三分图，三个子集分别有3、4、5个节点
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              14.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">正则图</h2>
              <p className="text-slate-500">每个节点的度都相同</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              正则图（regular graph）是指图中每个节点的度都相同的图。
              如果一个图是正则的，那么它被称为正则图，并且其度被称为图的正则度。
              特别地，如果所有节点的度都是k，那么这个图被称为<strong>k-正则图</strong>（k-regular graph）。
              正则图具有高度的对称性，在网络设计、编码理论、化学分子结构等领域有重要应用。
            </p>
          </div>

          <RegularGraphDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200">
              <h4 className="font-bold text-teal-800 mb-4">⚙️ 正则图的性质</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>度和：</strong>∑deg(v) = nk = 2|E|</div>
                <div>• <strong>边数：</strong>|E| = nk/2</div>
                <div>• <strong>必要条件：</strong>nk必须是偶数</div>
                <div>• <strong>对称性：</strong>高度对称的结构</div>
                <div>• <strong>完全图：</strong>K<sub>n</sub>是(n-1)-正则图</div>
                <div>• <strong>循环图：</strong>C<sub>n</sub>是2-正则图</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 构造条件</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <p>
                  <strong>关键定理：</strong>k-正则图存在的充要条件
                </p>
                <div className="bg-white rounded p-3 border border-blue-200">
                  <div>• 若k是<strong>偶数</strong>：任意n可构造</div>
                  <div className="mt-2">• 若k是<strong>奇数</strong>：需要n是偶数</div>
                </div>
                <p className="text-xs text-blue-600">
                  原因：所有节点度数之和 = 2×边数，必须是偶数
                </p>
                <div className="bg-slate-900 rounded p-3 text-green-400 font-mono text-xs">
                  G = nx.random_regular_graph(k, n)
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              14.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">树</h2>
              <p className="text-slate-500">无环连通图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              树（tree）是一种特殊的无环连通图。一个无向图是树，当且仅当图中的每两个节点之间存在唯一的路径，
              并且图是连通的。树有许多重要性质：n个节点的树有<strong>n-1</strong>条边；
              删除任意一条边，树变为不连通；增加任意一条边，树中出现环。
              树在计算机科学和图论中有广泛应用，例如数据结构中的搜索树、算法中的树的遍历等。
            </p>
          </div>

          <TreeGraphsDemo />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🌳 树的性质</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>无环：</strong>不含环路</div>
                <div>• <strong>连通：</strong>任意两节点可达</div>
                <div>• <strong>边数：</strong>n个节点，n-1条边</div>
                <div>• <strong>唯一路径：</strong>节点间路径唯一</div>
                <div>• <strong>最小连通：</strong>删边即不连通</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">💻 NetworkX函数</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">nx.balanced_tree(r, h)</div>
                <div className="bg-white rounded p-2">nx.binomial_tree(n)</div>
                <div className="bg-white rounded p-2">nx.star_graph(n)</div>
                <div className="bg-white rounded p-2">nx.path_graph(n)</div>
                <div className="bg-white rounded p-2">nx.random_tree(n)</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">🎯 应用领域</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>数据结构：</strong>二叉搜索树、堆</div>
                <div>• <strong>机器学习：</strong>决策树、随机森林</div>
                <div>• <strong>网络：</strong>最小生成树</div>
                <div>• <strong>生物学：</strong>进化树、系统发育树</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <div className="flex gap-3">
              <span className="text-blue-600 text-2xl">🌲</span>
              <div>
                <div className="font-bold text-blue-900 mb-2">生命之树</div>
                <div className="text-sm text-blue-800 space-y-1">
                  <p>
                    地球物种分类树是一种用来组织和分类地球上生物多样性的树形结构。
                    这个树形结构基于物种的共同特征，将生物按照层次分类，
                    从大类别（域，domain）到小类别（物种，species）。
                    这种分类系统有助于科学家理解生物之间的亲缘关系，以及它们是如何进化和演化的。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              14.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">柏拉图图</h2>
              <p className="text-slate-500">基于五个正多面体的图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              柏拉图图（Platonic graph）是基于柏拉图立体骨架的图。
              柏拉图立体（Platonic solid），也叫正多面体，其每个面全等，均为正多边形。
              五个柏拉图立体分别是：<strong>正四面体</strong>（tetrahedron）、
              <strong>正六面体</strong>（cube）、<strong>正八面体</strong>（octahedron）、
              <strong>正十二面体</strong>（dodecahedron）和<strong>正二十面体</strong>（icosahedron）。
              所有柏拉图图都是<strong>平面图</strong>，可以在平面上绘制而边不交叉。
            </p>
          </div>

          <PlatonicGraphsDemo />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-4">🔷 五个柏拉图图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>正四面体图：</strong>4节点，6边</div>
                <div>• <strong>正六面体图：</strong>8节点，12边</div>
                <div>• <strong>正八面体图：</strong>6节点，12边</div>
                <div>• <strong>正十二面体图：</strong>20节点，30边</div>
                <div>• <strong>正二十面体图：</strong>12节点，30边</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">💻 NetworkX创建</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">nx.tetrahedral_graph()</div>
                <div className="bg-white rounded p-2">nx.cubical_graph()</div>
                <div className="bg-white rounded p-2">nx.octahedral_graph()</div>
                <div className="bg-white rounded p-2">nx.dodecahedral_graph()</div>
                <div className="bg-white rounded p-2">nx.icosahedral_graph()</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📐 平面图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>定义：</strong>边不交叉的图</div>
                <div>• <strong>判断：</strong>nx.is_planar(G)</div>
                <div>• <strong>平面化：</strong>nx.planar_layout(G)</div>
                <div>• 所有柏拉图图都是平面图</div>
                <div>• 可在平面上无交叉绘制</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">✨ 柏拉图立体的特性</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <p>
                <strong>柏拉图立体</strong>是古希腊哲学家柏拉图研究的五种正多面体。
                每个正多面体的面都是全等的正多边形，并且每个顶点处相邻的面数相同。
                这五种立体在几何学、晶体学、化学分子结构等领域都有重要应用。
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded p-3 border">
                  <div className="font-semibold text-purple-700">对称性</div>
                  <div className="text-xs mt-1">高度对称的几何体</div>
                </div>
                <div className="bg-white rounded p-3 border">
                  <div className="font-semibold text-purple-700">唯一性</div>
                  <div className="text-xs mt-1">只有5种正多面体</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="bg-gradient-to-br from-slate-50 to-purple-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章介绍了几种常见的图类型以及它们的性质，并探讨了如何用NetworkX完成这些图的可视化。
                每种图都有独特的结构特征和应用场景，理解这些图的性质对于图论的学习和实际应用都至关重要。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">📊 图类型总结</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <strong>完全图K<sub>n</sub>：</strong>n(n-1)/2条边，(n-1)-正则</div>
                  <div>• <strong>二分图：</strong>节点分两组，边连接不同组</div>
                  <div>• <strong>正则图：</strong>所有节点度数相同</div>
                  <div>• <strong>树：</strong>n个节点，n-1条边，无环连通</div>
                  <div>• <strong>柏拉图图：</strong>5种，基于正多面体</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">💡 学习要点</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• 理解每种图的<strong>定义</strong>和<strong>性质</strong></div>
                  <div>• 掌握NetworkX中相关<strong>函数</strong>的使用</div>
                  <div>• 了解不同图类型的<strong>应用场景</strong></div>
                  <div>• 认识图的<strong>数学特征</strong>（节点数、边数、度数等）</div>
                  <div>• 培养通过<strong>可视化</strong>理解图结构的能力</div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
              <div className="flex gap-3">
                <span className="text-yellow-600 text-2xl">💡</span>
                <div>
                  <div className="font-bold text-yellow-900 mb-2">学习建议</div>
                  <div className="text-sm text-yellow-800 space-y-1">
                    <div>• 动手实践：使用NetworkX创建各种图，观察它们的结构</div>
                    <div>• 对比分析：比较不同图类型的性质和特点</div>
                    <div>• 应用思考：思考这些图在实际问题中的应用</div>
                    <div>• 深入学习：阅读图论教材，了解更多理论知识</div>
                    <div>• 参考官方文档：NetworkX官方提供了丰富的示例和教程</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch13" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：图的可视化
          </Link>
          <Link 
            href="/book6/ch15" 
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章 →
          </Link>
        </div>
      </main>
    </div>
  );
}
