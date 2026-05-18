import Link from 'next/link';
import NetworkGraphExplorer from '@/components/book2/NetworkGraphExplorer';
import RandomGraphDemo from '@/components/book2/RandomGraphDemo';
import TriadTypesDemo from '@/components/book2/TriadTypesDemo';
import MultipartiteGraphDemo from '@/components/book2/MultipartiteGraphDemo';
import CompleteGraphDemo from '@/components/book2/CompleteGraphDemo';

export default function Chapter36() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">网络图</h1>
          <p className="text-2xl text-indigo-100 mb-2">Network Graphs with NetworkX</p>
          <p className="text-indigo-200">从社交网络到生物网络的可视化之美</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 引言 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">网络图简介</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                网络图（Network Graph）是表示实体间关系的强大工具。在数学中称为图论（Graph Theory），
                由节点（Nodes/Vertices）和边（Edges）组成。网络无处不在——
                社交网络中人与人的联系、互联网中服务器的连接、生物网络中蛋白质的相互作用、
                交通网络中城市间的路线，都可以用网络图来建模和分析。
                NetworkX是Python中最流行的网络分析库，提供了丰富的图算法和可视化工具。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="p-4 bg-indigo-50 rounded-lg">
                <h4 className="font-semibold text-indigo-900 mb-2">🔵 节点（Nodes）</h4>
                <p className="text-sm text-indigo-800">
                  代表实体或对象。<br/>
                  可以是人、城市、基因、单词等。<br/>
                  可以有属性（位置、权重等）。
                </p>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg">
                <h4 className="font-semibold text-indigo-900 mb-2">➡️ 边（Edges）</h4>
                <p className="text-sm text-indigo-800">
                  代表关系或连接。<br/>
                  可以有向或无向。<br/>
                  可以有权重（距离、强度等）。
                </p>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg">
                <h4 className="font-semibold text-indigo-900 mb-2">📊 图类型</h4>
                <p className="text-sm text-indigo-800">
                  完全图、随机图、树、网格<br/>
                  二部图、多部图、有向图<br/>
                  加权图、多重图等
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 交互探索器 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-blue-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">交互式网络图探索</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                通过调整图类型、节点数量和布局算法，直观理解不同网络结构的特征。
                观察度数和中心性如何影响节点的重要性。
              </p>
            </div>

            <NetworkGraphExplorer />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                <h4 className="text-lg font-semibold text-blue-900 mb-2">🎯 探索建议</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• 完全图K_n：n个节点，n(n-1)/2条边</li>
                  <li>• 随机图：调整边密度观察连通性变化</li>
                  <li>• 树：无环连通图，n-1条边</li>
                  <li>• 星形图：中心节点度数=n-1</li>
                  <li>• 力导向布局最适合随机图</li>
                </ul>
              </div>
              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                <h4 className="text-lg font-semibold text-purple-900 mb-2">📐 布局算法</h4>
                <ul className="text-sm text-purple-800 space-y-1">
                  <li>• <strong>力导向：</strong>模拟物理弹簧系统</li>
                  <li>• <strong>圆形：</strong>节点均匀分布在圆周</li>
                  <li>• <strong>网格：</strong>规则矩形排列</li>
                  <li>• <strong>辐射：</strong>按度数分层展开</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 随机几何图 */}
        <section className="mb-16">
          <RandomGraphDemo />
        </section>

        {/* 多部图 */}
        <section className="mb-16">
          <MultipartiteGraphDemo />
        </section>

        {/* 完全图与彩虹着色 */}
        <section className="mb-16">
          <CompleteGraphDemo />
        </section>

        {/* 三元组类型 */}
        <section className="mb-16">
          <TriadTypesDemo />
        </section>

        {/* Atlas 图集 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-emerald-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Atlas 图集</h2>
            
            <div className="prose max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                图集（Graph Atlas）收录了所有6个节点以下的非同构连通图，共142个。
                这是图论研究的基础数据库，用于分类和识别小型图结构。
                使用Graphviz的neato布局算法进行可视化。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">📚 技术要点</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• <code>nx.graph_atlas_g()</code>: 获取图集</li>
                  <li>• 过滤：跳过0-2节点（无边）</li>
                  <li>• 同构检测：<code>GraphMatcher</code></li>
                  <li>• 不相交并集：<code>disjoint_union</code></li>
                </ul>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">🎨 可视化</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• Graphviz neato布局（物理模拟）</li>
                  <li>• 连通分量随机着色</li>
                  <li>• 小节点（node_size=40）</li>
                  <li>• 无标签（with_labels=False）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Chess Masters 国际象棋大师网络 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-rose-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Chess Masters 国际象棋大师网络</h2>
            
            <div className="prose max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                基于1886-1985年世界国际象棋锦标赛的685场比赛构建的多重有向图（MultiDiGraph）。
                节点代表棋手，有向边代表比赛（白棋→黑棋），边包含比赛日期、结果、开局代码等信息。
                这是分析竞技网络的经典案例。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="p-4 bg-rose-50 rounded-lg">
                <h4 className="font-semibold text-rose-900 mb-2">🔢 数据结构</h4>
                <p className="text-sm text-rose-800">
                  <strong>节点：</strong>棋手姓名<br/>
                  <strong>边：</strong>多重有向边<br/>
                  <strong>属性：</strong>Event, Date, Result, ECO, Site
                </p>
              </div>
              <div className="p-4 bg-rose-50 rounded-lg">
                <h4 className="font-semibold text-rose-900 mb-2">📊 可视化编码</h4>
                <p className="text-sm text-rose-800">
                  <strong>边宽度：</strong>∝ 比赛场次<br/>
                  <strong>节点大小：</strong>∝ 获胜次数<br/>
                  <strong>布局：</strong>Kamada-Kawai
                </p>
              </div>
              <div className="p-4 bg-rose-50 rounded-lg">
                <h4 className="font-semibold text-rose-900 mb-2">🎯 分析示例</h4>
                <p className="text-sm text-rose-800">
                  ECO开局分类<br/>
                  Sicilian Najdorff变化<br/>
                  "Poisoned Pawn"战术
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Knuth Miles 里程图 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-amber-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Knuth Miles 里程图</h2>
            
            <div className="prose max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                来自Donald Knuth《Stanford GraphBase》的经典地理网络数据集，
                包含美国128个城市及其间的距离。每个节点有经纬度和人口属性，
                边的权重是城市间的里程数。通过筛选距离&lt;300英里的边，
                构建区域连通性网络。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">🗺️ 节点属性</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• <code>position</code>: (经度, 纬度)</li>
                  <li>• <code>population</code>: 人口（千人）</li>
                  <li>• 坐标转换：字符串→浮点/100</li>
                </ul>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">🎨 地图可视化</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• Cartopy地图背景（Lambert投影）</li>
                  <li>• 节点颜色∝度数（连接城市数）</li>
                  <li>• 节点大小∝人口</li>
                  <li>• 边：距离&lt;300英里</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Betweenness Centrality 介数中心性 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-teal-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Betweenness Centrality 介数中心性</h2>
            
            <div className="prose max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                基于WormNet v.3数据集的秀丽隐杆线虫（C. elegans）基因功能关联网络。
                介数中心性（Betweenness Centrality）衡量节点在网络中的"桥梁"作用——
                即有多少最短路径经过该节点。高介数中心性的基因往往在生物过程中起关键调控作用。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="p-4 bg-teal-50 rounded-lg">
                <h4 className="font-semibold text-teal-900 mb-2">🧬 生物网络特征</h4>
                <ul className="text-sm text-teal-800 space-y-1">
                  <li>• 数据源：WormNet基因关联</li>
                  <li>• 节点：基因</li>
                  <li>• 边：功能关联（正相关）</li>
                  <li>• 过滤：度数&lt;10的节点</li>
                </ul>
              </div>
              <div className="p-4 bg-teal-50 rounded-lg">
                <h4 className="font-semibold text-teal-900 mb-2">📊 分析方法</h4>
                <ul className="text-sm text-teal-800 space-y-1">
                  <li>• <code>betweenness_centrality()</code></li>
                  <li>• 社区检测：label propagation</li>
                  <li>• 节点颜色∝社区ID</li>
                  <li>• 节点大小∝中心性</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 其他网络类型 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">其他网络类型与布局</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">🌳 Circular Tree 环形树</h3>
                <p className="text-sm text-slate-700 mb-2">
                  平衡树（branching factor=3, depth=5）使用Graphviz twopi布局，
                  节点呈辐射状排列，适合展示层次结构。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  nx.balanced_tree(3, 5)<br/>
                  nx.nx_agraph.graphviz_layout(G, prog='twopi')
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">🌐 LANL Routes 路由网络</h3>
                <p className="text-sm text-slate-700 mb-2">
                  从186个Internet站点到洛斯阿拉莫斯国家实验室（LANL）的路由。
                  节点颜色表示往返时间（RTT），展示网络延迟分布。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  node_color = [G.rtt[v] for v in G]
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">🎨 Rainbow Coloring 彩虹着色</h3>
                <p className="text-sm text-slate-700 mb-2">
                  完全图K₁₃的边按节点距离着色（6种颜色）。
                  与Ringel猜想相关：任何2n+1节点的完全图可以被n+1节点的树覆盖。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  edge_color by node_dist
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">📐 Multipartite Graph 多部图</h3>
                <p className="text-sm text-slate-700 mb-2">
                  8层多部图，相邻层之间完全连接。
                  每层不同颜色和节点数，展示分层网络结构。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  nx.multipartite_layout(G, subset_key='layer')
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">📍 Random Geometric Graph 随机几何图</h3>
                <p className="text-sm text-slate-700 mb-2">
                  200个节点随机分布在单位正方形，距离&lt;0.125则连边。
                  节点颜色表示到中心节点的最短路径长度。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  nx.random_geometric_graph(200, 0.125)
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">🔺 Triad Types 三元组类型</h3>
                <p className="text-sm text-slate-700 mb-2">
                  有向图中的16种三元组关系。MAN分类法（Mutual/Asymmetric/Null dyads）
                  + 方向标注（U/D/C/T），用于社会网络分析。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  003, 012, 102, 021D, 021U, 030T...
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">🚗 TSP 旅行商问题</h3>
                <p className="text-sm text-slate-700 mb-2">
                  20个节点的旅行商问题，使用Christofides算法求近似解。
                  红色路径是TSP路线，蓝色边是几何邻接关系。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  nx_app.christofides(G, weight='weight')
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">📝 Words/Ladder Graph 单词阶梯</h3>
                <p className="text-sm text-slate-700 mb-2">
                  5757个5字母英文单词，差1个字母则连边（14,135条边）。
                  展示最短路径：chaos→order, nodes→graph等。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  edit_distance_one(word)
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">🔍 Beam Search 束搜索</h3>
                <p className="text-sm text-slate-700 mb-2">
                  渐进式加宽束搜索算法，寻找高特征向量中心性的节点。
                  束宽度指数增长（1, 2, 4, 8...），直到找到目标。
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  nx.bfs_beam_edges(G, source, value, width)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border-2 border-indigo-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4">💡 核心洞察</h2>
            <p className="text-indigo-800 leading-relaxed text-lg mb-4">
              网络图是21世纪最重要的数据结构和分析工具之一。它超越了传统的表格和矩阵，
              能够直观地表示复杂的关系和结构。从六度分离理论（Six Degrees of Separation）
              到PageRank算法，从社交网络分析到蛋白质相互作用网络，图论为理解复杂系统
              提供了统一的语言和工具。NetworkX库的强大之处在于将抽象的图论算法
              转化为简洁的Python代码，让研究者能够快速实现从图构建、分析到可视化的完整流程。
            </p>
            <p className="text-indigo-800 leading-relaxed text-lg mb-4">
              图的可视化不仅是美学问题，更是认知科学问题。不同的布局算法揭示图的不同性质：
              力导向布局通过模拟物理系统找到平衡状态，适合展示社区结构；
              环形布局强调对称性和周期性；层次布局揭示树形或有向无环图的结构；
              地理布局保留空间约束。选择合适的布局算法，就像选择合适的坐标系一样重要——
              它决定了我们能从数据中看到什么模式。介数中心性、PageRank、
              社区检测等图算法，则从定量角度刻画了网络的结构特征。
            </p>
            <p className="text-indigo-800 leading-relaxed text-lg mb-4">
              本章展示的13个NetworkX示例覆盖了图论的核心概念和应用场景。
              Chess Masters网络展示了竞技网络中的主导关系；Knuth Miles图展示了
              地理约束下的网络结构；WormNet基因网络揭示了生物系统的模块化组织；
              Words Ladder图证明了语言的网络性质。这些真实世界的网络都具有
              小世界性质（Small-world Property）——高聚类系数和短平均路径长度，
              以及无标度性质（Scale-free Property）——度分布服从幂律。
              理解这些普遍性质，有助于我们设计更鲁棒的网络、预测网络演化、
              识别关键节点、发现社区结构。
            </p>
            <p className="text-indigo-800 leading-relaxed text-lg">
              从数据可视化的角度看，网络图是"关系可视化"的典范。
              与展示数值大小的条形图、折线图不同，网络图专注于展示"谁与谁相连"。
              节点的大小、颜色、形状可以编码属性；边的粗细、颜色、样式可以编码权重或类型；
              整体的布局可以编码结构或层次。通过交互式可视化，用户可以探索局部结构、
              过滤噪声、高亮路径、动态演化。在大数据时代，网络图不仅是研究工具，
              更是思维工具——它帮助我们从"孤立的点"转向"连接的网"，
              从"个体行为"转向"涌现性质"，从"线性因果"转向"网络效应"。
              掌握网络图分析，就是掌握理解复杂世界的新视角。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 36: 网络图</p>
          <p className="text-xs mt-2">基于NetworkX官方示例</p>
        </footer>
      </main>
    </div>
  );
}
