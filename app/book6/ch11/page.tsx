'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const GraphBasicsExplorer = dynamic(() => import('@/components/book6/GraphBasicsExplorer'), { ssr: false });
const SelfLoopDemo = dynamic(() => import('@/components/book6/SelfLoopDemo'), { ssr: false });
const IsomorphismExplorer = dynamic(() => import('@/components/book6/IsomorphismExplorer'), { ssr: false });
const MultigraphDemo = dynamic(() => import('@/components/book6/MultigraphDemo'), { ssr: false });
const SubgraphBuilder = dynamic(() => import('@/components/book6/SubgraphBuilder'), { ssr: false });
const WeightedGraphVisualizer = dynamic(() => import('@/components/book6/WeightedGraphVisualizer'), { ssr: false });

export default function Chapter11() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 11: 无向图</h1>
          <p className="text-xl text-blue-100">
            由一组节点和连接节点的无向边组成的结构
          </p>
          <div className="mt-6 flex items-center gap-4 text-sm text-blue-100">
            <span>🔗 NetworkX</span>
            <span>•</span>
            <span>📊 图论基础</span>
            <span>•</span>
            <span>🎯 交互式学习</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-12 border border-blue-200">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">关于无向图</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              图论是数学的一个分支，研究的是图的性质和结构以及与图相关的问题。图由节点和边组成，节点表示对象，边表示对象之间的关系。
            </p>
            <p className="text-slate-600 leading-relaxed">
              无向图是图论中最基础的概念之一。在无向图中，边没有方向，连接两个节点的边 (a,b) 与 (b,a) 是等价的。
              本章将系统介绍无向图的核心概念，包括节点、边、度、邻居、自环、同构、多图、子图和有权图。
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
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              11.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">无向图：边没有方向</h2>
              <p className="text-slate-500">节点集、边集、阶、大小、度、邻居</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              一个无向图由两个重要集合组成：<strong>节点集 V(G)</strong> 和 <strong>边集 E(G)</strong>。图常常被写成 G = (V, E) 的形式。
              在无向图中，节点 a 到节点 b 的边 ab，和节点 b 到节点 a 的边 ba，没有区别。
            </p>
          </div>

          <GraphBasicsExplorer />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 基本概念</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>阶（Order）：</strong>图的节点数量，用 n 表示</div>
                <div>• <strong>大小（Size）：</strong>图的边数量，用 m 表示</div>
                <div>• <strong>平凡图：</strong>只有一个节点的图</div>
                <div>• <strong>空图：</strong>没有边的图</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🔗 度与邻居</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>度（Degree）：</strong>与节点相连的边的数量</div>
                <div>• <strong>邻居：</strong>通过一条边直接相连的节点</div>
                <div>• <strong>端点：</strong>度数为 1 的节点</div>
                <div>• <strong>孤立点：</strong>度数为 0 的节点</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">📐 重要定理</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="font-mono text-xs bg-white rounded p-2">∑deg(v) = 2m</div>
                <div>所有节点的度之和等于边数的两倍</div>
                <div className="text-xs text-slate-500 mt-2">
                  这是因为每条边都会贡献两个度数（分别给它的两个端点）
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
              11.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">自环：节点到自身的边</h2>
              <p className="text-slate-500">自环对度数和邻居的影响</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在图论中，一个节点到自身的边被称为<strong>自环</strong>（self-loop），也叫自环边或圈。
              自环的特殊之处在于：它使节点的度数增加 <strong className="text-red-600">2</strong>（而不是 1），
              并且使节点成为自己的邻居。
            </p>
          </div>

          <SelfLoopDemo />

          <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
            <h4 className="font-bold text-yellow-900 mb-3">🔍 关键洞察</h4>
            <div className="text-sm text-yellow-800 space-y-2">
              <div>• 自环的每个端点都是节点本身，所以贡献度数 2</div>
              <div>• 有自环时，节点的最大度数为 n（考虑到自身）</div>
              <div>• 无自环时，节点的最大度数为 n - 1</div>
              <div>• 从图上看，节点会伸出额外的"触须"</div>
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
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              11.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">同构：具有等价关系的图</h2>
              <p className="text-slate-500">外观不同但本质相同的图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              很多图外观看着大有不同，节点名称、边名称都不同，但是图的<strong>本质完全一致</strong>。
              这种图叫做<strong>同构图</strong>（isomorphic graphs）。判断两个图是否同构，需要找到节点之间的一一对应关系，
              使得边的连接关系保持不变。
            </p>
          </div>

          <IsomorphismExplorer />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🔄 同构的判断</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>节点数相同：</strong>|V(G)| = |V(H)|</div>
                <div>• <strong>边数相同：</strong>|E(G)| = |E(H)|</div>
                <div>• <strong>度序列相同：</strong>节点度数排序后一致</div>
                <div>• <strong>存在双射：</strong>保持邻接关系的一一对应</div>
                <div className="text-xs text-slate-500 mt-2">
                  注意：以上是必要条件，但不是充分条件
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎨 二分图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>定义：</strong>节点可分为两个不相交的集合</div>
                <div>• <strong>边的限制：</strong>所有边都连接两个集合间的节点</div>
                <div>• <strong>组内无边：</strong>每个集合内部没有边</div>
                <div>• <strong>完全二分图：</strong>两组间所有可能的边都存在</div>
                <div className="text-xs text-slate-500 mt-2">
                  记作 K<sub>m,n</sub>，其中 m 和 n 是两组的节点数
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
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              11.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多图：同一对节点存在不止一条边</h2>
              <p className="text-slate-500">允许平行边的图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在<strong>简单图</strong>中，任意两个节点之间只能有一条边，且不含自环。
              而<strong>多图</strong>（multigraph）允许在同一对节点之间存在多条边，这些边被称为<strong>平行边</strong>或重边。
              七桥问题就是多图的经典例子。
            </p>
          </div>

          <MultigraphDemo />

          <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-300">
            <h4 className="font-bold text-blue-900 mb-3">🌉 七桥问题</h4>
            <div className="text-sm text-blue-800 space-y-2">
              <div>• <strong>背景：</strong>哥尼斯堡（Königsberg）的七座桥问题</div>
              <div>• <strong>问题：</strong>能否一次性走过所有七座桥，每座桥只走一次？</div>
              <div>• <strong>建模：</strong>4 个陆地区域 = 4 个节点，7 座桥 = 7 条边</div>
              <div>• <strong>平行边：</strong>某些区域间有多座桥</div>
              <div>• <strong>欧拉解答：</strong>提出了欧拉路径和欧拉回路的概念</div>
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
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              11.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">子图：图的一部分</h2>
              <p className="text-slate-500">基于节点或边的子集构建</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              一个图的<strong>子图</strong>（subgraph）是指原始图的一部分，它由图中的节点和边的子集组成。
              子图可以通过两种方式生成：<strong>选择节点子集</strong>（保留这些节点间的所有边），
              或<strong>选择边子集</strong>（包含这些边的端点）。
            </p>
          </div>

          <SubgraphBuilder />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border border-cyan-200">
              <h4 className="font-bold text-cyan-800 mb-4">✂️ 两种构建方式</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="bg-white rounded p-3 border border-cyan-200">
                  <div className="font-semibold text-cyan-700 mb-1">基于节点子集：</div>
                  <div className="text-xs">选择部分节点 V' ⊆ V</div>
                  <div className="text-xs">保留这些节点之间的所有边</div>
                </div>
                <div className="bg-white rounded p-3 border border-blue-200">
                  <div className="font-semibold text-blue-700 mb-1">基于边子集：</div>
                  <div className="text-xs">选择部分边 E' ⊆ E</div>
                  <div className="text-xs">包含这些边的所有端点</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🎯 应用场景</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>社交网络：</strong>提取特定兴趣群体</div>
                <div>• <strong>交通网络：</strong>分析特定区域</div>
                <div>• <strong>生物网络：</strong>研究局部相互作用</div>
                <div>• <strong>算法设计：</strong>分治策略、图分解</div>
                <div>• <strong>数据分析：</strong>关注关键节点/边</div>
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
              11.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">有权图：边自带权重</h2>
              <p className="text-slate-500">用权重表示距离、成本、时间等</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>有权无向图</strong>（weighted undirected graph）是在无向图基础上，为每条边附加一个权重或值。
              这个权重表示了连接两个节点之间的某种度量，例如距离、成本、时间、关系强度等。
              有权图在导航系统、物流优化、社交网络分析等领域有广泛应用。
            </p>
          </div>

          <WeightedGraphVisualizer />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🛣️ 最短路径</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>Dijkstra：</strong>单源最短路径</div>
                <div>• <strong>Floyd-Warshall：</strong>所有节点对</div>
                <div>• <strong>Bellman-Ford：</strong>允许负权重</div>
                <div>• <strong>A*：</strong>启发式搜索</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🌳 最小生成树</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>Kruskal：</strong>边按权重排序</div>
                <div>• <strong>Prim：</strong>从任意节点开始</div>
                <div>• <strong>应用：</strong>网络设计、聚类</div>
                <div>• <strong>目标：</strong>最小总权重连通</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">💧 网络流</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>最大流：</strong>Ford-Fulkerson</div>
                <div>• <strong>最小割：</strong>Max-Flow Min-Cut</div>
                <div>• <strong>应用：</strong>交通、通信、物流</div>
                <div>• <strong>权重含义：</strong>容量或成本</div>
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
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章系统介绍了无向图的核心概念。通过交互式组件，我们深入探索了图的基本性质、
                特殊结构和实际应用。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎯 核心概念</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <strong>阶、大小、度、邻居</strong> - 图的基本属性</div>
                  <div>• <strong>端点、孤立点</strong> - 特殊节点类型</div>
                  <div>• <strong>自环</strong> - 节点到自身的边</div>
                  <div>• <strong>同构</strong> - 本质相同的图</div>
                  <div>• <strong>多图</strong> - 允许平行边</div>
                  <div>• <strong>子图</strong> - 图的局部结构</div>
                  <div>• <strong>有权图</strong> - 边带权重的图</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🚀 下一步</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <strong>有向图：</strong>边有方向的图</div>
                  <div>• <strong>图的遍历：</strong>DFS、BFS算法</div>
                  <div>• <strong>连通性：</strong>连通分量、强连通</div>
                  <div>• <strong>图的着色：</strong>顶点着色、边着色</div>
                  <div>• <strong>匹配问题：</strong>最大匹配、完美匹配</div>
                  <div>• <strong>平面图：</strong>可以画在平面上的图</div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
              <div className="flex gap-3">
                <span className="text-yellow-600 text-2xl">💡</span>
                <div>
                  <div className="font-bold text-yellow-900 mb-2">学习建议</div>
                  <div className="text-sm text-yellow-800 space-y-1">
                    <div>• 动手操作每个交互组件，观察参数变化的影响</div>
                    <div>• 尝试用 NetworkX 实现本章介绍的所有概念</div>
                    <div>• 思考实际问题如何用图论建模</div>
                    <div>• 对比有向图和无向图的异同（下一章内容）</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch10" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：图论入门
          </Link>
          <Link 
            href="/book6/ch12" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章：有向图 →
          </Link>
        </div>
      </main>
    </div>
  );
}
