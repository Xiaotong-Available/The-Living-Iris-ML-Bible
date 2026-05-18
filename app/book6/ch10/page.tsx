'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const SevenBridgesExplorer = dynamic(() => import('@/components/book6/SevenBridgesExplorer'), { ssr: false });
const GeometryGraphVisualizer = dynamic(() => import('@/components/book6/GeometryGraphVisualizer'), { ssr: false });
const GraphMatrixVisualizer = dynamic(() => import('@/components/book6/GraphMatrixVisualizer'), { ssr: false });
const MatrixGraphExamples = dynamic(() => import('@/components/book6/MatrixGraphExamples'), { ssr: false });
const KarateClubNetwork = dynamic(() => import('@/components/book6/KarateClubNetwork'), { ssr: false });
const StockClusteringDemo = dynamic(() => import('@/components/book6/StockClusteringDemo'), { ssr: false });
const SocialNetworkDemo = dynamic(() => import('@/components/book6/SocialNetworkDemo'), { ssr: false });

export default function Chapter10() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 10: 图论入门</h1>
          <p className="text-xl text-blue-100 mb-2">
            Fundamentals of Graph Theory
          </p>
          <p className="text-lg text-blue-200 italic">
            "世间万物关系都是网状"
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              七桥问题
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              邻接矩阵
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              社交网络
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              NetworkX
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-12 border-2 border-blue-300">
          <div className="flex items-start gap-4">
            <span className="text-4xl">🌐</span>
            <div>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">图论：抽象化的力量</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                人们思考皆，<strong>浮皮潦草</strong>，泛泛而谈；现实世界却，<strong>盘根错节</strong>，千头万绪。
              </p>
              <p className="text-slate-600 italic text-sm mb-4">
                "We think in generalities, but we live in details." 
                <br/>—— 阿尔弗雷德·怀特海（Alfred Whitehead），英国数学家、哲学家（1861-1947）
              </p>
              <p className="text-slate-700 leading-relaxed">
                <strong>图论</strong>（Graph Theory）是数学的一个分支，研究的是图的性质和图之间的关系。图由<strong>节点</strong>（nodes/vertices）和<strong>边</strong>（edges）组成，节点表示对象，边表示对象之间的关系。1736年，数学家<strong>欧拉</strong>（Leonhard Euler）通过解决<strong>七桥问题</strong>，开创了图论的先河。
              </p>
            </div>
          </div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              10.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">什么是图？</h2>
              <p className="text-slate-500">七桥问题、无向图、有向图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>柯尼斯堡七桥问题</strong>（Seven Bridges of Königsberg）的背景是：基尔岛（Königsberg）的普雷格尔河（Pregel River）上有两座岛（a、d），有7座桥将两座岛和两岸（b、c）相连。问题是<strong>能否走遍这七座桥，每座桥只经过一次</strong>，并最终回到起点？
            </p>
          </div>

          <SevenBridgesExplorer />

          <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🎯 欧拉的突破性贡献</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <p>
                欧拉解决这个问题的方法是<strong>抽象化</strong>。他将问题中的地理元素简化成节点和边的图。每座桥成为图中的一条边，每个岸上的土地成为一个节点。这样，问题就转变成了在这个图上找一条路径，<strong>经过每条边一次且仅一次</strong>——这就是所谓的"一笔画问题"，即<strong>Eulerian path</strong>。
              </p>
              <p>
                欧拉将问题抽象化，引入了图论的概念，奠定了图论这一数学分支的基础。他的方法和思想对后来图论和网络理论的发展产生了深远的影响。
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">无向图与有向图</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h4 className="font-bold text-blue-700 mb-4">🔗 无向图（Undirected Graph）</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>
                    无向图是一种图，<strong>它的边没有方向</strong>。节点之间的连接是双向的，没有箭头指示方向。无向图常用于描述简单的关系，如社交网络中的朋友关系。
                  </p>
                  <div className="mt-4 space-y-1 text-xs">
                    <div>• <strong>边表示：</strong>(a,b) = (b,a)</div>
                    <div>• <strong>权重：</strong>可以是0/1（无权重）或实数（有权重）</div>
                    <div>• <strong>应用：</strong>社交网络朋友关系、协作网络</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h4 className="font-bold text-green-700 mb-4">➡️ 有向图（Directed Graph）</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>
                    有向图则是<strong>边有方向的图</strong>，每条边从一个节点指向另一个节点。有向图常用于描述有向关系，例如网页之间的链接、任务执行的顺序、食物链等。
                  </p>
                  <div className="mt-4 space-y-1 text-xs">
                    <div>• <strong>边表示：</strong>(a,b) ≠ (b,a)</div>
                    <div>• <strong>权重：</strong>可表示流量、成本、概率等</div>
                    <div>• <strong>应用：</strong>网页链接、任务依赖、食物链、能源流动</div>
                  </div>
                </div>
              </div>
            </div>

            <KarateClubNetwork />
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
              10.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">图和几何</h2>
              <p className="text-slate-500">千丝万缕的联系</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              图和几何的联系千丝万缕。首先，一幅图中的节点、边就自带几何属性。可以这样说，<strong>图这种数学思想就是典型的"几何化"思维</strong>。下面，让我们用几个例子让大家看到图和几何之间的联系。
            </p>
          </div>

          <GeometryGraphVisualizer />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              10.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">图和矩阵</h2>
              <p className="text-slate-500">两种表达的等价性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>图就是矩阵，矩阵就是图！</strong>请大家在遇到任何一幅图，或者看到任何一个矩阵的时候，要多一层图和矩阵联系的思考。
            </p>
          </div>

          <GraphMatrixVisualizer />

          <div className="mt-8">
            <MatrixGraphExamples />
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📐 邻接矩阵（Adjacency Matrix）</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  对于简单图，如果两个节点之间有一条边，邻接矩阵相应位置就为1；如果不存在边的话，邻接矩阵相应位置便为0。
                </p>
                <div className="mt-3 text-xs space-y-1">
                  <div>• <strong>无向图：</strong>对称矩阵（A = A<sup>T</sup>）</div>
                  <div>• <strong>有向图：</strong>一般非对称</div>
                  <div>• <strong>加权图：</strong>矩阵元素为权重值</div>
                  <div>• <strong>自环：</strong>对角线元素非零</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🔢 其他矩阵表示</h4>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>关联矩阵（Incidence Matrix）：</strong>行=节点，列=边</div>
                <div>• <strong>度矩阵（Degree Matrix）：</strong>对角矩阵，对角元素=节点度数</div>
                <div>• <strong>拉普拉斯矩阵（Laplacian）：</strong>L = D - A</div>
                <div>• <strong>距离矩阵：</strong>成对最短路径长度</div>
                <div>• <strong>相关性矩阵：</strong>可视为加权图</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-xl">💡</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">图与矩阵的深层联系</div>
                <div className="text-xs text-yellow-800 space-y-1">
                  <div>• <strong>几何与代数：</strong>图提供几何直觉，矩阵提供代数工具</div>
                  <div>• <strong>矩阵运算：</strong>A²的元素A²[i,j]表示从i到j长度为2的路径数</div>
                  <div>• <strong>特征值分析：</strong>邻接矩阵特征值反映图的结构性质</div>
                  <div>• <strong>PageRank：</strong>基于转移矩阵的特征向量</div>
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
              10.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">图和机器学习</h2>
              <p className="text-slate-500">从分类聚类到图神经网络</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在机器学习中，图论常用于表示和分析数据之间的关系。图模型可以用来建模复杂的关联关系，尤其在结构化数据和网络数据方面。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🌳 树结构算法</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p className="mb-3">
                  图的特殊形态——<strong>树</strong>——在机器学习算法中应用很多：
                </p>
                <div className="text-xs space-y-1">
                  <div>• <strong>k-NN算法：</strong>kd-tree加速最近邻搜索</div>
                  <div>• <strong>决策树：</strong>分类和回归树（CART）</div>
                  <div>• <strong>层次聚类：</strong>树形图（dendrogram）</div>
                  <div>• <strong>随机森林：</strong>多棵决策树集成</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📊 聚类分析</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p className="mb-3">
                  通过构建相似度图，可以进行基于图的聚类：
                </p>
                <div className="text-xs space-y-1">
                  <div>• <strong>层次聚类：</strong>基于距离矩阵构建树</div>
                  <div>• <strong>谱聚类：</strong>拉普拉斯矩阵特征分解</div>
                  <div>• <strong>社区发现：</strong>Louvain算法、模块度优化</div>
                  <div>• <strong>图割：</strong>最小割问题</div>
                </div>
              </div>
            </div>
          </div>

          <StockClusteringDemo />

          <div className="mt-8">
            <SocialNetworkDemo />
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-6">
            <h4 className="font-bold text-slate-800 mb-4">🔬 高级应用</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-semibold text-purple-700 mb-3">图神经网络（GNNs）</h5>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>
                    图神经网络是深度学习在图结构数据上的扩展，专门用于处理图结构数据。
                  </p>
                  <div className="text-xs space-y-1 mt-2">
                    <div>• 节点分类（Node Classification）</div>
                    <div>• 链接预测（Link Prediction）</div>
                    <div>• 图分类（Graph Classification）</div>
                    <div>• 消息传递机制</div>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-semibold text-orange-700 mb-3">PageRank与社交网络</h5>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>
                    PageRank算法是基于图论的经典算法，用于评估网页重要性。
                  </p>
                  <div className="text-xs space-y-1 mt-2">
                    <div>• 基于转移矩阵的特征向量</div>
                    <div>• 中心性度量（Centrality）</div>
                    <div>• 影响力传播分析</div>
                    <div>• 推荐系统应用</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🤖 大语言模型中的图论</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <p>
                图论在自然语言处理中的应用主要体现在语言结构的建模上。语言结构可以被视为一个图，其中单词或子词是节点，语法和语义关系则是边。
              </p>
              <div className="mt-3 text-xs space-y-1">
                <div>• <strong>依存句法树：</strong>句子的语法结构表示为有向图</div>
                <div>• <strong>知识图谱：</strong>实体-关系-实体三元组构成图</div>
                <div>• <strong>注意力机制：</strong>可视为全连接图上的信息传递</div>
                <div>• <strong>Transformer：</strong>图注意力网络的特殊形式</div>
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
              10.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">NetworkX</h2>
              <p className="text-slate-500">Python图论工具包</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>NetworkX</strong>是一个用Python编写的图论和复杂网络分析的开源软件包。它提供了创建、操作和研究复杂网络结构的工具。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🛠️ 主要功能</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>图创建：</strong>无向图、有向图、多重图、加权图</div>
                <div>• <strong>图操作：</strong>添加/删除节点和边、子图提取</div>
                <div>• <strong>图算法：</strong>最短路径、连通性、中心性度量</div>
                <div>• <strong>可视化：</strong>多种布局算法</div>
                <div>• <strong>数据导入导出：</strong>GML、GraphML、JSON等格式</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📖 学习资源</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>官方文档：</strong>networkx.org/documentation</div>
                <div>• <strong>示例集：</strong>auto_examples/index.html</div>
                <div>• <strong>教程：</strong>tutorial.html</div>
                <div>• <strong>API参考：</strong>reference/index.html</div>
              </div>
              <div className="mt-4 text-xs text-slate-600">
                <strong>建议：</strong>强烈推荐练习NetworkX官方给出的案例，理论结合实践。
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-2xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4">💻 基本用法示例</h4>
            <div className="bg-slate-50 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm"><code>{`import networkx as nx
import matplotlib.pyplot as plt

# 创建无向图
G = nx.Graph()

# 添加节点和边
G.add_nodes_from([1, 2, 3, 4])
G.add_edges_from([(1,2), (1,3), (2,3), (3,4)])

# 计算节点度数
degrees = dict(G.degree())

# 绘制图
nx.draw(G, with_labels=True, node_color='lightblue', 
        node_size=500, font_size=16)
plt.show()`}</code></pre>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border-2 border-blue-300">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span>
              本章核心要点
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                  <span>📚</span>
                  图论基础
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>图的定义：</strong>节点（对象）+ 边（关系）</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>两类图：</strong>无向图、有向图</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>历史起源：</strong>欧拉与七桥问题（1736）</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>Eulerian Path：</strong>一笔画问题</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-purple-700 mb-3 flex items-center gap-2">
                  <span>🔢</span>
                  图与矩阵
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>等价性：</strong>图就是矩阵，矩阵就是图</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>邻接矩阵：</strong>最基本的矩阵表示</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>对称性：</strong>无向图→对称矩阵</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>其他矩阵：</strong>度矩阵、拉普拉斯矩阵</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span>🤖</span>
                  机器学习应用
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>分类：</strong>决策树、kd-tree</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>聚类：</strong>层次聚类、谱聚类</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>GNN：</strong>图神经网络</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>PageRank：</strong>网页排名算法</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-orange-700 mb-3 flex items-center gap-2">
                  <span>💡</span>
                  核心洞察
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>抽象化力量：</strong>将实际问题转化为数学结构</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>网状思维：</strong>世间万物关系都是网状</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>跨学科：</strong>连接几何、代数、概率、ML</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>NetworkX：</strong>理论与实践结合</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-8 border border-slate-300">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🚀</span>
              学习目标与展望
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-bold text-slate-800 mb-3">📖 本书图论内容定位</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>
                    <strong>请注意：</strong>本书毕竟不是一本图论教科书；因此，本书对图论体系不会面面俱到，更强调<strong>图论的理论结合实践</strong>。
                  </p>
                  <p className="mt-3">
                    本书图论相关内容如果能够帮读者达成如下学习目标，笔者便心满意足：
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-5 border-2 border-blue-200">
                  <div className="text-2xl mb-3">🎯</div>
                  <h5 className="font-semibold text-blue-700 mb-2">目标一</h5>
                  <div className="text-xs text-slate-700">
                    了解图论基础入门知识，同时不觉得图论无聊，甚至有兴趣继续深入学习。
                  </div>
                </div>

                <div className="bg-white rounded-xl p-5 border-2 border-purple-200">
                  <div className="text-2xl mb-3">🔗</div>
                  <h5 className="font-semibold text-purple-700 mb-2">目标二</h5>
                  <div className="text-xs text-slate-700">
                    将图论、矩阵、概率统计、几何、随机过程等数学板块联系起来，并且了解图论在机器学习算法中的应用。
                  </div>
                </div>

                <div className="bg-white rounded-xl p-5 border-2 border-green-200">
                  <div className="text-2xl mb-3">💻</div>
                  <h5 className="font-semibold text-green-700 mb-2">目标三</h5>
                  <div className="text-xs text-slate-700">
                    用NetworkX完成常见图论问题的实践，理论结合实践。
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-5 border border-cyan-200">
                <h4 className="font-bold text-cyan-900 mb-3">🗺️ 后续章节预告</h4>
                <div className="text-sm text-cyan-800 space-y-2">
                  <p>
                    本册超过一半的内容和图论有关。后续章节将深入介绍：
                  </p>
                  <div className="grid md:grid-cols-2 gap-2 mt-3 text-xs">
                    <div>• 图的遍历算法（BFS、DFS）</div>
                    <div>• 最短路径算法（Dijkstra、Floyd）</div>
                    <div>• 最小生成树（Kruskal、Prim）</div>
                    <div>• PageRank与中心性度量</div>
                    <div>• 社交网络分析（SNA）</div>
                    <div>• 社区发现算法</div>
                    <div>• 图卷积网络基础</div>
                    <div>• 知识图谱应用</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="text-center text-slate-500 text-sm py-8 border-t border-slate-200">
          下面让我们一起开始本书图与网络之旅 🌐
        </div>
      </main>
    </div>
  );
}
