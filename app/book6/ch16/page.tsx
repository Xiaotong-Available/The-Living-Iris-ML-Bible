'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const ConnectivityPathFindingDemo = dynamic(() => import('@/components/book6/ConnectivityPathFindingDemo'), { ssr: false });
const BasicConnectivityExamples = dynamic(() => import('@/components/book6/BasicConnectivityExamples'), { ssr: false });
const RandomGraphComponents = dynamic(() => import('@/components/book6/RandomGraphComponents'), { ssr: false });
const BridgeExplorer = dynamic(() => import('@/components/book6/BridgeExplorer'), { ssr: false });
const DirectedConnectivityDemo = dynamic(() => import('@/components/book6/DirectedConnectivityDemo'), { ssr: false });

export default function Chapter16() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 16: 连通性</h1>
          <p className="text-xl text-blue-100">
            描述图中节点的可达性
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-blue-100">
            <span>🔗 连通与分量</span>
            <span>•</span>
            <span>🌉 桥与局部桥</span>
            <span>•</span>
            <span>🔄 强连通弱连通</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-12 border border-blue-200">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">关于连通性</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              连通性是图论中描述节点之间连接关系的重要概念。
              通过连通性，我们可以判断图中任意两个节点是否可达，
              识别图中的关键边（桥），以及分析有向图的强弱连通性质。
            </p>
            <p className="text-slate-600 leading-relaxed">
              本章将系统介绍<strong>连通图与非连通图</strong>、<strong>连通分量</strong>、
              <strong>桥与局部桥</strong>，以及<strong>有向图的强连通和弱连通</strong>。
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
              16.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">连通性</h2>
              <p className="text-slate-500">节点间的可达性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在无向图中，如果存在从节点u到节点v的路径，则称u和v<strong>连通</strong>（connected）。
              如果图中任意两个节点都连通，则称该图为<strong>连通图</strong>。
              连通性是图的一个重要拓扑性质，反映了信息或资源在图中的流通能力。
            </p>
            <p className="text-slate-600 leading-relaxed">
              下面通过BFS（广度优先搜索）算法，动态展示如何查找两个节点之间的路径。
            </p>
          </div>

          <ConnectivityPathFindingDemo />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎯 基本概念</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>连通：</strong>节点间存在路径</div>
                <div>• <strong>邻接：</strong>节点间直接相连</div>
                <div>• <strong>可达：</strong>能通过路径到达</div>
                <div>• <strong>不可达：</strong>无路径连接</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📊 连通图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• 任意两点都可达</div>
                <div>• 只有1个连通分量</div>
                <div>• 信息可自由流通</div>
                <div>• 无孤立节点或孤岛</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">💻 NetworkX</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">has_path(G, u, v)</div>
                <div className="bg-white rounded p-2">shortest_path(G, u, v)</div>
                <div className="bg-white rounded p-2">is_connected(G)</div>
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
              16.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">连通分量</h2>
              <p className="text-slate-500">最大连通子图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>连通分量</strong>（Connected Component）是无向图中的极大连通子图。
              在连通分量内部，任意两个节点都可达；
              不同连通分量之间的节点不可达。
              非连通图可以分解为多个连通分量。
            </p>
          </div>

          <BasicConnectivityExamples />

          <div className="mb-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">连通图示例 (图4-5)</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">特征</div>
                  <div className="text-xs space-y-1">
                    <div>• 图中<strong>任意两节点</strong>都可达</div>
                    <div>• 只有<strong>1个连通分量</strong></div>
                    <div>• 没有孤立节点或孤岛</div>
                    <div>• 信息可自由流通</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">例子</div>
                  <div className="text-xs space-y-1">
                    <div>• 完全图 K<sub>n</sub>（任意两点直接相连）</div>
                    <div>• 树（连通且无环）</div>
                    <div>• 路径图、环图、轮图</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">非连通图示例 (图6)</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-orange-700 mb-2">特征</div>
                  <div className="text-xs space-y-1">
                    <div>• 存在<strong>至少一对</strong>节点不可达</div>
                    <div>• 有<strong>多个连通分量</strong></div>
                    <div>• 可能有孤立节点</div>
                    <div>• 信息流通受限</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-red-700 mb-2">例子</div>
                  <div className="text-xs space-y-1">
                    <div>• 孤立节点的图</div>
                    <div>• 两个独立的完全图</div>
                    <div>• 森林（多棵树的集合）</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">最多6个节点的所有连通图 (图7)</h4>
            <div className="text-sm text-slate-700">
              <p className="mb-3">
                NetworkX提供了图集（Graph Atlas），包含了最多6个节点的所有非同构连通图。
                这些图展示了小规模图的所有可能拓扑结构。
              </p>
              <div className="p-3 bg-white rounded border">
                <div className="text-xs space-y-1">
                  <div>• <strong>1个节点：</strong>1种（孤立点）</div>
                  <div>• <strong>2个节点：</strong>1种（单边）</div>
                  <div>• <strong>3个节点：</strong>2种（路径、三角形）</div>
                  <div>• <strong>4个节点：</strong>6种</div>
                  <div>• <strong>5个节点：</strong>21种</div>
                  <div>• <strong>6个节点：</strong>112种</div>
                  <div className="mt-2 text-purple-600">
                    参考：<span className="font-mono">networkx.org/documentation/.../plot_atlas.html</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <RandomGraphComponents />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📐 数学定义</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">极大性</div>
                  <div className="text-xs">
                    不能再添加节点而保持连通
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">内部连通</div>
                  <div className="text-xs">
                    分量内任意两点可达
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">分量隔离</div>
                  <div className="text-xs">
                    不同分量间无边相连
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🔍 识别算法</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-2">深度优先搜索 (DFS)</div>
                  <div className="text-xs space-y-1">
                    <div>1. 从未访问节点开始DFS</div>
                    <div>2. 标记所有可达节点</div>
                    <div>3. 这些节点构成一个分量</div>
                    <div>4. 重复直到所有节点访问</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">时间复杂度</div>
                  <div className="text-xs">O(V + E)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🎯 应用场景</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>社交网络：</strong>社群识别</div>
                <div>• <strong>网络分析：</strong>孤岛检测</div>
                <div>• <strong>图像处理：</strong>区域分割</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">📊 性质</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• 分量数量 ≥ 1</div>
                <div>• 连通图只有1个分量</div>
                <div>• 分量之间互不相交</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-4">💻 NetworkX</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">connected_components(G)</div>
                <div className="bg-white rounded p-2">number_connected_components(G)</div>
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
              16.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">强连通、弱连通</h2>
              <p className="text-slate-500">有向图的连通性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              有向图的连通性分为<strong>强连通</strong>和<strong>弱连通</strong>。
              强连通要求任意两点间存在双向路径，条件严格；
              弱连通只要求忽略方向后图连通，条件宽松。
              强连通图一定是弱连通图，但反之不成立。
            </p>
          </div>

          <DirectedConnectivityDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">💻 NetworkX函数</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-3 border border-green-200">
                  <div className="font-semibold text-slate-800 mb-1">强连通</div>
                  <div>is_strongly_connected(G)</div>
                  <div className="mt-1">strongly_connected_components(G)</div>
                </div>
                <div className="bg-white rounded p-3 border border-blue-200">
                  <div className="font-semibold text-slate-800 mb-1">弱连通</div>
                  <div>is_weakly_connected(G)</div>
                  <div className="mt-1">weakly_connected_components(G)</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎯 实际应用</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-1">强连通</div>
                  <div className="text-xs space-y-1">
                    <div>• <strong>网页排名：</strong>PageRank核心区域</div>
                    <div>• <strong>电路分析：</strong>反馈回路</div>
                    <div>• <strong>调度系统：</strong>循环依赖检测</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1">弱连通</div>
                  <div className="text-xs space-y-1">
                    <div>• <strong>社交网络：</strong>社群结构</div>
                    <div>• <strong>信息传播：</strong>影响范围</div>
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
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              16.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">桥</h2>
              <p className="text-slate-500">图中的关键边</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>桥</strong>（Bridge）是图中移除后会增加连通分量数量的边。
              桥连接了两个原本通过该边连通的部分，是图连通性的关键。
              <strong>局部桥</strong>虽然不一定是桥，但移除后会显著增加两端节点的距离。
            </p>
          </div>

          <BridgeExplorer />

          <div className="mt-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">空手道俱乐部的桥与局部桥 (图13-14)</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
              <div className="space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-red-700 mb-2">桥 (图13)</div>
                  <div className="text-xs space-y-1">
                    <div>• 空手道俱乐部图中有<strong>2条桥</strong></div>
                    <div>• 边(0, 11)：连接两个主要社群</div>
                    <div>• 边(11, 17)：连接到孤立节点</div>
                    <div>• 移除这些边会增加连通分量数</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-orange-700 mb-2">示例</div>
                  <div className="text-xs space-y-1">
                    <div>• 移除边(0, 11)后</div>
                    <div>• 节点11和18不再连通</div>
                    <div>• 图分裂为多个分量</div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-orange-700 mb-2">局部桥 (图14)</div>
                  <div className="text-xs space-y-1">
                    <div>• 局部桥<strong>包含所有桥</strong></div>
                    <div>• 还包括移除后显著增加距离的边</div>
                    <div>• 淡粉色：所有局部桥</div>
                    <div>• 橙色：局部桥中的非桥</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">NetworkX</div>
                  <div className="text-xs font-mono space-y-1">
                    <div>nx.bridges(G)</div>
                    <div>nx.local_bridges(G)</div>
                    <div>nx.has_bridges(G)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">树中的桥 (图15)</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">重要性质</div>
                  <div className="text-xs space-y-2">
                    <div>• <strong>树中每条边都是桥</strong></div>
                    <div>• 移除任意边都会分裂成两棵树</div>
                    <div>• 树没有环路，无替代路径</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">推论</div>
                  <div className="text-xs space-y-1">
                    <div>• 树中每条边也都是局部桥</div>
                    <div>• 树是最脆弱的连通结构</div>
                    <div>• n节点树有n-1条桥</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">k边连通 (图16-17)</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">定义</div>
                  <div className="text-xs space-y-2">
                    <div>• 至少需移除<strong>k条边</strong>才能使图非连通</div>
                    <div>• k越大，连通性越强</div>
                    <div>• 1边连通 = 有桥</div>
                    <div>• 2边连通 = 无桥</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">哑铃图</div>
                  <div className="text-xs space-y-1">
                    <div>• 图16：两个完全图通过1条边连接</div>
                    <div>• 整体是<strong>1边连通</strong></div>
                    <div>• 图17：每个完全图是<strong>2边连通分量</strong></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-2xl">📊</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">k边连通的应用</div>
                <div className="text-sm text-yellow-800 space-y-2">
                  <p>
                    <strong>网络可靠性：</strong>k边连通图可以承受最多k-1条边的故障而保持连通。
                    通信网络、电网等关键基础设施通常设计为至少2边连通，以提供冗余保护。
                  </p>
                  <p className="mt-2">
                    <strong>最大k边连通分量：</strong>识别图中最鲁棒的子结构，
                    这些分量内部具有高度的连通性和容错能力。
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border border-red-200">
              <h4 className="font-bold text-red-800 mb-4">🌉 桥的性质</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>关键性：</strong>移除后图不连通</div>
                <div>• <strong>唯一性：</strong>连接两部分的唯一边</div>
                <div>• <strong>脆弱性：</strong>网络单点故障</div>
                <div>• <strong>重要性：</strong>需要冗余保护</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">🔍 识别算法</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="text-xs space-y-1">
                  <div><strong>方法1：</strong>逐边移除测试</div>
                  <div className="ml-3 text-slate-600">• 简单但O(E·(V+E))</div>
                  <div className="mt-2"><strong>方法2：</strong>Tarjan算法</div>
                  <div className="ml-3 text-slate-600">• 一次DFS，O(V+E)</div>
                  <div className="ml-3 text-slate-600">• 使用low-link值</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎯 应用场景</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>网络设计：</strong>瓶颈识别</div>
                <div>• <strong>基础设施：</strong>关键设施</div>
                <div>• <strong>社交网络：</strong>关键人物</div>
                <div>• <strong>生态系统：</strong>关键物种</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-2xl">⚠️</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">桥与局部桥的关系</div>
                <div className="text-sm text-yellow-800 space-y-2">
                  <p>
                    <strong>所有的桥都是局部桥</strong>：桥移除后图不连通，两端节点距离变为无穷，必然是局部桥。
                  </p>
                  <p>
                    <strong>局部桥未必是桥</strong>：局部桥可能只是让两端距离变长，但不至于断开连通性。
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
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                连通性是图论中描述节点可达性的核心概念。
                通过连通性分析，我们可以识别网络中的关键结构、
                检测孤岛、发现瓶颈，为网络优化和风险管理提供依据。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">📊 核心概念</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div className="flex items-start gap-2">
                    <span>🔗</span>
                    <div>
                      <div className="font-semibold">连通性</div>
                      <div className="text-xs text-slate-500">节点间的可达关系</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span>📦</span>
                    <div>
                      <div className="font-semibold">连通分量</div>
                      <div className="text-xs text-slate-500">极大连通子图</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span>🌉</span>
                    <div>
                      <div className="font-semibold">桥</div>
                      <div className="text-xs text-slate-500">关键连接边</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span>🔄</span>
                    <div>
                      <div className="font-semibold">强/弱连通</div>
                      <div className="text-xs text-slate-500">有向图性质</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎯 实际应用</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <strong>社交网络：</strong>社群发现、影响力分析</div>
                  <div>• <strong>交通网络：</strong>瓶颈识别、路线优化</div>
                  <div>• <strong>通信网络：</strong>可靠性评估、冗余设计</div>
                  <div>• <strong>生态网络：</strong>关键物种、食物链</div>
                  <div>• <strong>金融网络：</strong>系统性风险、传染路径</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-4">💡 关键要点</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
                <div>
                  <div className="font-semibold mb-2">无向图</div>
                  <ul className="space-y-1 text-xs">
                    <li>• 连通图：任意两点可达</li>
                    <li>• 连通分量：极大连通子图</li>
                    <li>• 桥：移除后连通性下降</li>
                  </ul>
                </div>
                <div>
                  <div className="font-semibold mb-2">有向图</div>
                  <ul className="space-y-1 text-xs">
                    <li>• 强连通：任意两点双向可达</li>
                    <li>• 弱连通：忽略方向后连通</li>
                    <li>• 强连通 ⊆ 弱连通</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch15" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：从路径说起
          </Link>
          <Link 
            href="/book6/ch17" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章 →
          </Link>
        </div>
      </main>
    </div>
  );
}
