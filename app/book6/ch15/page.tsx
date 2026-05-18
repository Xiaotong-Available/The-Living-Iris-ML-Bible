'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const PathWalkingDemo = dynamic(() => import('@/components/book6/PathWalkingDemo'), { ssr: false });
const DirectedGraphPathDemo = dynamic(() => import('@/components/book6/DirectedGraphPathDemo'), { ssr: false });
const CircuitAndCycleDemo = dynamic(() => import('@/components/book6/CircuitAndCycleDemo'), { ssr: false });
const AllPathsExplorer = dynamic(() => import('@/components/book6/AllPathsExplorer'), { ssr: false });
const EulerianPathDemo = dynamic(() => import('@/components/book6/EulerianPathDemo'), { ssr: false });
const ShortestPathVisualizer = dynamic(() => import('@/components/book6/ShortestPathVisualizer'), { ssr: false });
const HamiltonianPathDemo = dynamic(() => import('@/components/book6/HamiltonianPathDemo'), { ssr: false });
const TSPVisualizer = dynamic(() => import('@/components/book6/TSPVisualizer'), { ssr: false });

export default function Chapter15() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 15: 从路径说起</h1>
          <p className="text-xl text-blue-100">
            通道、迹、路径、回路、环，各种路径问题
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-blue-100">
            <span>🛤️ 基本概念</span>
            <span>•</span>
            <span>🗺️ 所有路径</span>
            <span>•</span>
            <span>🚀 最短路径</span>
            <span>•</span>
            <span>🔄 哈密尔顿</span>
            <span>•</span>
            <span>🚚 TSP</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-12 border border-blue-200">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">关于路径问题</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              路径是图论中最基本也是最重要的概念之一。
              从简单的节点序列到复杂的优化问题，路径问题贯穿了图论的各个分支。
              本章将系统介绍路径的基本概念，以及几个经典的路径问题。
            </p>
            <p className="text-slate-600 leading-relaxed">
              我们将探讨<strong>通道、迹、路径、回路、环</strong>这些相似但不同的概念，
              理解<strong>最短路径问题</strong>的求解方法，
              认识<strong>欧拉路径</strong>和<strong>哈密尔顿路径</strong>的区别，
              最后了解著名的<strong>旅行商问题（TSP）</strong>。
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
              15.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">基本概念</h2>
              <p className="text-slate-500">通道、迹、路径、回路、环</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在图论中，<strong>通道</strong>（walk）、<strong>迹</strong>（trail）、
              <strong>路径</strong>（path）、<strong>回路</strong>（circuit）、
              <strong>环</strong>（cycle）这几个概念容易混淆。
              它们的区别主要在于：<strong>是否允许重复节点</strong>、
              <strong>是否允许重复边</strong>、<strong>首尾是否闭合</strong>。
            </p>
          </div>

          <PathWalkingDemo />

          <div className="mt-8 mb-6">
            <h4 className="font-bold text-slate-800 mb-4">🔍 回路与环的行走过程</h4>
            <CircuitAndCycleDemo />
          </div>

          <div className="mt-8 mb-6">
            <h4 className="font-bold text-slate-800 mb-4">🎯 有向图中的路径与环</h4>
            <DirectedGraphPathDemo />
          </div>

          <div className="mt-8 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4">📊 概念对比表</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="p-3 text-left">类型</th>
                    <th className="p-3 text-center">重复节点</th>
                    <th className="p-3 text-center">重复边</th>
                    <th className="p-3 text-center">首尾闭合</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr className="border-b">
                    <td className="p-3 font-semibold">通道 Walk</td>
                    <td className="p-3 text-center">✓ 允许</td>
                    <td className="p-3 text-center">✓ 允许</td>
                    <td className="p-3 text-center">开放/闭合</td>
                  </tr>
                  <tr className="border-b bg-slate-50">
                    <td className="p-3 font-semibold">迹 Trail</td>
                    <td className="p-3 text-center">✓ 允许</td>
                    <td className="p-3 text-center">✗ 不允许</td>
                    <td className="p-3 text-center">开放</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 font-semibold">路径 Path</td>
                    <td className="p-3 text-center">✗ 不允许</td>
                    <td className="p-3 text-center">✗ 不允许</td>
                    <td className="p-3 text-center">开放</td>
                  </tr>
                  <tr className="border-b bg-slate-50">
                    <td className="p-3 font-semibold">回路 Circuit</td>
                    <td className="p-3 text-center">✓ 允许</td>
                    <td className="p-3 text-center">✗ 不允许</td>
                    <td className="p-3 text-center">闭合</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">环 Cycle</td>
                    <td className="p-3 text-center">✗ 不允许</td>
                    <td className="p-3 text-center">✗ 不允许</td>
                    <td className="p-3 text-center">闭合</td>
                  </tr>
                </tbody>
              </table>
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
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              15.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">常见路径问题</h2>
              <p className="text-slate-500">经典路径问题对比</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              图论中存在多种经典路径问题，它们在节点要求、边要求、优化目标等方面各有不同。
              理解这些问题的区别和联系，有助于选择合适的算法解决实际问题。
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-amber-50 rounded-xl p-6 border border-amber-200">
            <h4 className="font-bold text-slate-800 mb-4">📋 路径问题对比表</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-amber-100">
                  <tr>
                    <th className="p-3 text-left">问题</th>
                    <th className="p-3 text-center">回到起点</th>
                    <th className="p-3 text-left">节点要求</th>
                    <th className="p-3 text-left">边要求</th>
                    <th className="p-3 text-left">优化要求</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr className="border-b">
                    <td className="p-3 font-semibold">最短路径问题</td>
                    <td className="p-3 text-center">否</td>
                    <td className="p-3">-</td>
                    <td className="p-3">-</td>
                    <td className="p-3 text-purple-600">✓ 距离最短</td>
                  </tr>
                  <tr className="border-b bg-slate-50">
                    <td className="p-3 font-semibold">欧拉路径</td>
                    <td className="p-3 text-center">否</td>
                    <td className="p-3">-</td>
                    <td className="p-3 text-blue-600">不重复经过所有边</td>
                    <td className="p-3">-</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 font-semibold">欧拉回路</td>
                    <td className="p-3 text-center text-green-600">✓ 是</td>
                    <td className="p-3">-</td>
                    <td className="p-3 text-blue-600">不重复经过所有边</td>
                    <td className="p-3">-</td>
                  </tr>
                  <tr className="border-b bg-slate-50">
                    <td className="p-3 font-semibold">中国邮递员问题</td>
                    <td className="p-3 text-center text-green-600">✓ 是</td>
                    <td className="p-3">-</td>
                    <td className="p-3 text-amber-600">至少经过一次</td>
                    <td className="p-3 text-purple-600">✓ 路径最短</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 font-semibold">哈密尔顿路径</td>
                    <td className="p-3 text-center">否</td>
                    <td className="p-3 text-emerald-600">不重复经过所有节点</td>
                    <td className="p-3 text-slate-500">最多经过一次</td>
                    <td className="p-3">-</td>
                  </tr>
                  <tr className="border-b bg-slate-50">
                    <td className="p-3 font-semibold">哈密尔顿回路</td>
                    <td className="p-3 text-center text-green-600">✓ 是</td>
                    <td className="p-3 text-emerald-600">不重复经过所有节点</td>
                    <td className="p-3 text-slate-500">最多经过一次</td>
                    <td className="p-3">-</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">旅行商问题 (TSP)</td>
                    <td className="p-3 text-center text-green-600">✓ 是</td>
                    <td className="p-3 text-emerald-600">不重复经过所有节点</td>
                    <td className="p-3 text-slate-500">最多经过一次</td>
                    <td className="p-3 text-purple-600">✓ 路径最短</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎯 核心区别</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>欧拉 vs 哈密尔顿：</strong>边 vs 节点</div>
                <div>• <strong>路径 vs 回路：</strong>开放 vs 闭合</div>
                <div>• <strong>存在性 vs 优化：</strong>判定 vs 求最优</div>
                <div>• <strong>多项式 vs NP：</strong>欧拉简单，哈密尔顿困难</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">💡 实际应用</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>导航系统：</strong>最短路径</div>
                <div>• <strong>邮递路线：</strong>中国邮递员问题</div>
                <div>• <strong>电路设计：</strong>欧拉路径（一笔画）</div>
                <div>• <strong>物流配送：</strong>TSP优化</div>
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
              路径
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">路径与所有路径</h2>
              <p className="text-slate-500">探索图中的简单路径</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>路径</strong>（path）是通道的一种特殊情况，
              它确保每个节点和每条边只经过一次。
              在完全图K<sub>5</sub>中，任意两个节点之间存在多条路径，
              其中长度最小的路径称为<strong>最短路径</strong>。
              经过所有节点的路径称为<strong>哈密尔顿路径</strong>。
            </p>
          </div>

          <AllPathsExplorer />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">💻 NetworkX函数</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-3 border border-green-200">
                  nx.all_simple_paths(G, source, target)
                </div>
                <div className="bg-white rounded p-3 border border-emerald-200">
                  nx.all_simple_edge_paths(G, source, target)
                </div>
                <div className="bg-white rounded p-3 border border-teal-200">
                  nx.has_path(G, source, target)
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 路径长度</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>无权图：</strong>路径上的边数</div>
                <div>• <strong>有权图：</strong>边权重之和</div>
                <div>• <strong>完全图：</strong>任意两点直接相连</div>
                <div>• <strong>最短路径：</strong>长度最小的路径</div>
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
              15.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">最短路径问题</h2>
              <p className="text-slate-500">寻找最优路线</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>最短路径问题</strong>（Shortest Path Problem）是图论中的经典问题，
              目标是在加权图中找到两个节点之间权重和最小的路径。
              常用算法包括<strong>Dijkstra算法</strong>、<strong>Floyd-Warshall算法</strong>、
              <strong>Bellman-Ford算法</strong>等。
              最短路径在导航系统、网络路由、物流配送等领域有广泛应用。
            </p>
          </div>

          <ShortestPathVisualizer />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🎯 算法选择</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>单源：</strong>Dijkstra (非负权重)</div>
                <div>• <strong>单源：</strong>Bellman-Ford (允许负权)</div>
                <div>• <strong>所有对：</strong>Floyd-Warshall</div>
                <div>• <strong>启发式：</strong>A*算法</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 复杂度</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">Dijkstra: O(E + V log V)</div>
                <div className="bg-white rounded p-2">Bellman-Ford: O(VE)</div>
                <div className="bg-white rounded p-2">Floyd-Warshall: O(V³)</div>
                <div className="bg-white rounded p-2">A*: 启发式优化</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">💻 NetworkX</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">shortest_path()</div>
                <div className="bg-white rounded p-2">shortest_path_length()</div>
                <div className="bg-white rounded p-2">dijkstra_path()</div>
                <div className="bg-white rounded p-2">bellman_ford_path()</div>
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
              15.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">欧拉路径</h2>
              <p className="text-slate-500">经过所有边恰好一次</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>欧拉路径</strong>（Eulerian Path）是指通过图中每条边恰好一次的路径，起点和终点不同。
              <strong>欧拉回路</strong>（Eulerian Cycle）则是经过每条边恰好一次并回到起点的闭合路径。
              如果图中存在欧拉回路，该图称为<strong>欧拉图</strong>。
              欧拉路径问题源于著名的<strong>哥尼斯堡七桥问题</strong>，是图论的起源之一。
            </p>
          </div>

          <EulerianPathDemo />

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎯 定义与判定</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="bg-white rounded p-3 border">
                  <div className="font-semibold text-blue-700 mb-2">欧拉路径</div>
                  <div className="text-xs space-y-1">
                    <div>• 经过所有<strong>边</strong>恰好一次</div>
                    <div>• 起点 ≠ 终点（开放路径）</div>
                    <div className="mt-2 text-blue-600">
                      <strong>判定：</strong>恰有2个奇度节点
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded p-3 border">
                  <div className="font-semibold text-cyan-700 mb-2">欧拉回路</div>
                  <div className="text-xs space-y-1">
                    <div>• 经过所有<strong>边</strong>恰好一次</div>
                    <div>• 起点 = 终点（闭合回路）</div>
                    <div className="mt-2 text-cyan-600">
                      <strong>判定：</strong>所有节点度数为偶数
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🔍 柏拉图图中的欧拉回路</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div>
                  <strong>六面体图（正方体）：</strong>
                  <div className="text-xs text-slate-600 mt-1">
                    • 8个节点，12条边
                  </div>
                  <div className="text-xs text-slate-600">
                    • 所有节点度数为3（奇数）
                  </div>
                  <div className="text-xs font-semibold text-red-600 mt-2">
                    ✗ 不存在欧拉路径或欧拉回路
                  </div>
                </div>
                <div className="mt-4 p-3 bg-yellow-50 rounded border border-yellow-200">
                  <div className="text-xs text-yellow-800">
                    <strong>注意：</strong>原文图20可能存在错误。
                    正方体的所有节点度数为3（奇数），不满足欧拉回路条件（所有节点度数为偶数）。
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">📚 七桥问题</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>1736年：</strong>欧拉解决</div>
                <div>• <strong>问题：</strong>能否一次走过所有7座桥</div>
                <div>• <strong>结论：</strong>不存在欧拉路径</div>
                <div>• <strong>意义：</strong>图论的起源</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">🎯 实际应用</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>中国邮递员问题：</strong>路线规划</div>
                <div>• <strong>电路设计：</strong>一笔画问题</div>
                <div>• <strong>DNA测序：</strong>序列重构</div>
                <div>• <strong>迷宫求解：</strong>路径遍历</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-4">💻 NetworkX</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">is_eulerian(G)</div>
                <div className="bg-white rounded p-2">has_eulerian_path(G)</div>
                <div className="bg-white rounded p-2">eulerian_path(G)</div>
                <div className="bg-white rounded p-2">eulerian_circuit(G)</div>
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
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              15.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">哈密尔顿路径</h2>
              <p className="text-slate-500">经过所有节点恰好一次</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>哈密尔顿路径</strong>（Hamiltonian Path）是指经过图中每个节点恰好一次的路径。
              <strong>哈密尔顿回路</strong>（Hamiltonian Cycle）是起点和终点相同的哈密尔顿路径。
              与欧拉路径（经过所有<strong>边</strong>）不同，哈密尔顿路径关注<strong>节点</strong>。
              判断一个图是否存在哈密尔顿路径是<strong>NP完全问题</strong>。
              所有柏拉图图都存在哈密尔顿回路。
            </p>
          </div>

          <HamiltonianPathDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
              <h4 className="font-bold text-emerald-800 mb-4">🔄 欧拉 vs 哈密尔顿</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="bg-white rounded p-3 border">
                  <div className="font-semibold text-blue-700 mb-1">欧拉路径</div>
                  <div className="text-xs">• 经过所有<strong>边</strong>恰好一次</div>
                  <div className="text-xs">• 有高效判定算法（多项式时间）</div>
                  <div className="text-xs">• 七桥问题</div>
                </div>
                <div className="bg-white rounded p-3 border">
                  <div className="font-semibold text-emerald-700 mb-1">哈密尔顿路径</div>
                  <div className="text-xs">• 经过所有<strong>节点</strong>恰好一次</div>
                  <div className="text-xs">• NP完全问题（指数时间）</div>
                  <div className="text-xs">• 旅行商问题基础</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 计算复杂度</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>判定问题：</strong>NP完全</div>
                <div>• <strong>枚举所有：</strong>指数级复杂度</div>
                <div>• <strong>回溯算法：</strong>常用求解方法</div>
                <div>• <strong>动态规划：</strong>O(n²·2ⁿ)</div>
                <div className="mt-3 p-3 bg-yellow-50 rounded border border-yellow-200 text-xs">
                  ⚠️ 没有已知的多项式时间算法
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
              15.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">旅行商问题 (TSP)</h2>
              <p className="text-slate-500">最小化路径长度的哈密尔顿回路</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>旅行商问题</strong>（Traveling Salesman Problem, TSP）
              是哈密尔顿路径问题的加权版本。
              目标是找到访问所有城市恰好一次并回到起点的<strong>最短回路</strong>。
              TSP是<strong>NP困难问题</strong>，对于n个城市，可能的路线数为<strong>(n-1)!/2</strong>。
              TSP在物流配送、芯片制造、基因测序等领域有重要应用。
            </p>
          </div>

          <TSPVisualizer />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">🎯 求解方法</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>精确算法：</strong>动态规划、分支限界</div>
                <div>• <strong>近似算法：</strong>Christofides (1.5倍)</div>
                <div>• <strong>启发式：</strong>遗传算法、模拟退火</div>
                <div>• <strong>局部搜索：</strong>2-opt、3-opt、Lin-Kernighan</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">📊 问题规模</h4>
              <div className="text-xs text-slate-700 space-y-2">
                <div className="bg-white rounded p-2 border">5城市: 12条路线</div>
                <div className="bg-white rounded p-2 border">10城市: 181,440条</div>
                <div className="bg-white rounded p-2 border">15城市: 43亿条</div>
                <div className="bg-white rounded p-2 border">20城市: 60万亿条</div>
                <div className="mt-2 p-2 bg-purple-100 rounded text-xs">
                  (n-1)!/2 增长极快
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">💻 NetworkX</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">
                  from networkx.algorithms<br/>
                  &nbsp;&nbsp;import approximation
                </div>
                <div className="bg-white rounded p-2 mt-2">
                  tour = approximation<br/>
                  &nbsp;&nbsp;.christofides(G)
                </div>
                <div className="text-xs text-slate-500 mt-2">
                  Christofides算法保证不超过最优解的1.5倍
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-2xl">💡</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">TSP的实际应用</div>
                <div className="text-sm text-yellow-800 space-y-2">
                  <p>
                    <strong>物流配送：</strong>快递公司每天都要解决TSP问题，优化配送路线以节省时间和成本。
                  </p>
                  <p>
                    <strong>芯片制造：</strong>PCB钻孔机需要在多个位置钻孔，TSP用于优化钻头移动路径。
                  </p>
                  <p>
                    <strong>基因测序：</strong>DNA片段测序问题可以建模为TSP，寻找最优的片段排列顺序。
                  </p>
                  <p>
                    <strong>天文观测：</strong>望远镜观测多个天体时，TSP用于规划最优的观测顺序。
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
                本章系统介绍了图中的路径问题，从基本概念到经典算法问题。
                路径问题是图论的核心内容，在计算机科学、运筹学、网络优化等领域都有重要应用。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">📊 概念层次</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🛤️</span>
                    <div>
                      <div className="font-semibold">通道 → 迹 → 路径</div>
                      <div className="text-xs text-slate-500">从宽松到严格</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🔄</span>
                    <div>
                      <div className="font-semibold">回路 → 环</div>
                      <div className="text-xs text-slate-500">闭合路径</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎯 经典问题</h3>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <strong>最短路径：</strong>多项式时间算法</div>
                  <div>• <strong>欧拉路径：</strong>经过所有边</div>
                  <div>• <strong>哈密尔顿路径：</strong>经过所有节点（NP完全）</div>
                  <div>• <strong>TSP：</strong>最优哈密尔顿回路（NP困难）</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-4">💡 关键要点</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
                <div>
                  <div className="font-semibold mb-2">算法复杂度</div>
                  <ul className="space-y-1 text-xs">
                    <li>• 最短路径：P类问题，高效算法</li>
                    <li>• 哈密尔顿路径：NP完全，判定困难</li>
                    <li>• TSP：NP困难，优化困难</li>
                  </ul>
                </div>
                <div>
                  <div className="font-semibold mb-2">实用工具</div>
                  <ul className="space-y-1 text-xs">
                    <li>• NetworkX提供丰富的路径算法</li>
                    <li>• 近似算法在实际中很重要</li>
                    <li>• 启发式方法解决大规模问题</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch14" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：常见图
          </Link>
          <Link 
            href="/book6/ch16" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章 →
          </Link>
        </div>
      </main>
    </div>
  );
}
