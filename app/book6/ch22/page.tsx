'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const MinimumSpanningTreeDemo = dynamic(() => import('@/components/book6/MinimumSpanningTreeDemo'), { ssr: false });
const DecisionTreeDemo = dynamic(() => import('@/components/book6/DecisionTreeDemo'), { ssr: false });
const HierarchicalClusteringDemo = dynamic(() => import('@/components/book6/HierarchicalClusteringDemo'), { ssr: false });

export default function Chapter22() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 22: 树</h1>
          <p className="text-xl text-emerald-100">
            没有闭合回路的连通图
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-emerald-100">
            <span>🌳 树结构</span>
            <span>•</span>
            <span>🔗 最小生成树</span>
            <span>•</span>
            <span>🎯 决策树</span>
            <span>•</span>
            <span>📊 层次聚类</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 mb-12 border border-emerald-200">
          <h2 className="text-2xl font-bold text-emerald-900 mb-4">树：图论中的特殊结构</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              <strong>树</strong>是图论中一种特殊的无向图，它没有闭合回路。
              树的任意两个节点之间都有唯一的路径。
              一棵有n个节点的树，恰好有n-1条边。
            </p>
            <p className="text-slate-600 leading-relaxed">
              树在计算机科学、数据科学和机器学习中有广泛应用：
              从文件系统的目录结构、到决策树分类算法、再到层次聚类的树形图。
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
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              22.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">树的基本性质</h2>
              <p className="text-slate-500">连通性、无环性、唯一路径性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              树是一种特殊的无向图，具有三个关键性质：
              <strong>连通性</strong>（任意两节点间存在路径）、
              <strong>无环性</strong>（不存在回路）、
              <strong>唯一路径性</strong>（任意两节点间有唯一简单路径）。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border-2 border-emerald-200">
              <h4 className="font-bold text-emerald-800 mb-4">🌲 树的性质</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-emerald-50 rounded border text-xs">
                  <div className="font-semibold text-emerald-700 mb-1">边数</div>
                  <div>n个节点的树有<strong>n-1条边</strong></div>
                </div>
                <div className="p-3 bg-blue-50 rounded border text-xs">
                  <div className="font-semibold text-blue-700 mb-1">连通性</div>
                  <div>删除任意一条边，图不再连通</div>
                </div>
                <div className="p-3 bg-purple-50 rounded border text-xs">
                  <div className="font-semibold text-purple-700 mb-1">无环性</div>
                  <div>添加任意一条边，图产生环</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📂 树的应用</h4>
              <div className="text-sm text-slate-700 space-y-2 text-xs">
                <div>• <strong>文件系统</strong>：目录树结构</div>
                <div>• <strong>组织架构</strong>：层级关系</div>
                <div>• <strong>路由网络</strong>：最短路径树</div>
                <div>• <strong>生物分类</strong>：物种进化树</div>
                <div>• <strong>数据结构</strong>：二叉搜索树、堆</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🎯 树的类型</h4>
              <div className="text-sm text-slate-700 space-y-2 text-xs">
                <div>• <strong>二叉树</strong>：每节点最多2个子节点</div>
                <div>• <strong>完全树</strong>：所有节点度数相同</div>
                <div>• <strong>生成树</strong>：包含所有节点的子树</div>
                <div>• <strong>最小生成树</strong>：权重和最小</div>
                <div>• <strong>搜索树</strong>：有序二叉树</div>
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
              22.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">最近共同祖先（LCA）</h2>
              <p className="text-slate-500">寻找两节点的最低共同祖先</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>最近共同祖先（Lowest Common Ancestor, LCA）</strong>
              是指在树中，两个节点向上移动直到找到的最小公共祖先节点。
              LCA在家谱分析、文件系统路径查找等场景中有重要应用。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🔍 LCA定义</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">寻找路径</div>
                  <div className="text-xs">
                    对于节点a和b：<br/>
                    1. 从a向根节点追溯<br/>
                    2. 从b向根节点追溯<br/>
                    3. 找到第一个公共节点c<br/>
                    4. c即为LCA(a, b)
                  </div>
                </div>
                <div className="p-3 bg-blue-50 rounded text-xs">
                  时间复杂度：O(h)，h为树高
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">💡 应用场景</h4>
              <div className="text-sm text-slate-700 space-y-2 text-xs">
                <div>• <strong>家谱分析</strong>：认祖归宗</div>
                <div>• <strong>文件系统</strong>：确定共同祖先目录</div>
                <div>• <strong>版本控制</strong>：Git分支合并点</div>
                <div>• <strong>生物信息</strong>：物种进化共同祖先</div>
                <div>• <strong>组织架构</strong>：最小共同上级</div>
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
              22.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">最小生成树</h2>
              <p className="text-slate-500">权重和最小的生成树</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>最小生成树（Minimum Spanning Tree, MST）</strong>
              是连通图中边权重和最小的生成树。
              经典算法包括Kruskal算法（贪心选择最小边）和Prim算法（从节点扩展）。
            </p>
          </div>

          <MinimumSpanningTreeDemo />

          <div className="mt-8 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🌉 实际应用：网络设计</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-orange-700 mb-2 text-sm">通信网络</div>
                <div className="text-xs text-slate-700">
                  以最小成本连接所有节点，确保网络连通性和经济性
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-2 text-sm">电路设计</div>
                <div className="text-xs text-slate-700">
                  最小化连接元件的总线长度或电阻
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2 text-sm">交通规划</div>
                <div className="text-xs text-slate-700">
                  以最小总成本建设连接所有区域的道路网络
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
              22.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">决策树</h2>
              <p className="text-slate-500">基于树结构的分类算法</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>决策树（Decision Tree）</strong>是一种常用的分类算法。
              它通过递归二分法，根据特征值将数据划分到不同区域。
              每个内部节点代表一个判断条件，每个叶节点代表一个分类结果。
            </p>
          </div>

          <DecisionTreeDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🔑 关键问题</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1 text-sm">1. 特征选择</div>
                  <div className="text-xs">
                    每个节点选择哪个特征进行分割？<br/>
                    <span className="text-slate-500">通过信息增益、基尼系数等指标</span>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-1 text-sm">2. 阈值确定</div>
                  <div className="text-xs">
                    对于连续特征，如何找到最佳分割点？<br/>
                    <span className="text-slate-500">穷举搜索或启发式方法</span>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-1 text-sm">3. 停止条件</div>
                  <div className="text-xs">
                    何时停止分裂？如何防止过拟合？<br/>
                    <span className="text-slate-500">最大深度、最小样本数、剪枝</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🌲 决策树家族</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-1 text-sm">CART</div>
                  <div className="text-xs">
                    分类与回归树，使用基尼指数
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1 text-sm">ID3 / C4.5</div>
                  <div className="text-xs">
                    使用信息增益（比）作为分割标准
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-1 text-sm">集成方法</div>
                  <div className="text-xs">
                    随机森林、GBDT、XGBoost等
                  </div>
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
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              22.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">层次聚类与树形图</h2>
              <p className="text-slate-500">自下而上构建聚类层次结构</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>层次聚类（Hierarchical Clustering）</strong>
              通过计算数据点间的距离，自下而上逐步合并最近的簇。
              <strong>树形图（Dendrogram）</strong>可视化整个聚类过程，
              通过在不同高度切割树形图，可以得到不同数量的簇。
            </p>
          </div>

          <HierarchicalClusteringDemo />

          <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-bold text-indigo-800 mb-4">📊 树形图的威力</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-indigo-700 mb-2">可视化层次结构</div>
                  <div className="text-sm text-slate-700">
                    树形图横轴表示样本，纵轴表示距离/相似度。
                    树的分支揭示了数据的多尺度聚类结构。
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">灵活的簇数选择</div>
                  <div className="text-sm text-slate-700">
                    通过在不同高度切割树形图，可以得到从1到n个簇的任意聚类结果，
                    无需预先指定簇的数量。
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">应用：股票聚类</div>
                  <div className="text-sm text-slate-700">
                    通过计算股票收益率的相关系数矩阵，
                    可以用层次聚类发现同行业、同概念的股票组。
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">应用：基因分类</div>
                  <div className="text-sm text-slate-700">
                    基于基因表达数据的相似性，
                    层次聚类可以揭示基因的功能分组和调控网络。
                  </div>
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
          <div className="bg-gradient-to-br from-slate-50 to-emerald-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章介绍了图论中的特殊结构——<strong>树</strong>，
                以及树在算法和机器学习中的重要应用。
                树的三个关键性质（连通、无环、唯一路径）使其成为组织层次化数据的理想结构。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🌳 树的性质与应用</h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-emerald-50 rounded border border-emerald-200">
                    <div className="font-semibold text-emerald-700 mb-1">基本性质</div>
                    <div className="text-xs text-slate-600">
                      n个节点，n-1条边；连通、无环、唯一路径
                    </div>
                  </div>
                  
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="font-semibold text-blue-700 mb-1">最近共同祖先</div>
                    <div className="text-xs text-slate-600">
                      寻找两节点的最低公共祖先节点
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <div className="font-semibold text-green-700 mb-1">最小生成树</div>
                    <div className="text-xs text-slate-600">
                      Kruskal/Prim算法，网络设计应用
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🤖 机器学习中的树</h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-orange-50 rounded border border-orange-200">
                    <div className="font-semibold text-orange-700 mb-1">决策树</div>
                    <div className="text-xs text-slate-600">
                      分类算法，递归二分法构建决策规则
                    </div>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-700 mb-1">层次聚类</div>
                    <div className="text-xs text-slate-600">
                      自下而上合并，树形图可视化
                    </div>
                  </div>
                  
                  <div className="p-3 bg-pink-50 rounded border border-pink-200">
                    <div className="font-semibold text-pink-700 mb-1">集成方法</div>
                    <div className="text-xs text-slate-600">
                      随机森林、GBDT、XGBoost
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
              <h3 className="font-bold text-emerald-900 mb-4 text-center text-xl">
                ✨ 树：连接图论与机器学习的桥梁 ✨
              </h3>
              <div className="text-slate-800 space-y-2 text-center">
                <p className="text-lg">从图的结构性质到算法应用</p>
                <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-emerald-700 mb-1">图论视角</div>
                    <div className="text-xs text-slate-600">
                      连通、无环、唯一路径
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-blue-700 mb-1">算法视角</div>
                    <div className="text-xs text-slate-600">
                      最优化、搜索、遍历
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-purple-700 mb-1">ML视角</div>
                    <div className="text-xs text-slate-600">
                      分类、聚类、特征提取
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch21" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：其他矩阵
          </Link>
          <Link 
            href="/book6" 
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-colors"
          >
            返回目录
          </Link>
        </div>
      </main>
    </div>
  );
}
