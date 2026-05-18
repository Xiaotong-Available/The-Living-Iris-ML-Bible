'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const DirectedGraphBasics = dynamic(() => import('@/components/book6/DirectedGraphBasics'), { ssr: false });
const InOutDegreeDemo = dynamic(() => import('@/components/book6/InOutDegreeDemo'), { ssr: false });
const NeighborDemo = dynamic(() => import('@/components/book6/NeighborDemo'), { ssr: false });
const DirectedMultigraphDemo = dynamic(() => import('@/components/book6/DirectedMultigraphDemo'), { ssr: false });
const TriadExplorer = dynamic(() => import('@/components/book6/TriadExplorer'), { ssr: false });
const GraphCreationDemo = dynamic(() => import('@/components/book6/GraphCreationDemo'), { ssr: false });

export default function Chapter12() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 12: 有向图</h1>
          <p className="text-xl text-indigo-100">
            由一组节点和连接节点的有向边组成的结构
          </p>
          <div className="mt-6 flex items-center gap-4 text-sm text-indigo-100">
            <span>➡️ 有向边</span>
            <span>•</span>
            <span>📊 入度出度</span>
            <span>•</span>
            <span>🔺 三元组</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 mb-12 border border-indigo-200">
          <h2 className="text-2xl font-bold text-indigo-900 mb-4">关于有向图</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              在图论中，图可以分为无向图和有向图两种基本类型。无向图中的边没有方向，即连接两个节点的边不区分起点和终点。
              <strong>有向图中的边有方向</strong>，即连接两个节点的边有明确的起点和终点。
            </p>
            <p className="text-slate-600 leading-relaxed">
              有向图在现实世界中有广泛应用：网页之间的链接、社交网络中的关注关系、任务之间的依赖关系、交通网络中的单行道等。
              本章将系统介绍有向图的核心概念，并对比无向图学习。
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
              12.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">有向图：边有方向</h2>
              <p className="text-slate-500">节点集、有向边集、阶、大小</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              有向图记做 G<sub>D</sub> = (V, A)，其中 V 是节点集，A 是有向边集（arc/arrows）。
              与无向图不同，有向图的边是<strong>节点的有序对</strong>，(a,b) ≠ (b,a)。
              在有向边 (a,b) 中，a 叫做<strong>头（head）</strong>，b 叫做<strong>尾（tail）</strong>。
            </p>
          </div>

          <DirectedGraphBasics />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🔄 有向 vs 无向</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>节点集：</strong>相同，都用 V 表示</div>
                <div>• <strong>边集：</strong>无向图用 E（edge），有向图用 A（arc）</div>
                <div>• <strong>方向性：</strong>无向边 (a,b) = (b,a)，有向边 (a,b) ≠ (b,a)</div>
                <div>• <strong>NetworkX：</strong>Graph() vs DiGraph()</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🎯 应用场景</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>网页链接：</strong>A链接到B，但B不一定链接A</div>
                <div>• <strong>社交关注：</strong>我关注你，不代表你关注我</div>
                <div>• <strong>任务依赖：</strong>任务A必须在任务B之前完成</div>
                <div>• <strong>单行道：</strong>交通网络中的方向限制</div>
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
              12.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">出度、入度</h2>
              <p className="text-slate-500">度数的分解：入度 + 出度</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              有向图中，节点的<strong>入度</strong>（indegree）是指向该节点的边的数量，
              <strong>出度</strong>（outdegree）是从该节点出发的边的数量。
              节点的度数等于入度和出度之和：deg(v) = indeg(v) + outdeg(v)。
              对于整个有向图，所有节点的入度之和等于出度之和，都等于边数。
            </p>
          </div>

          <InOutDegreeDemo />

          <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
            <h4 className="font-bold text-yellow-900 mb-3">📐 度数定理</h4>
            <div className="text-sm text-yellow-800 space-y-2">
              <div>• <strong>节点度数：</strong>deg(v) = indeg(v) + outdeg(v)</div>
              <div>• <strong>全局性质：</strong>∑ indeg(v) = ∑ outdeg(v) = |A|</div>
              <div>• <strong>特殊节点：</strong>入度=0为源节点（source），出度=0为汇节点（sink）</div>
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
              12.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">邻居：上家、下家</h2>
              <p className="text-slate-500">Predecessor 和 Successor</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在有向图中，邻居的定义需要考虑边的方向。<strong>入度邻居</strong>（predecessor/上家）是指向该节点的节点，
              <strong>出度邻居</strong>（successor/下家）是该节点指向的节点。
              这种不对称的邻居关系在社交网络、引用网络等场景中有重要应用。
            </p>
          </div>

          <NeighborDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">💻 NetworkX 方法</h4>
              <div className="text-sm text-slate-700 space-y-2 font-mono text-xs">
                <div className="bg-white rounded p-2 border border-purple-200">
                  list(nx.all_neighbors(G, 'a'))
                </div>
                <div className="bg-white rounded p-2 border border-purple-200">
                  list(G.predecessors('a'))
                </div>
                <div className="bg-white rounded p-2 border border-purple-200">
                  list(G.successors('a'))
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🔍 对比无向图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>无向图：</strong>邻居关系是对称的</div>
                <div>• <strong>有向图：</strong>需区分上家和下家</div>
                <div>• <strong>术语：</strong>Predecessor（前驱）、Successor（后继）</div>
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
              12.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">有向多图：平行边</h2>
              <p className="text-slate-500">MultiDiGraph 允许平行有向边</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              与无向多图类似，<strong>有向多图</strong>（MultiDiGraph）允许在同一对节点之间存在多条有向边。
              注意 a→b 和 b→a 是两条不同的边，同时 a→b 可以有多条平行边。
              这在表示多条交通路线、多次交互等场景中很有用。
            </p>
          </div>

          <DirectedMultigraphDemo />

          <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-300">
            <h4 className="font-bold text-blue-900 mb-3">💻 NetworkX 代码</h4>
            <div className="bg-slate-900 rounded-lg p-4 text-green-400 font-mono text-xs">
              <div>G = nx.MultiDiGraph()</div>
              <div className="mt-2">G.add_edges_from([('a','b'), ('a','b')])</div>
              <div className="mt-2"># 添加两条平行的有向边 a→b</div>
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
              12.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">三元组：三个节点的16种关系</h2>
              <p className="text-slate-500">社交网络分析的基本单元</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>三元组</strong>（triad）由三个节点组成，根据节点之间的连接关系，共有<strong>16种可能的类型</strong>。
              三元组的编码规则：前三位数字分别表示相互、非对称、空值二元组的数量；
              字母表示方向，分别是向上（U）、向下（D）、循环（C）或传递（T）。
              三元组分析在社交网络研究中有重要应用。
            </p>
          </div>

          <TriadExplorer />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🔺 典型三元组</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>003：</strong>三个孤立节点</div>
                <div>• <strong>102：</strong>一对互相关注</div>
                <div>• <strong>030C：</strong>循环（A→B→C→A）</div>
                <div>• <strong>030T：</strong>传递（A→B→C, A→C）</div>
                <div>• <strong>300：</strong>完全图</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">💻 NetworkX 函数</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">nx.triad_graph('030C')</div>
                <div className="bg-white rounded p-2">nx.is_triad(G)</div>
                <div className="bg-white rounded p-2">nx.all_triads(G)</div>
                <div className="bg-white rounded p-2">nx.triad_type(T)</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">🎯 应用价值</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• 社交网络分析</div>
                <div>• 群体结构识别</div>
                <div>• 信息传播研究</div>
                <div>• 推荐系统</div>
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
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              12.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">NetworkX 创建图</h2>
              <p className="text-slate-500">列表、数据帧、NumPy数组三种方式</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              NetworkX 提供了多种创建图的方法：<strong>列表</strong>（最简单）、
              <strong>数据帧</strong>（可附加属性）、<strong>邻接矩阵</strong>（数学表示）。
              这三种方法都支持创建有向图和无向图。
              邻接矩阵揭示了图论的核心思想：<strong>图就是矩阵，矩阵就是图</strong>。
            </p>
          </div>

          <GraphCreationDemo />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">📋 列表方法</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• 最简单直观</div>
                <div>• 直接列出所有边</div>
                <div>• 适合小规模图</div>
                <div className="font-mono text-xs mt-2">nx.from_edgelist()</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📊 数据帧方法</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• 可附加边属性</div>
                <div>• 支持权重、标签</div>
                <div>• 适合数据分析</div>
                <div className="font-mono text-xs mt-2">nx.from_pandas_edgelist()</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">🔢 邻接矩阵方法</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• 数学表示</div>
                <div>• 矩阵运算</div>
                <div>• 线性代数分析</div>
                <div className="font-mono text-xs mt-2">nx.from_numpy_array()</div>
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
          <div className="bg-gradient-to-br from-slate-50 to-indigo-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章系统介绍了有向图的核心概念，并与无向图进行了对比。
                通过交互式组件，深入理解了有向边、入度出度、邻居关系、三元组等重要概念。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎯 核心概念</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <strong>有向边：</strong>(a,b) ≠ (b,a)</div>
                  <div>• <strong>入度出度：</strong>deg = indeg + outdeg</div>
                  <div>• <strong>上家下家：</strong>Predecessor & Successor</div>
                  <div>• <strong>有向多图：</strong>允许平行有向边</div>
                  <div>• <strong>三元组：</strong>16种基本类型</div>
                  <div>• <strong>创建方法：</strong>列表、数据帧、矩阵</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🚀 实际应用</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <strong>网页排名：</strong>PageRank算法</div>
                  <div>• <strong>社交网络：</strong>影响力分析</div>
                  <div>• <strong>任务调度：</strong>拓扑排序</div>
                  <div>• <strong>推荐系统：</strong>基于三元组</div>
                  <div>• <strong>交通规划：</strong>单行道网络</div>
                  <div>• <strong>知识图谱：</strong>实体关系</div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
              <div className="flex gap-3">
                <span className="text-yellow-600 text-2xl">💡</span>
                <div>
                  <div className="font-bold text-yellow-900 mb-2">学习建议</div>
                  <div className="text-sm text-yellow-800 space-y-1">
                    <div>• 动手操作每个交互组件，理解方向性的重要性</div>
                    <div>• 对比有向图和无向图的异同</div>
                    <div>• 尝试用三种方法创建同一个有向图</div>
                    <div>• 思考实际问题如何用有向图建模</div>
                    <div>• 探索三元组在社交网络分析中的应用</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch11" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：无向图
          </Link>
          <Link 
            href="/book6/ch13" 
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章：图的可视化 →
          </Link>
        </div>
      </main>
    </div>
  );
}
