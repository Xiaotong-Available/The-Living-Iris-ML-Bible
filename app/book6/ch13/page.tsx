'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const LayoutExplorer = dynamic(() => import('@/components/book6/LayoutExplorer'), { ssr: false });
const NodeStylingDemo = dynamic(() => import('@/components/book6/NodeStylingDemo'), { ssr: false });
const EdgeStylingDemo = dynamic(() => import('@/components/book6/EdgeStylingDemo'), { ssr: false });
const IrisGraphDemo = dynamic(() => import('@/components/book6/IrisGraphDemo'), { ssr: false });
const AdvancedVisualizationDemo = dynamic(() => import('@/components/book6/AdvancedVisualizationDemo'), { ssr: false });

export default function Chapter13() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 13: 图的可视化</h1>
          <p className="text-xl text-blue-100">
            用NetworkX可视化图
          </p>
          <div className="mt-6 flex items-center gap-4 text-sm text-blue-100">
            <span>🎨 节点布局</span>
            <span>•</span>
            <span>🌈 节点装饰</span>
            <span>•</span>
            <span>━ 边装饰</span>
            <span>•</span>
            <span>🎯 分别绘制</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-12 border border-blue-200">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">关于图的可视化</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              图的可视化是图论和网络分析中的重要环节。一个好的可视化方案可以帮助我们：
              理解图的结构、发现模式、传达洞察。NetworkX提供了丰富的可视化功能，
              从节点布局到节点和边的装饰，再到分别绘制节点和边的高级技巧。
            </p>
            <p className="text-slate-600 leading-relaxed">
              本章将介绍<code>draw_networkx()</code>的基本用法，以及
              <code>draw_networkx_nodes()</code>、<code>draw_networkx_edges()</code>、
              <code>draw_networkx_labels()</code>等更精细的绘制函数。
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
              13.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">节点位置</h2>
              <p className="text-slate-500">布局算法决定图的整体结构</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              节点位置布局是图可视化的基础。NetworkX提供了多种布局算法：
              <strong>弹簧布局</strong>（spring_layout）模拟节点间的弹簧力和斥力关系；
              <strong>圆周布局</strong>（circular_layout）将节点均匀分布在圆周上；
              <strong>随机布局</strong>（random_layout）随机放置节点；
              此外还支持<strong>自定义布局</strong>，手动指定特定节点的位置。
            </p>
          </div>

          <LayoutExplorer />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">💻 常用布局算法</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>spring_layout：</strong>力导向布局，最常用</div>
                <div>• <strong>circular_layout：</strong>圆周布局</div>
                <div>• <strong>random_layout：</strong>随机布局</div>
                <div>• <strong>shell_layout：</strong>同心圆布局</div>
                <div>• <strong>spectral_layout：</strong>谱布局</div>
                <div>• <strong>kamada_kawai_layout：</strong>Kamada-Kawai布局</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🎯 布局选择建议</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>一般图：</strong>spring_layout（力导向）</div>
                <div>• <strong>循环结构：</strong>circular_layout</div>
                <div>• <strong>层次结构：</strong>shell_layout</div>
                <div>• <strong>地理数据：</strong>自定义布局（真实坐标）</div>
                <div>• <strong>时间序列：</strong>根据时间排列</div>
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
              13.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">节点装饰</h2>
              <p className="text-slate-500">大小、颜色、形状、透明度</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              节点装饰用于编码节点的属性。<strong>节点大小</strong>可以表示重要性、权重或度数；
              <strong>节点颜色</strong>可以表示分类、聚类或连续属性值；
              <strong>节点形状</strong>可以区分不同类型的节点；
              <strong>透明度</strong>可以突出重点或显示置信度。
              NetworkX支持颜色映射（colormap），可以将连续值映射到颜色渐变。
            </p>
          </div>

          <NodeStylingDemo />

          <div className="mt-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🎨 图着色问题</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <p>
                <strong>图着色问题</strong>起源于地图着色：用不同的颜色为地图不同区域着色，
                要求相邻区域颜色不同，并且整张地图所用颜色种类最少。
              </p>
              <div className="bg-white rounded-lg p-4 border border-purple-200 mt-3">
                <div className="font-mono text-xs mb-2">graph_color_code = nx.greedy_color(G)</div>
                <div className="text-xs text-slate-500">
                  贪心着色算法：按节点顺序依次选择可用的最小颜色编号
                </div>
              </div>
              <p className="mt-3">
                十二面体图（dodecahedral graph）是柏拉图图的一种，有20个节点、30条边，
                使用贪心着色算法可以用4种颜色完成着色。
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
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              13.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">边装饰</h2>
              <p className="text-slate-500">颜色、线宽、线型、选择性绘制</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              边装饰用于编码边的属性。<strong>线宽</strong>可以表示边的权重或强度；
              <strong>颜色</strong>可以区分不同类型或权重的边；
              <strong>线型</strong>（实线、虚线）可以区分强弱连接；
              <strong>选择性绘制</strong>可以过滤噪声边，只显示重要的连接。
              通过列表生成式和条件过滤，可以灵活控制要显示的边。
            </p>
          </div>

          <EdgeStylingDemo />

          <div className="mt-8 mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">鸢尾花数据欧氏距离图（图8、图9）</h3>
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-slate-600 leading-relaxed">
                基于鸢尾花数据前两个特征的<strong>欧氏距离矩阵</strong>可以构造图。
                图8展示了所有边和过滤后的边的对比，图9展示了距离矩阵热图和距离分布直方图。
                这个例子体现了<strong>"图就是矩阵，矩阵就是图"</strong>的核心思想。
              </p>
            </div>
            <IrisGraphDemo />
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📊 边装饰参数</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="bg-white rounded p-2 border border-green-200 font-mono text-xs">
                  edge_color: 边颜色（单色或列表）
                </div>
                <div className="bg-white rounded p-2 border border-emerald-200 font-mono text-xs">
                  width: 边线宽（数值或列表）
                </div>
                <div className="bg-white rounded p-2 border border-teal-200 font-mono text-xs">
                  style: 线型（'solid', 'dashed', 'dotted'）
                </div>
                <div className="bg-white rounded p-2 border border-green-200 font-mono text-xs">
                  edge_cmap: 边颜色映射
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🔍 选择性绘制技巧</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>使用列表生成式过滤边：</p>
                <div className="bg-white rounded p-3 border border-blue-200 font-mono text-xs">
                  edge_kept = [(u, v) for (u, v, d) in G.edges(data=True) if d["weight"] &lt;= 0.5]
                </div>
                <p className="mt-2">指定要绘制的边：</p>
                <div className="bg-white rounded p-3 border border-cyan-200 font-mono text-xs">
                  nx.draw_networkx(G, edgelist=edge_kept)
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
              13.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">分别绘制节点和边</h2>
              <p className="text-slate-500">更精细的可视化控制</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              对于复杂的图可视化需求，<code>draw_networkx()</code>可能不够灵活。
              NetworkX提供了<code>draw_networkx_nodes()</code>、<code>draw_networkx_edges()</code>、
              <code>draw_networkx_labels()</code>、<code>draw_networkx_edge_labels()</code>等函数，
              允许分别绘制节点和边，实现更精细的控制。
              例如：不同权重的边使用不同线型和颜色，按度数渲染节点大小和颜色。
            </p>
          </div>

          <AdvancedVisualizationDemo />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🌈 图12：有向图+颜色条</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  有向图增加<strong>颜色条</strong>（colorbar），展示节点度数与颜色的映射关系。
                </p>
                <div className="bg-white rounded p-2 border border-blue-200 mt-2">
                  <div className="text-xs">• 边用箭头表示方向</div>
                  <div className="text-xs">• 节点颜色映射度数值</div>
                  <div className="text-xs">• 颜色条标注数值范围</div>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  在组件中选择"🌈 颜色条"模式查看效果
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🏷️ 图13：节点标签</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  每个节点都用<code>draw_networkx_labels()</code>增加了<strong>自定义标签</strong>。
                </p>
                <div className="bg-white rounded p-2 border border-purple-200 mt-2">
                  <div className="text-xs">• 使用希腊字母等特殊符号</div>
                  <div className="text-xs">• 红蓝两色区分节点类型</div>
                  <div className="text-xs">• 标签清晰可读</div>
                </div>
                <div className="bg-white rounded p-2 border border-pink-200 mt-2 font-mono text-xs">
                  labels = {'{'}0:'a', 1:'β', 2:'c'{'}'}
                  <br/>nx.draw_networkx_labels(G, pos, labels)
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📊 图14：按度数渲染</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  根据<strong>节点度数大小</strong>用颜色映射和大小渲染节点。
                </p>
                <div className="bg-white rounded p-2 border border-green-200 mt-2">
                  <div className="text-xs">• 节点大小 ∝ 度数</div>
                  <div className="text-xs">• 节点颜色映射度数</div>
                  <div className="text-xs">• for循环分组绘制</div>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  这是一个包含400个节点的随机几何图，展示了度数分布的可视化效果。
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">🎯 分别绘制的优势</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>精细控制：</strong>独立控制节点和边的样式</div>
                <div>• <strong>分层渲染：</strong>先画边再画节点，避免遮挡</div>
                <div>• <strong>选择性显示：</strong>只显示特定节点或边</div>
                <div>• <strong>复杂场景：</strong>适合多类型节点和边的图</div>
                <div>• <strong>标签独立：</strong>节点标签和边标签分别添加</div>
                <div>• <strong>颜色条：</strong>可添加颜色条说明映射关系</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🌸 鸢尾花数据示例</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  基于鸢尾花数据前两个特征的<strong>欧氏距离矩阵</strong>可以构造图。
                  这个例子展示了<strong>图就是矩阵，矩阵就是图</strong>的核心思想。
                </p>
                <div className="bg-white rounded p-3 border border-purple-200 mt-2">
                  <div className="font-mono text-xs">D = euclidean_distances(data)</div>
                  <div className="font-mono text-xs mt-1">G = nx.Graph(D, nodetype=int)</div>
                </div>
                <p className="mt-2">
                  通过过滤距离大于0.5的边，可以减少噪声，突出局部结构。
                  使用不同颜色表示鸢尾花的三个类别，形成清晰的聚类可视化。
                </p>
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
                本章系统介绍了用NetworkX可视化图的各种技巧，从节点位置布局到节点和边的装饰，
                再到分别绘制节点和边的高级方法。掌握这些技巧可以创建清晰、美观、信息丰富的图可视化。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎨 核心函数</h3>
                <div className="text-sm text-slate-700 space-y-2 font-mono text-xs">
                  <div>• nx.draw_networkx() - 一体化绘制</div>
                  <div>• nx.draw_networkx_nodes() - 绘制节点</div>
                  <div>• nx.draw_networkx_edges() - 绘制边</div>
                  <div>• nx.draw_networkx_labels() - 节点标签</div>
                  <div>• nx.draw_networkx_edge_labels() - 边标签</div>
                  <div>• nx.spring_layout() - 弹簧布局</div>
                  <div>• nx.circular_layout() - 圆周布局</div>
                  <div>• nx.greedy_color() - 贪心着色</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">💡 设计原则</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <strong>布局优先：</strong>好的布局是可视化的基础</div>
                  <div>• <strong>视觉层次：</strong>突出重要节点和边</div>
                  <div>• <strong>颜色编码：</strong>使用对比色区分类别</div>
                  <div>• <strong>避免过载：</strong>不要同时使用太多视觉通道</div>
                  <div>• <strong>数据驱动：</strong>可视化参数应反映数据属性</div>
                  <div>• <strong>交互探索：</strong>支持动态调整参数</div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
              <div className="flex gap-3">
                <span className="text-yellow-600 text-2xl">💡</span>
                <div>
                  <div className="font-bold text-yellow-900 mb-2">学习建议</div>
                  <div className="text-sm text-yellow-800 space-y-1">
                    <div>• 动手尝试不同的布局算法，理解各自的适用场景</div>
                    <div>• 实验节点和边的装饰参数，找到最佳可视化方案</div>
                    <div>• 练习使用分别绘制函数，掌握更精细的控制</div>
                    <div>• 理解"图就是矩阵"的思想，尝试从矩阵构造图</div>
                    <div>• 参考NetworkX官方示例，学习更多可视化技巧</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch12" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：有向图
          </Link>
          <Link 
            href="/book6/ch14" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章：特殊图 →
          </Link>
        </div>
      </main>
    </div>
  );
}
